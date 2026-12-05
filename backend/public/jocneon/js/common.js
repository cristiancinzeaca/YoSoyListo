// Fiesta Neón — minijuegos
// Cada juego: start(players), update(dt), draw(ctx,W,H), onMotion(id,d), onBtn(id,d), botTick(p,dt), results(), finished

function glow(ctx, text, x, y, size, color, align = 'center') {
  ctx.save();
  ctx.font = `900 ${size}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = align; ctx.fillStyle = color;
  ctx.shadowColor = color; ctx.shadowBlur = size / 3;
  ctx.fillText(text, x, y);
  ctx.restore();
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);

const lerp = (a, b, t) => a + (b - a) * t;
const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };

// Partículas (chispas, humo, confeti)
class Particles {
  constructor() { this.list = []; }
  burst(x, y, { n = 12, color = '#fff', speed = 300, life = 0.6, size = 4, gravity = 0, spread = Math.PI * 2, dir = 0 } = {}) {
    for (let i = 0; i < n; i++) {
      const a = dir + (Math.random() - 0.5) * spread, s = speed * (0.3 + Math.random() * 0.7);
      this.list.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life, max: life, size: size * (0.5 + Math.random()), color, gravity });
    }
  }
  update(dt) {
    for (const p of this.list) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.gravity * dt; p.vx *= 1 - 2 * dt; p.vy *= 1 - 2 * dt; }
    this.list = this.list.filter((p) => p.life > 0);
  }
  draw(ctx) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const p of this.list) {
      ctx.globalAlpha = Math.max(0, p.life / p.max); ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}

// Temblor de pantalla
class Shake {
  constructor() { this.t = 0; this.power = 0; }
  hit(power, t = 0.3) { this.power = Math.max(this.power, power); this.t = Math.max(this.t, t); }
  update(dt) { this.t -= dt; if (this.t <= 0) this.power = 0; }
  apply(ctx) { if (this.t > 0) ctx.translate((Math.random() - 0.5) * this.power, (Math.random() - 0.5) * this.power); }
}

// Fondo synthwave: sol, rejilla en perspectiva que avanza
function drawSynthwave(ctx, W, H, horizon = 0.55, speed = 1) {
  const hy = H * horizon, t = performance.now() / 1000 * speed;
  const sky = ctx.createLinearGradient(0, 0, 0, hy);
  sky.addColorStop(0, '#0a0014'); sky.addColorStop(1, '#3a0a5c');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hy);
  // sol a rayas
  ctx.save();
  const sun = ctx.createLinearGradient(0, hy - 260, 0, hy);
  sun.addColorStop(0, '#ffb020'); sun.addColorStop(1, '#ff2bd6');
  ctx.fillStyle = sun; ctx.shadowColor = '#ff2bd6'; ctx.shadowBlur = 60;
  ctx.beginPath(); ctx.arc(W / 2, hy, 220, Math.PI, 0); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = '#3a0a5c';
  for (let i = 0; i < 6; i++) ctx.fillRect(W / 2 - 230, hy - 20 - i * 34, 460, 4 + i * 1.5);
  ctx.restore();
  ctx.fillStyle = '#0a0014'; ctx.fillRect(0, hy, W, H - hy);
  ctx.save(); ctx.strokeStyle = '#ff2bd655'; ctx.lineWidth = 2;
  for (let i = -20; i <= 20; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 40, hy); ctx.lineTo(W / 2 + i * 260, H); ctx.stroke(); }
  for (let i = 0; i < 14; i++) {
    const k = ((i + (t % 1)) / 14); const y = hy + (H - hy) * k * k;
    ctx.globalAlpha = k; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.restore();
}

// Imágenes (si aún no han cargado, cada juego dibuja su versión vectorial)
const IMG = {};
function loadImg(name, file) { const im = new Image(); im.src = '/jocneon/img/' + file; IMG[name] = im; }
const imgReady = (name) => IMG[name] && IMG[name].complete && IMG[name].naturalWidth > 0;
loadImg('ring', 'ring.jpg');
loadImg('city', 'city.jpg');
const KART_SPRITE = { '#ff2bd6': 'kart0', '#22e4ff': 'kart1', '#b6ff3b': 'kart2', '#ffb020': 'kart3', '#ffffff': 'kart4', '#9d7bff': 'kart5', '#ff6b3d': 'kart6' };
Object.values(KART_SPRITE).forEach((k) => loadImg(k, k + '.png'));
