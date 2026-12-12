// Visitas a la web, sin cookies ni datos personales: por día, origen y página.
// Solo cuentan las visitas de navegadores de verdad: cada página manda un aviso (/api/visit)
// cuando se carga. Los robots que piden el HTML sin ejecutarlo ya no inflan las cifras.
// Los «únicos» se cuentan con una huella de un solo día (IP + navegador + sal), que vive
// solo en memoria y se tira a medianoche; a la base de datos llegan únicamente los totales.
const crypto = require('crypto');
const { getDb } = require('../../core/db');

const FLUSH_MS = 60_000;
const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp\/|telegrambot|discordbot|headless|lighthouse|pingdom|uptime|curl|wget|python|node-fetch|axios|go-http/i;
const SKIP = /^\/(api|auth|ws|admin|health|img|js|fonts|map|\.well-known)(\/|$)/;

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
    // «/@juega…» (ha contestado su primera pregunta) se cuenta aparte de las visitas.
    const mark = page.startsWith('/@juega') ? `${print}${page}` : print;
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
    if (BOTS.test(ua)) return;
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    const page = String(b.page || '/').slice(0, 120);
    if (!page.startsWith('/') || SKIP.test(page)) return;
    const fake = {
      ip: req.ip,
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

module.exports = { createVisits, sourceOf, appOf };
