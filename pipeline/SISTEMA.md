# Sistema de crecimiento · Yo Soy Listo (desde el 19-dic-2026)

Decisión de Cristian (19-dic-2026): el objetivo es conseguir jugadores, da igual por qué vía, preferiblemente en la app de
Android (https://play.google.com/store/apps/details?id=es.yosoylisto.app). Las páginas de redes no traen jugadores si no
tienen seguidores ni alcance, así que primero hay que ganar alcance. Se mantiene el ritmo de publicación: 3 clips al día
(como mucho se podría bajar a 2, y en TikTok se quedan 3).

Decisiones del 19-dic-2026 por la tarde: (1) Facebook se trata igual que TikTok y YouTube: competencia, medición y los
mismos clips. La página de Facebook está conectada a Metricool desde el 20-dic-2026: llevó hasta el 25-dic-2026 2 reels diarios
programados aparte (serie de 3 preguntas, en Meta Business Suite) más un clip de la fábrica; desde el 26-dic lleva tres
reels al día con los clips del día, por Metricool (RUNBOOK, sección 3, paso 3), y siguen los vídeos en grupos. (2) Aprobado el final «app de Android» para los
clips (RUNBOOK, sección 2b), que se usa cuando lo indica el BRIEF.

Decisión de Cristian del 20-dic-2026: las actividades informan a Claude en el chat y **Claude toma las decisiones
operativas para que haya progreso** (qué clips, qué formato, qué prueba, en qué red va cada clip, arreglos). Claude hace
una ronda diaria en el chat (13:30): lee las notas del Analista y del Explorador, decide, lo deja escrito en `BRIEF.md`
(«Decisiones») y le cuenta a Cristian en dos o tres líneas qué ha decidido. A Cristian solo se le pide lo que solo él
puede hacer: iniciar sesión, conectar cuentas, dar acceso. Siguen en pie sus límites: publicar solo como la marca, nunca
contraseñas, entre 2 y 3 clips al día, y los textos públicos nuevos se le enseñan antes de usarlos.

Plan de Cristian (documento, en rumano): https://claude.ai/artifact/UR5xmrQShqoMV3qMZ2AySu

## Actividades (se hablan por archivos de esta carpeta)

| Actividad | Cuándo (Madrid) | Lee | Escribe |
|---|---|---|---|
| Explorador de competencia | diario 12:43 | `competencia/EXPLORADOR.md`, `competencia/cuentas.json`, `IDEAS.md` | `competencia/AAAA-MM-DD.md`, `IDEAS.md`, `competencia/cuentas.json` |
| Analista de rendimiento | diario 22:17 | `rendimiento/ANALISTA.md`, `clips.csv`, `metrics.csv`, `IDEAS.md`, Metricool, Railway | `rendimiento/AAAA-MM-DD.md`, `metrics.csv`, `BRIEF.md` |
| Fábrica de clips | diario 02:13 | `RUNBOOK.md`, `BRIEF.md`, `IDEAS.md` | clips, `days/<D>.json`, `clips.csv`, `used.json`, posts en Metricool |
| Grupos de Facebook | diario 16:37 | `GRUPOS.md`, `days/<hoy>.json` | publicaciones en grupos (como la página) |
| Informe semanal | lunes 09:07 | `INFORME_SEMANAL.md`, todo lo anterior | mensaje a Cristian y cifras en el plan |

El circuito: el Explorador trae ideas con evidencia → el Analista las cruza con nuestras cifras y reescribe el BRIEF →
la Fábrica hace los clips según el BRIEF → las cifras de esos clips vuelven al Analista. Los lunes Cristian recibe una
pantalla con las mismas cifras de siempre y decide; sus decisiones se apuntan en `BRIEF.md` («Decisiones de Cristian»).

## Reglas comunes

- Publicar solo como la marca Yo Soy Listo; nunca en nombre de Cristian. Sin datos personales.
- Los textos públicos usan las plantillas aprobadas del RUNBOOK. Cambiar una plantilla (otra llamada a la acción, otro
  enlace) necesita el visto bueno de Cristian: se propone, no se hace.
- Las tareas programadas (Explorador, Analista, Fábrica, Grupos, Informe) no tocan la cadencia, ni las plataformas, ni
  pausan o crean tareas: eso lo decide Claude en su ronda diaria, dentro de los límites de Cristian, y queda escrito en
  el BRIEF o en el RUNBOOK.
- En el Chrome de Cristian, Facebook tiene que estar en la página Yo Soy Listo, no en su perfil personal. Conectar una
  app a Facebook lo deja en el perfil personal (pasó el 20-dic-2026 al conectar Metricool) y entonces las tareas de
  grupos y del enlace bajo los reels no publican nada: es su salvaguarda y no hay que quitarla. Claude lo comprueba en
  su ronda diaria y lo devuelve a la página. Los reels que salen por Metricool no dependen de eso.
- Las ideas de la competencia se adaptan, nunca se copian: nada de reutilizar sus vídeos, voces, música o textos literales.
- Sin datos no se concluye: una diferencia cuenta con al menos 4 clips por grupo y el doble de mediana (o el umbral
  propio que fije una prueba). Máximo 3 pruebas a la vez (eran 2 hasta el 21-dic-2026), cada una con fecha fin y
  umbral, y solo si cada una se lee con una medida o en una franja distinta.
- Antes de hacer push: `git pull --rebase origin social-clips`. Autor de los commits: `Cristian`
  `<cristiancinzeaca@users.noreply.github.com>`, con la línea de atribución `Co-Authored-By` que indique tu entorno.
- Si falta un dato, se escribe «sin dato». Nunca se estima ni se inventa.
