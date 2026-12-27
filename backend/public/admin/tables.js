// Tablas del panel que salen de /api/admin/stats: de los datos a cabeceras y filas, sin tocar la página
// (admin.js las pinta con table()). Separadas para poder probarlas sin navegador.
(function () {
  const pct = (a, b) => (b ? `${Math.round((a / b) * 100)} %` : '—');
  const modes = (m) => Object.entries(m || {}).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(' · ') || '—';

  // Por origen de entrada: cuántos visitan, cuántos contestan una pregunta y cuántos terminan una partida.
  function sources(stats) {
    return {
      headers: ['Origen (14 días)', 'Visitantes', 'Juegan', '% juegan', 'Terminan', 'Modos'],
      rows: ((stats && stats.visit_sources) || []).map((x) => [
        x.source,
        x.uniques || 0,
        x.players || 0,
        pct(x.players || 0, x.uniques || 0),
        x.finished || 0,
        modes(x.modes),
      ]),
    };
  }

  window.AdminTables = { sources };
})();
