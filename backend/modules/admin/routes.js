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

module.exports = router;
