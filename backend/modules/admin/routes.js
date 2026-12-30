// Panel de administración: actividad (registros, partidas, quién está conectado).
const express = require('express');
const { requireAdmin } = require('../../core/http');
const { getDb, dbError } = require('../../core/db');
const live = require('../../core/live');
const { levelFromXp } = require('../heroes/catalog');

const router = express.Router();
router.use(requireAdmin);

router.get('/stats', async (req, res) => {
  const { data, error } = await getDb().rpc('admin_stats');
  if (error) throw dbError(error, 'admin.stats');
  const stats = (data && data[0] && data[0].stats) || {};
  for (const p of stats.recent_players || []) p.level = levelFromXp(p.xp).level;
  res.json({ ...stats, online: live.stats(), at: new Date().toISOString() });
});

// Invitados nuevos por día de llegada y origen: cuántos responden, terminan, repiten y vuelven.
// Solo números (ni nombres ni correos). ?days=N: días hacia atrás (1–90; 30 si no se dice).
router.get('/cohorts', async (req, res) => {
  const asked = parseInt(req.query.days, 10);
  const days = Number.isFinite(asked) ? Math.min(90, Math.max(1, asked)) : 30;
  const { data, error } = await getDb().rpc('admin_cohorts', { p_days: days });
  if (error) throw dbError(error, 'admin.cohorts');
  res.json({ days, cohorts: (data && data[0] && data[0].cohorts) || [] });
});

// TEMPORAL (30-dic-2026): qué cabeceras de dirección llegan de verdad del proxy de Railway, para arreglar
// core/clientIp.js. Solo con la clave del panel y sin guardar nada. Las direcciones salen con dos octetos y
// una huella corta (con una sal que no sale de aquí) para compararlas entre sí. Se quita con el arreglo.
router.get('/debug/ip', (req, res) => {
  const crypto = require('crypto');
  const { clientIp } = require('../../core/clientIp');
  const salt = crypto.randomBytes(8);
  const mask = (t) =>
    t
      .replace(/\b(\d{1,3}\.\d{1,3})\.\d{1,3}\.\d{1,3}\b/g, '$1.x.x')
      .replace(/\b([0-9a-f]{1,4}:[0-9a-f]{0,4}):[0-9a-f:]{2,}/gi, '$1:…');
  const entry = (v) => {
    const t = String(v == null ? '' : v).trim();
    return { show: mask(t).slice(0, 60), fp: crypto.createHash('sha256').update(salt).update(t.toLowerCase()).digest('hex').slice(0, 8) };
  };
  const SHOW = /ip|forward|client|real|envoy|fastly|^cf-|^via$|railway|^host$/i;
  const HIDE = /^(x-admin-key|cookie|authorization)$/i;
  const names = [];
  const lines = [];
  for (let i = 0; i < req.rawHeaders.length; i += 2) {
    const name = req.rawHeaders[i].toLowerCase();
    names.push(name);
    if (SHOW.test(name) && !HIDE.test(name)) lines.push({ name, entries: String(req.rawHeaders[i + 1]).split(',').map(entry) });
  }
  res.json({
    headerNames: [...new Set(names)].sort(),
    lines, // en el orden en que llegaron, con los repetidos
    socket: entry(req.socket.remoteAddress),
    reqIp: entry(req.ip),
    clientIp: entry(clientIp(req)),
  });
});

module.exports = router;
