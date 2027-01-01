# BRIEF para la fábrica

Vigente desde: 2027-01-02 · Lo reescribe el Analista cada noche (22:17). La fábrica lo lee antes de hacer los clips y este
BRIEF manda sobre el RUNBOOK en formatos, ganchos, temas y pruebas. No cambia la cadencia ni las plantillas de texto
público: eso solo lo decide Cristian.

## Objetivo

Alcance → seguidores → jugadores, mejor en la app de Android. Umbrales del plan para el 16-ene-2027: TikTok 800 vistas de
mediana por clip y 400 seguidores; YouTube 500 de mediana por Short y 60 suscriptores. Para el 31-ene-2027: 10 jugadores
al día y 5 usuarios activos al día en la app.

## Lo que dicen los datos (26-dic a 1-ene, leído el 1-ene a las 22:25; pocos clips: son indicios salvo donde se dice)

- **AVISO · caída de YouTube, sigue abierta (Metricool, 1-ene por la noche):** las vistas diarias del canal pasaron de
  1.199–2.204 (12–15 dic) a 389 el 16-dic, 3 el 17-dic, 16 el 18-dic, 23 el 19-dic, 15 el 20-dic, 39 el 21-dic, 25 el
  22-dic, 17 el 23-dic, 33 el 24-dic, 27 el 25-dic, 14 el 26-dic, 12 el 27-dic, 85 el 28-dic y 20 el 29-dic (media de
  los 7 días anteriores a la caída, 12–18 dic: 957; −98 % el último día con dato); 30-dic, 31-dic y 1-ene siguen sin
  dato en Metricool. Shorts nuevos en la analítica: 28-dic 18:30 (plumas o hierro) 2 vistas, 29-dic 14:00 (café) 5 y
  29-dic 18:30 (EGB) 1; el de las 10:00 del 29-dic y los del 30-dic en adelante aún no aparecen. La última
  excepción, 361, es del 16-dic a las 18:30. El canal no recibe reparto con ningún formato. TikTok no ha caído (ver
  abajo). Detalle en `rendimiento/2026-12-20-aviso-youtube.md`.
  **Lectura de YouTube Studio (Claude, 20-dic a las 21:35, ya como gestor del canal):** no es una sanción. No hay avisos
  ni restricciones en el canal ni en ningún vídeo (tampoco en el +18) y las funciones estándar están activas. Lo que
  pasa es que el feed de Shorts dejó de probar nuestros clips: los publicados desde el 17-dic no tienen ninguna vista
  desde el feed (las pocas que hay llegan de la búsqueda). Mientras nos probó, el 62,7 % de la gente deslizó y solo el
  37,3 % se quedó a ver (28 días; el mejor gameplay, 45,9 %). Ningún Short pasó nunca de su tanda de prueba: 1.171,
  1.199 y 1.169 son el tamaño de esa tanda, no un éxito. Y las tandas ya encogían antes del clip +18: gameplay de las
  14:00 → 1.171 · 1.199 · 1.169 (12–14 dic) · 245 (15-dic) · 0 (16 y 17-dic). Inferencia: YouTube dejó de repartirnos
  por la respuesta del público, no por el clip +18. Lo que hay que subir es cuánta gente se queda en los 2 primeros
  segundos. Decisión de Claude del 30-dic: YouTube se queda en automático y se mira otra vez el 16-ene.
- **Versus al borde de su aviso (no salta):** los dos versus del 31-dic dieron 2,9 s (14:00) y 3,5 s (17:00) en la
  API de Meta, y 2 y 3 s en Metricool, que redondea. Con la API, que es la fuente que manda para los segundos, no
  hay dos seguidos con 3 s o menos (así lo leyó Claude el 1-ene); con los enteros de Metricool sí los habría. Son
  los dos más bajos de la serie y salieron en Nochevieja. Deciden los dos versus del 1-ene (sin dato todavía).
- **La cadena, eslabón a eslabón (las vistas no miden el clip: cada clip recibe un lote fijo):**
  1. **Segundos vistos por clip · base 2 s · objetivo 5 s.** Reels del 31-dic en Facebook (7,8 s cada uno). API de
     Meta (`fb-reels-api.csv`, leída el 1-ene a las 13:36): versus «uva y uva» (14:00) 240 reproducciones (277 con
     repeticiones) · 2,9 s · 1 me gusta; versus «reloj o Torre Eiffel» (17:00) 181 (223) · 3,5 s; refrán «Año
     nuevo, vida nueva» (20:30) 198 (228) · 3,1 s. Metricool (`FBRE13`, 1-ene a las 22:22): 239 · 2 s · 1 me gusta,
     173 · 3 s y 194 · 3 s: coinciden salvo el redondeo. Reels del 30-dic, cifra de hoy en Metricool: perros o niños
     344 · 4 s, duros 201 · 2 s y examen de Nochevieja 164 · 3 s (API: 4,4 · 2,0 · 3,2 s). Los tres del 1-ene
     (versus «agua o aceite» a las 14:00, versus «viernes o lunes» a las 17:00 y el tercer refrán, «A quien
     madruga, Dios le ayuda», a las 20:30) están publicados y aún no tienen dato en Metricool; la copia de la API
     es anterior a ellos. TikTok: `TKPO13`, `TKPO15` y `TKPO16` siguen vacíos; único dato, la captura de Cristian
     (chat del 25-dic, 23,4 s: 6,4 s de media, 27 %; lo ve entero el 2,67 %).
     Regla de formato (estado que fijó Claude el 31-dic; cifra de la API y, al lado, la de Metricool):
     **versus, seis reels: 5,8 · 4,6 · 3,7 · 4,4 · 2,9 · 3,5 s en la API (mediana 4,05 s) y 5 · 4 · 3 · 4 · 2 · 3 s
     en Metricool (mediana 3,5 s).** Se queda, dos al día desde el 2-ene. Con seis reels y el doble de la base de
     la página (2 s) cuenta como diferencia frente a esa base; no llega al objetivo de 5 s, y los dos últimos son
     los más bajos (ver arriba). Refrán, 2 reels leídos: 4,8 · 3,1 s en la API (4 · 3 s en Metricool); el tercero
     (1-ene a las 20:30), sin dato: con él se lee su regla (mediana de 5 s o más, se repite; 3 s o menos, se deja;
     entre medias, 3 reels más). Tique, 2 · 2 s: fuera. Examen corto, 2 · 3 s: fuera para Facebook. Titulares, 1
     reel (2 s), en pausa para Facebook. Pausa, chat y resumen, fuera. Ninguno de estos tuvo reel nuevo.
     Clips para el público de Facebook (`publico-fb`): desde el 30-dic llevan la etiqueta todos los clips, así que
     ya no separa dos grupos. Última lectura con los dos grupos (31-dic): 2,5 s de mediana con etiqueta (n=6) y 3 s
     sin ella (n=5): no se separaban; lo que retiene es el formato (versus y refrán).
     Franja en Facebook: 31-dic, 239 (14:00) · 173 (17:00) · 194 (20:30), suma del día 606 (`FBEV22`); 30-dic,
     cifra de hoy, 344 · 201 · 164, suma 709. Los tres reels pasan de 40 vistas los dos días. Primer día con
     versus a las 14:00 y a las 17:00: 239 frente a 173 (un par: indicio a favor de las 14:00). El versus de las
     14:00 del 31-dic se quedó dentro del lote (los demás formatos hicieron 119–272 a esa hora), por debajo de los
     versus de las 14:00 del 27 y el 30-dic (390 y 344). Versus por franja hasta hoy: 14:00, 390 · 344 · 239;
     17:00, 207 · 173; 20:30, 203. 1-ene: publicados, sin dato.
  2. **Visitas reales a la web · base 8 IP en 7 días (19–25 dic) · objetivo 5 al día.** 31-dic (día completo): 0 (el
     único aviso de visita es de Meta). 1-ene hasta las 22:22: 0 seguras y 1 dudosa: a las 08:21, un Android desde
     el navegador de la app de TikTok, con una versión de la app de 2022, región GB y dirección de centro de datos
     (104.165.); no jugó. Los demás avisos del día: Meta (06:46 desde 66.220. y tres a las 20:31, al salir el reel,
     desde 31.13. y 173.252.) y Cristian (13:33). De móvil: solo la dudosa. Desde la app de TikTok: la dudosa;
     desde la de Facebook: 0. La portada se pidió 56 veces el 1-ene: lector de enlaces de Facebook (22), escáner
     con un mismo iPhone antiguo (7) y robots y escáneres el resto.
     R1: `/reto` se pidió 6 veces entre el 31-dic a las 22:20 y el 1-ene a las 22:22, todas de lectores de enlaces,
     robots y escáneres y ninguna con aviso de visita: 0 visitas reales.
  3. **Jugadores.** 31-dic (día completo): 0. 1-ene hasta las 22:22: 0 (ninguna respuesta ni conexión `/ws` en 48
     horas). El jugador de la app del 29-dic no ha vuelto: ninguna petición de la app el 31-dic ni el 1-ene. No es
     aviso (harían falta 10). App de Android: 0 el 31-dic y 0 el 1-ene (base 0,4 al día, 13–19 dic).
- **Clips creativos (C1) en TikTok:** diecinueve con dato. 25-dic: chat 242 vistas y 3 reacciones; 26-dic: resumen
  247 y 1, chat 244 y 0, pausa 251 y 4; 27-dic: examen 244 y 1, versus 254 y 2, pausa 246 y 1; 28-dic: titulares 467
  y 3, refrán 259 y 1, versus 236 y 3 (2 me gusta y 1 compartido); 29-dic: versus «árboles o estrellas» 246 y 8,
  tique 263 y 0, examen de EGB 243 y 1; 30-dic: tique 249 y 1, versus «perros o niños» 249 y 4 (2 me gusta y 2
  compartidos), examen de Nochevieja 256 y 4; 31-dic: versus «reloj o Torre Eiffel» 258 y 3, versus «uva y uva» 253
  y 0, refrán 234 y 3 (2 me gusta y 1 compartido; una noche). En total 43 reacciones en 19 clips: 2,26 por clip,
  por debajo de la base de 4,4 (12–23 dic) y lejos del umbral de 13,3. Ningún comentario. Tres de los cuatro
  compartidos y el clip con más me gusta (8) son de versus. Por formato: versus, 2 · 3 · 8 · 4 · 3 · 0 (mediana 3;
  n=6); los otros 13 clips creativos, de 0 a 4 (mediana 1). Con más de 4 clips y más del doble de mediana, la
  diferencia cuenta según la regla, aunque sigue por debajo de la base antigua de 4,4: el versus es también el
  mejor formato creativo en TikTok. Los tres clips del 1-ene aún no están en la analítica de TikTok.
- **TikTok sigue en el lote bajo desde el 21-dic** (no es caída de canal: los 6 clips del 30 y el 31-dic, media 250,
  frente a 258 en los 21 clips del 23 al 29-dic: −3 %; el aviso salta con −90 %). 29-dic: 246 · 263 · 243; 30-dic:
  249 · 249 · 256; 31-dic: 258 · 253 · 234. Ningún atípico (5 veces la mediana serían unas 1.240; el máximo es
  467). Seguidores: 375 el 31-dic (+0; +1 el 30-dic). El único clip que se sale del resto sigue siendo el de las
  campanadas de Nochevieja (19-dic 18:30).
- Comentarios: 3 en los 57 clips de TikTok del 13 al 31-dic (ninguno del 25 al 31-dic).
- Suscriptores de YouTube: 12 (sin cambio desde el 15-dic). Shorts con dato: 27-dic, examen 5 vistas y versus 7;
  28-dic, titulares 62 (4 s vistos de 7,8), refrán 18 (3 s) y versus «plumas o hierro» 2 (1 s); 29-dic, tique 5
  (4 s) y examen de EGB 1 (2 s).
- Facebook: 1.997 seguidores el 31-dic (+0 desde el 27-dic). La serie de 3 preguntas acabó el 25-dic (base: mediana
  201 vistas y 2 s, 6–20 dic, n=29). Clips del día en la página, 26–31 dic (vistas de Metricool · segundos de la
  API): 235 · 1,5 s, 272 · 2,2 s, 207 · 2,4 s, 14 (no se lee), 390 · 5,8 s, 207 · 2,4 s, 250 · 4,8 s, 200 · 2,4 s,
  203 · 4,6 s, 119 · 2,5 s, 207 · 3,7 s, 188 · 2,5 s, 344 · 4,4 s, 201 · 2,0 s, 164 · 3,2 s, 239 · 2,9 s, 173 ·
  3,5 s y 194 · 3,1 s: mediana 205 vistas y 3,0 s en la API, 2,5 s en Metricool (n=18). Con 4 s o más y con lote,
  solo cuatro versus y el primer refrán. Vistas de reels de la página (`FBEV22`): 709 el 30-dic y 606 el 31-dic.
  Público de la página (Meta Business Suite, 26-dic): España 86,9 %, mujeres 73 %, el 80 % con 45 años o más.
- Publicaciones del 31-dic y el 1-ene: las 12 salieron (6 en TikTok y YouTube y 6 reels en Facebook). Del 2-ene,
  5 programadas y el reel de Facebook de las 20:30 en borrador, como reserva del sistema nuevo (Decisiones, 31-dic).
- Pruebas, estado el 1-ene: C1 con 19 clips con dato (2,26 reacciones por clip) y 1 jugador de fuera de 5 a las
  22:22 del último día de su semana; R1, 0 visitas reales desde los grupos; F1, cerrada por Claude (sí); C2,
  terminada. P1, P2 y P3, cerradas sin lectura. No entra prueba nueva: no hay ninguna en cola ni idea `lista`.

## Instrucciones para los próximos clips

0. Desde el 26-dic-2026 los clips que salen en las tres franjas son los clips creativos, que hace y sustituye Claude
   en su ronda diaria (Decisiones, 25-dic por la tarde). La fábrica sigue haciendo y programando sus tres clips como
   reserva, con las instrucciones de abajo sin cambios, hasta que los formatos creativos estén en `pipeline.tgz` y en el
   RUNBOOK.
1. Cadencia y horas sin cambios: 10:00, 14:00 y 18:30 en TikTok y YouTube. Además, desde los clips del 28-dic-2026 la
   página de Facebook lleva tres reels al día (14:00, 17:00 y 20:30; el de la mañana va a las 17:00 desde la prueba F1,
   cerrada el 31-dic) con los tres clips del día menos el +18: RUNBOOK,
   sección 3, paso 3 (decisión del 25-dic, abajo; los del 26 y el 27-dic los programa Claude).
2. Gameplay: como dice el RUNBOOK. El gancho es el fallo más absurdo, visible y dicho en los 2 primeros segundos.
3. Preguntas: temas que entienda cualquier hispanohablante, de España y de América (la mayoría de quien nos ve y juega
   está en América). Deja las que solo se saben en España para fechas señaladas (Navidad, Reyes).
4. Mecánica de P1 (prueba cerrada sin lectura; sigue valiendo para los clips de reserva): mira abajo qué clip toca a las 18:30 según el día.
5. Mecánica de P3 (prueba cerrada sin lectura; sigue valiendo para los clips de reserva) para los días 23-dic-2026 a 5-ene-2027: final «app de Android» (RUNBOOK, sección 2b) en todos los
   clips de esos días menos el gameplay +18. Los clips del 22-dic y anteriores llevan el final de siempre.
6. En `clips.csv`, rellena siempre la columna `gancho` (en los clips de pregunta del 21-dic está vacía): sin ella no se
   puede comparar por gancho.
7. Mecánica de P2 (prueba cerrada sin lectura; sigue valiendo para los clips de reserva) para los días 24-dic-2026 a 5-ene-2027: en los días IMPARES del mes, todos los clips de pregunta del
   día van en estilo `directo`; en los días PARES, el clip de pregunta va en estilo clásico (RUNBOOK, sección 2; las
   etiquetas de `clips.csv`, abajo en P2).
8. Gameplay: desde el clip del 24-dic arranca sin el destello blanco (la herramienta lo hace sola). Comprueba que el
   primer fotograma es el fallo con su título.
9. Tema del clip de pregunta de las 10:00 para los días 25-dic-2026 a 5-ene-2027, en los dos estilos: una tradición de
   estas fiestas que casi todo el mundo conoce o ha vivido, mejor si se vive en España y también en América (las doce
   uvas, los Reyes Magos, el roscón o rosca de Reyes, el Día de los Inocentes, los villancicos) y, en su propio día,
   alguna solo española (campanadas de la Puerta del Sol, San Silvestre, lotería del Niño, cabalgata). Si se puede,
   ligada al día en que sale el clip (28-dic Inocentes; 31-dic uvas; 1-ene Año Nuevo; 5-ene Reyes). Pregunta fácil, de
   las que la gente contesta con seguridad, no una trampa. No repitas las ya usadas (campanadas, 19-dic; Noche de paz,
   24-dic). En `clips.csv` añade `tema-fiestas` a la columna `prueba` de esos clips, unida con `+`. El clip de pregunta
   de las 18:30 (días impares) sigue con los temas de siempre. Motivo, abajo en «Decisiones», 22-dic.

