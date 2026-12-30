// Visitas a la web, sin cookies ni datos personales: por día, origen y página.
// Solo cuentan las visitas de navegadores de verdad: cada página manda un aviso (/api/visit)
// cuando se carga. Los robots que piden el HTML sin ejecutarlo ya no inflan las cifras.
// Los «únicos» se cuentan con una huella de un solo día (IP + navegador + sal), que vive
// solo en memoria y se tira a medianoche; a la base de datos llegan únicamente los totales.
const crypto = require('crypto');
const { getDb } = require('../../core/db');
const { clientIp } = require('../../core/clientIp');

const FLUSH_MS = 60_000;
const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp\/|telegrambot|discordbot|headless|lighthouse|pingdom|uptime|curl|wget|python|node-fetch|axios|go-http/i;
const SKIP = /^\/(api|auth|ws|admin|health|img|js|fonts|map|\.well-known)(\/|$)/;

// Redes de Meta (AS32934). Su robot también entra con un navegador normal, sin nombre de robot,
// así que no basta con mirar el navegador: sus avisos se descartan por la IP.
const META_V4 = [
  ['31.13.24.0', 21], ['31.13.64.0', 18], ['45.64.40.0', 22], ['66.220.144.0', 20], ['69.63.176.0', 20],
  ['69.171.224.0', 19], ['74.119.76.0', 22], ['102.132.96.0', 20], ['103.4.96.0', 22], ['129.134.0.0', 16],
  ['157.240.0.0', 16], ['173.252.64.0', 18], ['179.60.192.0', 22], ['185.60.216.0', 22], ['204.15.20.0', 22],
].map(([base, bits]) => [ip4(base), (~0 << (32 - bits)) >>> 0]);

function ip4(text) {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(text);
  if (!m) return null;
  const parts = m.slice(1).map(Number);
  if (parts.some((n) => n > 255)) return null;
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}

function isMetaIp(ip) {
  const text = String(ip || '').toLowerCase();
  if (text.startsWith('2a03:2880:')) return true;
  const n = ip4(text.replace(/^::ffff:/, ''));
  if (n === null) return false;
  return META_V4.some(([base, mask]) => ((n & mask) >>> 0) === base);
}

// De dónde viene: ?utm_source=… (o ?ref=…) manda; si no, la web que le ha traído.
const HOSTS = [
  [/tiktok|musical\.ly|bytedance/, 'tiktok'],
  [/(^|\.)google\./, 'google'],
  [/bing\.com|duckduckgo|yahoo|ecosia|qwant/, 'buscadores'],
  [/instagram/, 'instagram'],
  [/facebook|fb\.com|fb\.me/, 'facebook'],
  [/whatsapp|wa\.me/, 'whatsapp'],
  [/(^|\.)t\.co$|twitter|x\.com/, 'x'],
  [/reddit/, 'reddit'],
  [/youtube|youtu\.be/, 'youtube'],
  [/crazygames/, 'crazygames'],
  [/gamedistribution|gamemonetize|html5\.gamedistribution/, 'gamedistribution'],
  [/itch\.(io|zone)/, 'itch'],
  [/android-app:\/\/es\.yosoylisto|^es\.yosoylisto\.app/, 'android'],
];

// Navegadores internos de las apps (no mandan referer): TikTok, Instagram, Facebook.
function appOf(ua) {
  if (/musical_ly|TikTok|BytedanceWebview|trill_/i.test(ua)) return 'tiktok';
  if (/Instagram/i.test(ua)) return 'instagram';
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return 'facebook';
  return '';
}

