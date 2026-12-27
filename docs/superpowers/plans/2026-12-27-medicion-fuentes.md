# Medición por fuente Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** que el panel de administración diga, por fuente de entrada, cuántos invitados nuevos terminan una partida y cuántos vuelven otro día.

**Architecture:** el navegador ya avisa de la visita y de la primera respuesta (`/api/visit`, marcas `/@juega`); se añade la marca `/@fin` con el mismo camino. Para las vueltas se guarda la fuente de la primera entrada en el perfil anónimo de invitado (`players.first_src`) y una función SQL nueva (`admin_cohorts`) cuenta, por día y fuente, lo que cada perfil hizo según las tablas de partidas que ya existen.

**Tech Stack:** Node 22, Express 5, PostgreSQL (`backend/db/schema.sql`, se ejecuta entero en cada arranque), `node --test`, JS de navegador sin compilar.

**Spec:** `docs/superpowers/specs/2026-12-27-medicion-fuentes-design.md`

## Global Constraints

- Sin cookies ni datos personales; `/api/admin/cohorts` no devuelve nombres ni correos.
- Ningún campo actual de `/api/admin/stats` cambia de nombre ni desaparece.
- `schema.sql` tiene que poder ejecutarse varias veces (`add column if not exists`, `create or replace`).
- Textos del panel en español. Comentarios del código en español, como el resto del repo.
- Regla del repo: PR + `npm test` (en `backend/`). `main` se despliega solo en Railway.
- No se toca nada de publicación ni las cuentas que crean los robots en `/portal`.

## Review Focus

1. JS antiguo en caché (hasta 1 h): `POST /api/players/portal` sin `src` ni `ref` tiene que seguir creando el invitado, con `first_src` = `directo` (Tarea 4).
2. Las marcas `/@fin` no pueden inflar visitantes ni páginas del panel (Tarea 3, prueba SQL).
3. El día siguiente sin terminar es «sin dato» (`null`), no 0 (Tarea 5, prueba SQL).
4. Rangos de IP de Meta: `66.220.144.10` es Meta, `66.220.0.1` no (Tarea 1).
5. Almacenamiento del navegador bloqueado: los avisos no fallan; como mucho se repiten y el servidor no cuenta dos veces al mismo visitante en la misma marca (Tareas 1 y 2).

---

### Task 1: Visitas: fuera el robot de Meta y marcas `/@…` contadas aparte

**Files:**
- Modify: `backend/modules/visits/index.js`
- Test: `backend/test/visits.test.js` (nuevo)

**Interfaces:**
- Produces: `isMetaIp(ip: string): boolean` exportada; `createVisits().beacon(req, res)` ignora UA de Meta e IP de Meta; cualquier página que empiece por `/@` es única por visitante y marca.

- [ ] **Step 1: Write the failing tests** en `backend/test/visits.test.js`, llamando a `beacon` con peticiones simuladas (`{ ip, body, hostname, get }`) y leyendo `_peek()`:

```js
test('visitas: el robot de Meta no cuenta (por navegador y por IP)', () => {
  // UA con «meta-webindexer/1.1» o «meta-externalagent/1.1» → nada en _peek()
  // IP 173.252.83.4 con UA de Chrome de móvil → nada en _peek()
  // IP 83.46.10.20 con el mismo UA → 1 fila { source: 'directo', page: '/', views: 1, uniques: 1 }
});
test('isMetaIp: solo los rangos de Meta', () => {
  assert.equal(isMetaIp('66.220.144.10'), true);
  assert.equal(isMetaIp('66.220.0.1'), false);
  assert.equal(isMetaIp('::ffff:69.171.230.52'), true);
  assert.equal(isMetaIp('2a03:2880:f0ff::1'), true);
  assert.equal(isMetaIp('83.46.10.20'), false);
  assert.equal(isMetaIp(undefined), false);
});
test('visitas: /@fin cuenta una vez por visitante y marca, aparte de la visita', () => {
  // mismo visitante: '/reto', '/@juega', '/@fin', '/@fin/reto', '/@fin' (repetida)
  // → '/reto' uniques 1; '/@juega' uniques 1; '/@fin' views 2, uniques 1; '/@fin/reto' uniques 1
});
```

- [ ] **Step 2:** `cd backend && node --test test/visits.test.js` → FAIL (`isMetaIp is not a function`).
- [ ] **Step 3: Implement.** `BOTS` gana `meta-external|meta-webindexer`. `isMetaIp` con esta lista (AS32934): `31.13.24.0/21, 31.13.64.0/18, 45.64.40.0/22, 66.220.144.0/20, 69.63.176.0/20, 69.171.224.0/19, 74.119.76.0/22, 102.132.96.0/20, 103.4.96.0/22, 129.134.0.0/16, 157.240.0.0/16, 173.252.64.0/18, 179.60.192.0/22, 185.60.216.0/22, 204.15.20.0/22` y el prefijo IPv6 `2a03:2880:`. En `record`, la marca única pasa de `page.startsWith('/@juega')` a `page.startsWith('/@')`.
- [ ] **Step 4:** `node --test test/visits.test.js` → PASS.
- [ ] **Step 5: Commit** `Visitas: sin el robot de Meta y con marcas /@fin`.

