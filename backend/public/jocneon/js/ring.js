// =====================================================================
// 🥊 RING NEÓN — boxeo 1 contra 1
// Golpe = movimiento brusco del móvil. Botones: cubrirse (mantener) y esquivar.
// Con 3-4 jugadores: "el ganador se queda". Con 1 jugador: contra la CPU.
// =====================================================================
class Ring {
  static title = 'RING NEÓN'; static icon = '🥊';
  static desc = 'Boxeo 1 contra 1. Golpea con el móvil, cúbrete, esquiva y carga el SUPER GOLPE.';
  constructor(api) { this.api = api; this.fx = new Particles(); this.shake = new Shake(); this.floats = []; }

  start(players) {
    this.people = players.map((p) => ({ p, wins: 0, dmg: 0 }));
    if (this.people.length === 1) this.people.push({ p: { id: 'cpu', name: 'CPU TITÁN', color: '#ffffff', cpu: true }, wins: 0, dmg: 0 });
    this.queue = [...this.people];
    this.fights = this.people.length - 1; this.fightN = 0;
    this.newFight(this.queue.shift(), this.queue.shift());
  }

  newFighter(person, x, dir) {
    return { person, p: person.p, cpu: !!(person.p.cpu || person.p.bot), x, dir, hp: 100, st: 100, sup: 0,
      state: 'idle', t: 0, cd: 0, dodgeCd: 0, blockHeld: false, flash: 0, ext: 0, superPunch: false, aiT: 1, reacted: false, blockT: 0 };
  }

  newFight(a, b) {
    this.fightN++;
    this.F = [this.newFighter(a, 790, 1), this.newFighter(b, 1130, -1)];
    this.state = 'intro'; this.t = 3; this.clock = 60; this.slow = 1;
    const fighters = new Set(this.F.map((f) => f.p.id));
    this.people.forEach(({ p }) => {
      if (p.cpu) return;
      this.api.toPlayer(p.id, fighters.has(p.id)
        ? { type: 'text', title: '¡A pelear!', sub: 'Golpea moviendo el móvil. Sujétalo fuerte.', buttons: [{ id: 'block', label: '🛡️ CUBRIRSE (mantén)' }, { id: 'dodge', label: '💨 ESQUIVAR' }] }
        : { type: 'text', title: 'Mira el combate', sub: 'Te toca contra el ganador' });
    });
  }

  fighter(id) { return this.F.find((f) => f.p.id === id && !f.cpu); }
  other(f) { return this.F[0] === f ? this.F[1] : this.F[0]; }
  canAct(f) { return this.state === 'fight' && f.state !== 'hit' && f.state !== 'ko'; }

  onMotion(id, d) {
    const f = this.fighter(id);
    if (f && d.a > 14) this.punch(f, d.a);
  }
  onBtn(id, d) {
    const f = this.fighter(id); if (!f) return;
    if (d.b === 'block') f.blockHeld = d.down;
    if (d.b === 'dodge' && d.down) this.dodge(f);
  }

  punch(f, a) {
    if (!this.canAct(f) || f.cd > 0 || f.blockHeld || f.state === 'dodge') return;
    const tired = f.st < 18;
    f.power = tired ? 0.15 : clamp((a - 14) / 20, 0.1, 1);
    f.st = Math.max(0, f.st - 18);
    f.superPunch = f.sup >= 100 && !tired;
    if (f.superPunch) f.sup = 0;
    f.state = 'wind'; f.t = f.superPunch ? 0.22 : 0.12; f.cd = 0.38;
    if (tired) this.float(f.x, 400, 'cansado…', '#aaaaaa');
  }

  dodge(f) {
    if (!this.canAct(f) || f.dodgeCd > 0) return;
    f.state = 'dodge'; f.t = 0.4; f.dodgeCd = 1.0; f.st = Math.max(0, f.st - 8);
  }

