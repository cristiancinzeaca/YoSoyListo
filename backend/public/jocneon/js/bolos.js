// =====================================================================
// 🎳 BOLOS — por turnos: mantén, balancea el brazo y suelta
// =====================================================================
class Bolos {
  static title = 'BOLOS'; static icon = '🎳';
  static desc = 'Mantén el botón, inclina para apuntar, balancea el brazo y suelta. Gira la muñeca para dar efecto.';
  constructor(api) { this.api = api; }
  start(players) {
    this.ps = players.map((p) => ({ p, score: 0, frames: [] }));
    this.framesPer = 2; this.turn = 0; this.frame = 0;
    this.cx = 960; this.laneW = 300; this.top = 150; this.bottom = 1000;
    this.newFrame();
  }
  get cur() { return this.ps[this.turn]; }
  setupPins() {
    this.pins = [];
    const fy = 380;
    for (let k = 0; k < 4; k++) for (let j = 0; j <= k; j++)
      this.pins.push({ x: this.cx + (j - k / 2) * 52, y: fy - k * 46, vx: 0, vy: 0, down: false, gone: false });
  }
  newFrame() {
    this.setupPins(); this.throwN = 0; this.frameScore = [];
    this.newThrow();
  }
  newThrow() {
    this.state = 'aim'; this.ball = { x: this.cx, y: this.bottom - 60, vx: 0, vy: 0, ax: 0, gutter: false };
    this.samples = []; this.msg = ''; this.msgT = 0;
    const c = this.cur;
    this.ps.forEach((s) => this.api.toPlayer(s.p.id, s === c
      ? { type: 'text', title: '¡Tu turno!', sub: `Tirada ${this.throwN + 1}. Mantén, apunta inclinando, balancea y suelta`, button: 'MANTÉN · BALANCEA · SUELTA' }
      : { type: 'text', title: `Turno de ${c.p.name}`, sub: 'Espera tu turno' }));
  }
  onMotion(id, d) {
    if (id !== this.cur.p.id) return;
    if (this.state === 'holding') {
      this.samples.push({ t: performance.now(), a: d.a });
      this.ball.x = this.cx + clamp((d.g - this.g0) / 35, -1, 1) * (this.laneW / 2 - 30);
    }
  }
  onBtn(id, d) {
    if (id !== this.cur.p.id) return;
    const m = this.api.players.get(id)?.m || { a: 0, g: 0 };
    if (d.down && this.state === 'aim') {
      this.state = 'holding'; this.g0 = m.g; this.samples = [];
    } else if (!d.down && this.state === 'holding') {
      const now = performance.now();
      const peak = Math.max(0, ...this.samples.filter((s) => now - s.t < 900).map((s) => s.a));
      const power = clamp(peak, 5, 40);
      this.ball.vy = -clamp(250 + power * 28, 300, 1350);
      const spin = clamp((m.g - this.g0) / 45, -1, 1) - (this.ball.x - this.cx) / (this.laneW / 2) * 0.2;
      this.ball.ax = spin * 220;
      this.state = 'rolling';
      this.msg = power < 9 ? 'Muy flojo… ¡balancea más!' : power > 30 ? '¡BOLA RÁPIDA!' : ''; this.msgT = 1.5;
      this.api.toPlayer(id, { type: 'text', title: '¡Allá va!', sub: '' });
    }
  }
  botTick(p, dt) {
    if (p.id !== this.cur.p.id) return;
    p._t = (p._t || 0) + dt;
    if (this.state === 'aim' && p._t > 1) { p.m = { a: 0, g: 0 }; this.onBtn(p.id, { down: true }); p._t = 0; }
    else if (this.state === 'holding') {
      p.m = { a: rand(12, 28), g: rand(-12, 12) }; this.onMotion(p.id, p.m);
      if (p._t > 0.7) { this.onBtn(p.id, { down: false }); p._t = 0; }
    }
  }
  update(dt) {
    this.msgT -= dt;
    const b = this.ball, L = this.cx - this.laneW / 2, R = this.cx + this.laneW / 2, br = 22, pr = 14;
    if (this.state === 'rolling') {
      b.vx += b.ax * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      if (!b.gutter && (b.x < L + br - 6 || b.x > R - br + 6)) { b.gutter = true; b.vx = 0; b.ax = 0; b.x = b.x < this.cx ? L - 18 : R + 18; this.msg = '¡Canal!'; this.msgT = 1.5; }
      if (!b.gutter) for (const p of this.pins) {
        if (p.gone) continue;
        const dx = p.x - b.x, dy = p.y - b.y, dist = Math.hypot(dx, dy);
        if (dist < br + pr) {
          const k = (Math.abs(b.vy) * 0.9) / (dist || 1);
          p.vx += dx * k + b.vx * 0.3; p.vy += dy * k * 0.6 + b.vy * 0.5;
          if (!p.down) { p.down = true; b.vy *= 0.94; }
        }
      }
      if (b.y < this.top - 40) { this.state = 'settle'; this.t = 1.4; }
    }
    if (this.state === 'rolling' || this.state === 'settle') {
      for (const p of this.pins) {
        if (!p.down) continue;
        p.x += p.vx * dt; p.y += p.vy * dt; const f = Math.pow(0.12, dt); p.vx *= f; p.vy *= f;
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > 60) for (const q of this.pins) {
          if (q === p || q.down || q.gone) continue;
          const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
          if (d < pr * 2.2) { q.down = true; q.vx = dx / d * sp * 0.75 + p.vx * 0.2; q.vy = dy / d * sp * 0.75 + p.vy * 0.2; p.vx *= 0.6; p.vy *= 0.6; }
        }
      }
    }
    if (this.state === 'settle') {
      this.t -= dt;
      if (this.t <= 0) this.endThrow();
    } else if (this.state === 'between') {
      this.t -= dt; if (this.t <= 0) this.afterThrow();
    }
  }
  endThrow() {
    const knocked = this.pins.filter((p) => p.down && !p.gone).length;
    this.pins.forEach((p) => { if (p.down) p.gone = true; });
    this.frameScore.push(knocked);
    const standing = this.pins.filter((p) => !p.gone).length;
    let pts = knocked, txt = `${knocked} bolos`;
    if (this.throwN === 0 && standing === 0) { pts += 5; txt = '¡¡STRIKE!! +5'; this.api.vibrate(this.cur.p.id, 400); }
    else if (this.throwN === 1 && standing === 0) { pts += 3; txt = '¡SPARE! +3'; this.api.vibrate(this.cur.p.id, 250); }
    this.cur.score += pts; this.msg = txt; this.msgT = 1.8;
    this.state = 'between'; this.t = 1.8; this.standingAfter = standing;
  }
  afterThrow() {
    if (this.throwN === 0 && this.standingAfter > 0) { this.throwN = 1; this.newThrow(); return; }
    this.cur.frames.push(this.frameScore);
    this.turn++;
    if (this.turn >= this.ps.length) { this.turn = 0; this.frame++; }
    if (this.frame >= this.framesPer) { this.finished = true; return; }
    this.newFrame();
  }
  results() { return this.ps.map((s) => ({ id: s.p.id, value: s.score, label: `${s.score} pts` })); }
  draw(ctx, W, H) {
    const L = this.cx - this.laneW / 2;
    glow(ctx, '🎳 BOLOS', 80, 90, 54, '#22e4ff', 'left');
    glow(ctx, `Ronda ${Math.min(this.frame + 1, this.framesPer)}/${this.framesPer}`, 80, 150, 32, '#fff', 'left');
    // pista
    ctx.fillStyle = '#1d0b38'; ctx.fillRect(L - 40, this.top - 60, this.laneW + 80, this.bottom - this.top + 120);
    const lg = ctx.createLinearGradient(L, 0, L + this.laneW, 0);
    lg.addColorStop(0, '#2b1450'); lg.addColorStop(0.5, '#3d1f6e'); lg.addColorStop(1, '#2b1450');
    ctx.fillStyle = lg; ctx.fillRect(L, this.top - 60, this.laneW, this.bottom - this.top + 120);
    ctx.save(); ctx.shadowColor = '#22e4ff'; ctx.shadowBlur = 20; ctx.strokeStyle = '#22e4ff'; ctx.lineWidth = 3;
    ctx.strokeRect(L, this.top - 60, this.laneW, this.bottom - this.top + 120); ctx.restore();
    for (let i = 0; i < 7; i++) { // flechas de apuntar
      const x = L + 30 + i * (this.laneW - 60) / 6; ctx.fillStyle = '#ff2bd666';
      ctx.beginPath(); ctx.moveTo(x, 700); ctx.lineTo(x - 8, 720); ctx.lineTo(x + 8, 720); ctx.fill();
    }
    // bolos
    for (const p of this.pins) {
      if (p.gone) continue;
      ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = p.down ? 4 : 14;
      ctx.fillStyle = p.down ? '#ffffff55' : '#fff';
      ctx.beginPath(); ctx.arc(p.x, p.y, 14, 0, Math.PI * 2); ctx.fill();
      if (!p.down) { ctx.fillStyle = '#ff2bd6'; ctx.fillRect(p.x - 10, p.y - 3, 20, 5); }
      ctx.restore();
    }
    // bola
    const c = this.cur.p.color;
    ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = 30; ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(this.ball.x, this.ball.y, 22, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    if (this.state === 'aim' || this.state === 'holding') {
      ctx.setLineDash([10, 12]); ctx.strokeStyle = c + '99'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(this.ball.x, this.ball.y - 30); ctx.lineTo(this.ball.x, this.top); ctx.stroke(); ctx.setLineDash([]);
      glow(ctx, this.state === 'aim' ? `${this.cur.p.name}: mantén el botón` : '¡Balancea y suelta!', W / 2, H - 20, 36, c);
    }
    if (this.msgT > 0 && this.msg) glow(ctx, this.msg, W / 2 + 420, 520, 60, '#b6ff3b');
    // marcador
    this.ps.forEach((s, i) => {
      const y = 260 + i * 120, x = W - 420, active = s === this.cur;
      ctx.fillStyle = active ? '#2a0d55' : '#140428'; roundRect(ctx, x, y - 60, 360, 100, 16); ctx.fill();
      ctx.strokeStyle = s.p.color; ctx.lineWidth = active ? 5 : 2; ctx.stroke();
      glow(ctx, s.p.name, x + 24, y, 36, s.p.color, 'left');
      glow(ctx, `${s.score}`, x + 336, y, 44, '#fff', 'right');
      glow(ctx, s.frames.map((f) => f.join('·')).join('  |  '), x + 24, y + 30, 20, '#ffffffaa', 'left');
    });
  }
}

