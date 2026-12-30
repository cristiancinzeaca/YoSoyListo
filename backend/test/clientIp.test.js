const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const WebSocket = require('ws');
const { createServer } = require('../core/server');
const { setDbForTests } = require('../core/db');
const { rateLimit } = require('../core/rateLimit');
const { createFakeDb } = require('./fakeDb');

// En producción, delante del sitio está el borde de Railway. Así llega una petición (visto el 30-dic-2026):
// X-Real-IP trae la dirección del visitante y X-Forwarded-For trae dos, «visitante, borde». Con
// `trust proxy 1`, req.ip es la última de X-Forwarded-For: la del borde, la misma para todos. Por eso el
// filtro de robots de Meta no reconocía a nadie.
const MOVIL = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36';
const META = '173.252.83.4';
const BORDE = '203.0.113.7'; // dirección de ejemplo para el borde de Railway
const comoLlega = (visitante) => ({ 'X-Real-IP': visitante, 'X-Forwarded-For': `${visitante}, ${BORDE}` });

let server;
let base;
let db;

test.before(async () => {
  db = createFakeDb();
  setDbForTests(db);
  server = createServer();
  server.listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `127.0.0.1:${server.address().port}`;
});

test.after(() => {
  server.multiplayer.close();
  server.close();
});

test('clientIp: manda X-Real-IP; sin él, lo de antes', () => {
  const { clientIp } = require('../core/clientIp');
  const conExpress = (headers, ip) => ({ ip, get: (k) => headers[k.toLowerCase()] });
  const sinExpress = (headers) => ({ headers, socket: { remoteAddress: '10.0.0.1' } });
  const casos = [
    [conExpress({ 'x-real-ip': '83.46.10.20', 'x-forwarded-for': `83.46.10.20, ${BORDE}` }, BORDE), '83.46.10.20'],
    [conExpress({ 'x-real-ip': ' 83.46.10.20 ' }, BORDE), '83.46.10.20'],
    // Sin proxy delante (en local y en las pruebas): lo que diga Express.
    [conExpress({}, '1.2.3.4'), '1.2.3.4'],
    // Conexión de WebSocket: la petición no pasa por Express.
    [sinExpress({ 'x-real-ip': '83.46.10.20', 'x-forwarded-for': `83.46.10.20, ${BORDE}` }), '83.46.10.20'],
    [sinExpress({ 'x-forwarded-for': `83.46.10.20, ${BORDE}` }), '83.46.10.20'],
    [sinExpress({}), '10.0.0.1'],
  ];
  for (const [req, ip] of casos) assert.equal(clientIp(req), ip);
});

test('perfil de invitado: el robot de Meta se reconoce aunque entre por el borde de Railway', async () => {
  const fuente = async (visitante) => {
    const res = await fetch(`http://${base}/api/players/portal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': MOVIL, ...comoLlega(visitante) },
      body: JSON.stringify({ source: 'web', src: 'fb_reto_pyr' }),
    });
    assert.equal(res.status, 201);
    const { player } = await res.json();
    return db.tables.players.find((p) => p.id === player.id).first_src;
  };
  assert.equal(await fuente(META), 'robot');
  assert.equal(await fuente('83.46.10.20'), 'fb_reto_pyr', 'una persona conserva la fuente de su enlace');
});

test('visitas: el robot de Meta no cuenta y los visitantes únicos van por visitante, no por borde', async () => {
  const visits = server.visits;
  const aviso = (page, visitante) =>
    fetch(`http://${base}/api/visit`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8', 'User-Agent': MOVIL, ...comoLlega(visitante) },
      body: JSON.stringify({ page, src: 'prueba_ip' }),
    });
  const cuenta = (page) => {
    const r = visits._peek().find((x) => x.page === page && x.source === 'prueba_ip');
    return r ? { views: r.views, uniques: r.uniques } : null;
  };
  await aviso('/robot', META);
  await aviso('/dos-casas', '83.46.10.23');
  await aviso('/dos-casas', '83.46.10.24');
  await aviso('/misma-casa', '83.46.10.25');
  await aviso('/misma-casa', '83.46.10.25');
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(cuenta('/robot'), null, 'el robot de Meta no deja visitas');
  assert.deepEqual(cuenta('/dos-casas'), { views: 2, uniques: 2 }, 'el mismo navegador desde dos direcciones: dos visitantes');
  assert.deepEqual(cuenta('/misma-casa'), { views: 2, uniques: 1 }, 'la misma dirección y el mismo navegador: un visitante');
});

test('límite de peticiones: cada visitante tiene su cupo, no uno para todos los que entran por el mismo borde', async () => {
  const app = express();
  app.set('trust proxy', 1);
  app.get('/x', rateLimit({ windowMs: 60_000, max: 1 }), (req, res) => res.json({ ok: true }));
  app.use((err, req, res, next) => res.status(err.status || 500).end()); // eslint-disable-line no-unused-vars
  const s = app.listen(0);
  await new Promise((r) => s.once('listening', r));
  const pide = (visitante) => fetch(`http://127.0.0.1:${s.address().port}/x`, { headers: comoLlega(visitante) }).then((r) => r.status);
  try {
    assert.equal(await pide('83.46.10.30'), 200);
    assert.equal(await pide('83.46.10.31'), 200, 'otra persona tiene su propio cupo');
    assert.equal(await pide('83.46.10.30'), 429, 'la misma persona sí llega a su límite');
  } finally {
    s.close();
  }
});

test('multijugador: el tope de conexiones es por visitante, no por el borde de Railway', async () => {
  // Abre una conexión y dice si el servidor la ha cerrado (con qué código) o si sigue abierta.
  const abre = (visitante) =>
    new Promise((resolve) => {
      const ws = new WebSocket(`ws://${base}/ws`, { headers: comoLlega(visitante) });
      ws.on('error', () => {});
      ws.on('close', (code) => resolve({ ws, code }));
      ws.on('open', () => setTimeout(() => resolve({ ws, code: null }), 100));
    });
  const abiertas = [];
  try {
    let dentro = 0;
    for (; dentro < 60; dentro++) {
      const c = await abre('83.46.10.40');
      abiertas.push(c);
      if (c.code !== null) break;
    }
    assert.ok(dentro > 0 && dentro < 60, 'una misma dirección tiene un tope de conexiones');
    assert.equal(abiertas.at(-1).code, 4029);
    const otra = await abre('83.46.10.41');
    abiertas.push(otra);
    assert.equal(otra.code, null, 'otro visitante tiene su propio tope');
  } finally {
    for (const c of abiertas) c.ws.terminate();
  }
});
