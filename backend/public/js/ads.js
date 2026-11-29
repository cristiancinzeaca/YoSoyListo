// Anuncios de la app de Android (AdMob, a través de window.YSLAds que pone MainActivity).
// En la web y en los portales no hace nada. Reglas:
// - Con recompensa: solo si el jugador lo pide (botón «Ver un anuncio»); las monedas las da el servidor
//   cuando AdMob confirma el anuncio (llamada firmada), con tope diario.
// - A pantalla completa: como mucho uno cada 3 «Jugar otra vez», nunca durante una partida.
window.Ads = (function () {
  const native = () => (window.YSLAds && typeof window.YSLAds.available === 'function' ? window.YSLAds : null);
  const waiters = {};
  window.YSLAdsCallback = (kind, result) => {
    const w = waiters[kind];
    delete waiters[kind];
    if (w) w(String(result));
  };
  const wait = (kind, ms) =>
    new Promise((resolve) => {
      waiters[kind] = resolve;
      setTimeout(() => {
        if (waiters[kind] === resolve) {
          delete waiters[kind];
          resolve('timeout');
        }
      }, ms);
    });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function available() {
    try {
      return !!native() && native().available();
    } catch {
      return false;
    }
  }

  async function watchForCoins() {
    if (!available()) return { ok: false, message: 'Los anuncios solo están en la app de Android.' };
    const voucher = await api.post('/api/ads/reward', {});
    const done = wait('rewarded', 5 * 60_000);
    native().showRewarded(String(Player.data.id), voucher.nonce);
    const result = await done;
    if (result !== 'earned') {
      return {
        ok: false,
        message: result === 'unavailable' ? 'Ahora mismo no hay anuncios. Prueba dentro de un rato.' : 'Mira el anuncio hasta el final para ganar las monedas.',
      };
    }
    for (let i = 0; i < 12; i++) {
      await sleep(1500);
      const s = await api.get(`/api/ads/reward/${voucher.nonce}`);
      if (s.status === 'granted') {
        Wallet.setCoins(s.balance);
        return { ok: true, coins: s.coins, balance: s.balance };
      }
      if (s.status === 'over_cap') return { ok: false, message: 'Ya has llegado al máximo de anuncios de hoy.' };
    }
    return { ok: false, message: 'Tus monedas están en camino: aparecerán en unos segundos.' };
  }

  // Pone el botón «Ver un anuncio» dentro de `parent` (si estamos en la app y quedan anuncios hoy).
  async function rewardButton(parent, { onCoins } = {}) {
    if (!parent || !available() || !Player.has()) return;
    let st;
    try {
      st = await api.get('/api/ads/status');
    } catch {
      return;
    }
    parent.querySelector(':scope > .ad-reward')?.remove();
    const box = document.createElement('div');
    box.className = 'ad-reward';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary';
    const note = document.createElement('small');
    const paint = (left) => {
      btn.textContent = `🎬 Ver un anuncio: +${st.coins} 🪙`;
      btn.disabled = left <= 0;
      note.textContent = left > 0 ? `Te quedan ${left} hoy` : 'Vuelve mañana para ver más';
    };
    paint(st.left);
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      note.textContent = 'Cargando anuncio…';
      try {
        const r = await watchForCoins();
        if (r.ok) {
          st.left -= 1;
          note.textContent = `¡+${r.coins} monedas!`;
          if (onCoins) onCoins(r);
          setTimeout(() => paint(st.left), 2500);
        } else {
          note.textContent = r.message;
          setTimeout(() => paint(st.left), 4000);
        }
      } catch (err) {
        note.textContent = err.message || 'No se ha podido cargar el anuncio.';
        setTimeout(() => paint(st.left), 4000);
      }
    });
    box.append(btn, note);
    parent.appendChild(box);
  }

  // En un enlace de «Jugar otra vez»: cada 3 clics, un anuncio antes de seguir.
  function gate(link, every = 3) {
    if (!link) return;
    link.addEventListener('click', async (e) => {
      if (!available()) return;
      let n = 0;
      try {
        n = Number(localStorage.getItem('ysl_ad_count') || 0) + 1;
        localStorage.setItem('ysl_ad_count', String(n >= every ? 0 : n));
      } catch {
        return;
      }
      if (n < every) return;
      e.preventDefault();
      const done = wait('interstitial', 90_000);
      try {
        native().showInterstitial();
      } catch {
        // sin anuncio: se sigue
      }
      await done;
      location.href = link.href;
    });
  }

  // Botón «Privacidad de los anuncios» (obligatorio poder cambiar el consentimiento).
  function privacyButton(parent) {
    if (!parent || !available()) return;
    try {
      if (!native().privacyOptionsRequired()) return;
    } catch {
      return;
    }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary';
    btn.textContent = '🔒 Privacidad de los anuncios';
    btn.addEventListener('click', () => native().privacyOptions());
    parent.appendChild(btn);
  }

  // Valoración en Google Play (ventana oficial de Google, dentro de la app) tras la 1.ª y la 5.ª partida terminada.
  // Google decide si la enseña o no (tiene su propio límite); no se ofrece nada a cambio.
  function gameFinished() {
    const n = native();
    if (!n || typeof n.requestReview !== 'function') return;
    let count = 0;
    try {
      count = Number(localStorage.getItem('ysl_games_done') || 0) + 1;
      localStorage.setItem('ysl_games_done', String(count));
    } catch {
      return;
    }
    if (count === 1 || count === 5) setTimeout(() => n.requestReview(), 2500);
  }

  return { available, watchForCoins, rewardButton, gate, privacyButton, gameFinished };
})();
