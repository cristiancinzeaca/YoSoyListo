// Verificación de las recompensas de AdMob (server-side verification, SSV).
// AdMob llama a /api/ads/ssv con la recompensa firmada (ECDSA P-256 + SHA-256); las claves públicas
// están en verifier-keys.json y se guardan en memoria unas horas.
const crypto = require('crypto');

const KEYS_URL = 'https://www.gstatic.com/admob/reward/verifier-keys.json';
const KEYS_TTL = 6 * 60 * 60_000;
let cache = { at: 0, keys: null };
let fetchKeys = async () => {
  const res = await fetch(KEYS_URL);
  if (!res.ok) throw new Error(`verifier-keys ${res.status}`);
  return (await res.json()).keys || [];
};

async function keyFor(keyId, { refresh = false } = {}) {
  if (refresh || !cache.keys || Date.now() - cache.at > KEYS_TTL) {
    cache = { at: Date.now(), keys: await fetchKeys() };
  }
  return cache.keys.find((k) => String(k.keyId) === String(keyId)) || null;
}

// rawQuery: la query tal cual llegó (sin el «?»). Lo firmado es todo lo que va antes de «&signature=».
async function verify(rawQuery) {
  const at = rawQuery.indexOf('&signature=');
  if (at < 0) return { ok: false, reason: 'sin firma' };
  const message = rawQuery.slice(0, at);
  const params = new URLSearchParams(rawQuery);
  const signature = params.get('signature');
  const keyId = params.get('key_id');
  if (!signature || !keyId) return { ok: false, reason: 'sin firma' };
  let key = await keyFor(keyId);
  if (!key) key = await keyFor(keyId, { refresh: true });
  if (!key) return { ok: false, reason: 'clave desconocida' };
  const sig = Buffer.from(signature.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
  const ok = crypto.verify('sha256', Buffer.from(message, 'utf8'), key.pem, sig);
  return ok ? { ok: true, params } : { ok: false, reason: 'firma no válida' };
}

// Solo para los tests.
function setKeySourceForTests(fn) {
  fetchKeys = fn;
  cache = { at: 0, keys: null };
}

module.exports = { verify, setKeySourceForTests };
