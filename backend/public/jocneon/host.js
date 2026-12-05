// Fiesta Neón — pantalla principal (TV/PC)
const $ = (id) => document.getElementById(id);
const net = neonSocket();
const cv = $('cv');
const ctx = cv.getContext('2d');
const W = 1920, H = 1080; // resolución lógica

const players = new Map(); // id -> {id,name,color,slot,party,m,bot}
const GAMES = [Ring, Kart, Bolos, Cohete];
const demo = new URLSearchParams(location.search).has('demo');

const api = {
  players,
  list: () => [...players.values()].sort((a, b) => a.slot - b.slot),
  toAll: (msg) => net.send({ t: 'toAll', msg }),
  toPlayer: (id, msg) => { if (!players.get(id)?.bot) net.send({ t: 'toPlayer', id, msg }); },
  vibrate: (id, ms = 100) => api.toPlayer(id, { type: 'vibrate', ms }),
  vibrateAll: (ms = 100) => api.toAll({ type: 'vibrate', ms }),
};

// ---------- Sala ----------
net.on('open', () => net.send({ t: 'create' }));
net.on('created', ({ code, url, qr }) => {
  {
    $('code').textContent = code;
    $('url').textContent = url;
    $('qr').src = qr;
    if (!url.startsWith('https') && !/localhost|127\.0\.0\.1/.test(url))
      $('warn').textContent = 'Sin HTTPS los móviles no envían los sensores. Usa la versión publicada (https).';
    players.forEach((p, id) => { if (!p.bot) players.delete(id); });
    renderPlayers();
  }
});
net.on('error', ({ error }) => { $('url').textContent = error; });
net.on('close', () => {
  $('code').textContent = '····';
  $('url').textContent = 'Conexión perdida. Recarga la página.';
});

net.on('players', ({ list }) => {
  const ids = new Set(list.map((p) => p.id));
  players.forEach((p, id) => { if (!p.bot && !ids.has(id)) players.delete(id); });
  list.forEach((p) => {
    const old = players.get(p.id);
    players.set(p.id, { ...p, party: old?.party || 0, m: old?.m || { a: 0, g: 0, b: 0 } });
  });
  renderPlayers();
});

net.on('m', ({ id, d }) => {
  const p = players.get(id); if (!p) return;
  p.m = d;
  if (state === 'game' && game?.onMotion) game.onMotion(id, d);
  const bar = document.querySelector(`[data-id="${id}"] .bar div`);
  if (bar) bar.style.width = Math.min(100, d.a * 3) + '%';
});
net.on('btn', ({ id, d }) => { if (state === 'game' && game?.onBtn) game.onBtn(id, d); });

function renderPlayers() {
  const el = $('players'); el.innerHTML = '';
  const list = api.list();
  for (let i = 0; i < 4; i++) {
    const p = list[i];
    const c = document.createElement('div'); c.className = 'pcard';
    if (p) {
      c.dataset.id = p.id;
      c.style.borderStyle = 'solid'; c.style.borderColor = p.color; c.style.color = p.color;
      c.innerHTML = `${p.name}<small>${p.party} pts fiesta</small><div class="bar"><div></div></div>`;
    } else c.innerHTML = '<small>Esperando…</small>';
    el.appendChild(c);
  }
}

// ---------- Modo demo (bots para probar sin móviles) ----------
if (demo) {
  ['Robo', 'Chispa'].forEach((name, i) => {
    const id = 'bot' + i;
    players.set(id, { id, name, color: ['#b6ff3b', '#ffb020'][i], slot: 2 + i, party: 0, m: { a: 0, g: 0, b: 0 }, bot: true });
  });
  renderPlayers();
}

// ---------- Menú ----------
let state = 'lobby', game = null, partyQueue = [], resultData = null, resultT = 0;
GAMES.forEach((G, i) => {
  const d = document.createElement('div'); d.className = 'game';
  d.innerHTML = `<div class="ico">${G.icon}</div><h3>${G.title}</h3><p>${G.desc}</p>`;
  d.onclick = () => { partyQueue = []; startGame(i); };
  $('games').appendChild(d);
});
$('party').onclick = () => { partyQueue = GAMES.map((_, i) => i); startGame(partyQueue.shift()); };
$('fs').onclick = () => document.documentElement.requestFullscreen?.();

