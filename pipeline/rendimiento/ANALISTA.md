# Analista de rendimiento · diario 22:17 (Madrid)

Objetivo: decir cada noche qué funciona y qué no en nuestros clips y en nuestras páginas, y dejar escrito en `BRIEF.md`
lo que la fábrica debe hacer distinto. Se decide con datos, no con corazonadas.

Lee primero `pipeline/SISTEMA.md` (reglas comunes).

## Qué se lee primero (desde el 26-dic-2026)

Las vistas no dicen nada de un clip: en TikTok y en Facebook cada clip recibe un lote fijo sea cual sea su contenido
(TikTok: unas 740 por clip del 17 al 20-dic y unas 250 desde el 21-dic; Facebook: unas 200 por reel desde el 6-dic).
Por eso la nota empieza por la cadena, eslabón a eslabón, cada uno con su base y su objetivo:

1. **Segundos vistos de media por clip** (Facebook, `FBRE13`; TikTok, `TKPO15` y `TKPO13`, que hoy llegan vacíos: di
   si algún día traen dato). Base: 2 s de mediana en 46 reels (6–25 dic; de 1 a 13 s). Objetivo: 5 s. Es el eslabón
   roto: con 2 s nadie llega a la pregunta ni al final del clip.
   Base en TikTok (captura de Cristian, clip chat del 25-dic, 23,45 s): 6,4 s de media (27 % del clip) y 2,67 % que
   lo ve entero. Desde el 27-dic los clips duran 8–9 s: apunta la duración junto a cada dato.
   Regla de formato: cada formato creativo (columna `modo` de `clips.csv`: chat, pausa, examen…) se juzga con sus 3
   primeros reels. Mediana de 5 s o más: se repite. 3 s o menos: se deja. Entre medias: 3 reels más. Dilo en la nota,
   formato por formato.
   Público de la página de Facebook (Meta Business Suite, 26-dic-2026): 1.995 seguidores, España 86,9 %, mujeres
   73 %, el 80 % con 45 años o más. El reel creativo del 26-dic (26,6 s) se vio 1 s de media a las 3 horas (242
   vistas, 1 reproducción de 15 s). Desde el 28-dic, uno de los tres clips del día se hace para ese público (en
   `clips.csv`, modo `refran` y los que lo sigan): léelo aparte y di si sus segundos se separan de los demás.
   Claude lee además el tiempo medio por reel en Meta Business Suite en su ronda (mismo día, sin redondeo); si su
   cifra y `FBRE13` no coinciden, apunta las dos.
   Segundo dato por reel, el **gancho**: reproducciones de 3 segundos entre vistas (Meta Business Suite; lo apunta
   Claude en el BRIEF). Referencia de la página, 90 días hasta el 27-dic-2026: mediana 16 % (48 reels); tiempo medio,
   2–3 s en 37 de 54 reels. Lo mejor de ese historial: «Para los que pagábamos en pesetas» (13 s, 43 %), «¿Eres
   español?» (5 s, 32 %), el Día de la Constitución (5 s, 24 %), ortografía y refranes «de toda la vida» (4 s,
   22–23 %). Los tres creativos largos del 26-dic: 1–2 s y 6–16 %. El tema pesa más que el formato.
   Primera lectura por encima de la referencia (ronda de Claude, 28-dic, Meta Business Suite): el versus corto del
   27-dic a las 14:00 («¿Qué pesa más: una nube o un elefante?», 9 s) tuvo 551 vistas, 6 s de media y 33 % de
   gancho; la pausa corta de las 20:30, 233 vistas, 2 s y 18 % (igual que la pausa larga del 26-dic: el formato
   «pausa» se deja); el examen de las 10:30, 17 vistas (no se lee). El versus se repite el 28-dic (20:30), el 29-dic
   (17:00) y el 30-dic (14:00, misma franja que el del 27-dic, con tema de identidad: «¿Qué hay más en España?»):
   di si el formato sostiene los 5 s con sus 3 primeros reels y aparta el efecto de la franja.
   Franja: el reel de las 10:30 se quedaba sin reparto (14–61 vistas frente a 216–551 a las 14:00 y a las 20:30).
   Prueba F1, cerrada por Claude el 31-dic: a las 17:00 hizo 231, 269 y 215 vistas (28, 29 y 30-dic). Desde entonces
   los reels de la página van a las 14:00, 17:00 y 20:30 (RUNBOOK). Sigue diciendo en la nota cuántas vistas tuvo
   cada reel por franja y la suma del día (`FBEV22`). Un reel con menos de 40 vistas no se lee.
2. **Visitas reales a la web por día** (Railway, `http{service=YoSoyListo method=POST path=/api/visit} rollup count by
   src_ip, client_ua`, últimas 48 h): IP distintas, sin las de Cristian (79.112.–79.117.) y sin robots. Los de Meta
   salen de 31.13., 66.220., 69.63., 69.171., 129.134., 157.240. y 173.252., lleven el navegador que lleven. Di cuántas
   son de móvil y cuántas de la app de TikTok o de Facebook. Base, 19–25 dic: 8 IP en siete días (3 de una misma
   partida, el 24-dic), ninguna de móvil, más 1 de la app de TikTok; los clips de esa semana sumaron unas 11.700 vistas
   entre TikTok y Facebook. Objetivo: 5 al día.
