// Las funciones SQL del panel, en PostgreSQL de verdad (ver test/sqlDb.js).
const test = require('node:test');
const assert = require('node:assert/strict');
const { abrirBase, disponible } = require('./sqlDb');

const skip = disponible() ? false : 'falta @electric-sql/pglite (npm i --no-save @electric-sql/pglite)';
let db;

test.before(async () => {
  if (!skip) db = await abrirBase();
});
test.after(async () => {
  if (db) await db.close();
});

const stats = async () => (await db.query('select * from admin_stats()')).rows[0].stats;

// En producción el archivo entero se ejecuta de una vez en cada arranque (core/migrate.js).
test('schema.sql se puede volver a ejecutar entero sobre una base que ya lo tiene', { skip }, async () => {
  const fs = require('fs');
  const path = require('path');
  await assert.doesNotReject(db.exec(fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8')));
});

test('admin_stats: las marcas /@… no cuentan como visitas y «Terminan» sale por origen y por día', { skip }, async () => {
  await db.exec(`
    truncate visits;
    insert into visits (day, source, page, views, uniques)
    select (now() at time zone 'Europe/Madrid')::date, 'fb_reto_pyr', v.page, v.views, v.uniques
    from (values ('/reto', 3, 2), ('/@juega', 2, 2), ('/@juega/reto', 2, 2), ('/@fin', 1, 1), ('/@fin/reto', 1, 1)) as v(page, views, uniques);
  `);
  const s = await stats();
  assert.deepEqual(s.visits_14d, { views: 3, uniques: 2 }, 'solo las páginas son visitas');
  assert.deepEqual(s.visit_sources, [{ source: 'fb_reto_pyr', uniques: 2, views: 3, players: 2, finished: 1, modes: { reto: 2 } }]);
  assert.deepEqual(s.visit_pages, [{ page: '/reto', views: 3, uniques: 2 }]);
  const hoy = s.per_day.at(-1);
  assert.deepEqual(
    { visitors: hoy.visitors, players_web: hoy.players_web, finished_web: hoy.finished_web },
    { visitors: 2, players_web: 2, finished_web: 1 }
  );
});
