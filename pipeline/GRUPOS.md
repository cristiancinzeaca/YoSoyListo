# Grupos de Facebook · vídeos diarios (desde el 21-dic-2026)

Cristian lo pidió el 11-dic y el 12-dic-2026 («hasta el 6 de enero y, si se puede, más»): cada día 3 vídeos en grupos de Facebook,
publicados **como la página Yo Soy Listo** (nunca como el perfil personal de Cristian).

1. Hoy = fecha en Europe/Madrid. Lee `pipeline/days/<hoy>.json`. Si no existe, no publiques nada y avisa en el resumen.
2. Grupos: `pipeline/grupos.json` (20 grupos; usa siempre len(grupos), N). i = días desde el 2026-12-21. Los 3 grupos de hoy son `grupos[(3*i + k) % 14]` para k = 0, 1, 2,
   y el grupo k lleva `videos[k % len(videos)]`.
3. Para cada uno, igual que `marketing/fb-grupos/RUNBOOK.md` del repo principal (sección «Vídeos»): descargar
   `https://raw.githubusercontent.com/cristiancinzeaca/YoSoyListo/social-clips/fb/<file>` a /home/claude, abrir
   `https://www.facebook.com/groups/<id>/`, comprobar que el autor es Yo Soy Listo, pegar `text` exacto (sin enlaces), adjuntar el vídeo
   (interceptar el input de archivo y `file_upload`), esperar a que suba y publicar.
4. Solo en grupos con `promo: true` y si el post ya está publicado (no pendiente): un único primer comentario como Yo Soy Listo:
   `Por si alguien quiere seguir jugando con preguntas así: https://www.yosoylisto.es/?utm_source=grupos 😊`
   Antes, comprobar avisos de Facebook a la página (notificaciones, avisos del grupo, comentarios con enlace eliminados o marcados como spam);
   si hay cualquier aviso, ningún comentario con enlace y avisar a Cristian con PushNotification.
5. Si la página no es miembro o el grupo no deja publicar: saltarlo. No unirse a grupos, no comentar en posts ajenos, no mensajes privados.
   Nunca vídeos +18 en grupos.
6. Cerrar las pestañas. Resumen breve: dónde se publicó, qué vídeo, comentarios con enlace, pendientes de aprobación y saltados.