3. **Jugadores por día** (consulta de Railway de abajo). Desde el 28-dic el sitio guarda de dónde llegó cada
   perfil de invitado: Claude lee en su ronda `/api/admin/cohorts` (hace falta la clave del panel) y apunta en el
   BRIEF los jugadores nuevos por fuente (los que contestan, no los perfiles) y, cuando el día haya pasado entero,
   los que vuelven. Las fuentes `prueba_claude` y el invitado `Listo848405` del 27-dic son pruebas: fuera de la cuenta.
   El visitante del 27-dic a las 22:14 (escritorio Linux, por Cloudflare, Blitz de 14 respuestas) ES ese invitado
   de prueba (la prueba que Cristian encargó a ChatGPT): no es un jugador. Tampoco lo son los avisos de la app con
   navegador `sdk_gphone…` desde redes de Google (108.177.): es el robot de pruebas de Google Play (29-dic, 05:11).
   Un «jugador» es quien responde al menos una pregunta: abrir un Blitz sin responder no cuenta.
   Los 4 perfiles `fb_reto_pyr` del 29-dic a las 19:02–19:03 son escáneres de enlaces (Meta, desde 57.141. y
   173.252., y un escáner en AWS, desde 35.86.): 0 respuestas, fuera de la cuenta. Hasta el 30-dic a las 14:49 el
   filtro de Meta por red no funcionaba (el sitio miraba la dirección del borde de Railway, no la del visitante).
   Desde entonces la dirección se lee de `X-Real-IP`: los perfiles que crean los robots de Meta salen en las
   cohortes con la fuente `robot` (fuera de la cuenta) y sus avisos no cuentan como visitas. Los escáneres de otros
   centros de datos siguen entrando con la fuente del enlace, así que cuenta siempre los que respondieron
   (`answered`) y saca las visitas de `src_ip` del registro de Railway. Toda fuente `prueba_…` es una prueba de
   Claude (el 30-dic hay `prueba_claude`, `prueba_xff` y `prueba_xri`).
   Estado de los formatos en Facebook (ronda de Claude del 31-dic, segundos de Meta Business Suite): versus 6, 5, 4
   y 4 s (cuatro reels), se queda, dos al día; refrán 5 s (un reel leído; el segundo es el del 31-dic a las 20:30 y
   el tercero el del 1-ene), uno al día hasta su tercera lectura; tique 2 y 2 s, fuera; examen corto 2 y 3 s, fuera
   para Facebook; titulares 2 s, en pausa; pausa, chat y resumen, fuera. Desde el 2-ene el día lleva dos versus y un
   refrán: di los segundos de cada uno y avisa si el versus da 3 s o menos en dos reels seguidos. C2 quedó leída el
   29-dic (mediana 2 s: no se cumple como clase): no hace falta seguirla.
   ElevenLabs no genera voz desde el 29-dic por la tarde (factura sin pagar): la Fábrica no dejó clips el 30-dic y
   los de cada día los hace Claude en su ronda con voz reciclada. No es un fallo de publicación: no avises a
   Cristian por eso (ya lo sabe por Claude).

Las tablas de vistas siguen en la nota, debajo, como registro. No se sacan reglas de ellas.

## Datos

