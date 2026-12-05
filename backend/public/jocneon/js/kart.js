// =====================================================================
// 🏎️ NEON KART — carreras tipo Mario Kart, el móvil es el volante
// Inclinar = girar. Botón = usar objeto. 3 vueltas. Se rellena con CPU hasta 4 coches.
// =====================================================================
const KART_TRACK = [[260, 560], [320, 280], [640, 170], [1000, 230], [1180, 450], [1420, 250], [1700, 290], [1730, 620], [1560, 890], [1160, 910], [920, 730], [660, 900], [360, 860]];
const ITEMS = {
  turbo: { icon: '🚀', name: 'TURBO' },
  misil: { icon: '🎯', name: 'MISIL' },
  aceite: { icon: '🛢️', name: 'ACEITE' },
};

class Kart {
  static title = 'NEON KART'; static icon = '🏎️';
  static desc = 'Carreras con el móvil como volante. Coge cajas de objetos: turbo, misil y manchas de aceite.';
  constructor(api) { this.api = api; this.fx = new Particles(); this.shake = new Shake(); this.floats = []; }

  start(players) {
    this.LAPS = 3; this.HW = 72; this.buildTrack();
    const cpuNames = ['CPU Rayo', 'CPU Nova', 'CPU Turbo'], cpuColors = ['#ffffff', '#9d7bff', '#ff6b3d'];
    const entrants = players.map((p) => ({ p, cpu: !!p.bot }));
    for (let i = 0; entrants.length < 4; i++) entrants.push({ p: { id: 'cpu' + i, name: cpuNames[i], color: cpuColors[i] }, cpu: true });
    this.cars = entrants.map((e, i) => {
      const idx = this.N - 14 - Math.floor(i / 2) * 16, s = this.S[idx], side = i % 2 ? 1 : -1;
      return { p: e.p, cpu: e.cpu, x: s.x + s.nx * side * 30, y: s.y + s.ny * side * 30, ang: s.a, v: 0, steer: 0, tx: 0,
        sign: 1, calib: [], idx, lap: 0, check: true, finished: false, place: 0, item: null, spin: 0, boost: 0, immune: 0,
        trail: [], skill: rand(0.86, 0.95), lane: rand(-25, 25), itemT: rand(1, 3) };
    });
    this.boxes = [];
    [0.18, 0.42, 0.62, 0.84].forEach((k) => { const s = this.S[Math.floor(k * this.N)]; [-40, 0, 40].forEach((o) => this.boxes.push({ x: s.x + s.nx * o, y: s.y + s.ny * o, t: 0 })); });
    this.oil = []; this.missiles = []; this.finishOrder = []; this.time = 0;
    this.state = 'calib'; this.t = 5;
    this.cars.filter((c) => !c.cpu).forEach((c) => this.api.toPlayer(c.p.id, { type: 'text', title: '🏎️ Calibrando volante', sub: 'Pon el móvil en HORIZONTAL como un volante e INCLÍNALO A LA DERECHA', buttons: [] }));
  }

  buildTrack() {
    const P = KART_TRACK, n = P.length, S = [], per = 50;
    for (let i = 0; i < n; i++) {
      const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
      for (let j = 0; j < per; j++) {
        const t = j / per, t2 = t * t, t3 = t2 * t;
        const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        S.push({ x: f(p0[0], p1[0], p2[0], p3[0]), y: f(p0[1], p1[1], p2[1], p3[1]) });
      }
    }
    this.N = S.length;
    S.forEach((s, i) => { const q = S[(i + 1) % this.N]; s.a = Math.atan2(q.y - s.y, q.x - s.x); s.nx = -Math.sin(s.a); s.ny = Math.cos(s.a); });
    this.S = S;
    this.prerender();
  }

  prerender() {
    // la pista se dibuja una vez en un lienzo aparte (más rápido en teles)
    const c = document.createElement('canvas'); c.width = 1920; c.height = 1080;
    const g = c.getContext('2d'), S = this.S, path = () => { g.beginPath(); S.forEach((s, i) => (i ? g.lineTo(s.x, s.y) : g.moveTo(s.x, s.y))); g.closePath(); };
    g.fillStyle = '#07000f'; g.fillRect(0, 0, 1920, 1080);
    if (imgReady('city')) {
      g.drawImage(IMG.city, 0, 0, 1920, 1080);
      g.fillStyle = 'rgba(7,0,15,0.42)'; g.fillRect(0, 0, 1920, 1080);
    } else this.drawCity(g);
    this.drawTrack(g, path);
    this.bg = c;
  }

