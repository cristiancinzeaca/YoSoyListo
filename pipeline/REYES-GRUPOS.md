# Reyes en los grupos (2–5 ene 2027): una publicación por grupo, nunca repetida

Decidido la noche del 1-ene con ChatGPT, después de que Cristian rechazara la publicación personal («no puedo
hacer spam en el mismo grupo; el mismo método lo puedes hacer tú»). Publica Claude **como la página Yo Soy Listo**,
por el Chrome de Cristian, igual que en `pipeline/GRUPOS.md` (comprobar que el autor es la página; no unirse a grupos;
no comentar en publicaciones ajenas; si hay avisos de Facebook a la página, parar y avisar).

Reglas propias de esta tanda:
- Es una publicación de texto con enlace (sin vídeo). Una por grupo y no se repite. No lleva comentario con enlace.
- Solo grupos con `promo: true`. «Españoles en Londres» y «Españoles en Amsterdam» (`promo: false`) no entran.
- Al menos 5 minutos entre una publicación y la siguiente; si Facebook avisa de algo, se para la tanda.
- Cada grupo la recibe un día en que no le toca clip en la rotación (rotación: 2-ene = 16, 17, 18; 3-ene = 19, 0, 1;
  4-ene = 2, 3, 4; 5-ene = 5, 6, 7; 6-ene = 8, 9, 10; 7-ene = 11, 12, 13), así no hay que tocar la tarea «Grupos FB».
- No entran los dos grupos que ya recibieron la invitación al Reto diario (R1): índices 3 y 17.

## S1 · «Reyes lejos de casa» (grupos de españoles en el extranjero)

| Día | Índice | Grupo | País en el texto | Fuente |
|---|---|---|---|---|
| 2-ene | 5 | Españoles en Francia.. | Francia | `fb_reyes_francia` |
| 2-ene | 9 | Españoles en alemania | Alemania | `fb_reyes_alemania` |
| 2-ene | 6 | Españoles y españolas en Suiza | Suiza | `fb_reyes_suiza` |
| 3-ene | 11 | Españoles por holanda | Holanda | `fb_reyes_holanda` |
| 3-ene | 12 | Españoles que vivieron y los que aún viven en Bélgica | Bélgica | `fb_reyes_belgica` |

Texto (cambiar solo el país y la fuente):

> ¿Pasáis Reyes en Francia, lejos de la familia? 👑 Podéis jugar un trivial juntos aunque estéis en países distintos: uno crea una sala, manda el código por WhatsApp y cada uno juega desde su móvil. Hasta 8 personas, gratis y sin instalar nada.
>
> Para montar la partida del 5 o del 6:
> https://www.yosoylisto.es/trivial-online-con-amigos?utm_source=fb_reyes_francia

## S1b · «Trivial de Reyes para la sobremesa» (grupos de preguntas)

| Día | Índice | Grupo |
|---|---|---|
| 3-ene | 4 | SABER Y GANAR ESPAÑA |
| 3-ene | 7 | Datos y preguntas de cultura general |
| 4-ene | 19 | España Responde |
| 4-ene | 0 | Reto Mental: Trivia y Cultura General |
| 5-ene | 16 | PREGUNTAS Y RESPUESTAS Y UN POCO DE TODO |

> Trivial de Reyes para la sobremesa 👑 28 preguntas con sus respuestas: ¿qué rey lleva el oro?, ¿qué le toca a quien encuentra el haba del roscón?… Una persona las lee en voz alta y los demás contestan. Gratis y sin registro:
> https://www.yosoylisto.es/preguntas/trivial-de-reyes-magos?utm_source=fb_reyes_trivial

## Medida

Fuentes `fb_reyes_*` en el panel: visitantes, respondieron, terminaron, volvieron. Además, perfiles nuevos «directo»
del 5 y el 6-ene (los familiares entran por el enlace de la sala, sin fuente) y salas creadas esos días.
Éxito de la tanda: 5 o más jugadores nuevos que responden antes del 8-ene. ChatGPT le da entre un 15 y un 30 %.
Comprobado en producción el 1-ene a las 23:47: «Crear sala» da un código de 5 caracteres y la sala de espera
(invitar, categoría, 5/10/15 preguntas, añadir bot).

## Registro

| Día y hora (Madrid) | Índice | Grupo | Resultado |
|---|---|---|---|
| 2-ene, 11:33 | 5 | Españoles en Francia.. | **En espera de aprobación** del administrador (Facebook lo avisó al publicar). En ese grupo hay además un vídeo nuestro del 13-dic que sigue en espera; 4 publicaciones anteriores sí salieron. |
| 2-ene, 11:40 | 9 | Españoles en alemania | **Publicada** al momento (sin cola). |
| 2-ene, 11:45 | 6 | Españoles y españolas en Suiza | **Publicada** al momento (sin cola). |

En las tres, el autor es la página Yo Soy Listo y Facebook muestra la tarjeta del enlace con la imagen y el título
«Trivial online con amigos, gratis y sin registro». Avisos de Facebook a la página después de publicar: ninguno
(solo notificaciones de reels). Página de destino comprobada viva a las 11:31.

Quedan: 3-ene → 11 (Holanda) y 12 (Bélgica) con S1; 4 y 7 con S1b. 4-ene → 19 y 0 con S1b. 5-ene → 16 con S1b.
En la ronda de cada día: mirar si «Francia» ha salido de la cola y leer las fuentes `fb_reyes_*` en el panel.
