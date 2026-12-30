const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const WebSocket = require('ws');
const { createServer } = require('../core/server');
const { setDbForTests } = require('../core/db');
const { rateLimit } = require('../core/rateLimit');
const { createFakeDb } = require('./fakeDb');

// En producción, delante del sitio está el proxy de Railway, que pone la dirección del visitante en X-Real-IP.
// X-Forwarded-For llega tal como lo manda quien hace la petición: no dice quién es (30-dic-2026: un aviso con
// una dirección de Meta escrita a mano en X-Forwarded-For se descartaba como robot, y los robots de Meta de
// verdad pasaban por personas).
const MOVIL = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36';
const META = '173.252.83.4';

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
  const express_ = (headers, ip) => ({ ip, get: (k) => headers[k.toLowerCase()] });
  const socket = (headers) => ({ headers, socket: { remoteAddress: '10.0.0.1' } });
  const casos = [
    [express_({ 'x-real-ip': '83.46.10.20', 'x-forwarded-for': '1.2.3.4' }, '1.2.3.4'), '83.46.10.20'],
    [express_({ 'x-real-ip': ' 83.46.10.20 ' }, '1.2.3.4'), '83.46.10.20'],
    // Si alguien manda el suyo y el proxy añade el de verdad detrás, vale el último.
    [express_({ 'x-real-ip': '173.252.83.4, 83.46.10.20' }, '1.2.3.4'), '83.46.10.20'],
    // Sin proxy delante (en local y en las pruebas): lo que diga Express.
    [express_({}, '1.2.3.4'), '1.2.3.4'],
    // Conexión de WebSocket: la petición no pasa por Express.
    [socket({ 'x-real-ip': '83.46.10.20', 'x-forwarded-for': '1.2.3.4' }), '83.46.10.20'],
    [socket({ 'x-forwarded-for': '1.2.3.4, 5.6.7.8' }), '1.2.3.4'],
    [socket({}), '10.0.0.1'],
  ];
  for (const [req, ip] of casos) assert.equal(clientIp(req), ip);
});

test('perfil de invitado: el robot de Meta se reconoce por X-Real-IP, no por X-Forwarded-For', async () => {
  const fuente = async (headers) => {
    const res = await fetch(`http://${base}/api/players/portal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': MOVIL, ...headers },
      body: JSON.stringify({ source: 'web', src: 'fb_reto_pyr' }),
    });
    assert.equal(res.status, 201);
    const { player } = await res.json();
    return db.tables.players.find((p) => p.id === player.id).first_src;
  };
  assert.equal(await fuente({ 'X-Real-IP': META }), 'robot');
  assert.equal(await fuente({ 'X-Real-IP': META, 'X-Forwarded-For': '83.46.10.20' }), 'robot', 'no se esconde escribiendo otra dirección en X-Forwarded-For');
  assert.equal(await fuente({ 'X-Real-IP': '83.46.10.20', 'X-Forwarded-For': META }), 'fb_reto_pyr', 'una persona no pasa a ser robot por lo que traiga X-Forwarded-For');
});

test('visitas: el aviso se cuenta o se descarta por X-Real-IP, y los visitantes únicos también', async () => {
  const visits = server.visits;
  const aviso = (page, headers) =>
    fetch(`http://${base}/api/visit`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8', 'User-Agent': MOVIL, ...headers },
      body: JSON.stringify({ page, src: 'prueba_ip' }),
    });
  const cuenta = (page) => {
    const r = visits._peek().find((x) => x.page === page && x.source === 'prueba_ip');
    return r ? { views: r.views, uniques: r.uniques } : null;
  };
  await aviso('/robot', { 'X-Real-IP': META });
  await aviso('/robot', { 'X-Real-IP': META, 'X-Forwarded-For': '83.46.10.21' });
  await aviso('/persona', { 'X-Real-IP': '83.46.10.22', 'X-Forwarded-For': META });
  await aviso('/dos-casas', { 'X-Real-IP': '83.46.10.23' });
  await aviso('/dos-casas', { 'X-Real-IP': '83.46.10.24' });
  await aviso('/misma-casa', { 'X-Real-IP': '83.46.10.25', 'X-Forwarded-For': '1.2.3.4' });
  await aviso('/misma-casa', { 'X-Real-IP': '83.46.10.25', 'X-Forwarded-For': '5.6.7.8' });
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(cuenta('/robot'), null, 'el robot de Meta no deja visitas');
  assert.deepEqual(cuenta('/persona'), { views: 1, uniques: 1 }, 'una persona cuenta aunque su X-Forwarded-For diga Meta');
  assert.deepEqual(cuenta('/dos-casas'), { views: 2, uniques: 2 }, 'el mismo navegador desde dos direcciones: dos visitantes');
  assert.deepEqual(cuenta('/misma-casa'), { views: 2, uniques: 1 }, 'cambiar X-Forwarded-For no crea visitantes');
});

test('límite de peticiones: va por X-Real-IP; cambiar X-Forwarded-For no lo esquiva', async () => {
  const app = express();
  app.set('trust proxy', 1);
  app.get('/x', rateLimit({ windowMs: 60_000, max: 1 }), (req, res) => res.json({ ok: true }));
  app.use((err, req, res, next) => res.status(err.status || 500).end()); // eslint-disable-line no-unused-vars
  const s = app.listen(0);
  await new Promise((r) => s.once('listening', r));
  const pide = (headers) => fetch(`http://127.0.0.1:${s.address().port}/x`, { headers }).then((r) => r.status);
  try {
    assert.equal(await pide({ 'X-Real-IP': '83.46.10.30', 'X-Forwarded-For': '1.1.1.1' }), 200);
    assert.equal(await pide({ 'X-Real-IP': '83.46.10.30', 'X-Forwarded-For': '2.2.2.2' }), 429, 'la misma persona con otro X-Forwarded-For sigue siendo la misma');
    assert.equal(await pide({ 'X-Real-IP': '83.46.10.31', 'X-Forwarded-For': '1.1.1.1' }), 200, 'otra persona tiene su propio cupo');
  } finally {
    s.close();
  }
});

test('multijugador: el tope de conexiones va por X-Real-IP', async () => {
  // Abre una conexión y dice si el servidor la ha cerrado (con qué código) o si sigue abierta.
  const abre = (headers) =>
    new Promise((resolve) => {
      const ws = new WebSocket(`ws://${base}/ws`, { headers });
      ws.on('error', () => {});
      ws.on('close', (code) => resolve({ ws, code }));
      ws.on('open', () => setTimeout(() => resolve({ ws, code: null }), 100));
    });
  const abiertas = [];
  try {
    let dentro = 0;
    for (; dentro < 60; dentro++) {
      const c = await abre({ 'X-Real-IP': '83.46.10.40' });
      abiertas.push(c);
      if (c.code !== null) break;
    }
    assert.ok(dentro > 0 && dentro < 60, 'una misma dirección tiene un tope de conexiones');
    assert.equal(abiertas.at(-1).code, 4029);
    const forjada = await abre({ 'X-Real-IP': '83.46.10.40', 'X-Forwarded-For': '1.2.3.4' });
    abiertas.push(forjada);
    assert.equal(forjada.code, 4029, 'con el tope lleno no entra, traiga lo que traiga en X-Forwarded-For');
    const otra = await abre({ 'X-Real-IP': '83.46.10.41' });
    abiertas.push(otra);
    assert.equal(otra.code, null, 'otra dirección tiene su propio tope');
  } finally {
    for (const c of abiertas) c.ws.terminate();
  }
});
