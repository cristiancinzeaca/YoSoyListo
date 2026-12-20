# Informe semanal para Cristian · lunes 09:07 (Madrid)

Una pantalla de móvil, en rumano, siempre con las mismas cifras y en el mismo orden. Cristian decide; aquí no se cambia
nada por cuenta propia.

Lee primero `pipeline/SISTEMA.md` (reglas comunes).

1. Lee `BRIEF.md`, `metrics.csv`, `IDEAS.md` y las notas de `rendimiento/` y `competencia/` de los últimos 7 días.
2. Si Claude in Chrome responde (ordenador de Cristian encendido), solo lectura:
   - `https://www.yosoylisto.es/admin/` → estadísticas, igual que la tarea «raport zilnic jucători» (la clave de admin
     está en localStorage; nunca la muestres ni la copies): visitantes y «Juegan» por fuente en 14 días.
   - Play Console, app `es.yosoylisto.app`: instalaciones de los últimos 7 días.
   - Página de Facebook de Yo Soy Listo: seguidores y alcance de los reels de la semana.
   Si no responde, dilo en una línea y sigue sin esos datos. No introduzcas contraseñas.
3. Mensaje con `SendUserMessage`, unas 12 líneas como máximo:
   - Cifras, esta semana → la anterior: jugadores al día (media), usuarios de la app de Android al día, seguidores de
     TikTok, mediana de vistas por clip en TikTok, suscriptores de YouTube, mediana de vistas por Short, instalaciones en
     Google Play (si se pudieron leer) y seguidores de la página de Facebook (de `metrics.csv` si está conectada a
     Metricool, o leídos en la página; si no, «sin dato»).
   - Frente a los umbrales del plan (16-ene y 31-ene): por encima o por debajo.
   - Qué funcionó y qué no, en 2 o 3 líneas con cifras.
   - Pruebas: resultado de las terminadas y cuáles siguen.
   - Qué ha decidido Claude esta semana (sección «Decisiones» del BRIEF), en 2 o 3 líneas. Cristian delegó el 20-dic las
     decisiones operativas en Claude: no le pidas que decida formatos ni pruebas. Solo si hace falta algo que solo él
     puede hacer (iniciar sesión, conectar una cuenta, dar acceso), pídeselo en una línea.
4. Documento del plan (conector Claude Docs; llama antes a `guide` con `topic.index` y lee el documento
   `https://claude.ai/artifact/UR5xmrQShqoMV3qMZ2AySu`): añade una fila nueva, arriba, a la tabla de la sección
   «Cifre săptămânale» con las cifras de la semana. No reescribas nada más. Si la edición falla, déjalo y dilo.
5. No cambies `BRIEF.md`, tareas programadas ni publicaciones.
