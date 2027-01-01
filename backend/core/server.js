const http = require('http');
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const { errorHandler } = require('./http');
const { getDb } = require('./db');
const { migrate } = require('./migrate');
const questionsRoutes = require('../modules/questions/routes');
const blitzRoutes = require('../modules/game-blitz/routes');
const playersRoutes = require('../modules/players/routes');
const shopRoutes = require('../modules/shop/routes');
const authRoutes = require('../modules/auth/routes');
const countriesRoutes = require('../modules/countries/routes');
const chatRoutes = require('../modules/chat/routes');
const heroesRoutes = require('../modules/heroes/routes');
const campaignRoutes = require('../modules/campaign/routes');
const dailyRoutes = require('../modules/daily/routes');
const weeklyRoutes = require('../modules/weekly/routes');
const adminRoutes = require('../modules/admin/routes');
const feedbackRoutes = require('../modules/feedback/routes');
const adsRoutes = require('../modules/ads/routes');
const live = require('./live');
const weekly = require('../modules/weekly/service');
const chat = require('../modules/chat/service');
const seoPages = require('../modules/seo/pages');
const actualidad = require('../modules/seo/actualidad');
const { parejaPage } = require('../modules/adult/page');
const { attachMultiplayer } = require('../modules/multiplayer/hub');
const { attachFiestaNeon } = require('../modules/fiesta-neon/hub');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const isProduction = process.env.NODE_ENV === 'production' || !!process.env.RAILWAY_ENVIRONMENT;

// Páginas que queremos que Google indexe.
// Fecha de la última versión desplegada (las preguntas cambian con cada despliegue).
const SITEMAP_LASTMOD = new Date().toISOString().slice(0, 10);
const SITEMAP_PAGES = ['/', '/reto', '/conquista', '/mundo', '/campana', '/privacidad', ...seoPages.SEO_PATHS, ...actualidad.paths()];

function baseUrl(req) {
  if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/+$/, '');
  return `${req.protocol}://${req.get('host')}`;
}

// Huellas de la app de Android: clave de subida y clave de firma de Google Play.
const ANDROID_CERTS = [
  '9E:17:3E:1F:DB:E9:70:E7:B2:B9:DA:12:ED:E3:F6:E3:8B:77:51:31:03:1E:7C:16:F1:5E:CD:41:92:A4:A0:02',
  '20:C1:07:97:0A:45:15:51:48:F9:13:67:D3:2E:11:FA:81:4F:0C:D2:7A:E5:4F:FF:23:A1:E6:16:AF:27:10:C3',
];

const { createVisits } = require('../modules/visits');

const isPortalPath = (p) => p === '/portal' || p.startsWith('/portal/');

