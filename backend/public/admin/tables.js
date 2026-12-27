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

  // Invitados nuevos por día de llegada y origen (/api/admin/cohorts). Un dato que aún no se puede leer
  // (el día siguiente no ha pasado entero, o no han pasado los 7 días) no es un cero: «—» o «N (parcial)».
  function cohorts(data) {
    const day = (d) => `${String(d).slice(8, 10)}/${String(d).slice(5, 7)}`;
    return {
      headers: ['Día', 'Origen', 'Nuevos', 'Responden', 'Terminan', 'Repiten', 'Vuelven al día siguiente', 'Vuelven en 7 días', 'Guardan cuenta'],
      rows: ((data && data.cohorts) || []).map((c) => [
        day(c.day),
        c.src,
        c.new || 0,
        c.answered || 0,
        c.finished || 0,
        c.again || 0,
        c.back_d1 === null || c.back_d1 === undefined ? '—' : c.back_d1,
        c.back_7d === null || c.back_7d === undefined ? `${c.back_so_far || 0} (parcial)` : c.back_7d,
        c.saved || 0,
      ]),
    };
  }

  window.AdminTables = { sources, cohorts };
})();