function startGame(i) {
  if (api.list().length === 0) { alert('Conecta al menos un móvil (o abre con ?demo para probar con bots).'); return; }
  game = new GAMES[i](api);
  game.start(api.list());
  state = 'game';
  $('lobby').style.display = 'none';
  cv.style.display = 'block';
  $('fs').style.display = 'none';
}

function finishGame() {
  const res = game.results().sort((a, b) => b.value - a.value);
  const PTS = [10, 6, 3, 1];
  let place = 0;
  res.forEach((r, i) => {
    if (i > 0 && r.value < res[i - 1].value) place = i;
    r.place = place; r.pts = PTS[place] || 0;
    const p = players.get(r.id); if (p) p.party += r.pts;
  });
  resultData = { title: game.constructor.title, res };
  resultT = 8;
  state = 'results';
  api.toAll({ type: 'text', title: 'Resultados', sub: 'Mira la pantalla' });
  res.forEach((r) => api.toPlayer(r.id, { type: 'text', title: r.place === 0 ? '¡GANASTE! 🏆' : `Puesto ${r.place + 1}`, sub: `+${r.pts} pts de fiesta` }));
}

function backOrNext() {
  if (partyQueue.length) { startGame(partyQueue.shift()); return; }
  state = 'lobby'; game = null;
  cv.style.display = 'none'; $('lobby').style.display = 'grid'; $('fs').style.display = '';
  renderPlayers();
  api.toAll({ type: 'text', title: '¡Dentro!', sub: 'Elegid juego en la pantalla' });
}
cv.addEventListener('click', () => { if (state === 'results') backOrNext(); });
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state !== 'lobby') { partyQueue = []; backOrNext(); }
  else if ((e.key === 'Enter' || e.key === ' ') && state === 'results') backOrNext();
});

// ---------- Bucle ----------
function resize() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(devicePixelRatio, devicePixelRatio);
  ctx.translate((innerWidth - W * s) / 2, (innerHeight - H * s) / 2);
  ctx.scale(s, s);
}
addEventListener('resize', resize); resize();

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (state === 'game') {
    if (demo && game.botTick) api.list().filter((p) => p.bot).forEach((p) => game.botTick(p, dt));
    game.update(dt);
    clear(); game.draw(ctx, W, H);
    if (game.finished) finishGame();
  } else if (state === 'results') {
    resultT -= dt;
    clear(); drawResults();
    if (resultT <= 0) backOrNext();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

function clear() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0a0014'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.restore();
  const g = ctx.createRadialGradient(W / 2, 0, 50, W / 2, 0, 1100);
  g.addColorStop(0, '#2a0050'); g.addColorStop(1, '#0a0014');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

function drawResults() {
  const { title, res } = resultData;
  glow(ctx, `${title} — RESULTADOS`, W / 2, 140, 64, '#22e4ff');
  res.forEach((r, i) => {
    const p = players.get(r.id); if (!p) return;
    const y = 300 + i * 150;
    ctx.fillStyle = '#1a0636'; roundRect(ctx, W / 2 - 600, y - 60, 1200, 120, 20); ctx.fill();
    ctx.strokeStyle = p.color; ctx.lineWidth = 4; ctx.stroke();
    glow(ctx, r.place === 0 ? '🏆' : `${r.place + 1}º`, W / 2 - 520, y + 18, 54, '#fff');
    glow(ctx, p.name, W / 2 - 420, y + 18, 54, p.color, 'left');
    glow(ctx, r.label, W / 2 + 160, y + 18, 44, '#fff', 'left');
    glow(ctx, `+${r.pts}`, W / 2 + 560, y + 18, 44, '#b6ff3b', 'right');
  });
  const next = partyQueue.length ? `Siguiente juego en ${Math.ceil(resultT)}…` : `Volviendo al menú en ${Math.ceil(resultT)}… (clic para seguir)`;
  glow(ctx, next, W / 2, H - 70, 30, '#ffffffaa');
}