function createApp() {
  const app = express();
  app.disable('x-powered-by');
  // Railway pone un proxy delante: con esto req.protocol y req.hostname son los de la petición original.
  // Ojo: req.ip NO es la dirección del visitante, sino la del borde de Railway (la última de X-Forwarded-For).
  // Para la del visitante está clientIp(req), en core/clientIp.js.
  app.set('trust proxy', 1);

  // Las páginas de /portal se pueden meter en un iframe (CrazyGames y otros portales de juegos);
  // el resto de la web, no.
  const securityHeaders = (frameAncestors) =>
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'"],
          imgSrc: ["'self'", 'data:'],
          fontSrc: ["'self'"],
          connectSrc: ["'self'", (req) => `wss://${req.get('host')}`, (req) => `ws://${req.get('host')}`],
          objectSrc: ["'none'"],
          frameAncestors,
          baseUri: ["'self'"],
          formAction: ["'self'"],
          upgradeInsecureRequests: isProduction ? [] : null,
        },
      },
      // Sin X-Frame-Options en las páginas de portal (la CSP manda).
      frameguard: frameAncestors[0] === "'none'" ? { action: 'sameorigin' } : false,
      // El panel de administración se puede abrir desde otro sitio (o desde un archivo).
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    });
  const strictHeaders = securityHeaders(["'none'"]);
  const portalHeaders = securityHeaders(["'self'", 'https:']);
  app.use((req, res, next) => (isPortalPath(req.path) ? portalHeaders : strictHeaders)(req, res, next));
  app.use(compression());
  app.use('/api', cors());
  app.use(express.json({ limit: '1mb' }));
  app.post('/api/visit', express.text({ type: '*/*', limit: '2kb' }), (req, res) => {
    if (typeof req.body === 'string') {
      try { req.body = JSON.parse(req.body); } catch { req.body = {}; }
    }
    app.visits.beacon(req, res);
  });

  // Con dominio propio, la dirección antigua de Railway manda a la nueva (una sola copia para Google).
  app.use((req, res, next) => {
    const target = process.env.PUBLIC_URL ? process.env.PUBLIC_URL.replace(/\/+$/, '') : '';
    const host = (req.get('host') || '').toLowerCase();
    if (!target || !host.endsWith('.up.railway.app') || target.includes(host)) return next();
    if ((req.method !== 'GET' && req.method !== 'HEAD') || req.path === '/health' || req.path.startsWith('/api/')) return next();
    res.redirect(301, target + req.originalUrl);
  });

  // Contador de visitas (sin cookies): por día, origen y página.
  app.visits = createVisits();

  app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'yosoylisto-backend' });
  });

  app.use('/api/questions', questionsRoutes);
  app.use('/api/blitz', blitzRoutes);
  app.use('/api/players', playersRoutes);
  app.use('/api/shop', shopRoutes);
  app.use('/api/auth', authRoutes.api);
  app.use('/api/countries', countriesRoutes);
  app.use('/api/chat', chatRoutes);
  app.use('/api/heroes', heroesRoutes);
  app.use('/api/campaign', campaignRoutes);
  app.use('/api/daily', dailyRoutes);
  app.use('/api/weekly', weeklyRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/feedback', feedbackRoutes);
  app.use('/api/ads', adsRoutes);
  app.use('/api', (req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));

  app.use('/auth', authRoutes.pages);

  // App de Android (Trusted Web Activity): Google comprueba aquí que la app es nuestra.
  // Huellas SHA-256 de las firmas: la clave de subida y, cuando la haya, la de Google Play (ANDROID_CERT_SHA256, separadas por comas).
  app.get('/.well-known/assetlinks.json', (req, res) => {
    const prints = [...ANDROID_CERTS, ...String(process.env.ANDROID_CERT_SHA256 || '').split(',')]
      .map((x) => x.trim().toUpperCase())
      .filter((x) => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(x));
    res.set('Cache-Control', 'public, max-age=3600').json([
      {
        relation: ['delegate_permission/common.handle_all_urls'],
        target: { namespace: 'android_app', package_name: 'es.yosoylisto.app', sha256_cert_fingerprints: [...new Set(prints)] },
      },
    ]);
  });

  // Vendedores autorizados de anuncios (AdMob comprueba este archivo en el dominio de la app).
  app.get('/app-ads.txt', (req, res) => {
    res.type('text/plain').send('google.com, pub-4939350623141875, DIRECT, f08c47fec0942fa0\n');
  });

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(
      ['User-agent: *', 'Disallow: /admin/', 'Disallow: /api/', 'Disallow: /pareja', 'Disallow: /auth/', 'Disallow: /volver-app', 'Disallow: /portal', '', `Sitemap: ${baseUrl(req)}/sitemap.xml`, ''].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const base = baseUrl(req);
    const lastmod = SITEMAP_LASTMOD;
    const urls = SITEMAP_PAGES.map((p) => `  <url><loc>${base}${p}</loc><lastmod>${p.startsWith('/test-') ? new Date().toISOString().slice(0, 10) : actualidad.lastmodOf(p) || lastmod}</lastmod></url>`).join('\n');
    res
      .type('application/xml')
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  });

  // Preguntas con respuestas (para Google).
  app.get('/preguntas', (req, res) => {
    res.set('Cache-Control', 'public, max-age=3600').type('html').send(seoPages.indexPage(baseUrl(req)));
  });
  app.get('/preguntas/:cat', (req, res, next) => {
    if (!seoPages.exists(req.params.cat)) return next();
    res.set('Cache-Control', 'public, max-age=3600').type('html').send(seoPages.categoryPage(baseUrl(req), req.params.cat));
  });

  // Trivial online con amigos: las tres formas de jugar con amigos.
  app.get(seoPages.FRIENDS_PATH, (req, res) => {
    res.set('Cache-Control', 'public, max-age=3600').type('html').send(seoPages.friendsPage(baseUrl(req)));
  });

  // Actualidad: tests sobre temas que son noticia.
  app.get('/actualidad', (req, res) => {
    res.set('Cache-Control', 'public, max-age=1800').type('html').send(actualidad.indexPage(baseUrl(req)));
  });
  app.get('/actualidad/:slug', (req, res, next) => {
    if (!actualidad.bySlug(req.params.slug)) return next();
    res.set('Cache-Control', 'public, max-age=3600').type('html').send(actualidad.articlePage(baseUrl(req), req.params.slug));
  });

  // Test interactivo de cultura general (por categoría opcional).
  app.get(['/test-de-cultura-general', '/test-de-cultura-general/:cat'], (req, res, next) => {
    const cat = req.params.cat || '';
    if (!(cat in seoPages.TEST_CATS)) return next();
    const seed = typeof req.query.s === 'string' ? req.query.s.replace(/[^a-z0-9]/gi, '').slice(0, 20) : '';
    res.set('Cache-Control', seed ? 'no-store' : 'public, max-age=600').type('html').send(seoPages.testPage(baseUrl(req), cat, seed));
  });

  // Versión para portales de juegos (CrazyGames): menú propio y la Conquista dentro de un iframe.
  app.get(['/portal', '/portal/'], (req, res) => {
    res.set('Cache-Control', 'no-cache').sendFile(path.join(PUBLIC_DIR, 'portal.html'));
  });
  app.get('/portal/conquista', (req, res) => {
    res.set('Cache-Control', 'no-cache').sendFile(path.join(PUBLIC_DIR, 'conquista.html'));
  });

  // Duelos y salas usan la misma página; el código de sala va en ?c=XXXXX.
  app.get('/conquista', (req, res) => {
    res.set('Cache-Control', 'no-cache').sendFile(path.join(PUBLIC_DIR, 'conquista.html'));
  });
  // La variante para dos con preguntas +18: la misma página con sus pantallas rellenas (modules/adult/page.js).
  app.get('/pareja', (req, res) => {
    res.set('Cache-Control', 'no-cache').type('html').send(parejaPage(PUBLIC_DIR));
  });

  app.get(['/duelo', '/sala'], (req, res) => {
    res.set('Cache-Control', 'no-cache').sendFile(path.join(PUBLIC_DIR, 'online.html'));
  });

  // Fiesta Neón: la tele abre /jocneon/ y los móviles /jocneon/m (mando).
  app.get('/jocneon/m', (req, res) => {
    res.set('Cache-Control', 'no-cache').sendFile(path.join(PUBLIC_DIR, 'jocneon', 'mando.html'));
  });

  // Web pública del juego (carpeta public/).
  app.use(
    express.static(PUBLIC_DIR, {
      extensions: ['html'],
      maxAge: '1h',
      setHeaders(res, filePath) {
        // El HTML siempre fresco, para que los cambios se vean al momento.
        if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
        if (filePath.endsWith('.woff2')) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        // Imágenes y sonidos: una semana (si se cambia una, se sube con otro nombre).
        else if (/\.(webp|png|jpe?g|svg|gif|mp3|ogg)$/i.test(filePath)) res.setHeader('Cache-Control', 'public, max-age=604800');
      },
    })
  );

  app.use((req, res) => {
    res.status(404).sendFile(path.join(PUBLIC_DIR, '404.html'));
  });

  app.use(errorHandler);
  return app;
}