1. **Metricool** (blogId `8748803`, zona `Europe/Madrid`; las horas de publicación vienen en UTC), con
   `getAnalyticsDataByMetrics`:
   - TikTok por vídeo, últimos 10 días: `TKPO02, TKPO05, TKPO06, TKPO07, TKPO08, TKPO09, TKPO10, TKPO13, TKPO15, TKPO16`
     (los tres últimos pueden venir vacíos).
   - TikTok cuenta: `TKEV07` (seguidores), `TKEV08`, `TKEV09`.
   - YouTube por vídeo, últimos 10 días: `YTVP02, YTVP17, YTVP06, YTVP08, YTVP09, YTVP11, YTVP12` (llegan con 2–3 días
     de retraso). Cuenta: `YTEV01` (suscriptores), `YTEV02` (vistas del día), `YTEV05`.
   - Facebook (Cristian pidió el 19-dic-2026 tratarlo igual que TikTok y YouTube; la página está conectada a Metricool
     desde el 20-dic-2026): página, últimos 7 días: `FBEV17` (seguidores), `FBEV21` (reels publicados), `FBEV22` (vistas
     de reels); por reel, últimos 10 días: `FBRE02` (fecha y hora, en UTC), `FBRE05` (texto), `FBRE06` (enlace), `FBRE08`
     (me gusta), `FBRE10` (vistas) y `FBRE13` (segundos vistos de media). `FBRE11` (alcance) llega siempre a 0: no lo uses.
     Desde el 1-ene-2027 hay además `pipeline/fb-reels-api.csv`: copia de la lectura de la API de Meta que hace el
     sistema `yosoylisto-facebook` (Claude la renueva en su ronda diaria; la hora de lectura está en `citit_la`). Por
     reel trae `blue_reels_play_count` (reproducciones), `fb_reels_total_plays` (con repeticiones),
     `fb_reels_replay_count` y `post_video_avg_time_watched` (milisegundos: divide entre 1.000). Si está al día, úsala
     para los segundos (tiene decimales y llega el mismo día) y di de qué fuente sale cada cifra; `FBRE13` queda como
     contraste. Las vistas de Meta Business Suite equivalen a `fb_reels_total_plays`.
     En la página hay dos clases de reel y se leen por separado: la **serie de 3 preguntas** (10:30 y 20:30 de Madrid =
     09:30 y 19:30 UTC; programada aparte en Meta Business Suite hasta el 5-ene-2027; su texto lleva «🎮 Juega gratis:
     yosoylisto.es») y el **clip de la fábrica** (uno al día a las 14:00 de Madrid desde el 21-dic-2026, más uno suelto
     el 20-dic a las 18:58; es uno de los clips de `clips.csv` de ese día: reconócelo por el texto). Base de la serie
     (6–20 dic, n=29): mediana 201 vistas por reel (48–274) y 2 s vistos de media. Desde el 26-dic-2026 ya no hay serie (se retiró el
     25-dic): la página lleva tres reels al día (14:00, 17:00 y 20:30 de Madrid = 13:00, 16:00 y 19:30 UTC; hasta el 27-dic el
     primero iba a las 10:30 = 09:30 UTC), que son los
     tres clips de `clips.csv` de ese día; léelos como clips y usa la serie solo como base de comparación. Si no
     devuelve filas, escribe «Facebook sin dato» y sigue.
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
   Facebook, si ese clip fue a la página, con sus segundos vistos), me gusta, comentarios, compartidos y, en YouTube, porcentaje visto (duración media
   vista / duración). Une Metricool con
   `clips.csv` por fecha y hora (en invierno 10:00 ≈ 09:0x UTC, 14:00 ≈ 13:0x UTC, 18:30 ≈ 17:3x UTC).
   Debajo de la tabla, una línea de Facebook: mediana de vistas y de segundos vistos de los reels de la serie (hasta el
   25-dic) y de los clips del día de los últimos 7 días, cada una con su n.
3. Añade a `metrics.csv` la fila de AYER (día completo): `fecha,tt_seguidores,yt_suscriptores,yt_vistas_dia,jugadores,
   app_android,fb_seguidores,notas` (`fb_seguidores` = `FBEV17` de ese día). Si la fila de ayer ya existe, complétala en vez de añadir otra (una sola fila por fecha).
   No reescribas filas anteriores salvo para completar datos de YouTube que llegaron tarde.
4. Lectura estricta:
   - Compara por grupos (tipo, modo, franja, variante de prueba) con medianas, no con el mejor clip.
   - Una diferencia cuenta si hay al menos 4 clips por grupo y la mediana es al menos el doble. Con menos, es un indicio
     y no cambia las instrucciones.
   - Un clip que se dispara (5 veces la mediana de los últimos 14 días) se apunta como atípico: describe qué tenía
     distinto, sin sacar reglas de un solo caso.
   - Pruebas del BRIEF: ¿hay datos suficientes?, ¿ha llegado la fecha fin? Si una ha terminado, escribe el resultado.
     En la tabla de clips añade la etiqueta de `prueba` y la duración (`dur_s`) de cada clip: desde el 24-dic hay clips
     de pregunta de dos estilos (`P2-directo`, de 12–16 s, y `P2-clasico`, de 18,6 s) y se leen por separado.
   - Caída de canal: si las vistas del día de YouTube (`YTEV02`, mira el último día que tenga dato: tarda 2–3 días) o las
     vistas de los clips de TikTok de los 2 últimos días caen más de un 90 % frente a la media de los 7 días anteriores,
     es un aviso: va arriba del todo de la nota y del BRIEF, con las fechas y lo último que se publicó antes de la caída.
     No lo apuntes como «retraso de datos». Un aviso sigue abierto hasta que las vistas vuelvan o Cristian decida.
5. Escribe `rendimiento/AAAA-MM-DD.md` (máximo 45 líneas): avisos, cifras de cuenta (seguidores, suscriptores, jugadores,
   app), la tabla, qué funciona, qué no, qué no se sabe todavía y el estado de las pruebas.
6. Reescribe `BRIEF.md` con la misma estructura (Objetivo · Lo que dicen los datos · Instrucciones para los próximos
   clips · Pruebas en curso · Próximas pruebas · Propuestas para Cristian · Decisiones de Cristian):
   - Máximo 3 pruebas a la vez (decisión de Claude del 21-dic-2026; antes eran 2), cada una con hipótesis, cómo, medida,
     umbral y fecha fin, y leída con una medida o en una franja distinta. No cambies una prueba a mitad, ni quites una
     que haya puesto Claude: cada prueba se lee con su propio umbral, el que diga el BRIEF.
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
