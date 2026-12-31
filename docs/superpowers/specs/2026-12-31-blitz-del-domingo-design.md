# Blitz del domingo · concurso semanal con premio (diseño)

- **Estado:** borrador para aprobar por Cristian. Nada de esto está construido ni publicado.
- **Origen:** conversación del 31-dic-2026 (15:22–15:37). Cristian pidió premios («tarjetas regalo de Amazon»), en un Blitz
  de domingo, con cuenta obligatoria, jugado obligatoriamente desde la app de Android, con puntos por cada jugador que
  entre con el enlace del participante y grupos de 30 jugadores por premio. Aceptó el tope de 4 premios por domingo.
- **Para qué:** dar un motivo para instalar la app y venir un día concreto, y que cada participante traiga a otros. Meta
  del proyecto: 10 jugadores al día, 5 de ellos activos en la app de Android, para el 31-ene-2027.

## Qué es (lo que ve el jugador)

1. Cada domingo (hora de Madrid, de 00:00 a 23:59) la app muestra «Blitz del domingo». Para participar hace falta: cuenta
   de Google (el Blitz ya la exige), ser mayor de edad (fecha de nacimiento de la cuenta), declarar que reside en España
   y aceptar las bases.
2. El jugador tiene **5 partidas de Blitz de concurso** ese día (60 segundos, preguntas de cultura general al azar, sin
   comodines). Cuenta la mejor.
3. Cada participante tiene un enlace de invitación. Por cada **amigo nuevo** (cuenta creada con ese enlace) que juegue al
   menos una partida de concurso ese domingo desde la app, su puntuación sube un **10 %**, hasta un máximo de 5 amigos
   (+50 %).
4. El lunes se publican los resultados: **un premio por cada 30 participantes** (mínimo 1 y máximo 4 por domingo). Con más
   de un premio, los participantes se reparten al azar en tantos grupos como premios, de tamaño parecido; quien invita y
   su invitado van a grupos distintos siempre que se pueda. Gana cada grupo la puntuación final más alta; en caso de
   empate, la mejor puntuación sin bonus y, después, la partida terminada antes.
5. Premio: una tarjeta regalo digital de Amazon.es de 15 €, enviada al correo de la cuenta. El ganador tiene 7 días para
   contestar; si no, pasa al siguiente de su grupo.
6. Prueba de 4 domingos: 10, 17, 24 y 31 de enero de 2027. Coste máximo: 60 € por domingo, 240 € en total; lo normal con
   menos de 60 participantes, 15 € por domingo.

## Decisiones de Claude que Cristian puede cambiar

- **Mínimo de 10 participantes** para que haya premio; si no se llega, el premio se suma al del domingo siguiente.
- **Invitación válida** = cuenta nueva + partida de concurso jugada en la app ese domingo. Un clic en el enlace no cuenta.
  No cuentan las cuentas creadas en el mismo dispositivo o conexión que quien invita. Revisión a mano antes de pagar.
- **Bonus en porcentaje y no en puntos:** en el Blitz un acierto vale 10–30 puntos; «+1 punto» no se notaría y un bonus
  fijo grande dejaría ganar sin acertar. Con el 10 % sigue ganando quien juega bien.
- **Comodines apagados** en las partidas de concurso (hoy se consiguen con monedas ganadas jugando, no con dinero).
- Solo web al principio no: se hace como pide Cristian, **solo en la app de Android** (el servidor la reconoce por el
  navegador «YoSoyListoApp»). Quien entre desde el navegador ve la explicación y el botón de Google Play.

## Riesgos y cómo se tratan

- **Google Play:** su política prohíbe participar con dinero real o con objetos comprados con dinero para ganar un premio
  de valor real; los concursos gratuitos no aparecen de forma expresa (zona gris). Medidas: nada se paga ni se compra
  para participar, comodines apagados, bases publicadas, solo adultos, y **ninguna mención del premio ni de las
  invitaciones en la ficha de Google Play**. Si Google pone pegas, el concurso pasa a web y app.
- **Legal y fiscal (a confirmar con un gestor; Claude no es abogado):** es un concurso por puntuación, no un sorteo (el
  sorteo promocional paga una tasa del 10 % del premio, modelo 685). Premios de hasta 300 € no llevan retención de IRPF.
  El reparto al azar en grupos decide contra quién se compite, no quién gana: que el gestor lo confirme. Las bases deben
  identificar al organizador.
- **Amazon:** sus condiciones para usar las tarjetas como premio no se han podido leer (amazon.es/gc-legal). Cristian
  tiene que leer esa cláusula; las bases dirán que Amazon no patrocina la promoción.
- **Trampas:** cuentas duplicadas e invitaciones falsas (reglas de arriba y descalificación en las bases). Buscar las
  respuestas no da tiempo en 60 segundos.
- **Cazadores de premios:** se mide cuántos participantes vuelven a jugar un día sin premio.

## Qué hay que construir (resumen para el plan)

- Partidas de concurso: marca en `blitz_sessions` (día de concurso, jugada desde la app, sin comodines), tope de 5 por
  jugador y día, solo categoría general.
- Inscripción: aceptación de bases y declaración de residencia; comprobación de adulto con `players.birthdate`.
- Invitaciones: código por jugador, `invited_by` al crear la cuenta, validación del domingo.
- Cierre del lunes: cálculo de participantes, premios, grupos, bonus y ganadores (guardado y repetible), panel de
  administración para revisar antes de publicar, aviso al ganador.
- Páginas: `/blitz-del-domingo` (qué es, próxima fecha, resultados; indexable) y `/bases-blitz-del-domingo`; entrada en la
  app. Política de privacidad: nuevo tratamiento (participación, invitaciones, correo del ganador).
- Sin anuncios del concurso antes del 6-ene (la prueba R1 acaba el 5-ene). La función se despliega apagada.

## Medida y decisión

Por domingo: participantes, cuentas nuevas por invitación, participantes que juegan otro día de esa semana, coste por
jugador nuevo activo en la app. Tras el cuarto domingo se sigue si hay al menos 20 participantes en alguno de los dos
últimos domingos y al menos 5 de ellos juegan también un día sin premio.

## Lo que solo puede hacer Cristian

1. Decir quién figura como organizador en las bases (nombre y contacto).
2. Preguntar a un gestor: concurso repetido con premios organizado por un particular, y el reparto en grupos.
3. Leer la cláusula de Amazon sobre uso promocional de las tarjetas.
4. Comprar y enviar cada tarjeta (Claude no hace pagos).
