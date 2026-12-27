// La página del Reto diario (reto.js + api.js + play-promo.js de verdad), con una página simulada:
// qué se ve al terminar el reto según desde dónde se juega.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const JS = path.join(__dirname, '..', 'public', 'js');
// La página simulada solo tiene los elementos que hay de verdad en reto.html, y carga sus scripts en su orden
// (los de verdad: api.js, play-promo.js y reto.js; el resto —sonidos, cabecera, chat…— va simulado).
const html = () => fs.readFileSync(path.join(__dirname, '..', 'public', 'reto.html'), 'utf8');
const idsDeLaPagina = () => new Set([...html().matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const DE_VERDAD = ['api.js', 'play-promo.js', 'reto.js'];
const scriptsDeLaPagina = () => [...html().matchAll(/<script src="\/js\/([a-z-]+\.js)/g)].map((m) => m[1]).filter((a) => DE_VERDAD.includes(a));
const ANDROID = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36';
const RESULTADO = { correct: 8, total: 10, score: 900, rank: 1, answers: [true, true, true, true, false, true, true, false, true, true] };

function nodo(tag = 'div') {
  const n = { tag, children: [], hidden: false, textContent: '', className: '', style: {}, attrs: {}, oyentes: {} };
  n.classList = { toggle() {}, add() {}, remove() {} };
  n.addEventListener = (tipo, fn) => (n.oyentes[tipo] ||= []).push(fn);
  n.replaceChildren = (...hijos) => (n.children = hijos);
  n.append = (...hijos) => n.children.push(...hijos);
  n.appendChild = (hijo) => (n.children.push(hijo), hijo);
  n.setAttribute = (k, v) => (n.attrs[k] = v);
  n.remove = () => (n.quitado = true);
  n.pulsar = async () => {
    for (const fn of n.oyentes.click || []) await fn();
  };
  return n;
}

// Abre /reto. `respuestas`: lo que contesta el servidor a cada «MÉTODO ruta».
async function abrirReto({ userAgent = ANDROID, respuestas }) {
  const ids = idsDeLaPagina();
  const porId = new Map();
  const pendientes = [];
  const win = {
    document: {
      referrer: '',
      getElementById: (id) => (ids.has(id) ? porId.get(id) || (porId.set(id, nodo()), porId.get(id)) : null),
      createElement: nodo,
      addEventListener() {},
    },
    navigator: { userAgent },
    location: { pathname: '/reto', search: '', host: 'www.yosoylisto.es', origin: 'https://www.yosoylisto.es' },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    performance: { now: () => 0 },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    setTimeout: (fn) => pendientes.push(fn),
    clearTimeout() {},
    Player: { ensure: async () => ({ id: 'p1' }), data: { id: 'p1' } },
    Wallet: { setCoins() {} },
    FX: { screen() {}, enter() {}, play() {} },
    Hero: { face: () => nodo('span'), xpResult: () => nodo('div') },
    fetch: async (ruta, opciones = {}) => {
      const datos = respuestas[`${opciones.method || 'GET'} ${ruta}`];
      assert.ok(datos, `petición inesperada: ${opciones.method || 'GET'} ${ruta}`);
      return { ok: true, status: 200, json: async () => datos };
    },
    console,
    URLSearchParams,
  };
  win.window = win;
  vm.createContext(win);
  for (const archivo of scriptsDeLaPagina()) {
    vm.runInContext(fs.readFileSync(path.join(JS, archivo), 'utf8'), win, { filename: archivo });
  }
  const calma = async () => {
    for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r));
  };
  await calma();
  return {
    el: (id) => porId.get(id) || nodo(),
    calma,
    // Deja pasar las esperas de la página (setTimeout) sin esperar de verdad.
    pasarEsperas: async () => {
      for (const fn of pendientes.splice(0)) fn();
      await calma();
    },
  };
}

const yaJugado = { 'GET /api/daily': { day: '2026-12-28', streak: { streak: 1, best: 1 }, leaderboard: [], played: true, result: RESULTADO } };

test('reto: al terminarlo en el navegador de un Android sale la tarjeta de la app de Google Play', async () => {
  const pagina = await abrirReto({
    respuestas: {
      'GET /api/daily': { day: '2026-12-28', streak: { streak: 0, best: 0 }, leaderboard: [], played: false },
      'POST /api/daily/start': { runId: 'r1', score: 800, question: { index: 9, total: 10, category: 'historia', text: '¿?', options: ['a', 'b', 'c', 'd'], ms: 15000 } },
      'POST /api/daily/runs/r1/answer': {
        right: true,
        correctIndex: 1,
        score: 900,
        gained: 100,
        done: true,
        result: RESULTADO,
        streak: { streak: 1, best: 1 },
        leaderboard: [],
        rewards: { coins: 10, balance: 110, xp: null },
      },
    },
  });
  assert.equal(pagina.el('r-app').children.length, 0, 'antes de jugar no hay tarjeta');
  await pagina.el('r-start').pulsar();
  await pagina.calma();
  await pagina.el('r-options').children[1].pulsar();
  await pagina.pasarEsperas();
  assert.equal(pagina.el('r-result').hidden, false, 'se ve el resultado');
  const [tarjeta] = pagina.el('r-app').children;
  assert.ok(tarjeta, 'hay tarjeta');
  assert.equal(tarjeta.className, 'play-promo');
  const enlace = tarjeta.children.find((h) => h.className === 'play-btn');
  assert.match(enlace.href, /^https:\/\/play\.google\.com\/store\/apps\/details\?id=es\.yosoylisto\.app&referrer=utm_source%3Dweb_final_reto$/);
});

test('reto: la tarjeta también sale al volver a ver el resultado del día', async () => {
  const pagina = await abrirReto({ respuestas: yaJugado });
  assert.equal(pagina.el('r-app').children.length, 1);
});

test('reto: dentro de la app de Android y en un ordenador no sale la tarjeta', async () => {
  const enApp = await abrirReto({ userAgent: `${ANDROID} YoSoyListoApp/1`, respuestas: yaJugado });
  assert.equal(enApp.el('r-result').hidden, false);
  assert.equal(enApp.el('r-app').children.length, 0);
  const ordenador = await abrirReto({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36',
    respuestas: yaJugado,
  });
  assert.equal(ordenador.el('r-app').children.length, 0);
});