  drawCity(g) {
    const S = this.S;
    g.strokeStyle = '#22e4ff14'; g.lineWidth = 1;
    for (let x = 0; x < 1920; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1080); g.stroke(); }
    for (let y = 0; y < 1080; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(1920, y); g.stroke(); }
    // edificios en el interior y alrededor
    for (let i = 0; i < 70; i++) {
      const x = (i * 397) % 1920, y = (i * 211) % 1080, w = 30 + (i * 13) % 50, h = 30 + (i * 29) % 60;
      const s = S.reduce((m, p) => Math.min(m, Math.hypot(p.x - x - w / 2, p.y - y - h / 2)), 1e9);
      if (s < this.HW + 70) continue;
      g.fillStyle = '#140428'; g.fillRect(x, y, w, h);
      g.fillStyle = i % 2 ? '#ff2bd633' : '#22e4ff33';
      for (let k = 4; k < w - 4; k += 9) for (let m = 4; m < h - 4; m += 10) if ((k + m + i) % 3) g.fillRect(x + k, y + m, 4, 5);
    }
  }

  drawTrack(g, path) {
    const S = this.S;
    path(); g.lineJoin = 'round';
    g.shadowColor = '#22e4ff'; g.shadowBlur = 30; g.strokeStyle = '#22e4ff'; g.lineWidth = this.HW * 2 + 14; g.stroke();
    g.shadowBlur = 0; g.strokeStyle = '#ff2bd6'; g.lineWidth = this.HW * 2 + 6; g.stroke();
    g.strokeStyle = '#1a0b30'; g.lineWidth = this.HW * 2; g.stroke();
    g.setLineDash([24, 26]); g.strokeStyle = '#ffffff22'; g.lineWidth = 3; g.stroke(); g.setLineDash([]);
    // línea de meta
    const s = S[0];
    for (let k = -this.HW; k < this.HW; k += 12) for (let r = 0; r < 2; r++) {
      g.fillStyle = ((k / 12 + r) | 0) % 2 ? '#fff' : '#000';
      g.save(); g.translate(s.x + s.nx * k, s.y + s.ny * k); g.rotate(s.a); g.fillRect(r * 12 - 12, 0, 12, 12); g.restore();
    }
  }

  car(id) { return this.cars.find((c) => c.p.id === id && !c.cpu); }
  onMotion(id, d) {
    const c = this.car(id); if (!c || d.tx == null) return;
    c.tx = d.tx;
    if (this.state === 'calib' && this.t < 3.5) c.calib.push(d.tx);
  }
  onBtn(id, d) { const c = this.car(id); if (c && d.down && d.b === 'item') this.useItem(c); }

  sendItem(c) {
    if (c.cpu || c.finished) return;
    const it = c.item && ITEMS[c.item];
    this.api.toPlayer(c.p.id, it
      ? { type: 'text', title: `${it.icon} ${it.name}`, sub: 'Pulsa para usarlo', buttons: [{ id: 'item', label: `USAR ${it.icon}` }] }
      : { type: 'text', title: '🏁 ¡Corre!', sub: 'Inclina para girar. Pasa por las cajas ❓', buttons: [] });
  }

  useItem(c) {
    if (!c.item || this.state !== 'race' || c.finished) return;
    const it = c.item; c.item = null;
    if (it === 'turbo') { c.boost = 1.8; this.shake.hit(6, 0.2); }
    if (it === 'aceite') this.oil.push({ x: c.x - Math.cos(c.ang) * 40, y: c.y - Math.sin(c.ang) * 40, t: 25, owner: c, safe: 1 });
    if (it === 'misil') {
      const ranked = this.ranking(), i = ranked.indexOf(c);
      const target = i > 0 ? ranked[i - 1] : null;
      this.missiles.push({ x: c.x, y: c.y, ang: c.ang, target, t: 4, owner: c });
    }
    this.sendItem(c);
  }

  key(c) { return c.finished ? 1e9 - c.place : c.lap * this.N + c.idx; }
  ranking() { return [...this.cars].sort((a, b) => this.key(b) - this.key(a)); }

  nearest(c) {
    let best = c.idx, bd = 1e9;
    for (let k = -25; k <= 25; k++) {
      const i = (c.idx + k + this.N) % this.N, s = this.S[i], d = (s.x - c.x) ** 2 + (s.y - c.y) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    return { i: best, d: Math.sqrt(bd) };
  }

  spinOut(c, why) {
    if (c.spin > 0 || c.immune > 0) return;
    c.spin = 1.3; c.item = c.item; c.v *= 0.4;
    this.fx.burst(c.x, c.y, { n: 25, color: '#ffb020', speed: 350, size: 4 });
    this.float(c.x, c.y - 30, why, '#ffb020');
    if (!c.cpu) this.api.vibrate(c.p.id, 300);
  }
  float(x, y, text, color, size = 34) { this.floats.push({ x, y, text, color, size, t: 1.2 }); }

  update(dt) {
    this.fx.update(dt); this.shake.update(dt);
    this.floats.forEach((f) => { f.t -= dt; f.y -= 40 * dt; }); this.floats = this.floats.filter((f) => f.t > 0);
    this.t -= dt;
    if (this.state === 'calib') {
      if (this.t <= 0) {
        this.cars.forEach((c) => {
          if (c.cpu) return;
          const avg = c.calib.length ? c.calib.reduce((a, b) => a + b, 0) / c.calib.length : 0;
          c.sign = avg < -1 ? -1 : 1;
        });
        this.state = 'count'; this.t = 3.5;
        this.api.toAll({ type: 'text', title: '¡Prepárate!', sub: 'Volante recto…', buttons: [] });
      }
      return;
    }
    if (this.state === 'count') {
      if (this.t <= 0) { this.state = 'race'; this.api.vibrateAll(200); this.cars.forEach((c) => this.sendItem(c)); }
      return;
    }
    if (this.state === 'race' || this.state === 'end') this.time += dt;
    const N = this.N;
    for (const c of this.cars) {
      // dirección
      if (c.cpu) {
        const ahead = this.S[(c.idx + 16) % N];
        const tx = ahead.x + ahead.nx * c.lane, ty = ahead.y + ahead.ny * c.lane;
        c.steer = clamp(angDiff(c.ang, Math.atan2(ty - c.y, tx - c.x)) * 2.5, -1, 1);
        if (c.item && this.state === 'race') { c.itemT -= dt; if (c.itemT <= 0) { this.useItem(c); c.itemT = rand(1, 3); } }
      } else {
        const s = clamp((c.tx * c.sign) / 5, -1, 1);
        c.steer = Math.abs(s) < 0.08 ? 0 : s;
      }
      const near = this.nearest(c); const off = near.d > this.HW;
      // vueltas
      if (c.idx > N * 0.4 && c.idx < N * 0.6) c.check = true;
      if (c.check && c.idx > N * 0.85 && near.i < N * 0.15) {
        c.lap++; c.check = false;
        if (c.lap > this.LAPS && !c.finished) {
          c.finished = true; c.place = this.finishOrder.length + 1; c.time = this.time; this.finishOrder.push(c);
          this.fx.burst(c.x, c.y, { n: 60, color: c.p.color, speed: 500, size: 5, life: 1 });
          if (!c.cpu) this.api.toPlayer(c.p.id, { type: 'text', title: `🏁 ¡META! ${c.place}º`, sub: 'Mira la pantalla', buttons: [] });
          if (this.state === 'race') { this.state = 'end'; this.t = 25; }
        } else if (c.lap > 1 && !c.cpu && !c.finished) this.api.toPlayer(c.p.id, { type: 'vibrate', ms: 80 });
      }
      c.idx = near.i;
      // física
      const racing = this.state === 'race' || this.state === 'end';
      c.boost -= dt; c.immune -= dt;
      if (c.spin > 0) { c.spin -= dt; c.ang += 11 * dt; c.v *= Math.pow(0.2, dt); }
      else if (racing) {
        let maxV = 380 * (c.cpu ? c.skill : 1);
        if (c.boost > 0) maxV *= 1.55;
        if (off) maxV *= near.d > this.HW + 45 ? 0.28 : 0.45; // atajar por fuera no compensa
        if (c.finished) maxV *= 0.5;
        c.v += (maxV - c.v) * Math.min(1, (c.v < maxV ? 1.4 : 3) * dt);
        c.ang += c.steer * 2.9 * dt * clamp(c.v / 220, 0.3, 1.1);
      }
      c.x = clamp(c.x + Math.cos(c.ang) * c.v * dt, 20, 1900); c.y = clamp(c.y + Math.sin(c.ang) * c.v * dt, 20, 1060);
      c.trail.push({ x: c.x, y: c.y }); if (c.trail.length > 14) c.trail.shift();
      if (off && c.v > 100 && Math.random() < 0.4) this.fx.burst(c.x, c.y, { n: 1, color: '#8a6b9e', speed: 60, size: 5, life: 0.5 });
      if (c.boost > 0) this.fx.burst(c.x - Math.cos(c.ang) * 22, c.y - Math.sin(c.ang) * 22, { n: 2, color: '#ffb020', speed: 120, size: 4, life: 0.3, dir: c.ang + Math.PI, spread: 0.6 });
      // cajas
      for (const b of this.boxes) {
        if (b.t > 0 || c.item || Math.hypot(b.x - c.x, b.y - c.y) > 28) continue;
        b.t = 3;
        const pool = this.ranking().indexOf(c) === 0 ? ['aceite', 'aceite', 'misil'] : ['turbo', 'misil', 'aceite', 'turbo'];
        c.item = pool[Math.floor(Math.random() * pool.length)];
        this.fx.burst(b.x, b.y, { n: 14, color: '#b6ff3b', speed: 250, size: 3 });
        this.sendItem(c);
      }
      // aceite
      for (const o of this.oil) {
        if (o.t <= 0 || (o.owner === c && o.safe > 0) || Math.hypot(o.x - c.x, o.y - c.y) > 30) continue;
        o.t = 0; this.spinOut(c, '¡Aceite!');
      }
    }
    // choques entre coches
    for (let i = 0; i < this.cars.length; i++) for (let j = i + 1; j < this.cars.length; j++) {
      const a = this.cars[i], b = this.cars[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d > 0 && d < 30) { const k = (30 - d) / 2; a.x -= dx / d * k; a.y -= dy / d * k; b.x += dx / d * k; b.y += dy / d * k; a.v *= 0.98; b.v *= 0.98; }
    }
    this.boxes.forEach((b) => (b.t -= dt));
    this.oil.forEach((o) => { o.t -= dt; o.safe -= dt; }); this.oil = this.oil.filter((o) => o.t > 0);
    for (const m of this.missiles) {
      m.t -= dt;
      if (m.target && !m.target.finished) m.ang += clamp(angDiff(m.ang, Math.atan2(m.target.y - m.y, m.target.x - m.x)), -6 * dt, 6 * dt);
      m.x += Math.cos(m.ang) * 720 * dt; m.y += Math.sin(m.ang) * 720 * dt;
      this.fx.burst(m.x, m.y, { n: 1, color: '#ff3b5c', speed: 30, size: 4, life: 0.3 });
      for (const c of this.cars) if (c !== m.owner && Math.hypot(c.x - m.x, c.y - m.y) < 26) {
        m.t = 0; this.spinOut(c, '¡BOOM!'); this.shake.hit(14, 0.3);
        this.fx.burst(m.x, m.y, { n: 40, color: '#ff3b5c', speed: 500, size: 6 });
      }
    }
    this.missiles = this.missiles.filter((m) => m.t > 0);
    if (this.state === 'race' && this.time > 240) { this.state = 'end'; this.t = 0; }
    if (this.state === 'end' && (this.t <= 0 || this.cars.every((c) => c.finished || c.cpu))) {
      this.ranking().filter((c) => !c.finished).forEach((c) => { c.finished = true; c.place = this.finishOrder.length + 1; this.finishOrder.push(c); });
      this.state = 'done'; this.t = 2.5;
    }
    if (this.state === 'done' && this.t <= 0) this.finished = true;
  }

  results() {
    return this.cars.filter((c) => !c.p.id.startsWith('cpu')).map((c) => ({
      id: c.p.id, value: 100 - c.place,
      label: `${c.place}º${c.time ? ' · ' + c.time.toFixed(1) + 's' : ''}`,
    }));
  }

  drawCar(ctx, c, place) {
    // estela
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = c.p.color; ctx.lineCap = 'round';
    for (let i = 1; i < c.trail.length; i++) {
      ctx.globalAlpha = i / c.trail.length * 0.5; ctx.lineWidth = i / c.trail.length * 10;
      ctx.beginPath(); ctx.moveTo(c.trail[i - 1].x, c.trail[i - 1].y); ctx.lineTo(c.trail[i].x, c.trail[i].y); ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.ang);
    const spr = KART_SPRITE[c.p.color];
    if (spr && imgReady(spr)) {
      if (c.boost > 0) { ctx.shadowColor = c.p.color; ctx.shadowBlur = 30; }
      ctx.drawImage(IMG[spr], -32, -20, 64, 40);
      ctx.restore();
      this.drawTag(ctx, c, place);
      return;
    }
    ctx.fillStyle = '#000'; [[-12, -13], [-12, 9], [8, -13], [8, 9]].forEach(([x, y]) => ctx.fillRect(x, y, 10, 5));
    ctx.shadowColor = c.p.color; ctx.shadowBlur = c.boost > 0 ? 35 : 18; ctx.fillStyle = c.p.color;
    roundRect(ctx, -19, -10, 38, 20, 7); ctx.fill();
    ctx.shadowBlur = 0; ctx.fillStyle = '#0a0014'; roundRect(ctx, -6, -6, 12, 12, 4); ctx.fill();
    ctx.fillStyle = '#ffffffcc'; ctx.fillRect(14, -8, 4, 4); ctx.fillRect(14, 4, 4, 4);
    ctx.fillStyle = c.p.color; ctx.fillRect(-23, -12, 4, 24);
    ctx.restore();
    this.drawTag(ctx, c, place);
  }

  drawTag(ctx, c, place) {
    if (c.spin > 0) glow(ctx, '💫', c.x, c.y - 26, 26, '#fff');
    ctx.fillStyle = '#0a0014cc'; roundRect(ctx, c.x - 50, c.y - 58, 100, 26, 8); ctx.fill();
    glow(ctx, `${place}º ${c.p.name}`, c.x, c.y - 39, 18, c.p.color);
  }

  draw(ctx, W, H) {
    ctx.save(); this.shake.apply(ctx);
    ctx.drawImage(this.bg, 0, 0, W, H);
    const t = performance.now() / 1000;
    for (const b of this.boxes) {
      if (b.t > 0) continue;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(t * 2); ctx.shadowColor = '#b6ff3b'; ctx.shadowBlur = 20;
      ctx.fillStyle = '#b6ff3b33'; ctx.strokeStyle = '#b6ff3b'; ctx.lineWidth = 3; ctx.fillRect(-13, -13, 26, 26); ctx.strokeRect(-13, -13, 26, 26); ctx.restore();
      glow(ctx, '?', b.x, b.y + 8, 22, '#fff');
    }
    for (const o of this.oil) { ctx.fillStyle = '#000000dd'; ctx.beginPath(); ctx.ellipse(o.x, o.y, 26, 18, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#9d7bff88'; ctx.lineWidth = 2; ctx.stroke(); }
    for (const m of this.missiles) { ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.ang); ctx.shadowColor = '#ff3b5c'; ctx.shadowBlur = 20; ctx.fillStyle = '#ff3b5c'; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-10, -7); ctx.lineTo(-10, 7); ctx.fill(); ctx.restore(); }
    const ranked = this.ranking();
    [...this.cars].sort((a, b) => a.y - b.y).forEach((c) => this.drawCar(ctx, c, ranked.indexOf(c) + 1));
    this.fx.draw(ctx);
    this.floats.forEach((f) => { ctx.save(); ctx.globalAlpha = Math.min(1, f.t * 2); glow(ctx, f.text, f.x, f.y, f.size, f.color); ctx.restore(); });
    ctx.restore();
    // marcador
    ctx.fillStyle = '#0a0014dd'; roundRect(ctx, 20, 20, 330, 60 + ranked.length * 46, 18); ctx.fill();
    ctx.strokeStyle = '#22e4ff66'; ctx.lineWidth = 2; ctx.stroke();
    glow(ctx, '🏎️ NEON KART', 40, 62, 30, '#22e4ff', 'left');
    ranked.forEach((c, i) => {
      const y = 112 + i * 46, lap = Math.min(Math.max(c.lap, 1), this.LAPS);
      glow(ctx, `${i + 1}º`, 40, y, 26, '#fff', 'left');
      glow(ctx, c.p.name, 90, y, 26, c.p.color, 'left');
      glow(ctx, c.finished ? '🏁' : `${c.item ? ITEMS[c.item].icon + ' ' : ''}V${lap}/${this.LAPS}`, 330, y, 22, '#ffffffcc', 'right');
    });
    glow(ctx, `${this.time.toFixed(1)}s`, W - 40, 70, 40, '#fff', 'right');
    if (this.state === 'calib') {
      ctx.fillStyle = '#0a0014cc'; ctx.fillRect(0, 0, W, H);
      glow(ctx, '📱 MÓVIL EN HORIZONTAL, COMO UN VOLANTE', W / 2, 420, 64, '#22e4ff');
      glow(ctx, 'INCLÍNALO A LA DERECHA ➡️', W / 2, 540, 80, '#ffb020');
      glow(ctx, `${Math.ceil(this.t)}`, W / 2, 700, 100, '#fff');
    }
    if (this.state === 'count') glow(ctx, this.t > 0.6 ? `${Math.ceil(this.t - 0.5)}` : '¡YA!', W / 2, H / 2 + 60, 220, this.t > 0.6 ? '#fff' : '#b6ff3b');
    if (this.state === 'end' && this.finishOrder.length) glow(ctx, `🏁 ${this.finishOrder[0].p.name} gana · fin en ${Math.ceil(this.t)}s`, W / 2, H - 40, 40, this.finishOrder[0].p.color);
  }
}
