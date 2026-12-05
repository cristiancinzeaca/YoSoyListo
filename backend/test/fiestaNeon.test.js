const test = require('node:test');
const assert = require('node:assert/strict');
const WebSocket = require('ws');
const { createServer } = require('../core/server');

function open(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    ws.inbox = [];
    ws.on('message', (raw) => ws.inbox.push(JSON.parse(raw)));
    ws.once('open', () => resolve(ws));
    ws.once('error', reject);
  });
}
async function next(ws, t) {
  for (let i = 0; i < 100; i++) {
    const idx = ws.inbox.findIndex((m) => m.t === t);
    if (idx >= 0) return ws.inbox.splice(idx, 1)[0];
    await new Promise((r) => setTimeout(r, 20));
  }
  throw new Error(`sin mensaje ${t}`);
}

test('Fiesta Neón: sala, unión de móvil y relevo de movimiento', async () => {
  const server = createServer();
  await new Promise((r) => server.listen(0, r));
  const base = `ws://127.0.0.1:${server.address().port}`;
  try {
    const host = await open(`${base}/jocneon/ws`);
    host.send(JSON.stringify({ t: 'create' }));
    const created = await next(host, 'created');
    assert.match(created.code, /^[A-Z]{4}$/);
    assert.ok(created.url.endsWith(`/jocneon/m?sala=${created.code}`));
    assert.ok(created.qr.startsWith('data:image/png'));

    const phone = await open(`${base}/jocneon/ws`);
    phone.send(JSON.stringify({ t: 'join', code: created.code.toLowerCase(), name: '<Cris>' }));
    const joined = await next(phone, 'joined');
    assert.equal(joined.name, 'Cris');
    const { list } = await next(host, 'players');
    assert.equal(list.length, 1);

    phone.send(JSON.stringify({ t: 'm', d: { a: 20 } }));
    const m = await next(host, 'm');
    assert.equal(m.id, list[0].id);
    assert.equal(m.d.a, 20);

    host.send(JSON.stringify({ t: 'toPlayer', id: list[0].id, msg: { type: 'vibrate', ms: 50 } }));
    assert.equal((await next(phone, 'host')).msg.type, 'vibrate');

    const bad = await open(`${base}/jocneon/ws`);
    bad.send(JSON.stringify({ t: 'join', code: 'ZZZZ', name: 'x' }));
    assert.equal((await next(bad, 'error')).error, 'Sala no encontrada');

    host.close();
    assert.equal((await next(phone, 'host')).msg.type, 'closed');
    phone.close(); bad.close();

    // el WebSocket del juego principal sigue funcionando
    const main = await open(`${base}/ws`);
    main.close();
  } finally {
    server.multiplayer.close();
    server.fiestaNeon.close();
    await new Promise((r) => server.close(r));
  }
});
