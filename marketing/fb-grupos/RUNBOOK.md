# Campaña de grupos de Facebook (6–20 dic 2026)

Cada día una tarea programada publica en 3 grupos de Facebook, **como la página Yo Soy Listo**
(nunca como el perfil personal de Cristian). Textos e imágenes aprobados por Cristian el 5-dic-2026.

- `plan.json`: qué se publica cada día (`day` 1–15), en qué grupos, y a qué hora.
- `posts.json`: texto (`text_promo` / `text_plain`), imagen y respuesta correcta de cada post.
- `img/`: imágenes 1080×1080. `build.py` las regenera.

## Pasos de cada ejecución (día N)

1. Leer `plan.json` → entrada con `"day": N`.
2. Abrir Chrome (Claude in Chrome). Comprobar arriba a la derecha que se actúa como **Yo Soy Listo**
   (avatar de la bombilla). Si aparece el perfil personal, cambiar a la página («Schimbă acum» /
   «Cambiar ahora»); si no se puede, **parar** sin publicar.
3. Para cada entrada de `posts` de ese día:
   - Ir a `https://www.facebook.com/groups/<group.id>/`.
   - Si la página no es miembro (botón «Înscrie-te în grup» / «Unirse») o la solicitud sigue
     pendiente: **saltar** ese grupo y anotarlo. No volver a pedir unirse.
   - Clic en «Scrie ceva...» / «Escribe algo...». Comprobar que el autor del borrador es Yo Soy Listo.
   - Pegar el texto: `text_promo` si `group.promo` es `true`, si no `text_plain`. Exactamente igual, sin cambios.
   - Adjuntar la imagen `marketing/fb-grupos/<img>`: botón de foto del composer; si se abre un
     selector de archivos nativo, interceptar el input (`HTMLInputElement.prototype.click` →
     marcar `data-captured`, añadir al body) y usar `file_upload` con el `ref` del input.
   - Publicar («Postează» / «Publicar») y comprobar que aparece (o «en espera de aprobación»).
   - **Solo si `group.promo` es `true` y el post ya está publicado** (no si queda pendiente de
     aprobación): escribir como Yo Soy Listo **un único primer comentario** en ese mismo post,
     exactamente este texto (aprobado por Cristian el 8-dic-2026):
     `Por si alguien quiere seguir jugando con preguntas así: https://www.yosoylisto.es/?utm_source=grupos 😊`
     En grupos con `promo: false`, ningún enlace ni comentario.
4. El enlace va solo en ese primer comentario propio (paso 3); nunca en el texto del post.
   Nada de comentarios en publicaciones ajenas, nada de mensajes privados.
   No unirse a grupos nuevos. No publicar fuera de los grupos del plan.
5. Al terminar, resumen breve: grupos publicados / pendientes de aprobación / saltados y por qué.

## Para contestar comentarios (Cristian)
La respuesta correcta está en `posts.json → answer`. Respuesta tipo, como la página:
«¡Correcto! 👏 … Si te gustan estos retos, en nuestra página tenemos un juego gratis 😉»