### Task 2: El navegador avisa cuando termina una partida

**Files:**
- Modify: `backend/public/js/visit.js`, `backend/public/js/api.js`, `backend/public/js/conquista.js`, `backend/public/js/online.js`
- Test: `backend/test/visitClient.test.js` (nuevo; ejecuta los scripts con `node:vm` y un `window` simulado)

**Interfaces:**
- Produces: `window.YSLFinished(mode: 'blitz'|'reto'|'conquista'|'pareja'|'duelo')`: una vez por sesión manda `{ page: '/@fin', src, ref }` y, una vez por sesión y modo, `{ page: '/@fin/<mode>', src, ref }`, con la fuente guardada en `ysl_origin`.

- [ ] **Step 1: Write the failing tests:**

```js
test('visit.js: YSLFinished avisa /@fin una vez y /@fin/<modo> una vez por modo, con la fuente de entrada', () => {
  // location.search = '?utm_source=fb_reto_pyr' → avisos: '/reto' (src fb_reto_pyr)
  // YSLFinished('reto'); YSLFinished('reto'); YSLFinished('blitz')
  // → '/@fin', '/@fin/reto', '/@fin/blitz', todos con src 'fb_reto_pyr'; nada repetido
});
test('visit.js: sin sessionStorage no falla', () => { /* sessionStorage lanza → YSLFinished no lanza y avisa */ });
test('api.js: avisa al terminar Blitz y al terminar el Reto, no antes', async () => {
  // post('/api/blitz/<id>/finish') resuelto → YSLFinished('blitz')
  // post('/api/daily/runs/<id>/answer') con { done: false } → nada; con { done: true } → YSLFinished('reto')
  // post('/api/blitz/<id>/finish') que falla → nada
});
```

- [ ] **Step 2:** `node --test test/visitClient.test.js` → FAIL.
- [ ] **Step 3: Implement.** `finished(mode)` en `visit.js` junto a `played(mode)` (claves de sesión `ysl_fin` y `ysl_fin_<modo>`). En `api.post`, tras la respuesta: `/api/blitz/:id/finish` → `YSLFinished('blitz')`; `/api/daily/runs/:id/answer` con `done` → `YSLFinished('reto')`. En `conquista.js`, primera vez que se pinta el final (`renderEnd`, dentro de `state.phase !== 'end'`): `YSLFinished` con `pareja` si la ruta empieza por `/pareja`, si no `conquista`. En `online.js`, `onEnd`: `YSLFinished('duelo')`.
- [ ] **Step 4:** `node --test test/visitClient.test.js` → PASS.
- [ ] **Step 5: Commit** `El navegador avisa al terminar la partida (/@fin)`.

### Task 3: El panel separa las marcas y enseña «Terminan»

**Files:**
- Modify: `backend/db/schema.sql` (`admin_stats`), `backend/public/admin/admin.js`, `backend/public/admin/index.html`
- Test: `backend/test/sql.test.js` (nuevo; PostgreSQL de verdad con `@electric-sql/pglite`; si el paquete no está instalado, la prueba se salta)

**Interfaces:**
- Produces: `visit_sources[].finished` (int) y `per_day[].finished_web` (int). Todo lo demás, igual.

- [ ] **Step 1: Write the failing test** (carga `schema.sql`, inserta filas en `visits` para hoy):

```js
// fuente 'fb_reto_pyr': '/reto' (views 3, uniques 2), '/@juega' 2, '/@juega/reto' 2, '/@fin' 1, '/@fin/reto' 1
// admin_stats() →
//   visits_14d = { views: 3, uniques: 2 }
//   visit_sources[0] = { source: 'fb_reto_pyr', uniques: 2, views: 3, players: 2, finished: 1, modes: { reto: 2 } }
//   visit_pages = [{ page: '/reto', views: 3, uniques: 2 }]
//   per_day (hoy) .visitors = 2, .players_web = 2, .finished_web = 1
```

- [ ] **Step 2:** `npm i --no-save @electric-sql/pglite && node --test test/sql.test.js` → FAIL (`finished` no existe; las marcas `/@fin` cuentan como páginas).
- [ ] **Step 3: Implement.** En `admin_stats`, cada `page not like '/@juega%'` pasa a `page not like '/@%'`; `visit_sources` gana `finished` (únicos de `/@fin`); `per_day` gana `finished_web`. En el panel, la tabla de orígenes: `Origen (14 días) · Visitantes · Juegan · % juegan · Terminan · Modos`.
- [ ] **Step 4:** `node --test test/sql.test.js` → PASS.
- [ ] **Step 5: Commit** `Panel: partidas terminadas por origen`.

