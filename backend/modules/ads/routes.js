// Anuncios con recompensa (solo en la app de Android).
// 1) La app pide un vale: POST /api/ads/reward → { nonce }.
// 2) Enseña el anuncio con user_id = jugador y custom_data = vale.
// 3) AdMob avisa a /api/ads/ssv (firmado); ahí se dan las monedas. Así nadie puede darse monedas a mano.
// 4) La app pregunta GET /api/ads/reward/:nonce hasta ver «granted».
const express = require('express');
const { httpError, isUuid } = require('../../core/http');
const { getDb, dbError } = require('../../core/db');
const { rateLimit } = require('../../core/rateLimit');
const { requirePlayer } = require('../players/auth');
const ssv = require('./ssv');

const REWARD = { coins: 30, perDay: 5 };
const router = express.Router();

// Inicio del día de hoy en Madrid, como instante ISO.
function madridDayStart(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  const offset = asUtc - Math.floor(now.getTime() / 1000) * 1000;
  return new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day) - offset).toISOString();
}

async function grantedToday(playerId) {
  const { data, error } = await getDb().from('ad_rewards').select('nonce').eq('player_id', playerId).eq('status', 'granted').gte('granted_at', madridDayStart());
  if (error) throw dbError(error, 'ads.count');
  return (data || []).length;
}

router.get('/status', requirePlayer, async (req, res) => {
  const used = await grantedToday(req.player.id);
  res.json({ coins: REWARD.coins, perDay: REWARD.perDay, left: Math.max(0, REWARD.perDay - used) });
});

router.post('/reward', rateLimit({ windowMs: 60_000, max: 10 }), requirePlayer, async (req, res) => {
  const used = await grantedToday(req.player.id);
  if (used >= REWARD.perDay) throw httpError(429, `Hoy ya has visto ${REWARD.perDay} anuncios. ¡Vuelve mañana!`);
  const { data, error } = await getDb().from('ad_rewards').insert({ player_id: req.player.id, status: 'pending', coins: REWARD.coins }).select('nonce').single();
  if (error) throw dbError(error, 'ads.create');
  res.status(201).json({ nonce: data.nonce, coins: REWARD.coins, left: REWARD.perDay - used });
});

router.get('/reward/:nonce', requirePlayer, async (req, res) => {
  if (!isUuid(req.params.nonce)) throw httpError(400, 'vale no válido');
  const { data, error } = await getDb().from('ad_rewards').select('status, coins, player_id').eq('nonce', req.params.nonce).maybeSingle();
  if (error) throw dbError(error, 'ads.get');
  if (!data || data.player_id !== req.player.id) throw httpError(404, 'vale no encontrado');
  const { data: p } = await getDb().from('players').select('coins').eq('id', req.player.id).maybeSingle();
  res.json({ status: data.status, coins: data.coins, balance: p ? p.coins : null });
});

// Llamada de AdMob. Siempre 200 (si no, AdMob reintenta), salvo firma mala.
router.get('/ssv', async (req, res) => {
  const raw = (req.originalUrl.split('?')[1] || '');
  if (!raw) return res.type('text').send('ok'); // comprobación de la URL desde la consola de AdMob
  const result = await ssv.verify(raw);
  if (!result.ok) return res.status(400).type('text').send(result.reason);
  const p = result.params;
  const nonce = p.get('custom_data');
  const userId = p.get('user_id');
  const tx = p.get('transaction_id');
  if (!isUuid(nonce || '') || !isUuid(userId || '')) return res.type('text').send('ignorado');
  const db = getDb();
  const { data: rows, error } = await db
    .from('ad_rewards')
    .update({ status: 'granted', transaction_id: tx, granted_at: new Date().toISOString() })
    .eq('nonce', nonce)
    .eq('player_id', userId)
    .eq('status', 'pending')
    .select('coins');
  if (error) {
    if (error.code === '23505') return res.type('text').send('repetido');
    throw dbError(error, 'ads.ssv');
  }
  if (!rows || !rows.length) return res.type('text').send('ya usado');
  // Tope diario también aquí (por si se pidieron varios vales a la vez).
  if ((await grantedToday(userId)) > REWARD.perDay) {
    await db.from('ad_rewards').update({ status: 'over_cap' }).eq('nonce', nonce);
    return res.type('text').send('tope');
  }
  const { error: cErr } = await db.rpc('add_coins', { p_id: userId, p_amount: rows[0].coins, p_reason: `ad:${nonce}` });
  if (cErr) throw dbError(cErr, 'ads.coins');
  res.type('text').send('ok');
});

module.exports = router;
module.exports.REWARD = REWARD;
module.exports.madridDayStart = madridDayStart;
