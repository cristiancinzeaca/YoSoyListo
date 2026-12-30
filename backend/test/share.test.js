const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../core/server');
const { setDbForTests } = require('../core/db');
const { createFakeDb } = require('./fakeDb');

const SITE = 'https://www.yosoylisto.es';

let server;
let base;
test.before(async () => {
  setDbForTests(createFakeDb());
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => server.close());

const html = async (p) => {
  const res = await fetch(base + p);
  assert.equal(res.status, 200, p);
  return res.text();
};
const meta = (doc, prop) => (doc.match(new RegExp(`<meta property="${prop}" content="([^"]*)"`)) || [])[1];

// Lo que enseñan Facebook y WhatsApp cuando alguien pega el enlace (p. ej. la invitación al Reto diario).
test('enlaces compartidos: /reto, /mundo y /campana llevan título, descripción e imagen', async () => {
  for (const p of ['/reto', '/mundo', '/campana']) {
    const doc = await html(p);
    const title = doc.match(/<title>([^<]*)<\/title>/)[1];
    const description = doc.match(/<meta name="description" content="([^"]*)"/)[1];
    assert.equal(meta(doc, 'og:title'), title, p);
    assert.equal(meta(doc, 'og:description'), description, p);
    assert.equal(meta(doc, 'og:image'), `${SITE}/img/og-image.jpg`, p);
    assert.equal(meta(doc, 'og:url'), SITE + p, p);
    assert.ok(doc.includes(`<link rel="canonical" href="${SITE}${p}">`), `${p}: dirección canónica`);
    assert.ok(doc.includes('<meta name="twitter:card" content="summary_large_image">'), `${p}: tarjeta grande`);
  }
  const img = await fetch(`${base}/img/og-image.jpg`);
  assert.equal(img.status, 200, 'la imagen existe');
});

test('Conquista: la imagen para compartir es una dirección completa y la página dice cuál es la suya', async () => {
  const doc = await html('/conquista');
  assert.equal(meta(doc, 'og:image'), `${SITE}/img/og-image.jpg`);
  assert.equal(meta(doc, 'og:url'), `${SITE}/conquista`);
  assert.ok(doc.includes(`<link rel="canonical" href="${SITE}/conquista">`));
});

const ADULTO = [/sexual/i, /mayores de edad/i, /en pareja/i, /tu pareja/i, /mi pareja/i, /18\+|\+18/];
const PANTALLAS = ['s-x18-gate', 's-x18-warn', 's-x18-menu', 's-x18-wait'];

test('Conquista: la página general no lleva el texto del modo +18', async () => {
  for (const p of ['/conquista', '/conquista.html', '/portal/conquista']) {
    const doc = await html(p);
    for (const re of ADULTO) assert.equal(re.test(doc), false, `${p}: ${re}`);
    // Las pantallas siguen ahí, vacías: el juego las recorre todas al cambiar de pantalla.
    for (const id of PANTALLAS) assert.match(doc, new RegExp(`<section id="${id}"[^>]*hidden></section>`), `${p}: ${id}`);
    assert.ok(doc.includes('Conquista con amigos'), `${p}: la sala de amigos sigue`);
  }
});

test('/pareja: conserva sus pantallas +18 y no se presenta como /conquista', async () => {
  const doc = await html('/pareja');
  for (const txt of ['contenido sexual explícito', 'Tengo más de 18 años, entrar', 'Con mi pareja (código privado)', 'Esperando a tu pareja…']) {
    assert.ok(doc.includes(txt), txt);
  }
  for (const id of ['x18-accept', 'x18-private', 'x18-random', 'x18-join', 'x18-code', 'x18-mycode', 'x18-share', 'x18-bot', 'x18-cancel']) {
    assert.ok(doc.includes(`id="${id}"`), id);
  }
  for (const id of PANTALLAS) assert.equal(doc.split(`id="${id}"`).length - 1, 1, `${id}: una sola vez`);
  assert.equal(doc.includes('rel="canonical"'), false, 'sin dirección canónica, como hasta ahora');
  assert.equal(meta(doc, 'og:url'), undefined);
});

test('portada: el aviso del modo +18 no va en el HTML (el script lo crea solo para adultos)', async () => {
  const doc = await html('/');
  for (const re of [/sexo/i, /solo adultos/i, /en pareja/i, /18\+|\+18/, /href="\/pareja"/]) assert.equal(re.test(doc), false, String(re));
  assert.ok(doc.includes('<div id="x18-slot" hidden></div>'), 'queda el hueco donde el script pone el aviso');
});
