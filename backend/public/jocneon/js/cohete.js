// =====================================================================
// 🚀 COHETE — agita el móvil lo más fuerte posible 10 segundos
// =====================================================================
class Cohete {
  static title = 'COHETE'; static icon = '🚀';
  static desc = '¡Agita el móvil como loco durante 10 segundos! El cohete que más suba, gana.';
  constructor(api) { this.api = api; }
  start(players) {
    this.ps = players.map((p) => ({ p, e: 0, shake: 0 }));
    this.state = 'count'; this.t = 4; this.dur = 10;
    this.api.toAll({ type: 'text', title: '🚀 COHETE', sub: 'Sujeta FUERTE el móvil. Agita cuando empiece la cuenta' });
  }
  onMotion(id, d) {
    const s = this.ps.find((s) => s.p.id === id); if (!s) return;
    s.shake = d.a;
    if (this.state === 'shake') s.e += Math.max(0, d.a - 5) * 0.05;
  }
  botTick(p) { if (this.state === 'shake' && Math.random() < 0.5) this.onMotion(p.id, { a: rand(8, 28) }); }
  update(dt) {
    this.t -= dt;
    if (this.state === 'count' && this.t <= 0) {
      this.state = 'shake'; this.t = this.dur;
      this.api.toAll({ type: 'text', title: '¡AGITA! 🚀', sub: '¡Más fuerte!' }); this.api.vibrateAll(200);
    } else if (this.state === 'shake' && this.t <= 0) {
      this.state = 'end'; this.t = 2.5;
      this.api.toAll({ type: 'text', title: '¡STOP!', sub: 'Mira la pantalla' }); this.api.vibrateAll(300);
    } else if (this.state === 'end' && this.t <= 0) this.finished = true;
  }
  results() { return this.ps.map((s) => ({ id: s.p.id, value: Math.round(s.e), label: `${Math.round(s.e)} m` })); }
  draw(ctx, W, H) {
    const maxE = Math.max(50, ...this.ps.map((s) => s.e));
    // estrellas que bajan según el líder
    const off = (maxE * 3) % H;
    ctx.fillStyle = '#ffffff88';
    for (let i = 0; i < 80; i++) { const x = (i * 241) % W, y = ((i * 137) % H + off) % H; ctx.fillRect(x, y, 2, 2); }
    glow(ctx, '🚀 COHETE', 80, 90, 54, '#b6ff3b', 'left');
    if (this.state === 'count') glow(ctx, this.t > 1 ? `${Math.ceil(this.t - 1)}` : '¡YA!', W / 2, H / 2, 220, '#fff');
    if (this.state === 'shake') glow(ctx, `${Math.ceil(this.t)}s`, W - 80, 90, 60, '#fff', 'right');
    const n = this.ps.length, gap = W / (n + 1), base = H - 160, range = H - 420;
    this.ps.forEach((s, i) => {
      const x = gap * (i + 1), y = base - (s.e / maxE) * range;
      const shakeX = this.state === 'shake' ? rand(-1, 1) * Math.min(10, s.shake / 3) : 0;
      // llama
      if (this.state === 'shake' && s.shake > 6) {
        ctx.save(); ctx.shadowColor = '#ffb020'; ctx.shadowBlur = 30; ctx.fillStyle = '#ffb020';
        const fl = 30 + Math.min(90, s.shake * 3) * rand(0.7, 1);
        ctx.beginPath(); ctx.moveTo(x - 18 + shakeX, y + 70); ctx.lineTo(x + shakeX, y + 70 + fl); ctx.lineTo(x + 18 + shakeX, y + 70); ctx.fill(); ctx.restore();
      }
      ctx.save(); ctx.translate(x + shakeX, y); ctx.shadowColor = s.p.color; ctx.shadowBlur = 25;
      ctx.fillStyle = s.p.color;
      ctx.beginPath(); ctx.moveTo(0, -80); ctx.quadraticCurveTo(34, -30, 28, 60); ctx.lineTo(-28, 60); ctx.quadraticCurveTo(-34, -30, 0, -80); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-28, 30); ctx.lineTo(-50, 75); ctx.lineTo(-28, 60); ctx.moveTo(28, 30); ctx.lineTo(50, 75); ctx.lineTo(28, 60); ctx.fill();
      ctx.fillStyle = '#0a0014'; ctx.beginPath(); ctx.arc(0, -15, 12, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      glow(ctx, s.p.name, x, H - 70, 40, s.p.color);
      glow(ctx, `${Math.round(s.e)} m`, x, H - 20, 34, '#fff');
    });
  }
}

