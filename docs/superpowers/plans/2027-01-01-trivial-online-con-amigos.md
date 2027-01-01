# Página «Trivial online con amigos» y títulos — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar la página `/trivial-online-con-amigos` con el texto que Cristian aprobó el 1-ene-2027 («Da», 22:43), poner «Trivial de…» al principio del título de las páginas por temas que aún no tienen impresiones en Google, y decir «solo y sin cronómetro» en los tests.

**Architecture:** Todo vive en `backend/modules/seo/pages.js`, que ya genera las páginas para buscadores con `layout()`. La página nueva es una función más (`friendsPage`) con su ruta en `backend/core/server.js`; entra en el sitemap por `SEO_PATHS`. Los títulos salen de un mapa `TRIVIAL_LEAD` por slug.

**Tech Stack:** Node 22, Express 5, `node --test` (`npm test` en la raíz).

**Spec:** el texto aprobado, copiado abajo en «Texto aprobado» (el original se le envió a Cristian como «Pagina noua - Trivial online con amigos.md»).

## Global Constraints

- Regla del repo: rama + PR + `npm test` en verde; `main` se despliega solo en Railway.
- Los textos visibles son los aprobados, sin añadidos. Español de España, tuteo en plural («jugáis», «elegís»).
- Sin JavaScript nuevo ni estilos nuevos: solo clases que ya existen en `styles.css` (`card`, `prose`, `qa-head`, `btn`, `join-row`, `or`).
- No se tocan los títulos de las páginas que ya tienen impresiones (Search Console, 31-dic): `general`, `100-preguntas-de-cultura-general`, `faciles`, `navidad`, ni los seis «Trivial de…» de Navidad. Tampoco `dificiles` ni `preguntas-trampa`: «trivial de preguntas trampa» no es una búsqueda natural.
- La página nueva debe poder encontrarse desde el sitio: enlace en el pie de las páginas de `layout()` y en la respuesta «¿Puedo jugar al trivial con amigos?» de la portada.

## Review Focus

- Código de sala en minúsculas o con menos de 5 caracteres en el formulario: el navegador valida con `pattern`; el servidor ya pasa el código a mayúsculas (`hub.js`, `join_room`).
- Un tema nuevo sin entrada en `TRIVIAL_LEAD`: conserva el título de siempre (prueba de los títulos que se quedan).
- Título largo: ningún título nuevo pasa de 65 caracteres (prueba).
- La respuesta de cada pregunta del `FAQPage` tiene que estar visible en la página (prueba).
- Dirección canónica con otro `Host`: sale de `baseUrl(req)`, como en las demás páginas; no se prueba aquí.

## Texto aprobado

- Título: `Trivial online con amigos, gratis y sin registro · Yo Soy Listo`
- Descripción: `Juega al trivial online con amigos, cada uno desde su móvil: duelo 1 contra 1, Conquista de España para 3 o sala privada con código para hasta 8. Gratis.`
- H1: `Trivial online con amigos`
- Entradilla: `Tres formas de jugar al trivial con tus amigos, cada uno desde su móvil y sin instalar nada. Eliges una, mandas el enlace por WhatsApp y empezáis. Es gratis y no hace falta cuenta.`
- `👥 Sala privada: hasta 8 jugadores` — `Creas la sala y compartes el código o el enlace. Elegís la categoría y cuántas preguntas, y jugáis todos a la vez las mismas. Si falta gente, podéis añadir bots. Va bien para una cena, una clase o una videollamada.` Botón `Crear sala` → `/sala?crear=1`. `¿Ya tienes un código?` + formulario (campo `CÓDIGO`, botón `Entrar`) → `/sala?c=…`.
- `⚔️ Duelo: tú contra un amigo` — `Las mismas preguntas para los dos. Gana quien acierte más y más rápido. Le mandas el enlace y el duelo empieza en cuanto entra.` Botón `⚔️ Retar a un amigo` → `/duelo?amigo=1`.
- `🏰 Conquista de España: tú y dos amigos` — `Os repartís el mapa y os quitáis territorios a golpe de pregunta. Pasas el enlace y la partida empieza sola cuando estáis los tres. Si sois dos, se puede completar con un bot.` Botón `👥 Reta a 2 amigos` → `/conquista?amigos=1`.
- `¿No coincidís a la misma hora?` — `Reto diario: las mismas 10 preguntas para todo el mundo cada día. Jugad cada uno cuando pueda y comparad la nota.` (enlace a `/reto`) · `Blitz: 60 segundos. Al terminar, «Retar a un amigo» le manda tu marca para que intente superarla.` (enlace a `/blitz`).
- `Preguntas frecuentes`:
  - `¿Hay que registrarse o instalar algo?` — `No. Se juega en el navegador del móvil o del ordenador. Si preferís app, está en Google Play para Android.` («Google Play» enlaza a `https://play.google.com/store/apps/details?id=es.yosoylisto.app`)
  - `¿Cuántos podemos jugar?` — `Dos en el duelo, tres en la Conquista y hasta ocho en la sala privada.`
  - `¿Se puede jugar a distancia?` — `Sí. Cada uno juega desde su móvil, estéis en la misma mesa o en una videollamada.`
  - `¿Es gratis?` — `Sí.`

---

### Task 1: Página `/trivial-online-con-amigos`

**Files:**
- Modify: `backend/modules/seo/pages.js` (función `friendsPage`, `SEO_PATHS`, pie de `layout()`, exportación)
- Modify: `backend/core/server.js` (ruta)
- Modify: `backend/public/index.html` (enlace en la respuesta «¿Puedo jugar al trivial con amigos?»)
- Test: `backend/test/seo.test.js`