  land(f) {
    const o = this.other(f);
    const hx = o.x - o.dir * 10, hy = 520;
    if (o.state === 'dodge') { this.float(o.x, 380, '¡ESQUIVA!', '#22e4ff'); return; }
    const blocking = o.blockHeld && o.state !== 'hit';
    let dmg = 5 + 9 * f.power;
    if (f.superPunch) dmg *= 2.2;
    if (blocking) dmg *= f.superPunch ? 0.5 : 0.25;
    dmg = Math.round(dmg);
    o.hp = Math.max(0, o.hp - dmg); f.person.dmg += dmg;
    if (blocking && !f.superPunch) {
      o.st = Math.max(0, o.st - 10); f.sup = Math.min(100, f.sup + 5);
      this.fx.burst(hx, hy, { n: 8, color: '#22e4ff', speed: 250, size: 3 });
      this.float(o.x, 380, `🛡️ ${dmg}`, '#22e4ff');
      if (!o.cpu) this.api.vibrate(o.p.id, 40);
    } else {
      o.state = 'hit'; o.t = f.superPunch ? 0.6 : 0.28; o.flash = 0.15;
      if (!f.superPunch) f.sup = Math.min(100, f.sup + 14);
      this.fx.burst(hx, hy, { n: f.superPunch ? 60 : 18, color: f.p.color, speed: f.superPunch ? 900 : 450, size: f.superPunch ? 7 : 4, dir: f.dir > 0 ? 0 : Math.PI, spread: 1.6 });
      this.fx.burst(hx, hy, { n: 6, color: '#ffffff', speed: 300, size: 3 });
      this.shake.hit(f.superPunch ? 40 : 8 + 10 * f.power, f.superPunch ? 0.5 : 0.15);
      this.float(o.x, 360, f.superPunch ? `¡SUPER! -${dmg}` : `-${dmg}`, f.superPunch ? '#ffb020' : '#ff3b5c', f.superPunch ? 70 : 50);
      if (!o.cpu) this.api.vibrate(o.p.id, f.superPunch ? 400 : 120);
      if (!f.cpu) this.api.vibrate(f.p.id, 60);
    }
    if (o.hp <= 0) this.ko(f, o);
  }

  ko(w, l) {
    l.state = 'ko'; this.state = 'ko'; this.t = 3; this.slow = 0.3; this.winner = w;
    this.shake.hit(50, 0.6);
    this.fx.burst(960, 300, { n: 120, color: w.p.color, speed: 900, size: 6, gravity: 600, life: 1.5 });
  }

  float(x, y, text, color, size = 50) { this.floats.push({ x, y, text, color, size, t: 1.1 }); }

  ai(f, dt) {
    const o = this.other(f);
    if (o.state === 'wind' && !f.reacted) {
      f.reacted = true; const r = Math.random();
      if (r < 0.3) { f.blockHeld = true; f.blockT = 0.5; } else if (r < 0.45) this.dodge(f);
    }
    if (o.state !== 'wind') f.reacted = false;
    if (f.blockT > 0) { f.blockT -= dt; if (f.blockT <= 0) f.blockHeld = false; }
    f.aiT -= dt;
    if (f.aiT <= 0) { f.aiT = rand(0.35, 0.95); if (f.st > 25 && !f.blockHeld) this.punch(f, rand(16, 32)); }
  }

  endFight(winner) {
    winner.person.wins++;
    const loser = this.other(winner).person;
    if (this.fightN >= this.fights) { this.finished = true; return; }
    this.queue.push(loser);
    this.newFight(winner.person, this.queue.shift());
  }

