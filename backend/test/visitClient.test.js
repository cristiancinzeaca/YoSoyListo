// Los avisos que manda el navegador (visit.js, api.js…), ejecutados con una ventana simulada:
// qué manda la página al entrar, al contestar la primera pregunta y al terminar la partida.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const JS = path.join(__dirname, '..', 'public', 'js');

function entorno({ search = '', referrer = '', pathname = '/reto', sinSesion = false } = {}) {
  const avisos = [];
  const sesion = new Map();
  const bloqueado = () => {
    throw new Error('almacenamiento bloqueado');
  };
  function FakeWebSocket() {
    this.oyentes = [];
  }
  FakeWebSocket.prototype.send = function () {};
  FakeWebSocket.prototype.addEventListener = function (tipo, fn) {
    if (tipo === 'message') this.oyentes.push(fn);
  };
  const win = {
    location: { search, pathname, host: 'www.yosoylisto.es', origin: 'https://www.yosoylisto.es' },
    document: { referrer },
    navigator: {
      userAgent: 'Mozilla/5.0 (Linux; Android 10; K) Chrome/159.0.0.0 Mobile Safari/537.36',
      sendBeacon(url, body) {
        avisos.push({ url, ...JSON.parse(body) });
        return true;
      },
    },
    sessionStorage: sinSesion
      ? { getItem: bloqueado, setItem: bloqueado }
      : { getItem: (k) => (sesion.has(k) ? sesion.get(k) : null), setItem: (k, v) => sesion.set(k, String(v)) },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    WebSocket: FakeWebSocket,
    URLSearchParams,
    console,
  };
  win.window = win;
  vm.createContext(win);
  return {
    win,
    avisos,
    sesion,
    cargar: (archivo) => vm.runInContext(fs.readFileSync(path.join(JS, archivo), 'utf8'), win, { filename: archivo }),
    valor: (expresion) => vm.runInContext(expresion, win),
  };
}

const paginas = (avisos) => avisos.map((a) => a.page);
const llega = (ws, mensaje) => ws.oyentes.forEach((fn) => fn({ data: JSON.stringify(mensaje) }));

test('visit.js: al terminar avisa /@fin una vez y /@fin/<modo> una vez por modo, con la fuente de entrada', () => {
  const { win, avisos, cargar } = entorno({ search: '?utm_source=fb_reto_pyr', pathname: '/reto' });
  cargar('visit.js');
  assert.deepEqual(paginas(avisos), ['/reto'], 'la visita');
  win.YSLFinished('reto');
  win.YSLFinished('reto');
  win.YSLFinished('blitz');
  assert.deepEqual(
    avisos.slice(1).map((a) => [a.page, a.src]),
    [
      ['/@fin', 'fb_reto_pyr'],
      ['/@fin/reto', 'fb_reto_pyr'],
      ['/@fin/blitz', 'fb_reto_pyr'],
    ]
  );
});

test('visit.js: con el almacenamiento de sesión bloqueado no falla y avisa con la fuente de esa página', () => {
  const { win, avisos, cargar } = entorno({ sinSesion: true, search: '?utm_source=qr_mesa' });
  cargar('visit.js');
  assert.doesNotThrow(() => win.YSLFinished('reto'));
  assert.deepEqual(
    avisos.slice(1).map((a) => [a.page, a.src]),
    [
      ['/@fin', 'qr_mesa'],
      ['/@fin/reto', 'qr_mesa'],
    ]
  );
});

test('visit.js: en Conquista avisa del final cuando llega el estado final, una sola vez', () => {
  const { win, avisos, cargar } = entorno({ search: '?utm_source=wa_reto', pathname: '/conquista' });
  cargar('visit.js');
  const ws = new win.WebSocket();
  ws.send(JSON.stringify({ t: 'cq_join' }));
  llega(ws, { t: 'cq_state', phase: 'pick' });
  assert.deepEqual(paginas(avisos), ['/conquista'], 'unirse o ver el mapa no es jugar ni terminar');
  ws.send(JSON.stringify({ t: 'cq_guess', value: 3 }));
  llega(ws, { t: 'cq_state', phase: 'end', result: { ranking: [] } });
  llega(ws, { t: 'cq_state', phase: 'end', result: { ranking: [] } });
  assert.deepEqual(paginas(avisos), ['/conquista', '/@juega', '/@juega/conquista', '/@fin', '/@fin/conquista']);
  assert.equal(avisos.at(-1).src, 'wa_reto');
});

test('visit.js: en los duelos y en la pareja el final lleva su modo', () => {
  const duelo = entorno({ pathname: '/duelo' });
  duelo.cargar('visit.js');
  const ws = new duelo.win.WebSocket();
  ws.send(JSON.stringify({ t: 'answer', option: 1 }));
  llega(ws, { t: 'reveal', correct: 1 });
  llega(ws, { t: 'end', ranking: [] });
  assert.deepEqual(paginas(duelo.avisos), ['/duelo', '/@juega', '/@juega/duelo', '/@fin', '/@fin/duelo']);

  const pareja = entorno({ pathname: '/pareja' });
  pareja.cargar('visit.js');
  const ws2 = new pareja.win.WebSocket();
  ws2.send(JSON.stringify({ t: 'cq_choice', option: 0 }));
  llega(ws2, { t: 'cq_state', phase: 'end' });
  assert.deepEqual(paginas(pareja.avisos).slice(-2), ['/@fin', '/@fin/pareja']);
});

test('api.js: avisa al terminar Blitz y al terminar el Reto, no antes ni si la petición falla', async () => {
  const { win, cargar, valor } = entorno();
  const fin = [];
  win.YSLFinished = (modo) => fin.push(modo);
  let respuesta = { ok: true, status: 200, datos: {} };
  win.fetch = async () => ({ ok: respuesta.ok, status: respuesta.status, json: async () => respuesta.datos });
  cargar('api.js');
  const api = valor('api');

  await api.post('/api/blitz/abc/answer', { optionIndex: 1 });
  assert.deepEqual(fin, [], 'contestar no es terminar');
  await api.post('/api/blitz/abc/finish', {});
  assert.deepEqual(fin, ['blitz']);

  respuesta.datos = { right: true, done: false };
  await api.post('/api/daily/runs/r1/answer', { index: 8, option: 2 });
  assert.deepEqual(fin, ['blitz'], 'el Reto aún no ha terminado');
  respuesta.datos = { right: true, done: true };
  await api.post('/api/daily/runs/r1/answer', { index: 9, option: 2 });
  assert.deepEqual(fin, ['blitz', 'reto']);

  // Quien vuelve con la última pregunta caducada termina el Reto al pulsar «Seguir».
  respuesta.datos = { resumed: true, done: true };
  fin.length = 0;
  await api.post('/api/daily/start', {});
  assert.deepEqual(fin, ['reto']);
  respuesta.datos = { runId: 'r2', question: {} };
  await api.post('/api/daily/start', {});
  assert.deepEqual(fin, ['reto'], 'empezar el Reto no es terminarlo');
  fin.splice(0, fin.length, 'blitz', 'reto');

  respuesta = { ok: false, status: 500, datos: { error: 'Error interno del servidor' } };
  await assert.rejects(api.post('/api/blitz/abc/finish', {}));
  assert.deepEqual(fin, ['blitz', 'reto'], 'si la petición falla, no avisa');
});
