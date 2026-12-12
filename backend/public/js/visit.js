// Cuenta la visita solo si la página se ha cargado de verdad en un navegador (los robots no ejecutan esto).
// Además guarda de dónde vino en la primera página de la sesión y avisa (una vez por sesión y modo)
// cuando contesta su primera pregunta, para ver en el panel cuántos juegan según el origen.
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
  if (!ss.get('ysl_origin') || src || external) ss.set('ysl_origin', JSON.stringify({ src, ref: external ? ref : '' }));
  send({ page: location.pathname, src, ref });

  function played(mode) {
    if (ss.get('ysl_played_' + mode)) return;
    ss.set('ysl_played_' + mode, '1');
    let o = {};
    try { o = JSON.parse(ss.get('ysl_origin') || '{}'); } catch (e) { /* nada */ }
    if (!ss.get('ysl_played')) { ss.set('ysl_played', '1'); send({ page: '/@juega', src: o.src || '', ref: o.ref || '' }); }
    send({ page: '/@juega/' + mode, src: o.src || '', ref: o.ref || '' });
  }
  window.YSLPlayed = played;

  // Primera respuesta en los juegos por socket (Conquista, Pareja +18, Duelos).
  try {
    const orig = WebSocket.prototype.send;
    WebSocket.prototype.send = function (data) {
      try {
        if (typeof data === 'string' && data.indexOf('"t"') !== -1) {
          const t = JSON.parse(data).t;
          if (t === 'cq_guess' || t === 'cq_choice') played(location.pathname.indexOf('/pareja') === 0 ? 'pareja' : 'conquista');
          else if (t === 'answer') played('duelo');
        }
      } catch (e) { /* nada */ }
      return orig.apply(this, arguments);
    };
  } catch (e) { /* nada */ }
})();
