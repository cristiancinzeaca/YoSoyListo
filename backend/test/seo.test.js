const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../core/server');
const { setDbForTests } = require('../core/db');
const { createFakeDb } = require('./fakeDb');

let server;
let base;
test.before(async () => {
  setDbForTests(createFakeDb());
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => server.close());

const jsonld = (html) => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));

test('test de cultura general: 20 preguntas, datos estructurados y categorías', async () => {
  for (const path of ['/test-de-cultura-general', '/test-de-cultura-general/historia']) {
    const res = await fetch(base + path);
    assert.equal(res.status, 200);
    const html = await res.text();
    const qs = JSON.parse(html.match(/id="test-data">(.*?)<\/script>/s)[1]);
    assert.equal(qs.length, 20);
    for (const q of qs) assert.ok(q.o.includes(q.a));
    assert.ok(jsonld(html).some((x) => x['@type'] === 'Quiz'));
  }
  assert.equal((await fetch(`${base}/test-de-cultura-general/nada`)).status, 404);
  // Otra tanda con ?s=
  const a = await (await fetch(`${base}/test-de-cultura-general?s=abc`)).text();
  const b = await (await fetch(`${base}/test-de-cultura-general?s=xyz`)).text();
  assert.notEqual(a.match(/id="test-data">(.*?)<\/script>/s)[1], b.match(/id="test-data">(.*?)<\/script>/s)[1]);
});

test('páginas de preguntas: 100 preguntas y Quiz + migas en JSON-LD', async () => {
  const res = await fetch(`${base}/preguntas/100-preguntas-de-cultura-general`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /<title>100 preguntas de cultura general y sus respuestas/);
  assert.equal((html.match(/class="qa-item"/g) || []).length, 100);
  const types = jsonld(html).map((x) => x['@type']);
  assert.deepEqual(types.sort(), ['BreadcrumbList', 'Quiz']);
});

test('sitemap con lastmod e incluye los tests', async () => {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.match(xml, /<loc>[^<]+\/test-de-cultura-general<\/loc><lastmod>\d{4}-\d\d-\d\d<\/lastmod>/);
  assert.match(xml, /100-preguntas-de-cultura-general/);
});

test('racimo «trivial»: Nochevieja y Reyes con título, enlace a la portada, 20+ preguntas, sitemap y enlaces en /preguntas', async () => {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  const index = await (await fetch(`${base}/preguntas`)).text();
  for (const [slug, title] of [['trivial-de-nochevieja', 'Trivial de Nochevieja'], ['trivial-de-reyes-magos', 'Trivial de Reyes Magos'], ['trivial-de-peliculas-de-navidad', 'Trivial de películas de Navidad'], ['trivial-de-navidad-en-el-mundo', 'Trivial de Navidad en el mundo'], ['trivial-de-villancicos', 'Trivial de villancicos y canciones de Navidad'], ['trivial-de-navidad-para-ninos', 'Trivial de Navidad para niños']]) {
    const res = await fetch(`${base}/preguntas/${slug}`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, new RegExp(`<title>${title} [^<]*con respuestas: \\d+ preguntas`));
    assert.match(html, /<meta name="description" content="Trivial /);
    assert.match(html, /<a href="\/">trivial online gratis<\/a>/);
    assert.ok((html.match(/class="qa-item"/g) || []).length >= 20);
    assert.ok(xml.includes(`/preguntas/${slug}</loc>`));
    assert.ok(index.includes(`href="/preguntas/${slug}"`));
  }
});

test('portada: descripción de 160 caracteres como mucho y datos de la organización', async () => {
  const html = await (await fetch(`${base}/`)).text();
  const desc = html.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.ok(desc.length >= 70 && desc.length <= 160, `descripción de ${desc.length} caracteres`);
  const graph = jsonld(html).flatMap((x) => x['@graph'] || [x]);
  const org = graph.find((x) => x['@type'] === 'Organization');
  assert.ok(org, 'falta Organization en la portada');
  assert.equal(org.url, 'https://www.yosoylisto.es/');
  assert.match(org.logo.url, /^https:\/\/www\.yosoylisto\.es\/img\/.+\.png$/);
  assert.ok(org.sameAs.length >= 4 && org.sameAs.every((u) => u.startsWith('https://')));
  for (const type of ['WebSite', 'VideoGame']) assert.equal(graph.find((x) => x['@type'] === type).publisher['@id'], org['@id']);
});

test('«Trivial online con amigos»: página, tres modos, código de sala, FAQ visible, sitemap y enlaces internos', async () => {
  const res = await fetch(`${base}/trivial-online-con-amigos`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /<title>Trivial online con amigos, gratis y sin registro · Yo Soy Listo<\/title>/);
  assert.match(html, /<h1>Trivial online con amigos<\/h1>/);
  const desc = html.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.ok(desc.length <= 160 && /amigos/.test(desc), `descripción de ${desc.length} caracteres`);
  assert.match(html, /<link rel="canonical" href="[^"]+\/trivial-online-con-amigos">/);
  for (const href of ['/sala?crear=1', '/duelo?amigo=1', '/conquista?amigos=1', '/reto', '/blitz', 'https://play.google.com/store/apps/details?id=es.yosoylisto.app']) {
    assert.ok(html.includes(`href="${href}"`), `falta el enlace a ${href}`);
  }
  assert.match(html, /<form class="join-row" action="\/sala" method="get">\s*<input type="text" name="c" maxlength="5"/);
  const ld = jsonld(html);
  assert.deepEqual(ld.map((x) => x['@type']).sort(), ['BreadcrumbList', 'FAQPage']);
  const faq = ld.find((x) => x['@type'] === 'FAQPage').mainEntity;
  assert.equal(faq.length, 4);
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '');
  for (const q of faq) {
    assert.ok(html.includes(`<h3>${q.name}</h3>`), `la pregunta «${q.name}» no está en un h3`);
    assert.ok(visible.includes(q.acceptedAnswer.text), `la respuesta a «${q.name}» no está visible`);
  }
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.ok(xml.includes('/trivial-online-con-amigos</loc>'), 'falta en el sitemap');
  for (const from of ['/preguntas', '/']) {
    assert.ok((await (await fetch(base + from)).text()).includes('href="/trivial-online-con-amigos"'), `${from} no la enlaza`);
  }
});

