# BRIEF para la fábrica

Vigente desde: 2026-12-19 · Lo reescribe el Analista cada noche (22:17). La fábrica lo lee antes de hacer los clips y este
BRIEF manda sobre el RUNBOOK en formatos, ganchos, temas y pruebas. No cambia la cadencia ni las plantillas de texto
público: eso solo lo decide Cristian.

## Objetivo

Alcance → seguidores → jugadores, mejor en la app de Android. Umbrales del plan para el 16-ene-2027: TikTok 800 vistas de
mediana por clip y 400 seguidores; YouTube 500 de mediana por Short y 60 suscriptores. Para el 31-ene-2027: 10 jugadores
al día y 5 usuarios activos al día en la app.

## Lo que dicen los datos (10–18 dic; pocos clips: son indicios)

- TikTok: 2 de 24 clips pasaron de 9.000 vistas (cajas negras 20.462; Gagarin 9.183). El resto, 187–743. Mediana: pregunta
  420 (n=17), gameplay 624 (n=7). Sin diferencia clara entre formatos.
- YouTube Shorts: gameplay 1.170 · 1.199 · 1.171 · 246 (n=4) frente a pregunta con mediana 71 (n=13, máximo 784). El clip
  de «fallo absurdo en una partida» recibe más de 10 veces el alcance de la pregunta suelta.
- Tipo de pregunta: las de «dato sorprendente» (16–17 dic: 240, 236, 262 y 661 en TikTok) rindieron igual que las
  clásicas. No hay prueba de que el tema cambie el alcance.
- Retención: en YouTube la duración media vista es de 3–9 s en clips de 18–27 s. En el clip de pregunta la respuesta sale
  en el segundo 8 y después quedan 10 s de promoción: quien aguanta hasta la respuesta ve como mucho el 43 % del clip.
- Jugadores: 0–1 al día desde el 15-dic. Seguidores TikTok 219; suscriptores YouTube 12.

## Instrucciones para los próximos clips

1. Cadencia y horas sin cambios: 10:00, 14:00 y 18:30 en TikTok y YouTube.
2. Gameplay: como dice el RUNBOOK. El gancho es el fallo más absurdo, visible y dicho en los 2 primeros segundos.
3. Preguntas: temas que entienda cualquier hispanohablante, de España y de América (la mayoría de quien nos ve y juega
   está en América). Deja las que solo se saben en España para fechas señaladas (Navidad, Reyes).
4. Prueba P1 activa: mira abajo qué clip toca a las 18:30 según el día.

## Pruebas en curso (máximo 2)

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

## Próximas pruebas (cuando acabe una)

- P2 · Pregunta corta: quitar la promoción del juego tras la respuesta y acabar con una tarjeta final de 3 s (clip de
  ~13 s en vez de 18,6 s) para subir el porcentaje visto. Estado: [necesita herramienta] (la variante `corta` de
  `clipfab` no existe todavía; la implementa Claude en el chat con Cristian).
- P3 · Llamada a la acción a la app de Android (voz y tarjeta final «Descárgala gratis en Google Play») frente a la
  actual (web). Estado: pendiente del visto bueno de Cristian porque cambia un texto público.

## Propuestas para Cristian

(vacío)

## Decisiones de Cristian

- 2026-12-19: objetivo = jugadores, preferiblemente en la app de Android; antes hay que ganar alcance y seguidores.
- 2026-12-19: se mantiene el ritmo de publicación (3 clips al día; como mucho bajar a 2, y en TikTok se quedan 3).
- 2026-12-19: quiere estudio diario de la competencia y análisis diario de nuestros clips que alimenten a la fábrica.
