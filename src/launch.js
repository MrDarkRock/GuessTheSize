// =====================================================================
//  LAUNCH-COUNTDOWN: Bis zum Starttermin liegt ein Countdown über der Seite,
//  das Spiel startet erst danach (wer die Seite offen hat, erlebt den Start live).
//  Die Uhrzeit kommt vom Server (Date-Header von GitHub Pages), eine falsch
//  gestellte Geräteuhr öffnet die Seite also nicht vorzeitig.
//  Nach dem Start ist diese Datei wirkungslos und kann entfernt werden.
// =====================================================================
window.__launchGate = (() => {
  const LAUNCH = window.__LAUNCH_AT || Date.UTC(2026, 9, 9, 19, 0, 0); // 9. Oktober 2026, 21:00 Uhr deutscher Zeit
  const TXT = {
    de: {
      kicker: 'Drei Spiele · Ein Raum · Bis zu 10 Freunde',
      soon: 'Bald geht’s los',
      launch: 'Start: {d} um {t} Uhr',
      days: 'Tage', hours: 'Stunden', min: 'Minuten', sec: 'Sekunden',
      size: ['Size Clash', 'Schätzen, vergleichen, raten: Größen, Zahlen, Serien, Musik und echte Fotos'],
      geo: ['Geo Clash', 'Street View an einem zufälligen Ort der Welt. Wo bist du?'],
      reflex: ['Reflex Clash', '7 Minispiele für schnelle Finger und gute Nerven'],
      sound: 'Countdown-Sound', soundOn: 'Sound an', share: 'Link teilen', copied: 'Link kopiert',
      final: 'Gleich geht’s los', go: 'LOS GEHT’S!', note: 'Seite offen lassen, das Spiel startet von selbst.',
    },
    tr: {
      kicker: 'Üç oyun · Tek oda · 10 arkadaşa kadar',
      soon: 'Çok yakında',
      launch: 'Başlangıç: {d} saat {t}',
      days: 'Gün', hours: 'Saat', min: 'Dakika', sec: 'Saniye',
      size: ['Size Clash', 'Tahmin et, karşılaştır, bil: boyutlar, sayılar, diziler, müzik ve gerçek fotoğraflar'],
      geo: ['Geo Clash', 'Dünyada rastgele bir yerde Street View. Neredesin?'],
      reflex: ['Reflex Clash', 'Hızlı parmaklar ve sağlam sinirler için 7 mini oyun'],
      sound: 'Geri sayım sesi', soundOn: 'Ses açık', share: 'Linki paylaş', copied: 'Link kopyalandı',
      final: 'Az kaldı', go: 'HADİ BAŞLIYORUZ!', note: 'Sayfayı açık bırak, oyun kendiliğinden başlar.',
    },
  };
  const lang = () => (window.I18N && window.I18N.lang === 'tr' ? 'tr' : 'de');
  const L = k => TXT[lang()][k];
  let offset = 0; // Serverzeit minus Gerätezeit
  const now = () => Date.now() + offset;
  async function syncTime() {
    try {
      const t0 = Date.now();
      const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 3000); // hängt das Netz, nicht ewig warten
      const r = await fetch(location.href.split('#')[0], { method: 'HEAD', cache: 'no-store', signal: ctl.signal });
      clearTimeout(to);
      const d = Date.parse(r.headers.get('date') || '');
      if (d) offset = d + (Date.now() - t0) / 2 - Date.now();
    } catch { /* ohne Netz zählt die Geräteuhr */ }
  }

  const CSS = `
  .lx { position: fixed; inset: 0; z-index: 10000; overflow: hidden auto; color: #fff; font-family: Inter, system-ui, sans-serif;
    background: radial-gradient(1200px 700px at 15% 10%, #3b1d6e 0%, transparent 60%), radial-gradient(1000px 700px at 90% 90%, #6b1238 0%, transparent 60%), #07060f;
    display: grid; place-items: center; padding: 24px 16px; transition: opacity .9s ease, transform .9s ease; }
  .lx.out { opacity: 0; transform: scale(1.06); pointer-events: none; }
  .lx canvas.lx-sky { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .lx .lx-aur { position: fixed; inset: -20%; pointer-events: none; filter: blur(70px); opacity: .55;
    background: conic-gradient(from 0deg at 50% 50%, #ff3d7f, #ffb340, #34d3ff, #8b5cff, #ff3d7f); animation: lxspin 26s linear infinite; mix-blend-mode: screen; mask: radial-gradient(closest-side, #000 20%, transparent 75%); }
  @keyframes lxspin { to { transform: rotate(360deg); } }
  .lx-in { position: relative; width: min(980px, 100%); text-align: center; }
  .lx-top { position: fixed; top: 14px; right: 14px; display: flex; gap: 8px; z-index: 2; }
  .lx-btn { border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.07); color: #fff; border-radius: 99px; padding: 9px 14px; font: 600 13px Inter, sans-serif; cursor: pointer; backdrop-filter: blur(10px); transition: background .2s, transform .2s; }
  .lx-btn:hover { background: rgba(255,255,255,.16); transform: translateY(-1px); }
  .lx-btn.on { background: linear-gradient(90deg, #ff3d7f, #ffb340); border-color: transparent; }
  .lx-kick { display: inline-block; padding: 7px 16px; border-radius: 99px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06); font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: #d9d2ff; }
  .lx-logo { margin: 22px 0 6px; font-family: 'Bricolage Grotesque', Inter, sans-serif; font-weight: 800; line-height: .9; letter-spacing: -.03em; font-size: clamp(56px, 13vw, 150px);
    background: linear-gradient(100deg, #fff 0%, #fff 30%, #ffb340 45%, #ff3d7f 55%, #fff 70%, #fff 100%); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: lxshine 5s ease-in-out infinite; filter: drop-shadow(0 10px 40px rgba(255, 61, 127, .35)); }
  .lx-logo b { font-weight: 800; }
  @keyframes lxshine { 0%, 100% { background-position: 100% 0; } 50% { background-position: 0 0; } }
  .lx-sub { font-size: clamp(16px, 2.6vw, 21px); color: #cfc8ee; margin-bottom: 30px; }
  .lx-sub b { color: #fff; }
  .lx-clock { display: flex; justify-content: center; gap: clamp(8px, 2vw, 18px); perspective: 900px; }
  .lx-unit { min-width: 0; flex: 0 1 170px; }
  .lx-card { position: relative; height: clamp(92px, 19vw, 170px); border-radius: clamp(14px, 2.4vw, 24px); overflow: hidden;
    background: linear-gradient(180deg, rgba(255,255,255,.13), rgba(255,255,255,.04)); border: 1px solid rgba(255,255,255,.16); box-shadow: 0 24px 60px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.2); backdrop-filter: blur(14px); }
  .lx-card::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: rgba(0,0,0,.45); box-shadow: 0 1px 0 rgba(255,255,255,.07); }
  .lx-num { position: absolute; inset: 0; display: grid; place-items: center; font: 800 clamp(48px, 11vw, 112px)/1 'Bricolage Grotesque', Inter, sans-serif; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
  .lx-num.flip { animation: lxflip .55s cubic-bezier(.2, .9, .3, 1.2); }
  @keyframes lxflip { 0% { transform: rotateX(-90deg) translateY(-12%); opacity: 0; filter: blur(4px); } 100% { transform: none; opacity: 1; filter: none; } }
  .lx-lab { margin-top: 10px; font-size: 12px; letter-spacing: .16em; text-transform: uppercase; color: #a99fd6; }
  .lx-sep { align-self: flex-start; height: clamp(92px, 19vw, 170px); display: grid; place-items: center; font: 800 clamp(32px, 6vw, 60px) 'Bricolage Grotesque', sans-serif; color: rgba(255,255,255,.35); animation: lxblink 1s steps(1) infinite; }
  @keyframes lxblink { 50% { opacity: .2; } }
  .lx-bar { margin: 30px auto 0; width: min(560px, 100%); height: 6px; border-radius: 99px; background: rgba(255,255,255,.08); overflow: hidden; }
  .lx-bar i { display: block; height: 100%; width: 0; border-radius: inherit; background: linear-gradient(90deg, #34d3ff, #8b5cff, #ff3d7f, #ffb340); background-size: 200% 100%; animation: lxflow 3s linear infinite; transition: width 1s linear; box-shadow: 0 0 18px rgba(255, 61, 127, .7); }
  @keyframes lxflow { to { background-position: -200% 0; } }
  .lx-apps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 38px; text-align: left; }
  .lx-app { position: relative; padding: 18px; border-radius: 20px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1); overflow: hidden; transition: transform .3s, border-color .3s; animation: lxup .8s backwards; }
  .lx-app:nth-child(2) { animation-delay: .12s; } .lx-app:nth-child(3) { animation-delay: .24s; }
  .lx-app:hover { transform: translateY(-4px); border-color: rgba(255,255,255,.3); }
  .lx-app::before { content: ''; position: absolute; inset: 0; background: radial-gradient(400px 120px at 0 0, var(--c), transparent 70%); opacity: .35; }
  .lx-app > * { position: relative; }
  .lx-app span { font-size: 30px; }
  .lx-app b { display: block; margin: 8px 0 4px; font: 800 19px 'Bricolage Grotesque', Inter, sans-serif; }
  .lx-app p { margin: 0; color: #c3bce4; font-size: 14px; line-height: 1.4; }
  @keyframes lxup { from { opacity: 0; transform: translateY(18px); } }
  .lx-note { margin-top: 26px; color: #8f86bb; font-size: 13px; }
  .lx-final { position: fixed; inset: 0; display: grid; place-items: center; pointer-events: none; opacity: 0; transition: opacity .4s; z-index: 1; }
  .lx.lx-fin .lx-final { opacity: 1; }
  .lx.lx-fin .lx-in { opacity: 0; transform: scale(.92); transition: opacity .5s, transform .5s; }
  .lx-final div { text-align: center; }
  .lx-final small { display: block; font-size: clamp(14px, 2.4vw, 20px); letter-spacing: .3em; text-transform: uppercase; color: #ffd3a0; margin-bottom: 4px; }
  .lx-big { font: 800 clamp(160px, 42vw, 420px)/1 'Bricolage Grotesque', Inter, sans-serif; background: linear-gradient(180deg, #fff, #ffb340 55%, #ff3d7f); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 0 60px rgba(255, 61, 127, .6)); }
  .lx-big.pop { animation: lxpop .9s cubic-bezier(.2, .9, .2, 1); }
  @keyframes lxpop { 0% { transform: scale(2.4); opacity: 0; filter: blur(12px) drop-shadow(0 0 60px rgba(255, 61, 127, .6)); } 35% { opacity: 1; filter: blur(0) drop-shadow(0 0 60px rgba(255, 61, 127, .6)); } 100% { transform: scale(.9); } }
  .lx.lx-fin { animation: lxpulse 1s ease-in-out infinite; }
  @keyframes lxpulse { 50% { background-color: #1a0716; } }
  .lx-go { font: 800 clamp(48px, 12vw, 140px)/1 'Bricolage Grotesque', Inter, sans-serif; letter-spacing: -.02em; background: linear-gradient(90deg, #34d3ff, #8b5cff, #ff3d7f, #ffb340); -webkit-background-clip: text; background-clip: text; color: transparent; animation: lxgo 1.2s cubic-bezier(.2, .9, .2, 1.3); }
  @keyframes lxgo { from { transform: scale(.3) rotate(-6deg); opacity: 0; } }
  .lx-flash { position: fixed; inset: 0; background: #fff; opacity: 0; pointer-events: none; z-index: 3; }
  .lx-flash.on { animation: lxflash 1s ease-out; }
  @keyframes lxflash { 0% { opacity: .95; } 100% { opacity: 0; } }
  .lx-shake { animation: lxshake .35s; }
  @keyframes lxshake { 25% { transform: translate(4px, -3px); } 50% { transform: translate(-4px, 2px); } 75% { transform: translate(2px, 3px); } }
  @media (max-width: 720px) {
    .lx-apps { grid-template-columns: minmax(0, 1fr); gap: 10px; margin-top: 28px; }
    .lx-app { display: grid; grid-template-columns: 40px minmax(0, 1fr); column-gap: 10px; padding: 14px; }
    .lx-app span { grid-row: span 2; font-size: 28px; } .lx-app b { margin: 0 0 2px; font-size: 17px; }
    .lx-lab { font-size: 10px; letter-spacing: .1em; }
    .lx-top { top: 10px; right: 10px; } .lx-btn { padding: 8px 11px; font-size: 12px; }
    .lx-in { padding-top: 40px; }
  }
  @media (prefers-reduced-motion: reduce) { .lx *, .lx { animation: none !important; transition: none !important; } }`;

  // ---------- Ton (erst nach einem Klick erlaubt) ----------
  let ac = null, soundOn = false;
  function beep(f, d = .12, type = 'sine', vol = .18, when = 0) {
    if (!ac || !soundOn) return;
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .05);
  }
  const fanfare = () => [523, 659, 784, 1047, 1319].forEach((f, i) => { beep(f, .5, 'triangle', .2, i * .11); beep(f / 2, .6, 'sine', .12, i * .11); });

  // ---------- Sternenhimmel ----------
  function sky(cv) {
    const ctx = cv.getContext('2d');
    let w, h, stars = [], raf = 0;
    const size = () => { const r = devicePixelRatio || 1; w = cv.width = innerWidth * r; h = cv.height = innerHeight * r;
      stars = Array.from({ length: Math.min(260, Math.round(innerWidth * innerHeight / 5000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, z: Math.random() * .9 + .1, p: Math.random() * 6.28 })); };
    size(); addEventListener('resize', size);
    const draw = t => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.y -= s.z * .35 * (devicePixelRatio || 1); if (s.y < 0) { s.y = h; s.x = Math.random() * w; }
        ctx.globalAlpha = (.35 + .65 * Math.abs(Math.sin(t / 900 + s.p))) * s.z;
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s.x, s.y, s.z * 1.6 * (devicePixelRatio || 1), 0, 6.28); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }

  // ---------- Konfetti zum Start ----------
  function burst(root) {
    const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4';
    root.appendChild(cv);
    const r = devicePixelRatio || 1, ctx = cv.getContext('2d'); cv.width = innerWidth * r; cv.height = innerHeight * r;
    const cols = ['#ff3d7f', '#ffb340', '#34d3ff', '#8b5cff', '#3ddc97', '#fff'];
    const ps = Array.from({ length: 260 }, () => { const a = Math.random() * 6.28, v = (6 + Math.random() * 16) * r;
      return { x: cv.width / 2, y: cv.height / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6 * r, s: (5 + Math.random() * 7) * r, c: cols[Math.random() * cols.length | 0], rot: Math.random() * 6, vr: Math.random() * .4 - .2 }; });
    const t0 = performance.now();
    const step = t => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (const p of ps) { p.vy += .35 * r; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }
      if (t - t0 < 3200) requestAnimationFrame(step); else cv.remove();
    };
    requestAnimationFrame(step);
  }

  function fmtDate() {
    const d = new Date(LAUNCH), loc = lang() === 'tr' ? 'tr-TR' : 'de-DE';
    const today = new Date(now()).toDateString() === d.toDateString();
    const day = today ? (lang() === 'tr' ? 'bugün' : 'heute') : d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' });
    return { d: day, t: d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }) };
  }

  return async function gate(boot) {
    // Geräteuhr sagt „schon offen“: kurz mit der Serverzeit gegenprüfen (vorgestellte Uhren zählen nicht)
    if (Date.now() >= LAUNCH) { await syncTime(); if (now() >= LAUNCH) return boot(); }
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const root = document.createElement('div'); root.className = 'lx';
    document.body.appendChild(root);
    const title = document.title;
    let shown = {}, stopSky = () => {}, lastSec = -1, done = false, startAt = now();

    function paint() {
      const f = fmtDate();
      root.innerHTML = `
        <canvas class="lx-sky"></canvas><div class="lx-aur"></div>
        <div class="lx-top">
          <button class="lx-btn ${soundOn ? 'on' : ''}" id="lxSound">${soundOn ? '🔊 ' + L('soundOn') : '🔈 ' + L('sound')}</button>
          <button class="lx-btn" id="lxShare">🔗 ${L('share')}</button>
          <button class="lx-btn" id="lxLang">${lang() === 'tr' ? '🇩🇪 DE' : '🇹🇷 TR'}</button>
        </div>
        <div class="lx-in">
          <div class="lx-kick">✨ ${L('kicker')}</div>
          <div class="lx-logo">EKİP <b>OYUN ODASI</b></div>
          <div class="lx-sub">${L('soon')} · <b>${L('launch').replace('{d}', f.d).replace('{t}', f.t)}</b></div>
          <div class="lx-clock" id="lxClock"></div>
          <div class="lx-bar"><i id="lxBar"></i></div>
          <div class="lx-apps">
            ${['size', 'geo', 'reflex'].map((k, i) => `<div class="lx-app" style="--c:${['#ff3d7f', '#34d3ff', '#ffb340'][i]}"><span>${['📏', '🌍', '⚡'][i]}</span><b>${L(k)[0]}</b><p>${L(k)[1]}</p></div>`).join('')}
          </div>
          <div class="lx-note">${L('note')}</div>
        </div>
        <div class="lx-final"><div><small>${L('final')}</small><div class="lx-big" id="lxBig"></div></div></div>
        <div class="lx-flash" id="lxFlash"></div>`;
      stopSky(); stopSky = sky(root.querySelector('.lx-sky'));
      shown = {};
      root.querySelector('#lxSound').onclick = () => {
        try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch { /* ohne Ton */ }
        soundOn = !soundOn; if (soundOn) beep(880, .15, 'triangle'); paint(); tick(true);
      };
      root.querySelector('#lxLang').onclick = () => { window.I18N && window.I18N.toggle(); paint(); tick(true); };
      root.querySelector('#lxShare').onclick = async e => {
        const url = location.href.split('#')[0], b = e.currentTarget;
        try { if (navigator.share) await navigator.share({ title: 'Ekip Oyun Odası', url }); else { await navigator.clipboard.writeText(url); b.textContent = '✓ ' + L('copied'); } } catch { /* abgebrochen */ }
      };
    }

    function tick(force) {
      if (done) return;
      const left = Math.max(0, LAUNCH - now());
      const secs = Math.ceil(left / 1000);
      if (left <= 0) return launch();
      if (secs === lastSec && !force) return;
      lastSec = secs;
      const D = Math.floor(secs / 86400), Hh = Math.floor(secs % 86400 / 3600), M = Math.floor(secs % 3600 / 60), S = secs % 60;
      const units = (D ? [['d', D, L('days')]] : []).concat([['h', Hh, L('hours')], ['m', M, L('min')], ['s', S, L('sec')]]);
      const clock = root.querySelector('#lxClock');
      if (clock.dataset.n !== String(units.length)) {
        clock.dataset.n = units.length;
        clock.innerHTML = units.map((u, i) => `${i ? '<div class="lx-sep">:</div>' : ''}<div class="lx-unit"><div class="lx-card"><div class="lx-num" data-u="${u[0]}"></div></div><div class="lx-lab">${u[2]}</div></div>`).join('');
        shown = {};
      }
      for (const [k, v] of units) {
        const el = clock.querySelector(`[data-u="${k}"]`), s = String(v).padStart(2, '0');
        if (shown[k] !== s) { el.textContent = s; el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); shown[k] = s; }
      }
      const total = Math.max(LAUNCH - startAt, 1);
      root.querySelector('#lxBar').style.width = `${Math.min(100, Math.max(2, (1 - left / total) * 100))}%`;
      document.title = `⏳ ${D ? D + 'd ' : ''}${String(Hh).padStart(2, '0')}:${String(M).padStart(2, '0')}:${String(S).padStart(2, '0')} · Ekip Oyun Odası`;
      // Die letzten 10 Sekunden: riesige Zahl, Puls, Ticken
      if (secs <= 10) {
        root.classList.add('lx-fin');
        const big = root.querySelector('#lxBig');
        big.textContent = secs; big.classList.remove('pop'); void big.offsetWidth; big.classList.add('pop');
        root.classList.remove('lx-shake'); void root.offsetWidth; if (secs <= 3) root.classList.add('lx-shake');
        beep(secs <= 3 ? 1100 : 660, .14, 'square', secs <= 3 ? .16 : .1);
      } else if (secs <= 60 && force !== true) beep(440, .05, 'sine', .05);
    }

    function launch() {
      done = true;
      clearInterval(iv);
      document.title = title;
      root.classList.remove('lx-fin');
      root.querySelector('#lxFlash').classList.add('on');
      root.querySelector('.lx-final').innerHTML = `<div class="lx-go">${L('go')}</div>`;
      root.classList.add('lx-fin'); root.style.animation = 'none';
      fanfare(); burst(root);
      boot();
      setTimeout(() => { root.classList.add('out'); }, 2600);
      setTimeout(() => { stopSky(); root.remove(); st.remove(); }, 3600);
    }

    paint();
    tick(true);
    const iv = setInterval(() => tick(), 200);
    syncTime().then(() => tick(true));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) syncTime().then(() => tick(true)); });
  };
})();
