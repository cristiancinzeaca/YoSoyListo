// Promoción de la app de Google Play: solo en Android, en el navegador (no dentro de la app ni en portales).
window.PlayPromo = (function () {
  const PKG = 'es.yosoylisto.app';
  const KEY = 'ysl:playPromoHidden';
  const WEEK = 7 * 24 * 3600 * 1000;
  const ua = navigator.userAgent || '';
  const portal = (window.YSL && YSL.portal) || location.pathname === '/portal' || location.pathname.startsWith('/portal/');
  const eligible = /Android/i.test(ua) && !/YoSoyListoApp/.test(ua) && !portal;

  const url = (src) => `https://play.google.com/store/apps/details?id=${PKG}&referrer=${encodeURIComponent(`utm_source=web_${src}`)}`;

  function badge(src) {
    const a = document.createElement('a');
    a.className = 'play-btn';
    a.href = url(src);
    a.rel = 'noopener';
    a.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5v17a1 1 0 0 0 1.5.86l14.4-8.5a1 1 0 0 0 0-1.72L6.5 2.64A1 1 0 0 0 5 3.5z" fill="currentColor"/></svg>' +
      '<span><small>DISPONIBLE EN</small>Google Play</span>';
    return a;
  }

  function hiddenRecently() {
    const t = Number(storage.get(KEY) || 0);
    return t && Date.now() - t < WEEK;
  }

  // Tarjeta para el final de la partida (se puede cerrar; no vuelve a salir en 7 días).
  function endCard(src) {
    if (!eligible || hiddenRecently()) return null;
    const box = document.createElement('div');
    box.className = 'play-promo';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'play-promo-close';
    close.setAttribute('aria-label', 'Cerrar');
    close.textContent = '✕';
    close.addEventListener('click', () => {
      storage.set(KEY, String(Date.now()));
      box.remove();
    });
    const txt = document.createElement('p');
    txt.innerHTML = '<strong>¿Te ha gustado?</strong> Llévate Yo Soy Listo en el móvil 📲';
    box.append(close, txt, badge(src));
    return box;
  }

  return { eligible, badge, endCard };
})();
