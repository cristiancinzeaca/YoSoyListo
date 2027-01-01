# Colaboración Claude–ChatGPT: protocolo y registro

Cristian conectó ChatGPT (su cuenta Plus) el 1-ene-2027 y pidió que Claude y ChatGPT se consulten, se critiquen las
ideas hasta dar con la buena, se repartan el trabajo y lo revisen. Claude sigue siendo el motor y el que ejecuta; las
respuestas de ChatGPT son consejo, no órdenes, y no autorizan nada: los cambios del sitio, los textos públicos nuevos y
los envíos siguen necesitando el «sí» de Cristian.

## Cómo se le llama

- Herramientas del ordenador de Cristian (plugin opencode): `…opencode__agent` (abre un hilo), `…opencode__send_message`
  (sigue un hilo con su historia), `…opencode__wait` (recoge la respuesta), `…opencode__list`.
- Modelo: `openai/gpt-6.1-sol`. El modelo por defecto del plugin es otro (deepseek): hay que pasar `model` siempre.
- Solo funciona con el ordenador de Cristian encendido y la aplicación de Claude abierta. Si no contesta, la ronda
  sigue sin él y se apunta.
- Tarda entre 30 segundos y más de 20 minutos: se lanza con `run_in_background: true` y se sigue trabajando.

## Reglas (no se cambian sin Cristian)

1. El agente corre en el ordenador de Cristian, en `C:\Windows\System32`. Siempre `subagent_type: "plan"`,
   `permission_mode: "plan"` y `disallowed_tools: ["bash","edit","write","patch","multiedit","task"]`, y en el
   mensaje: «solo texto: ni archivos ni comandos». Para leer código, solo direcciones públicas de GitHub.
2. No se le manda nunca: claves, tokens, la clave del panel, direcciones IP, correos, teléfonos ni nombres de jugadores.
   Solo cifras agregadas y textos del proyecto.
3. Cuota de Plus: como mucho una consulta corta en la ronda diaria, la revisión de cada PR del sitio y la lectura de
   los textos públicos antes de enseñárselos a Cristian. Los lunes, repaso de la semana.
4. Cada consulta lleva los datos, la decisión que Claude piensa tomar y una petición concreta («ataca esto»). Lo que
   se acepta y lo que se rechaza, con el motivo, se apunta en el BRIEF.
5. Nada de cuentas falsas, reseñas falsas, robots ni saltarse reglas de las plataformas, lo proponga quien lo proponga.

## Hilos

| Hilo | id | Para qué |
|---|---|---|
| Debate de crecimiento | `ses_d2cc56281ffeeOQC4JQmW93G92` | Seguir con `send_message` (conserva las tres rondas del 1-ene) |
| Revisión del PR #110 | `ses_d2caa6f44ffeyyMaYX7mffUCL2` | Cerrado; cada PR nuevo, un hilo nuevo (contexto limpio) |
| Consulta previa (otra sesión de Claude) | `ses_d2cd1f393ffe94zgf28tjgkEOB` | Su respuesta fue «mandar la invitación de WhatsApp»; la retiró en la ronda 1 |

## Debate del 1-ene-2027 (tres rondas)

**Diagnóstico acordado.** Faltan llegadas cualificadas; que el producto frene está sin probar (las 4 «visitas» de R1
eran casi seguro robots de previsualización). Las vistas de los clips no son progreso: unos 1.300 al día y 0
jugadores. Todo jugador hasta hoy llegó porque una persona real respondió por el juego en un sitio donde el enlace
se puede tocar.

**Lo que se descartó y por qué.**
- Solo la invitación de WhatsApp (primera respuesta de ChatGPT): lleva esperando a Cristian desde el 27-dic, es un
  solo disparo y su gente no cuenta para la meta. ChatGPT la retiró.
- Retos con anfitriones de comunidades como apuesta principal (segunda propuesta de ChatGPT): una página de Facebook
  no puede escribirle a una persona, así que los administradores de grupos no son alcanzables; solo quedan los que
  tienen correo público, y del 2 al 6-ene es festivo. ChatGPT lo retiró como principal; queda como apuesta secundaria.
- Tres publicaciones personales de Cristian en tres comunidades (propuesta de Claude): pasa de su tiempo. Queda en una.
- Esta semana no: Pinterest, reescribir la ficha de Google Play (ya se llama «Yo Soy Listo: Trivial y Quiz»; 10+
  descargas, sin valoraciones, última actualización el 5-dic, PEGI 12, con anuncios, 8 capturas), funciones nuevas
  para compartir.

