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

// Mediodía de Madrid de hace `dias` días (0 = hoy), como texto SQL: así la prueba no depende de la hora a la que corre.
const mediodia = (dias, minutos = 0) =>
  `((((now() at time zone 'Europe/Madrid')::date - ${dias}) + time '12:00' + interval '${minutos} minutes') at time zone 'Europe/Madrid')`;
const dia = (dias) => `to_char((now() at time zone 'Europe/Madrid')::date - ${dias}, 'YYYY-MM-DD')`;

async function invitado(nombre, dias, fuente, extra = '') {
  const { rows } = await db.query(
    `insert into players (name, token_hash, portal_source, guest_at, created_at, last_seen_at, first_src ${extra ? ', google_sub' : ''})
     values ($1, $1 || '-hash', 'web', ${mediodia(dias)}, ${mediodia(dias)}, ${mediodia(dias)}, $2 ${extra ? ', $3' : ''}) returning id`,
    extra ? [nombre, fuente, extra] : [nombre, fuente]
  );
  return rows[0].id;
}
const blitz = (id, dias, minutos, respuestas, terminado) =>
  db.query(
    `insert into blitz_sessions (question_ids, answered_count, started_at, ends_at, finished_at, player_id)
     values ('{}', $2, ${mediodia(dias, minutos)}, ${mediodia(dias, minutos + 1)}, ${terminado ? mediodia(dias, minutos + 1) : 'null'}, $1)`,
    [id, respuestas]
  );

test('admin_cohorts: por día de llegada y origen, quién responde, termina, repite y vuelve', { skip }, async () => {
  await db.exec('truncate players cascade; truncate blitz_sessions, daily_runs, matches cascade;');
  // Cinco invitados que llegaron hace 3 días por «fb_reto_pyr».
  await invitado('SoloPerfil', 3, 'fb_reto_pyr');
  const b = await invitado('DosRespuestas', 3, 'fb_reto_pyr');
  await blitz(b, 3, 1, 2, false);
  const c = await invitado('RetoYVuelve', 3, 'fb_reto_pyr');
  await db.query(
    `insert into daily_runs (player_id, day, questions, current, status, deadline) values ($1, ${dia(3)}, '[]', 10, 'done', now())`,
    [c]
  );
  await blitz(c, 2, 0, 5, true);
  await db.query(`update players set last_seen_at = ${mediodia(2)} where id = $1`, [c]);
  const d = await invitado('DosBlitz', 3, 'fb_reto_pyr');
  await blitz(d, 3, 1, 9, true);
  await blitz(d, 3, 5, 7, true);
  // Otro del mismo día que solo abre Blitz (la partida arranca sola) y deja correr el reloj sin contestar,
  // ese día y el siguiente: no ha jugado, así que ni responde, ni termina, ni repite, ni vuelve.
  const h = await invitado('SoloAbre', 3, 'fb_reto_pyr');
  await blitz(h, 3, 2, 0, true);
  await blitz(h, 2, 0, 0, false);
  // Uno de ayer por «wa_reto» que hoy ha jugado: su día siguiente aún no ha pasado entero.
  const e = await invitado('DeAyer', 1, 'wa_reto');
  await blitz(e, 0, 0, 3, true);
  // Dos de hace 10 días, de antes de guardar la fuente: uno volvió al tercer día (partida online) y guardó su
  // cuenta; el otro solo jugó al noveno día, fuera de sus 7 días.
  const f = await invitado('Antiguo', 10, null, 'google-sub-1');
  const partida = (
    await db.query(
      `insert into matches (mode, question_count, started_at, finished_at) values ('conquista', 12, ${mediodia(7)}, ${mediodia(7, 9)}) returning id`
    )
  ).rows[0].id;
  await db.query(
    `insert into match_players (match_id, player_id, name, is_bot, score, correct_count, position) values ($1, $2, 'Antiguo', false, 10, 5, 1), ($1, null, 'Bot', true, 5, 2, 2)`,
    [partida, f]
  );
  const g = await invitado('Tardio', 10, null);
  await blitz(g, 1, 0, 4, true);
  // No son invitados de la web: una cuenta de portal y un registro directo con Google.
  await db.query(`insert into players (name, token_hash, portal_source) values ('DePortal', 'portal-hash', 'crazygames')`);
  await db.query(`insert into players (name, token_hash, google_sub) values ('ConGoogle', 'google-hash', 'google-sub-2')`);

  const cohortes = async (sql) => (await db.query(sql)).rows[0].cohorts;
  const filas = await cohortes('select * from admin_cohorts()');
  assert.deepEqual(filas, [
    { day: (await db.query(`select ${dia(1)} as d`)).rows[0].d, src: 'wa_reto', new: 1, answered: 1, finished: 1, again: 0, back_d1: null, back_7d: null, back_so_far: 1, seen_later: 0, saved: 0 },
    { day: (await db.query(`select ${dia(3)} as d`)).rows[0].d, src: 'fb_reto_pyr', new: 5, answered: 3, finished: 2, again: 2, back_d1: 1, back_7d: null, back_so_far: 1, seen_later: 1, saved: 0 },
    { day: (await db.query(`select ${dia(10)} as d`)).rows[0].d, src: '?', new: 2, answered: 1, finished: 1, again: 0, back_d1: 0, back_7d: 1, back_so_far: 1, seen_later: 0, saved: 1 },
  ]);
  assert.equal(JSON.stringify(filas).includes('RetoYVuelve'), false, 'sin nombres');
  assert.deepEqual((await cohortes('select * from admin_cohorts(2)')).map((f) => f.src), ['wa_reto'], 'solo los días pedidos');
  await db.exec('truncate players cascade;');
  assert.deepEqual(await cohortes('select * from admin_cohorts()'), [], 'sin invitados, lista vacía');
});