### Task 4: La fuente de la primera entrada se guarda en el perfil de invitado

**Files:**
- Modify: `backend/db/schema.sql` (columna), `backend/modules/players/service.js`, `backend/modules/players/routes.js`, `backend/public/js/player.js`
- Test: `backend/test/portal.test.js` (añadir), `backend/test/visitClient.test.js` (añadir)

**Interfaces:**
- Consumes: `sourceOf(req)` de `modules/visits`.
- Produces: `createPortal(source, { onCreated, origin })` con `origin = { src, ref, ua, hostname }`; columna `players.first_src text` (hasta 20 caracteres, `[a-z0-9_-]` o un nombre de `sourceOf`). El navegador manda `{ source, src, ref }` en `POST /api/players/portal`.

- [ ] **Step 1: Write the failing tests:**

```js
test('invitado de la web: se guarda la fuente de su primera entrada', async () => {
  // { source: 'web', src: 'FB_Reto_PYR!!' }                    → first_src 'fb_reto_pyr'
  // { source: 'web', ref: 'https://l.facebook.com/l.php?u=x' } → first_src 'facebook'
  // { source: 'web' } (JS antiguo, sin src ni ref)             → first_src 'directo', status 201
});
test('player.js: al crear el invitado manda la fuente aunque visit.js no haya corrido todavía', async () => {
  // location.search '?utm_source=wa_reto', sessionStorage vacío → cuerpo del POST { source: 'web', src: 'wa_reto', ref: '' }
});
```

- [ ] **Step 2:** `node --test test/portal.test.js test/visitClient.test.js` → FAIL.
- [ ] **Step 3: Implement.** `alter table players add column if not exists first_src text;` junto a `guest_at`. `createPortal` calcula la fuente con `sourceOf` sobre una petición simulada (`utm_source` = `origin.src`, `referer` = `origin.ref`, `user-agent` = `origin.ua`). En `player.js`, `portalAccount` lee `ysl_origin` de la sesión o, si aún no existe, `utm_source`/`ref` de la dirección y `document.referrer` externo.
- [ ] **Step 4:** las dos pruebas → PASS.
- [ ] **Step 5: Commit** `Invitados: se guarda la fuente de la primera entrada`.

### Task 5: Tabla de cohortes en el panel

**Files:**
- Modify: `backend/db/schema.sql` (`admin_cohorts`), `backend/modules/admin/routes.js`, `backend/test/fakeDb.js`, `backend/public/admin/admin.js`, `backend/public/admin/index.html`
- Test: `backend/test/admin.test.js` (añadir), `backend/test/sql.test.js` (añadir)

**Interfaces:**
- Produces: `admin_cohorts(p_days int default 30) returns table (cohorts jsonb)`; `GET /api/admin/cohorts?days=N` (1–90, por defecto 30) → `{ days, cohorts: [{ day, src, new, answered, finished, again, back_d1, back_7d, back_so_far, seen_later, saved }] }`, de más reciente a más antiguo. `src` = `first_src` o `?`. `back_d1` es `null` hasta que el día siguiente ha pasado entero (día ≤ hoy − 2, Madrid); `back_7d`, `null` hasta día ≤ hoy − 8; `back_so_far` = los que ya han empezado una partida otro día dentro de esos 7.

- [ ] **Step 1: Write the failing tests:**

```js
test('cohortes: solo con la clave y sin nombres ni correos', async () => {
  // 401 sin clave; con clave: 200, { days: 30, cohorts: [...] }
  // cada fila tiene exactamente: day, src, new, answered, finished, again, back_d1, back_7d, back_so_far, seen_later, saved
  // ?days=500 → days 90
});
// sql.test.js, con 4 invitados que llegaron hace 3 días por 'fb_reto_pyr':
//   A: solo el perfil · B: un Blitz con 2 respuestas, sin terminar · C: Reto terminado ese día y un Blitz al día
//   siguiente · D: dos Blitz terminados ese mismo día y nada después
// → { new: 4, answered: 3, finished: 2, again: 2, back_d1: 1, back_7d: null, back_so_far: 1, saved: 0 }
// y un invitado de ayer por 'wa_reto' → back_d1: null
```