test('títulos «Trivial de…» en las páginas por temas sin impresiones; las demás conservan el suyo', async () => {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  const slugs = [...xml.matchAll(/\/preguntas\/([a-z0-9-]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(slugs.length >= 36, `solo ${slugs.length} páginas de preguntas en el sitemap`);
  const titles = {};
  for (const slug of slugs) titles[slug] = (await (await fetch(`${base}/preguntas/${slug}`)).text()).match(/<title>(.*?)<\/title>/)[1];
  const nuevos = slugs.filter((s) => /^Trivial (de|del|para) .+: \d+\+? preguntas con respuestas$/.test(titles[s]));
  assert.equal(nuevos.length, 24, `títulos nuevos: ${nuevos.join(', ')}`);
  for (const s of nuevos) assert.ok(titles[s].length <= 65, `«${titles[s]}» tiene ${titles[s].length} caracteres`);
  for (const [slug, lead] of [['historia', 'Trivial de historia'], ['arte', 'Trivial de arte y literatura'], ['para-ninos', 'Trivial para niños'], ['cuerpo-humano', 'Trivial del cuerpo humano'], ['mitologia', 'Trivial de mitología'], ['espacio', 'Trivial del espacio y los planetas']]) {
    assert.ok(titles[slug].startsWith(`${lead}: `), `${slug}: «${titles[slug]}»`);
  }
  assert.match(titles.general, /^\d+\+? preguntas y respuestas de cultura general, con opciones/);
  assert.match(titles.faciles, /^\d+\+? preguntas fáciles de cultura general con respuestas/);
  assert.match(titles.dificiles, /^\d+\+? preguntas difíciles de cultura general con respuestas/);
  assert.match(titles['preguntas-trampa'], /^\d+ preguntas trampa y capciosas con respuestas/);
  assert.match(titles.navidad, /^\d+\+? preguntas de Navidad con respuestas/);
  assert.match(titles['100-preguntas-de-cultura-general'], /^100 preguntas de cultura general y sus respuestas/);
  assert.match(titles['trivial-de-reyes-magos'], /^Trivial de Reyes Magos con respuestas: \d+ preguntas/);
});

test('tests: la descripción y la entradilla dicen «solo y sin cronómetro»', async () => {
  for (const path of ['/test-de-cultura-general', '/test-de-cultura-general/historia', '/test-de-cultura-general/arte']) {
    const html = await (await fetch(base + path)).text();
    const desc = html.match(/<meta name="description" content="([^"]*)"/)[1];
    assert.match(desc, /solo y sin cronómetro/, `${path}: «${desc}»`);
    assert.ok(desc.length <= 160, `${path}: descripción de ${desc.length} caracteres`);
    assert.match(html.match(/<h1>.*?<\/h1>\s*<p>(.*?)<\/p>/s)[1], /solo y sin cronómetro/, `${path}: la entradilla no lo dice`);
  }
});