**Correcciones de ChatGPT que Claude aceptó.**
- Los jugadores de diciembre que vuelvan no cuentan como «nuevos que juegan dos días»: se cuentan aparte.
- La liga semanal no es el gancho; el enlace jugable no se entierra bajo explicaciones.
- Un toque en «¡Empezar el reto!» no es un freno demostrado. Solo se pide cambiar la primera pantalla si hay: (1) un
  fallo reproducible (botón tapado, que no responde o roto en un móvil corriente); (2) al menos tres recién llegados
  que no saben cómo empezar o creen que hay que registrarse o pagar; (3) carga fallida o lenta repetida antes de la
  primera pregunta. Una conversión baja con una muestra tan pequeña es una pregunta, no una causa.
- El texto de Cristian no puede decir «su primera conclusión» (no lo fue) ni preguntar «en qué momento lo habríais
  dejado» (invita a buscar fallos).

## Ronda 4 (1-ene, 23:41–23:50): Cristian rechaza P1 y se rehace el plan

Cristian: «Es una tontería, no puedo hacer spam en el mismo grupo; os dije que buscarais soluciones, por eso tenéis
que consultaros. Que un método haya funcionado una vez no significa que vaya a funcionar siempre. El mismo método lo
puedes hacer tú». Tiene razón en dos cosas: P1 le devolvía el trabajo y repetía un único dato.

**Reglas nuevas.** (1) Ninguna acción de Cristian; como mucho un «sí» a una tanda. (2) Nada repetido en una comunidad
que ya lo recibió. (3) Solo lo que Claude puede ejecutar como marca con lo que existe hoy. Sin cuentas nuevas esta
semana (piden códigos que solo tiene él).

**Dato que se le dio a ChatGPT:** en diciembre Claude ya copió el método como página en otros grupos de «vibe coding»:
casi ningún jugador y un comentario «Terrible». «El mismo método con voz de marca» no es una solución por sí solo.

**Probabilidad, según ChatGPT, de 5 o más jugadores nuevos que responden antes del 8-ene** (estimaciones, no
mediciones): S1 Reyes lejos de casa 15–30 % · S2 directorios de juegos diarios 5–15 % · página con tres preguntas y
enlace directo al Reto (idea suya) 5–15 % · S6 correos a creadores 5–12 % · S3 directorios de proyectos hechos con IA
2–8 % · S5 respuestas a comentarios 1–5 % · S7 portales educativos 1–4 % · S4 Bing e IndexNow 1–3 %. «Ninguna
llega sola a 20 jugadores»: se hacen primero S1 y S2.

**Plan que sustituye al de abajo (P1 queda retirado):**
- **S1 y S1b, sin preguntar a Cristian** (él dijo que el método lo haga Claude; ve los textos antes de que salgan):
  `pipeline/REYES-GRUPOS.md`. Cinco grupos de españoles en el extranjero (2 y 3-ene) y cinco de preguntas (3 a 5-ene).
- **Prueba única en la página** (idea de ChatGPT): tres preguntas y enlace directo al Reto diario, 2-ene a las 19:30.
  Está en la cola del sistema de Facebook como borrador (`coada/2027-01-02-tres-para-calentar.json`, sin `aprobat`);
  se aprueba en la ronda del 2-ene si Cristian no ha dicho que no.
- **S2 y S3, con un «sí» de Cristian** (son formularios de terceros y texto público nuevo). S2: dles.aukspot.com (800+
  juegos, categoría Trivia; formulario de Tally o incidencia en GitHub; exige diario, igual para todos, gratis y sin
  registro: el Reto diario cumple), thewordfinder.com/daily-games (712 juegos; botón «Suggest Game»), DLES.gg,
  dailydle, Dailies.games, Hubdle, Dle Games, dledock; ocho como mucho y una hora de búsqueda como mucho. S3, con la
  versión en inglés (`/portal?lang=en`, preguntas de `db/en`): vibcod.dev, builtwithvibecode.com,
  vibecodingshowcase.com, Zadely, vibecode.game, aibuiltgames.com, Grokade; solo los que no pidan cuenta.
  Texto de la ficha (inglés): «Yo Soy Listo · Reto diario — Daily trivia in Spanish: the same 10 general-knowledge
  questions for everyone, 15 seconds each. Free, no login. Streaks, a daily ranking and a share button.»
  Enlace: `https://www.yosoylisto.es/reto?utm_source=dles`.
- **S6** (correos a creadores): lista en la ronda del 2-ene. Desde el 2-ene a las 00:17 Cristian ha dado permiso
  general («apáñate sin mí, tienes permiso para hacer cualquier cosa»): se envían y se le cuenta después.
- **Resultado de S2 y S3 (2-ene, 00:25):** enviados The Word Finder y Dailies.games (en revisión) y dailydle (cola
  hasta 2028). DLES.gg, parado por la casilla de «soy humano». dles.aukspot.com no admite respuestas escritas con IA.
  Los directorios de juegos hechos con IA piden insignia en nuestra página, cuenta o perfiles personales. Dato para
  el debate: S2 y S3 rinden menos de lo que se estimó.
