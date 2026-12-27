// Cuenta la visita solo si la página se ha cargado de verdad en un navegador (los robots no ejecutan esto).
// Además guarda de dónde vino en la primera página de la sesión y avisa (una vez por sesión y modo)
// cuando contesta su primera pregunta («/@juega») y cuando termina una partida («/@fin»), para ver en el
// panel cuántos juegan y cuántos terminan según el origen.
(function () {
  const ss = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* nada */ } },
  };
  const send = (body) => {
    try {
      const b = JSON.stringify(body);
      if (navigator.sendBeacon) navigator.sendBeacon('/api/visit', b);
      else fetch('/api/visit', { method: 'POST', body: b, keepalive: true });
    } catch (e) { /* nada */ }
  };
  const q = new URLSearchParams(location.search);
  const src = q.get('utm_source') || q.get('ref') || '';
  const ref = document.referrer || '';
  const external = ref && ref.indexOf(location.host) === -1;
  const here = { src, ref: external ? ref : '' };
  if (!ss.get('ysl_origin') || src || external) ss.set('ysl_origin', JSON.stringify(here));
  send({ page: location.pathname, src, ref });

  // El origen de la sesión; si el navegador no deja guardarlo, el de esta página.
  function origin() {
    try {
      const o = JSON.parse(ss.get('ysl_origin') || 'null');
      if (o) return o;
    } catch (e) { /* nada */ }
    return here;
  }

  // Una marca por sesión («/@juega», «/@fin») y otra por sesión y modo («/@juega/blitz», «/@fin/reto»…).
  function mark(key, page, mode) {
    if (ss.get(key + '_' + mode)) return;
    ss.set(key + '_' + mode, '1');
    const o = origin();
    if (!ss.get(key)) { ss.set(key, '1'); send({ page, src: o.src || '', ref: o.ref || '' }); }
    send({ page: page + '/' + mode, src: o.src || '', ref: o.ref || '' });
  }
  // Modos jugados en esta página (por si el navegador no deja guardar nada en la sesión).
  const playedHere = {};
  const played = (mode) => { playedHere[mode] = true; mark('ysl_played', '/@juega', mode); };
  // Terminar solo cuenta si antes contestó algo en ese modo: dejar correr el reloj no es jugar.
  const finished = (mode) => { if (playedHere[mode] || ss.get('ysl_played_' + mode)) mark('ysl_fin', '/@fin', mode); };
  window.YSLPlayed = played;
  window.YSLFinished = finished;

  // Juegos por socket (Conquista, Pareja +18, Duelos): la primera respuesta se ve al enviarla
  // y el final de la partida, al recibirlo.
  const cqMode = () => (location.pathname.indexOf('/pareja') === 0 ? 'pareja' : 'conquista');
  try {
    const orig = WebSocket.prototype.send;
    WebSocket.prototype.send = function (data) {
      try {
        if (!this.__yslFin) {
          this.__yslFin = true;
          this.addEventListener('message', (e) => {
            try {
              if (typeof e.data !== 'string' || e.data.indexOf('"end"') === -1) return;
              const m = JSON.parse(e.data);
              if (m.t === 'cq_state' && m.phase === 'end') finished(cqMode());
              else if (m.t === 'end') finished('duelo');
            } catch (err) { /* nada */ }
          });
        }
        if (typeof data === 'string' && data.indexOf('"t"') !== -1) {
          const t = JSON.parse(data).t;
          if (t === 'cq_guess' || t === 'cq_choice') played(cqMode());
          else if (t === 'answer') played('duelo');
        }
      } catch (e) { /* nada */ }
      return orig.apply(this, arguments);
    };
  } catch (e) { /* nada */ }
})();