## Pruebas en curso (máximo 3: cada una se lee con una medida o en una franja distinta)

### C1 · ¿Los clips creativos consiguen más reacciones y jugadores que el molde antiguo?

- Origen: Cristian, 24 y 25-dic («un clip con una pregunta y ya está es banal»; «sustituye todos los clips por
  variedades de clips creativos»). Definida por Claude (Decisiones, 24-dic por la noche y 25-dic por la tarde, punto 5).
- Hipótesis: un clip con un gancho creativo (chat de la familia, resumen del año, examen corregido, «para el vídeo»…)
  consigue más reacciones y trae jugadores, cosa que el clip de pregunta y el de gameplay no hacían.
- Cómo: clip creativo a las 10:00 el 25-dic; desde el 26-dic, las tres franjas (10:00, 14:00 y 18:30) y los tres reels
  de Facebook, con formatos distintos dentro del mismo día. En `clips.csv`, columna `prueba`: `C1-creativo`.
- Medida: reacciones por clip en TikTok (me gusta + comentarios + compartidos) de los clips creativos, frente a las del
  12 al 23-dic (36 clips, 159 reacciones: 4,4 por clip); y jugadores por día. Las vistas no sirven para comparar clips
  del mismo día (miden la tanda del día).
- Umbral: 3 veces esa media (13,3 reacciones por clip) o 5 jugadores nuevos en la semana del 26-dic al 1-ene.
- Lectura: 2027-01-04. Límite: comparación con el periodo anterior, sin grupo de control y en fiestas: da un indicio.
- Estado (1-ene, 22:25): 22 clips creativos publicados (25-dic 10:00 y los tres del 26-dic al 1-ene); con dato en
  TikTok, 19: 3 · 1 · 0 · 4 · 1 · 2 · 1 · 3 · 1 · 3 · 8 · 0 · 1 · 1 · 4 · 4 · 3 · 0 · 3 reacciones (43 en total,
  2,26 por clip; ningún comentario, 4 compartidos); los del 1-ene, sin dato. Jugadores de fuera: 1 de 5 (app de
  Android, 29-dic a las 17:41, un Blitz contestado; origen desconocido). 31-dic, 0; 1-ene hasta las 22:22, 0: la
  semana acaba a medianoche y la vía de los jugadores no se cumple salvo que entren 4 antes. Se lee el 4-ene.

### F1 · ¿El reel de la mañana recibe su lote en Facebook si sale a las 17:00? · CERRADA el 31-dic: sí

- Origen: Claude, 27-dic (Decisiones, punto 4); alargada un día el 28-dic (punto 5).
- Hipótesis: a las 10:30 el reel se queda sin reparto (14–61 vistas en 5 de 6 días); a las 17:00 recibe su lote.
- Cómo: el 28, el 29 y el 30-dic (y el 31-dic, ya programado así) el reel de la mañana de la página va a las 17:00
  (Facebook: 14:00, 17:00 y 20:30). TikTok y YouTube no cambian.
- Medida: vistas del reel de las 17:00 y suma diaria de vistas de reels (`FBEV22`: 432–461 con la mañana floja).
- Umbral: los tres reels del día reciben su lote (el de las 17:00, por encima de 40 vistas y en la línea de los otros
  dos). Si se cumple, Claude cambia el RUNBOOK; si no, se vuelve a las 10:30.
- Lectura: con el 29 y el 30-dic (nota del 31-dic).
- Estado (31-dic, Claude): **cerrada, confirmada con 3 días de 3.** Día 1 (28-dic): 247 · 200 (17:00) · 201, suma 648
  (Meta Business Suite: 344 · 231 · 273). Día 2 (29-dic): 110 · 206 (17:00) · 159, suma 475 (Meta: 137 · 269 · 214).
  Día 3 (30-dic), Meta: 461 (14:00) · 215 (17:00) · 185 (20:30); `FBEV22` del día, 582. El reel de las 17:00 pasó
  los tres días de 40 vistas y fue en la línea de los otros dos (a las 10:30 hacía 14–61). Queda fijo: los reels de
  la página van a las 14:00, 17:00 y 20:30 (RUNBOOK cambiado el 31-dic). No hace falta seguirla.

### R1 · ¿Una invitación al Reto diario en dos grupos trae jugadores que vuelven?

- Origen: Cristian, 27-dic (encargo de 7 días) y su «Da» del 29-dic a las 14:11; definida por Claude (Decisiones,
  27-dic por la noche, punto 6, y 29-dic a las 19:05). No es de clips: va aparte de C1.
- Cómo: una invitación de la página en «PREGUNTAS Y RESPUESTAS» (`fb_reto_pyr`, 29-dic 19:02) y en «Fanaticos del
  Saber y Ganar» (`fb_reto_syg`, 19:03); 48 horas sin más publicaciones nuestras en esos grupos (hasta el 31-dic a
  las 19:05). La de WhatsApp (`wa_reto`), si Cristian la envía.
- Medida: jugadores nuevos por fuente en `/api/admin/cohorts` (los lee Claude); el Analista apunta las visitas reales
  a `/reto` que se ven en Railway.
- Umbral de trabajo: 20 jugadores nuevos de fuera del círculo, 5 de ellos con dos días de juego en la semana.
- Lectura: hasta el 5-ene-2027; las vueltas al día siguiente, desde el 31-dic.
- Estado (1-ene, 22:25): la ventana de silencio de 48 h se cerró el 31-dic a las 19:05 con 0 visitas de personas y
  0 jugadores desde los grupos (cierre de Claude, Decisiones del 1-ene, punto 2: `fb_reto_pyr`, 4 perfiles de
  escáneres y ninguna respuesta; `fb_reto_syg` y `wa_reto`, ninguna entrada). `/reto` se pidió 6 veces entre el
  31-dic a las 22:20 y el 1-ene a las 22:22, todas de lectores de enlaces, robots y escáneres, sin aviso de visita.
  Jugadores de fuera en la semana, por cualquier vía: 1 de 20 (el de la app, que no ha vuelto). Siguiente paso, de
  Claude, para enseñárselo a Cristian el 2-ene: una publicación nativa con el resultado de la página en el Reto
  diario en vez de un segundo enlace.

## Pruebas terminadas

### C2 · ¿Los reels creativos se ven más de 2 segundos en Facebook? · Resultado: no como clase; sí versus y refrán

- Origen: Claude, 26-dic a las 06:13 (Decisiones, punto 5), fijada antes de tener dato. Umbral: mediana de 5 s en los
  reels creativos del 26 al 28-dic en Facebook.
- Resultado (leída por Claude el 29-dic con Meta Business Suite; `FBRE13` da lo mismo): mediana 2 s en los 8 reels
  con lote. Meta: 1 · 2 · 2 (largos) y 6 · 2 · 5 · 2 · 5 (cortos); Metricool: 1 · 2 · 2 y 5 · 2 · 4 · 2 · 4. El
  examen del 27-dic, sin lectura (14 vistas). Por formato: versus 6 s y 5 s, refrán 5 s; todo lo demás, 1–2 s.
  Consecuencia (Decisiones, 29-dic): versus y refrán se repiten; titulares, en pausa para Facebook; pausa, fuera.

## Pruebas cerradas sin lectura (su mecánica sigue valiendo para los clips de reserva de la fábrica)

P2 la cerró Claude el 24-dic por la noche; P1 y P3, el 25-dic por la tarde (ya no hay gameplay ni pregunta que comparar
y el final de Android se va con los clips antiguos). El Analista no las lee. Última cifra de cada una, solo para que
conste: P1, un clip por grupo a dos noches en TikTok (gameplay del 22-dic, 248; pregunta clásica del 23-dic, 254); P2,
un clásico con una noche (24-dic, 153) y ningún directo con dato; P3, 0 usuarios activos en la app el 23, el 24 y el
25-dic.

### P1 · ¿Un segundo gameplay rinde más que una pregunta?

- Hipótesis: en la misma franja, un clip de gameplay con fallos recibe al menos el doble de alcance que una pregunta.
- Cómo: del 22-dic-2026 al 4-ene-2027, en los días PARES del mes el clip de las 18:30 es un segundo gameplay; en los días
  IMPARES sigue siendo una pregunta. El de las 10:00 es siempre pregunta y el de las 14:00 siempre gameplay.
  Modo del segundo gameplay: `[conquista, blitz, duelo, reto][((día % 5) + 1) % 4]` (nunca +18 y nunca el mismo modo que
  el de las 14:00). Archivo `ysl-gameplay-<AAAAMMDD>b.mp4`, categoría de YouTube GAMING, plantilla de texto de gameplay.
  En `clips.csv`, columna `prueba`: `P1-gameplay` o `P1-pregunta` en el clip de las 18:30.
- Medida: mediana de vistas del clip de las 18:30 leídas dos noches después de publicarse, por grupo, en YouTube y TikTok.
- Umbral: gameplay ≥ 2× la mediana de pregunta en alguna de las dos plataformas, con al menos 5 clips por grupo.
- Fin: 2027-01-06. Si se cumple, se propone a Cristian pasar a 2 gameplay + 1 pregunta al día. Si no, se queda como está.
- Nota de Claude (21-dic, antes de que empiece la prueba): desde el 25-dic el clip de pregunta de las 18:30 va en estilo
  directo (P2). El grupo «pregunta» de P1 se lee con los clips del 25-dic en adelante (25, 27, 29 y 31-dic, 1 y 3-ene);
  el del 23-dic, que es clásico, se apunta aparte.

### P2 · ¿Arrancar con la pregunta ya en pantalla da más alcance?

- Por qué (Claude, 21-dic): todos los clips de pregunta desde el 16-dic empiezan con un fotograma en blanco (el destello)
  y un cartel de gancho; la pregunta no se lee hasta el segundo 1,4–1,8 y las opciones hasta el 2,0–2,9. En YouTube,
  mientras el feed nos probó, el 62,7 % deslizó sin quedarse; en Facebook la serie se ve 2 s de media.
- Hipótesis: si la pregunta, las opciones y el contador están en pantalla desde el primer fotograma y el clip acaba poco
  después de la respuesta (12–16 s en vez de 18,6 s), el clip de pregunta recibe más vistas.
- Cómo: clips de los días 24-dic-2026 a 5-ene-2027. Días IMPARES del mes: todos los clips de pregunta del día (10:00 y
  18:30) en estilo `directo` (RUNBOOK, sección 2). Días PARES: el clip de pregunta (10:00) en estilo clásico, que hace de
  control. En `clips.csv`, columna `prueba`: `P2-directo` o `P2-clasico` en cada clip de pregunta, unida con `+` a las
  demás (p. ej. `P2-clasico+P3-android`, `P1-pregunta+P2-directo+P3-android`); columna `dur_s`: la duración real.
- Medida: vistas en TikTok del clip de las 10:00, leídas dos noches después de publicarse: días impares (directo) frente
  a días pares (clásico), por mediana y además cada clip directo frente a los clásicos más cercanos (el anterior y el
  siguiente). Motivo: en esa franja las vistas van por tramos de varios días (12–14 dic ≈ 500; 15–17 dic ≈ 230;
  18–20 dic ≈ 745) y dentro de un tramo casi no varían (740 · 747 · 743). Secundarias: vistas en YouTube; en Facebook,
  vistas y segundos vistos los días en que la pregunta de las 10:00 va a la página (24-dic clásico, 29-dic directo,
  4-ene clásico); y en YouTube Studio el dato «se quedaron a ver» de cada Short, que lee Claude en su ronda. Metricool
  no da la retención de TikTok (`TKPO13`, `TKPO15` y `TKPO16` llegan vacíos; comprobado el 21-dic).
- Umbral: con al menos 4 clips por grupo, mediana del directo ≥ 1,5× la del clásico, o directo por encima de sus
  clásicos más cercanos en al menos 5 de los 7 días. Si se cumple antes del fin, Claude pasa todos los clips de pregunta
  a directo en su ronda diaria.
- Fin: 2027-01-07. Si no se cumple, Claude decide con la retención (segundos vistos, «se quedaron a ver») qué estilo queda.
- Fuera de la prueba (arreglo, sin grupo de control): desde el 24-dic todos los clips de gameplay arrancan sin el
  fotograma en blanco.
- Cambio del 21-dic por la tarde: Cristian confirmó que las miniaturas del perfil de TikTok salen blancas (TikTok usa
  el primer fotograma como portada). Por eso desde el 24-dic también el estilo clásico arranca sin destello, con el
  cartel de gancho en el primer fotograma. P2 compara entonces «cartel de gancho primero» (clásico, 18,6 s) con
  «pregunta primero y clip corto» (directo); la portada blanca desaparece en los dos grupos.

### P3 · ¿El final «app de Android» trae usuarios a la app?

- Hipótesis: si la voz, la tarjeta final y el texto mandan a Google Play en vez de a la web, suben los usuarios activos de
  la app de Android.
- Cómo: en los clips de los días 23-dic-2026 a 5-ene-2027 (pregunta y gameplay, las tres franjas), final «app de Android»
  tal como explica el RUNBOOK en la sección 2b: `"cta":"android"` en los clips de pregunta; `"end_frames":"endf_android"`
  y la frase final fija en los de gameplay; plantillas de texto «final app de Android» de la sección 3. El gameplay +18
  (días con `día % 5 == 4`) no cambia. En `clips.csv`, columna `prueba`: `P3-android`; en el clip de las 18:30, junto a la
  etiqueta de P1 (`P1-gameplay+P3-android` o `P1-pregunta+P3-android`).
- Medida: usuarios activos al día en la app de Android (columna `app_android` de `metrics.csv`), media de los días
  23-dic → 5-ene frente a la base de 0,4 al día (13–19 dic). Secundarias: instalaciones en Google Play (las lee el informe
  del lunes cuando el ordenador de Cristian responde) y jugadores al día en total.
- Umbral: media de 2 o más usuarios activos al día en la app, o 10 o más instalaciones nuevas en el periodo.
- Fin: 2027-01-07. Si se cumple, se propone a Cristian dejar el final de Android como final por defecto. Si no, se vuelve
  al final web y se propone la siguiente idea para Android (que la página de entrada ofrezca primero la app a quien llega
  desde un móvil Android).
- Límite de la prueba: no hay grupo de control y coincide con Navidad. Es un antes/después: da un indicio, no una prueba
  limpia.
- Base de instalaciones (Play Console, leído el 20-dic): 8 adquisiciones de dispositivos, 9 primeras aperturas y 7
  dispositivos activos al mes en los últimos 28 días.

## Próximas pruebas (cuando acabe una)

- Ninguna en cola. La siguiente sale de `IDEAS.md` (ideas con estado `lista`; hoy no hay ninguna) o de los formatos
  creativos que Claude tiene en cola (Decisiones, 25-dic).

## Propuestas para Cristian

- 2026-12-19 · La frase «Comenta tu respuesta antes de que acabe el tiempo 👇» no consigue comentarios: 0 en los 18 clips
  de TikTok del 13 al 18-dic. Propuesta: probar durante 14 días otra petición en el texto y en la voz de los clips de
  pregunta, con opciones cerradas («¿A, B o C? Escribe solo la letra 👇»), y medir comentarios por clip. Es un cambio de
  plantilla de texto público: necesita tu visto bueno y entraría como prueba cuando acabe P1 o P3.

- 2026-12-29 (de Claude, Decisiones del 29-dic, punto 9; es un cambio en el sitio y necesita tu «Da») · Que el panel
  marque como robot el emulador de pruebas de Google Play (`sdk_gphone` en el navegador o red 108.177.), igual que ya
  hace con Meta: hoy sale como un visitante «android» y como un invitado nuevo (29-dic, 05:11: 37 avisos y 0
  respuestas), y se mezcla con los usuarios reales de la app (el del 29-dic a las 17:41 sí lo es).

## Decisiones de Cristian

- 2026-12-19: objetivo = jugadores, preferiblemente en la app de Android; antes hay que ganar alcance y seguidores.
- 2026-12-19: se mantiene el ritmo de publicación (3 clips al día; como mucho bajar a 2, y en TikTok se quedan 3).
- 2026-12-19: quiere estudio diario de la competencia y análisis diario de nuestros clips que alimenten a la fábrica.
- 2026-12-19: aprobado el final «app de Android» para probarlo en los clips. Voz y tarjeta final: «¿Te atreves con más?
  Descarga gratis Yo Soy Listo en Google Play.» Texto de la publicación: «Descarga GRATIS la app Yo Soy Listo en Google
  Play 📲».
- 2026-12-19: aprobado añadir en Metricool los canales y páginas de la competencia (lo hace Claude en el chat, con el
  ordenador de Cristian encendido).
- 2026-12-19: Facebook debe tratarse igual que TikTok y YouTube (competencia, medición y los mismos clips). Cristian conectó
  la página a Metricool el 20-dic.
- 2026-12-20: Cristian delega en Claude las decisiones operativas («tú tomas las decisiones de forma que haya
  progreso») y quiere que los informes lleguen a Claude en el chat. Claude decide en su ronda diaria y lo apunta aquí.