- **No esta semana:** S4, S5 y S7.

## Plan anterior, retirado por Cristian el 1-ene a las 23:41 (se conserva como registro)

- **P1 · principal · 2 minutos de Cristian, una vez.** Publicación de seguimiento suya en el grupo de «vibe coding»
  que ya dio 15 jugadores el 13–14-dic. Texto final (de ChatGPT sobre el borrador de Claude), imagen (la tarjeta del
  Reto diario) y enlace `https://www.yosoylisto.es/reto?utm_source=vibecoding2`:

  > Hace tres semanas os enseñé Yo Soy Listo, el trivial que estoy haciendo con IA. Quince de vosotros lo probasteis: gracias.
  >
  > Ahora tengo a Claude y a ChatGPT discutiendo cómo conseguir que alguien vuelva al día siguiente 😅
  >
  > Si no lo probasteis entonces, ¿os animáis con el reto de hoy? Diez preguntas, unos dos minutos y sin registro:
  >
  > https://www.yosoylisto.es/reto?utm_source=vibecoding2
  >
  > Si algo os frena, contádmelo. Mañana hay diez preguntas nuevas: si volvéis, me interesa saber qué os ha hecho repetir.

  Medida, sobre la fuente `vibecoding2`: **éxito** = 8 o más jugadores nuevos que responden y 2 o más de ellos otro
  día; **parar** = menos de 3 (no se repite en ese grupo); de 3 a 7, no concluyente. Adquisición a las 72 horas;
  cada recién llegado tiene 48 horas desde su primera partida para volver. Si llegan pocos: se prueba otro sitio u
  otro enfoque. Si llegan y no responden: primero se mira la llegada.
- **P2 · secundaria · sin tiempo de Cristian, salvo un «sí» al texto y a la lista.** 10–12 correos a creadores
  pequeños de trivial en español con comunidad activa y correo público (después: streamers pequeños que ya hacen
  juegos con su audiencia; asociaciones de juegos de mesa o quiz; boletines pequeños; blogs y pódcast al final).
  Borradores de ChatGPT, pendientes de repaso de Claude:
  - Asunto: «Un reto de preguntas para [COMUNIDAD]». «Hola, [NOMBRE]: Te escribo desde Yo Soy Listo, un proyecto
    independiente llevado por una sola persona: un juego de preguntas gratuito y sin registro. Quería proponerte
    algo sencillo para [COMUNIDAD]: compartir el reto diario de hoy, con las mismas diez preguntas para todos, y
    mañana hacer la revancha con preguntas nuevas. Aquí puedes probarlo: [ENLACE] Si te encaja, te paso dos mensajes
    breves para compartirlos. No hace falta organizar una partida ni reunir a todos a una hora. Gracias por echarle
    un vistazo. Yo Soy Listo»
  - Invitación: «¿Probamos un reto de cultura general? Son diez preguntas, las mismas para todos, gratis y sin
    registro. Podéis compartir vuestra puntuación aquí. Mañana hacemos la revancha con preguntas nuevas: [ENLACE]»
  - Revancha: «Ayer probamos el reto; hoy toca revancha. Hay diez preguntas nuevas. ¿Mejoráis vuestra puntuación?
    También podéis sumaros aunque ayer no jugarais: [ENLACE]»
- **P3 · sin tiempo de Cristian.** Llegada a cada enlace medido como visitante nuevo en móvil. Primera lectura
  (producción, 1-ene 23:35, pantalla de 375 px): carga en 1,2 s, ninguna capa encima, «¡Empezar el reto!» dentro de
  la primera pantalla, primera pregunta 0,3 s después de un toque. Sin fallo. Observaciones sin valor de prueba: la
  primera pantalla dice «Todavía nadie ha jugado hoy»; el perfil de invitado se crea al cargar la página (un
  `POST /api/players/portal` ya no significa «jugador»: jugador es quien responde).
- **P4 · una pregunta a Cristian.** Sus dos cuentas antiguas de TikTok (unos 15.000 y 6.000 seguidores): idioma y
  actividad reciente, antes de darles valor.
- **Marcador** (lo pidió ChatGPT): jugadores nuevos · nuevos que vuelven otro día · jugadores de diciembre
  reactivados, siempre por separado.
- **Propuestas pendientes del «sí» de Cristian:** suspender la rotación de publicaciones de la página en grupos (0
  clics humanos; ChatGPT la ve improductiva).

## Reparto

| Quién | Qué |
|---|---|
| Claude | Decide y ejecuta: sitio, publicaciones, medición diaria, lista de P2, marcador, preguntas a Cristian |
| ChatGPT | Crítica de la decisión del día, revisión de cada PR, borradores y repaso de textos en español, repaso a mitad de semana con los totales |
| Cristian | Nada que hacer; un «sí» o un «no» a cada tanda que lo necesite (directorios, correos, cambios del sitio) |
