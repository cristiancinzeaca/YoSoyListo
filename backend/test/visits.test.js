const test = require('node:test');
const assert = require('node:assert/strict');
const { createVisits, isMetaIp } = require('../modules/visits');

const CHROME_MOVIL = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36';

// Un aviso como el que manda la página (visit.js), tal como llega en producción: el proxy de Railway pone la
// dirección de quien lo manda en X-Real-IP. req.ip no dice quién es (sale de X-Forwarded-For, que escribe
// quien hace la petición).
function aviso(visits, body, { ip = '83.46.10.20', ua = CHROME_MOVIL } = {}) {
  const headers = { 'user-agent': ua, 'x-real-ip': ip };
  const req = { ip: '100.64.0.2', body, hostname: 'www.yosoylisto.es', get: (k) => headers[k.toLowerCase()] };
  const res = { status() { return this; }, end() {} };
  visits.beacon(req, res);
}

const cuenta = (visits, page, source) => {
  const r = visits._peek().find((x) => x.page === page && x.source === source);
  return r ? { views: r.views, uniques: r.uniques } : null;
};

test('visitas: el robot de Meta no cuenta aunque llegue con un navegador normal', () => {
  const visits = createVisits();
  try {
    aviso(visits, { page: '/' }, { ip: '173.252.83.4' });
    aviso(visits, { page: '/' }, { ip: '::ffff:66.220.149.10' });
    assert.deepEqual(visits._peek(), [], 'las IP de Meta no dejan visitas');
    aviso(visits, { page: '/' }, { ip: '83.46.10.20' });
    assert.deepEqual(cuenta(visits, '/', 'directo'), { views: 1, uniques: 1 }, 'una persona con el mismo navegador sí cuenta');
  } finally {
    visits.close();
  }
});

test('isMetaIp: solo los rangos de Meta', () => {
  const casos = [
    ['66.220.144.10', true],
    ['66.220.159.255', true],
    ['66.220.0.1', false], // mismo /16, fuera del /20 de Meta
    ['66.220.160.1', false],
    ['173.252.83.4', true],
    ['173.252.128.1', false],
    ['69.171.230.52', true],
    ['::ffff:69.171.230.52', true],
    ['2a03:2880:f0ff::1', true],
    ['2A03:2880:10FF:8::FACE:B00C', true],
    ['83.46.10.20', false],
    ['79.117.109.249', false],
    ['2a02:9130::1', false],
    ['', false],
    [undefined, false],
    ['no-es-una-ip', false],
  ];
  for (const [ip, meta] of casos) assert.equal(isMetaIp(ip), meta, String(ip));
});

test('visitas: las marcas /@fin cuentan una vez por visitante y marca, aparte de la visita', () => {
  const visits = createVisits();
  try {
    for (const page of ['/reto', '/@juega', '/@fin', '/@fin/reto', '/@fin']) aviso(visits, { page, src: 'fb_reto_pyr' });
    assert.deepEqual(cuenta(visits, '/reto', 'fb_reto_pyr'), { views: 1, uniques: 1 });
    assert.deepEqual(cuenta(visits, '/@juega', 'fb_reto_pyr'), { views: 1, uniques: 1 });
    assert.deepEqual(cuenta(visits, '/@fin', 'fb_reto_pyr'), { views: 2, uniques: 1 }, 'repetida: se ve dos veces, cuenta una persona');
    assert.deepEqual(cuenta(visits, '/@fin/reto', 'fb_reto_pyr'), { views: 1, uniques: 1 });
  } finally {
    visits.close();
  }
});