// Servidor HTTP + partidas en red por WebSocket en el mismo puerto.
function createServer(deps) {
  const app = createApp();
  const server = http.createServer(app);
  server.visits = app.visits;
  // Fiesta Neón tiene su propio WebSocket (/jocneon/ws). Se atiende antes que el de /ws,
  // que rechazaría cualquier otra ruta.
  const fiestaNeon = attachFiestaNeon();
  server.fiestaNeon = fiestaNeon;
  const emit = server.emit;
  server.emit = function (event, req, socket, head) {
    if (event === 'upgrade' && fiestaNeon.handles(req)) {
      fiestaNeon.handleUpgrade(req, socket, head);
      return true;
    }
    return emit.apply(this, arguments);
  };
  const multiplayer = attachMultiplayer(server, deps);
  server.multiplayer = multiplayer;
  live.setStats(multiplayer.stats);
  return server;
}

if (require.main === module) {
  if (!process.env.ADMIN_KEY) console.warn('⚠️  Falta la variable ADMIN_KEY: el panel de administración no funcionará');
  if (!process.env.DATABASE_URL && !(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY)) {
    console.warn('⚠️  Falta la base de datos: añade DATABASE_URL (o SUPABASE_URL y SUPABASE_SERVICE_KEY)');
  }
  const port = Number(process.env.PORT) || 3000;
  const server = createServer();

  (async () => {
    // Con PostgreSQL directo, las tablas y las preguntas se crean solas al arrancar.
    if (process.env.DATABASE_URL) {
      try {
        const total = await migrate(getDb().pool);
        console.log(`Base de datos lista: ${total} preguntas`);
        // Los mensajes viejos del chat se borran solos (cada 6 horas).
        chat.prune();
        setInterval(() => chat.prune(), 6 * 3600_000).unref();
        // Premios de la liga semanal: se comprueba al arrancar y cada hora.
        const settle = () => weekly.settle().catch((e) => console.error('[liga] reparto', e.message));
        settle();
        setInterval(settle, 3600_000).unref();
      } catch (err) {
        console.error('❌ No se pudo preparar la base de datos:', err.message);
      }
    }
    server.listen(port, () => {
      console.log(`Yo Soy Listo escuchando en el puerto ${port}`);
    });
  })();

  // Railway manda SIGTERM al desplegar una versión nueva: cerramos con orden.
  const shutdown = (signal) => {
    console.log(`${signal} recibido, cerrando...`);
    server.multiplayer.close();
    server.fiestaNeon.close();
    server.visits.flush().catch(() => {});
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 10_000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

module.exports = { createApp, createServer };