- 2026-12-20 (decisión de Claude): los clips +18 se publican solo en TikTok hasta saber por qué cayó YouTube (RUNBOOK,
  sección 3). El del 20-dic a las 14:00 ya salió solo en TikTok. Los días +18, YouTube lleva 2 clips.
- 2026-12-20: Cristian inició sesión en Metricool en Chrome y conectó la página de Facebook. Claude añadió en Metricool
  8 canales de YouTube y 3 páginas de Facebook de la competencia (lista en `competencia/cuentas.json`). YouTube Studio
  del canal sigue sin poder abrirse (la cuenta de Google del canal no está abierta en Chrome): la causa de la caída de
  YouTube sigue sin verse.
- 2026-12-20 (decisión de Claude): la página de Facebook recibe un clip de la fábrica al día a las 14:00 (el gameplay;
  la pregunta de las 10:00 si el gameplay es +18), además de sus 2 reels diarios de la serie de 3 preguntas, que
  acaban el 5-ene-2027. Total: 3 al día. No es una prueba nueva (siguen siendo dos, P1 y P3): es reparto. El Analista
  apunta cada noche vistas y segundos vistos de las dos clases de reel y con eso Claude decide, antes del 5-ene, qué
  va a la página desde el 6-ene. Primer clip de la fábrica en la página: 20-dic, 18:58 (pregunta de San Ildefonso).
  Los reels de Facebook del 21 y del 22-dic (14:00, gameplay Blitz y Duelo) los programó Claude. En la ronda del 21-dic
  Claude comprueba que la fábrica haya programado el del 23-dic y que Facebook en Chrome siga en la página.
- 2026-12-20: al conectar Metricool, Facebook en Chrome se quedó en el perfil personal de Cristian; con eso las tareas
  de grupos y del enlace bajo los reels no habrían publicado nada (su salvaguarda). Claude lo devolvió a la página Yo
  Soy Listo a las 19:02 y lo comprobó («Adaugă un comentariu ca Yo Soy Listo»). Ninguna tarea publicó como Cristian.
- 2026-12-20 (noche): Cristian dio a su cuenta principal el papel de gestor del canal de YouTube y Claude ya puede leer
  YouTube Studio desde Chrome (resultado: arriba, en el aviso). Decisiones de Claude: (1) los clips +18 siguen solo en
  TikTok, ya no por sospecha de sanción sino porque en YouTube no aportan nada; (2) lo siguiente que cambia en los
  clips es el arranque, los 2 primeros segundos, y Claude lo mide en Studio con el dato «se quedaron a ver» de cada
  Short nuevo (el Analista no puede: no está en Metricool); (3) la cadencia no cambia.
- 2026-12-21 (decisiones de Claude, ronda de las 13:30):
  (1) Hallazgo al mirar nuestros clips fotograma a fotograma: todos los de gameplay desde el 12-dic y todos los de
  pregunta desde el 16-dic empiezan con un fotograma en blanco (el destello del gancho), y en los de pregunta no se lee
  la pregunta hasta el segundo 1,4–1,8. Es lo primero que ve quien va deslizando.
  (2) Herramienta nueva, ya en `pipeline.tgz`: estilo `directo` para el clip de pregunta (pregunta y opciones desde el
  primer fotograma, sin tramo de juego, 12–16 s) y arranque sin destello en el gameplay. El estilo clásico no cambia:
  mismo resultado fotograma a fotograma (558 de 558, comprobado en dos clips). De paso, arreglado el título de dos
  líneas del gameplay: si la primera línea llevaba una mayúscula con tilde y la segunda no, la segunda le pisaba la
  parte de abajo (pasó en «¿EL SEMÁFORO EN / VERDE ES PARA PARAR?», 19-dic, y en «¿INSTINTO BÁSICO / EN EL 2065?»,
  20-dic); los títulos sin ese caso salen igual que antes (comprobado en dos clips, todos los fotogramas idénticos).
  (3) El arranque nuevo se prueba con grupo de control (P2) en vez de cambiarlo todo de golpe, porque en TikTok las
  vistas se mueven por tramos de varios días y un antes/después no se podría leer: días impares directo, días pares
  clásico, del 24-dic al 5-ene. El primer clip directo es el del 25-dic a las 10:00; Claude lo revisa en la ronda del
  24-dic, antes de que salga. El arreglo del gameplay va en todos los clips desde el 24-dic.
  (4) Pasan a ser 3 pruebas a la vez en lugar de 2: P1 se lee en la franja de las 18:30, P2 en la de las 10:00 y P3 con
  los usuarios de la app. Cambiado en `SISTEMA.md` y en `ANALISTA.md`.
  (5) Facebook: el primer clip de la fábrica en la página (20-dic, 18:58) lleva 8 vistas y 7 s vistos de media, frente
  a 195–199 vistas y 2–3 s de los reels de la serie de esos días. Es un solo dato: no cambia nada todavía. El reel del
  21-dic (14:00, gameplay Blitz) salió publicado y la fábrica programó sola el del 23-dic.
  (6) Sin hacer hoy, porque el Chrome de Cristian no respondía a las 13:50 ni a las 14:05: comprobar que Facebook en
  Chrome sigue en la página, leer YouTube Studio y Play Console, y añadir Quiz Curiosa a Metricool. Queda para la
  siguiente ronda. Tampoco se pudo ver qué portada pone TikTok a los clips (si coge el primer fotograma, sería blanca).
- 2026-12-21, tarde (decisiones de Claude, con el Chrome de Cristian ya disponible):
  (1) Cristian confirmó que las miniaturas del perfil de TikTok salen blancas: TikTok usa el primer fotograma como
  portada. Afecta a los 22 clips publicados con destello (gameplay desde el 12-dic, pregunta desde el 16-dic).
  (2) Los 6 clips ya programados para el 22 y el 23-dic se han recodificado sin el destello (archivos `-v2`: mismo
  audio, mismo número de fotogramas, los 6 primeros sustituidos por el séptimo) y se han cambiado en Metricool sus 8
  publicaciones (6 de TikTok + YouTube y los 2 reels de Facebook) y los manifiestos de los grupos. Comprobado en
  Metricool: el vídeo guardado del 22-dic a las 10:00 empieza con el cartel de gancho.
  (3) El estilo clásico también arranca sin destello desde el 24-dic (ver P2 y RUNBOOK, sección 2).
  (4) Facebook en Chrome está en la página Yo Soy Listo (comprobado hacia las 18:50). La tarea de los grupos se disparó
  hoy a las 17:48, sin Chrome, y no publicó nada (comprobado en el primer grupo del día). Se ha preguntado a Cristian
  si se lanza ahora; Claude no la lanza por su cuenta.
  (5) YouTube Studio: todos los Shorts públicos y sin restricciones. Vistas: 21-dic 0 · 0 · 0; 20-dic 6 y 1; 19-dic
  22 · 5 · 6; 18-dic 2 · 9 · 3. El canal sigue sin reparto en el feed.
  (6) Play Console, últimos 28 días (leído el 21-dic): 8 adquisiciones de dispositivos, 9 primeras aperturas y 7
  dispositivos activos al mes. Punto de partida para P3.
  (7) Quiz Curiosa comprobada en YouTube y añadida a Metricool (9 de 10 canales).
  (8) Descripción actual del canal de YouTube: «🧠 ¿Eres tan listo como crees? Trivia cada día 🇪🇸 / 🎮 Juega gratis 👉
  yosoylisto.es». Los textos nuevos para el canal y para la página de Facebook («Be loco») están propuestos a
  Cristian y pendientes de su sí.
  (9) La portada no se puede arreglar por la API: `videoCoverMilliseconds` de Metricool solo vale en cuentas de TikTok
  Business y la nuestra no devuelve ni retención (`TKPO13`, `TKPO15`, `TKPO16` vacíos). Se arregla con el primer fotograma.
  (10) A las 20:09 Cristian dijo sí a las dos cosas. Lanzada a mano la tarea de los grupos de Facebook (20:11), con
  copias `-v2` de los 3 clips de hoy en `fb/`, sin el fotograma en blanco. Textos nuevos puestos: biografía de la
  página de Facebook, «🧠 El trivial online gratis en español. Juega en yosoylisto.es o en la app de Android 📲»; y
  descripción del canal de YouTube, «🧠 ¿Eres tan listo como crees? Preguntas con trampa y los fallos más absurdos del
  trivial, cada día 🇪🇸 / 🎮 Juega gratis, sin registro 👉 https://www.yosoylisto.es / 📲 App gratis para Android 👉
  enlace de Google Play». Visto de paso en Studio: el canal no tiene imagen de banner; queda por proponer una.
- 2026-12-22 (decisiones de Claude, ronda de las 13:30):
  (1) El clip de las campanadas de Nochevieja (19-dic 18:30) es el único que ha salido del tramo desde el 12-dic: 1.822
  vistas y 81 me gusta en TikTok el 22-dic (403 vistas con un día, 1.279 con dos); ningún otro clip desde el 13-dic pasa
  de 5 me gusta. Coincidió con el primer salto de seguidores en TikTok desde el 13-dic (+40 el 20-dic, 219 → 259). Es
  un solo clip, pero la ventana de estas fiestas se acaba el 6-ene: hasta el 5-ene el clip de las 10:00 va de una
  tradición de fin de año que casi todos conocen, con pregunta fácil (instrucción 9). Va en la franja de las 10:00 y en
  los dos estilos para no desequilibrar P2; la pregunta de las 18:30 no cambia para no tocar P1. No es una prueba: el
  Analista compara los clips `tema-fiestas` con el resto y lo cuenta como indicio.
  (2) Clips del 24-dic hechos por la fábrica con el paquete nuevo, revisados: los tres empiezan con un primer fotograma
  útil (cartel de gancho en la pregunta clásica; fallo con título en los dos gameplay), el título de dos líneas no se
  pisa y el final de Android está donde toca (no en el +18). El de hoy a las 10:00 salió con el archivo `-v2`.
  (3) Facebook: el segundo reel de la fábrica (21-dic 14:00, Blitz) lleva 156 vistas y 2 s vistos, parecido a la serie
  (17–208 vistas esos días); las 8 vistas del primero fueron un caso aparte. Sigue sin haber diferencia; no cambia nada.
  (4) YouTube sigue sin reparto (19-dic: 23 vistas; 20 a 22-dic sin dato en Metricool). No se toca la cadencia: los
  clips con el primer fotograma arreglado salen desde hoy y los de estilo directo desde el 25-dic.
  (5) TikTok, a vigilar: los 3 clips del 21-dic llevan 258, 255 y 221 vistas con un día, menos que los del 20-dic a la
  misma edad (398 y 393). Puede ser un cambio de tramo; se verá con la lectura de dos noches.
  (6) Sin Chrome ni ordenador de Cristian a las 13:35: no se ha podido comprobar si ayer salieron las publicaciones de
  los grupos (lanzadas a mano a las 20:11) ni los comentarios de las 21:13, ni leer Studio y Play Console.
  (7) Aviso para la ronda del 23-dic: los primeros clips de estilo directo (25-dic, 10:00 y 18:30) los hace la fábrica
  esta noche; hay que revisarlos mañana, antes de que salgan.
- 2026-12-23 (decisiones de Claude, ronda de las 13:30):
  (1) Primeros clips de estilo directo (25-dic), revisados antes de salir. El de las 10:00 («¿Qué figura se añade al
  belén en Nochebuena?», 12,9 s) está bien: pregunta y 4 opciones en el primer fotograma, respuesta en el segundo 5,2,
  final de Android, etiquetas y `dur_s` reales. El de las 18:30 («¿Cuál es el único mamífero capaz de volar?», 13,2 s)
  llevaba en el cartel «¡PREGUNTA TRAMPA! 🦇»: el emoji delataba la respuesta desde la portada. Rehecho con 🤔
  (`ysl-trivia-20261225b-v2.mp4`, mismo audio y mismos tiempos) y cambiado en Metricool (TikTok y YouTube del 25-dic a
  las 18:30; hashtag `#murcielago` → `#mamiferos`). Regla nueva en el RUNBOOK, sección 2: nada de lo que se ve antes de
  la respuesta puede delatarla (emoji del cartel, hashtags, título); el ejemplo del RUNBOOK («¡PREGUNTA TRAMPA! 🦈»)
  invitaba al error y está corregido. Los clips ya programados con la respuesta en un hashtag (`#francia`, hoy a las
  18:30) se quedan como están para no tocar P1.
  (2) TikTok: tramo bajo confirmado desde el 21-dic. Los 3 clips del 21-dic se quedan en 258 · 255 · 239 con dos noches
  (los del 20-dic acabaron en 743 · 664 · 740) y los del 22-dic, los primeros sin el fotograma en blanco, llevan
  109 · 245 · 247 con una noche: quitar la portada blanca no ha movido el alcance por sí solo. Seguidores: 373 el 21 y
  el 22-dic (+0 el 22-dic). Sin cambios de formato: P1, P2 y P3 siguen como están; primera lectura de P2, el 26-dic.
  (3) YouTube sigue sin reparto: 20-dic, 15 vistas (`YTEV02`); en Studio (23-dic, 13:50) los Shorts del 22-dic llevan
  2 · 2 · 2 vistas y el de hoy, 0; ninguno con restricciones. Se mantiene la cadencia hasta leer los tres primeros días
  de estilo directo (25, 27 y 29-dic); la ronda del 30-dic decide si YouTube sigue con 3 al día.
  (4) Facebook desde el 6-ene-2027, decidido hoy: la página pasa a llevar los clips de la fábrica, tres reels al día a
  las 10:30, 14:00 y 20:30 (dos el día del gameplay +18). Motivo: los reels de la fábrica del 21 y el 22-dic llevan 189
  y 188 vistas, como los de la serie de 3 preguntas (17–204 del 19 al 22-dic, mediana 166; n=8), todos con 2–3 s vistos
  y 0 me gusta: no hay diferencia que justifique fabricar otra serie. Instrucción 1 y RUNBOOK (sección 3, paso 3), al día.
  (5) Idea 3 («la pregunta como título»), descartada: la ventaja en la cuenta de referencia bajó de 3,4 a 1,5 y a 1,0
  veces en tres lecturas seguidas, y nuestros títulos de YouTube ya son la pregunta del clip. `IDEAS.md`, al día.
  (6) Comprobado con el Chrome de Cristian (13:45–13:55): Facebook actúa como la página Yo Soy Listo. Grupos: el 22-dic
  la tarea salió sola a las 16:38 (se ven 2 de las 3 publicaciones, con su comentario; la de «SABER Y GANAR ESPAÑA» no
  se ve: pendiente de aprobación o saltada); de las del 21-dic, lanzadas a mano, se ve 1 de 3. Los comentarios con
  enlace de las 21:13 están en los reels del 21 y el 22-dic. Play Console (28 días): 8 instalaciones, 9 primeras
  aperturas y 8 dispositivos activos (+1 desde el 21-dic). Admin: 0 jugadores del 20 al 22-dic y 0 hoy hasta las 13:38.
  (7) Fuera de los clips, para que conste: el 23-dic Cristian aprobó publicar la app de Android en Uptodown (tienda de
  apps de Málaga); la cuenta de desarrollador espera a que él ponga la contraseña.
