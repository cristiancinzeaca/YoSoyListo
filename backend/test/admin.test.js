const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../core/server');
const { setDbForTests } = require('../core/db');
const { createFakeDb } = require('./fakeDb');
const { login } = require('./login');

test('panel de administración: actividad solo con la clave', async () => {
  process.env.ADMIN_KEY = 'clave-de-prueba';
  setDbForTests(createFakeDb());
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    await login(base, 'Recién Llegada');
    assert.equal((await fetch(`${base}/api/admin/stats`)).status, 401);
    const res = await fetch(`${base}/api/admin/stats`, { headers: { 'X-Admin-Key': 'clave-de-prueba' } });
    assert.equal(res.status, 200);
    const s = await res.json();
    assert.ok(s.players >= 1);
    const me = s.recent_players.find((p) => p.name === 'Recién Llegada');
    assert.ok(me, 'aparece entre los últimos registros');
    assert.equal(me.level, 1);
    assert.ok('email' in me, 'el panel recibe el correo completo');
  } finally {
    server.close();
  }
});

test('cohortes de invitados: solo con la clave, por día y origen, sin nombres', async () => {
  process.env.ADMIN_KEY = 'clave-de-prueba';
  setDbForTests(createFakeDb());
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const clave = { 'X-Admin-Key': 'clave-de-prueba' };
  try {
    const invitado = async (src) => {
      const res = await fetch(`${base}/api/players/portal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) Chrome/159.0.0.0 Mobile Safari/537.36' },
        body: JSON.stringify({ source: 'web', src }),
      });
      return (await res.json()).player.name;
    };
    const nombres = [await invitado('fb_reto_pyr'), await invitado('fb_reto_pyr'), await invitado('wa_reto')];
    assert.equal((await fetch(`${base}/api/admin/cohorts`)).status, 401);
    const res = await fetch(`${base}/api/admin/cohorts`, { headers: clave });
    assert.equal(res.status, 200);
    const texto = await res.text();
    const cuerpo = JSON.parse(texto);
    assert.equal(cuerpo.days, 30);
    assert.deepEqual(
      cuerpo.cohorts.map((c) => [c.src, c.new]),
      [
        ['fb_reto_pyr', 2],
        ['wa_reto', 1],
      ]
    );
    for (const n of nombres) assert.equal(texto.includes(n), false, 'sin nombres de jugadores');
    const dias = async (q) => (await (await fetch(`${base}/api/admin/cohorts?days=${q}`, { headers: clave })).json()).days;
    assert.equal(await dias('500'), 90, 'como mucho 90 días');
    assert.equal(await dias('7'), 7);
    assert.equal(await dias('-3'), 1);
    assert.equal(await dias('abc'), 30);
  } finally {
    server.close();
  }
});
