
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
$('code').value = (params.get('sala') || '').toUpperCase();
$('name').value = localStorage.getItem('fn_name') || '';
const net = neonSocket();
let joined = false;

async function askMotion() {
  try {
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      const r = await DeviceMotionEvent.requestPermission();
      if (r !== 'granted') throw new Error('Permiso de movimiento denegado');
    }
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      await DeviceOrientationEvent.requestPermission();
    }
    return true;
  } catch (e) { $('err').textContent = e.message || 'Sin acceso a los sensores'; return false; }
}

let wakeLock = null;
async function keepAwake() { try { wakeLock = await navigator.wakeLock?.request('screen'); } catch (e) {} }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && joined) keepAwake(); });

$('go').onclick = async () => {
  $('err').textContent = '';
  if (!window.isSecureContext) $('err').textContent = 'Aviso: los sensores necesitan HTTPS.';
  await askMotion(); // si falla, seguimos: en Android no hace falta permiso
  const name = $('name').value.trim() || 'Jugador';
  localStorage.setItem('fn_name', name);
  net.send({ t: 'join', code: $('code').value, name });
};
net.on('error', (r) => { $('err').textContent = r.error; });
net.on('joined', (r) => {
  if (joined) return;
  {
    joined = true;
    $('join').style.display = 'none';
    $('pad').style.display = 'flex';
    $('who').textContent = r.name;
    $('who').style.background = r.color;
    $('who').style.color = '#0a0014';
    $('hold').style.color = r.color;
    startSensors();
    keepAwake();
  }
});

// ---- Sensores ----
const s = { a: 0, x: 0, y: 0, z: 0, b: 0, g: 0, r: 0 };
let grav = null, peak = 0;
function startSensors() {
  window.addEventListener('devicemotion', (e) => {
    let x, y, z;
    if (e.acceleration && e.acceleration.x != null) {
      ({ x, y, z } = e.acceleration);
    } else if (e.accelerationIncludingGravity) {
      const g = e.accelerationIncludingGravity;
      if (!grav) grav = { x: g.x, y: g.y, z: g.z };
      grav.x = grav.x * 0.9 + g.x * 0.1; grav.y = grav.y * 0.9 + g.y * 0.1; grav.z = grav.z * 0.9 + g.z * 0.1;
      x = g.x - grav.x; y = g.y - grav.y; z = g.z - grav.z;
    } else return;
    s.x = x; s.y = y; s.z = z;
    const a = Math.hypot(x, y, z);
    s.a = a; if (a > peak) peak = a;
    const rr = e.rotationRate; s.r = rr ? Math.hypot(rr.alpha || 0, rr.beta || 0, rr.gamma || 0) : 0;
  });
  window.addEventListener('deviceorientation', (e) => { s.b = e.beta || 0; s.g = e.gamma || 0; });
  // envía ~30 veces/s el pico del intervalo, para no perder golpes rápidos
  setInterval(() => {
    const r1 = (v) => Math.round(v * 10) / 10;
    net.volatile({ t: 'm', d: { a: r1(peak), x: r1(s.x), y: r1(s.y), z: r1(s.z), b: r1(s.b), g: r1(s.g), r: Math.round(s.r) } });
    $('meter').firstElementChild.style.width = Math.min(100, peak * 3) + '%';
    peak = 0;
  }, 33);
}

// ---- Botón de mantener ----
const hold = $('hold');
const press = (down) => (ev) => { ev.preventDefault(); hold.classList.toggle('on', down); net.send({ t: 'btn', d: { down } }); };
hold.addEventListener('touchstart', press(true), { passive: false });
hold.addEventListener('touchend', press(false), { passive: false });
hold.addEventListener('touchcancel', press(false), { passive: false });
hold.addEventListener('mousedown', press(true));
hold.addEventListener('mouseup', press(false));

// ---- Mensajes de la pantalla ----
net.on('host', ({ msg }) => {
  if (msg.type === 'text') {
    $('title').textContent = msg.title || '';
    $('sub').textContent = msg.sub || '';
    hold.style.display = msg.button ? 'block' : 'none';
    if (msg.button) hold.textContent = msg.button;
  } else if (msg.type === 'vibrate') {
    navigator.vibrate?.(msg.ms || 100);
  } else if (msg.type === 'closed') {
    $('title').textContent = 'La partida terminó';
    $('sub').textContent = 'Recarga para unirte a otra sala';
    hold.style.display = 'none';
  }
});
net.on('close', () => { if (joined) { $('title').textContent = 'Conexión perdida'; $('sub').textContent = 'Recarga la página'; } });