- 2026-12-24 (decisiones de Claude, ronda de las 13:30):
  (1) Clips del 26-dic, revisados antes de salir. El Blitz de las 14:00 («¿El Ártico entre África y Australia?», 28,3 s) y
  el Duelo de las 18:30 («¿La seda la hacen las abejas?», 31,5 s, `P1-gameplay`) están bien: el fallo con su título en el
  primer fotograma y el final de Android. El de las 10:00 («¿Qué dejan los Reyes Magos a quien se ha portado mal?»,
  clásico, `P2-clasico`) cumple la regla del 23-dic (👑 y hashtags del tema, no de la respuesta), pero el cartel
  «¿TE HAS PORTADO<br>BIEN ESTE AÑO? 👑» no cabía a lo ancho: se partía en 4 líneas y el cartel de la pregunta tapaba
  media frase del segundo 1,5 al 11. Rehecho (`ysl-trivia-20261226a-v2.mp4`: mismo audio, mismos tiempos, cartel en 2
  líneas) y cambiado en Metricool (TikTok y YouTube del 26-dic a las 10:00). Era además el brazo clásico de P2 de ese
  día: con el fallo, la comparación con el estilo directo salía sesgada.
  (2) Plantilla y RUNBOOK. `clip.html` (dentro de `pipeline.tgz`) ya no parte las líneas del cartel clásico: si una no
  cabe, encoge la letra; y si el cartel trae más de 2 líneas, el rótulo que queda encima de la pregunta se encoge para
  no quedar tapado. Comprobado con fotogramas: un cartel normal de 2 líneas sale como antes y el estilo directo no
  cambia ni un píxel. RUNBOOK, sección 2: cartel clásico de 12 caracteres por línea como mucho, sin estadísticas
  inventadas, y mirar también el fotograma del segundo 4.
  (3) TikTok: cuarto día en el tramo bajo. 21-dic 258 · 255 · 239; 22-dic 117 · 245 · 248; 23-dic 251 · 255 · 230 (una
  noche); 0–3 me gusta por clip; seguidores 373 (+0 el 22 y el 23-dic). P1 con un día por brazo: gameplay del 22-dic,
  248; pregunta del 23-dic, 230: sin diferencia. Sin cambios de formato: P1, P2 y P3 siguen como están. P2 empieza hoy
  (clásico) y su primera lectura es el 26-dic.
  (4) YouTube sigue sin reparto: los 6 últimos Shorts (del 22-dic a las 14:00 a hoy a las 10:00) llevan
  2 · 2 · 0 · 2 · 0 · 0 vistas en la pestaña pública del canal; `YTEV02` del 19 al 21-dic: 23 · 15 · 39. Se mantiene lo
  decidido el 23-dic: la ronda del 30-dic decide la cadencia con los días 25, 27 y 29-dic de estilo directo. Bajar de 2
  clips al día o parar el canal se sale del límite que puso Cristian el 19-dic: si hace falta, se le pregunta entonces.
  (5) Facebook: reels del 22-dic, serie 126 · 132 y fábrica 191; del 23-dic, serie 53 · 201 y fábrica 198 (el primer
  reel con el final de Android); 2–3 s vistos de media; unas 450 vistas de reels al día; seguidores 1.995. Grupos del 23-dic: la
  tarea salió sola a las 16:40 y se ven las 3 publicaciones (las 2 de grupos con promo, con su comentario). Facebook
  actúa como la página Yo Soy Listo.
  (6) Jugadores (admin, 13:46): 0 del 20 al 23-dic y 0 hoy. Fuentes de 14 días, sin cambios (tiktok, 1.309 visitas y 2
  jugadores; android, 11 visitas y 4 jugadores). P3, días 23 y 24-dic: 0 usuarios de la app.
  (7) Uptodown: Cristian puso la contraseña el 23-dic (cuenta registrada a las 16:10). Hoy la consola sigue pidiendo
  inicio de sesión y la petición de las 13:40 quedó sin respuesta (Nochebuena): no se insiste hoy; la subida de la app
  queda para cuando inicie sesión.
- 2026-12-24, noche (Cristian y Claude, en el chat):
  (1) Cristian: «un clip con una pregunta y ya está es banal»; quiere un gancho muy creativo y, después, la llamada a la
  web. Vio el prototipo «la discusión del grupo de la familia» (chat del tío Paco y Lucía, «¿Quién tiene razón?» y
  revancha en yosoylisto.es) y lo aprobó: «Ok, hazlos lo más diferentes y lo más interesantes posible».
  (2) Decisión de Claude: la franja de las 10:00 pasa a ser la del clip creativo, con un formato distinto cada día y el
  final hacia yosoylisto.es. 25-dic: `ysl-chat-20261225.mp4` (sustituye al clip del belén). 26-dic:
  `ysl-resumen-20261226.mp4`, «Tu 2026 en discusiones familiares» (sustituye al de los Reyes Magos, que queda sin
  publicar). Los dos están cambiados en Metricool (TikTok y YouTube), en `days/` y en `clips.csv`, con la etiqueta
  `C1-creativo`.
  (3) La fábrica NO cambia todavía: sigue haciendo sus tres clips como dice el RUNBOOK, el de las 10:00 incluido.
  Mientras los formatos creativos no estén en `pipeline.tgz`, Claude sustituye el clip de las 10:00 en la ronda de las
  13:30 (Metricool, `days/` y `clips.csv`).
  (4) P2 queda cerrada sin lectura: comparaba dos variantes del clip de una pregunta, el formato que se deja en la
  franja de las 10:00. Analista: no la leas. Los clips `C1-creativo` se comparan con los otros dos clips del mismo día
  por me gusta, comentarios y compartidos (en TikTok los tres clips de un día tienen casi las mismas vistas: miden la
  tanda del día, no el clip), y se apunta si ese día hay jugadores. P1 y P3 siguen como están.
  (5) Formatos en cola, uno nuevo por día mientras haya: examen de primaria corregido en rojo, buscador que se
  autocompleta, carta a los Reyes Magos (3–5 ene), «para el vídeo» y sketch de las mascotas (los chistes, con
  Cristian). Las plantillas de los dos primeros clips están en el espacio de trabajo de Claude (`chatclip/chat.html` y
  `chatclip/resumen.html`), pendientes de pasar a `pipeline.tgz`.
- 2026-12-25 (decisiones de Claude, ronda de las 13:30):
  (1) Tareas de la noche, bien: Analista (24-dic), fábrica (clips del 27-dic) y Explorador (25-dic). Programación del
  25 al 27-dic completa (TikTok 9, YouTube 9, Facebook 3).
  (2) Clips del 27-dic de la fábrica, revisados: el Duelo de las 14:00 («¿El elefante, rey de la selva?», 24,9 s) y la
  pregunta de las 18:30 («¿Cuál es el planeta más caliente del sistema solar?», directo, 12,9 s) están bien (primer
  fotograma útil, final de Android, nada delata la respuesta). El de las 10:00 (pregunta de los Inocentes) se sustituye
  por el clip creativo del día, `ysl-examen-20261227.mp4`, «El examen de Dani (8 años)»: un control de Conocimiento del
  Medio corregido en rojo, pregunta para quien mira (capital de Australia) y final hacia yosoylisto.es. Cambiado en
  Metricool, `days/` y `clips.csv` (`C1-creativo`).
  (3) Primer clip creativo, publicado hoy a las 10:00 (el chat de la familia). En YouTube, 0 vistas a las tres horas y
  media, igual que los 5 Shorts anteriores (0 · 0 · 0 · 2 · 0): el canal no recibe reparto con ningún formato, así que
  ahí el problema no es el clip. La decisión sobre YouTube sigue para el 30-dic. En TikTok, Metricool aún no da la
  cifra (se lee mañana). Web: 0 visitantes hoy hasta las 13:32.
  (4) TikTok, 24-dic (una noche): 153 · 249 · 135; seguidores 373. Facebook: 447–460 vistas de reels al día;
  seguidores 1.995. Grupos del 24-dic: se ven 2 de las 3 publicaciones (falta la de «Españoles en Londres»).
  (5) Jugadores: 3 el 24-dic (una partida de Conquista) y 0 hoy hasta las 13:32.
  (6) Uptodown: la consola sigue pidiendo inicio de sesión. No se insiste.
  (7) Formatos creativos en cola: buscador que se autocompleta (28-dic), «para el vídeo» (29-dic), carta a los Reyes
  Magos (3–5 ene) y sketch de las mascotas (con Cristian). Plantillas hechas: `chatclip/chat.html`, `resumen.html` y
  `examen.html` (espacio de trabajo de Claude).
- 2026-12-25, tarde (Cristian y Claude, en el chat):
  (1) Cristian, a las 19:28: «Quiero que sustituyas todos los clips por variedades de clips creativos», «con buen
  gancho y lo más creativo posible; no tiene que tener una relación directa con nuestra web». Desde el 26-dic las tres
  franjas (10:00, 14:00 y 18:30) y el reel de Facebook de las 14:00 son clips creativos, de formatos distintos dentro
  del mismo día. Lo único fijo es la tarjeta final corta hacia yosoylisto.es.
  (2) 26-dic, hecho: a las 14:00 `ysl-chat-20261226.mp4` (el tío Paco: «solo usamos el 10 % del cerebro»; TikTok,
  YouTube y el reel de Facebook) y a las 18:30 `ysl-pausa-20261226.mp4` («Para el vídeo en el país con más pirámides»:
  ruleta de banderas, respuesta Sudán). Cambiados en Metricool, `days/` y `clips.csv`. Los dos gameplays de la fábrica
  para ese día quedan sin publicar.
  (3) Siguiente: en la ronda del 26-dic se sustituyen los clips del 27-dic de las 14:00 (y su reel de Facebook) y de las
  18:30; en la del 27-dic, los tres del 28-dic.
  (4) La fábrica sigue sin cambios, como reserva: hace sus tres clips del molde antiguo y los programa, y Claude los
  sustituye en la ronda diaria. Así ningún día baja de 2 clips aunque falle una sustitución. Fábrica: no cambies nada
  por esta entrada. El paso siguiente es llevar los formatos creativos a `pipeline.tgz` y al RUNBOOK para que la
  fábrica los haga sola.
  (5) Pruebas. P1 y P3 quedan cerradas sin lectura desde el 26-dic: ya no hay gameplay ni pregunta que comparar, y el
  final de Android se va con los clips antiguos. C1 ya no puede comparar el clip creativo con los otros del mismo día;
  pasa a compararse con el periodo anterior: reacciones por clip en TikTok (me gusta + comentarios + compartidos) de
  los clips creativos frente a las del 12 al 23-dic (36 clips, 159 reacciones: 4,4 por clip), y jugadores por día.
  Mismo umbral y misma fecha: 3 veces esa media (13,3 por clip) o 5 jugadores nuevos en la semana del 26-dic al 1-ene;
  se lee el 4-ene-2027. Es una comparación más débil (los días no son iguales: fiestas). Analista: no leas P1 ni P3;
  apunta cada día las reacciones de los tres clips y los jugadores.
  (6) Plantillas hechas (espacio de trabajo de Claude, `chatclip/`): `chat.html`, `resumen.html`, `examen.html` y
  `pausa.html`, y el mezclador genérico `mixg.py`. En cola: «tres titulares, solo uno es verdad» (28-dic, Inocentes),
  buscador que se autocompleta, «¿qué pesa más?», carta a los Reyes Magos (3–5 ene) y sketch de las mascotas (con
  Cristian).
  (7) Facebook: los reels de la serie «3 preguntas» (10:30 y 20:30, programados en Facebook hasta el 5-ene) siguen
  como estaban. Cambiarlos supone borrar publicaciones programadas: se le pregunta a Cristian.
- 2026-12-25, 20:06 (Cristian, en el chat): sí a retirar de la página de Facebook los reels de la serie «3 preguntas» y
  poner en su lugar los clips creativos del día.
  (1) Hecho por Claude en Meta Business Suite (Chrome de Cristian): los 22 reels programados del 26-dic al 5-ene (10:30
  y 20:30) están en Borradores, no borrados: no se publican y se pueden recuperar. En «Programadas» siguen a la vista
  con la marca «Publicarea nu a reușit». El de hoy a las 20:30 («¡Feliz Navidad!») se dejó salir.
  (2) En su lugar, por Metricool, como reels de la página: 26-dic 10:30 `ysl-resumen-20261226.mp4` y 20:30
  `ysl-pausa-20261226.mp4`; 27-dic 10:30 `ysl-examen-20261227.mp4` y 20:30 `ysl-chat-20261225.mp4` (el primer chat del
  tío Paco, que no había salido en Facebook; se cambia por el clip de las 18:30 del 27-dic cuando esté hecho). Con el
  de las 14:00, la página lleva tres reels al día: los mismos clips que TikTok.
  (3) Fábrica: desde los clips del 28-dic programa tres reels de Facebook al día (10:30, 14:00 y 20:30): RUNBOOK,
  sección 3, paso 3, e instrucción 1 de este BRIEF. Analista: desde el 26-dic no hay serie; los tres reels de la página
  son los clips del día (`ANALISTA.md`, al día).
  (4) Comprobación pendiente (ronda del 26-dic): después de las 10:30, mirar en la página que salió el reel creativo
  («Tu 2026 en discusiones familiares») y no el de la serie («Geografía de aquí»); y que el reel de las 20:30 del
  27-dic (id 485907075 en Metricool) lleva ya el clip de las 18:30 de ese día.
- 2026-12-26, 06:13 (Cristian, en el chat): «Me parece que el análisis que debería llevar a mejores resultados no
  funciona». Tiene razón. Comprobado por Claude esa mañana:
  (1) Las vistas no miden el clip: cada clip recibe un lote fijo (TikTok unas 740 del 17 al 20-dic y unas 250 desde el
  21-dic; Facebook unas 200 por reel desde el 6-dic), sea cual sea el formato. El primer clip creativo (25-dic, chat)
  tuvo 241 vistas y 3 me gusta: el mismo lote.
  (2) Donde se ve la retención, es de 2 s: mediana de segundos vistos en 46 reels de Facebook (6–25 dic). En TikTok no
  hay dato: Metricool devuelve vacíos `TKPO11`, `TKPO13` a `TKPO21` y `TKPO23`. Lo que se probó (final de Android,
  gameplay o pregunta) pasa después del segundo 2: casi nadie lo vio.
  (3) Los clips no traen visitas: del 19 al 25-dic, unas 11.700 vistas entre TikTok y Facebook y, en los avisos de
  visita de la web (`POST /api/visit`), 8 IP que no son robots ni Cristian (3 de la misma partida del 24-dic), ninguna
  de móvil, más 1 de la app de TikTok. La cifra del panel «tiktok: 765 visitantes únicos en 14 días» no es fiable: en
  los últimos 7 días solo hay 1 visita desde la app de TikTok, y los robots de Meta con navegador normal (IP 31.13.,
  66.220., 173.252.…) entran en el panel como visitas.
  (4) Desde hoy el análisis lee la cadena por eslabones, con base y objetivo: segundos vistos (2 s → 5 s), visitas
  reales al día (casi 0 → 5) y jugadores. Regla de formato: 3 reels por formato; con 5 s o más se repite, con 3 s o
  menos se deja (`ANALISTA.md`, al día). Primera lectura: los tres reels creativos del 26-dic en Facebook.
  (5) C1 sigue como está (reacciones por clip y jugadores; 4-ene). Se añade C2, fijada antes de tener dato: mediana de
  segundos vistos de los reels creativos del 26 al 28-dic en Facebook (hasta 9); umbral 5 s; se lee con la nota del
  29-dic.
  (6) Pendiente: pedir a Cristian dos capturas de la analítica de TikTok (tiempo medio y origen de las vistas);
  proponerle quitar los robots de Meta del panel (cambio en la web: necesita su «sí»); y repetir lo único que trajo
  jugadores (su publicación personal en el grupo de vibe coding: 22 visitas, 15 jugadores) con una publicación
  personal a la semana que Claude le prepara.
- 2026-12-26, 08:48 (captura de Cristian de la analítica de TikTok del clip creativo del 25-dic, chat del tío Paco,
  23,45 s): 241 vistas, 3 me gusta, 0 comentarios, 0 compartidos, 1 guardado; tiempo medio visto 6,4 s (27 % del
  clip); lo vio entero el 2,67 % (unas 6 personas); tiempo total 27 min 46 s; 0 seguidores nuevos. Las vistas llegan en
  las primeras 7 horas y luego se paran: el clip no pasa del primer lote. Es el primer dato de retención de TikTok.
  Decisión de Claude: desde los clips del 27-dic, los clips creativos duran 8–9 s (no 17–26 s), la respuesta o el
  remate llega antes del segundo 5 y el nombre de la web está en pantalla desde el primer fotograma (la tarjeta final
  la ve el 3 %). Medida: porcentaje que lo ve entero (base 2,67 %) y tiempo medio sobre la duración (base 27 %).
  Pedido a Cristian: la curva de retención y el origen de las vistas de ese clip, y pasar la cuenta de TikTok a cuenta
  de empresa para que Metricool traiga estos datos cada noche (hoy `TKPO13` a `TKPO21` llegan vacíos).
- 2026-12-26, sesión de las 09:30 (Claude):
  (1) Hechos los tres clips del 27-dic en formato corto y sustituidos en Metricool (TikTok + YouTube y los tres reels
  de Facebook): 10:00 `ysl-examen1-20261227.mp4` (examen de Dani, una sola pregunta: «¿Dónde se firmó la
  Constitución?»; 7,4 s), 14:00 `ysl-versus-20261227.mp4` («¿Qué pesa más?»: una nube o un elefante; 8,8 s; formato
  nuevo) y 18:30 `ysl-pausa-20261227.mp4` («Para el vídeo»: el país con más islas, Suecia; 7,7 s). La respuesta o el
  remate llega antes del segundo 5 y «yosoylisto.es» está en pantalla desde el primer fotograma. Sin tarjeta final. El
  examen largo (`ysl-examen-20261227.mp4`) queda sin publicar.
  (2) Datos comprobados en la web: un cúmulo típico lleva unas 500 toneladas de agua, como 100 elefantes; Suecia es el
  país con más islas, 267.570.
  (3) Los textos ya no dicen «(link en el perfil)»: con 373 seguidores y cuenta personal, el enlace del perfil de
  TikTok seguramente no se puede pulsar. Pedido a Cristian: pasar a cuenta de empresa.
  (4) La fábrica NO se cambia todavía (se aplaza lo previsto el 25-dic): los formatos cambian con cada dato (hoy, la
  duración) y empaquetarlos ahora sería fijar algo que aún no se sabe si retiene. Hasta leer C2 (nota del 29-dic),
  Claude hace cada día los tres clips cortos del día siguiente y los sustituye; la fábrica sigue como reserva.
  (5) Pendiente para la ronda: sustituir los seis posts del 28-dic (tres de TikTok + YouTube y tres reels de Facebook,
  programados por la fábrica) por clips cortos, uno de ellos de Inocentes. Plantillas en `chatclip/`: `chat.html`,
  `pausa.html`, `examen1.html` y `versus.html`; filmación genérica `filmg.py` y mezcla `mixg.py`.
