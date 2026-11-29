const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('crypto');
const { createApp } = require('../core/server');
const { setDbForTests } = require('../core/db');
const { createFakeDb } = require('./fakeDb');
const { login } = require('./login');
const ssv = require('../modules/ads/ssv');
const { REWARD, madridDayStart } = require('../modules/ads/routes');

const { privateKey, publicKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
const KEY_ID = 3335741209;
ssv.setKeySourceForTests(async () => [{ keyId: KEY_ID, pem: publicKey.export({ type: 'spki', format: 'pem' }) }]);

function signedQuery(fields) {
  const msg = new URLSearchParams(fields).toString();
  const sig = crypto.sign('sha256', Buffer.from(msg), privateKey).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${msg}&signature=${sig}&key_id=${KEY_ID}`;
}

let server;
let base;
let db;
test.before(async () => {
  db = createFakeDb();
  setDbForTests(db);
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => server.close());

const api = (path, token, opts = {}) => fetch(`${base}${path}`, { ...opts, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) } });

test('las monedas solo llegan con la llamada firmada de AdMob, una vez y con tope diario', async () => {
  const me = await login(base, 'Anuncios');
  const token = me.token;
  const playerId = me.player.id;
  const start = db.tables.players.find((p) => p.id === playerId).coins;

  assert.equal((await api('/api/ads/reward', null, { method: 'POST' })).status, 401);
  const { nonce } = await (await api('/api/ads/reward', token, { method: 'POST' })).json();
  assert.ok(nonce);
  assert.equal((await (await api(`/api/ads/reward/${nonce}`, token)).json()).status, 'pending');

  // Sin firma o con firma falsa: nada.
  assert.equal((await fetch(`${base}/api/ads/ssv`)).status, 200);
  const fields = { ad_network: '5450213213286189855', ad_unit: '5425779461', custom_data: nonce, reward_amount: '1', reward_item: 'Reward', timestamp: String(Date.now()), transaction_id: 'tx-1', user_id: playerId };
  const good = signedQuery(fields);
  const forged = good.replace('reward_amount=1', 'reward_amount=9');
  assert.equal((await fetch(`${base}/api/ads/ssv?${forged}`)).status, 400);
  assert.equal(db.tables.players.find((p) => p.id === playerId).coins, start);

  // Firma buena: monedas. Repetida: nada más.
  assert.equal(await (await fetch(`${base}/api/ads/ssv?${good}`)).text(), 'ok');
  assert.equal(await (await fetch(`${base}/api/ads/ssv?${good}`)).text(), 'ya usado');
  const done = await (await api(`/api/ads/reward/${nonce}`, token)).json();
  assert.equal(done.status, 'granted');
  assert.equal(done.balance, start + REWARD.coins);

  // Otro jugador no puede consultar ni cobrar el vale.
  const other = await login(base, 'Otro');
  assert.equal((await api(`/api/ads/reward/${nonce}`, other.token)).status, 404);

  // Tope diario.
  for (let i = 1; i < REWARD.perDay; i++) {
    const r = await (await api('/api/ads/reward', token, { method: 'POST' })).json();
    await fetch(`${base}/api/ads/ssv?${signedQuery({ ...fields, custom_data: r.nonce, transaction_id: `tx-${i + 1}` })}`);
  }
  assert.equal((await (await api('/api/ads/status', token)).json()).left, 0);
  assert.equal((await api('/api/ads/reward', token, { method: 'POST' })).status, 429);
  assert.equal(db.tables.players.find((p) => p.id === playerId).coins, start + REWARD.coins * REWARD.perDay);
});

test('inicio del día en Madrid', () => {
  assert.equal(madridDayStart(new Date('2026-11-29T23:30:00Z')), '2026-11-29T23:00:00.000Z');
  assert.equal(madridDayStart(new Date('2026-07-01T10:00:00Z')), '2026-06-30T22:00:00.000Z');
});

test('app-ads.txt', async () => {
  const t = await (await fetch(`${base}/app-ads.txt`)).text();
  assert.match(t, /google\.com, pub-4939350623141875, DIRECT, f08c47fec0942fa0/);
});