function sourceOf(req) {
  const tag = String(req.query.utm_source || req.query.ref || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 20);
  if (tag) return tag;
  const ref = req.get('referer') || '';
  if (!ref || /yosoylisto/.test(ref)) {
    const app = appOf(req.get('user-agent') || '');
    if (app) return app;
  }
  if (!ref) return 'directo';
  let host = ref;
  try {
    host = new URL(ref).hostname.toLowerCase();
  } catch {
    // referer raro (android-app://…): se mira tal cual
  }
  if (host && host === (req.hostname || '').toLowerCase()) return 'interno';
  if (/yosoylisto/.test(host) && !/android/.test(ref)) return 'interno';
  for (const [re, name] of HOSTS) if (re.test(host) || re.test(ref)) return name;
  return 'otros';
}

// La fuente de quien llega, a partir de lo que manda la página ({ src, ref }) y de su petición.
// «robot» si es un robot (por navegador declarado o por las redes de Meta), «android» dentro de la app
// de Android y, si no, lo mismo que sourceOf.
function originOf({ src, ref, ua, ip, hostname } = {}) {
  const agent = String(ua || '');
  if (BOTS.test(agent) || isMetaIp(ip)) return 'robot';
  if (/YoSoyListoApp/.test(agent)) return 'android';
  const referer = typeof ref === 'string' ? ref.slice(0, 300) : '';
  return sourceOf({
    hostname,
    query: { utm_source: typeof src === 'string' ? src : '' },
    get: (k) => (k.toLowerCase() === 'referer' ? referer : k.toLowerCase() === 'user-agent' ? agent : ''),
  });
}

function pageOf(path) {
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return path.slice(0, 60) || '/';
}

function createVisits({ flushMs = FLUSH_MS } = {}) {
  let buffer = new Map();
  let day = null;
  let seen = new Set();
  let salt = crypto.randomBytes(16);

  const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });

  function record(req) {
    const d = today();
    if (d !== day) {
      day = d;
      seen = new Set();
      salt = crypto.randomBytes(16);
    }
    const source = sourceOf(req);
    const page = pageOf(req.path);
    const print = crypto.createHash('sha256').update(salt).update(req.ip || '').update(req.get('user-agent') || '').digest('base64').slice(0, 16);
    // Las marcas «/@…» (/@juega: ha contestado su primera pregunta; /@fin: ha terminado una partida)
    // se cuentan aparte de las visitas: una vez por visitante y marca.
    const mark = page.startsWith('/@') ? `${print}${page}` : print;
    const unique = !seen.has(mark);
    if (unique) seen.add(mark);
    const key = `${d}|${source}|${page}`;
    const row = buffer.get(key) || { day: d, source, page, views: 0, uniques: 0 };
    row.views++;
    if (unique) row.uniques++;
    buffer.set(key, row);
  }

  // Aviso desde la página: { page, src, ref } → se cuenta con la IP y el navegador de la petición.
  function beacon(req, res) {
    res.status(204).end();
    const ua = req.get('user-agent') || '';
    const ip = clientIp(req);
    if (BOTS.test(ua) || isMetaIp(ip)) return;
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    const page = String(b.page || '/').slice(0, 120);
    if (!page.startsWith('/') || SKIP.test(page)) return;
    const fake = {
      ip,
      path: page,
      hostname: req.hostname,
      query: { utm_source: typeof b.src === 'string' ? b.src : '' },
      get: (k) => (k.toLowerCase() === 'referer' ? String(b.ref || '').slice(0, 300) : req.get(k)),
    };
    try {
      record(fake);
    } catch (err) {
      console.error('[visitas]', err.message);
    }
  }

  async function flush() {
    if (!buffer.size) return;
    const rows = [...buffer.values()];
    buffer = new Map();
    const { error } = await getDb().rpc('count_visits', { p_rows: JSON.stringify(rows) });
    if (error) console.error('[visitas] guardar', error.message);
  }

  const timer = setInterval(() => flush().catch((e) => console.error('[visitas]', e.message)), flushMs);
  timer.unref();

  return { beacon, flush, close: () => clearInterval(timer), _peek: () => [...buffer.values()] };
}

module.exports = { createVisits, sourceOf, originOf, appOf, isMetaIp };
