// Las tablas del panel de administración (public/admin/tables.js): qué columnas y qué filas salen de los datos.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function tablas() {
  const win = {};
  win.window = win;
  vm.createContext(win);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'admin', 'tables.js'), 'utf8'), win, { filename: 'tables.js' });
  return win.AdminTables;
}
// Los arrays creados dentro de vm no son «los mismos» Array para deepEqual: se comparan como datos.
const datos = (x) => JSON.parse(JSON.stringify(x));

test('panel: la tabla de orígenes enseña cuántos terminan una partida', () => {
  const t = tablas().sources({
    visit_sources: [
      { source: 'fb_reto_pyr', uniques: 4, views: 9, players: 3, finished: 2, modes: { blitz: 1, reto: 3 } },
      { source: 'directo', uniques: 0, views: 0, players: 0, modes: {} },
    ],
  });
  assert.deepEqual(datos(t.headers), ['Origen (14 días)', 'Visitantes', 'Juegan', '% juegan', 'Terminan', 'Modos']);
  assert.deepEqual(datos(t.rows), [
    ['fb_reto_pyr', 4, 3, '75 %', 2, 'reto 3 · blitz 1'],
    ['directo', 0, 0, '—', 0, '—'],
  ]);
  assert.deepEqual(datos(tablas().sources({}).rows), [], 'sin datos, sin filas');
});

test('panel: la tabla de cohortes distingue «sin dato todavía» de cero', () => {
  const t = tablas().cohorts({
    cohorts: [
      { day: '2026-12-29', src: 'wa_reto', new: 3, answered: 2, finished: 1, again: 1, back_d1: null, back_7d: null, back_so_far: 1, seen_later: 1, saved: 0 },
      { day: '2026-12-20', src: 'fb_reto_pyr', new: 5, answered: 4, finished: 3, again: 2, back_d1: 0, back_7d: 2, back_so_far: 2, seen_later: 3, saved: 1 },
    ],
  });
  assert.deepEqual(datos(t.headers), [
    'Día',
    'Origen',
    'Nuevos',
    'Responden',
    'Terminan',
    'Repiten',
    'Vuelven al día siguiente',
    'Vuelven en 7 días',
    'Guardan cuenta',
  ]);
  assert.deepEqual(datos(t.rows), [
    ['29/12', 'wa_reto', 3, 2, 1, 1, '—', '1 (parcial)', 0],
    ['20/12', 'fb_reto_pyr', 5, 4, 3, 2, 0, 2, 1],
  ]);
  assert.deepEqual(datos(tablas().cohorts({}).rows), []);
});