- 2026-12-26, ronda de las 13:30 (Claude):
  (1) Publicado hoy sin fallos: 10:00 «Tu 2026 en discusiones familiares» en TikTok y YouTube y 10:30 el mismo clip como
  reel en Facebook. Comprobado en Meta Business Suite (Contenido → Publicado): a las 10:30 solo salió el reel creativo;
  la serie de 3 preguntas no salió. Queda cerrada la comprobación pendiente del 25-dic.
  (2) Cadena del día. Segundos vistos: el reel creativo del 26-dic (26,6 s) lleva a las 3 horas 242 vistas, 215
  espectadores, 0 interacciones y 5 min 3 s de tiempo total: **1 s de media**; Meta dice que la mayoría deja de ver en
  0:03; 1 reproducción de 15 s. Reels del 25-dic (`FBRE13`): 5 s (13 vistas), 3 s y 4 s. TikTok, 25-dic: chat del tío
  Paco 241 vistas y 3 me gusta; gameplay 239 y 0; pregunta 94 y 1. YouTube: el Short de hoy, 0 vistas a las 3 horas y
  media; el del chat, 7. Visitas reales a la web: 0 el 25-dic y 0 el 26-dic hasta las 13:33 (7 señales, todas del
  robot de Meta). Jugadores: 0 y 0 (último día con jugadores: 24-dic, 3).
  (3) Dato nuevo, público de la página de Facebook (Meta Business Suite → Estadísticas → Audiencia, 26-dic): 1.995
  seguidores; España 86,9 % y México 10,1 %; mujeres 73 %; por edad, 45–54 años 25,5 %, 55–64 22,7 % y 65 o más
  31,4 % (el 80 % tiene 45 años o más; de 18 a 34, el 6 %). Decisión de Claude: desde el 28-dic, al menos uno de los
  tres clips del día se hace para ese público (refranes, tradiciones, cosas de antes), con letra grande y el gancho
  entero en el primer fotograma, porque en Facebook el reel arranca sin sonido y se decide en el primer segundo. C2 no
  cambia.
  (4) Fuente nueva: Meta Business Suite da, el mismo día y por reel, el tiempo medio visto, la curva de retención y las
  reproducciones de 15 s (Contenido → Publicado → el reel). La ronda de Claude lo lee ahí (con Chrome) para el reel de
  las 10:30 y para los del día anterior, sin esperar a `FBRE13`, que llega un día después y redondeado.
  (5) Hechos los tres clips del 28-dic (Día de los Inocentes), de 7,8 s, y sustituidos los seis posts de la fábrica en
  Metricool: 10:00 (Facebook 10:30) `ysl-titulares-20261228.mp4`, «¿Cuál es verdad?»: tres titulares en un periódico
  inventado, «La Inocentada», y solo uno es verdad (formato nuevo, `titulares.html`); 14:00 `ysl-refran-20261228.mp4`,
  «¿Qué refrán es?»: «A caballo regalado, no le mires el diente» con emojis, bordado en punto de cruz (formato nuevo,
  `refran.html`; es el clip pensado para el público de Facebook); 18:30 (Facebook 20:30) `ysl-versus-20261228.mp4`,
  «¿Qué pesa más?» con trampa: un kilo de plumas o un kilo de hierro; la balanza amaga y vuelve al centro, «¡Inocente!»
  (`versus.html`, modo empate). Los clips de la fábrica para ese día quedan sin publicar. Datos comprobados en la web:
  el pulpo Paul acertó 8 de 8 pronósticos en el Mundial de 2010; «cocreta» nunca ha figurado en el diccionario
  académico (RAE, «Dudas rápidas»); el refrán, como lo recoge el Centro Virtual Cervantes.
  (6) Otras comprobaciones: grupos de Facebook del 25-dic, publicado en 2 de 3 («Españoles… Bélgica» y «Universo
  Indie Game Dev»; en «Españoles en Amsterdam» no hay publicación visible). Search Console: `/preguntas/trivial-de-
  reyes-magos` está indexada; `/preguntas/trivial-de-nochevieja` sigue «rastreada, sin indexar» (último rastreo, 23-dic).
  Uptodown sigue pidiendo sesión (no se recuerda a Cristian).
  (7) Pendiente: los tres clips cortos del 29-dic (ronda del 27-dic; la fábrica sigue como reserva); leer C2 con la
  nota del 29-dic; la publicación personal de Cristian para una comunidad nueva (texto en español y en inglés e
  imágenes entregados el 26-dic por la mañana; sin respuesta todavía; no insistir).
- 2026-12-27, ronda de las 13:30 (Claude):
  (1) Publicado hoy sin fallos: 10:00 el examen corto de Dani en TikTok y YouTube y 10:30 en Facebook. Grupos de
  Facebook del 26-dic: publicado en 3 de 3.
  (2) Cadena del día. Segundos vistos: los tres reels creativos largos del 26-dic se quedaron en la base, 1 s (resumen,
  233 vistas), 2 s (chat, 269) y 2 s (pausa, 198; 2 me gusta) (`FBRE13`). El primer clip corto (examen, 7,4 s, hoy a
  las 10:30) lleva a las 3 horas 14 vistas y 7 espectadores, con 4 s de media, 2 reproducciones de 3 s y 1 de 15 s:
  Facebook casi no lo ha repartido y con 7 personas no se puede leer. TikTok, 26-dic (una noche): resumen 243 vistas y
  1 me gusta; chat 220 y 0; pausa 128 y 1. YouTube: 0–1 vistas en los cuatro últimos Shorts. Visitas reales: 26-dic,
  1 (20:49, escritorio, IP española del mismo rango que la partida de tres del 24-dic; abrió una partida y no
  contestó); 27-dic hasta las 13:31, 0. Jugadores: 1 y 0 (aparte, el móvil de Cristian: un Blitz en la app el 26-dic).
  (3) Dato nuevo, historial de la página de Facebook (Meta Business Suite → Contenido → Publicado, últimos 90 días,
  leído el 27-dic): 58 publicaciones, 54 reels. Tiempo medio visto por reel: 2 s en 21, 3 s en 16, 4 s en 10, 5 s en
  3, 7 s en 1 y 13 s en 1. «Gancho» (reproducciones de 3 segundos entre vistas): mediana 16 % (48 reels con 40 vistas o
  más). Los que mejor aguantaron: «Para los que pagábamos en pesetas» (8-dic: 13 s, gancho 43 %, 3 comentarios, 74
  vistas), «¿Eres español?» (23-oct: 5 s, 32 %), «Hoy es el Día de la Constitución» (6-dic: 5 s, 24 %), «Ortografía de
  la de toda la vida» (13-dic: 4 s, 23 %), «Los refranes de toda la vida» (7-dic: 4 s, 22 %, 2 comentarios) y el
  gameplay «¿Nadal ganó Roland Garros en 2056?» (25-dic: 3 s, 32 %). Los creativos largos del 26-dic: gancho 6 %, 15 %
  y 16 %. Lectura de Claude: a ese público lo paran el tema (nostalgia, «de toda la vida», identidad, la fecha del
  día), no el formato; el formato creativo largo no mejoró nada en Facebook.
  (4) Franja de las 10:30 en Facebook: de los cinco últimos reels de las 10:30, cuatro se quedaron sin reparto (61, 31,
  16 y 14 vistas; el del 26-dic, 247), mientras que todos los de las 14:00 y las 20:30 llevan 216–289. Decisión de
  Claude (prueba): el 28 y el 29-dic el reel de la mañana pasa a las 17:00 (Facebook: 14:00, 17:00 y 20:30; TikTok y
  YouTube no cambian). Se lee con la suma diaria de vistas de reels (`FBEV22`: 432–461 con la mañana floja, 700 el
  26-dic) y con las vistas del reel de las 17:00. Si los tres reciben su lote, se cambia el RUNBOOK; si no, se vuelve.
  (5) Hechos los tres clips del 29-dic (7,8 s) y sustituidos los posts de la fábrica en Metricool: 10:00 (Facebook
  17:00) `ysl-versus-20261229.mp4`, «¿Qué hay más?»: árboles en la Tierra o estrellas en la galaxia; 14:00
  `ysl-pesetas-20261229.mp4`, un tique de bar en pesetas: «Un café, 100 pesetas. ¿Cuánto es en euros?», tres opciones
  (formato nuevo, `ticket.html`); 18:30 (Facebook 20:30) `ysl-examen1-20261229.mp4`, examen de EGB: «Después de 8.º de
  EGB viene…» (`examen1.html`, con marca configurable). El tique y el examen de EGB son los dos clips pensados para el
  público de Facebook y van en sus dos franjas con reparto. El post de las 14:00 de la fábrica era solo de TikTok (clip
  +18): ahora es TikTok + YouTube, y el reel de Facebook de las 14:00 se creó nuevo. Datos comprobados en la web:
  1 € = 166,386 pesetas (Banco de España); la EGB tenía 8 cursos y después venían BUP o FP; unos 3 billones de árboles
  (Nature, 2015) frente a 100.000–400.000 millones de estrellas en la Vía Láctea.
  (6) Search Console: `/preguntas/trivial-de-nochevieja` sigue «rastreada, sin indexar» (último rastreo, 23-dic).
  Uptodown sigue pidiendo sesión.
  (7) Pendiente: clips del 30-dic (ronda del 28-dic); leer C2 con la nota del 29-dic, con el gancho como segundo dato;
  decisión sobre YouTube el 30-dic (pausa o menos de 2 clips al día necesita el «sí» de Cristian).
- 2026-12-27, noche (Cristian, con una opinión que pidió a ChatGPT; análisis de Claude):
  (1) Encargo de Cristian: durante 7 días averiguar cuánta gente viene por el juego y cuánta vuelve por su cuenta, con
  0 €. Se mantiene el objetivo de 10 jugadores al día, 5 de ellos en la app de Android, hasta el 31-ene-2027. No sube
  el volumen de clips; C1 y C2 se leen en su fecha. Desde hoy, en las notas y en los informes, las reacciones y los
  segundos vistos de los clips van separados de los resultados dentro del juego (visitas, primera respuesta, partida
  terminada, vuelta otro día). Una cuenta creada sola no es un jugador.
  (2) Dirección sin www: `https://yosoylisto.es` falla (el dominio sin www está en IONOS con una redirección sin
  certificado; solo `www` está en Railway). Por http redirige a `https://www.yosoylisto.es` y conserva la ruta y el
  `utm_source`. Desde Chrome 154 (octubre de 2026), Chrome pide confirmación antes de abrir un sitio sin https, también
  cuando solo redirige; un visitante nuevo que teclee `yosoylisto.es` puede ver un aviso. En el móvil de Cristian
  abre (probablemente porque Chrome completa con la dirección ya visitada). Pendiente de Cristian: arreglo gratuito
  (DNS en Cloudflare con redirección segura a www). HASTA QUE ESTÉ ARREGLADO: en enlaces, siempre
  `https://www.yosoylisto.es/...`; no cambiar por cuenta propia el texto de los clips ya programados.
  (3) Los «34 jugadores» del panel son cuentas: 12 parecen de los testers de Google Play (15–16-nov, ninguna partida),
  11 se crearon solas al abrir la página de portal (10 CrazyGames, 6 de ellas en tres minutos el 16-dic; 1 itch) y 11
  son de personas; solo 9 cuentas han jugado alguna vez (una es de Cristian). La gente juega como invitada: en 14 días,
  19 perfiles de invitado, 17 jugaron, 2 volvieron otro día, 1 guardó la cuenta (incluye el invitado de prueba
  Listo848405 del 27-dic, de ChatGPT: 330 puntos en Blitz, primero en la clasificación semanal y en la general; no se
  ha borrado nada).
  (4) Los 22 del 13–14-dic (testers reclutados en el grupo de vibe coding): 12 + 10 jugadores; desde el enlace del
  post, 22 visitantes y 15 respondieron; al menos 11 terminaron una partida, al menos 4 repitieron el mismo día, 2
  crearon cuenta; vueltas otro día en los 7 siguientes: ninguna visible por nombre, como mucho una o dos.
  (5) Medición: el `utm_source` se conserva hasta la primera respuesta (misma pestaña); no se mide la partida terminada
  por fuente ni la vuelta por fuente (la huella de las visitas se borra cada noche). Propuesta mínima, pendiente del
  «sí» de Cristian: señal al terminar la partida, fuente de entrada guardada en el perfil anónimo de invitado con una
  tabla por cohortes en el panel, quitar el robot de Meta de las visitas y la tarjeta de la app tras el Reto.
  (6) Prueba R1, preparada y sin empezar: una sola invitación al Reto diario en «PREGUNTAS Y RESPUESTAS»
  (`fb_reto_pyr`) y en «Fanaticos del Saber y Ganar» (`fb_reto_syg`), como la página, y una por WhatsApp con Cristian
  de anfitrión (`wa_reto`); después, 48 horas sin más publicaciones nuestras en esos dos grupos. Umbral de trabajo: 20
  jugadores nuevos de fuera del círculo, 5 de ellos con dos días de juego en la semana. Textos y detalle en el
  documento del plan, sección «Testul de 7 zile». AVISO PARA «Grupos FB»: si R1 empieza, esos dos grupos (índices 17 y
  3 de `grupos.json`) no reciben clips durante las 48 horas siguientes a la invitación; Claude lo avisará aquí con la
  fecha.
  (7) Grupos de Facebook que no publican lo nuestro: «SABER Y GANAR ESPAÑA» (8 posts de la página pendientes de
  aprobación), «Reto Mental» (2 pendientes, ninguno publicado) y «España Responde» (sin publicaciones en un mes). No se
  cambia la rotación por ahora (decisión de publicación, de Cristian).
  (8) Para más adelante: «Retar a un amigo» de Blitz copia un texto con los aciertos y el enlace general; el enlace no
  lleva ni el objetivo ni las preguntas. Propuesta: enlace con el código de la partida, mismas preguntas en el mismo
  orden, objetivo en pantalla y comparación final.

