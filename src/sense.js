  // =====================================================================
  //  SENSE CLASH: sechzehn Sinnestests für Auge, Ohr und Zeitgefühl
  //  Alle bekommen dieselbe Aufgabe (gleicher Startwert) und schätzen lokal, der Host wertet aus.
  //  In der Auflösung liegen alle Schätzungen nebeneinander.
  //  (wird von build.js in game.js eingefügt)
  // =====================================================================
  const SN_PREP = 4200;   // Anleitung + Countdown
  const SN_ANS = 18000;   // Zeit zum Einstellen
  const SN_PAD = 1500;
  // show: wie lange die Vorlage zu sehen ist. sc: Fehler, bei dem es noch rund 370 Punkte gibt. r: Bereich der Skala in der Auflösung
  const SN_BEATS = 6, SN_TAPS = 7;   // Takt: so viele Schläge vorgespielt, so viele nachzuklopfen
  const SN = {
    mix: { e: '🟡', show: () => 1800, sc: 13, r: 40 },
    farbe: { e: '🌈', show: () => 2500, sc: 28 },
    ton: { e: '🎼', show: () => 2000, sc: 1.6, r: 6 },
    dauer: { e: '💡', show: s => 900 + s.t * 1000 + 500, sc: 0.24, r: 1 },
    ort: { e: '🍋', show: () => 2600, sc: 11 },
    balance: { e: '⚖️', show: () => 0, sc: 8, r: 25 },
    gerade: { e: '🖼️', show: () => 0, sc: 3, r: 12 },
    cay: { e: '🫖', show: () => 0, sc: 10, r: 30 },
    tunnel: { e: '🚇', show: () => 0, sc: 0.38, r: 1.5 },
    faden: { e: '🧵', show: () => 0, sc: 9, r: 35 },
    takt: { e: '🥁', show: s => 600 + (SN_BEATS - 1) * s.v + 350, sc: 5, r: 20 },
    pizza: { e: '🍕', show: () => 0, sc: 4.5, r: 16 },
    schafe: { e: '🐑', show: () => 1600, sc: 16, r: 60 },
    melone: { e: '🍉', show: () => 2000, sc: 7, r: 28 },
    ball: { e: '⚽', show: s => 700 + s.cut * s.dur + 350, sc: 7, r: 28 },
    wand: { e: '🧱', show: () => 0, sc: 3, r: 12 },
  };
  const SN_KEYS = Object.keys(SN);
  const SNDEF = Object.assign({ all: { e: '🎲' } }, SN);
  const SN_IN = 34, SN_OUT = 88;  // Tunnel: Einfahrt und Ausfahrt
  const snMs = (g, s) => SN[g].show(s) + SN_ANS;
  const SN_THINGS = ['🍋', '🔑', '🧿', '🐟', '🌶️', '🎈', '🧦', '🥨', '🎲', '🐢', '☕', '🍉'];

  // ---------- Çay-Glas: Radius je Höhe und Füllvolumen ----------
  const SN_GLAS = [[0, 9], [0.1, 12.5], [0.3, 13], [0.58, 8.2], [0.8, 10.5], [1, 14]];
  function snRad(y) {
    for (let i = 1; i < SN_GLAS.length; i++) {
      const [y0, r0] = SN_GLAS[i - 1], [y1, r1] = SN_GLAS[i];
      if (y <= y1) { const u = (y - y0) / (y1 - y0); return r0 + (r1 - r0) * (1 - Math.cos(u * Math.PI)) / 2; }
    }
    return SN_GLAS[SN_GLAS.length - 1][1];
  }
  const SN_VOL = (() => { const a = [0]; for (let i = 1; i <= 200; i++) a.push(a[i - 1] + snRad((i - 0.5) / 200) ** 2); return a.map(v => v / a[200]); })();
  // Volumenanteil (0..1) → Füllhöhe (0..1)
  function snLevel(v) {
    if (v <= 0) return 0; if (v >= 1) return 1;
    const i = SN_VOL.findIndex(x => x >= v);
    return (i - 1 + (v - SN_VOL[i - 1]) / (SN_VOL[i] - SN_VOL[i - 1])) / 200;
  }

  // ---------- Aufgabe aus dem gemeinsamen Zufallswert ----------
  function snSetup(g, seed) {
    const r = mulberry(seed), R = (a, b) => a + r() * (b - a), sgn = () => (r() < 0.5 ? -1 : 1);
    if (g === 'mix') {
      const n = Math.round(R(56, 88)), cells = Array.from({ length: 96 }, (_, i) => [i, r()]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]);
      const k = Math.round(n * R(0.14, 0.86));
      return { n, k, v: k / n * 100, dots: cells.map((c, i) => [6 + (c % 12) * 8 + R(-1.5, 1.5), 5 + Math.floor(c / 12) * 8 + R(-1.5, 1.5), i < k]) };
    }
    if (g === 'farbe') { const h = R(0, 360), l = R(36, 70); return { h, l, h0: (h + R(90, 270)) % 360 }; }
    if (g === 'ton') { let v; do v = R(-10, 10); while (Math.abs(v) < 1.5); return { v }; }
    if (g === 'dauer') return { v: R(1, 4.5), get t() { return this.v; } };
    if (g === 'ort') {
      const pts = [];
      while (pts.length < 5) { const p = [R(10, 90), R(10, 60)]; if (pts.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > 20)) pts.push(p); }
      const em = SN_THINGS.map(e => [e, r()]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
      return { items: pts.map((p, i) => ({ x: p[0], y: p[1], e: em[i] })), q: Math.floor(r() * 5) };
    }
    if (g === 'balance') {
      for (;;) {
        const n = 3 + Math.floor(r() * 2), xs = [], w = [];
        let guard = 0;
        while (xs.length < n && guard++ < 200) { const x = R(9, 91); if (xs.every(y => Math.abs(x - y) > 17)) xs.push(x); }
        if (xs.length < n) continue;
        xs.forEach(() => w.push(1 + Math.floor(r() * 6)));
        const v = xs.reduce((a, x, i) => a + x * w[i], 0) / w.reduce((a, b) => a + b, 0);
        if (Math.abs(v - 50) > 5) return { v, items: xs.map((x, i) => ({ x, m: w[i] })) };
      }
    }
    if (g === 'gerade') { const d = sgn(); return { v: 0, a: d * R(14, 38), bg: -d * R(3, 8), hue: R(0, 360) }; }
    if (g === 'cay') return { v: [25, 30, 40, 50, 60, 70, 75][Math.floor(r() * 7)], rate: R(16, 30) };
    if (g === 'tunnel') { const sp = R(15, 30); return { sp, v: SN_OUT / sp, hue: R(0, 360) }; }
    if (g === 'takt') return { v: Math.round(R(430, 950)) };   // ms zwischen zwei Schlägen
    if (g === 'pizza') { let v; do v = Math.round(R(8, 92)); while ([25, 50, 75].some(x => Math.abs(v - x) < 4)); return { v, a0: R(0, 360), top: Array.from({ length: 11 }, () => [R(0, 360), 6 + 20 * Math.sqrt(r()), Math.floor(r() * 3)]) }; }
    if (g === 'schafe') {
      const n = Math.round(R(17, 78)), cells = Array.from({ length: 88 }, (_, i) => [i, r()]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]);
      return { v: n, v0: Math.round(R(15, 95)), dots: cells.map(c => [6 + (c % 11) * 8.8 + R(-1.6, 1.6), 6 + Math.floor(c / 11) * 7.8 + R(-1.4, 1.4), r() < 0.5]) };
    }
    if (g === 'melone') { const v = R(11, 29); return { v, v0: R(8, 32), x: R(v + 3, 97 - v), y: R(v + 2, 68 - v) }; }
    if (g === 'ball') { const v = R(56, 93); return { v, hi: R(20, 40), cut: R(0.4, 0.56), dur: R(2100, 2900) }; }
    if (g === 'wand') {
      for (;;) {
        const w = R(24, 38), xl = R(26, 38), xr = xl + w, m = sgn() * R(0.45, 1.1), v = R(12, 54), yl = v - m * w;
        if (yl < 8 || yl > 58) continue;
        let v0; do v0 = R(8, 58); while (Math.abs(v0 - v) < 8);
        return { v, v0, xl, xr, m };
      }
    }
    // faden: geschlängelte Linie mit bekannter Länge
    const f1 = R(1, 1.9), f2 = R(2, 3), p1 = R(0, 6.28), p2 = R(0, 6.28), v = R(48, 90), pts = [];
    for (let i = 0; i <= 90; i++) { const u = i / 90; pts.push([u + 0.025 * Math.sin(6.28 * f2 * u + p2), 0.2 * Math.sin(6.28 * f1 * u + p1) + 0.06 * Math.sin(6.28 * f2 * u + p2)]); }
    let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const k = v / len, xs = pts.map(p => p[0] * k), ys = pts.map(p => p[1] * k), ox = 50 - (Math.min(...xs) + Math.max(...xs)) / 2, oy = 25 - (Math.min(...ys) + Math.max(...ys)) / 2;
    return { v, path: 'M' + xs.map((x, i) => `${(x + ox).toFixed(2)} ${(ys[i] + oy).toFixed(2)}`).join('L') };
  }
  const snHueDiff = (a, b) => ((a - b + 540) % 360) - 180;
  // Vorzeichenbehafteter Fehler in der Einheit des Spiels (für Skala und Anzeige)
  function snDelta(g, s, v) {
    if (['faden', 'takt', 'schafe', 'melone'].includes(g)) return (v / s.v - 1) * 100;
    return v - s.v;
  }
  function snErr(g, s, v) {
    if (g === 'farbe') return Math.hypot(snHueDiff(v[0], s.h), 2 * (v[1] - s.l));
    if (g === 'ort') { const t = s.items[s.q]; return Math.hypot(v[0] - t.x, v[1] - t.y); }
    if (g === 'dauer') return Math.abs(v - s.v) / s.v;
    return Math.abs(snDelta(g, s, v));
  }
  const snPts = (g, err) => Math.round(1000 * Math.exp(-Math.pow(err / SN[g].sc, 1.3)));

  // ---------- Host ----------
  function buildSnRounds() {
    const next = catBag(pickedCats(H.settings.sng || [], SNDEF));
    return Array.from({ length: H.settings.rounds }, () => ({ type: 'sn', g: next(), seed: 1 + Math.floor(Math.random() * 2147483000) }));
  }
  function startSnRound(spec) {
    H.q = { type: 'sn', id: `sn-${spec.g}-${spec.seed}`, g: spec.g, seed: spec.seed };
    H.range = null;
    return SN_PREP + snMs(spec.g, snSetup(spec.g, spec.seed)) + SN_PAD;
  }
  function snGuessIn(pid, d) {
    const two = H.q.g === 'farbe' || H.q.g === 'ort';
    const ok = x => typeof x === 'number' && isFinite(x) && Math.abs(x) < 1000;
    const fail = !!d.fail, v = d.v;
    if (!fail && !(two ? Array.isArray(v) && v.length === 2 && v.every(ok) : ok(v))) return;
    H.guesses[pid] = { v: fail ? null : v, fail, locked: true, t: Date.now() };
    // Beim Tunnel verrät „fertig“ den richtigen Moment: dort erst mit der Auflösung veröffentlichen
    if (H.q.g !== 'tunnel') publish();
    checkAllLocked();
  }
  function endSnRound() {
    const before = rankOf(H.players), g = H.q.g, s = snSetup(g, H.q.seed), res = [];
    for (const p of H.players) {
      const a = H.guesses[p.pid];
      if (!a || a.fail || a.v == null) { if (a || p.online) res.push({ pid: p.pid, v: null, err: null, pts: 0 }); continue; }
      const err = snErr(g, s, a.v);
      res.push({ pid: p.pid, v: a.v, err, pts: snPts(g, err) });
    }
    const valid = res.filter(r => r.pts > 0);
    if (valid.length > 1) { const m = Math.min(...valid.map(r => r.err)); valid.filter(r => r.err === m).forEach(r => { r.crown = true; r.pts += 100; }); }
    for (const r of res) {
      const p = findP(r.pid);
      p.score += r.pts;
      if (r.crown) p.wins++;
      if (r.pts >= 900) p.hits++;
      if (r.pts > 0) { H.snBest = H.snBest || {}; const b = H.snBest[g]; if (!b || r.err < b.err) H.snBest[g] = { pid: r.pid, err: r.err, v: r.v, seed: H.q.seed }; }
    }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    res.sort((x, y) => y.pts - x.pts);
    H.reveal = { g, seed: H.q.seed, res };
    H.phase = 'reveal';
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }

  // ---------- Anzeige-Helfer ----------
  const snName = g => T('snGames')[g] || g;
  const snNum = (x, d = 0) => x.toLocaleString(T('locale'), { minimumFractionDigits: d, maximumFractionDigits: d });
  const snSig = (x, d = 0) => { const t = snNum(Math.abs(x), d); return (/[1-9]/.test(t) ? (x < 0 ? '−' : '+') : '±') + t; };
  function snFmt(g, s, v) {
    if (v == null) return T('snNone');
    if (g === 'farbe') return T('snOffCol', { h: snNum(Math.abs(snHueDiff(v[0], s.h))), l: snNum(Math.abs(v[1] - s.l)) });
    if (g === 'ort') return T('snOff', { n: snNum(snErr(g, s, v), 1) });
    const d = snDelta(g, s, v);
    if (g === 'mix' || g === 'cay') return `${snNum(v)} % (${snSig(d)})`;
    if (g === 'pizza') return `${snNum(v, 1)} % (${snSig(d, 1)})`;
    if (g === 'takt') return `${snNum(60000 / v)} BPM (${snSig(-d, 1)} %)`;
    if (g === 'schafe') return `${snNum(v)} (${snSig(d)} %)`;
    if (g === 'ton') return T('snSemi', { n: snSig(d, 1) });
    if (g === 'dauer' || g === 'tunnel') return `${snNum(v, 2)} s (${snSig(d, 2)})`;
    if (g === 'gerade') return `${snSig(v, 1)}°`;
    return `${snSig(d, 1)} %`;
  }
  function snTruth(g, s) {
    if (g === 'mix') return T('snTrueMix', { p: snNum(s.v), k: s.k, n: s.n });
    if (g === 'dauer' || g === 'tunnel') return `${snNum(s.v, 2)} s`;
    if (g === 'cay') return T('snTrueCay', { p: s.v });
    if (g === 'pizza') return T('snTruePizza', { p: s.v });
    if (g === 'schafe') return T('snTrueSheep', { n: s.v });
    if (g === 'takt') return `${snNum(60000 / s.v)} BPM`;
    return '';
  }
  // Ball: Wurfparabel vom Anstoß bis zum Aufprall, u = 0..1
  const snBallAt = (s, u) => [4 + (s.v - 4) * u, 48 - 4 * s.hi * u * (1 - u)];
  const snSvg = (h, inner, cls = '') => `<svg class="snsvg ${cls}" viewBox="0 0 100 ${h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${inner}</svg>`;
  const snCol = (h, l) => `hsl(${h.toFixed(1)} 72% ${l.toFixed(1)}%)`;
  const snMark = (x, y, p) => `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)})"><circle r="4.2" fill="#12153a" stroke="${p?.color || '#fff'}" stroke-width=".9"/><text class="sntx" y="1.7" font-size="4.8">${p?.avatar || ''}</text></g>`;
  // Bild des Tests bei einem bestimmten Wert (im Spiel: eigene Schätzung, in der Auflösung: richtige Lösung)
  function snPic(g, s, v, extra = '') {
    if (g === 'mix') return snSvg(66, s.dots.map(d => `<circle cx="${d[0].toFixed(1)}" cy="${d[1].toFixed(1)}" r="2.7" fill="${d[2] ? '#ffc93c' : '#5b7cff'}"/>`).join(''));
    if (g === 'ort') return snSvg(70, `<rect class="snfield" x=".5" y=".5" width="99" height="69" rx="4"/>${extra}`);
    if (g === 'balance') {
      return snSvg(48, `<rect x="2" y="30" width="96" height="2.4" rx="1.2" fill="#cfd4ff"/>${s.items.map(o => { const a = 5.6 * Math.sqrt(o.m); return `<rect x="${(o.x - a / 2).toFixed(2)}" y="${(30 - a).toFixed(2)}" width="${a.toFixed(2)}" height="${a.toFixed(2)}" rx="1" fill="url(#snW)" stroke="rgba(0,0,0,.35)" stroke-width=".4"/>`; }).join('')}
        <defs><linearGradient id="snW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9ecb"/><stop offset="1" stop-color="#c04bff"/></linearGradient></defs>
        <path id="snPivot" transform="translate(${(+v).toFixed(2)} 0)" d="M0 32.6L5 43H-5Z" fill="#5ef0c0"/>${extra}`);
    }
    if (g === 'gerade') {
      return snSvg(76, `<defs><clipPath id="snClip"><circle cx="50" cy="38" r="37"/></clipPath><linearGradient id="snSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${s.hue.toFixed(0)} 70% 70%)"/><stop offset="1" stop-color="hsl(${((s.hue + 50) % 360).toFixed(0)} 80% 82%)"/></linearGradient></defs>
        <g clip-path="url(#snClip)"><rect width="100" height="76" fill="#2b2a5a"/><g transform="rotate(${s.bg.toFixed(2)} 50 38)">${Array.from({ length: 16 }, (_, i) => `<rect x="${-10 + i * 8}" y="-20" width="3" height="120" fill="rgba(255,255,255,.07)"/>`).join('')}</g>
        <g id="snFrame" transform="rotate(${(+v).toFixed(2)} 50 38)"><rect x="29" y="22" width="42" height="32" rx="1" fill="#b9853f"/><rect x="29" y="22" width="42" height="32" rx="1" fill="none" stroke="#7d5521" stroke-width=".8"/><rect x="32" y="25" width="36" height="26" fill="url(#snSky)"/><circle cx="60" cy="31.5" r="3" fill="#fff6c9"/><path d="M32 51V44L41 34L48 42L54 36L68 47V51Z" fill="#31486b"/><path d="M41 34L44 37.4L41.6 37L39 38.6L38 37.3Z" fill="#fff"/></g></g>`);
    }
    if (g === 'cay') {
      const lv = snLevel(v / 100), H0 = 62, B = 72, pt = (y, sg) => `${(50 + sg * snRad(y)).toFixed(2)} ${(B - y * H0).toFixed(2)}`;
      const side = (to, off) => { const a = []; for (let i = 0; i <= 40; i++) a.push(pt(to * i / 40, -1)); for (let i = 40; i >= 0; i--) a.push(pt(to * i / 40, 1)); return a.join('L') + off; };
      return snSvg(80, `<ellipse cx="50" cy="75" rx="21" ry="3.6" fill="#e9ecff"/><ellipse cx="50" cy="74.4" rx="14" ry="2" fill="#c3c8ee"/>
        ${lv > 0 ? `<path d="M${side(lv, 'Z')}" fill="#b8321a"/><ellipse cx="50" cy="${(B - lv * H0).toFixed(2)}" rx="${snRad(lv).toFixed(2)}" ry="1.3" fill="#e4603a"/>` : ''}
        <path d="M${side(1, '')}" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.85)" stroke-width=".9" stroke-linejoin="round"/>${extra}`);
    }
    if (g === 'tunnel') {
      return snSvg(42, `<rect x="0" y="30" width="100" height="3" fill="#565b8f"/><path d="M0 31.5H100" stroke="#cfd4ff" stroke-width=".4" stroke-dasharray="3 2"/>
        <g id="snCar" style="display:none"><rect x="-13" y="20.5" width="13" height="8" rx="1.8" fill="hsl(${s.hue.toFixed(0)} 85% 62%)"/><rect x="-11.6" y="22" width="3" height="2.8" rx=".5" fill="#12153a"/><rect x="-7.8" y="22" width="3" height="2.8" rx=".5" fill="#12153a"/><rect x="-4" y="22" width="3" height="2.8" rx=".5" fill="#12153a"/><circle cx="-10" cy="29" r="1.7" fill="#0b0d1f" stroke="#fff" stroke-width=".5"/><circle cx="-3" cy="29" r="1.7" fill="#0b0d1f" stroke="#fff" stroke-width=".5"/></g>
        <path d="M${SN_IN} 33V16Q${SN_IN} 8 ${SN_IN + 8} 8H${SN_OUT - 8}Q${SN_OUT} 8 ${SN_OUT} 16V33Z" fill="#3a3f78" stroke="#7a80c9" stroke-width=".7"/><text class="sntx" x="${(SN_IN + SN_OUT) / 2}" y="23" font-size="8">🏔️</text><path d="M${SN_OUT} 5V36" stroke="#5ef0c0" stroke-width=".8" stroke-dasharray="2 1.4"/>`);
    }
    if (g === 'faden') return snSvg(62, `<path d="${s.path}" fill="none" stroke="#ff7ac8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><rect id="snBar" x="4" y="54" width="${(+v).toFixed(2)}" height="2.4" rx="1.2" fill="#5ef0c0"/>`);
    if (g === 'pizza') {
      const P = (a, r) => { const t = (a + s.a0) * Math.PI / 180; return `${(50 + r * Math.cos(t)).toFixed(2)} ${(36 + r * Math.sin(t)).toFixed(2)}`; }, a = v * 3.6;
      return snSvg(72, `<circle cx="50" cy="36" r="33" fill="#c98a3c"/><circle cx="50" cy="36" r="29.5" fill="#f6c65b"/>${s.top.map(o => { const [x, y] = P(o[0], o[1]).split(' '); return `<circle cx="${x}" cy="${y}" r="${[3, 2.2, 1.7][o[2]]}" fill="${['#c8321f', '#3f8f46', '#5a2a4a'][o[2]]}"/>`; }).join('')}
        <path d="M50 36L${P(a, 33.6)}A33.6 33.6 0 ${a < 180 ? 1 : 0} 1 ${P(0, 33.6)}Z" fill="rgba(14,16,48,.72)"/><path id="snSlice" d="M50 36L${P(0, 33.4)}A33.4 33.4 0 ${a > 180 ? 1 : 0} 1 ${P(a, 33.4)}Z" fill="none" stroke="#5ef0c0" stroke-width="1.4" stroke-linejoin="round"/>`);
    }
    if (g === 'schafe') return snSvg(66, `<rect class="snfield" x=".5" y=".5" width="99" height="65" rx="4" style="fill:#2f7d4a"/>${s.dots.map(d => `<text class="sntx" x="${d[0].toFixed(1)}" y="${(d[1] + 2.4).toFixed(1)}" font-size="6.6"${d[2] ? ` transform="translate(${(2 * d[0]).toFixed(1)} 0) scale(-1 1)"` : ''}>🐑</text>`).join('')}`);
    if (g === 'melone') {
      const x = extra ? s.x : 50, y = extra ? s.y : 35;
      return snSvg(70, `<rect class="snfield" x=".5" y=".5" width="99" height="69" rx="4"/><g id="snMelon" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(+v).toFixed(3)})"><circle r="1" fill="#2f8f46"/>${[-0.72, -0.36, 0, 0.36, 0.72].map(k => `<path d="M0 -.97Q${(k * 1.9).toFixed(2)} 0 0 .97" fill="none" stroke="#14532a" stroke-width=".11"/>`).join('')}<path d="M0 -.98Q.04 -1.12 .16 -1.16" fill="none" stroke="#8a6a3a" stroke-width=".07" stroke-linecap="round"/></g>`);
    }
    if (g === 'ball') {
      const [cx, cy] = snBallAt(s, s.cut);
      return snSvg(58, `<rect x="0" y="50" width="100" height="8" fill="#2f7d4a"/><path d="M0 50H100" stroke="#bff5d0" stroke-width=".6"/><text class="sntx" x="4" y="49.4" font-size="7">🦶</text>${extra || `<text class="sntx" x="${cx.toFixed(1)}" y="${(cy + 2).toFixed(1)}" font-size="6" opacity=".75">💨</text><g id="snLand" transform="translate(${(+v).toFixed(2)} 0)"><path d="M0 51.4L3.4 57H-3.4Z" fill="#5ef0c0"/><path d="M0 50V38" stroke="#5ef0c0" stroke-width=".7" stroke-dasharray="1.6 1.2"/></g>`}`);
    }
    if (g === 'wand') {
      const yl = s.v - s.m * (s.xr - s.xl);
      return snSvg(66, `<rect class="snfield" x=".5" y=".5" width="99" height="65" rx="4"/><g stroke="#ffc93c" stroke-width="1.5"><path d="M${s.xl.toFixed(2)} ${yl.toFixed(2)}L0 ${(yl - s.m * s.xl).toFixed(2)}"/><path id="snOutL" transform="translate(0 ${(+v).toFixed(2)})" d="M${s.xr.toFixed(2)} 0L100 ${(s.m * (100 - s.xr)).toFixed(2)}"/></g>
        <rect x="${s.xl.toFixed(2)}" y="0" width="${(s.xr - s.xl).toFixed(2)}" height="66" fill="#a4502f"/><path d="${Array.from({ length: 10 }, (_, i) => `M${s.xl.toFixed(2)} ${(i + 1) * 6}h${(s.xr - s.xl).toFixed(2)}`).join('')}${Array.from({ length: 11 }, (_, i) => `M${(s.xl + (s.xr - s.xl) * (i % 2 ? 0.3 : 0.55)).toFixed(2)} ${i * 6}v6`).join('')}" stroke="#7a3519" stroke-width=".7" fill="none"/>${extra}`);
    }
    return '';
  }

  // ---------- Dauerton zum Suchen der Tonhöhe ----------
  let snOsc = null, snOscT = 0;
  const snFreq = v => 440 * Math.pow(2, v / 12);
  function snTone(v, ms = 350) {
    if (Sound.muted || !Sound.vol) return;
    try {
      const C = Sound.ctx = Sound.ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (C.state !== 'running' && C.resume) C.resume();
      if (!snOsc) {
        const o = C.createOscillator(), g = C.createGain();
        o.type = 'triangle'; o.frequency.value = snFreq(v);
        g.gain.setValueAtTime(0.0001, C.currentTime); g.gain.exponentialRampToValueAtTime(0.22 * Sound.vol, C.currentTime + 0.03);
        o.connect(g).connect(C.destination); o.start();
        snOsc = { o, g };
      } else snOsc.o.frequency.setTargetAtTime(snFreq(v), C.currentTime, 0.012);
      clearTimeout(snOscT); snOscT = setTimeout(snToneStop, ms);
    } catch { /* kein Audio */ }
  }
  function snToneStop() {
    clearTimeout(snOscT);
    if (!snOsc) return;
    const { o, g } = snOsc; snOsc = null;
    try { const t = Sound.ctx.currentTime; g.gain.setTargetAtTime(0.0001, t, 0.03); o.stop(t + 0.2); } catch { /* schon beendet */ }
  }

  // ---------- Client ----------
  let snTick = 0;
  const snTwo = g => g === 'ort' || g === 'farbe';
  function mountSn(q, keep) {
    clearInterval(snTick); snToneStop();
    const s = snSetup(q.g, q.seed), ms = snMs(q.g, s);
    if (!keep || !G.sn) {
      G.sn = { s, ms, state: G.locked ? 'done' : 'prep', start: deadline - ms - SN_PAD, touched: false, v: snStartVal(q.g, s) };
    }
    app().innerHTML = `
      <section class="screen sn">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill rxname">${SN[q.g].e} ${esc(snName(q.g))}</div>
        </div>
        <div class="card snarena" id="snArena"></div>
        <div class="lockstrip" id="lockstrip"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>${SN[q.g].e}</b><em>${esc(snName(q.g))}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    snRender();
    snTick = setInterval(snLoop, 16);
  }
  function snStartVal(g, s) {
    return { mix: 50, farbe: [s.h0, 52], ton: 0, dauer: 0, ort: null, balance: 50, gerade: s.a, cay: 0, tunnel: 0, faden: 22, takt: 0, pizza: 3, schafe: s.v0, melone: s.v0, ball: 18, wand: s.v0 }[g];
  }
  const snT = () => Date.now() - G.sn.start;   // ms seit Teststart
  function snDone(v, fail) {
    const R = G.sn; if (!R || R.state === 'done') return;
    R.state = 'done'; R.v = v; R.fail = !!fail; G.locked = true;
    snToneStop();
    send(fail ? { t: 'guess', v: null, fail: true } : { t: 'guess', v });
    if (S?.q?.g !== 'tunnel') Sound.lock();
    snRender();
  }
  function snLoop() {
    const R = G.sn, a = $('#snArena');
    if (!R || !a || !S || S.phase !== 'question' || S.q?.type !== 'sn') { clearInterval(snTick); snToneStop(); return; }
    const t = snT(), g = S.q.g, show = SN[g].show(R.s);
    if (R.state === 'done') return;
    if (R.state === 'prep') {
      const cd = $('#snCd'), n = Math.ceil(-t / 1000);
      if (cd && n !== R.lastCd) { R.lastCd = n; cd.textContent = n > 0 && n <= 3 ? n : ''; if (n > 0 && n <= 3) Sound.tick(); }
      if (t >= 0) {
        R.state = show ? 'show' : 'play'; R.t0 = Date.now(); snRender();
        if (g === 'ton') snTone(R.s.v, 1500);
        if (innerHeight < 560) $('#snArena')?.scrollIntoView({ block: 'start' });  // Handy quer: Aufgabe nach oben holen
      }
      return;
    }
    const left = $('#snLeft'); if (left && R.state === 'play') left.style.transform = `scaleX(${clamp((R.ms - t) / SN_ANS, 0, 1)})`;
    if (R.state === 'show') {
      if (g === 'dauer') { const b = $('#snLamp'), on = t >= 900 && t < 900 + R.s.v * 1000; if (b) b.classList.toggle('on', on); }
      if (g === 'takt') { const n = Math.min(SN_BEATS, Math.floor((t - 600) / R.s.v) + 1); if (n > (R.beat || 0)) { R.beat = n; snDrumHit(); } }
      if (g === 'ball') {
        const u = (t - 700) / R.s.dur, el = $('#snBall');
        if (el) { const [x, y] = snBallAt(R.s, clamp(u, 0, R.s.cut)); el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(clamp(u, 0, 1) * 500).toFixed(0)})`); el.style.display = u > R.s.cut ? 'none' : ''; }
      }
      if (t >= show) { R.state = 'play'; snRender(); }
      return;
    }
    if (g === 'tunnel') {
      const ct = (t - 700) / 1000, x = ct * R.s.sp, car = $('#snCar');
      if (car) { car.style.display = ct > 0 && x < SN_IN + 14 ? '' : 'none'; car.setAttribute('transform', `translate(${x.toFixed(2)} 0)`); }
      if (ct > R.s.v * 1.9) return snDone(null, true);
    }
    if (g === 'cay' && R.pour) {
      const now = Date.now(); R.v = Math.min(100, R.v + (now - R.pour) / 1000 * R.s.rate); R.pour = now; R.touched = true;
      const st = $('#snStage'); if (st) st.innerHTML = snPic(g, R.s, R.v, '<rect x="49" y="0" width="2" height="72" fill="#c9451f" opacity=".55"/>');
    }
    if (t > R.ms) {
      if (g === 'dauer') return R.hold ? snRelease() : snDone(null, true);
      if (g === 'takt') return snTaktEnd();
      return R.touched ? snDone(R.v) : snDone(null, true);
    }
  }
  // Lampe: so lange halten, wie sie geleuchtet hat
  function snPress() {
    const R = G.sn; if (!R || R.state !== 'play' || R.hold) return;
    R.hold = performance.now(); $('#snLamp')?.classList.add('on');
  }
  function snRelease() {
    const R = G.sn; if (!R || !R.hold) return;
    const v = (performance.now() - R.hold) / 1000; R.hold = 0;
    $('#snLamp')?.classList.remove('on');
    if (v < 0.15) return;  // versehentlich angetippt
    snDone(Math.round(v * 1000) / 1000);
  }
  // Takt: Trommel klopfen, gewertet wird der mittlere Abstand der Schläge
  function snDrumHit() {
    Sound.beep(170, 0.13, 'triangle', 0.3);
    const d = $('#snDrum'); if (d) { d.classList.remove('hit'); void d.offsetWidth; d.classList.add('hit'); }
  }
  function snDrumTap() {
    const R = G.sn; if (!R || R.state !== 'play') return;
    const now = performance.now(), a = R.taps = R.taps || [];
    if (a.length && now - a[a.length - 1] < 130) return;                 // Prellen
    if (a.length && now - a[a.length - 1] > 2200) { a.length = 0; }      // zu lange Pause: neu anfangen
    a.push(now); snDrumHit();
    $$('#snDots i').forEach((x, i) => x.classList.toggle('on', i < a.length));
    if (a.length >= SN_TAPS) snTaktEnd();
  }
  function snTaktEnd() {
    const a = G.sn.taps || [];
    if (a.length < 4) return snDone(null, true);
    snDone(Math.round((a[a.length - 1] - a[0]) / (a.length - 1) * 10) / 10);
  }
  function snTunnelTap() {
    const R = G.sn; if (!R || R.state !== 'play') return;
    const ct = (snT() - 700) / 1000;
    if (ct * R.s.sp < SN_IN + 14) { shake($('#snArena')); return; }  // noch nicht im Tunnel verschwunden
    snDone(Math.round(ct * 1000) / 1000);
  }
  const SN_RANGE = { mix: [0, 100, 1], ton: [-12, 12, 0.05], balance: [2, 98, 0.2], gerade: [-45, 45, 0.1], faden: [12, 96, 0.2], pizza: [1, 99, 0.5], schafe: [5, 120, 1], melone: [6, 34, 0.1], ball: [12, 98, 0.2], wand: [4, 62, 0.1] };
  const snOkBtn = () => `<button class="btn primary big snok" id="snOk">${T('snOk')}</button>`;
  function snRender() {
    const a = $('#snArena'); if (!a) return;
    const R = G.sn, g = S.q.g, s = R.s;
    a.className = `card snarena g-${g} st-${R.state}`;
    if (R.state === 'prep') {
      const mute = g === 'ton' && (Sound.muted || !Sound.vol);
      a.innerHTML = `<div class="rxprep"><div class="rxe">${SN[g].e}</div><h2>${esc(snName(g))}</h2><p>${T('snHelp')[g].replace('{p}', s.v)}</p>${mute ? `<button class="btn primary" id="snUnmute">${T('snUnmute')}</button>` : ''}<div class="rxcd" id="snCd"></div></div>`;
      R.lastCd = null;
      if (mute) $('#snUnmute').onclick = () => { if (!Sound.vol) { Sound.vol = 0.8; store.set('volume', 0.8); } Sound.muted = false; store.set('muted', false); updateHeader(); snRender(); };
      return;
    }
    if (R.state === 'done') {
      a.innerHTML = `<div class="rxprep"><div class="rxe">${R.fail ? '💨' : '✅'}</div><h2>${R.fail ? T('snMissed') : T('snIn')}</h2><p>${T('snWait')}</p></div>`;
      return;
    }
    const lamp = `<div class="snlampwrap"><button class="snlamp" id="snLamp" aria-label="${esc(snName(g))}">💡</button></div>`;
    const drum = `<div class="snlampwrap"><button class="sndrum" id="snDrum" aria-label="${esc(snName(g))}">🥁</button></div>`;
    if (R.state === 'show') {
      const pic = g === 'mix' ? snPic(g, s) : g === 'farbe' ? `<div class="snswatch" style="background:${snCol(s.h, s.l)}"></div>`
        : g === 'ton' ? '<div class="snwave"><i></i><i></i><i></i><i></i><i></i></div>'
          : g === 'dauer' ? lamp : g === 'takt' ? drum : g === 'schafe' ? snPic(g, s) : g === 'melone' ? snPic(g, s, s.v, ' ')
          : g === 'ball' ? snPic(g, s, 0, '<g id="snBall"><text class="sntx" y="2.4" font-size="7">⚽</text></g>') : snPic(g, s, null, s.items.map(o => `<text class="sntx" x="${o.x.toFixed(1)}" y="${(o.y + 3.4).toFixed(1)}" font-size="10">${o.e}</text>`).join(''));
      a.innerHTML = `<div class="snbody"><b class="snq">${T('snLook')[g]}</b><div class="snstage" id="snStage">${pic}</div></div>`;
      if (g === 'dauer') $('#snLamp').disabled = true;
      if (g === 'takt') $('#snDrum').disabled = true;
      return;
    }
    // Einstellen
    const q = T('snAsk')[g].replace('{e}', g === 'ort' ? s.items[s.q].e : '').replace('{p}', s.v).replace('{n}', SN_TAPS);
    const rg = SN_RANGE[g];
    const slider = rg ? `<div class="snslide"><button class="btn snstep" data-d="-1" aria-label="−">−</button><input type="range" id="snIn" min="${rg[0]}" max="${rg[1]}" step="${rg[2]}" value="${R.v}" aria-label="${esc(snName(g))}"><button class="btn snstep" data-d="1" aria-label="+">+</button></div>` : '';
    const stage = g === 'schafe' ? '<div class="snbig" id="snVal"></div>' : g === 'takt' ? drum : g === 'mix' ? `<div class="snbig" id="snVal"></div><div class="snratio" id="snRatio"><i></i></div>`
      : g === 'farbe' ? '<div class="snswatch" id="snSw"></div>'
        : g === 'ton' ? '<div class="snwave" id="snWave"><i></i><i></i><i></i><i></i><i></i></div>'
          : g === 'dauer' ? lamp : snPic(g, s, R.v);
    const ctl = g === 'farbe' ? `<div class="sncol"><label>${T('snHue')}<input type="range" id="snH" class="snhue" min="0" max="360" step="1" value="${R.v[0]}"></label><label>${T('snLight')}<input type="range" id="snL" min="20" max="85" step="1" value="${R.v[1]}"></label></div>`
      : g === 'cay' ? `<button class="btn big snpour" id="snPour">🫖 ${T('snPour')}</button>`
        : g === 'takt' ? `<div class="sndots" id="snDots">${'<i></i>'.repeat(SN_TAPS)}</div>`
        : g === 'tunnel' ? `<button class="btn primary big snnow" id="snNow">${T('snNow')}</button>` : slider;
    a.innerHTML = `<div class="snbody"><div class="snleft"><i id="snLeft"></i></div><b class="snq">${q}</b><div class="snstage" id="snStage">${stage}</div>${ctl}${g === 'tunnel' || g === 'dauer' || g === 'takt' ? '' : snOkBtn()}</div>`;
    snPaint();
    const ok = $('#snOk');
    if (ok) {
      ok.disabled = (g === 'ort' && !R.v) || (g === 'cay' && !R.v);
      ok.onclick = () => { if (R.v != null) snDone(g === 'cay' ? Math.round(R.v * 10) / 10 : R.v); };
    }
    if (rg) {
      const inp = $('#snIn'), set = v => { R.v = clamp(Math.round(v / rg[2]) * rg[2], rg[0], rg[1]); R.touched = true; snPaint(); if (g === 'ton') snTone(R.v); };
      inp.addEventListener('input', () => set(+inp.value));
      $$('#snArena .snstep').forEach(b => { b.onclick = () => { set(R.v + b.dataset.d * rg[2] * (g === 'mix' || g === 'schafe' ? 1 : 2)); inp.value = R.v; }; });
      if (g === 'ton') inp.addEventListener('pointerdown', () => snTone(R.v, 900));
    }
    if (g === 'farbe') ['snH', 'snL'].forEach((id, i) => $('#' + id).addEventListener('input', e => { R.v[i] = +e.target.value; R.touched = true; snPaint(); }));
    if (g === 'ort') {
      $('#snStage').addEventListener('pointerdown', e => {
        e.preventDefault(); if (R.state !== 'play') return;
        const b = $('#snStage svg').getBoundingClientRect();
        R.v = [clamp((e.clientX - b.left) / b.width * 100, 0, 100), clamp((e.clientY - b.top) / b.height * 70, 0, 70)].map(x => Math.round(x * 10) / 10);
        R.touched = true; $('#snOk').disabled = false; Sound.pop(); snPaint();
      });
    }
    const hold = (el, down, up) => {
      el.addEventListener('contextmenu', e => e.preventDefault());
      el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { /* egal */ } down(); });
      ['pointerup', 'pointercancel'].forEach(n => el.addEventListener(n, up));
    };
    if (g === 'dauer') hold($('#snLamp'), snPress, snRelease);
    if (g === 'takt') { const d = $('#snDrum'); d.addEventListener('contextmenu', e => e.preventDefault()); d.addEventListener('pointerdown', e => { e.preventDefault(); snDrumTap(); }); }
    if (g === 'cay') hold($('#snPour'), snPourOn, snPourOff);
    if (g === 'tunnel') $('#snNow').addEventListener('pointerdown', e => { e.preventDefault(); snTunnelTap(); });
  }
  function snPourOn() { const R = G.sn; if (R && R.state === 'play' && !R.pour) { R.pour = Date.now(); $('#snPour')?.classList.add('on'); } }
  function snPourOff() {
    const R = G.sn; if (!R || !R.pour) return;
    R.pour = 0; $('#snPour')?.classList.remove('on');
    if (R.state !== 'play') return;
    const st = $('#snStage'); if (st) st.innerHTML = snPic('cay', R.s, R.v);
    const ok = $('#snOk'); if (ok) ok.disabled = !R.v;
  }
  // Nur das Bewegliche neu zeichnen, damit der Regler beim Ziehen nicht verloren geht
  function snPaint() {
    const R = G.sn, g = S.q.g, v = R.v;
    if (g === 'mix') { $('#snVal').textContent = `${v} %`; $('#snRatio i').style.width = v + '%'; }
    else if (g === 'farbe') {
      $('#snSw').style.background = snCol(v[0], v[1]);
      $('#snL').style.background = `linear-gradient(90deg, ${snCol(v[0], 20)}, ${snCol(v[0], 52)}, ${snCol(v[0], 85)})`;
    } else if (g === 'ton') $('#snWave').style.setProperty('--k', (1 + (v + 12) / 24).toFixed(2));
    else if (g === 'balance') $('#snPivot').setAttribute('transform', `translate(${v} 0)`);
    else if (g === 'gerade') $('#snFrame').setAttribute('transform', `rotate(${v} 50 38)`);
    else if (g === 'faden') $('#snBar').setAttribute('width', v);
    else if (g === 'schafe') $('#snVal').textContent = snNum(v);
    else if (g === 'pizza') $('#snStage').innerHTML = snPic(g, R.s, v);
    else if (g === 'melone') $('#snMelon').setAttribute('transform', `translate(50 35) scale(${v.toFixed(2)})`);
    else if (g === 'ball') $('#snLand').setAttribute('transform', `translate(${v} 0)`);
    else if (g === 'wand') $('#snOutL').setAttribute('transform', `translate(0 ${v})`);
    else if (g === 'ort') $('#snStage').innerHTML = snPic(g, R.s, null, v ? `<circle cx="${v[0]}" cy="${v[1]}" r="6" fill="rgba(94,240,192,.18)" stroke="#5ef0c0" stroke-width=".7"/><text class="sntx" x="${v[0]}" y="${v[1] + 2.4}" font-size="7">${R.s.items[R.s.q].e}</text>` : '');
  }
  // Tastatur: Leertaste/Enter für Lampe, Kanne und Tunnel
  document.addEventListener('keydown', e => {
    if (!S || S.phase !== 'question' || S.q?.type !== 'sn' || (e.key !== ' ' && e.key !== 'Enter')) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) && document.activeElement.type !== 'range') return;
    const g = S.q.g; if (!['dauer', 'cay', 'tunnel', 'takt'].includes(g) || G.sn?.state !== 'play') return;
    if (g === 'cay' && document.activeElement?.id === 'snOk') return;
    e.preventDefault(); if (e.repeat) return;
    if (g === 'dauer') snPress(); else if (g === 'cay') snPourOn(); else if (g === 'takt') snDrumTap(); else snTunnelTap();
  });
  document.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { snRelease(); snPourOff(); } });
  // Fenster gewechselt oder Anruf: nichts weiterlaufen lassen
  window.addEventListener('blur', () => { snPourOff(); snToneStop(); });

  // ---------- Auflösung ----------
  function snScale(g, s, res) {
    const r = SN[g].r, pos = d => clamp(50 + d / r * 46, 4, 96), lanes = [];
    const marks = res.filter(x => x.v != null).map(x => ({ p: pById(x.pid), x: pos(snDelta(g, s, x.v)) })).filter(m => m.p).sort((a, b) => a.x - b.x);
    marks.forEach(m => { let l = lanes.findIndex(e => m.x - e >= 12); if (l < 0) l = lanes.push(-99) - 1; lanes[l] = m.x; m.l = l; });
    const [lo, hi] = T('snEnds')[g] || ['−', '+'];
    return `<div class="snscale" style="--n:${Math.max(1, lanes.length)}"><div class="sngoal"></div>${marks.map(m => `<div class="snmk" style="left:${m.x.toFixed(1)}%;--l:${m.l};--pc:${m.p.color}">${m.p.avatar}</div>`).join('')}</div>
      <div class="snends"><span>${lo}</span><b>🎯</b><span>${hi}</span></div>`;
  }
  function snRevealPic(g, s, res) {
    const ok = res.filter(r => r.v != null && pById(r.pid));
    if (g === 'farbe') {
      return `<div class="snpal"><div class="snsw big" style="background:${snCol(s.h, s.l)}"><span>🎯 ${T('snOrig')}</span></div>${ok.map(r => { const p = pById(r.pid); return `<div class="snsw" style="background:${snCol(r.v[0], r.v[1])};--pc:${p.color}"><span>${p.avatar} ${esc(p.name)}</span></div>`; }).join('')}</div>`;
    }
    if (g === 'ort') {
      const t = s.items[s.q];
      return snPic(g, s, null, s.items.map((o, i) => `<text class="sntx" x="${o.x.toFixed(1)}" y="${(o.y + 3.4).toFixed(1)}" font-size="10" opacity="${i === s.q ? 1 : 0.25}">${o.e}</text>`).join('')
        + ok.map(r => `<path d="M${t.x.toFixed(1)} ${t.y.toFixed(1)}L${r.v[0]} ${r.v[1]}" stroke="${pById(r.pid).color}" stroke-width=".6" stroke-dasharray="1.6 1.2"/>`).join('') + ok.map(r => snMark(clamp(r.v[0], 5, 95), clamp(r.v[1], 5, 65), pById(r.pid))).join('')
        + `<circle cx="${t.x.toFixed(1)}" cy="${t.y.toFixed(1)}" r="6.6" fill="none" stroke="#5ef0c0" stroke-width=".9"/>`);
    }
    const path = () => 'M' + Array.from({ length: 41 }, (_, i) => snBallAt(s, i / 40).map(x => x.toFixed(2)).join(' ')).join('L');
    const pic = g === 'ball' ? snPic(g, s, s.v, `<path d="${path()}" fill="none" stroke="#fff" stroke-width=".7" stroke-dasharray="1.8 1.4" opacity=".8"/><text class="sntx" x="${s.v.toFixed(1)}" y="50.4" font-size="7">⚽</text>`)
      : g === 'wand' ? snPic(g, s, s.v, `<path d="M${s.xl.toFixed(2)} ${(s.v - s.m * (s.xr - s.xl)).toFixed(2)}L${s.xr.toFixed(2)} ${s.v.toFixed(2)}" stroke="#ffc93c" stroke-width="1.5" stroke-dasharray="2.4 1.8"/>`)
        : ['faden', 'balance', 'cay', 'mix', 'pizza', 'schafe', 'melone'].includes(g) ? snPic(g, s, s.v) : '';
    return `${pic ? `<div class="snstage rev">${pic}</div>` : ''}${snScale(g, s, res)}`;
  }
  function renderSnReveal() {
    const R = S.reveal, s = snSetup(R.g, R.seed), truth = snTruth(R.g, s);
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.4 + i * 0.08}s">
        <div class="rk">${r.pts > 0 ? i + 1 : '–'}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.crown ? `<span class="tag crown">${T('tagCrown')}</span>` : ''}${r.pts >= 900 ? `<span class="tag hit">🔥 ${T('rxTop')}</span>` : ''}</div></div>
        <div class="rg ${r.v == null ? 'no' : 'ok'}">${esc(snFmt(R.g, s, r.v))}</div>
        <div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal snrev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="qmini">${SN[R.g].e} ${esc(snName(R.g))}</div>${timerHtml()}</div>
        <div class="card snviz">${truth ? `<div class="sntruth">🎯 ${truth}</div>` : ''}${snRevealPic(R.g, s, R.res)}
          ${R.g === 'ton' ? `<div class="sntones"><button class="btn" data-tv="${s.v}">▶️ 🎯 ${T('snOrig')}</button>${R.res.filter(r => r.v != null && pById(r.pid)).map(r => `<button class="btn" data-tv="${r.v}" style="--pc:${pById(r.pid).color}">▶️ ${pById(r.pid).avatar} ${esc(pById(r.pid).name)}</button>`).join('')}</div>` : ''}
        </div>
        ${teamStrip()}
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('rxResult')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows || `<p class="hint">${T('nobody')}</p>`}
        </div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    $$('.sntones [data-tv]').forEach(b => { b.onclick = () => { snToneStop(); snTone(+b.dataset.tv, 1100); }; });
    renderRevealFooter();
  }
  function snAwards(F, award, mostWins) {
    const B = F.snBest || {};
    // die knappsten Treffer zuerst, gemessen am Maßstab des jeweiligen Tests
    const pick = SN_KEYS.filter(g => B[g]).sort((a, b) => B[a].err / SN[a].sc - B[b].err / SN[b].sc).slice(0, 4);
    return [...pick.map(g => award(SN[g].e, T('snAward')[g], B[g], `${esc(snName(g))}: ${esc(snFmt(g, snSetup(g, B[g].seed), B[g].v))}`)),
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : ''].join('');
  }
