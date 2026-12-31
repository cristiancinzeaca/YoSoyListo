# Fábrica diaria de clips · Yo Soy Listo

Cristian lo pidió el 11-dic-2026 (y el 12-dic pidió seguir más allá del 6 de enero): cada día, en TikTok y YouTube Shorts (vía Metricool), 3 clips:
**10:00** clip de pregunta (trivia) · **14:00** clip de gameplay con comentario (fallos graciosos) · **18:30** clip de pregunta.
Además, **tres reels al día en la página de Facebook** con esos mismos clips, a las 14:00, 17:00 y 20:30 (sección 3, paso 3; uno al día hasta los clips del 27-dic-2026; el de la mañana pasó de las 10:30 a las 17:00 con la prueba F1, cerrada el 31-dic-2026).
Cada ejecución prepara el **día D+2** (fecha de hoy en Europe/Madrid + 2 días). Si en Metricool ya hay posts ese día a esas horas, no dupliques: haz solo lo que falte.

**Antes de empezar lee `pipeline/SISTEMA.md` y `pipeline/BRIEF.md`** (y mira `pipeline/IDEAS.md`). El BRIEF lo reescribe cada noche el Analista
con lo que dicen los datos y **manda sobre este RUNBOOK** en qué clips hacer: formato de cada franja, ganchos, temas y pruebas en curso
(por ejemplo, que el clip de las 18:30 sea un segundo gameplay en ciertos días). Lo que el BRIEF no puede cambiar: la cadencia, las horas,
las plataformas y las plantillas de texto de la sección 3. Si el BRIEF pide algo que tus herramientas no saben hacer, no improvises:
haz el clip normal y dilo en el mensaje final.

## 0. Entorno
`bash /home/claude/clipsrepo/pipeline/setup.sh` (o, si aún no existe, clona primero la rama:
`git clone -q --single-branch -b social-clips https://github.com/cristiancinzeaca/YoSoyListo /home/claude/clipsrepo`).
Debe terminar en `SETUP_OK`. Carpetas: `/home/claude/gp` (gameplay) y `/home/claude/clipfab` (trivia).

## 1. Clip de gameplay (14:00)
Modo según el día del mes de D: `día % 5` → 0 Conquista (`/conquista`), 1 Blitz (`/blitz`), 2 Duelo (`/duelo`),
3 Reto diario (`/reto`, plan con `"pre":["text=¡Empezar el reto!"]`), 4 Pareja +18 (`/pareja`, plan = `gp/x1plan.json` con `wrong_at` nuevos).
1. Grabar: `cd /home/claude/gp && python3 rec.py <ruta> rec_D <segundos> '<plan>'` (Conquista/Pareja 170 s, Duelo 110 s, Blitz 75 s, Reto 110 s;
   plan p. ej. `{"wrong_at":[1,4,7],"slow_at":[3],"p_ok":0.75}`). El log muestra cada pregunta con `chose` y `correct`.
2. Elegir 2–3 fallos de verdad graciosos: absurdos y que se entiendan en 1 segundo sin saber la respuesta (un número disparatado, una respuesta de otro mundo sobre algo que todo el mundo conoce). Descarta fallos «pequeños» o técnicos. Si la grabación no tiene ninguno así, vuelve a grabar con otros `wrong_at`. El gancho del vídeo es siempre el fallo más absurdo. En +18 evita lo explícito y cualquier pregunta sobre menores o la regla; prefiere mitos, cine, fechas.
3. Tiempos: `python3 scan.py rec_D` da `q~` (aparece la pregunta) y `reveal~`. En Conquista/Pareja/Duelo la solución sale varios segundos después de responder:
   busca el cambio grande con el script de diferencias (ver `fr.py` para hojas de contacto) y **mira los fotogramas** (`python3 fr.py rec_D /tmp/x.jpg t1 t2 …` + Read) antes de fijar `ans` (= momento en que se ve la solución) y `next` (cuando cambia de pantalla).
4. Guion: 1 frase gancho + 1 frase por fallo (pregunta → «¡respuesta absurda!» → remate con la respuesta correcta) + CTA
   («¿…? Juega gratis en Yo Soy Listo.»; si toca el final «app de Android», la frase fija de la sección 2b). Tono de comentarista deportivo con humor, sin insultar. Números escritos con letras en la locución.
