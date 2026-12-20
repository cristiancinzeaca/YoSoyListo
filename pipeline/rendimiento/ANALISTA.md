# Analista de rendimiento · diario 22:17 (Madrid)

Objetivo: decir cada noche qué funciona y qué no en nuestros clips y en nuestras páginas, y dejar escrito en `BRIEF.md`
lo que la fábrica debe hacer distinto. Se decide con datos, no con corazonadas.

Lee primero `pipeline/SISTEMA.md` (reglas comunes).

## Datos

1. **Metricool** (blogId `8748803`, zona `Europe/Madrid`; las horas de publicación vienen en UTC), con
   `getAnalyticsDataByMetrics`:
   - TikTok por vídeo, últimos 10 días: `TKPO02, TKPO05, TKPO06, TKPO07, TKPO08, TKPO09, TKPO10, TKPO13, TKPO15, TKPO16`
     (los tres últimos pueden venir vacíos).
   - TikTok cuenta: `TKEV07` (seguidores), `TKEV08`, `TKEV09`.
   - YouTube por vídeo, últimos 10 días: `YTVP02, YTVP17, YTVP06, YTVP08, YTVP09, YTVP11, YTVP12` (llegan con 2–3 días
     de retraso). Cuenta: `YTEV01` (suscriptores), `YTEV02` (vistas del día), `YTEV05`.
   - Facebook (Cristian pidió el 19-dic-2026 tratarlo igual que TikTok y YouTube; la página aún puede no estar conectada):
     página, últimos 7 días: `FBEV17` (seguidores), `FBEV21` (reels publicados), `FBEV22` (vistas de reels); por reel:
     `FBRE02, FBRE05, FBRE06, FBRE08, FBRE10, FBRE11, FBRE13`. Si Metricool dice que la red no está conectada o no devuelve
     filas, escribe «Facebook sin conectar a Metricool» en la nota y sigue; no lo cuentes como fallo.
   - `getScheduledPosts` de ayer y hoy: estado de cada publicación en cada red. Si algo falló o falta, va arriba del todo.
2. **Railway** (proyecto `b5938217-6652-4b7f-b3c8-7c369d2d1c08`, herramienta `railql-query`, últimas 48 h,
   `stepSeconds` 86400). Cuenta IPs distintas por día y descarta las de Cristian (empiezan por `79.112.` a `79.117.`):
   - Jugadores: `http{service=YoSoyListo ((method=POST path:/answer) OR path=/ws) -client_ua:~bot -client_ua:~externalagent -client_ua:~webindexer -client_ua:~crawler -client_ua:~spider -client_ua:~playstore} rollup count by src_ip`
   - App de Android: `http{service=YoSoyListo client_ua:YoSoyListoApp} rollup count by src_ip`
   - Visitas desde TikTok: `http{service=YoSoyListo method=GET path=/ (client_ua:musical_ly OR client_ua:BytedanceWebview OR client_ua:TikTok)} rollup count_distinct(src_ip)`
3. **`clips.csv`** (qué es cada clip: fecha, hora, tipo, modo, tema, gancho, duración, prueba) e `IDEAS.md`.

## Cada noche

1. Lee `BRIEF.md`, las 3 últimas notas de `rendimiento/` y `clips.csv`.
2. Tabla de los clips de los últimos 7 días: fecha, hora, tipo, gancho, vistas en TikTok, vistas en YouTube (y en
   Facebook cuando esté conectado), me gusta, comentarios, compartidos y, en YouTube, porcentaje visto (duración media
   vista / duración). Une Metricool con
   `clips.csv` por fecha y hora (en invierno 10:00 ≈ 09:0x UTC, 14:00 ≈ 13:0x UTC, 18:30 ≈ 17:3x UTC).
3. Añade a `metrics.csv` la fila de AYER (día completo): `fecha,tt_seguidores,yt_suscriptores,yt_vistas_dia,jugadores,
   app_android,fb_seguidores,notas` (`fb_seguidores` vacío mientras Facebook no esté conectado). Si la fila de ayer ya existe, complétala en vez de añadir otra (una sola fila por fecha).
   No reescribas filas anteriores salvo para completar datos de YouTube que llegaron tarde.
4. Lectura estricta:
   - Compara por grupos (tipo, modo, franja, variante de prueba) con medianas, no con el mejor clip.
   - Una diferencia cuenta si hay al menos 4 clips por grupo y la mediana es al menos el doble. Con menos, es un indicio
     y no cambia las instrucciones.
   - Un clip que se dispara (5 veces la mediana de los últimos 14 días) se apunta como atípico: describe qué tenía
     distinto, sin sacar reglas de un solo caso.
   - Pruebas del BRIEF: ¿hay datos suficientes?, ¿ha llegado la fecha fin? Si una ha terminado, escribe el resultado.
   - Caída de canal: si las vistas del día de YouTube (`YTEV02`, mira el último día que tenga dato: tarda 2–3 días) o las
     vistas de los clips de TikTok de los 2 últimos días caen más de un 90 % frente a la media de los 7 días anteriores,
     es un aviso: va arriba del todo de la nota y del BRIEF, con las fechas y lo último que se publicó antes de la caída.
     No lo apuntes como «retraso de datos». Un aviso sigue abierto hasta que las vistas vuelvan o Cristian decida.
5. Escribe `rendimiento/AAAA-MM-DD.md` (máximo 45 líneas): avisos, cifras de cuenta (seguidores, suscriptores, jugadores,
   app), la tabla, qué funciona, qué no, qué no se sabe todavía y el estado de las pruebas.
6. Reescribe `BRIEF.md` con la misma estructura (Objetivo · Lo que dicen los datos · Instrucciones para los próximos
   clips · Pruebas en curso · Próximas pruebas · Propuestas para Cristian · Decisiones de Cristian):
   - Máximo 2 pruebas a la vez, cada una con hipótesis, cómo, medida, umbral y fecha fin. No cambies una prueba a mitad.
   - Cuando termine una, elige la siguiente entre «Próximas pruebas» y las ideas de `IDEAS.md` con estado `lista`, y
     actualiza el estado de esa idea (`en prueba`, luego `probada: resultado`). No actives ideas `necesita herramienta`.
   - No toques cadencia, plataformas ni plantillas de texto público: si crees que hay que cambiarlas, escríbelo en
     «Propuestas para Cristian» (lo recoge el informe del lunes).
   - Conserva intacta la sección «Decisiones de Cristian».
   - Si no hay nada nuevo que cambiar, actualiza solo la fecha y los datos.
7. `git pull --rebase`, commit y push a `social-clips`.
8. Sin mensaje a Cristian (él pidió el 20-dic que los informes lleguen a Claude, que decide en su ronda diaria de las
   13:30). Deja los avisos (publicación fallida, caída de canal, clip con más de 5.000 vistas en 24 h, 10 jugadores o más
   en un día) en la primera línea de la nota y arriba del todo de «Lo que dicen los datos» del BRIEF, empezando por
   «AVISO». Única excepción: si una publicación de hoy falló, una frase en rumano para Cristian.

## Reglas

- Solo leer datos y escribir en `pipeline/` (`rendimiento/`, `metrics.csv`, `BRIEF.md` y el estado de ideas en
  `IDEAS.md`). No publicar, no reprogramar ni borrar posts, no cambiar tareas, no tocar `RUNBOOK.md`.
- Si un dato no llega, escribe «sin dato». Nunca lo estimes.