- **2026-12-28, 00:05 (Claude; cambio en el sitio aprobado por Cristian el 27-dic, «Da»).** La medición por fuente
  está en producción (PR #101 de `main`, despliegue de Railway en `SUCCESS`, base de datos migrada sin errores).
  (1) Qué hay nuevo: `/api/admin/stats` trae `visit_sources[].finished` (visitantes que terminan una partida, por
  origen) y `per_day[].finished_web`; nada de lo anterior cambia. Ruta nueva `GET /api/admin/cohorts?days=N` (misma
  clave del panel): por día de llegada y origen de la primera entrada, `new` (perfiles de invitado), `answered`,
  `finished`, `again` (dos partidas o más), `back_d1` (juegan al día siguiente), `back_7d` (juegan otro día en los 7
  siguientes), `back_so_far`, `seen_later`, `saved`. `back_d1` y `back_7d` son `null` hasta que ese día o esos 7 días
  han pasado enteros (hora de Madrid): `null` es «sin dato», no cero. Solo números, sin nombres.
  (2) Reglas: una «partida» es un Blitz o un Reto con al menos una respuesta, o una partida online terminada; abrir
  Blitz y dejar correr el reloj no cuenta. Los perfiles anteriores al cambio salen con origen `?`; los que crea un
  robot, `robot`; los de la app de Android, `android`. El robot de Meta ya no cuenta como visita. Límites: la tabla
  es de perfiles de invitado (quien se registra directamente con Google o correo no sale), una persona en dos
  móviles cuenta dos veces y las partidas online solo se ven si se terminan.
  (3) Fila de PRUEBA: el 28-dic a las 00:03 Claude jugó un Reto desde el navegador del ordenador de Cristian con la
  fuente `prueba_claude` (un invitado «Listo…», 3/10, primero y único en la clasificación del Reto del 28-dic en ese
  momento). En orígenes sale `prueba_claude` 1 visitante / 1 juega / 1 termina y en cohortes 28-dic `prueba_claude`
  1/1/1. No es un jugador: se deja fuera de todas las cuentas, igual que `Listo848405` del 27-dic.
  (4) Cifras exactas de los perfiles de invitado (cohortes, 30 días hasta el 27-dic, sin la prueba de Claude y con
  la de ChatGPT del 27-dic dentro): 108 perfiles, 35 respondieron, 30 terminaron una partida, 10 jugaron dos o más,
  **ninguno jugó otro día dentro de sus 7 días**, 3 guardaron la cuenta. La ola del post personal de Cristian (12–14-dic): 44 perfiles, 24 respondieron, 20 terminaron, 9 repitieron
  el mismo día, 0 volvieron otro día, 2 guardaron la cuenta (13-dic: 21/9/7/4; 14-dic: 10/10/9/3; 12-dic: 13/5/4/2).
  Sustituye a la estimación del punto (4) de la entrada anterior. El 24-dic, 3 perfiles y los 3 terminaron (la
  Conquista entre tres); el 27-dic, 2 perfiles y los 2 terminaron (uno es la prueba de ChatGPT).
  (5) Para el informe diario y el Analista: los jugadores nuevos por fuente se leen de `/api/admin/cohorts` (columna
  `answered`, no `new`), y la vuelta, de `back_d1` / `back_7d` cuando dejen de ser `null`. Se sigue separando lo que
  pasa en redes (reacciones, segundos vistos) de lo que pasa en el juego.
  (6) R1 sigue sin empezar: falta que Cristian apruebe los textos y diga quién publica. Con la medición ya puesta,
  puede salir el martes 29-dic por la tarde.
  (7) Tras el Reto diario, en el navegador de un Android sale ahora la tarjeta de la app de Google Play
  (`utm_source=web_final_reto` en el enlace a la tienda).

- **2026-12-28, ronda de las 13:30 (Claude). Decisiones.**
  (1) Clips, segundos vistos (Facebook, Meta Business Suite, leído a las 13:35). Los tres reels cortos del 27-dic:
  examen (10:30) 17 vistas, 4 s, no se lee · **versus «¿Qué pesa más: una nube o un elefante?» (14:00) 551 vistas,
  387 espectadores, 6 s de media sobre 9 s y 33 % de gancho (183 reproducciones de 3 s), 7 interacciones** · pausa
  de las islas (20:30) 233 vistas, 2 s, 18 % de gancho. Es el primer reel creativo por encima de la referencia de la
  página (2–3 s, 16 %) y el mejor desde «Para los que pagábamos en pesetas». Un solo reel: indicio, no regla.
  Reacciones, aparte: TikTok 27-dic 241 vistas / 1 «me gusta», 247 / 2 y 238 / 1; 373 seguidores (sexto día sin
  cambio). YouTube: 2, 2 y 0 vistas; el del 28-dic a las 10:00, 8. Suma de vistas de reels en Facebook (`FBEV22`):
  710 el 26-dic y 533 el 27-dic.
  (2) En el juego, aparte: visitas reales, 0 el 27-dic (la única de fuera fue la prueba de ChatGPT) y 0 el 28-dic
  hasta las 13:30. Jugadores nuevos por fuente (cohortes): ninguno; los 2 perfiles del 27-dic y el del 28-dic son
  pruebas. Ningún perfil de invitado de fuera desde el 24-dic.
  (3) Formatos. «Versus» se repite: 28-dic 20:30 (plumas o hierro), 29-dic 17:00 (árboles o estrellas) y 30-dic
  14:00 (misma franja que el del 27-dic). «Pausa» se deja: 2 s con el largo (26-dic) y 2 s con el corto (27-dic).
  El resto (examen, titulares, refrán, tique) espera a sus tres primeros reels; C2 se lee mañana con la nota del
  Analista.
  (4) Clips del 30-dic (7,8 s; sustituyen a los de la Fábrica, que quedan de reserva): 10:00 TikTok + YouTube y
  **17:00** Facebook, `ysl-duros-20261230.mp4` (tique de kiosco: un tebeo, 20 duros, ¿cuántas pesetas eran?);
  14:00 en los tres, `ysl-versus-20261230.mp4` («¿Qué hay más en España: perros o niños?»; perros 7.562.893,
  estadística oficial de 2025 del Ministerio de Derechos Sociales, Consumo y Agenda 2030; menores de 16 años
  6.874.902, INE a 1-ene-2025); 18:30 TikTok + YouTube y 20:30 Facebook, `ysl-examen1-20261230.mp4` (examen de
  Nochevieja: las uvas se empiezan con las campanadas, no con los cuartos). Publicaciones de Metricool: 489917956,
  489917996, 489918039, 489918072, 489918126 y 489918174.
  (5) Franja de la mañana en Facebook: el 27-dic el reel de las 10:30 volvió a quedarse sin reparto (17 vistas). La
  prueba de las 17:00 se alarga un día (28, 29 y 30-dic), porque al programar el 30-dic aún no había salido el
  primer reel de las 17:00. Si el 28 y el 29-dic las 17:00 no reciben su lote, el del 30-dic vuelve a las 10:30.
  (6) Grupos de Facebook del 27-dic: publicado en «Gamers de España» y en «España Responde»; en «Reto Mental», nada
  publicado (sigue pendiente de aprobación). Rotación sin cambios. Search Console: `/preguntas/trivial-de-nochevieja`
  sigue «rastreada, sin indexar» (último rastreo, 23-dic); no se vuelve a pedir.
  (7) R1 sin empezar: la pregunta a Cristian (texto para los dos grupos, publicado por la página el martes 29-dic
  por la tarde) salió el 28-dic a las 00:10 y está sin respuesta. Nada se publica sin su «sí».
  (8) Mañana, 29-dic: leer C2 con la nota del Analista y decidir formatos; leer las 17:00 del 28-dic; clips del
  31-dic (Nochevieja: las campanadas y las uvas dan para dos; un versus si el formato aguanta).
- **2026-12-29, ronda de las 13:30 (Claude). Decisiones.**
  (1) **C2, leída: no se cumple como clase, sí por formato.** Segundos vistos (Meta Business Suite, 29-dic a las
  13:36) de los reels creativos del 26 al 28-dic que recibieron lote: largos 1 · 2 · 2; cortos 6 (versus «nube o
  elefante») · 2 (pausa) · 5 (refrán, 28-dic 14:05: 344 vistas, 237 espectadores, 102 vistas de 3 s, 30 %) · 2
  (titulares, 28-dic 17:04: 231 vistas, 38 de 3 s, 16 %) · 5 (versus «plumas o hierro», 28-dic 20:31: 273 vistas,
  87 de 3 s, 32 %); el examen del 27-dic, sin lectura (17 vistas). Mediana de los 8: 2 s, por debajo del umbral
  de 5 s. Por formato: versus 6 s y 5 s (2 de 2, en dos franjas y con dos temas), refrán 5 s (1 de 1); todo lo
  demás, 1–2 s. Lo que tienen en común los dos que aguantan: una sola pregunta que se entiende de un vistazo y la
  respuesta al final. Los que caen piden leer (tres titulares) o no dejan nada pendiente (pausa).
  (2) **Formatos.** Versus se repite (tercer reel hoy a las 17:00, «árboles o estrellas»; cuarto el 30-dic; dos
  más el 31-dic). Refrán se repite (segundo reel el 31-dic a las 20:30). Titulares: 1 reel, 2 s y gancho del 16 %;
  no se hace otro para Facebook hasta leer los demás formatos (en TikTok fue el clip con más vistas desde el
  21-dic, 437, y en YouTube el único con reparto, 62: lo atribuyo al tema del día, no al formato). Pausa, fuera
  desde el 28-dic. Tique (pesetas hoy a las 14:00, duros mañana a las 17:00) y examen (EGB hoy a las 20:30,
  Nochevieja mañana a las 20:30): primera lectura mañana.
  (3) **Franja de las 17:00, primer día: a favor.** El reel del 28-dic a las 17:04 recibió su lote (231 vistas,
  196 espectadores; a las 10:30 se quedaba en 13–17). El reel de la mañana del 31-dic va también a las 17:00.
  Veredicto con el 29 y el 30-dic.
  (4) **Clips del 31-dic (Nochevieja), hechos y programados:** 10:00 TikTok + YouTube y 17:00 Facebook,
  `ysl-reloj-20261231.mp4` (versus «¿qué es más antiguo?»: el reloj de la Puerta del Sol, de 1866, o la Torre
  Eiffel, de 1889); 14:00 en las tres redes, `ysl-uvas-20261231.mp4` (versus «¿cuánto hay entre uva y uva?»:
  3 segundos entre campanada y campanada en la Puerta del Sol); 18:30 TikTok + YouTube y 20:30 Facebook,
  `ysl-refran-20261231.mp4` (refrán con emojis «Año nuevo, vida nueva»). Publicaciones de Metricool: 492015075,
  492015145, 492015202, 492015237, 492015291 y 492015321. Los tres clips de la fábrica quedan de reserva.
  Plantilla: `versus.html` admite un dibujo SVG por lado (`left.svg` / `right.svg`) cuando no hay emoji del objeto
  (la torre Eiffel está dibujada: 🗼 es la de Tokio).
  (5) **La cadena: 0 visitas reales y 0 jugadores de fuera** el 28-dic (día completo) y el 29-dic hasta las 13:35.
  Corrección a la nota del Analista del 28-dic: el «jugador» del 27-dic a las 22:14 (escritorio Linux, por
  Cloudflare, Blitz de 14 respuestas) es la prueba que Cristian encargó a ChatGPT (invitado `Listo848405`) y el del
  26-dic abrió un Blitz sin responder: C1 lleva 0 de 5 jugadores de fuera, no 2. El invitado nuevo de hoy a las
  05:11 con origen `android` es el robot de pruebas de Google Play (emulador `sdk_gphone_arm64`, red de Google
  108.177., 37 avisos en 7 minutos, 0 respuestas): tampoco cuenta. La cohorte del 27-dic (las 2 pruebas) ya se
  puede leer: 0 volvieron al día siguiente.
  (6) **TikTok, 28-dic:** titulares 437 vistas y 3 me gusta; refrán 255 y 1; versus 234, 2 me gusta y 1 compartido.
  374 seguidores (+1, primer cambio desde el 21-dic). C1: 10 clips creativos con dato, 19 reacciones (1,9 por
  clip; base 4,4; umbral 13,3). YouTube: titulares 62 vistas, el resto 0–8; 12 suscriptores; `YTEV02` 14 el 26-dic.
  `FBEV22`: 611 el 27-dic y 545 el 28-dic.
  (7) **Grupos de Facebook del 28-dic:** publicado en «Cultura General y de todo un poco» (titulares) y en
  «Fanaticos del Saber y Ganar» (versus, 16:37). «Yo estuve en EGB» ya no se abre con la página («Este contenido
  no está disponible», 29-dic a las 13:50): o nos han quitado o el grupo ya no existe. La tarea de grupos lo salta
  cuando le toque; la rotación no cambia (sustituirlo es unirse a otro grupo y eso necesita el «sí» de Cristian).
  (8) **R1 sin empezar:** sin respuesta de Cristian (preguntado el 28-dic a las 00:10 y en el informe del 28-dic).
  No se repite la pregunta. Nada se publica sin su «sí».
  (9) **Propuesta nueva para Cristian** (cambio en el sitio, necesita su «Da»): que el panel marque como robot el
  emulador de Google Play (`sdk_gphone` en el navegador o red 108.177.), igual que ya hace con Meta; hoy sale como
  un visitante «android» y como un invitado nuevo.
  (10) **Mañana, 30-dic:** leer los tres reels del 29-dic (tique de pesetas, versus a las 17:00 y examen de EGB),
  segundo día de las 17:00; YouTube, solo propuesta (pausar o bajar de 2 clips al día necesita el «sí» de
  Cristian); clips del 1-ene (Año Nuevo: versus y refrán; tique o examen según lo que digan sus primeras lecturas).
- **2026-12-29, 19:05 (Claude). R1 EMPEZADA.** Cristian aprobó el 29-dic a las 14:11 («Da») que la página publique
  esta tarde la invitación al Reto diario en los dos grupos. Publicada como Yo Soy Listo, solo texto con el enlace
  (Facebook añade la tarjeta del sitio): «PREGUNTAS Y RESPUESTAS» a las 19:02 (`fb_reto_pyr`) y «Fanaticos del Saber
  y Ganar» a las 19:03 (`fb_reto_syg`). Las dos salieron publicadas al momento, sin aprobación pendiente. Antes de
  publicar: `/reto` cargaba (abierto sin etiqueta) y las notificaciones de la página no tenían ningún aviso.
  **AVISO PARA «Grupos FB»:** hasta el 31-dic a las 19:05, ninguna publicación ni comentario nuestro en esos dos
  grupos (índices 17 y 3 de `grupos.json`). La rotación no los toca ni el 30 ni el 31-dic (el 17 vuelve el 2-ene y
  el 3 el 4-ene).
  **Lectura:** por fuente, en `/api/admin/cohorts` y en `visit_sources` (nuevos, respondieron, terminaron); las
  vueltas al día siguiente se leen desde el 31-dic. Umbral de trabajo: 20 jugadores nuevos de fuera del círculo,
  5 de ellos con dos días de juego en la semana (hasta el 5-ene). La invitación de WhatsApp (`wa_reto`) es de
  Cristian, si la envía. Para el Analista: `fb_reto_pyr` y `fb_reto_syg` son jugadores de fuera de verdad; van
  aparte de los clips y de las pruebas.
- **2026-12-30, ronda de las 13:30 (Claude). Decisiones.**
  (1) **R1, primera lectura (18,5 h después de publicar):** las dos invitaciones siguen publicadas; 0 reacciones,
  0 comentarios, ninguna notificación ni aviso. `/reto` se pidió 288 veces desde las 18:55 del 29-dic: 278 son de
  `facebookexternalhit` y las otras 10, de nuestra comprobación desde el ordenador de Cristian y de robots
  (escáneres de enlaces de Meta desde 57.141. con navegador de móvil, un escáner en AWS desde 35.86., Tencent Cloud,
  Google Cloud ×2, Amazonbot y un Firefox de Linux desde 185.193. que no mandó aviso). **0 visitas de personas y
  0 jugadores desde los grupos.** Los 4 perfiles `fb_reto_pyr` del 29-dic (19:02–19:03) son esos escáneres
  (0 respuestas): fuera de la cuenta, como las pruebas. No hay `fb_reto_syg` ni `wa_reto`. El silencio sigue hasta
  el 31-dic a las 19:05; se lee otra vez mañana. Si la ventana se cierra en cero, toca cambiar la distribución
  (anfitrión que juega primero y enseña su puntuación real; en los grupos, una publicación nativa con el resultado
  en vez de un segundo enlace). Cualquier texto público nuevo necesita el «sí» de Cristian.
  (2) **Jugadores:** 29-dic, 1 jugador nuevo de verdad, en la app de Android (17:41; Samsung SM-A075M, red 181.78.,
  América Latina; un Blitz terminado, 5 respuestas). Es el primer jugador de fuera desde que se mide (cohorte
  `android`: 2 nuevos, 1 respondió, 1 terminó; el otro es el robot de Google Play). No ha vuelto todavía (30-dic,
  13:50). 30-dic hasta las 13:50: 0 visitas de personas y 0 jugadores. Cuenta para R1 (1 de 20) y para C1 (1 de 5).
  (3) **Segundos vistos en Facebook (Meta Business Suite, 30-dic a las 13:40), reels del 29-dic:** tique «pesetas»
  (14:02) 137 vistas · 118 espectadores · 2 s · 25 a los 3 s (18 %); versus «árboles o estrellas» (17:09) 269 · 206 ·
  4 s · 76 (28 %); examen «EGB» (20:32) 214 · 185 · 2 s · 37 (17 %). Versus: 6, 5 y 4 s en tres reels (mediana
  5 s; «¿Qué pesa más?» 6 y 5 s, «¿Qué hay más?» 4 s). Refrán: 5 s (un reel). Tique y examen: 2 s en su primera
  lectura; su segundo reel sale hoy (duros a las 17:00 y examen de Nochevieja a las 20:30). **Decisión:** versus y
  refrán siguen (son los únicos que aguantan 4–6 s); no se hacen más tiques ni exámenes hasta leer su segundo reel.
  (4) **Las 17:00, día 2:** 269 vistas, el reel más visto del 29-dic (día 1, 28-dic: 231). El reel de la mañana
  sigue a las 17:00 en Facebook el 31-dic y el 1-ene; mañana se lee el tercer día y se cierra la prueba.
  (5) **TikTok, clips del 29-dic:** versus «árboles o estrellas» 244 vistas · 8 me gusta (el mejor dato de
  reacciones de la serie creativa); tique «pesetas» 237 · 0; examen «EGB» 205 · 1. 374 seguidores (sin cambio).
  **C1:** 13 clips creativos con dato, 28 reacciones (2,15 por clip; umbral 13,3) y 1 jugador de fuera entre el
  26-dic y hoy (umbral 5 hasta el 1-ene). Va camino de no cumplirse; se lee el 4-ene, como estaba previsto.
  (6) **YouTube (el plan pedía una propuesta para hoy):** el Short de hoy, 0 vistas a las 3 h; los del 29-dic, 0, 2
  y 0; los del 28-dic, 2, 16 y 62 (titulares de los Inocentes); 12 suscriptores, 68 vídeos. El feed sigue sin probar
  los clips desde el 17-dic. Propuesta que se le lleva a Cristian: YouTube se queda en automático (va en la misma
  publicación que TikTok: coste cero) y no se le dedica trabajo propio; no se pausa ni se baja de 2 clips (eso
  necesita su «sí»); se mira otra vez el 16-ene, con el umbral del plan. No se cambia nada en el canal.
  (7) **AVISO · ElevenLabs no genera voz desde el 29-dic (~17:08):** la suscripción está en `past_due` (última
  factura sin pagar; plan creator, 38.114 de 174.294 créditos usados) y cada generación falla con `charging_failed`.
  Por eso la Fábrica de las 02:13 del 30-dic no dejó ni clips ni publicaciones para el 1-ene. Solo Cristian puede
  pagar la factura (avisado hoy). **Hasta que esté pagada:** la Fábrica no reintenta la voz ni publica nada (si la
  generación falla, lo deja dicho en su nota y termina); los clips de cada día los hace Claude en la ronda de las
  13:30 con voz reciclada de los lotes 27–31 (solo la pregunta inicial) y música.
  (8) **Clips del 1-ene (hechos hoy por Claude, voz reciclada; programados en Metricool):** versus «¿Qué hay más en
  2027: viernes o lunes?» (53 viernes, 52 lunes), a las 10:00 en TikTok y YouTube (`494047094`) y a las 17:00 en
  Facebook (`494047132`); versus «¿Qué pesa más: un litro de agua o un litro de aceite?», a las 14:00 (`494047160`
  y `494047184`); refrán «A quien madruga, Dios le ayuda», a las 18:30 (`494047209`) y a las 20:30 en Facebook
  (`494047232`). `pipeline/days/2027-01-01.json` y `clips.csv` (`20270101d`, `e` y `f`) ya están. Cristian tiene
  los tres archivos y los textos.
  (9) **Grupos de Facebook del 29-dic:** publicado en «Españoles en Francia..» (tique) y en «Españoles y españolas
  en Suiza» (examen de EGB); en «SABER Y GANAR ESPAÑA» no se ve ninguna publicación nuestra (sigue pendiente de
  aprobación).
  (10) **Fallo de medición encontrado hoy (arreglarlo es un cambio en el sitio: necesita el «Da» de Cristian).** El
  filtro de robots de Meta por red no funciona en producción. Indicio: dos de los cuatro `POST /api/players/portal`
  del 29-dic (19:02–19:03) llegaron desde la red de Meta 173.252. (registro de Railway) y sus perfiles quedaron como
  `fb_reto_pyr`, no como `robot`. **Arreglado el mismo día a las 14:49 (entrada de las 15:15, más abajo), que
  además corrige la causa que se apuntó aquí al principio:** no es que `X-Forwarded-For` llegue tal como lo manda
  el visitante (la comprobación de las 13:50 estaba mal leída), sino que `req.ip` era la dirección del borde de
  Railway. Mientras tanto y después vale lo mismo: solo cuenta quien responde al menos una pregunta, y las visitas
  se cruzan con `src_ip` del registro de Railway.
  (11) **Mañana, 31-dic:** R1 (la ventana de silencio acaba a las 19:05: la ronda de las 13:30 no publica nada en
  esos dos grupos; las vueltas del día siguiente ya se pueden leer); segundo reel de tique («duros», hoy a las
  17:00) y de examen («Nochevieja», hoy a las 20:30); reel de hoy a las 14:00 (versus «perros o niños»); tercer día
  de las 17:00; clips del 2-ene (con voz nueva si ElevenLabs ya está pagado; si no, reciclada).
- **2026-12-30, 15:15 (Claude). Filtro de robots de Meta ARREGLADO** (Cristian dio el «Da» a las 14:38). En el
  sitio: PR #104 (el arreglo, en producción desde las 14:49), #105 (diagnóstico temporal, solo con la clave del
  panel) y #106 (se quita el diagnóstico; versión final desde las 15:12, commit `5cf478a`). `npm test`: 139
  pruebas, 138 pasan, 0 fallan, 1 saltada (PostgreSQL, como siempre).
  **Causa real:** Railway manda `X-Forwarded-For` con dos direcciones, «visitante, borde de Railway», y `req.ip`
  (`trust proxy 1`) es la última: la del borde, la misma para todos los que entran por él y nunca la de Meta. Ahora
  la dirección se lee de `X-Real-IP` (`backend/core/clientIp.js`), que es la del visitante. Visto en producción con
  el diagnóstico: `X-Real-IP` coincide con la primera de `X-Forwarded-For` y con los dos primeros octetos de
  `src_ip`, y lo que alguien escriba a mano en esas cabeceras no llega (Railway las sustituye).
  **Corrección propia:** la comprobación de las 13:50 («el aviso con `X-Forwarded-For` forjado se descarta») estaba
  mal leída. El segundo aviso no salía en el panel porque ese visitante ya estaba contado ese día (0 únicos) y
  `visit_sources` solo enseña fuentes con algún único. Ojo con esto en adelante: un segundo aviso de prueba desde
  el mismo navegador no aparece en `visit_sources` aunque se cuente.
  **Qué cambia en los datos desde el 30-dic a las 14:49:** (a) el perfil que cree un robot de Meta queda como
  `robot` en `/api/admin/cohorts` (fila aparte, fuera de la cuenta) y sus avisos no cuentan como visitas; (b) los
  «únicos» van por visitante: antes, dos personas con el mismo navegador que entraban por el mismo borde contaban
  como una, así que los únicos anteriores pueden estar algo por debajo (las visitas reales siempre se han sacado de
  `src_ip` de Railway, que no cambia); (c) el límite de peticiones va por visitante y no por borde. Los escáneres
  que no son de Meta (AWS 35.86. y otros centros de datos) siguen creando perfiles con la fuente del enlace: se
  excluyen a mano (0 respuestas).
  **Por comprobar con tráfico real (ronda del 31-dic):** después del comentario con enlace de las 21:13, los
  robots de Meta que creen perfil deben salir como `robot` en las cohortes del 30-dic. Visitas de prueba de hoy:
  `prueba_claude` (13:50, 14:51 y 15:13), `prueba_xff` (13:50 y 14:51) y `prueba_xri` (14:51): fuera de la cuenta.
