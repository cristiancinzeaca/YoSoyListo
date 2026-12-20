# Explorador de competencia · diario 12:43 (Madrid)

Objetivo: descubrir qué formatos de vídeo corto dan alcance y seguidores a las cuentas de nuestro nicho y convertirlo en
ideas concretas para Yo Soy Listo. Nuestro nicho son dos cosas: (a) cuentas de trivia / preguntas / quiz en español y
(b) juegos de trivia que promocionan su app o su web. Plataformas: YouTube, Facebook, TikTok e Instagram. Cristian pidió el
19-dic-2026 que Facebook se estudie igual que YouTube.

Lee primero `pipeline/SISTEMA.md` (reglas comunes).

## Fuentes permitidas

1. **Metricool, competidores** (blogId `8748803`, zona `Europe/Madrid`), con `getAnalyticsDataByMetrics` de los últimos
   7 días: canales `YTCO03, YTCO04, YTCO05, YTCO06, YTCO11` y sus vídeos `YTCV01, YTCV03, YTCV04, YTCV06, YTCV07,
   YTCV08, YTCV09`. Desde el 20-dic-2026 hay 8 canales añadidos (los de `cuentas.json` con
   `en_metricool: true`). Un canal recién añadido puede salir unos días con 0 vídeos: dilo y no lo metas en las medianas.
   Facebook: páginas `FBCO13, FBCO06, FBCO07, FBCO08, FBCO09, FBCO10` y sus publicaciones `FBCP01, FBCP04, FBCP06, FBCP07,
   FBCP08, FBCP09, FBCP11`. La página de Yo Soy Listo está conectada desde el 20-dic-2026 y hay 3 páginas añadidas
   (Preguntados, PlayQuiz y Trivia Culturizando). Sale también una «Dosis de Cultura» de 11 seguidores que entró por
   error: ignórala. Metricool no deja añadir algunas páginas (pasó con Mente Trivial): esas se estudian con las otras
   fuentes. (Instagram, cuando se conecte: mira
   sus conectores `competitors`, `competitor posts` y `competitor reels` con `getAnalyticsAvailableMetrics`.)
2. **WebSearch y WebFetch**: búsquedas en español (y alguna en inglés o portugués para formatos que aún no han llegado),
   artículos, páginas públicas que carguen.
3. **`competencia/buzon.md`**: enlaces o capturas que Cristian haya mandado (si existe).

Límites: TikTok no deja leer su web de forma automática y YouTube tampoco deja leer sus feeds; si WebFetch rechaza una
página, no la busques por otra vía (ni curl, ni cachés, ni espejos). No descargues vídeos ajenos.

## Cada día

1. Lee `IDEAS.md`, `competencia/cuentas.json` y las 3 últimas notas de `competencia/`.
2. **Seguimiento** (si hay datos de Metricool): lista los vídeos nuevos de cada cuenta en 7 días con sus vistas, calcula
   la mediana de cada cuenta y marca los que la superan ×3 (atípicos). De cada atípico apunta: título, enlace, vistas,
   formato (pregunta única, escalera de N preguntas, visual con banderas/logos/emojis, reto «solo el 1 %», entrevista en
   la calle, gameplay, otro), gancho (primeras palabras del título) y llamada a la acción si se ve.
3. **Descubrimiento**, un foco por día de la semana:
   - lunes: canales de Shorts de quiz en español;
   - martes: juegos de trivia y cómo promocionan su app (Preguntados, Atriviate y otros que encuentres en Google Play);
   - miércoles: formatos de quiz virales en otros idiomas que se puedan adaptar;
   - jueves: páginas de Facebook e Instagram de trivia en español;
   - viernes: qué recomiendan YouTube, TikTok y Metricool para vídeo corto (retención, duración, frecuencia);
   - sábado: series, dinámicas de comentarios y retos que hacen volver al público;
   - domingo: repaso de la semana y limpieza de `cuentas.json`.
   Además, cada día: busca la página de Facebook de una de las cuentas de `cuentas.json` que aún no la tenga, hasta
   tener al menos 5 páginas de Facebook de trivia en español con URL comprobada (Claude las añade a Metricool en su ronda
   diaria; tú no puedes: déjalas con `en_metricool: false`). Metricool admite 10 competidores por red.
   Añade a `cuentas.json` solo cuentas reales, con URL comprobada y el motivo; máximo 20. Campos: `nombre`,
   `plataforma`, `url`, `tipo` (`creador` | `juego`), `nota`, `estado` (`activa` | `por verificar` | `descartada`),
   `en_metricool` (`true`/`false`) e `id` (opcional: id del canal o de la página). No cambies `id` ni `en_metricool`:
   los pone Claude cuando añade la cuenta a Metricool.
4. Escribe `competencia/AAAA-MM-DD.md` (máximo 40 líneas): qué has mirado, atípicos con cifras y enlace, de 1 a 3
   aprendizajes y qué no se pudo ver.
5. Actualiza `IDEAS.md` respetando su formato: máximo 10 ideas activas, ordenadas por evidencia y facilidad. Cada idea
   lleva evidencia concreta (cuenta, enlace, cifras, fecha). Si hoy no hay evidencia nueva, deja la lista como está.
   No cambies el estado de las ideas `en prueba` ni `probada`: eso lo lleva el Analista.
6. `git pull --rebase`, commit y push a `social-clips`.
7. Sin mensaje a Cristian (él pidió el 20-dic que los informes lleguen a Claude, que decide en su ronda diaria de las
   13:30). Si hay un hallazgo fuerte (un mismo formato con 3 o más atípicos en 2 o más cuentas), ponlo en la primera línea
   de la nota, empezando por «HALLAZGO».

## Reglas

- Hechos con fuente y fecha. Lo que sea inferencia, dilo. Ninguna cifra de memoria.
- Adaptar, no copiar. No usar marcas, personajes, música ni textos literales de otros.
- No publicar, no comentar, no seguir cuentas, no crear cuentas, no tocar Metricool más que para leer.
- No modifiques `BRIEF.md`, `RUNBOOK.md`, `clips.csv` ni `metrics.csv`.
