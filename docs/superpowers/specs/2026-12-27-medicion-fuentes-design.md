# Medición por fuente: quién termina y quién vuelve (diseño corto)

Aprobado por Cristian el 27-dic-2026 («Da», 23:05). Texto completo del encargo y de la prueba de 7 días: documento
del plan, sección «Testul de 7 zile» (https://claude.ai/artifact/UR5xmrQShqoMV3qMZ2AySu).

## Para qué

Durante 7 días se va a medir cuánta gente nueva viene por el juego y cuánta vuelve por su cuenta, por fuente de
entrada (`fb_reto_pyr`, `fb_reto_syg`, `wa_reto`, `compartir`…). Hoy el sitio sabe cuántos visitan y cuántos
contestan la primera pregunta por fuente; no sabe cuántos terminan una partida ni cuántos vuelven otro día.

## Qué cambia (cuatro piezas)

1. **Partida terminada por fuente.** La página avisa una vez por sesión cuando termina una partida: `/@fin` y
   `/@fin/<modo>` (blitz, reto, conquista, pareja, duelo), con la misma fuente que el aviso `/@juega`. El panel
   muestra «Terminan» por fuente y por día.
2. **Fuente de la primera entrada en el perfil anónimo de invitado** (`players.first_src`) y **tabla de cohortes**
   en el panel (`GET /api/admin/cohorts`): por día de llegada y fuente, invitados nuevos, cuántos respondieron,
   terminaron, repitieron (dos partidas o más), volvieron al día siguiente y volvieron en los 7 días siguientes, y
   cuántos guardaron la cuenta.
3. **El robot de Meta no cuenta como visita** (por navegador declarado y por rangos de IP de Meta).
4. **Tras el Reto diario, en Android (navegador), sale la tarjeta de la app de Google Play**, como en Conquista y
   en los duelos.

## Reglas

- Sin cookies y sin datos personales: la tabla de cohortes no devuelve nombres ni correos.
- «Volver» = jugar una partida otro día: un Blitz o un Reto con al menos una pregunta contestada, o una partida
  online terminada. (Al ejecutar se vio que Blitz arranca solo al abrir la página, así que «empezar» no bastaba:
  una sesión sin respuestas no cuenta ni como partida, ni como terminada, ni como vuelta.) El día siguiente solo se
  da por leído cuando ese día ha pasado entero (hora de Madrid); hasta entonces el dato es «sin dato», no cero.
- Una cuenta creada sola no es un jugador: «nuevos» son perfiles; «respondieron» y «terminaron» son los que jugaron.
- Nada de lo que ya devuelve `/api/admin/stats` cambia de nombre ni desaparece (lo leen tareas programadas).
- Límites conocidos, que se aceptan: una persona en dos móviles cuenta dos veces; volver desde otro navegador no se
  ve; en Conquista solo quedan en la base las partidas terminadas.

## Fuera de alcance

Las cuentas que crean los robots al abrir `/portal`, el enlace de reto de Blitz con las mismas preguntas y el arreglo
de `https://yosoylisto.es` (sin www) van aparte.
