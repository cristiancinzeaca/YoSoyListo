# Plan SEO Yo Soy Listo · dic 2026 → jun 2027

Objetivo (pedido por Cristian el 8-dic-2026): primera página — y si se puede primer puesto — en Google España
para **«trivial»**, **«trivial online»**, **«trivial online gratis»**, **«trivia»** y **«trivia online»** en 6 meses.

Punto de partida (Search Console, 28 días al 8-dic): 42 impresiones, 0 clics.
«trivial gratuito» pos. 20 · «jugar gratis al trivial» 44 · «juego trivial online gratis» 45 · «trivial español» 69 · «solo trivial» 74.

## Estrategia
1. **La portada es la página de «trivial online gratis» / «trivia».** No crear otra página que compita por esas palabras.
2. **Racimo de páginas largas que enlazan a la portada** con anclas «trivial online gratis», «trivial», «trivia»:
   temas en `backend/modules/seo/pages.js → THEMES` (preguntas con respuestas por tema) y tests.
   Ideas en orden: trivial de Navidad/Nochevieja (dic), trivial para adultos, trivial de España, trivial de historia,
   trivial de cine, trivial de música, trivial de fútbol, trivial para niños, trivial de geografía, trivial de los 80/90,
   preguntas de trivial con respuestas, trivial para jugar en familia, trivial para jugar por videollamada.
3. **Enlaces de otras webs** (lo que más pesa para palabras cortas): portales de juegos (Minijuegos, itch.io,
   CrazyGames, Poki…), directorios y blogs de recursos para profes, blogs de ocio/planes en casa.
   Solo se preparan y proponen; Cristian aprueba cada alta de cuenta o envío.
4. **Señales de uso**: que quien llegue juegue (ya hay «Jugar ya» directo).

## Reglas para las tareas programadas
- Nada de texto copiado de otras webs, nada de páginas vacías o repetidas: cada página nueva con 20+ preguntas
  propias y verificadas, intro útil y enlaces internos.
- No usar «Trivial Pursuit» como marca propia (es de Hasbro): solo «trivial» en sentido genérico.
- Cambios de código por rama + PR + `npm test` con `# fail 0` antes de fusionar.
- No crear cuentas, no enviar correos ni mensajes, no publicar en webs ajenas sin el «sí» de Cristian en el chat.
- Anotar cada ejecución en `marketing/seo/LOG.md` (fecha, qué se hizo, posiciones de las palabras objetivo).