  update(rdt) {
    const dt = rdt * this.slow;
    this.fx.update(dt); this.shake.update(rdt);
    this.floats.forEach((x) => { x.t -= rdt; x.y -= 60 * rdt; }); this.floats = this.floats.filter((x) => x.t > 0);
    if (this.state === 'intro') {
      this.t -= rdt;
      if (this.t <= 0) { this.state = 'fight'; this.api.vibrateAll(150); }
      return;
    }
    if (this.state === 'fight') {
      this.clock -= dt;
      if (this.clock <= 0) {
        this.state = 'timeup'; this.t = 2.5;
        const [a, b] = this.F;
        this.winner = a.hp === b.hp ? (a.person.dmg >= b.person.dmg ? a : b) : a.hp > b.hp ? a : b;
      }
    }
    for (const f of this.F) {
      f.cd -= dt; f.dodgeCd -= dt; f.flash -= dt;
      if (this.state === 'fight' && f.cpu) this.ai(f, dt);
      if (f.state !== 'ko') f.st = Math.min(100, f.st + (f.blockHeld ? 10 : 22) * dt);
      if (f.state === 'wind') { f.t -= dt; f.ext = 0; if (f.t <= 0) { f.state = 'punch'; f.t = 0.2; this.land(f); } }
      else if (f.state === 'punch') { f.t -= dt; f.ext = Math.sin((1 - f.t / 0.2) * Math.PI); if (f.t <= 0) { f.state = 'idle'; f.superPunch = false; f.ext = 0; } }
      else if (f.state === 'hit' || f.state === 'dodge') { f.t -= dt; if (f.t <= 0) f.state = 'idle'; }
    }
    if (this.state === 'ko' || this.state === 'timeup') {
      this.t -= rdt; if (this.state === 'ko') this.slow = Math.min(1, this.slow + rdt * 0.3);
      if (this.t <= 0) this.endFight(this.winner);
    }
  }

  results() {
    return this.people.filter((x) => !x.p.cpu).map((x) => ({ id: x.p.id, value: x.wins * 10000 + x.dmg, label: `${x.wins} victoria${x.wins === 1 ? '' : 's'}` }));
  }