**Interfaces:**
- Produces: `friendsPage(base: string): string` (HTML completo) y `'/trivial-online-con-amigos'` dentro de `SEO_PATHS`.

- [ ] **Step 1: Write the failing test** `«Trivial online con amigos»: página, tres modos, código de sala, FAQ visible, sitemap y enlaces internos` en `backend/test/seo.test.js`: 200; `<title>` y H1 exactos; descripción ≤ 160 con «amigos»; canónica acabada en `/trivial-online-con-amigos`; `href` a `/sala?crear=1`, `/duelo?amigo=1`, `/conquista?amigos=1`, `/reto`, `/blitz` y a Google Play; `<form class="join-row" action="/sala" method="get">` con `name="c" maxlength="5"`; JSON-LD `BreadcrumbList` + `FAQPage` con 4 preguntas, cada una en un `<h3>` y su respuesta en el texto visible; el sitemap la incluye; `/preguntas` y `/` la enlazan.
- [ ] **Step 2: Run** `npm --prefix backend test -- --test-name-pattern="Trivial online con amigos"` — Expected: FAIL (404 en la página).
- [ ] **Step 3: Implement** `friendsPage(base)` con `layout()`, las clases existentes y el texto aprobado; añadir la ruta, `SEO_PATHS`, el enlace `Trivial con amigos` en el pie de `layout()` y la frase `Lo tienes todo en <a href="/trivial-online-con-amigos">trivial online con amigos</a>.` al final de la respuesta de la portada.
- [ ] **Step 4: Run** el mismo comando — Expected: PASS.
- [ ] **Step 5: Commit** `Página «Trivial online con amigos»`.

### Task 2: Títulos «Trivial de…»

**Files:**
- Modify: `backend/modules/seo/pages.js` (`TRIVIAL_LEAD`, título en `categoryPage`)
- Modify: `backend/test/server.test.js` (la línea que fija el título antiguo de `/preguntas/historia`)
- Test: `backend/test/seo.test.js`

**Interfaces:**
- Produces: título `«<lead>: <N>[+] preguntas con respuestas»` (sin coletilla «(fáciles y difíciles)») para los 24 slugs de `TRIVIAL_LEAD`: historia, geografia, ciencia, arte (`Trivial de arte y literatura`), deportes, para-ninos (`Trivial para niños`), espana (`Trivial de España`), historia-de-espana, capitales (`Trivial de capitales del mundo`), futbol, animales, cine-y-series, musica, literatura, cuerpo-humano (`Trivial del cuerpo humano`), espacio (`Trivial del espacio y los planetas`), halloween, mitologia, inventos (`Trivial de inventos e inventores`), geografia-de-espana, historia-antigua, pintura (`Trivial de pintura y arte`), tecnologia (`Trivial de tecnología e internet`), matematicas (`Trivial de matemáticas y lógica`).

- [ ] **Step 1: Write the failing test** `títulos «Trivial de…» en las páginas por temas sin impresiones; las demás conservan el suyo`: recorre los `/preguntas/<slug>` del sitemap; exactamente 24 títulos cumplen `^Trivial (de|del|para) .+: \d+\+? preguntas con respuestas$` y ninguno pasa de 65 caracteres; seis comprobados por nombre (historia, arte, para-ninos, cuerpo-humano, mitologia, espacio); `general`, `faciles`, `dificiles`, `preguntas-trampa`, `navidad`, `100-preguntas-de-cultura-general` y `trivial-de-reyes-magos` conservan su título.
- [ ] **Step 2: Run** `npm --prefix backend test -- --test-name-pattern="Trivial de…"` — Expected: FAIL (0 títulos nuevos).
- [ ] **Step 3: Implement** el mapa y la rama del título; actualizar la aserción de `server.test.js` al título nuevo de historia.
- [ ] **Step 4: Run** `npm --prefix backend test -- --test-name-pattern="Trivial de…"` — Expected: PASS.
- [ ] **Step 5: Commit** `Títulos «Trivial de…» en las páginas por temas sin impresiones`.

### Task 3: Tests «solo y sin cronómetro»

**Files:**
- Modify: `backend/modules/seo/pages.js` (`testPage`: descripción y entradilla)
- Test: `backend/test/seo.test.js`

- [ ] **Step 1: Write the failing test** `tests: la descripción y la entradilla dicen «solo y sin cronómetro»` para `/test-de-cultura-general`, `/historia` y `/arte`: la descripción contiene la frase y no pasa de 160 caracteres; el primer párrafo tras el H1 la contiene.
- [ ] **Step 2: Run** `npm --prefix backend test -- --test-name-pattern="sin cronómetro"` — Expected: FAIL.
- [ ] **Step 3: Implement**: descripción `«<Test de …> gratis, solo y sin cronómetro: 20 preguntas con respuestas, de fáciles a difíciles, y tu nota al final. Tanda nueva cada día.»`; entradilla `«… Responde estas 20 preguntas tipo test, de fáciles a difíciles, solo y sin cronómetro, y al final verás tu nota sobre 20. …»`.
- [ ] **Step 4: Run** el mismo comando — Expected: PASS.
- [ ] **Step 5: Commit** `Tests: «solo y sin cronómetro» en la descripción y la entradilla`.

## Cierre

- [ ] `npm test` en la raíz — Expected: todas las pruebas pasan, 0 fallos.
- [ ] Apuntar el cambio en `marketing/seo/LOG.md` (entrada 2027-01-01) y commit.
- [ ] Arrancar el servidor local y mirar la página en un navegador a 390 px de ancho (botones, formulario, pie).
