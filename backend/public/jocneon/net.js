// Fiesta Neón — conexión WebSocket mínima (mensajes JSON con campo "t")
function neonSocket() {
  const listeners = {};
  const queue = [];
  const ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/jocneon/ws');
  const fire = (t, m) => (listeners[t] || []).forEach((f) => f(m));
  ws.onopen = () => { queue.splice(0).forEach((s) => ws.send(s)); fire('open'); };
  ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch { return; } fire(m.t, m); };
  ws.onclose = () => fire('close');
  return {
    on(t, f) { (listeners[t] = listeners[t] || []).push(f); },
    send(o) { const s = JSON.stringify(o); if (ws.readyState === 1) ws.send(s); else if (ws.readyState === 0) queue.push(s); },
    // para el movimiento: si la red va atascada, se descarta en vez de acumular retraso
    volatile(o) { if (ws.readyState === 1 && ws.bufferedAmount < 4000) ws.send(JSON.stringify(o)); },
  };
}