  // ---------- dibujo ----------
  drawArena(ctx, W, H) {
    if (imgReady('ring')) {
      ctx.drawImage(IMG.ring, 0, 0, W, H);
      // luz que parpadea con el público cuando hay K.O.
      if (this.state === 'ko') { ctx.fillStyle = `rgba(255,43,214,${0.15 + 0.15 * Math.sin(performance.now() / 60)})`; ctx.fillRect(0, 0, W, H); }
      return;
    }
    drawSynthwave(ctx, W, H, 0.42, 0.3);
    // focos
    const t = performance.now() / 1000;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    [[400, '#ff2bd6'], [1520, '#22e4ff']].forEach(([x, c], i) => {
      const tx = 960 + Math.sin(t * 0.7 + i * 2) * 300;
      const g = ctx.createLinearGradient(x, 0, tx, 820); g.addColorStop(0, c + '55'); g.addColorStop(1, c + '00');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 20, 0); ctx.lineTo(x + 20, 0); ctx.lineTo(tx + 220, 840); ctx.lineTo(tx - 220, 840); ctx.fill();
    });
    ctx.restore();
    // lona del ring
    ctx.fillStyle = '#1b0838';
    ctx.beginPath(); ctx.moveTo(380, 640); ctx.lineTo(1540, 640); ctx.lineTo(1760, 900); ctx.lineTo(160, 900); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ff2bd6'; ctx.lineWidth = 4; ctx.save(); ctx.shadowColor = '#ff2bd6'; ctx.shadowBlur = 20; ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#ffffff10'; ctx.font = '900 120px system-ui'; ctx.textAlign = 'center'; ctx.fillText('NEÓN', 960, 820);
    // cuerdas y postes
    const ropes = ['#ff2bd6', '#ffffff', '#22e4ff'];
    [[380, 640, 1540, 640], [160, 900, 380, 640], [1760, 900, 1540, 640]].forEach(([x1, y1, x2, y2]) => {
      ropes.forEach((c, i) => {
        ctx.save(); ctx.strokeStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 12; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x1, y1 - 70 - i * 60); ctx.lineTo(x2, y2 - 70 - i * 60); ctx.stroke(); ctx.restore();
      });
    });
    [[380, 640], [1540, 640], [160, 900], [1760, 900]].forEach(([x, y]) => { ctx.fillStyle = '#2a0d55'; ctx.fillRect(x - 10, y - 220, 20, 220); });
  }

  drawCrowd(ctx, W, H) {
    const t = performance.now() / 1000, hype = this.state === 'ko' ? 3 : 1;
    ctx.fillStyle = '#050009';
    for (let i = 0; i < 34; i++) {
      const x = i * 60 + 10, j = Math.abs(Math.sin(t * 4 * hype + i * 1.7)) * 14 * hype, y = H - 40 - (i % 3) * 18 - j;
      ctx.beginPath(); ctx.arc(x, y - 52, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(x - 30, y - 30, 60, 90);
      if (i % 5 === 0) { ctx.strokeStyle = '#050009'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x + 20, y - 25); ctx.lineTo(x + 34, y - 80 - j); ctx.stroke(); }
    }
  }

  drawFighter(ctx, f) {
    const c = f.p.color, base = 880, t = performance.now() / 1000;
    if (f.state === 'ko') {
      ctx.save(); ctx.translate(f.x - f.dir * 60, base - 40); ctx.rotate(-f.dir * Math.PI / 2 * 0.95);
      this.body(ctx, f, 0, 40, c, 0, 'ko'); ctx.restore();
      glow(ctx, '💫', f.x - f.dir * 120, base - 110 + Math.sin(t * 6) * 8, 50, '#fff');
      return;
    }
    let x = f.x, lean = 0;
    if (f.state === 'dodge') { x -= f.dir * 70; lean = -f.dir * 0.25; }
    if (f.state === 'hit') { x -= f.dir * 35; lean = -f.dir * 0.12; }
    if (f.state === 'punch') x += f.dir * 25 * f.ext;
    const bob = Math.sin(t * 7 + (f.dir > 0 ? 0 : 1.5)) * 6;
    ctx.fillStyle = '#00000088'; ctx.beginPath(); ctx.ellipse(x, base + 6, 90, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(x, base); ctx.rotate(lean);
    this.body(ctx, f, 0, bob, c, f.ext, f.state);
    ctx.restore();
  }

  body(ctx, f, x, bob, c, ext, state) {
    const d = f.dir, flash = f.flash > 0;
    const stroke = flash ? '#ffffff' : c;
    ctx.lineCap = 'round';
    // piernas
    ctx.strokeStyle = '#2a0d55'; ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(x - 18, -150 + bob); ctx.lineTo(x - 45 * d, 0); ctx.moveTo(x + 18, -150 + bob); ctx.lineTo(x + 40 * d, 0); ctx.stroke();
    ctx.fillStyle = c; ctx.fillRect(x - 60 * d - 18, -12, 36, 14); ctx.fillRect(x + 40 * d - 18, -12, 36, 14);
    // torso + pantalón
    ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = 25;
    ctx.fillStyle = flash ? '#ffffff' : '#1a0636'; ctx.strokeStyle = stroke; ctx.lineWidth = 5;
    roundRect(ctx, x - 42, -320 + bob, 84, 175, 30); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c; roundRect(ctx, x - 46, -175 + bob, 92, 50, 12); ctx.fill();
    // cabeza
    const hx = x + 6 * d, hy = -360 + bob;
    ctx.fillStyle = flash ? '#ffffff' : '#1a0636';
    ctx.beginPath(); ctx.arc(hx, hy, 38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c; ctx.fillRect(hx - 6 * d - 2 + (d > 0 ? 0 : -26), hy - 10, 30, 10); // visera
    ctx.restore();
    // brazos y guantes
    const shF = { x: x + 28 * d, y: -290 + bob }, shB = { x: x - 12 * d, y: -295 + bob };
    let gF, gB;
    if (state === 'ko') { gF = { x: x + 70 * d, y: -240 }; gB = { x: x - 50 * d, y: -230 }; }
    else if (f.blockHeld && state !== 'hit') { gF = { x: x + 62 * d, y: -380 + bob }; gB = { x: x + 58 * d, y: -330 + bob }; }
    else if (state === 'wind') { gF = { x: x + 15 * d, y: -310 + bob }; gB = { x: x + 45 * d, y: -330 + bob }; }
    else { gF = { x: x + (75 + ext * 170) * d, y: -345 + bob - ext * 10 }; gB = { x: x + 48 * d, y: -335 + bob }; }
    const arm = (s, g) => { ctx.strokeStyle = '#2a0d55'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(g.x, g.y); ctx.stroke(); };
    arm(shB, gB); arm(shF, gF);
    const big = f.superPunch ? 1.5 : 1;
    const glove = (g, r) => {
      ctx.save(); ctx.shadowColor = f.sup >= 100 ? '#ffb020' : c; ctx.shadowBlur = f.sup >= 100 ? 40 : 20;
      ctx.fillStyle = flash ? '#ffffff' : c; ctx.beginPath(); ctx.arc(g.x, g.y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    };
    glove(gB, 26); glove(gF, 28 * (state === 'punch' ? big : 1));
    if (state === 'punch' && f.superPunch) this.fx.burst(gF.x + f.x, gF.y + 880, { n: 2, color: '#ffb020', speed: 80, size: 5, life: 0.3 });
  }

  drawHUD(ctx, W) {
    this.F.forEach((f, i) => {
      const left = i === 0, x = left ? 80 : W - 80, w = 700, al = left ? 'left' : 'right';
      glow(ctx, f.p.name + (f.person.wins ? ' ' + '🏆'.repeat(f.person.wins) : ''), x, 80, 44, f.p.color, al);
      const bx = left ? x : x - w;
      ctx.fillStyle = '#1a0636'; roundRect(ctx, bx, 100, w, 34, 10); ctx.fill();
      const hpw = w * f.hp / 100;
      ctx.save(); ctx.shadowColor = f.p.color; ctx.shadowBlur = 20; ctx.fillStyle = f.hp > 30 ? f.p.color : '#ff3b5c';
      roundRect(ctx, left ? bx : bx + w - hpw, 100, Math.max(1, hpw), 34, 10); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#ffffff22'; ctx.fillRect(bx, 142, w, 8);
      ctx.fillStyle = '#b6ff3b'; const sw = w * f.st / 100; ctx.fillRect(left ? bx : bx + w - sw, 142, sw, 8);
      const supw = 300 * f.sup / 100;
      ctx.fillStyle = '#ffffff15'; ctx.fillRect(left ? bx : bx + w - 300, 158, 300, 10);
      ctx.fillStyle = '#ffb020'; ctx.fillRect(left ? bx : bx + w - supw, 158, supw, 10);
      if (f.sup >= 100) glow(ctx, '⚡ SUPER LISTO', left ? bx + 310 : bx + w - 310, 172, 26, '#ffb020', al);
    });
    if (this.state === 'fight' || this.state === 'timeup') {
      ctx.fillStyle = '#0a0014cc'; roundRect(ctx, W / 2 - 80, 60, 160, 100, 20); ctx.fill();
      glow(ctx, `${Math.max(0, Math.ceil(this.clock))}`, W / 2, 135, 70, this.clock < 10 ? '#ff3b5c' : '#fff');
    }
  }

  draw(ctx, W, H) {
    ctx.save(); this.shake.apply(ctx);
    this.drawArena(ctx, W, H);
    this.F.forEach((f) => this.drawFighter(ctx, f));
    this.fx.draw(ctx);
    this.floats.forEach((x) => { ctx.save(); ctx.globalAlpha = Math.min(1, x.t * 2); glow(ctx, x.text, x.x, x.y, x.size, x.color); ctx.restore(); });
    if (!imgReady('ring')) this.drawCrowd(ctx, W, H);
    ctx.restore();
    this.drawHUD(ctx, W);
    if (this.state === 'intro') {
      ctx.fillStyle = '#0a0014aa'; ctx.fillRect(0, 0, W, H);
      const [a, b] = this.F;
      glow(ctx, a.p.name, W / 2 - 80, 470, 110, a.p.color, 'right');
      glow(ctx, 'VS', W / 2, 480, 90, '#fff');
      glow(ctx, b.p.name, W / 2 + 80, 470, 110, b.p.color, 'left');
      glow(ctx, this.fights > 1 ? `Combate ${this.fightN}/${this.fights}` : 'Combate único', W / 2, 590, 40, '#ffffffaa');
      glow(ctx, this.t > 1 ? `${Math.ceil(this.t - 1)}` : '¡FIGHT!', W / 2, 760, 120, '#ffb020');
    }
    if (this.state === 'ko') glow(ctx, 'K.O.!', W / 2, 520, 260, '#ff3b5c');
    if (this.state === 'timeup') glow(ctx, `¡TIEMPO! Gana ${this.winner.p.name}`, W / 2, 520, 90, this.winner.p.color);
  }
}