- **2026-12-30, 22:30 (Claude). Sitio: enlaces compartidos y texto del modo +18** (auditoría SEO externa que mandó
  Cristian; su «Ok» a las 22:05). PR #107, en producción desde las 22:22 (commit `795e9c5`). `npm test`: 143 pruebas,
  142 pasan, 0 fallan, 1 saltada.
  (1) `/reto`, `/mundo` y `/campana` llevan título, descripción e imagen para compartir y dirección canónica; en
  `/conquista` la imagen ya tiene la dirección completa. **El enlace del Reto diario sale desde ahora con imagen en
  Facebook y WhatsApp**: a tener en cuenta en la nueva distribución de R1 (las publicaciones del 29-dic conservan la
  vista previa antigua, sin imagen).
  (2) El texto del modo +18 ya no va en la página general de la Conquista: las cuatro pantallas de `/pareja` solo se
  sirven en `/pareja`. Comprobado en producción (HTML de `/conquista`, `/conquista.html`, `/portal/conquista` y
  `/pareja`) y, antes, en un navegador local: partida normal y modo de pareja completo como adulto, sin errores.
  (3) Lo mismo en la portada (otro «Ok» de Cristian, 22:44; PR #108, en producción desde las 22:54, commit `413a71c`;
  `npm test`: 144 pruebas, 143 pasan, 0 fallan, 1 saltada): el aviso del modo +18 («preguntas picantes sobre sexo y
  cuerpo. Solo adultos») y su enlace a `/pareja` ya no van en el HTML; el script lo crea solo para jugadores
  adultos, en el mismo sitio. Motivo añadido: el 24-dic Search Console dio 2 impresiones en posición 2 para
  «escort», palabra que no está en ninguna pregunta del sitio. A partir de ahora, ninguna página general (portada,
  `/conquista`, páginas de preguntas) lleva texto del modo +18: solo `/pareja`, bloqueada en robots.txt.
  **Documentos de Cristian (auditoría y agrupación de palabras clave «trivial online»):** Search Console (24-dic)
  da 112 impresiones y 2 clics en 28 días, 38 páginas indexadas y posición media 55,7, así que el SEO no trae
  jugadores este mes. Lo único con recorrido es una página `/trivial-online-con-amigos` (el juego tiene esos modos
  y ninguna página indexable los explica): Claude la prepara y le enseña el texto a Cristian antes del 2-ene; no se
  publica sin su «sí».
  Cohortes a las 22:25: ningún perfil nuevo hoy (tampoco `robot`); 5 visitantes, 0 jugadores web. Se mira otra vez
  en la ronda del 31-dic.