5. Voz: ElevenLabs `creative_generate_speech`, flow `45dKKTUuCAIZnsxj2jq5`, voz Enzo `4L2A19qwD3pMcNlt484F`, modelo `eleven_v4`, `generations_count: 1`,
   frases separadas por `[long pause]`, con etiquetas `[excited]`, `[shocked]`, `[laughs]`, `[incredulous]`. Descarga el `preview_url` con curl a `gp/voz/gD.mp3`.
6. Guion JSON como `gp/g06.json` (Conquista), `g07.json` (Duelo), `g08.json` (Blitz), `g02.json` (Reto), `g09.json` (+18): `id`, `src`, `voice`, `lines`
   (mismo texto que la locución, números en cifras), `hook` (fotograma del fallo, zoom, título corto en mayúsculas con «¿…?», `stamp`), `bloopers`
   (`q`, `ans`, `next`, `punch` = fracción de la frase donde se dice la respuesta, `label`, `z`). `python3 build.py gD.json` → `out/ysl-gameplay-<id>.mp4`.
7. Revisa 6 fotogramas (`fr_<id>/…`): la etiqueta y la solución deben aparecer cuando la voz dice la respuesta y no pisar la pregunta siguiente.
   Mira también el primero de todos: tiene que ser ya el fallo con el título del gancho, nunca una pantalla en blanco. Desde el 21-dic-2026
   el clip arranca sin el destello blanco (lo hace `compose.py` solo); no añadas `"flash"` al `hook` del guion.

## 2. Clips de pregunta (10:00 y, cuando toque, 18:30)
Hay dos estilos. **Cuál toca cada día lo dice el BRIEF** (prueba P2). Si el BRIEF no dice nada, estilo clásico.
- **Directo** (`"estilo":"directo"`, existe desde el 21-dic-2026): la pregunta, las 4 opciones y el contador están en pantalla desde el
  primer fotograma. No hay destello, ni cartel de gancho, ni tramo de juego; la voz empieza por la pregunta y el clip acaba unos 4 s
  después de la respuesta (12–16 s en total). `batch.py` saca los tiempos de la duración real de la voz.
- **Clásico** (sin el campo `estilo`): el de siempre, 18,6 s (cartel de gancho → pregunta → respuesta en el segundo 8 → juego → final).
  Desde el 21-dic-2026 el cartel de gancho ya está en pantalla en el primer fotograma, sin destello blanco: TikTok usa el primer
  fotograma como portada y con el destello todas las miniaturas del perfil salían blancas. No añadas `"flash"` a la entrada.
1. Elige las preguntas (2, o 1 si el BRIEF pide gameplay a las 18:30) de `yosoylisto/backend/db/questions/*.json` (formato `[pregunta, correcta, [3 incorrectas], dificultad, null]`) que no estén en
   `clipsrepo/pipeline/used.json`, o escríbelas tú si en la base no hay buenas. Temas y estilo: los que diga el BRIEF. Por defecto, preguntas con trampa o respuesta sorprendente
   que entienda cualquier hispanohablante; después del 6-ene, sin temas de Navidad. Comprueba siempre que la respuesta es correcta (búscala si dudas).
   Para el estilo directo, además: pregunta de 90 caracteres como mucho (tiene que decirse en 4,5 s) y opciones de 24 caracteres como mucho.
