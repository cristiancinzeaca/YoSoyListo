// La dirección del visitante.
//
// En producción, el proxy de Railway la pone en X-Real-IP. X-Forwarded-For no sirve para esto: llega tal como
// lo manda quien hace la petición, así que cualquiera puede escribir en él la dirección que quiera
// (comprobado el 30-dic-2026: un aviso con una dirección de Meta escrita a mano en X-Forwarded-For se
// descartaba como robot, y los robots de Meta de verdad pasaban por personas).
//
// Sin X-Real-IP (en local y en las pruebas) queda lo de antes: req.ip en Express y, en una conexión de
// WebSocket (que no pasa por Express), el primer valor de X-Forwarded-For o la dirección del socket.
function clientIp(req) {
  const header = (name) => (typeof req.get === 'function' ? req.get(name) : req.headers && req.headers[name]);
  // Si llegan varios valores, vale el último: es el que añade el proxy.
  const real = String(header('x-real-ip') || '').split(',').pop().trim();
  if (real) return real;
  if (req.ip) return req.ip;
  const forwarded = String(header('x-forwarded-for') || '').split(',')[0].trim();
  return forwarded || (req.socket && req.socket.remoteAddress) || '';
}

module.exports = { clientIp };