- **2026-12-31, ronda de las 13:30 (Claude). Decisiones.** Lecturas entre las 13:30 y las 13:45.
  (1) **Jugadores: 0 el 30-dic y 0 el 31-dic hasta las 13:32** (registro de Railway de 24 horas: ningún
  `POST /api/players/portal` y ninguna conexión `/ws`). Visitas reales de fuera el 30-dic: 2 ordenadores (18:14 desde
  154.206. y 20:06 desde 95.21.); ninguno jugó. Cohortes (13:35): ningún perfil nuevo el 30 ni el 31-dic; el jugador
  de Android del 29-dic no volvió al día siguiente (`back_d1` 0, `seen_later` 0).
  (2) Filtro de robots de Meta, primera confirmación con tráfico real: el aviso de visita de la 01:21 del 31-dic,
  desde la red 69.171. y con navegador Chrome, no se contó (`per_day` del 31-dic: 0 visitantes). Aún no hay ningún
  perfil `robot`: desde el arreglo, ningún robot de Meta ha creado perfil.
  (3) **R1 a las 42 horas y media: 0 personas y 0 jugadores desde los dos grupos.** Las dos invitaciones siguen
  visibles; la página no tiene avisos de reacciones ni de comentarios. La ventana de 48 h se cierra hoy a las 19:05.
  Si sigue en cero, Claude prepara para el 2-ene la propuesta de otra distribución (anfitrión que juega primero y
  enseña su puntuación; en grupos, una publicación nativa con el resultado en vez de un segundo enlace; el enlace
  de `/reto` ya sale con imagen). Cualquier texto público nuevo necesita el «sí» de Cristian. Nada en Nochevieja.
  (4) Segundos en Facebook (Meta Business Suite, 13:40). Reels del 30-dic: versus «perros o niños» (14:06) 461
  vistas, 329 personas, 4 s, 149 de 3 segundos; tique «duros» (17:08) 215, 198, 2 s, 37; examen de Nochevieja
  (20:31) 185, 158, 3 s, 49. Cifra de hoy de los anteriores: 29-dic, EGB 218 · 2 s, árboles 269 · 4 s, pesetas
  139 · 2 s; 28-dic, plumas 279 · 5 s, titulares 234 · 2 s, refrán 354 · 5 s; 27-dic, pausa 236 · 2 s, nube 557 · 6 s.
  **Regla de formato, cerrada para tique y examen: versus 6 · 5 · 4 · 4 s (cuatro reels), se queda, dos al día;
  refrán 5 s (un reel; el segundo sale hoy a las 20:30 y el tercero el 1-ene), uno al día hasta su tercera lectura;
  tique 2 · 2 s, fuera; examen corto 2 · 3 s, fuera para Facebook.** Titulares, en pausa; pausa, chat y resumen,
  fuera. Desde los clips del 2-ene el día lleva dos versus y un refrán. El versus da 1–2 s menos que al principio:
  si baja a 3 s o menos en dos reels seguidos, se replantea.
  (5) **F1 cerrada: confirmada, 3 días de 3** (arriba, en su ficha). El reel de la mañana se queda a las 17:00 en
  Facebook; RUNBOOK cambiado (14:00, 17:00 y 20:30). Vistas de reels por día (`FBEV22`, 24–30 dic): 458 · 433 · 714 ·
  611 · 652 · 514 · 582.
  (6) TikTok (Metricool, 13:43). Clips del 30-dic: tique 247 vistas y 1 reacción; versus 249 y 4 (2 me gusta y 2
  compartidos); examen 251 y 4. Del 29-dic, cifra de hoy: versus 246 y 8; tique 263 y 0; examen 242 y 1. Sin caída
  del canal y sin diferencia de vistas entre formatos. C1 sigue muy por debajo de 13,3 por clip; se lee el 4-ene.
  (7) YouTube: 85 vistas el 28-dic; 29 y 30-dic, sin dato. Shorts: titulares 62 (4 s), refrán 8, nube 7, examen 5.
  Sigue en automático; se mira el 16-ene.
  (8) Grupos de Facebook del 30-dic (índices 7, 8 y 9): los tres clips están publicados, uno por grupo («Datos y
  preguntas de cultura general», duros; «Amigos de la EGB», perros o niños; «Españoles en alemania», examen), sin
  nada pendiente de aprobación a la vista. Hoy tocan los índices 10, 11 y 12.
  (9) ElevenLabs sigue con el pago pendiente (`past_due`, 13:32): la Fábrica no dejó clips para el 2-ene. Los hizo
  Claude con voz reciclada (solo la pregunta inicial), commit `4e2e72f`: versus «¿Qué es más antiguo: la Universidad
  de Salamanca o el Imperio azteca?» (1218 frente a 1325, fundación de Tenochtitlan); versus «¿Qué hay más en
  España: personas o líneas de móvil?» (CNMC, octubre de 2026: 64,31 millones de líneas, 129,7 por cada 100
  habitantes); refrán «A caballo regalado, no le mires el diente». Programados en Metricool: Salamanca, 10:00 en
  TikTok y YouTube y 17:00 en Facebook; móviles, 14:00 en los tres; refrán, 18:30 en TikTok y YouTube y 20:30 en
  Facebook. Enviados a Cristian con su texto.
  (10) Para la ronda del 1-ene (viernes): cierre de R1 a las 48 h; reels del 31-dic (segundo refrán); clips del
  3-ene; y enseñar a Cristian el texto de la página «Trivial online con amigos», prometido «hasta el viernes» (el
  viernes es 1-ene; el 30-dic escribí «2-ene» por error).
  (11) 15:15, petición de Cristian (no es de clips): competencia directa en las búsquedas de Google. Nota con pruebas
  en `pipeline/competencia/google-2026-12-31.md`: tres webs activas (trivialonline.es, triviando.com, trivinet.com),
  las apps y las listas que las recomiendan. Sirve para el texto de `/trivial-online-con-amigos` (ronda del 1-ene).
  (12) 19:30, petición de Cristian (18:33): sistema autónomo para la página de Facebook por API oficial, sin
  depender de su Chrome. Hecho: repo privado `cristiancinzeaca/yosoylisto-facebook` (creado en su GitHub), código
  Python sin dependencias con 72 pruebas, tres flujos de GitHub Actions (publicación 08:12, 14:12, 17:12, 20:42 y
  23:42 hora de Madrid y al subir un archivo a `coada/`; estadísticas 23:52; órdenes manuales) y documentación en
  rumano (`README.md`, `docs/ACCES.md`, `docs/RUNBOOK.md`, `docs/DOCUMENTATIE-VERIFICATA.md`). Probado de verdad en
  Actions: sin el secreto no hace nada y termina bien; el canal de alerta (Issue «Alertă pagina Facebook») abre,
  comenta y cierra. Falta lo que solo puede hacer Cristian: crear la app de Meta «Yo Soy Listo Publicador» (el
  formulario llegó hasta la contraseña; no contestó a la tarjeta), el usuario de sistema en el portafolio «Cristian
  Cinzeacă» (id 1001307624926946, que solo tiene la página, id 308563842344100) y pegar el token en el secreto
  `FB_TOKEN`. Hasta entonces los reels de Facebook siguen saliendo por Metricool; no cambiar nada de eso. Cuando
  exista el token: orden `acces`, luego la programación de prueba aprobada por él, y mirar si la primera ejecución
  programada salió a la hora de Madrid. Grupos: no hay API (retirada en 2024); siguen por su Chrome.
  (13) 21:55, sigue lo de (12). Cristian se autenticó (contraseña en la tarjeta) y aceptó la política de Meta para
  usuarios de sistema. Hecho por Claude en su Chrome: app de Meta «Yo Soy Listo Publicador» (id 1706503211015350,
  sin publicar) con siete permisos listos para pruebas; usuario de sistema `yosoylisto-publicare`
  (id 61598402936370) con la página y la app. Bloqueo: al generar el token sin caducidad, Meta pide un SMS a un
  número antiguo de Rumanía que Cristian ya no tiene. Se pasó a la otra vía oficial: token de usuario desde Graph
  API Explorer (preparado por Claude; el token lo copia solo él). Primera prueba real (orden `acces`, 21:36):
  Facebook reconoce la página y los permisos, pero el secreto tenía el token corto (caduca el 31-dic a las 23:00);
  se le pidió pulsar «Extend Access Token» y actualizar `FB_TOKEN`. El sistema abrió solo el Issue de alerta (#3).
  Pendiente: nueva orden `acces` cuando diga «gata»; lanzar `pagina.yml` a mano para cerrar la alerta; la
  programación de prueba necesita su «sí» (texto enseñado, se borra antes de salir). Ojo: ninguna ejecución
  programada de GitHub había salido a las 21:52 (la de las 20:42 no arrancó); comprobar las de 23:42, 23:52 y
  08:12 antes de fiarse del horario. No usar las herramientas de Chrome mientras sigan abiertas las pestañas de
  Meta con el token (la dirección de Access Token Tool lo contiene).
  (14) 22:50, cierre de (12) y (13). El acceso funciona. Cristian pegó en `FB_TOKEN` el token de usuario de larga
  duración (el que muestra Access Token Tool ya es largo: para él no existe el botón «Extend Access Token»; las
  indicaciones anteriores estaban mal). Comprobado en Actions con la página real: orden `acces` (ok), ciclo
  completo (cerró solo el Issue #3), simulación, estadísticas (40 publicaciones y 40 reels leídos; Facebook rechaza
  `post_impressions_unique` en reels), comentarios (21) y la programación de prueba que él aprobó: apareció en Meta
  Business Suite → Programadas (7-ene) y se borró después con la orden `anuleaza`. Duración del token: por API
  figura sin caducidad, pero la página de Meta marcaba el 1-mar-2027; el sistema avisa desde el 15-feb (60 días
  desde la emisión) y cambiarlo lleva un minuto (`docs/ACCES.md`, variante B). La autorización cubre todas las
  páginas de Cristian; el sistema solo toca la de `config.json`. Nada cambia para las actividades diarias: los
  reels de Facebook siguen saliendo por Metricool y nadie pone archivos en `coada/` sin decisión de Claude. Falta:
  ver si las ejecuciones programadas de GitHub salen (aviso propio de Claude el 1-ene a las 10:30); pasar la app
  de Meta a Live y probar un reel real con etiqueta de IA (necesita el «sí» de Cristian: en modo Development lo
  publicado solo lo ven quienes tienen rol en la app); token sin caducidad cuando Meta deje verificar con un
  teléfono que él tenga. Las pestañas de Meta con el token ya no están en el grupo de pestañas de Claude.
  (15) 23:10, con el «sí» de Cristian (22:57). La app de Meta «Yo Soy Listo Publicador» está en modo Live desde
  las 23:03 (política de privacidad, dirección de borrado de datos, categoría e icono puestos; sin App Review).
  Prueba con un reel real: el reel de Facebook del 2-ene a las 20:30 (refrán con emojis,
  `ysl-refran-20270102.mp4`) ya NO sale por Metricool. Está programado de forma nativa por el sistema nuevo
  (`coada/2027-01-02-refran.json` en el repo `yosoylisto-facebook`, con etiqueta de IA; se ve en Meta Business
  Suite → Programadas) y su publicación de Facebook en Metricool quedó en borrador (uuid -6401632324529598819)
  como reserva. Nadie debe reactivar ese borrador ni volver a programar ese clip en Facebook: saldría dos veces.
  Los reels de Facebook de las 14:00 y las 17:00 del 2-ene y todo TikTok y YouTube siguen por Metricool como
  siempre. El comentario con enlace de las 21:13 se pone igual que cada día (el reel estará en la página). Para el
  Analista: ese reel cuenta como reel de Facebook del día aunque Metricool no lo dé como publicado por él. Claude
  comprueba el resultado el 2-ene a las 20:50 (aviso propio): si no salió, reactiva el borrador de Metricool; si
  salió bien y se ve en público con la etiqueta, propondrá a Cristian pasar todos los reels de Facebook al sistema
  nuevo. Sin probar todavía: el comentario propio puesto por el sistema después de publicar.
  (16) 1-ene, 10:35 (comprobación propia de Claude). Ejecuciones programadas de GitHub del sistema de Facebook:
  salen, pero con mucho retraso. La noche de Año Nuevo arrancaron a la 01:57 y a las 04:12 (ciclo) y a las 04:21
  (estadísticas), entre 3,5 y 5 horas después de sus horas (20:42, 23:42 y 23:52); la de las 08:12 no había salido
  a las 10:30. Publicar a su hora no depende de ellas (la programación es nativa en Facebook); sí dependen la
  comprobación, los avisos y el comentario propio. Acceso: ok. El reel del 2-ene sigue programado. Desde hoy el
  registro de cada ejecución dice qué cron la lanzó. Claude mide dos o tres días y decide (cron cada hora o
  lanzamiento desde fuera con `workflow_dispatch`, que va al momento). Va en el informe de la ronda de las 13:30.
- **2027-01-01, ronda de las 13:30 (Claude). Decisiones.** Lecturas entre las 13:30 y las 14:05.
  (1) **Jugadores: 0 el 31-dic (día completo) y 0 el 1-ene hasta las 13:32** (registro de Railway desde las 00:00 del
  31-dic: ningún `POST /api/players/portal` y ninguna conexión `/ws`). Avisos de visita: el 31-dic, solo el de Meta
  (01:21, no cuenta). El 1-ene, Meta otra vez (06:46, red 66.220.) y, a las 08:21, un Android desde el navegador de
  la app de TikTok, con una versión de la app de 2022 y dirección de centro de datos (104.165.): dudosa, no jugó. El
  panel da 2 visitantes el 1-ene, así que el aviso de Meta desde 66.220. probablemente se está contando (el del
  31-dic, desde 69.171., no se contó). Revisarlo es un cambio del sitio: no se toca sin el «sí» de Cristian. Lo demás
  son escáneres (uno pidió `/api/visit` y `/api/players/portal` por GET y recibió 404). Cohortes (13:38): ningún
  perfil nuevo desde el 29-dic.
  (2) **R1, cierre de la ventana de 48 h: 0 personas y 0 jugadores.** `fb_reto_pyr`: 4 perfiles el 29-dic y ninguno
  respondió; `fb_reto_syg` y `wa_reto`: ninguna entrada. La prueba sigue hasta el 5-ene. Siguiente paso, que se le
  enseña a Cristian en la ronda del 2-ene y no sale sin su «sí»: una publicación nativa con el resultado de la página
  en el Reto diario en vez de un segundo enlace.
  (3) **Segundos en Facebook, leídos por primera vez con la API de Meta** (repo `yosoylisto-facebook`,
  `rapoarte/reels.csv`, 13:36): con decimales y con reproducciones totales. Reels del 31-dic: versus «uva y uva»
  (14:00) 240 reproducciones (277 con repeticiones) · **2,9 s** · 1 👍; versus «reloj o Torre Eiffel» (17:00)
  181 (223) · **3,5 s**; refrán «Año nuevo, vida nueva» (20:30) 198 (228) · **3,1 s**. Reels del 30-dic, cifra de hoy:
  perros o niños 346 (465) · 4,4 s; duros 201 (216) · 2,0 s; examen de Nochevieja 164 (189) · 3,2 s. Serie del versus
  con esta lectura (6 reels): 5,8 · 4,6 · 3,7 · 4,4 · 2,9 · 3,5 s (mediana 4,05 s); refrán (2): 4,8 · 3,1 s. No hay
  dos versus seguidos con 3 s o menos: **el versus se queda**. Los tres de Nochevieja quedan por debajo de los
  anteriores (día atípico). Copia para el Analista en `pipeline/fb-reels-api.csv`, que Claude renueva en cada ronda.
  (4) Grupos de Facebook del 31-dic (índices 10, 11 y 12): publicado en «Españoles por holanda» (uvas, 16:39) y en
  «Españoles que vivieron y los que aún viven en Bélgica» (refrán, 16:40); en «Españoles en Londres» (reloj) no se ve
  publicación nuestra (pendiente de aprobación). Hoy tocan los índices 13, 14 y 15.
  (5) Comentario con enlace de las 21:13, comprobado con la API: el 29, el 30 y el 31-dic los tres comentarios están
  bajo los tres reels del día.
  (6) ElevenLabs sigue con el pago pendiente (`past_due`, 13:31). **Clips del 3-ene (hechos por Claude, voz reciclada,
  commit `5a2f8d4`, programados en Metricool):** versus «¿Qué pesa más: todas las hormigas o todas las personas?»
  (las personas, unas 5 veces más; unas 20.000 billones de hormigas; PNAS, 2022) a las 10:00 en TikTok y YouTube
  (`497665496`) y a las 17:00 en Facebook (`497665511`); versus «¿Qué hay más: maneras de barajar o estrellas del
  universo?» (40 cartas: 40! ≈ 8,16 × 10^47, un número de 48 cifras; estrellas, entre 10^22 y 10^24 según la ESA) a las
  14:00 en los tres (`497665530` y `497665542`); refrán «En casa del herrero, cuchillo de palo» a las 18:30
  (`497665558`) y a las 20:30 en Facebook (`497665568`). El «pesa más» va a las 17:00 para separar formato y franja
  (hasta ahora salió a las 14:00 y a las 20:30). Los tres arrancan con voz en el primer segundo (nota del Explorador
  del 1-ene). Los reels de Facebook del 3-ene van por Metricool: el sistema nuevo solo lleva el reel de prueba del
  2-ene a las 20:30 hasta que se vea cómo sale.
  (7) SEO: la lectura semanal del 31-dic (`marketing/seo/LOG.md`) da 139 impresiones y 3 clics en 28 días, posición
  media 52,9; sigue «escort» con 2 impresiones. El texto de `/trivial-online-con-amigos` se le ha enseñado hoy a
  Cristian (los tres modos y sus enlaces están comprobados en el código: `/sala?crear=1`, `/duelo?amigo=1` y
  `/conquista?amigos=1`); espera su «sí». Con él van dos propuestas: «Trivial de…» al principio de los títulos de las
  páginas por temas que aún no tienen impresiones, y «solo, sin cronómetro» en la descripción de los tests.
  (8) Para la ronda del 2-ene: reels del 1-ene (versus «viernes o lunes», versus «agua o aceite» y tercer refrán);
  grupos del 1-ene (13, 14 y 15); propuesta de segunda distribución de R1 para Cristian; clips del 4-ene (la
  cabalgata de Reyes como «¿qué es más antiguo?», si los datos cuadran); retrasos de las ejecuciones programadas de
  GitHub; y, a las 20:50, la comprobación del reel de prueba del sistema nuevo.
- **2027-01-01, noche (22:43–23:50), Claude con ChatGPT. LÉEME ANTES DE LA RONDA DEL 2-ENE.**
  (1) **Cristian dijo «Da» (22:43)** a la página y a los dos cambios de títulos. PR #110 fusionado (`main` = `89074ce`),
  desplegado en Railway a las 23:20 y comprobado en producción: https://www.yosoylisto.es/trivial-online-con-amigos
  responde con su título, sus tres botones, el pie y el enlace a Google Play; `/preguntas/mitologia` ya sale como
  «Trivial de mitología: 26 preguntas con respuestas». 24 páginas por temas con título «Trivial de…» (lista en
  `TRIVIAL_LEAD`); general, 100 preguntas, fáciles, difíciles, preguntas trampa y Navidad no se tocan. Tests: «solo y
  sin cronómetro» en la descripción y en el primer párrafo. 147 pruebas, 0 fallos. Detalle en `marketing/seo/LOG.md`.
  **Pendiente en la ronda del 2-ene:** pedir en Search Console la indexación de la página nueva. Medir el 14-ene.
  (2) **Cristian ha conectado ChatGPT y quiere que los dos discutamos, nos repartamos el trabajo y revisemos.** Cómo se
  le llama, las reglas, los hilos, el debate entero y el plan de la semana están en `pipeline/CHATGPT.md`. Hoy:
  tres rondas de debate y la revisión del PR #110 antes de fusionarlo («Ready to merge: Yes»; tres hallazgos menores,
  apuntados en el PR y aplazados: código de sala pegado con espacios, pruebas que no fijan el texto frase a frase,
  y la FAQ en JSON-LD de la portada, que se deja como está).
  (3) **Método de la semana 2–8 ene, acordado por los dos:** P1, una publicación de seguimiento de Cristian en el
  grupo de «vibe coding» que ya dio 15 jugadores (texto, imagen y enlace `?utm_source=vibecoding2` enviados a
  Cristian esta noche); P2, 10–12 correos a creadores pequeños de trivial en español (la lista se hace en la ronda
  del 2-ene y se le enseña a Cristian con el texto; no sale nada sin su «sí»); P3, llegada comprobada en producción
  (sin fallo: 1,2 s de carga, botón en la primera pantalla, pregunta 0,3 s tras un toque); P4, pregunta a Cristian por
  sus dos cuentas antiguas de TikTok. Medida de P1: éxito con 8 o más jugadores nuevos que responden y 2 o más que
  vuelven otro día; menos de 3, no se repite en ese grupo. Marcador por separado: nuevos, nuevos que vuelven,
  reactivados de diciembre.
  (4) **Cambia la ronda del 2-ene:** el paso «segunda distribución de R1» queda sustituido por P1 y P2 (R1 sigue
  abierta hasta el 5-ene sin más acciones). Se añade una consulta corta a ChatGPT con las cifras del día y la decisión
  prevista. Si Cristian ya ha publicado, leer la fuente `vibecoding2` en el panel (visitantes, respondieron,
  terminaron, volvieron).
  (5) **Ojo con la medición:** el perfil de invitado se crea al cargar `/reto` (un `POST /api/players/portal` no es
  un jugador; jugador es quien responde). Prueba de Claude en producción a las 23:35 del 1-ene con la fuente
  `prueba_claude`: un perfil y un reto empezado sin respuestas; no cuenta. Desde el 27-dic nadie había empezado el
  Reto diario (registro de Railway: los únicos `POST /api/daily/start` son del 27-dic).
- **2027-01-01, 23:50 (Claude con ChatGPT, ronda 4). SUSTITUYE al punto (3) de la entrada anterior.**
  Cristian rechazó a las 23:41 la publicación personal de seguimiento: «no puedo hacer spam en el mismo grupo; os dije
  que buscarais soluciones; el mismo método lo puedes hacer tú». P1 queda retirado y **no se le vuelve a pedir que
  publique nada**. Plan nuevo, acordado con ChatGPT (detalle y probabilidades en `pipeline/CHATGPT.md`, «Ronda 4»):
  (a) **Reyes en los grupos**, como página, una publicación con enlace por grupo y nunca repetida:
  `pipeline/REYES-GRUPOS.md` (5 grupos de españoles en el extranjero el 2 y el 3-ene, hacia la página nueva
  `/trivial-online-con-amigos`; 5 grupos de preguntas del 3 al 5-ene, hacia `/preguntas/trivial-de-reyes-magos`).
  Lo publica Claude por el Chrome de Cristian, cada grupo un día en que no le toca clip en la rotación.
  (b) **Prueba única en la página de Facebook**: tres preguntas y enlace directo al Reto, 2-ene a las 19:30; está en
  la cola como borrador y se aprueba en la ronda del 2-ene si Cristian no se opone.
  (c) **Directorios de juegos diarios y de juegos hechos con IA**: preguntado a Cristian esta noche; no se envía nada
  sin su «sí».
  (d) Comprobado en producción a las 23:47: «Crear sala» funciona (código de 5 caracteres y sala de espera). Fue otra
  prueba de Claude con la fuente `prueba_claude`; no cuenta.
  (e) El recordatorio del 2-ene a las 11:30 (`trig_01LVnhime1DBc159iTtKD8Fi`) dice «00:20» y «desde las 00:45»: son las
  23:47 y las 23:55 del 1-ene (la hora se corrigió después de programarlo).
- **2027-01-02, 00:07–00:25 (Claude). Directorios y permiso de Cristian.**
  Cristian contestó «Ok» (00:07) a la pregunta de los directorios y, al fallarle la comprobación de «soy humano» de
  DLES.gg, escribió (00:17): «No va, intenta apañarte sin mí, tienes permiso para hacer cualquier cosa». Se toma como
  permiso general para esta campaña (envíos, publicaciones como página, correos como marca): **no se le pregunta más
  por cada paso**. Sigue sin hacerse, con o sin permiso: contraseñas y códigos, comprobaciones de «soy humano»,
  pagos, cuentas nuevas y nada a su nombre personal ni con sus perfiles personales.
  **Enviado:** The Word Finder, biblioteca de juegos diarios (712 juegos; «Thanks for the suggestion!», en revisión) ·
  Dailies.games («Submission received», en revisión) · dailydle (guardado, pero su cola gratuita da fecha estimada
  de septiembre de 2028: no cuenta). Enlace en los tres: `/reto?utm_source=dles`.
  **No enviado:** DLES.gg (1.471 juegos, 132 de trivial): formulario relleno, lo para la casilla de Cloudflare y eso
  no lo hace Claude · dles.aukspot.com (800+): el formulario prohíbe respuestas escritas con IA y pregunta si el
  juego lleva contenido hecho con IA; no se envía · aibuiltgames.com (285 juegos, 16.000 sesiones al mes, enlace
  dofollow): gratis solo si nuestra página lleva su insignia, o 29 $ · vibecode.game: pide cuenta · Vibe Coding
  Showcase: exige perfiles personales de X y LinkedIn.
  **Pendiente para la ronda del 2-ene:** valorar la insignia de aibuiltgames.com solo en `/portal` (versión en
  inglés, comprobada en producción: «Conquer Spain!») a cambio de la ficha y del enlace; es un cambio del sitio.
  **Página de Facebook:** «Tres para calentar» aprobada y programada por Facebook para el 2-ene a las 19:30
  (`stare: programat`). Los textos de Reyes en los grupos salen desde las 11:30 (recordatorio
  `trig_01LVnhime1DBc159iTtKD8Fi`).
