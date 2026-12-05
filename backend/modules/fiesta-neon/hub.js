// Fiesta Neón (/jocneon): juegos de fiesta en la tele con el móvil como mando.
// Módulo independiente: su propio WebSocket en /jocneon/ws, salas en memoria, sin base de datos.
const crypto = require('crypto');
const { WebSocketServer, WebSocket } = require('ws');
const QRCode = require('qrcode');

const WS_PATH = '/jocneon/ws';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const COLORS = ['#ff2bd6', '#22e4ff', '#b6ff3b', '#ffb020'];
const MAX_PLAYERS = 4;
const MAX_ROOMS = 300;
const ROOM_MAX_AGE_MS = 6 * 3600_000;

function attachFiestaNeon() {
  const wss = new WebSocketServer({ noServer: true, maxPayload: 1024 });
  const rooms = new Map(); // código → { host: conn, players: Map(id → conn), createdAt }

  const send = (conn, msg) => { if (conn && conn.ws.readyState === WebSocket.OPEN) conn.ws.send(JSON.stringify(msg)); };

  function newCode() {
    for (;;) {
      let c = '';
      for (let i = 0; i < 4; i++) c += CODE_CHARS[crypto.randomInt(CODE_CHARS.length)];
      if (!rooms.has(c)) return c;
    }
  }

  function playerList(room) {
    return [...room.players.values()].map((c) => ({ id: c.id, name: c.name, color: c.color, slot: c.slot }));
  }

  function baseUrl(req) {
    if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/+$/, '');
    const proto = String(req.headers['x-forwarded-proto'] || 'http').split(',')[0].trim();
    return `${proto}://${req.headers.host}`;
  }

  async function onMessage(conn, msg) {
    const room = conn.code ? rooms.get(conn.code) : null;
    switch (msg.t) {
      case 'create': {
        if (conn.role) return;
        if (rooms.size >= MAX_ROOMS) return send(conn, { t: 'error', error: 'Servidor lleno, prueba en un rato' });
        const code = newCode();
        rooms.set(code, { host: conn, players: new Map(), createdAt: Date.now() });
        conn.role = 'host'; conn.code = code;
        const url = `${baseUrl(conn.req)}/jocneon/m?sala=${code}`;
        const qr = await QRCode.toDataURL(url, { margin: 1, width: 320, color: { dark: '#0a0014', light: '#ffffff' } });
        return send(conn, { t: 'created', code, url, qr });
      }
      case 'join': {
        if (conn.role) return;
        const code = String(msg.code || '').toUpperCase().trim();
        const r = rooms.get(code);
        if (!r) return send(conn, { t: 'error', error: 'Sala no encontrada' });
        if (r.players.size >= MAX_PLAYERS) return send(conn, { t: 'error', error: 'Sala llena (máx. 4)' });
        const used = new Set([...r.players.values()].map((p) => p.slot));
        conn.slot = [0, 1, 2, 3].find((s) => !used.has(s));
        conn.color = COLORS[conn.slot];
        conn.name = String(msg.name || 'Jugador').replace(/[<>]/g, '').trim().slice(0, 12) || 'Jugador';
        conn.role = 'player'; conn.code = code;
        r.players.set(conn.id, conn);
        send(conn, { t: 'joined', name: conn.name, color: conn.color, slot: conn.slot });
        return send(r.host, { t: 'players', list: playerList(r) });
      }
      case 'm':
      case 'btn': {
        if (conn.role !== 'player' || !room) return;
        // el movimiento es "volátil": si la tele va retrasada, se descarta en vez de acumular
        if (msg.t === 'm' && room.host.ws.bufferedAmount > 16_000) return;
        return send(room.host, { t: msg.t, id: conn.id, d: msg.d });
      }
      case 'toPlayer': {
        if (conn.role !== 'host' || !room) return;
        return send(room.players.get(msg.id), { t: 'host', msg: msg.msg });
      }
      case 'toAll': {
        if (conn.role !== 'host' || !room) return;
        room.players.forEach((p) => send(p, { t: 'host', msg: msg.msg }));
        return;
      }
    }
  }

  function onClose(conn) {
    const room = conn.code ? rooms.get(conn.code) : null;
    if (!room) return;
    if (conn.role === 'host' && room.host === conn) {
      room.players.forEach((p) => send(p, { t: 'host', msg: { type: 'closed' } }));
      rooms.delete(conn.code);
    } else if (conn.role === 'player') {
      room.players.delete(conn.id);
      send(room.host, { t: 'players', list: playerList(room) });
    }
  }

  wss.on('connection', (ws, req) => {
    const conn = { ws, req, id: crypto.randomUUID().slice(0, 8), alive: true };
    ws.on('pong', () => { conn.alive = true; });
    ws.on('message', (raw) => {
      let msg;
      try { msg = JSON.parse(raw); } catch { return; }
      if (!msg || typeof msg.t !== 'string') return;
      onMessage(conn, msg).catch((e) => console.error('[fiesta-neon]', e.message));
    });
    ws.on('close', () => onClose(conn));
    ws.on('error', () => {});
  });

  // Ping cada 25 s (el proxy de Railway corta las conexiones calladas) y limpieza de salas viejas.
  const timer = setInterval(() => {
    wss.clients.forEach((ws) => ws.ping());
    const now = Date.now();
    rooms.forEach((r, code) => { if (now - r.createdAt > ROOM_MAX_AGE_MS) { r.host.ws.close(); rooms.delete(code); } });
  }, 25_000);
  timer.unref();

  return {
    handles: (req) => (req.url || '').split('?')[0] === WS_PATH,
    handleUpgrade: (req, socket, head) => wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, req)),
    stats: () => ({ rooms: rooms.size }),
    close: () => { clearInterval(timer); wss.clients.forEach((ws) => ws.close()); wss.close(); },
  };
}

module.exports = { attachFiestaNeon, WS_PATH };
