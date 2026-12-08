// Cuenta la visita solo si la página se ha cargado de verdad en un navegador (los robots no ejecutan esto).
(function () {
  try {
    const q = new URLSearchParams(location.search);
    const body = JSON.stringify({ page: location.pathname, src: q.get('utm_source') || q.get('ref') || '', ref: document.referrer || '' });
    if (navigator.sendBeacon) navigator.sendBeacon('/api/visit', body);
    else fetch('/api/visit', { method: 'POST', body, keepalive: true });
  } catch (e) { /* nada */ }
})();
