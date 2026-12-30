// La dirección del visitante.
//
// En producción, delante del sitio está el borde de Railway, que la pone en X-Real-IP (y sustituye lo que
// mande el visitante en esa cabecera y en X-Forwarded-For). req.ip no sirve: con `trust proxy 1` es la última
// dirección de X-Forwarded-For, y Railway manda dos, «visitante, borde», así que req.ip es la del borde, la
// misma para todos los que entran por él (visto el 30-dic-2026; por eso el filtro de robots de Meta no
// reconocía a nadie y los visitantes únicos y el límite de peticiones se contaban por borde).
//
// Sin X-Real-IP (en local y en las pruebas) queda lo de antes: req.ip en Express y, en una conexión de
// WebSocket (que no pasa por Express), la primera dirección de X-Forwarded-For o la del socket.
function clientIp(req) {
  const header = (name) => (typeof req.get === 'function' ? req.get(name) : req.headers && req.headers[name]);
  const real = String(header('x-real-ip') || '').trim();
  if (real) return real;
  if (req.ip) return req.ip;
  const forwarded = String(header('x-forwarded-for') || '').split(',')[0].trim();
  return forwarded || (req.socket && req.socket.remoteAddress) || '';
}

module.exports = { clientIp };