- [ ] **Step 2:** `node --test test/admin.test.js test/sql.test.js` → FAIL.
- [ ] **Step 3: Implement** la función SQL (un renglón por jugador y día a partir de `blitz_sessions`, `daily_runs` y `match_players`+`matches`), la ruta, el doble de `fakeDb` y la tabla del panel: `Día · Origen · Nuevos · Responden · Terminan · Repiten · Vuelven al día siguiente · Vuelven en 7 días · Guardan cuenta` («—» cuando el dato aún no se puede leer; en 7 días, «N (parcial)» mientras no se cierre).
- [ ] **Step 4:** las dos pruebas → PASS.
- [ ] **Step 5: Commit** `Panel: cohortes de invitados por día y origen`.

### Task 6: Tarjeta de la app tras el Reto y versiones de los scripts

**Files:**
- Modify: `backend/public/reto.html`, `backend/public/js/reto.js`, todos los `backend/public/*.html` que cargan `visit.js`, `api.js`, `conquista.js` u `online.js` con `?v=`, `REZUMAT.md`
- Test: `backend/test/visitClient.test.js` (añadir)

- [ ] **Step 1: Write the failing test:**

```js
test('reto: la tarjeta de la app está cableada y los scripts cambiados estrenan versión', () => {
  // reto.html: carga /js/play-promo.js antes de /js/reto.js y tiene id="r-play"
  // reto.js: PlayPromo.endCard('final_reto')
  // ningún .html de public/ carga visit.js o api.js con ?v=1213, ni conquista.js u online.js con ?v=1211
});
```

- [ ] **Step 2:** FAIL. **Step 3: Implement** (`?v=1227`; en `reto.html`, también `player.js` y `reto.js`). **Step 4:** PASS.
- [ ] **Step 5:** `npm test` completo → 0 fallos. **Commit** `Reto: tarjeta de la app en Android; versiones de scripts`.

### Task 7: Publicar y comprobar en producción

- [ ] PR a `main` con el resumen y el resultado de `npm test`; fusionar.
- [ ] Railway: despliegue en `SUCCESS` y sin errores de `schema.sql` en los registros.
- [ ] `https://www.yosoylisto.es/js/visit.js` contiene `YSLFinished`.
- [ ] Con la clave del panel (en el Chrome de Cristian, sin mostrarla): `/api/admin/stats` trae `finished` en `visit_sources`; `/api/admin/cohorts` responde con las columnas de la Tarea 5.
- [ ] Una entrada de prueba con la fuente `prueba_claude` (visita, primera respuesta, final y un invitado): aparece en orígenes con «Terminan» 1 y en cohortes con «Nuevos» 1. Se le dice a Cristian que esa fila es de prueba.

---

## Decisiones tomadas al ejecutar (27–28 dic 2026)

El plan de arriba se deja como se escribió. Lo que se hizo distinto, y por qué:

1. **Tarea 1.** No se añadieron `meta-external|meta-webindexer` a `BOTS`: esos navegadores ya caen por `crawl`.
2. **Tarea 2.** `conquista.js` y `online.js` no se tocan: `visit.js` escucha el mensaje de final en el socket
   (`cq_state` con `phase: 'end'`; `t: 'end'`), donde ya detectaba la primera respuesta. El Reto también cuenta como
   terminado cuando `/api/daily/start` devuelve `done`.
3. **Tarea 3.** Las tablas nuevas del panel salen de `public/admin/tables.js` (`AdminTables`), para probarlas sin
   navegador. `test/sqlDb.js` carga `schema.sql` en varias pasadas porque el archivo no arranca en una base vacía
   (`ad_rewards` antes que `players`; fallo anterior, no afecta a producción).
4. **Tarea 4.** `first_src` es `robot` si el perfil lo crea un robot (navegador de robot o redes de Meta) y `android`
   dentro de la app; la lógica está en `visits.originOf` y `origin` lleva también `ip`. Las cuentas de portal no
   llevan fuente. En el navegador, la fuente de la página actual manda sobre la guardada en la sesión.
5. **Tarea 5.** «Responden», «terminan» y «repiten» se cuentan en el día de llegada y los 7 siguientes. La respuesta
   es solo `{ days, cohorts }`.
6. **Tarea 6.** El hueco de la tarjeta se llama `r-app` (`r-play` ya era la sección de juego). La prueba es de
   comportamiento (`test/retoClient.test.js`), no del texto de los archivos; sin prueba de las cadenas `?v=`.
7. **Revisión final.** Blitz arranca solo al abrir la página, así que una sesión sin respuestas no es una partida:
   `/@fin` solo se manda si en ese modo se contestó algo, y `admin_cohorts` solo cuenta partidas con al menos una
   respuesta (o partidas online terminadas). La regla del diseño («volver = empezar una partida») se corrigió.
8. **Comprobaciones añadidas antes de fusionar.** El arranque de producción simulado (esquema de `main` y encima el
   nuevo, entero, dos veces), `test/pgdb.test.js` contra PostgreSQL de verdad y una partida de punta a punta en un
   navegador con el sitio en local.
