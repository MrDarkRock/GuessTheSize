  // =====================================================================
  //  HIDE CLASH: Alle verstecken gleichzeitig ihren Klecks im selben Bild, danach suchen alle die Kleckse der anderen.
  //  Ablauf pro Runde: verstecken (Platz, Form, Farbe aus dem Bild aufnehmen, malen) → suchen (antippen) → Auflösung.
  //  Die Bilder entstehen auf jedem Gerät aus derselben Startzahl, nur aus Flächen und Linien (keine Emojis, die sähen je Handy anders aus).
  //  Jeder Klecks blinzelt ab und zu, damit auch ein perfekt bemalter gefunden werden kann.
  //  (wird von build.js an der Stelle /* @include hide.js */ in game.js eingefügt)
  // =====================================================================
  const HIDE_MIN = 2, HW = 1000, HH = 1200, HIDE_LOCK = 1200, HIDE_BR = [55, 120, 260];
  const HIDE_SIZE = [190, 150, 115];   // Größe des Kleckses je Schwierigkeit
  const HIDE_SHAPES = [
    'M500 90C700 90 850 240 860 470C870 720 800 910 640 900C590 896 560 850 500 850C440 850 410 896 360 900C200 910 130 720 140 470C150 240 300 90 500 90Z',
    'M180 80H820Q880 80 880 140V860Q880 920 820 920H180Q120 920 120 860V140Q120 80 180 80Z',
    'M500 40C620 40 690 130 690 250V750C690 870 620 960 500 960C380 960 310 870 310 750V250C310 130 380 40 500 40Z',
    'M500 80A420 420 0 1 1 499 80Z',
    'M500 90Q560 90 595 150L905 770Q950 890 820 900H180Q50 890 95 770L405 150Q440 90 500 90Z',
    'M300 330C300 170 480 110 590 190C740 130 880 250 850 390C960 460 950 640 830 690C800 830 620 880 520 800C400 890 220 830 200 690C60 650 50 450 180 390C180 350 230 320 300 330Z',
  ];
  let hidePaths = null, hideTest = null;
  const hidePath = s => { hidePaths = hidePaths || HIDE_SHAPES.map(d => new Path2D(d)); return hidePaths[s] || hidePaths[0]; };
  const hideInside = (s, x, y) => { hideTest = hideTest || document.createElement('canvas').getContext('2d'); return [[0, 0], [35, 0], [-35, 0], [0, 35], [0, -35]].some(([a, b]) => hideTest.isPointInPath(hidePath(s), x + a, y + b)); };

  // ---------- Bilder (1000 × 1200, vollständig aus der Startzahl) ----------
  const HIDE_SCENES = {
    regal(c, u) {
      u.box(0, 0, HW, HH, '#5b3a22');
      const col = ['#b23a48', '#2a6f97', '#e9c46a', '#3a7d44', '#6d597a', '#e07a3f', '#d8d2c0', '#264653', '#8a5a44', '#97b8a5'];
      for (let y = 0; y < 6; y++) {
        const base = 190 + y * 200; u.box(30, base - 175, 940, 175, '#38220f'); let x = 36;
        while (x < 940) {
          if (u.r() < 0.12) { const w = u.R(60, 95); if (x + w > 964) break; u.circ(x + w / 2, base - w / 2, w / 2, u.pick(col)); u.circ(x + w / 2, base - w / 2, w / 4, u.pick(col)); x += w + 8; continue; }
          const w = u.R(30, 74), h = u.R(112, 166); if (x + w > 966) break;
          const k = u.pick(col); u.box(x, base - h, w, h, k); u.box(x, base - h + 18, w, 9, u.pick(col)); u.box(x, base - 34, w, 7, u.pick(col)); if (u.r() < 0.5) u.box(x + w * 0.3, base - h + 44, w * 0.4, h * 0.36, u.pick(col)); x += w + 2;
        }
        u.box(0, base, HW, 25, '#7d5230'); u.box(0, base, HW, 6, '#96683f');
      }
    },
    kilim(c, u) {
      const col = ['#9d2b2b', '#1f3b5c', '#e8d9b5', '#2f7f79', '#d59b2d', '#5c1f2e', '#7c8f4e'];
      u.box(0, 0, HW, HH, '#5c1f2e'); let y = 0;
      while (y < HH) {
        const h = u.pick([60, 100, 150, 200]), bg = u.pick(col), t = Math.floor(u.r() * 4), n = u.pick([4, 5, 8, 10]), w = HW / n; u.box(0, y, HW, h, bg);
        const a = u.pick(col.filter(k => k !== bg)), b = u.pick(col.filter(k => k !== bg && k !== a));
        for (let i = 0; i < n; i++) {
          const x = i * w, m = x + w / 2;
          if (t === 0) { u.poly([[m, y], [x + w, y + h / 2], [m, y + h], [x, y + h / 2]], a); u.poly([[m, y + h * 0.25], [x + w * 0.75, y + h / 2], [m, y + h * 0.75], [x + w * 0.25, y + h / 2]], b); }
          if (t === 1) { u.poly([[x, y + h], [m, y], [x + w, y + h]], i % 2 ? a : b); }
          if (t === 2) { u.box(x + w * 0.15, y + h * 0.2, w * 0.7, h * 0.6, a); u.box(x + w * 0.35, y + h * 0.36, w * 0.3, h * 0.28, b); }
          if (t === 3) { for (let k = 0; k < 4; k++) u.box(x + k * w / 4, y + (k % 2 ? h / 2 : 0), w / 4, h / 2, a); }
        }
        u.box(0, y + h - 7, HW, 7, '#e8d9b5'); y += h;
      }
    },
    markt(c, u) {
      u.box(0, 0, HW, HH, '#6b4a2b'); const fr = [['#d62f2f', '#8f1a1a'], ['#f08c1e', '#b35f08'], ['#ffd23f', '#c79a10'], ['#6fae3a', '#40701c'], ['#7a3b8f', '#4d1f5e'], ['#f3b6a0', '#c67f66']];
      for (let gy = 0; gy < 4; gy++) for (let gx = 0; gx < 3; gx++) {
        const x = gx * 333 + 10, y = gy * 300 + 10, f = u.pick(fr), g = u.r() < 0.35 ? u.pick(fr) : f, d = u.R(27, 46); u.box(x, y, 313, 280, '#3c2817');
        for (let k = 0; k < Math.round(170000 / (d * d)); k++) { const px = u.R(x + d, x + 313 - d), py = u.R(y + d, y + 262 - d), q = u.r() < 0.5 ? f : g; u.circ(px, py, d, q[1]); u.circ(px - 2, py - 3, d - 4, q[0]); u.circ(px - d * 0.3, py - d * 0.35, d * 0.2, '#fff3d6'); }
        u.box(x, y + 236, 313, 44, '#a87444'); u.box(x, y + 254, 313, 5, '#7d5230'); u.box(x, y, 12, 280, '#a87444'); u.box(x + 301, y, 12, 280, '#a87444');
      }
    },
    stadt(c, u) {
      ['#2b2350', '#4b2f6b', '#7d3f78', '#b8557a', '#e8806f', '#f6b26b'].forEach((k, i) => u.box(0, i * 130, HW, 131, k)); u.box(0, 780, HW, 420, '#f6b26b'); u.circ(760, 330, 90, '#ffe3a3');
      [['#5a4a78', 420, 60], ['#3f3a66', 620, 74], ['#28284a', 830, 96]].forEach(([k, base, w0]) => { let x = -20; while (x < HW) { const w = u.R(w0, w0 * 2), top = base - u.R(0, 240); u.box(x, top, w, HH - top, k); if (u.r() < 0.4) u.box(x + w / 2 - 3, top - 60, 6, 60, k); const l = u.pick(['#ffd977', '#ffb35c', '#8fd3e8']); for (let yy = top + 18; yy < HH - 20; yy += 38) for (let xx = x + 12; xx < x + w - 20; xx += 30) if (u.r() < 0.55) u.box(xx, yy, 15, 21, u.r() < 0.75 ? l : '#171731'); x += w + u.R(0, 14); } });
    },
    wald(c, u) {
      u.box(0, 0, HW, HH, '#264b34'); for (let i = 0; i < 90; i++) u.circ(u.R(0, HW), u.R(0, 700), u.R(40, 110), u.pick(['#2f6040', '#38734a', '#21432e', '#4b8a4e']));
      for (let i = 0; i < 13; i++) { const x = i * 80 + u.R(-20, 20), w = u.R(26, 58), k = u.pick(['#5a4030', '#6d4e38', '#46321f']); u.box(x, u.R(0, 120), w, HH, k); for (let y = 60; y < 1000; y += u.R(40, 90)) u.box(x + u.R(3, w * 0.5), y, w * 0.35, 8, '#33251a'); }
      u.box(0, 900, HW, 300, '#3f6b32'); for (let i = 0; i < 260; i++) { const x = u.R(0, HW), y = u.R(880, HH); u.poly([[x - 6, y], [x + u.R(-14, 14), y - u.R(26, 60)], [x + 6, y]], u.pick(['#5b9141', '#2f5527', '#79ab4f'])); }
      for (let i = 0; i < 46; i++) u.circ(u.R(0, HW), u.R(880, HH), u.R(8, 20), u.pick(['#c94f2b', '#e0a13a', '#8f3a24', '#f0e2c4'])); for (let i = 0; i < 9; i++) { const x = u.R(40, 960), y = u.R(960, 1150); u.box(x - 9, y, 18, 44, '#efe2c8'); u.half(x, y + 6, 40, '#c8322b'); u.circ(x - 15, y - 10, 6, '#fff'); u.circ(x + 13, y - 14, 7, '#fff'); }
    },
    meer(c, u) {
      ['#0f6d8f', '#0d6284', '#0c5778', '#0a4b6b', '#093f5d', '#08344e'].forEach((k, i) => u.box(0, i * 200, HW, 201, k)); u.box(0, 1010, HW, 190, '#cda870');
      for (let i = 0; i < 24; i++) { const x = u.R(0, HW), k = u.pick(['#1f8a5b', '#2faa6a', '#14694a']), h = u.R(200, 560); for (let j = 0; j < h; j += 14) u.circ(x + Math.sin(j / 45 + i) * 22, 1080 - j, 15 - j / h * 8, k); }
      for (let i = 0; i < 17; i++) { const x = u.R(20, 980), y = u.R(880, 1120), k = u.pick(['#e8596b', '#f08c4a', '#b565c9', '#ffc75f']); for (let j = 0; j < 11; j++) { const a = -Math.PI * (0.1 + 0.8 * u.r()), l = u.R(60, 170); u.line(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, u.R(10, 20), k); } }
      for (let i = 0; i < 26; i++) { const x = u.R(40, 940), y = u.R(60, 820), s = u.R(20, 44), k = u.pick(['#ffb03b', '#f4603e', '#ffe38a', '#8fe0d6']), d = u.r() < 0.5 ? 1 : -1; u.oval(x, y, s, s * 0.6, k); u.poly([[x - d * s * 0.8, y], [x - d * s * 1.6, y - s * 0.5], [x - d * s * 1.6, y + s * 0.5]], k); u.box(x, y - s * 0.55, s * 0.2, s * 1.1, '#083247'); }
      for (let i = 0; i < 80; i++) u.oval(u.R(0, HW), u.R(1030, HH), u.R(12, 34), u.R(9, 20), u.pick(['#a98653', '#e4c693', '#8d7a68', '#b8a38c']));
    },
    mauer(c, u) {
      u.box(0, 0, HW, HH, '#b9a692'); for (let y = 0, n = 0; y < HH; y += 50, n++) for (let x = n % 2 ? -60 : 0; x < HW; x += 120) u.box(x + 3, y + 3, 114, 44, u.pick(['#a4502f', '#944428', '#b35d39', '#873b22', '#a9573a']));
      for (let i = 0; i < 9; i++) { const x = u.R(0, 760), y = u.R(0, 960), w = u.R(140, 260), h = u.R(140, 260), k = u.pick(['#f4e4c1', '#2a9d8f', '#e9c46a', '#e76f51', '#30425c', '#e5e5e5']); u.box(x, y, w, h, k); for (let j = 0; j < 4; j++) u.box(x + 16, y + 22 + j * h / 5, w * u.R(0.3, 0.82), h / 11, u.pick(['#1d1d1f', '#c1121f', '#ffffff', '#457b9d'])); }
      for (let i = 0; i < 12; i++) { let x = u.R(60, 940), y = u.R(60, 1140); const k = u.pick(['#ff3d81', '#38e1ff', '#c6ff3d', '#ffffff', '#1b1b1f']), w = u.R(12, 28); for (let j = 0; j < 5; j++) { const X = x + u.R(-120, 120), Y = y + u.R(-90, 90); u.line(x, y, X, Y, w, k); x = X; y = Y; } }
    },
    zimmer(c, u) {
      const wall = u.pick([['#d9c7a8', '#cbb48e'], ['#9fc2b6', '#8cb2a5'], ['#d8a48f', '#c98f79']]); for (let x = 0, i = 0; x < HW; x += 50, i++) u.box(x, 0, 50, 860, wall[i % 2]); u.box(0, 840, HW, 24, '#f3eadb'); u.box(0, 864, HW, 336, '#8a5a3a'); for (let y = 864; y < HH; y += 42) { u.box(0, y, HW, 4, '#6e452b'); u.box(u.R(0, 900), y, 4, 42, '#6e452b'); }
      const col = ['#c1443c', '#2f6690', '#e9b44c', '#4f772d', '#f1ead8', '#8e5572'];
      for (let i = 0; i < 8; i++) { const x = 40 + (i % 4) * 240 + u.R(0, 40), y = 40 + Math.floor(i / 4) * 210 + u.R(0, 30), w = u.R(110, 170), h = u.R(110, 160); u.box(x, y, w, h, '#4a2f1c'); u.box(x + 12, y + 12, w - 24, h - 24, u.pick(col)); u.circ(x + w / 2, y + h / 2, u.R(18, 34), u.pick(col)); u.box(x + 12, y + h - 40, w - 24, 28, u.pick(col)); }
      const s = u.pick(['#2f6690', '#8e5572', '#4f772d']); u.box(120, 560, 640, 190, s); u.box(80, 640, 110, 260, s); u.box(690, 640, 110, 260, s); u.box(180, 740, 520, 130, '#24384a'); for (let i = 0; i < 6; i++) { const x = 195 + i * 84; u.box(x, 640 + u.R(-14, 14), 92, 96, u.pick(col)); u.box(x + 14, 676, 62, 14, u.pick(col)); }
      u.oval(500, 1050, 410, 110, '#9d2b2b'); u.oval(500, 1050, 340, 84, '#e8d9b5'); u.oval(500, 1050, 260, 58, '#1f3b5c'); u.box(872, 520, 16, 400, '#3a2a1c'); u.poly([[810, 540], [850, 420], [910, 420], [950, 540]], '#ffd98a'); u.box(22, 900, 120, 130, '#b5602f'); for (let i = 0; i < 16; i++) u.oval(82 + u.R(-70, 70), 850 + u.R(-120, 50), 20, 46, u.pick(['#3f7d3a', '#5a9a48', '#2d5f2c']));
    },
    fliesen(c, u) {
      const P = u.pick([['#f4f1e6', '#1d4e89', '#2aa7a1', '#c8452f'], ['#eef3f2', '#13616b', '#e0a030', '#1c2f5c'], ['#fbeedb', '#7a1f3d', '#3c6e71', '#e0913a']]), K = 200;
      const A = [0, 1, 2].map(() => ({ a: u.pick([1, 2, 3]), b: u.pick([1, 2, 3]), n: u.pick([4, 6, 8]), t: u.r() }));
      for (let gy = 0; gy < 6; gy++) for (let gx = 0; gx < 5; gx++) { const x = gx * K, y = gy * K, m = A[(gx + gy * 2) % 3], X = x + K / 2, Y = y + K / 2; u.box(x, y, K, K, P[0]); [[x, y], [x + K, y], [x, y + K], [x + K, y + K]].forEach(([a, b]) => u.quarter(a, b, 62, P[m.a], x, y, K)); for (let i = 0; i < m.n; i++) { const a = i / m.n * 6.2832; u.circ(X + Math.cos(a) * 46, Y + Math.sin(a) * 46, 22, P[m.b]); } u.circ(X, Y, 30, P[m.a]); u.circ(X, Y, 14, P[0]); if (m.t < 0.6) { u.box(X - 5, y, 10, 30, P[m.b]); u.box(X - 5, y + K - 30, 10, 30, P[m.b]); u.box(x, Y - 5, 30, 10, P[m.b]); u.box(x + K - 30, Y - 5, 30, 10, P[m.b]); } if (u.r() < 0.16) u.box(x + 20, y + 20, K - 40, K - 40, u.pick(P)); u.frame(x, y, K, '#c9c3b2'); }
    },
    lokum(c, u) {
      u.box(0, 0, HW, HH, '#7b2d4e'); const col = ['#f7a1c4', '#ffd166', '#8fd694', '#f4f1de', '#e4572e', '#9d79bc', '#5fb0d3'];
      for (let i = 0; i < 520; i++) { const x = u.R(0, HW), y = u.R(0, HH), k = u.pick(col), t = Math.floor(u.r() * 4), s = u.R(26, 58); if (t === 0) { u.circ(x, y, s, k); u.circ(x, y, s * 0.62, u.pick(col)); u.circ(x, y, s * 0.3, k); } if (t === 1) { u.rbox(x, y, s * 1.7, s * 1.5, u.r() * 3.14, k); u.rbox(x, y, s * 0.9, s * 0.7, 0.3, '#fffaf0'); } if (t === 2) { u.line(x, y, x + u.R(-90, 90), y + u.R(-90, 90), 26, k); } if (t === 3) { u.circ(x, y, s * 0.8, k); u.circ(x - s * 0.2, y - s * 0.25, s * 0.2, '#fffaf0'); } }
    },
  };
  const HIDE_IDS = Object.keys(HIDE_SCENES);
  function hideScene(c, id, seed) {
    const r = mulberry(seed), f = (k, fn) => { c.fillStyle = k; c.beginPath(); fn(); c.fill(); };
    const u = {
      r, R: (a, b) => a + r() * (b - a), pick: a => a[Math.floor(r() * a.length)],
      box: (x, y, w, h, k) => { c.fillStyle = k; c.fillRect(x, y, w, h); },
      circ: (x, y, d, k) => f(k, () => c.arc(x, y, Math.max(1, d), 0, 6.2832)),
      half: (x, y, d, k) => f(k, () => c.arc(x, y, d, Math.PI, 0)),
      oval: (x, y, a, b, k) => f(k, () => c.ellipse(x, y, a, b, 0, 0, 6.2832)),
      poly: (p, k) => f(k, () => { p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); }),
      line: (x, y, X, Y, w, k) => { c.strokeStyle = k; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke(); },
      rbox: (x, y, w, h, a, k) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = k; c.fillRect(-w / 2, -h / 2, w, h); c.restore(); },
      quarter: (x, y, d, k, bx, by, K) => { c.save(); c.beginPath(); c.rect(bx, by, K, K); c.clip(); f(k, () => c.arc(x, y, d, 0, 6.2832)); c.restore(); },
      frame: (x, y, K, k) => { c.strokeStyle = k; c.lineWidth = 5; c.strokeRect(x, y, K, K); },
    };
    c.save(); c.beginPath(); c.rect(0, 0, HW, HH); c.clip(); HIDE_SCENES[id](c, u); c.restore();
  }

  // ---------- Klecks ----------
  const hideCol = c => (/^#[0-9a-f]{6}$/i.test(c) ? c : '#ffffff');
  const hideNum = (v, a, b) => clamp(Number.isFinite(+v) ? Math.round(+v) : a, a, b);
  function hideClean(f) {
    let left = 14000; const st = [];
    for (const s of Array.isArray(f?.st) ? f.st.slice(-260) : []) {
      const p = (Array.isArray(s?.p) ? s.p.slice(0, Math.min(1600, left)) : []).map(v => hideNum(v, -200, 1200)); if (p.length < 2) continue;
      if (p.length % 2) p.pop(); left -= p.length; st.push({ c: hideCol(s.c), w: HIDE_BR.includes(+s.w) ? +s.w : HIDE_BR[1], p });
    }
    return { x: hideNum(f?.x, 40, HW - 40), y: hideNum(f?.y, 40, HH - 40), r: hideNum(f?.r, 0, 359), s: hideNum(f?.s, 0, HIDE_SHAPES.length - 1), f: hideCol(f?.f), st };
  }
  const hideFresh = () => ({ x: Math.round(150 + Math.random() * 700), y: Math.round(200 + Math.random() * 800), r: 0, s: 0, f: '#ffffff', st: [] });
  function hideFig(c, f, size, eyes) {
    c.save(); c.translate(f.x, f.y); c.rotate(f.r * Math.PI / 180); c.scale(size / 1000, size / 1000); c.translate(-500, -500);
    c.save(); c.clip(hidePath(f.s)); c.fillStyle = f.f; c.fillRect(0, 0, 1000, 1000); c.lineCap = c.lineJoin = 'round';
    for (const s of f.st) { const p = s.p; c.fillStyle = c.strokeStyle = s.c; c.lineWidth = s.w; c.beginPath(); if (p.length === 2) { c.arc(p[0], p[1], s.w / 2, 0, 6.2832); c.fill(); continue; } c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); }
    c.restore();
    if (eyes) for (const x of [405, 595]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, 430, 78, 0, 6.2832); c.fill(); c.fillStyle = '#14142b'; c.beginPath(); c.arc(x + 8, 438, 40, 0, 6.2832); c.fill(); }
    c.restore();
  }
  function hideRing(c, f, size, k, w, dash) { c.save(); c.translate(f.x, f.y); c.rotate(f.r * Math.PI / 180); c.scale(size / 1000, size / 1000); c.translate(-500, -500); c.lineWidth = w / size * 1000; c.strokeStyle = k; if (dash) c.setLineDash([60, 45]); c.stroke(hidePath(f.s)); c.restore(); }

  // ---------- Host ----------
  function buildHideRounds() {
    const n = H.settings.rounds, ids = shuffle(HIDE_IDS.slice()), old = i => (H.used.has('hide-' + i) ? 1 : 0); ids.sort((a, b) => old(a) - old(b));
    return Array.from({ length: n }, (_, i) => ({ type: 'hide', scene: ids[i % ids.length] }));
  }
  function startHideRound(spec) {
    H.used.add('hide-' + spec.scene);
    H.q = { type: 'hide', id: `hide-${H.gid || 0}-${H.round}`, step: 'hide', scene: spec.scene, seed: 1 + Math.floor(Math.random() * 1e9), size: HIDE_SIZE[H.settings.hidelvl] || HIDE_SIZE[1], figs: {}, order: [], found: {}, miss: {}, lock: {}, dur: 0 };
    H.range = null; H.banned = {}; H.guesses = {}; H.reveal = null; H.phase = 'question';
    hideStep('hide', H.settings.time * 1000 + INTRO_MS);
  }
  function hideStep(step, ms) {
    clearTimeout(H.timer); const q = H.q; q.step = step; q.dur = ms; q.t0 = Date.now(); H.ttot = ms; H.deadlineAt = Date.now() + ms;
    H.timer = setTimeout(step === 'hide' ? hideSeek : endHideRound, ms + (step === 'hide' ? 700 : 300));   // etwas Luft, damit der letzte Pinselstrich noch ankommt
    publish();
  }
  function hideSeek() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'hide' || q.step !== 'hide') return;
    for (const p of H.players) if (p.online && !q.figs[p.pid]) q.figs[p.pid] = hideFresh();
    q.order = shuffle(Object.keys(q.figs).filter(findP)); H.guesses = {};
    if (q.order.length < 2) return endHideRound();
    q.step = 'seek'; for (const p of H.players) hideSecrets(p.pid);
    hideStep('seek', clamp(22 + 7 * q.order.length, 36, 80) * 1000);
  }
  // Beim Verstecken bekommt jeder nur den eigenen Klecks zurück, beim Suchen alle (ohne Namen)
  function hideSecrets(pid) {
    const q = H.q; if (q?.type !== 'hide') return;
    if (q.step === 'hide') return q.figs[pid] && sendTo(pid, { t: 'hideMine', id: q.id, fig: q.figs[pid] });
    sendTo(pid, { t: 'hideFigs', id: q.id, figs: q.order.map(p => q.figs[p]), mine: q.order.indexOf(pid), got: Object.keys(q.found[pid] || {}).map(p => q.order.indexOf(p)) });
  }
  const hideTargets = pid => H.q.order.filter(p => p !== pid);
  function hideCheck() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'hide') return;
    const on = H.players.filter(p => p.online);
    if (on.length && on.every(p => H.guesses[p.pid]?.locked)) { clearTimeout(H.timer); H.timer = setTimeout(q.step === 'hide' ? hideSeek : endHideRound, 700); }
  }
  function hideIn(pid, d) {
    const q = H.q;
    if (q.step === 'hide') {
      if (d.a === 'fig') { q.figs[pid] = hideClean(d.fig); return; }
      if (d.a === 'ready') {
        if (d.fig) q.figs[pid] = hideClean(d.fig);
        if (d.on) { H.guesses[pid] = { locked: true }; publish(); return hideCheck(); }
        // Zurückgenommen: läuft schon der kurze Übergang, wieder auf die volle Zeit stellen
        delete H.guesses[pid]; clearTimeout(H.timer); H.timer = setTimeout(hideSeek, Math.max(0, H.deadlineAt - Date.now()) + 700); return publish();
      }
      return;
    }
    if (d.a === 'sync') return hideSecrets(pid);
    if (d.a !== 'tap' || H.guesses[pid]?.locked) return;
    const now = Date.now(), x = +d.x, y = +d.y; if (!Number.isFinite(x) || !Number.isFinite(y) || now < (q.lock[pid] || 0)) return;
    const mine = q.found[pid] = q.found[pid] || {}, near = p => Math.hypot(q.figs[p].x - x, q.figs[p].y - y) <= q.size * 0.55;
    const hit = hideTargets(pid).filter(p => !mine[p] && near(p));
    if (!hit.length) { if (hideTargets(pid).some(p => mine[p] && near(p))) return; q.miss[pid] = (q.miss[pid] || 0) + 1; q.lock[pid] = now + HIDE_LOCK - 150; return sendTo(pid, { t: 'hideMiss', id: q.id, x, y }); }
    hit.forEach(p => { mine[p] = now - q.t0; });
    sendTo(pid, { t: 'hideHit', id: q.id, ks: hit.map(p => q.order.indexOf(p)) });
    if (hideTargets(pid).every(p => mine[p])) H.guesses[pid] = { locked: true };
    publish(); hideCheck();
  }
  function endHideRound() {
    clearTimeout(H.timer);
    const q = H.q, before = rankOf(H.players), res = [], st = pid => (H.hideStats[pid] = H.hideStats[pid] || { found: 0, safe: 0, fast: null, miss: 0 });
    H.hideStats = H.hideStats || {};
    if (!q.order.length) q.order = Object.keys(q.figs).filter(findP);
    const seekers = H.players.filter(p => p.online || q.found[p.pid]).map(p => p.pid), seek = q.step === 'seek';
    for (const p of H.players) {
      const T = hideTargets(p.pid), f = q.found[p.pid] || {}, times = T.filter(k => f[k]).map(k => f[k]), has = q.order.includes(p.pid);
      if (!has && !p.online) continue;
      const others = seekers.filter(k => k !== p.pid), by = others.filter(k => q.found[k]?.[p.pid]).length;
      const pf = seek && T.length ? times.reduce((a, ms) => a + 600 / T.length * (0.4 + 0.6 * clamp(1 - ms / q.dur, 0, 1)), 0) : 0;
      const ph = seek && has && others.length ? 500 * (1 - by / others.length) : 0;
      res.push({ pid: p.pid, n: times.length, t: T.length, by: has ? by : null, of: others.length, pts: Math.round(pf + ph) });
      const s = st(p.pid); s.found += times.length; s.miss += q.miss[p.pid] || 0; if (seek && has) s.safe += others.length - by; for (const ms of times) if (s.fast == null || ms < s.fast) s.fast = ms;
    }
    const top = Math.max(0, ...res.map(r => r.pts));
    for (const r of res) { const p = findP(r.pid); if (top > 0 && r.pts === top) { r.crown = true; p.wins++; } p.score += r.pts; }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    res.sort((a, b) => b.pts - a.pts);
    H.reveal = { id: q.id, scene: q.scene, seed: q.seed, size: q.size, who: q.order, res }; q.step = 'seek';
    for (const p of H.players) hideSecrets(p.pid);
    H.phase = 'reveal'; H.ttot = 0; H.deadlineAt = Date.now() + REVEAL_MS; H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }
  const hidePublic = q => ({ type: 'hide', id: q.id, step: q.step, scene: q.scene, seed: q.seed, size: q.size, dur: q.dur, n: q.order.length, got: Object.fromEntries(Object.entries(q.found).map(([p, f]) => [p, Object.keys(f).length])), has: q.order });

  // ---------- Client ----------
  const HD = { id: null, fig: null, figs: [], mine: -1, got: [], tab: 'place', col: '#ffffff', cols: [], br: 1, view: null, bg: null, bgKey: '', dirty: false, ready: false, peek: false, fx: [], lock: 0, zoom: false, raf: 0, sendT: 0, lastSend: 0 };
  function hideReset(id) { if (HD.id === id) return; clearTimeout(HD.sendT); Object.assign(HD, { id, fig: hideFresh(), figs: [], mine: -1, got: [], tab: 'place', col: '#ffffff', cols: [], view: null, dirty: true, ready: false, peek: false, fx: [], lock: 0, zoom: false, sendT: 0, cur: null }); }
  function hideMsgIn(d) {
    if (d.t === 'hideMine') { hideReset(d.id); HD.fig = d.fig; HD.dirty = false; if (S?.q?.id === d.id) hideTools(); return; }
    if (d.t === 'hideFigs') { hideReset(d.id); Object.assign(HD, { figs: d.figs, mine: d.mine, got: d.got }); if (S?.phase === 'reveal') hideRevealPaint(); else if (S?.q?.id === d.id) hideTools(); return; }
    if (HD.id !== d.id) return;
    if (d.t === 'hideHit') { for (const k of d.ks) { if (!HD.got.includes(k)) HD.got.push(k); HD.fx.push({ k, t: Date.now() }); } HD.lock = 0; Sound.beep(660, 0.1, 'triangle', 0.12); Sound.beep(990, 0.16, 'triangle', 0.12, 0.09); hideTools(); }
    if (d.t === 'hideMiss') { HD.fx.push({ x: d.x, y: d.y, t: Date.now() }); HD.lock = Date.now() + HIDE_LOCK; Sound.beep(170, 0.14, 'square', 0.05); hideTools(); }
  }
  function mountHide(q, keep) {
    hideReset(q.id); HD.ready = S.locked.includes(me.pid) && q.step === 'hide'; HD.cur = null;
    app().innerHTML = `
      <section class="screen hideq" id="hideQ">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="pill hidebrand">🙈 HIDE CLASH</div>${timerHtml()}</div>
        <div class="hidegrid">
          <div class="hidestage" id="hideStage"><canvas id="hideCv"></canvas><i class="hidepick" id="hidePick" hidden></i></div>
          <div class="card hidetools" id="hideTools"></div>
        </div>
        <div class="lockstrip" id="lockstrip"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>🙈</b><em>${T('hideIntro')}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    G.hideStep = null; hideBind(); hideRender(); cancelAnimationFrame(HD.raf); hideLoop();
  }
  // Wechsel vom Verstecken zum Suchen ohne neuen Seitenaufbau
  function hideRender() {
    const q = S.q; if (!$('#hideTools')) return;
    if (G.hideStep !== q.step) { const first = G.hideStep == null; G.hideStep = q.step; HD.view = null; HD.zoom = false; HD.peek = false; HD.cur = null; HD.ready = q.step === 'hide' && S.locked.includes(me.pid); if (q.step === 'seek' && !first) { Sound.start(); const st = $('#hideStage'), b = document.createElement('div'); b.className = 'hidego'; b.innerHTML = `🔎 <b>${T('hideGo')}</b>`; st.appendChild(b); setTimeout(() => b.remove(), 1500); st.scrollIntoView({ block: 'nearest' }); } if (q.step === 'seek' && !HD.figs.length && !first) send({ t: 'guess', a: 'sync' }); hideTools(); }
    else if (q.step === 'seek') hideTools();
    $('#hideQ').classList.toggle('st-hide', q.step === 'hide');
    const strip = $('#lockstrip');
    strip.innerHTML = S.players.filter(p => p.online).map(p => { const l = S.locked.includes(p.pid), t = q.n - (q.has.includes(p.pid) ? 1 : 0); return `<div class="lchip ${l ? 'done' : ''}" style="--pc:${p.color}"><span>${p.avatar}</span>${esc(p.name)}<i>${q.step === 'seek' ? `${q.got[p.pid] || 0}/${t}` : l ? '✓' : '…'}</i></div>`; }).join('');
  }
  function hideTools() {
    const el = $('#hideTools'), q = S?.q; if (!el || q?.type !== 'hide') return;
    if (q.step === 'seek') {
      const total = HD.figs.length - (HD.mine >= 0 ? 1 : 0), all = total > 0 && HD.got.length >= total;
      el.innerHTML = `<div class="hideinfo"><b>${all ? T('hideAll') : T('hideFind', { n: total })}</b><div class="hidecnt">${Array.from({ length: total }, (_, i) => `<i class="${i < HD.got.length ? 'on' : ''}">${i < HD.got.length ? '👀' : '?'}</i>`).join('')}</div><small>${T('hideSeekTip')}</small></div>
        <button class="btn ${HD.zoom ? 'primary' : ''}" id="hideZoom">🔍 ${T(HD.zoom ? 'hideZoomOff' : 'hideZoomOn')}</button>`;
      $('#hideZoom').onclick = () => { HD.zoom = !HD.zoom; HD.view = HD.zoom ? { x: 250, y: 300, w: 500 } : null; Sound.pop(); hideTools(); };
      return;
    }
    const f = HD.fig, dis = HD.ready ? 'disabled' : '', paint = HD.tab === 'paint';
    el.classList.toggle('off', HD.ready);
    el.innerHTML = `
      <div class="hidetop"><div class="seg hidetabs"><button class="${paint ? '' : 'on'}" data-ht="place" ${dis}>📍 ${T('hidePlace')}</button><button class="${paint ? 'on' : ''}" data-ht="paint" ${dis}>🎨 ${T('hidePaint')}</button></div><button class="btn ${HD.ready ? '' : 'primary'}" id="hideReady">${HD.ready ? '✏️ ' + T('hideEdit') : '✅ ' + T('hideReady')}</button></div>
      <small class="hidetip">${T(paint ? 'hidePaintTip' : 'hidePlaceTip')}</small>
      ${paint ? `
        <div class="hiderow cols"><i class="hidecur" id="hideCur" style="background:${HD.col}"></i>${HD.cols.slice(0, 4).map(c => `<button class="dcol" style="--c:${c}" data-hc="${c}" aria-label="${c}" ${dis}></button>`).join('')}<span class="hsp"></span><button class="dsz" id="hideUndo" title="${T('drawUndo')}" ${dis}>↶</button><button class="dsz ${HD.peek ? 'on' : ''}" id="hidePeek" title="${T('hidePeek')}" ${dis}>👁️</button></div>
        <div class="hiderow">${HIDE_BR.map((w, i) => `<button class="dsz ${HD.br === i ? 'on' : ''}" data-hb="${i}" ${dis}><i style="--s:${8 + i * 8}px"></i></button>`).join('')}
          <button class="btn hfill" id="hideFill" ${dis}>🪣 ${T('hideFill')}</button></div>`
      : `<div class="hiderow shapes">${HIDE_SHAPES.map((d, i) => `<button class="hshape ${f.s === i ? 'on' : ''}" data-hs="${i}" ${dis}><svg viewBox="0 0 1000 1000"><path d="${d}"/></svg></button>`).join('')}</div>
        <div class="hiderow"><button class="btn" data-hr="-15" ${dis}>↺</button><button class="btn" data-hr="15" ${dis}>↻</button><span class="hint">${T('hideTurn')}</span></div>`}
`;
    $$('[data-ht]', el).forEach(b => b.onclick = () => { HD.tab = b.dataset.ht; HD.view = null; HD.peek = false; Sound.pop(); hideTools(); });
    $$('[data-hs]', el).forEach(b => b.onclick = () => { HD.fig.s = +b.dataset.hs; hideTouch(); hideTools(); });
    $$('[data-hr]', el).forEach(b => b.onclick = () => { HD.fig.r = (HD.fig.r + +b.dataset.hr + 360) % 360; hideTouch(); });
    $$('[data-hc]', el).forEach(b => b.onclick = () => { HD.col = b.dataset.hc; hideTools(); });
    $$('[data-hb]', el).forEach(b => b.onclick = () => { HD.br = +b.dataset.hb; hideTools(); });
    if (paint) {
      $('#hideFill').onclick = () => { HD.undo = { f: HD.fig.f, st: HD.fig.st }; HD.fig.f = HD.col; HD.fig.st = []; hideKeepCol(HD.col); hideTouch(); hideTools(); };
      $('#hideUndo').onclick = () => { if (HD.fig.st.length) HD.fig.st = HD.fig.st.slice(0, -1); else if (HD.undo) { Object.assign(HD.fig, HD.undo); HD.undo = null; } hideTouch(); };
      $('#hidePeek').onclick = () => { HD.peek = !HD.peek; hideTools(); };
    }
    $('#hideReady').onclick = () => { HD.ready = !HD.ready; HD.peek = false; clearTimeout(HD.sendT); HD.sendT = 0; HD.dirty = false; send({ t: 'guess', a: 'ready', on: HD.ready, fig: HD.fig }); if (HD.ready) Sound.lock(); else Sound.pop(); hideTools(); };
  }
  const hideKeepCol = c => { HD.cols = [c, ...HD.cols.filter(x => x !== c)].slice(0, 5); };
  const hideFlush = () => { clearTimeout(HD.sendT); HD.sendT = 0; if (!HD.dirty || HD.ready || S?.q?.id !== HD.id || S.phase !== 'question' || S.q.step !== 'hide') return; HD.dirty = false; HD.lastSend = Date.now(); send({ t: 'guess', a: 'fig', fig: HD.fig }); };
  function hideTouch() { HD.dirty = true; if (!HD.sendT) HD.sendT = setTimeout(hideFlush, 700); }
  // Sichtfenster: beim Malen nah am Klecks, beim Suchen ganz oder 2-fach
  function hideView() {
    const q = S.q; if (HD.view) return HD.view;
    if (q.step === 'hide' && HD.tab === 'paint') { const w = q.size * 2.3; return HD.view = { w, x: clamp(HD.fig.x - w / 2, 0, HW - w), y: clamp(HD.fig.y - w * 0.6, 0, HH - w * 1.2) }; }
    return HD.view = { x: 0, y: 0, w: HW };
  }
  function hideBg(cv, id, seed, v) {
    const key = [id, seed, cv.width, cv.height, v.x.toFixed(1), v.y.toFixed(1), v.w].join('|'); if (HD.bgKey === key && HD.bg) return HD.bg;
    const b = HD.bg = HD.bg || document.createElement('canvas'); b.width = cv.width; b.height = cv.height; const c = b.getContext('2d', { willReadFrequently: true }), k = cv.width / v.w; c.setTransform(k, 0, 0, k, -v.x * k, -v.y * k); hideScene(c, id, seed); HD.bgKey = key; return b;
  }
  function hideFit(cv) { const dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * dpr), h = Math.round(w * HH / HW); if (w && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; } return w; }
  function hideLoop() {
    const cv = $('#hideCv'); if (!cv || S?.q?.type !== 'hide' || S.phase !== 'question') return;
    HD.raf = requestAnimationFrame(hideLoop); if (!hideFit(cv)) return;
    const q = S.q, v = hideView(), c = cv.getContext('2d'), k = cv.width / v.w, now = Date.now(), left = deadline - now;
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(hideBg(cv, q.scene, q.seed, v), 0, 0); c.setTransform(k, 0, 0, k, -v.x * k, -v.y * k);
    if (q.step === 'hide') {
      if (left < 400) hideFlush();
      if (!HD.peek) hideFig(c, HD.fig, q.size, HD.tab === 'place' && now % 3000 < 1800);
      const lw = v.w / 260; hideRing(c, HD.fig, q.size, 'rgba(0,0,0,.55)', lw * 2); hideRing(c, HD.fig, q.size, '#fff', lw, true); return;
    }
    // Suchen: Blinzeln am Anfang selten, am Ende öfter
    const el = q.dur - left, P = el > q.dur * 0.5 ? 2600 : 5600;
    HD.figs.forEach((f, i) => { const got = HD.got.includes(i), own = i === HD.mine; hideFig(c, f, q.size, got || (el + i * 1370) % P < 480); if (got || own) hideRing(c, f, q.size, got ? '#5ef0a0' : 'rgba(255,255,255,.8)', v.w / 190, own); });
    HD.fx = HD.fx.filter(x => now - x.t < 700);
    for (const x of HD.fx) { const a = (now - x.t) / 700, f = x.k != null ? HD.figs[x.k] : x; if (!f) continue; c.globalAlpha = 1 - a; c.lineWidth = v.w / 110; c.strokeStyle = x.k != null ? '#5ef0a0' : '#ff4b4b'; c.beginPath(); if (x.k != null) c.arc(f.x, f.y, q.size * (0.5 + a * 0.7), 0, 6.2832); else { const s = v.w / 32; c.moveTo(f.x - s, f.y - s); c.lineTo(f.x + s, f.y + s); c.moveTo(f.x + s, f.y - s); c.lineTo(f.x - s, f.y + s); } c.stroke(); c.globalAlpha = 1; }
    $('#hideStage').classList.toggle('locked', now < HD.lock);
  }
  function hideBind() {
    const cv = $('#hideCv'), pick = $('#hidePick'); let mode = null, start = null;
    const at = e => { const r = cv.getBoundingClientRect(), v = hideView(); return { x: v.x + (e.clientX - r.left) / r.width * v.w, y: v.y + (e.clientY - r.top) / r.width * v.w, sx: e.clientX - r.left, sy: e.clientY - r.top }; };
    const local = p => { const f = HD.fig, a = -f.r * Math.PI / 180, dx = p.x - f.x, dy = p.y - f.y, k = 1000 / S.q.size; return [Math.round((dx * Math.cos(a) - dy * Math.sin(a)) * k + 500), Math.round((dx * Math.sin(a) + dy * Math.cos(a)) * k + 500)]; };
    const take = p => { const v = hideView(), k = cv.width / v.w, x = clamp(Math.round((p.x - v.x) * k), 0, cv.width - 1), y = clamp(Math.round((p.y - v.y) * k), 0, cv.height - 1), d = hideBg(cv, S.q.scene, S.q.seed, v).getContext('2d').getImageData(x, y, 1, 1).data; HD.col = '#' + [d[0], d[1], d[2]].map(n => n.toString(16).padStart(2, '0')).join(''); pick.hidden = false; pick.style.cssText = `left:${p.sx}px;top:${p.sy}px;background:${HD.col}`; const cur = $('#hideCur'); if (cur) cur.style.background = HD.col; };
    const place = p => { HD.fig.x = Math.round(clamp(p.x, 40, HW - 40)); HD.fig.y = Math.round(clamp(p.y, 40, HH - 40)); hideTouch(); };
    cv.addEventListener('pointerdown', e => {
      const q = S?.q; if (q?.type !== 'hide' || S.phase !== 'question' || mode) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      const p = at(e); start = { ...p, cx: e.clientX, cy: e.clientY, v: { ...hideView() }, moved: false, id: e.pointerId };
      if (q.step === 'seek') { mode = 'seek'; return; }
      if (HD.ready) { mode = null; return; }
      if (HD.tab === 'place') { mode = 'place'; return place(p); }
      const l = local(p); HD.peek = false;
      if (hideInside(HD.fig.s, l[0], l[1])) { if (HD.fig.st.length >= 260) { mode = null; return; } mode = 'paint'; HD.fig.st = [...HD.fig.st, { c: HD.col, w: HIDE_BR[HD.br], p: l }]; hideKeepCol(HD.col); hideTouch(); } else { mode = 'pick'; take(p); }
    });
    cv.addEventListener('pointermove', e => {
      if (!mode || e.pointerId !== start.id) return; e.preventDefault(); const p = at(e);
      if (S?.q?.step !== 'hide' && mode !== 'seek') { mode = null; pick.hidden = true; return; }
      if (mode === 'place') return place(p); if (mode === 'pick') return take(p);
      if (mode === 'paint') { const s = HD.fig.st[HD.fig.st.length - 1], l = local(p), n = s.p.length; if (Math.abs(s.p[n - 2] - l[0]) + Math.abs(s.p[n - 1] - l[1]) < 14 || n > 1500) return; s.p.push(...l); return hideTouch(); }
      const dx = e.clientX - start.cx, dy = e.clientY - start.cy; if (Math.hypot(dx, dy) > 9) start.moved = true;
      if (start.moved && HD.zoom) { const k = start.v.w / cv.getBoundingClientRect().width; HD.view = { w: start.v.w, x: clamp(start.v.x - dx * k, 0, HW - start.v.w), y: clamp(start.v.y - dy * k, 0, HH - start.v.w * 1.2) }; }
    });
    const end = e => {
      if (!mode || e.pointerId !== start.id) return; const m = mode; mode = null; pick.hidden = true;
      if (m === 'pick') { hideKeepCol(HD.col); return hideTools(); }
      if (m === 'paint' || m === 'place') { if (m === 'paint') hideTools(); return hideTouch(); }
      if (m === 'seek' && e.type === 'pointerup' && !start.moved && S?.q?.step === 'seek' && Date.now() >= HD.lock && !S.locked.includes(me.pid)) send({ t: 'guess', a: 'tap', x: Math.round(start.x), y: Math.round(start.y) });
    };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  }
  function hideRevealPaint() {
    const cv = $('#hideRev'), R = S?.reveal; if (!cv || !R || !hideFit(cv)) return; const c = cv.getContext('2d'), v = { x: 0, y: 0, w: HW }, k = cv.width / HW;
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(hideBg(cv, R.scene, R.seed, v), 0, 0); c.setTransform(k, 0, 0, k, 0, 0); if (HD.id !== R.id) return;
    HD.figs.forEach((f, i) => { hideFig(c, f, R.size, true); hideRing(c, f, R.size, pById(R.who[i])?.color || '#fff', 7); });
    $('#hideTags').innerHTML = HD.figs.map((f, i) => { const p = pById(R.who[i]); return p ? `<span class="hidetag" style="--pc:${p.color};left:${clamp(f.x / 10, 12, 88)}%;top:${clamp((f.y + R.size * 0.62) / 12, 3, 96)}%">${p.avatar} ${esc(p.name)}</span>` : ''; }).join('');
  }
  addEventListener('resize', () => { if ($('#hideRev')) hideRevealPaint(); });
  function renderHideReveal() {
    const R = S.reveal;
    const rows = R.res.map((r, i) => { const p = pById(r.pid); if (!p) return ''; const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.5 + i * 0.08}s"><div class="rk">${i + 1}</div><div class="ra">${p.avatar}</div><div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.crown ? `<span class="tag crown">${T('tagCrown')}</span>` : ''}</div></div>
        <div class="rg hidersl"><span>🔎 ${r.n}/${r.t}</span><small>${r.by == null ? '–' : r.by ? T('hideBy', { n: r.by, t: r.of }) : T('hideNobody')}</small></div><div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`; }).join('');
    app().innerHTML = `
      <section class="screen reveal hiderev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="pill hidebrand">🙈 HIDE CLASH</div>${timerHtml()}</div>
        <div class="hiderevgrid"><div class="hidestage"><canvas id="hideRev"></canvas><div id="hideTags"></div></div>
        <div class="hiderevside">${teamStrip()}<div class="card results"><div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('hideFound')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>${rows || `<p class="hint">${T('nobody')}</p>`}</div></div></div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    requestAnimationFrame(hideRevealPaint); const mine = R.res.find(r => r.pid === me.pid); if (mine?.crown) { confetti(); Sound.win(); }
    renderRevealFooter();
  }
  function hideAwards(F, award, mostWins) {
    const st = Object.entries(F.hide || {}), top = f => { const e = st.filter(([, s]) => f(s) > 0).sort((a, b) => f(b[1]) - f(a[1]))[0]; return e ? { pid: e[0], n: f(e[1]) } : null; };
    const safe = top(s => s.safe), eye = top(s => s.found), miss = top(s => s.miss), fast = st.filter(([, s]) => s.fast != null).sort((a, b) => a[1].fast - b[1].fast)[0];
    return [safe ? award('🙈', T('hideSafeA'), safe, T('hideSafeX', { n: safe.n })) : '', eye ? award('🦅', T('hideEyeA'), eye, T('hideEyeX', { n: eye.n })) : '', fast ? award('⚡', T('hideFastA'), { pid: fast[0] }, T('hideFastX', { s: num(fast[1].fast / 1000, 1) })) : '', miss ? award('🥴', T('hideMissA'), miss, T('hideMissX', { n: miss.n })) : '',
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : ''].join('');
  }
