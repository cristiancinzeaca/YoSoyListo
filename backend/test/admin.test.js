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

// TEMPORAL (30-dic-2026): se quita junto con /api/admin/debug/ip.
test('diagnóstico temporal de direcciones: solo con la clave y sin direcciones completas', async () => {
  process.env.ADMIN_KEY = 'clave-de-prueba';
  setDbForTests(createFakeDb());
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.equal((await fetch(`${base}/api/admin/debug/ip`)).status, 401);
    const res = await fetch(`${base}/api/admin/debug/ip`, {
      headers: { 'X-Admin-Key': 'clave-de-prueba', 'X-Real-IP': '83.46.10.20', 'X-Forwarded-For': '1.2.3.4, 83.46.10.20', Cookie: 'sesion=secreta' },
    });
    assert.equal(res.status, 200);
    const text = await res.text();
    for (const secreto of ['83.46.10.20', '1.2.3.4', 'clave-de-prueba', 'secreta']) assert.equal(text.includes(secreto), false, secreto);
    const d = JSON.parse(text);
    const real = d.lines.find((l) => l.name === 'x-real-ip');
    const fwd = d.lines.find((l) => l.name === 'x-forwarded-for');
    assert.deepEqual(real.entries.map((e) => e.show), ['83.46.x.x']);
    assert.deepEqual(fwd.entries.map((e) => e.show), ['1.2.x.x', '83.46.x.x']);
    assert.equal(fwd.entries[1].fp, real.entries[0].fp, 'la misma dirección da la misma huella');
    assert.notEqual(fwd.entries[0].fp, real.entries[0].fp);
    assert.equal(d.clientIp.fp, real.entries[0].fp);
    assert.ok(d.headerNames.includes('x-admin-key') && d.headerNames.includes('cookie'), 'los nombres sí, los valores no');
  } finally {
    server.close();
  }
});