2. Añade a `clipfab/clips.json` una entrada por clip: `id` (p. ej. `20261221a`), `hook`, `q`, `opts` (correcta en posición variada), `good`,
   `fact` (≤ 45 caracteres con emoji), `voz` = `q<id>`, `tags` (y `"cta":"android"` solo si toca el final «app de Android»: sección 2b).
   - Clásico: `hook` de 2 líneas con `<br>` y emoji, y además `dir` (`game_a`…`game_d`) y `gameTitle`. Copia el formato de las entradas existentes.
     Cada línea del `hook`, 12 caracteres como mucho contando los espacios (en la segunda, 10 más el emoji): «¡PREGUNTA DE<br>NOCHEVIEJA! 🕛»,
     «¿SEGURO QUE<br>LA SABES? 🦌». Es un cartel, no una frase: si la idea no cabe, busca otra más corta. Regla del 24-dic-2026: el clip del
     26-dic a las 10:00 salió de la fábrica con «¿TE HAS PORTADO<br>BIEN ESTE AÑO? 👑»; las líneas no cabían a lo ancho, el cartel se partió
     en 4 y el cartel de la pregunta tapó media frase durante 10 s (hubo que rehacerlo). Desde ese día `clip.html` encoge la letra en vez de
     partir la línea, así que un `hook` largo ya no se rompe, pero la portada sale con letra pequeña. Tampoco aquí valen las estadísticas
     inventadas («casi nadie lo acierta», «el 95 % falla»).
   - Directo: añade `"estilo":"directo"`. Aquí `hook` es una pegatina de UNA línea (sin `<br>`), de 22 caracteres como mucho más un emoji, que
     dice el tema o lanza un reto: «¡PREGUNTA TRAMPA! 🤔», «GEOGRAFÍA 🌍», «¿LO SABÍAS? 🧠». Nunca una cifra ni una estadística inventada
     («el 95 % falla», «casi nadie lo acierta»). `dir` y `gameTitle` no hacen falta.
   - **En los dos estilos, nada de lo que se ve antes de la respuesta puede delatarla** (regla del 23-dic-2026: el clip del 25-dic a las 18:30
     salió de la fábrica con «¡PREGUNTA TRAMPA! 🦇» sobre la pregunta del único mamífero que vuela, y hubo que rehacerlo). El emoji del `hook`
     es del tema en general o neutro (🤔, 🧠, ❓), nunca el de la respuesta ni el de una sola de las opciones; el texto del `hook` tampoco
     la nombra. Lo mismo en `tags` y en el título: hashtags del tema (#animales, #geografia), no de la respuesta (#murcielago, #francia).
     El emoji de la respuesta va en `fact`, que solo aparece al revelarla.
3. Voz (mismos ajustes que en la sección 1, paso 5) → `clipfab/voz/q<id>.mp3`:
   - Clásico: `[excited] <gancho hablado> <pregunta> [long pause] [excited] <respuesta + dato>`.
   - Directo: `[excited] <pregunta> [long pause] [excited] <respuesta corta + dato>`. Sin gancho hablado: lo primero que se oye es la
     pregunta. La pregunta debe durar 4,5 s como mucho y la respuesta 3,5 s como mucho (una frase de unas 10 palabras).
4. `cd /home/claude/clipfab && python3 batch.py <id1> <id2>` → `out/ysl-trivia-<id>.mp4`. La línea `ok <id> <segundos> …` da la duración real del
   clip: es la que va a `dur_s` en `clips.csv` (un clip directo no dura 18,6 s). Si en un clip directo sale «aviso: voz larga», acorta el
   texto y genera la voz otra vez, una sola vez; si sigue saliendo, deja el clip como está (no se rompe, solo queda más largo) y dilo en el
   mensaje final. Si sale «aviso: la voz no parece bien partida», genera la voz otra vez (una sola vez) con el `[long pause]` entre pregunta y respuesta.
   Revisa los fotogramas (`fr_<id>/0000.jpg` es el primero, y es la portada del clip en TikTok): nunca puede ser una pantalla en blanco.
   En un clip directo tiene que mostrar ya la pregunta entera y las 4 opciones; en uno clásico, el cartel de gancho con el logo.
   En uno clásico mira también `fr_<id>/0120.jpg` (segundo 4): el rótulo del gancho tiene que verse entero, en 2 líneas, entre el logo
   y el cartel de la pregunta.
   En los dos estilos, mira además uno de la respuesta y uno de la tarjeta final.

## 2b. Final «app de Android» (solo cuando lo pida el BRIEF)
Cristian aprobó el 19-dic-2026 un final alternativo que lleva a la app de Android en vez de a la web. Úsalo únicamente en los clips y
fechas que diga el BRIEF, y **nunca en el clip +18** (ese mantiene su final y su texto de siempre).
- Clip de pregunta: añade `"cta":"android"` a su entrada de `clipfab/clips.json`. `batch.py` pone solo la tarjeta final
  («¿Te atreves con más? · Descarga gratis Yo Soy Listo · en Google Play») y la voz `voz/cta_android.mp3`. No grabes esa frase otra vez.
- Clip de gameplay: añade `"end_frames":"endf_android"` al guion JSON, y la última frase (en `lines` y en la locución) es
  exactamente: «¿Te atreves con más? Descarga gratis Yo Soy Listo en Google Play.»
- Texto de la publicación: las plantillas «final app de Android» de la sección 3.
- Revisa un fotograma de la tarjeta final: debe leerse «en Google Play».

## 3. Subir y programar
1. Copia los 3 mp4 a `/home/claude/clipsrepo/`, y también una copia ligera en `clipsrepo/fb/`
   (`ffmpeg -i X -vf scale=720:1280 -c:v libx264 -preset veryfast -crf 27 -maxrate 1000k -bufsize 2000k -c:a aac -b:a 96k fb/X`).
   Añade las preguntas usadas a `pipeline/used.json`.
   Añade una línea por clip a `pipeline/clips.csv` (`fecha,hora,id,tipo,modo,tema,gancho,dur_s,archivo,prueba`; tipo `pregunta` o `gameplay`;
   en `prueba`, la etiqueta que indique el BRIEF para ese clip o vacío; si son dos, únelas con `+`, p. ej. `P1-gameplay+P3-android`).
   El Analista usa ese archivo para saber qué es cada clip.
   Escribe también `pipeline/days/<D>.json` (D = AAAA-MM-DD) para la campaña de grupos de Facebook:
   `{"videos":[{"file":"<mp4>","text":"<texto>"}, …]}` con los 3 clips del día en orden 10:00, 14:00, 18:30,
   **quitando el de gameplay si es +18** (y en su lugar repite cualquier clip de gameplay no +18 anterior que ya esté en `fb/`).
   Textos para grupos (sin enlace): trivia → `<pregunta> 🤔\n\nResponde antes de que acabe el tiempo y te leo en los comentarios 👇`;
   gameplay → `<gancho> 😂 <una frase del modo>. ¿Tú habrías acertado? 👇`. Commit (autor `Cristian`, email `cristiancinzeaca@users.noreply.github.com`,
   líneas `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`) y `git push origin social-clips`. Comprueba que
   `https://raw.githubusercontent.com/cristiancinzeaca/YoSoyListo/social-clips/<archivo>` da 200. Nunca reutilices un nombre de archivo ya subido.
2. Metricool `createScheduledPost`, blogId `8748803`, zona `Europe/Madrid`, providers tiktok + youtube, `autoPublish: true`:
   - tiktokData: `{"privacyOption":"PUBLIC_TO_EVERYONE","isAigc":true,"autoAddMusic":false,"title":"<título corto>"}`
   - youtubeData: `{"title":"<título> #shorts","type":"short","privacy":"public","madeForKids":false,"category":"EDUCATION" (trivia) | "GAMING" | "ENTERTAINMENT" (+18),"tags":[…]}`
   - Texto trivia (plantilla aprobada): `<pregunta> 🤔 Comenta tu respuesta antes de que acabe el tiempo 👇\n\n¿Te atreves con más? Juega GRATIS contra 2 rivales en yosoylisto.es (link en el perfil) 🏰\n\n<tags> #yosoylisto`
   - Texto gameplay (plantilla aprobada): `<gancho del clip> 😂 <una frase del modo> ¿Tú habrías acertado? 👇\n\nJuega GRATIS en yosoylisto.es (link en el perfil) <emoji>\n\n#trivial #fail #humor … #yosoylisto`
     (+18: «Solo para mayores de 18 en yosoylisto.es (link en el perfil) 🔥», hashtags sin términos sexuales).
   - **El clip +18 se programa solo en TikTok** (`providers: [{"network":"tiktok"}]`, sin `youtubeData`), desde el 20-dic-2026 y
     hasta nuevo aviso (decisión de Claude: en YouTube ese clip no aporta y el canal está intentando recuperar reparto). Ese día YouTube
     lleva 2 clips (10:00 y 18:30). No lo sustituyas por otro clip.
   - Con final «app de Android» (plantillas aprobadas el 19-dic-2026; solo si el BRIEF lo pide y nunca en +18):
     trivia → `<pregunta> 🤔 Comenta tu respuesta antes de que acabe el tiempo 👇\n\n¿Te atreves con más? Descarga GRATIS la app Yo Soy Listo en Google Play 📲\n\n<tags> #yosoylisto`
     gameplay → `<gancho del clip> 😂 <una frase del modo> ¿Tú habrías acertado? 👇\n\nDescarga GRATIS la app Yo Soy Listo en Google Play 📲\n\n#trivial #fail #humor … #yosoylisto`
3. **Página de Facebook: tres reels al día, a las 14:00, 17:00 y 20:30** (Cristian pidió el 19-dic-2026 que Facebook
   lleve los mismos clips, y el 25-dic que sustituyan a la serie de 3 preguntas; vale desde los clips del 28-dic-2026).
   Qué clips: a las 14:00 el de las 14:00, a las 17:00 el de las 10:00 y a las 20:30 el de las 18:30 de ese día. El día
   que el clip de las 14:00 sea +18, ese reel no se programa y la página lleva dos (17:00 y 20:30).
   Por qué las 17:00 y no las 10:30 (prueba F1, 28–30 dic 2026, cerrada por Claude el 31-dic): el reel de la mañana a
   las 10:30 se quedaba en 30–40 visualizaciones; a las 17:00 hizo 231, 269 y 215 (Meta Business Suite), en línea con
   los otros dos del día. Cada reel va como
   **post aparte, solo de Facebook**, para que un fallo de Facebook no toque TikTok ni YouTube:
   `createScheduledPost` con `providers: [{"network":"facebook"}]`, `facebookData: {"type":"REEL"}`, el mismo `media` y
   el mismo `text` que el post de TikTok de ese clip, a su hora de D, sin `tiktokData` ni `youtubeData`. Como `media`
   vale la URL de raw.githubusercontent del mp4 o la `static.metricool.com/…` que devuelve el post de TikTok.
   Forma comprobada el 20-dic-2026 (salió como reel de la página: https://facebook.com/reel/1891407505215837); cambia
   solo la hora (`14:00:00`, `17:00:00` o `20:30:00`):
   `{"autoPublish":true,"descendants":[],"draft":false,"firstCommentText":"","hasNotReadNotes":false,"media":["<url del mp4>"],"mediaAltText":[],"providers":[{"network":"facebook"}],"publicationDate":{"dateTime":"<D>T14:00:00","timezone":"Europe/Madrid"},"shortener":false,"text":"<texto de TikTok>","facebookData":{"type":"REEL"}}`
   Al mirar qué hay ya programado el día D, fíjate en los proveedores: el post de TikTok + YouTube y el reel de Facebook
   son posts distintos. Si ese día ya hay un post de Facebook a esa hora, no lo dupliques.
   Si falla, reinténtalo una sola vez y dilo en el mensaje final. Este paso no choca con la norma de «no cambiar las
   plataformas»: esa norma impide que las cambie el BRIEF, y este paso es parte del RUNBOOK. Nunca un clip +18 en la página.
   La serie de 3 preguntas (10:30 y 20:30, programada en Meta Business Suite hasta el 5-ene-2027) se retiró el
   25-dic-2026: sus 22 reels del 26-dic al 5-ene están en Borradores de Meta Business Suite y en «Programadas» salen con
   la marca «Publicarea nu a reușit» (no se publican). No los reprogrames ni los borres. Con tres reels la página queda
   en 3 al día, el máximo que admite Cristian.
4. Al final, mensaje breve en rumano para Cristian: qué se programó para D (horas + títulos) y cualquier problema.

## Reglas
- Publicar solo como la marca Yo Soy Listo. Nada de datos personales de Cristian.
- Los clips +18 no van nunca a grupos de Facebook.
- Si algo falla (voz, grabación, Metricool), no inventes: programa lo que esté bien y avisa del resto.
