'use strict';
(() => {
  // ---------- Helfer ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = (n, alpha) => { let s = ''; for (const x of crypto.getRandomValues(new Uint8Array(n))) s += alpha[x % alpha.length]; return s; };
  const rid = n => rnd(n, 'abcdefghijklmnopqrstuvwxyz0123456789');
  const genCode = () => rnd(5, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789');
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const store = {
    get(k, d) { try { const v = localStorage.getItem('sc_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('sc_' + k, JSON.stringify(v)); } catch { /* ignore */ } },
  };

  // ---------- Konstanten ----------
  const PREFIX = 'sizeclash-v1-';
  const sess = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k) || ''; sessionStorage.setItem(k, v); } catch { /* privater Modus */ } return ''; };
  const MAX_PLAYERS = 10;
  const INTRO_MS = 1800;
  const BUILD = '@BUILD@';   // von build.js gesetzt; Host und Gäste müssen dieselbe Version haben
  const REVEAL_MS = 22000;
  const HIT = Math.log10(1.05);       // Volltreffer: max. 5 % daneben
  const JOKER_MIN = 700;              // Joker gewinnt ab 700 Grundpunkten (≈ Faktor 2)
  const AVATARS = ['🧿', '🥙', '🍵', '⚽', '🦅', '🐺', '🦁', '🐯', '🦊', '🐼', '😎', '🔥', '🤖', '🦄', '🐲', '🦉'];
  const COLORS = ['#ff5d8f', '#ffb23f', '#3fd6ff', '#7cf29c', '#b18cff', '#ff7a45', '#f5e663', '#4f8bff', '#2ee6c5', '#ff9ed2'];
  const REACTIONS = ['😂', '🔥', '😱', '👏', '🤡', '🧿', '🤯', '🎉'];
  const SPAM_N = 10, SPAM_WIN = 8000, SPAM_BLOCK = 10000; // 10 Emojis in 8 s, danach 10 s Pause
  // Zählt Aktionen in einem Zeitfenster; liefert die Sperrzeit, falls das Limit erreicht ist
  function spamGuard(o, n = SPAM_N, win = SPAM_WIN, block = SPAM_BLOCK) {
    const now = Date.now();
    if (o.until > now) return { ok: false, until: o.until };
    o.ts = (o.ts || []).filter(t => now - t < win);
    o.ts.push(now);
    if (o.ts.length >= n) { o.until = now + block; o.ts = []; }
    return { ok: true, until: o.until || 0 };
  }
  const T = window.I18N.t;
  const MODES = { mix: { e: '🎲' }, guess: { e: '📏' }, cmp: { e: '⚖️' }, num: { e: '🔢' }, quiz: { e: '🧩' } };
  const NCATS = { all: { e: '🎲' }, auge: { e: '👀' }, detr: { e: '🤝' }, diziler: { e: '📺' }, essen: { e: '🥙' }, welt: { e: '🌍' }, geld: { e: '💶' }, sport: { e: '⚽' }, internet: { e: '📱' }, wissen: { e: '🧠' } };
  const NUMQ = window.NUMQ || [];
  // Price Clash: eigene Kategorien (Fragen liegen ebenfalls in NUMQ, Kategorie mit „p_“)
  const PCATS = { all: { e: '🎲' }, p_alltag: { e: '🛒' }, p_haushalt: { e: '🛋️' }, p_technik: { e: '📱' }, p_werkzeug: { e: '🔧' }, p_fahrzeug: { e: '🚗' }, p_wohnen: { e: '🏠' }, p_luxus: { e: '💎' } };
  const ncatName = k => T('ncats')[k] || (T('pcats') || {})[k] || k;
  const CATS = {
    all: { e: '🎲' }, bau: { e: '🏛️' }, technik: { e: '🚀' }, natur: { e: '🏔️' }, mensch: { e: '🧍' },
    sport: { e: '⚽' }, essen: { e: '🥙' }, alltag: { e: '🏠' }, space: { e: '🪐' }, geo: { e: '🗺️' }, pop: { e: '🎮' },
  };
  const catName = k => T('cats')[k] || k;
  const QBYID = Object.fromEntries([...window.QUESTIONS, ...NUMQ].map(q => [q.id, q]));
  // Fragetexte in der Sprache des jeweiligen Spielers (lokal nachgeschlagen)
  function qtext(id) {
    const q = QBYID[id];
    if (!q) return { n: '', p: '', f: '', c: '' };
    if (window.I18N.lang === 'tr' && q.tr) return { n: q.tr.n || q.n, p: q.tr.p || q.p, f: q.tr.f || '', c: q.tr.c || '' };
    return { n: q.n, p: q.p, f: q.f || '', c: q.c || '' };
  }
  const REFS = window.REFERENCES.slice().sort((a, b) => a.v - b.v);

  // Silhouetten-Vergleich nur mit Emojis, die die Form des Objekts wirklich zeigen, und nur zwischen passenden Klassen
  const SIL_CLASS = {};
  for (const [cls, list] of Object.entries({
    person: '🧍 🧍‍♂️ 🧍‍♀️ 👨‍🚀',
    bau: '🗼 🏢 🏙️ ⛪ 🕌 🏰 🏯 🗽 🕰️ 🔺 🏛️ 🗿 🎡 🏟️ 🌉 🎢 ⛲',
    natur: '⛰️ 🏔️ 🌋 🗻 🌲 🌳 💦',
    fahrzeug: '✈️ 🚗 🚙 🏎️ 🚐 🚌 🚛 🚄 🚂 🚆 🚢 🛳️ ⛵ 🚀 🎈 🚁 🏍️ 🛵',
    essen: '🥙 🌯 🍕 🥯 🥖 🍞 🥐 🧆 🍢 🥟 🍡 🥧 ☕ 🍵 🥛 🍺 🍷 🫖',
    rund: '⚪ 🟡 🟤 🟠 🪐 🌑 🔴 🔵 🌕 🌍 ⚽ 🏀 🎾 🎱 🎳 💿 📀 🥏 🎯',
    flach: '💵 💶 📄 📱 🔋 🥫 🎮 📦 ✉️ 🖼️',
  })) for (const e of list.split(' ')) SIL_CLASS[e] = cls;
  const silClass = q => (q.d !== 'x' && q.cat !== 'pop' ? SIL_CLASS[q.e] : undefined);
  // Gleiche Klasse; dazu sinnvolle Mischungen (Person neben Fahrzeug oder Bauwerk, Turm neben Berg)
  const SIL_MIX = new Set(['person|fahrzeug', 'person|bau', 'bau|natur']);
  const silMatch = (a, b) => {
    const x = silClass(a), y = silClass(b);
    if (!x || !y) return false;
    return x === y || SIL_MIX.has(x + '|' + y) || SIL_MIX.has(y + '|' + x);
  };

  // ---------- Modus „Erraten“ ----------
  const QCATS = { all: { e: '🎲' }, logos: { e: '🏷️' }, autos: { e: '🚗' }, fussball: { e: '⚽' }, diziler: { e: '📺', mc: true }, yabanci: { e: '🎬', mc: true }, orte: { e: '🌍' }, tuerkei: { e: '🇹🇷' }, muzik_int: { e: '🎧' }, muzik_tr: { e: '🎵' }, muzik_halk: { e: '🪕' }, flaggen: { e: '🏳️' } };
  const QUIZ = window.QUIZ || [];
  const QZBYID = Object.fromEntries(QUIZ.map(q => [q.id, q]));
  const qcatName = k => T('qcats')[k] || k;
  const LI = () => (window.I18N.lang === 'tr' ? 1 : 0);
  // Freitext-Antworten (wie bei JKLM PopSauce): Deutsch, Türkisch und Alias-Schreibweisen werden akzeptiert
  const qnorm = s => String(s || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss').replace(/&/g, ' und ').replace(/['’`´.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
    .replace(/^(der|die|das|the|ein|eine|el|la|le) /, '').replace(/ /g, '');
  function quizAccepted(it) {
    const raw = it.kind === 'text' ? it.opts[0].slice() : it.a.slice();
    const al = (window.QUIZ_ALIAS || {})[it.cat] || {};
    const key = it.kind === 'flag' ? it.id.slice(5) : it.kind === 'logo' ? it.id.slice(5) : raw[0];
    raw.push(...(al[key] || []), ...(it.al || []));
    if (it.kind === 'flag') { try { raw.push(new Intl.DisplayNames(['en'], { type: 'region' }).of(it.id.slice(5).toUpperCase())); } catch { /* alter Browser */ } }
    // Teile vor Klammern, Kommas oder Doppelpunkten zählen auch („X (Twitter)“ → „X“, „Arielle, die Meerjungfrau“ → „Arielle“)
    for (const r of raw.slice()) for (const part of String(r).split(/[(),:/]/)) if (part.trim().length >= 3) raw.push(part);
    return [...new Set(raw.map(qnorm).filter(Boolean))];
  }
  // Verwechslungsschutz: Antworten, die (fast) genau eine andere Lösung derselben Kategorie treffen, zählen nicht
  const catAcc = {};
  function rivals(cat, selfId) {
    if (!catAcc[cat]) catAcc[cat] = QUIZ.filter(x => x.cat === cat).map(x => ({ id: x.id, main: (x.a || []).map(qnorm), acc: quizAccepted(x) }));
    return catAcc[cat].filter(x => x.id !== selfId);
  }
  function quizRight(txt, q) {
    const g = qnorm(txt); if (!g) return false;
    const others = rivals(q.cat, q.id);
    if (q.acc.includes(g)) return !others.some(o => o.main.includes(g));
    if (!quizMatch(txt, q.acc) || others.some(o => o.acc.includes(g))) return false;
    const dist = list => Math.min(99, ...list.filter(a => !/^\d+$/.test(a)).map(a => lev(g, a)));
    const mine = dist(q.acc);
    return !others.some(o => dist(o.acc) <= mine);
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 3) return 9;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  const tol = n => (n <= 3 ? 0 : n <= 6 ? 1 : n <= 11 ? 2 : 3);
  // „Fast richtig“: wenige Tippfehler mehr als erlaubt oder ein Teil der Antwort (z. B. „galata“ für „Galatasaray“)
  function quizClose(guess, acc) {
    const g = qnorm(guess);
    if (g.length < 3) return false;
    return acc.some(a => !/^\d+$/.test(a) && a.length >= 4 &&
      (lev(g, a) <= tol(a.length) + 2 || (g.length >= 4 && (a.startsWith(g) || a.includes(g))) || (a.length >= 5 && g.includes(a))));
  }
  function quizMatch(guess, acc) {
    const g = qnorm(guess);
    if (!g) return false;
    return acc.some(a => a === g || (/^\d+$/.test(a) ? false : lev(g, a) <= tol(a.length)));
  }
  function quizPrompt(it) {
    if (it.p) return it.p[LI()];
    return (T('qprompt') || {})[it.cat] || '';
  }
  function quizMedia(it, cls = '') {
    if (it.kind === 'flag') return `<div class="qimg qflag ${cls}"><img src="${it.img}" alt="" draggable="false"></div>`;
    if (it.kind === 'img') return `<div class="qimg qcrest ${cls}"><img src="${it.img}" alt="" draggable="false"></div>`;
    if (it.kind === 'clue') {
      const clues = `<div class="qclues ${cls}" ${cls ? '' : 'id="qClues"'}>${clueList(it, cls ? 99 : clueShown(it))}</div>`;
      return it.photo ? `<div class="qphoto"><img src="${photoUrl(it)}" alt="" draggable="false" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></div>${clues}` : clues;
    }
    if (it.kind === 'logo') {
      const n = parseInt(it.hex, 16), lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
      return `<div class="qimg logo ${lum > 0.72 ? 'dark' : ''} ${cls}"><svg viewBox="0 0 24 24"><path fill="#${it.hex}" d="${it.d}"/></svg></div>`;
    }
    return `<div class="qimg emo ${it.kind === 'text' ? 'small' : ''} ${it.cat === 'emoji' ? 'riddle' : ''} ${cls}">${it.e}</div>`;
  }
  // Fotos von Wikimedia Commons, erst im Browser der Spieler geladen
  const photoUrl = (it, w = 960) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(it.photo)}?width=${w}`;
  const photoPage = it => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(it.photo)}`;
  // Schätzen mit echten Fotos: Bild aus Wikimedia Commons, in der Auflösung mit Link zur Quelle (Lizenz, Urheber)
  function numPhoto(id, rev) {
    const it = { photo: QBYID[id]?.img };
    if (!it.photo) return '';
    const img = `<img src="${photoUrl(it, rev ? 800 : 1280)}" alt="" draggable="false" referrerpolicy="no-referrer" onerror="this.closest('.nphoto').remove()">`;
    return rev
      ? `<a class="nphoto rev" href="${photoPage(it)}" target="_blank" rel="noopener">${img}<small>📷 Wikimedia Commons</small></a>`
      : `<div class="nphoto">${img}</div>`;
  }
  // Zusatzinfo bei der Auflösung: Serien zeigen Jahre und Sender, Orte den Ort in der eigenen Sprache
  const clueInfo = it => (it.cat === 'diziler' || it.cat === 'yabanci' ? it.y : (it.y.split(' · ')[LI()] || it.y));
  // Hinweis-Quiz: erster Hinweis sofort, dann alle 5 Sekunden der nächste (schwer → leicht)
  const CLUE_STEP = 5000;
  function clueShown(it) {
    const n = it.cl[0].length;
    if (!S || S.phase !== 'question' || G.locked) return n;
    // gezählt ab dem Erscheinen der Frage (die Uhr hat vorher einen kurzen Vorlauf); wer später dazukommt, übernimmt die vergangene Zeit
    const key = S.round + ':' + S.q?.id;
    if (G.clueKey !== key) { G.clueKey = key; G.clueT0 = Date.now() - Math.max(0, S.settings.time * 1000 - Math.max(0, deadline - Date.now())); }
    return Math.max(1, Math.min(n, 1 + Math.floor((Date.now() - G.clueT0) / CLUE_STEP)));
  }
  const clueItem = (it, i, open) => (open
    ? `<div class="clue"><span>${i + 1}</span>${esc(it.cl[LI()][i])}</div>`
    : `<div class="clue locked"><span>${i + 1}</span>🔒</div>`);
  const clueList = (it, shown) => it.cl[LI()].map((c, i) => clueItem(it, i, i < shown)).join('');
  // Antwort-Text eines Quiz-Items (für Auszeichnungen und Auflösung)
  function quizAnswer(it) { return it.kind === 'text' ? it.opts[0][LI()] : it.a[LI()]; }

  // ---------- Einheiten & Formatierung ----------
  const UNITS = [{ k: 'nm', f: 1e-9 }, { k: 'µm', f: 1e-6 }, { k: 'mm', f: 1e-3 }, { k: 'cm', f: 1e-2 }, { k: 'm', f: 1 }, { k: 'km', f: 1e3 }];
  const bestUnit = v => v < 1e-6 ? UNITS[0] : v < 1e-3 ? UNITS[1] : v < 1e-2 ? UNITS[2] : v < 1 ? UNITS[3] : v < 1000 ? UNITS[4] : UNITS[5];
  const num = (x, sig = 3) => x.toLocaleString(T('locale'), { maximumSignificantDigits: sig });
  function fmtParts(v, sig = 3) {
    const u = bestUnit(v); const n = v / u.f;
    if (u.k === 'km' && n >= 1e12) return [num(n / 1e12, sig), T('bio')];
    if (u.k === 'km' && n >= 1e9) return [num(n / 1e9, sig), T('mrd')];
    if (u.k === 'km' && n >= 1e6) return [num(n / 1e6, sig), T('mio')];
    return [num(n, sig), u.k];
  }
  const fmt = (v, sig) => fmtParts(v, sig).join(' ');
  // Modus „Zahlen“: Mengen ohne Längeneinheit, große Zahlen mit Mio./Mrd./Bio.
  const MULTS = [{ k: '', f: 1 }, { k: 'tsd', f: 1e3 }, { k: 'mio', f: 1e6 }, { k: 'mrd', f: 1e9 }, { k: 'bio', f: 1e12 }];
  const multLabel = k => (k ? T('n_' + k) : '–');
  const bestMult = v => (v >= 1e12 ? MULTS[4] : v >= 1e9 ? MULTS[3] : v >= 1e6 ? MULTS[2] : MULTS[0]);
  const unitLabel = u => (u ? ((T('nunits') || {})[u] || u) : '');
  const isNum = q => !!q && q.type === 'num';
  function partsQ(q, v, sig = 3, noUnit = false) {
    if (!isNum(q)) return fmtParts(v, sig);
    const m = bestMult(v);
    return [num(v / m.f, sig), [m.k ? T('n_' + m.k) : '', noUnit ? '' : unitLabel(q.u)].filter(Boolean).join(' ')];
  }
  const fmtQ = (q, v, sig, noUnit) => partsQ(q, v, sig, noUnit).join(' ').trim();
  // Vergleichsmodus
  const dimw = d => T('dims')[d];
  const fmtRatio = (r, sig = 3) => `${num(r, r < 1 ? 2 : sig)}×`;
  const fmtVal = (q, v, sig) => q.type === 'cmp' ? fmtRatio(v, sig) : fmtQ(q, v, sig);
  function ratioSentence(q, r) {
    const w = dimw(q.d);
    const tn = qtext(q.tgt.id).n, rn = qtext(q.ref.id).n;
    if (r >= 1.02) return T('ratioMore', { a: tn, b: rn, k: num(r, 3), adj: w.adj });
    if (r <= 0.98) return T('ratioMore', { a: rn, b: tn, k: num(1 / r, 3), adj: w.adj });
    return w.eq;
  }
  // Anzeige-Label einer Frage (für Auszeichnungen)
  function qLabel(info) {
    if (info.type === 'quiz') { const it = QZBYID[info.qid]; return it ? `${it.kind === 'text' ? it.e + ' ' + it.p[LI()] : quizAnswer(it)}` : ''; }
    if (info.type === 'cmp') { const [a, b] = info.qid.split('~'); return `${qtext(b).n} vs. ${qtext(a).n}`; }
    return `${info.e} ${qtext(info.qid).n}`;
  }
  const plain = x => String(Number(x.toPrecision(3))).replace('.', ',');

  function compare(v, excludeId) {
    const refs = REFS.filter(r => r.id !== excludeId);
    let best = null;
    for (const r of refs) if (r.v <= v * 1.0001) best = r;
    const rn = r => T('refs')[r.id] || r.one;
    if (!best) return `≈ 1/${num(refs[0].v / v, 2)} ${rn(refs[0])}`;
    const k = v / best.v;
    if (k < 1.15) return `≈ 1× ${rn(best)}`;
    return `≈ ${num(k, k < 10 ? 2 : 3)}× ${rn(best)}`;
  }

  function deviation(g, a) {
    const r = g / a;
    if (Math.abs(r - 1) < 0.005) return T('exact');
    if (r >= 1) return r < 2 ? `+${num((r - 1) * 100, 2)} %` : T('tooBig', { k: num(r, 2) });
    return r > 0.5 ? `−${num((1 - r) * 100, 2)} %` : T('tooSmall', { k: num(1 / r, 2) });
  }

  function offText(g, a) {
    const r = g / a;
    if (r > 0.5 && r < 2) return `${num(Math.abs(r - 1) * 100, 2)} %`;
    return T('factor', { k: num(r >= 1 ? r : 1 / r, 2) });
  }

  // ---------- Sound ----------
  const Sound = {
    ctx: null, muted: store.get('muted', false), vol: clamp(+store.get('volume', 0.8) || 0, 0, 1),
    beep(f = 440, d = 0.08, type = 'sine', vol = 0.12, when = 0) {
      if (this.muted || !this.vol) return;
      vol *= this.vol;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const t = this.ctx.currentTime + when;
        const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
        o.type = type; o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + d + 0.03);
      } catch { /* kein Audio */ }
    },
    // Tonhöhen-Rutsche (für Hupe, Schrei, Tröte)
    sweep(f1, f2, d, type = 'sawtooth', vol = 0.08, when = 0, vib = 0) {
      if (this.muted || !this.vol) return;
      vol *= this.vol;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const t = this.ctx.currentTime + when;
        const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
        o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d);
        if (vib) {
          const l = this.ctx.createOscillator(); const lg = this.ctx.createGain();
          l.frequency.value = vib; lg.gain.value = f1 * 0.06; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d + 0.05);
        }
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + d + 0.05);
      } catch { /* kein Audio */ }
    },
    // Rauschen mit Filter (für Klatschen, Feuer, Explosion)
    noise(d, vol = 0.1, when = 0, type = 'bandpass', f1 = 1000, f2 = f1) {
      if (this.muted || !this.vol) return;
      vol *= this.vol;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const t = this.ctx.currentTime + when, n = Math.ceil(this.ctx.sampleRate * d);
        const buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate), ch = buf.getChannelData(0);
        for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
        const src = this.ctx.createBufferSource(); src.buffer = buf;
        const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + d);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(f).connect(g).connect(this.ctx.destination); src.start(t); src.stop(t + d + 0.02);
      } catch { /* kein Audio */ }
    },
    // Ein Ton pro Reaktions-Emoji
    react(e) {
      const now = Date.now();
      this._rq = (this._rq || []).filter(x => now - x < 1000);
      if (this._rq.length >= 4) return; // bei vielen gleichzeitigen Reaktionen nicht alles abspielen
      this._rq.push(now);
      const fx = {
        '😂': () => [0, 1, 2, 3, 4].forEach(i => this.sweep(560 - i * 30, 430 - i * 30, 0.08, 'sawtooth', 0.06, i * 0.11)),
        '🔥': () => { this.noise(0.7, 0.16, 0, 'bandpass', 300, 2400); this.noise(0.5, 0.06, 0.1, 'highpass', 3000, 6000); },
        '😱': () => this.sweep(420, 1300, 0.7, 'sawtooth', 0.05, 0, 9),
        '👏': () => [0, 0.09, 0.2, 0.27, 0.38, 0.47, 0.56].forEach(w => this.noise(0.05, 0.22, w, 'highpass', 1400)),
        '🤡': () => { this.sweep(320, 240, 0.18, 'square', 0.07, 0); this.sweep(320, 240, 0.22, 'square', 0.07, 0.24); },
        '🧿': () => [1319, 1568, 1976, 2637].forEach((f, i) => this.beep(f, 0.6, 'sine', 0.06, i * 0.07)),
        '🤯': () => { this.noise(1.0, 0.3, 0, 'lowpass', 1800, 80); this.sweep(160, 35, 0.9, 'sine', 0.2, 0); },
        '🎉': () => { this.sweep(500, 900, 0.35, 'sawtooth', 0.05, 0, 14); this.noise(0.06, 0.25, 0.38, 'highpass', 2000); [1047, 1319, 1568].forEach((f, i) => this.beep(f, 0.12, 'triangle', 0.06, 0.45 + i * 0.07)); },
      }[e];
      if (fx) fx();
    },
    tick() { this.beep(900, 0.05, 'square', 0.04); },
    pop() { this.beep(1100, 0.06, 'sine', 0.08); },
    lock() { this.beep(520, 0.09, 'triangle'); this.beep(780, 0.12, 'triangle', 0.12, 0.07); },
    start() { [392, 523].forEach((f, i) => this.beep(f, 0.14, 'triangle', 0.1, i * 0.1)); },
    reveal() { [523, 659, 784, 1047].forEach((f, i) => this.beep(f, 0.2, 'triangle', 0.1, i * 0.09)); },
    win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.beep(f, 0.22, 'triangle', 0.1, i * 0.13)); },
  };

  // ---------- Zustand ----------
  // Spieler-ID pro Tab (sessionStorage): zwei Tabs im selben Browser sind zwei Spieler, ein Neuladen behält die ID
  const sessPid = (() => { try { return sessionStorage.getItem('sc_pid'); } catch { return null; } })();
  const me = { pid: /^[a-z0-9]{6,24}$/.test(sessPid || '') ? sessPid : rid(10), name: store.get('name', ''), avatar: store.get('avatar', AVATARS[Math.floor(Math.random() * AVATARS.length)]) };
  try { sessionStorage.setItem('sc_pid', me.pid); } catch { /* privater Modus */ }

  let role = null;          // 'host' | 'client'
  let peer = null;
  let hostConn = null;      // Client: Verbindung zum Host
  let roomCode = '';
  let S = null;             // öffentlicher Zustand (vom Host)
  let H = null;             // Host: vollständiger Zustand inkl. Geheimnisse
  let deadline = 0;
  let mounted = '';
  let leaving = false;
  let joinTimer = null;
  let joined = false;         // hat der Host uns (wieder) begrüßt?
  const conns = new Map();  // Host: pid -> DataConnection
  let G = {};               // lokale Eingabe der aktuellen Runde

  function peerOpts() {
    const o = {
      debug: 0,
      config: { iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' },
      ] },
    };
    // Optional eigener PeerServer: ?ps=host:port (z. B. für LAN oder Tests)
    const ps = new URLSearchParams(location.search).get('ps');
    if (ps) {
      const [h, p] = ps.split(':');
      Object.assign(o, { host: h, port: +p || 9000, path: '/', secure: location.protocol === 'https:' });
      o.config = { iceServers: [] };
    }
    return o;
  }

  // Verbindung zum Vermittlungsserver halten: Ohne sie findet niemand den Raum mehr. Auf dem Handy reißt sie ab,
  // sobald der Browser im Hintergrund ist (z. B. beim Teilen des Codes über WhatsApp); ein einzelner Versuch reicht dann nicht.
  function keepSignal() {
    if (!peer || leaving || peer.destroyed || !peer.disconnected) return;
    try { peer.reconnect(); } catch { /* nächster Versuch folgt */ }
  }
  setInterval(keepSignal, 4000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) keepSignal(); });
  window.addEventListener('online', keepSignal);
  window.addEventListener('pageshow', keepSignal);

  // =====================================================================
  //  HOST
  // =====================================================================
  // Zwei Spiele auf einer Seite: Size Clash (Quiz) und Geo Clash (Street View)
  const APP_DEF = { size: { app: 'size', rounds: 10, time: 25 }, geo: { app: 'geo', rounds: 5, time: 120 }, reflex: { app: 'reflex', rounds: 7, time: 30 }, spy: { app: 'spy', rounds: 5, time: 30, teams: 0 },
    hit: { app: 'hit', rounds: 10, time: 25 }, price: { app: 'price', rounds: 10, time: 25 }, mimic: { app: 'mimic', time: 60, teams: 0, mimicpass: 1 }, deep: { app: 'deep', rounds: 7, time: 25 }, draw: { app: 'draw', time: 80, teams: 0, drawpass: 1 }, word: { app: 'word', rounds: 14, time: 45 }, sense: { app: 'sense', rounds: 10, time: 25 },
    hide: { app: 'hide', rounds: 4, time: 75 }, bomb: { app: 'bomb', rounds: 4, time: 240, teams: 0 }, wolf: { app: 'wolf', rounds: 2, time: 120, teams: 0 }, bluff: { app: 'bluff', rounds: 1, time: 90 } };
  const APPS = ['bluff', 'wolf', 'bomb', 'hide', 'sense', 'deep', 'mimic', 'size', 'geo', 'reflex', 'spy', 'hit', 'draw', 'word', 'price'];   // Reihenfolge auf Startseite und in der Lobby: neue Spiele zuerst
  const APP_UI = { size: ['📏', 'SIZE'], geo: ['🌍', 'GEO'], reflex: ['⚡', 'REFLEX'], spy: ['🕵️', 'SPY'], hit: ['🎵', 'HIT'], draw: ['🎨', 'DRAW'], word: ['🔤', 'WORD'], price: ['🏷️', 'PRICE'], mimic: ['🎤', 'MIMIC'], deep: ['🦐', 'TIEFGANG', 'TIEFGANG'], sense: ['👁️', 'SENSE'], hide: ['🙈', 'HIDE'], bomb: ['💣', 'BOMB'], wolf: ['🐺', 'WERWOLF', 'WERWOLF'], bluff: ['🖼️', 'BLUFF'] };
  // Anzeigename: meist „X CLASH“, eigene Spiele behalten ihren Namen
  const appName = a => APP_UI[a][2] || `${APP_UI[a][1]} CLASH`;
  const NEW_APPS = ['bluff', 'wolf', 'bomb'];
  me.app = APPS.includes(store.get('app', 'size')) ? store.get('app', 'size') : 'size';
  const curApp = () => (S ? S.settings.app : me.app) || 'size';
  const isGeoApp = () => (S ? S.settings.app === 'geo' : me.app === 'geo');

  function createRoom() {
    if (!saveProfile()) return;
    leaving = false; role = 'host';
    busy(T('creating'));
    const code = genCode();
    peer = new Peer(PREFIX + code, peerOpts());
    peer.on('open', () => {
      roomCode = code;
      H = {
        code, phase: 'lobby', settings: Object.assign({ app: 'size', rounds: 10, time: 25, cat: [], mode: 'mix', qcat: [], ncat: [], region: 'world', bans: 1, bonus: 1, teams: 0, rxg: [], sng: [], spycat: [], spypass: 2, spies: 1, hitcat: [], drawcat: [], drawpass: 1, pcat: [], mimiccat: [], mimicpass: 1, mimicmode: 0, memecat: [], deepcat: [], deeplang: window.I18N.lang === 'de' ? 'de' : 'tr', deepscore: 0, hidelvl: 1, bomblvl: 1, wolves: 1, wolfroles: ['seer', 'witch', 'hunter'], wolfn1: 0, blufflang: window.I18N.lang === 'de' ? 'de' : 'tr', wordlang: window.I18N.lang === 'de' ? 'de' : 'tr' }, APP_DEF[me.app] || {}), players: [], round: 0, total: 0,
        order: [], used: new Set(), q: null, range: null, guesses: {}, reveal: null, final: null,
        deadlineAt: 0, timer: null, best: null, worst: null, fast: null, qStart: 0,
      };
      addPlayer({ pid: me.pid, name: me.name, avatar: me.avatar }, true);
      try { history.replaceState(null, '', location.pathname + location.search + '#' + code); } catch { /* file:// */ }
      unbusy();
      publish();
    });
    peer.on('connection', conn => {
      conn.on('data', d => onHostMsg(conn, d));
      conn.on('close', () => onHostClose(conn));
      conn.on('error', () => onHostClose(conn));
    });
    peer.on('disconnected', () => {
      if (leaving) return;
      setTimeout(() => { try { if (peer && !peer.destroyed && peer.disconnected) peer.reconnect(); } catch { /* ignore */ } }, 1500);
    });
    peer.on('error', e => {
      if (!H) {
        if (e.type === 'unavailable-id') { peer.destroy(); createRoom(); return; }
        unbusy(); peer.destroy(); role = null;
        overlay(T('connFailTitle'), T('connFailServer') + errDetail(e), [{ t: 'OK', primary: true }]);
        return;
      }
      if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(e.type)) toast(T('serverWobble'));
    });
  }

  function addPlayer(info, isHost = false) {
    let name = String(info.name || 'Spieler').replace(/\s+/g, ' ').trim().slice(0, 16) || 'Spieler';
    const base = name; let i = 2;
    while (H.players.some(p => p.name.toLowerCase() === name.toLowerCase())) name = `${base.slice(0, 13)} ${i++}`;
    const used = H.players.map(p => p.color);
    const color = COLORS.find(c => !used.includes(c)) || COLORS[H.players.length % COLORS.length];
    const avatar = AVATARS.includes(info.avatar) ? info.avatar : AVATARS[0];
    const p = { pid: info.pid, name, avatar, color, score: 0, online: true, host: isHost, joker: true, wins: 0, hits: 0 };
    H.players.push(p);
    return p;
  }

  const findP = pid => H.players.find(p => p.pid === pid);

  function onHostMsg(conn, d) {
    if (!d || typeof d !== 'object') return;
    if (d.t === 'hello') {
      if (d.v !== BUILD) { conn.send({ t: 'reject', code: 'rejVersion', hb: BUILD }); setTimeout(() => { try { conn.close(); } catch { /* ignore */ } }, 800); return; }
      const pid = String(d.pid || '');
      if (!/^[a-z0-9]{6,24}$/.test(pid)) { conn.send({ t: 'reject', code: 'rejId' }); return; }
      let p = findP(pid);
      if (p && p.host) { conn.send({ t: 'reject', code: 'rejId' }); return; }
      if (H.kickedIds?.has(pid)) { conn.send({ t: 'reject', code: 'rejKicked' }); setTimeout(() => { try { conn.close(); } catch { /* ignore */ } }, 800); return; }
      if (!p) {
        if (H.players.length >= MAX_PLAYERS) {
          conn.send({ t: 'reject', code: 'rejFull', n: MAX_PLAYERS });
          setTimeout(() => { try { conn.close(); } catch { /* ignore */ } }, 800);
          return;
        }
        p = addPlayer({ pid, name: d.name, avatar: d.avatar });
        toast(T('joined', { who: `${p.avatar} ${esc(p.name)}` }));
      } else {
        p.online = true; p.gone = false;
        const old = conns.get(pid);
        if (old && old !== conn) { old._replaced = true; try { old.close(); } catch { /* ignore */ } }
        toast(T('back', { who: `${p.avatar} ${esc(p.name)}` }));
      }
      conn.pid = pid; conn.info = { pid, name: d.name, avatar: d.avatar };
      conns.set(pid, conn);
      p.lastAct = p.seen = Date.now(); p.away = false;
      conn.send({ t: 'welcome', pid });
      publish();
      if (H.chat?.length) sendTo(pid, { t: 'chatLog', log: H.chat });
      if (H.phase === 'question' && H.q?.type === 'spy') spySecrets(pid);
      if (H.phase === 'question' && H.q?.type === 'draw') drawSecrets(pid);
      if (H.phase === 'question' && H.q?.type === 'word') wordSecrets(pid);
      if (H.phase === 'question' && H.q?.type === 'deep') deepSecrets(pid);
      if (H.phase === 'question' && H.q?.type === 'bomb') bombSecrets(pid);
      if (H.phase === 'question' && H.q?.type === 'wolf') wolfSecrets([pid]);
      if (H.phase === 'question' && H.q?.type === 'bluff') bluffSecrets(pid, true);
      if ((H.phase === 'question' || H.phase === 'reveal') && H.q?.type === 'hide') hideSecrets(pid);
      if (H.phase === 'question' && H.q?.type === 'hit') hitSecrets(pid);
      if (H.phase === 'question' && H.q?.type === 'mimic') mimicSecrets(pid);
      return;
    }
    const pid = conn.pid;
    if (!pid) return;
    if (d.t === 'off') return onHostClose(conn);
    seenIn(pid, conn);
    if (d.t === 'hb') return;
    if (d.t === 'act') { const p = findP(pid); if (p) p.lastAct = Date.now(); return; }
    if (d.t === 'guess') return guessIn(pid, d);
    if (d.t === 'art') { if (H.phase === 'reveal' && H.q?.type === 'bluff') bluffSecrets(pid, true); return; }   // Galerie nach dem Neuladen
    if (d.t === 'react') {
      if (!REACTIONS.includes(d.e) || !spamGuard(spamOf(pid, 'react')).ok) return;
      const msg = { t: 'react', pid, e: d.e };
      broadcast(msg); onClientMsg(msg);
    }
    if (d.t === 'chat') chatIn(pid, d.text, conn);
    if (d.t === 'ban') banIn(pid, String(d.target || ''));
    if (d.t === 'team') teamIn(pid, d.team);
  }

  // ---------- Team-Modus ----------
  function teamIn(pid, team) {
    const p = findP(pid), n = H.settings.teams;
    if (!p || H.phase !== 'lobby' || !n || !(team >= 0 && team < n)) return;
    p.team = Math.floor(team); publish();
  }
  // Zufällig und gleichmäßig verteilen
  function teamShuffle() {
    const n = H.settings.teams; if (!n) return;
    shuffle(H.players.slice()).forEach((p, i) => { p.team = i % n; });
  }
  // Wer noch kein Team hat, kommt ins kleinste
  function teamFill() {
    const n = H.settings.teams;
    if (!n) { H.players.forEach(p => { p.team = null; }); return; }
    for (const p of H.players) {
      if (p.team != null && p.team < n) continue;
      const sizes = Array.from({ length: n }, (_, i) => H.players.filter(q => q.team === i).length);
      p.team = sizes.indexOf(Math.min(...sizes));
    }
  }

  // Spam-Zähler pro Spieler (überlebt Neuverbindungen)
  const spamOf = (pid, k) => { H.spam = H.spam || {}; const o = (H.spam[pid] = H.spam[pid] || {}); return (o[k] = o[k] || {}); };
  // Chat: kurz halten, Spam bremsen, beim Erraten keine Lösung verraten
  function chatIn(pid, text, conn) {
    const p = findP(pid); if (!p) return;
    const txt = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 140);
    if (!txt) return;
    const reply = m => (pid === me.pid ? onClientMsg(m) : conn.send(m));
    if (!spamGuard(spamOf(pid, 'chat'), 6, 6000, 10000).ok) return reply({ t: 'chatNo', code: 'chatSlow' });
    if (H.phase === 'question' && H.q && (H.q.type === 'quiz' || H.q.type === 'hit' || H.q.type === 'word')) {
      const g = qnorm(txt), words = txt.split(/\s+/);
      const spoil = quizMatch(txt, H.q.acc) || H.q.acc.some(a => a.length >= 4 && g.replace(/ /g, '').includes(a.replace(/ /g, ''))) ||
        words.some(w => quizMatch(w, H.q.acc));
      if (spoil) return reply({ t: 'chatNo', code: 'chatSpoiler' });
    }
    // Spy Clash: Agenten dürfen das Wort auch im Chat nicht verraten
    if (H.phase === 'question' && H.q?.type === 'spy' && !H.q.spies.includes(pid) && H.q.order.includes(pid) && spyLeak(txt, spyForms(H.q.cat, H.q.w))) return reply({ t: 'chatNo', code: 'chatSpoiler' });
    // Draw Clash: das Wort darf niemand in den Chat schreiben (Raten geht über das Ratefeld)
    if (H.phase === 'question' && H.q?.type === 'draw' && H.q.cat && spyLeak(txt, drawForms(H.q.cat, H.q.w))) return reply({ t: 'chatNo', code: 'chatSpoiler' });
    if (H.phase === 'question' && H.q?.type === 'deep' && txt.split(/[\s,;.!?]+/).some(w => w.length > 2 && deepFinde(H.q.lang, H.q.qid, w))) return reply({ t: 'chatNo', code: 'chatSpoiler' });
    if (H.phase === 'question' && H.q?.type === 'bluff' && bluffSpoil(txt)) return reply({ t: 'chatNo', code: 'chatSpoiler' });
    // Werwolf: nachts schreiben nur die Wölfe untereinander, Ausgeschiedene nur mit Ausgeschiedenen (nicht ins allgemeine Protokoll)
    const wc = H.phase === 'question' && H.q?.type === 'wolf' ? wolfChat(pid) : null;
    if (wc?.no) return reply({ t: 'chatNo', code: 'wolfChatNo' });
    if (wc) return wc.to.forEach(x => sendTo(x, { t: 'chat', pid, text: txt, ch: wc.ch }));
    const msg = { t: 'chat', pid, text: txt };
    (H.chat = H.chat || []).push({ pid, text: txt, n: p.name, a: p.avatar }); if (H.chat.length > 40) H.chat.shift();
    broadcast(msg); onClientMsg(msg);
  }

  // Kurz weg (Seite neu geladen, App gewechselt) beendet die Runde des Zeichners oder Sängers noch nicht
  const GONE_MS = 12000;
  const isGone = pid => { const p = findP(pid); return !p || (!p.online && (p.gone || Date.now() - (p.offAt || 0) >= GONE_MS)); };
  function onHostClose(conn) {
    if (conn._replaced || !conn.pid || conns.get(conn.pid) !== conn) return;
    conns.delete(conn.pid);
    const p = findP(conn.pid);
    if (!p) return;
    if (H.phase === 'lobby') H.players = H.players.filter(x => x !== p);
    else { p.online = false; p.offAt = Date.now(); setTimeout(() => { if (H && H.phase === 'question' && !p.online) checkAllLocked(); }, GONE_MS + 100); }
    toast(T('left', { who: `${p.avatar} ${esc(p.name)}` }));
    publish();
    if (H.phase === 'question') checkAllLocked();
  }

  // ---------- Lebenszeichen ----------
  // Gäste melden sich alle 4 s. Wer 20 s still ist (Handy aus, Funkloch, Tab weg), gilt als offline, damit keiner auf ihn wartet;
  // beim nächsten Lebenszeichen ist er automatisch wieder dabei.
  const HB_MS = 4000, HB_LOST = 20000;
  let hbLast = Date.now();
  function seenIn(pid, conn) {
    if (pid === me.pid || conns.get(pid) !== conn) return;
    let p = findP(pid);
    // Zwischendurch bei Spielstart oder Rückkehr in die Lobby aus der Liste gefallen
    if (!p && conn.info && H.players.length < MAX_PLAYERS) { p = addPlayer(conn.info); if (H.phase === 'lobby') teamFill(); p.away = true; }
    if (!p) return;
    p.seen = Date.now();
    if (!p.away) return;
    p.away = false; p.online = true; p.lastAct = Date.now();
    toast(T('back', { who: `${p.avatar} ${esc(p.name)}` }));
    publish();
  }
  setInterval(() => {
    const now = Date.now(), slept = now - hbLast > HB_MS * 2.5; hbLast = now;
    if (role === 'client' && joined) return send({ t: 'hb' });
    if (role !== 'host' || !H) return;
    // War das Host-Handy selbst im Hintergrund, zählt die Stille der anderen nicht
    if (slept || H.phase === 'lobby') { H.players.forEach(p => { p.seen = now; }); return; }
    const lost = H.players.filter(p => !p.host && p.online && now - (p.seen || now) > HB_LOST);
    if (!lost.length) return;
    lost.forEach(p => { p.online = false; p.away = true; p.offAt = now - HB_LOST; toast(T('left', { who: `${p.avatar} ${esc(p.name)}` })); });
    publish();
    if (H.phase === 'question') checkAllLocked();
  }, HB_MS);

  // ---------- Entfernen: durch den Host (Lobby und laufendes Spiel) oder automatisch nach 1 Minute Inaktivität ----------
  const AFK_MS = 60000, AFK_MIMIC_MS = 180000, AFK_BOMB_MS = 600000;   // Mimic Clash: Singen und Zuschauen geht ohne Tippen; Bluff Clash: wer gemalt hat, wartet ein ganzes Bild lang
  const afkMs = () => (['mimic', 'bluff'].includes((H || S)?.settings.app) ? AFK_MIMIC_MS : (H || S)?.settings.app === 'bomb' || (H || S)?.settings.app === 'wolf' ? AFK_BOMB_MS : AFK_MS);   // Bombe: Helfer lesen nur vor; Werwolf: lange Diskussionen, Ausgeschiedene schauen zu
  function kickPlayer(pid, why) {
    const p = findP(pid);
    if (!H || !p || p.host) return;
    const c = conns.get(pid);
    if (c) { try { c.send({ t: 'kicked', why }); } catch { /* ignore */ } setTimeout(() => { try { c.close(); } catch { /* ignore */ } }, 200); }
    conns.delete(pid);
    // vom Host Entfernte kommen in diesem Raum nicht wieder rein; wer wegen Inaktivität fliegt, darf neu beitreten
    if (why === 'host') (H.kickedIds = H.kickedIds || new Set()).add(pid);
    // im laufenden Spiel wie ein Verbindungsabbruch behandeln (Punkte bleiben in der Tabelle), beim nächsten Spielstart fällt er raus
    if (H.phase === 'lobby') H.players = H.players.filter(x => x !== p);
    else { p.online = false; p.gone = true; }
    const note = { t: 'note', k: why === 'afk' ? 'afkKickedOther' : 'kickedOther', who: `${p.avatar} ${p.name}` };
    broadcast(note); onClientMsg(note);
    publish();
    if (H.phase === 'question') checkAllLocked();
  }
  setInterval(() => {
    if (role !== 'host' || !H || H.phase === 'lobby' || H.phase === 'final') return;
    const now = Date.now();
    H.players.filter(p => !p.host && p.online && now - (p.lastAct || now) > afkMs()).forEach(p => kickPlayer(p.pid, 'afk'));
  }, 3000);

  // Gäste melden Eingaben (Tippen, Klicken, Tasten) an den Host, höchstens alle 5 s, die letzte immer
  let lastInput = Date.now(), lastActSent = 0, actTimer = null, afkShown = false;
  function sendAct() { actTimer = null; lastActSent = Date.now(); send({ t: 'act' }); }
  function onInput() {
    lastInput = Date.now();
    if (afkShown) afkWarn(0);
    if (role !== 'client' || !hostConn?.open || actTimer) return;
    const wait = 5000 - (Date.now() - lastActSent);
    if (wait <= 0) sendAct(); else actTimer = setTimeout(sendAct, wait);
  }
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(e => addEventListener(e, onInput, { passive: true, capture: true }));
  addEventListener('mousemove', () => { if (Date.now() - lastInput > 2000) onInput(); }, { passive: true });
  function afkWarn(sec) {
    let el = $('#afkWarn');
    if (!sec) { if (el) el.remove(); afkShown = false; return; }
    if (!el) { el = document.createElement('div'); el.id = 'afkWarn'; el.className = 'afkwarn'; document.body.appendChild(el); Sound.pop(); }
    afkShown = true;
    el.innerHTML = `<b>💤 ${T('afkQ')}</b><span>${T('afkWarnText', { s: sec })}</span>`;
  }
  // Warnung ab 40 s ohne Eingabe; in Lobby und Endstand zählt nichts (der Host setzt die Zeit beim Spielstart zurück)
  setInterval(() => {
    if (role !== 'client' || !S || !joined || S.phase === 'lobby' || S.phase === 'final') { lastInput = Date.now(); if (afkShown) afkWarn(0); return; }
    const idle = Date.now() - lastInput;
    if (idle > afkMs() - 20000) afkWarn(Math.max(1, Math.ceil((afkMs() - idle) / 1000)));
  }, 500);

  // Host im laufenden Spiel: Spielerliste mit Inaktivität und „Entfernen“ (zweimal tippen zur Sicherheit)
  function playersPanel() {
    if (role !== 'host' || !H) return;
    const o = $('#overlay'), now = Date.now();
    const list = H.players.filter(p => !p.host && !p.gone);
    o.innerHTML = `<div class="modal card pmodal"><h3>👥 ${T('pmTitle')}</h3><p class="pmhint">${T('pmHint')}</p>
      <div class="pmlist">${list.map(p => `<div class="pmrow ${p.online ? '' : 'off'}"><span class="pmav">${p.avatar}</span>
        <span class="pmname"><b>${esc(p.name)}</b><small>${p.online ? T('pmIdle', { s: Math.round((now - (p.lastAct || now)) / 1000) }) : T('pmOff')}</small></span>
        <button class="btn pmkick" data-pk="${esc(p.pid)}">${T('kick')}</button></div>`).join('') || `<p class="pmhint">${T('pmEmpty')}</p>`}</div>
      <div class="mbtns"><button class="btn pmend" id="pmEnd">🏁 ${T('endGame')}</button><button class="btn primary" id="pmClose">OK</button></div></div>`;
    o.hidden = false;
    $('#pmClose').onclick = closeOverlay;
    $('#pmEnd').onclick = () => $('#endBtn').click();
    $$('[data-pk]', o).forEach(b => b.onclick = () => {
      if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = T('pmSure'); return; }
      kickPlayer(b.dataset.pk, 'host'); playersPanel();
    });
  }

  function guessIn(pid, d) {
    if (H.phase !== 'question') return;
    const p = findP(pid); if (!p || H.banned?.[pid]) return;
    if (H.q.type === 'mimic') return mimicIn(pid, d); // Bewertung bleibt bis zum Ende änderbar
    if (H.q.type === 'hide') return hideIn(pid, d);
    if (H.q.type === 'bomb') return bombIn(pid, d);
    if (H.q.type === 'wolf') return wolfIn(pid, d);
    if (H.q.type === 'bluff') return bluffIn(pid, d);
    const g = H.guesses[pid]; if (g && g.locked) return;
    if (H.q.type === 'geo') return geoGuessIn(pid, d);
    if (H.q.type === 'rx') return rxGuessIn(pid, d);
    if (H.q.type === 'sn') return snGuessIn(pid, d);
    if (H.q.type === 'spy') return spyIn(pid, d);
    if (H.q.type === 'draw') return drawIn(pid, d);
    if (H.q.type === 'hit') return hitGuessIn(pid, d);
    if (H.q.type === 'word') return wordIn(pid, d);
    if (H.q.type === 'deep') return deepIn(pid, d);
    if (H.q.type === 'mimic') return mimicIn(pid, d);
    if (H.q.type === 'quiz' && (H.q.kind === 'music' || H.q.mc)) {
      // Musik und Serien/Filme: 4 Antworten, genau ein Versuch pro Spieler; ob richtig, verrät der Feed erst bei der Auflösung
      const pick = Math.floor(+d.pick);
      if (!(pick >= 0 && pick < H.q.opts.length)) return;
      const now = Date.now();
      H.guesses[pid] = { t: now, locked: true, joker: !!d.joker && p.joker, pick, wrong: pick !== H.q.ans };
      H.tries[pid] = { n: 1, last: now };
      H.feed.push({ pid, ans: true, ms: clamp(now - H.qStart, 0, H.settings.time * 1000) });
      publish(); checkAllLocked();
      return;
    }
    if (H.q.type === 'quiz') {
      // Beliebig viele Versuche; der erste richtige zählt mit dem Zeitpunkt beim Host
      const txt = String(d.text ?? '').replace(/\s+/g, ' ').trim().slice(0, 40);
      const now = Date.now();
      if (!txt || now - (H.tries[pid]?.last || 0) < 350) return;
      H.tries[pid] = { n: (H.tries[pid]?.n || 0) + 1, last: now };
      if (d.joker && p.joker) H.jok[pid] = true;      // Joker gesetzt: zählt auch, wenn nichts gefunden wird
      if (quizRight(txt, H.q)) {
        H.guesses[pid] = { t: now, locked: true, joker: !!d.joker && p.joker };
        H.feed.push({ pid, ok: true, ms: clamp(now - H.qStart, 0, H.settings.time * 1000) });
      } else H.feed.push({ pid, txt, close: quizClose(txt, H.q.acc) || undefined });
      if (H.feed.length > 40) H.feed.splice(0, H.feed.length - 40);
      publish(); checkAllLocked();
      return;
    }
    const v = +d.v; if (!(v > 0 && isFinite(v))) return;
    H.guesses[pid] = { v, locked: !!d.lock, joker: !!d.joker && p.joker };
    if (d.lock) { publish(); checkAllLocked(); }
  }

  // ---------- Extras in Size Clash: Bann, Doppelte-Punkte-Runden, Serien ----------
  const BAN_MS = 7000;                                          // so lange nach Rundenstart darf gebannt werden
  const bansFor = rounds => Math.max(1, Math.floor(rounds / 5)); // 5 Runden: 1, 10: 2, 15: 3, 20: 4
  function banIn(pid, target) {
    const no = code => sendTo(pid, { t: 'banNo', code });
    // 1,5 s Kulanz: der Klick kommt übers Netz etwas später an, als der Spieler ihn gesehen hat
    if (H.phase !== 'question' || !H.settings.bans || H.settings.app !== 'size') return;
    if (Date.now() > H.qStart + BAN_MS + 1500) return no('banLate');
    const p = findP(pid), t = findP(target);
    if (!p || !t || pid === target || !t.online || !(p.bans > 0)) return no('banFail');
    if (H.settings.teams && p.team === t.team) return no('banFail');          // keine Teamkollegen bannen
    H.banned = H.banned || {};
    if (H.banned[target] || H.banned[pid]) return no('banTaken');             // pro Runde nur ein Bann je Ziel; Gebannte bannen nicht
    p.bans--; t.bannedN = (t.bannedN || 0) + 1;
    H.banned[target] = pid;
    delete H.guesses[target];
    if (H.tries) delete H.tries[target];
    if (H.feed) H.feed = H.feed.filter(f => f.pid !== target);
    const msg = { t: 'banned', by: pid, target };
    broadcast(msg); onClientMsg(msg);
    publish(); checkAllLocked();
  }
  // Nach der Wertung einer Runde: Bann = 0 Punkte, Bonusrunde ×2, ab 3 guten Runden in Folge Serienbonus
  function roundExtras(res, good) {
    for (const r of res) {
      const p = findP(r.pid); if (!p) continue;
      if (H.banned?.[r.pid]) { r.banned = H.banned[r.pid]; r.pts = 0; continue; }
      if (H.q.double && r.pts) { r.pts *= 2; r.double = true; }
      p.streak = good(r) ? (p.streak || 0) + 1 : 0;
      if (H.settings.bonus && p.streak >= 3) { r.streakBonus = Math.min(200, 50 * (p.streak - 2)); r.pts += r.streakBonus; }
      r.streak = p.streak;
      if (H.settings.bonus && p.streak >= 2 && (!H.maxStreak || p.streak > H.maxStreak.n)) H.maxStreak = { pid: p.pid, n: p.streak };
    }
  }
  function resetExtras() {
    H.maxStreak = null;
    H.players.forEach(p => Object.assign(p, { bans: H.settings.bans ? bansFor(H.settings.rounds) : 0, streak: 0, bannedN: 0 }));
  }

  function checkAllLocked() {
    if (H.q?.type === 'spy') return spyCheck();
    if (H.q?.type === 'draw') return drawCheck();
    if (H.q?.type === 'mimic') return mimicCheck();
    if (H.q?.type === 'deep') return deepCheck();
    if (H.q?.type === 'hide') return hideCheck();
    if (H.q?.type === 'bomb') return bombCheck();
    if (H.q?.type === 'wolf') return wolfCheck();
    if (H.q?.type === 'bluff') return bluffCheck();
    const on = H.players.filter(p => p.online);
    if (on.length && on.every(p => H.guesses[p.pid]?.locked || H.banned?.[p.pid])) {
      clearTimeout(H.timer);
      H.timer = setTimeout(endRound, 700);
    }
  }

  function makeRange(a) {
    const u = 1.3 + Math.random() * 3.4;
    const lo = Math.pow(10, Math.floor(Math.log10(a) - u));
    return { lo, hi: lo * 1e6 };
  }

  function makeRatioRange(r) {
    const u = 1 + Math.random() * 1.9;
    const lo = Math.pow(10, Math.floor(Math.log10(r) - u));
    return { lo, hi: lo * 1e4 };
  }

  // Vergleichspaar: Ziel b aus bPool, Referenz a aus aPool (gleiches Maß, sinnvolles Verhältnis)
  function pickPair(bPool, aPool, taken) {
    const freshB = bPool.filter(q => !taken.has(q.id)), freshA = aPool.filter(q => !taken.has(q.id));
    const srcB = freshB.length > 4 ? freshB : bPool, srcA = freshA.length > 8 ? freshA : aPool;
    for (let t = 0; t < 600; t++) {
      const b = srcB[Math.floor(Math.random() * srcB.length)];
      const a = srcA[Math.floor(Math.random() * srcA.length)];
      if (!a || !b || a === b || a.d !== b.d || !silMatch(a, b) || taken.has(a.id + '~') || taken.has(b.id + '~')) continue;
      const lr = Math.abs(Math.log10(b.v / a.v));
      if (lr < 0.06 || lr > 2.6) continue;
      taken.add(a.id + '~'); taken.add(b.id + '~');
      return { type: 'cmp', a: a.id, b: b.id };
    }
    return null;
  }

  // Kategorien reihum in gemischter Reihenfolge, nie zweimal dieselbe direkt hintereinander
  function catBag(cats) {
    let bag = [], last = null;
    return () => {
      if (!bag.length) {
        bag = shuffle(cats.slice());
        if (cats.length > 1 && bag[bag.length - 1] === last) [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
      return (last = bag.pop());
    };
  }

  // Kategorie-Auswahl: leere Liste = alle; sonst die gewählten (Mehrfachauswahl)
  const allKeys = DEF => Object.keys(DEF).filter(c => c !== 'all');
  const pickedCats = (sel, DEF) => { const l = (sel || []).filter(c => DEF[c]); return l.length ? l : allKeys(DEF); };   // unbekannte (alte) Kategorien zählen nicht

  function buildQuizRounds() {
    const st = H.settings;
    const cats = pickedCats(st.qcat, QCATS);
    const pool = Object.fromEntries(cats.map(c => [c, shuffle(QUIZ.filter(q => q.cat === c)).sort((a, b) => H.used.has(a.id) - H.used.has(b.id))]));
    const taken = new Set();
    const nextCat = catBag(cats);
    const rounds = [];
    for (let tries = 0; rounds.length < st.rounds && tries < st.rounds * 20; tries++) {
      const q = (pool[nextCat()] || []).find(x => !taken.has(x.id));
      if (!q) continue;
      taken.add(q.id);
      rounds.push({ type: 'quiz', id: q.id });
    }
    return rounds;
  }

  function buildNumRounds() {
    const st = H.settings;
    const cats = pickedCats(st.ncat, NCATS);
    const pool = Object.fromEntries(cats.map(c => [c, shuffle(NUMQ.filter(q => q.cat === c)).sort((a, b) => H.used.has(a.id) - H.used.has(b.id))]));
    const taken = new Set();
    const nextCat = catBag(cats);
    const rounds = [];
    for (let tries = 0; rounds.length < st.rounds && tries < st.rounds * 20; tries++) {
      const q = (pool[nextCat()] || []).find(x => !taken.has(x.id));
      if (!q) continue;
      taken.add(q.id);
      rounds.push({ type: 'num', id: q.id });
    }
    return rounds;
  }

  // Price Clash: Preisfragen aus den gewählten Preis-Kategorien, Kategorien reihum
  function buildPriceRounds() {
    const st = H.settings, cats = pickedCats(st.pcat, PCATS), nextCat = catBag(cats), taken = new Set(), rounds = [];
    const pool = Object.fromEntries(cats.map(c => [c, shuffle(NUMQ.filter(q => q.cat === c)).sort((a, b) => H.used.has(a.id) - H.used.has(b.id))]));
    for (let tries = 0; rounds.length < st.rounds && tries < st.rounds * 20; tries++) {
      const q = (pool[nextCat()] || []).find(x => !taken.has(x.id));
      if (!q) continue;
      taken.add(q.id); rounds.push({ type: 'num', id: q.id });
    }
    return rounds;
  }

  function buildRounds() {
    const st = H.settings;
    if (st.mode === 'quiz') return buildQuizRounds();
    if (st.mode === 'num') return buildNumRounds();
    // Bei „Alles gemischt“ zuerst eine Kategorie gleichverteilt ziehen, dann eine Frage daraus,
    // damit große Kategorien nicht dominieren.
    const cats = pickedCats(st.cat, CATS);
    const fresh = qs => shuffle(qs).sort((a, b) => H.used.has(a.id) - H.used.has(b.id)); // neue Fragen zuerst
    const guessPool = Object.fromEntries(cats.map(c => [c, fresh(window.QUESTIONS.filter(q => q.cat === c))]));
    const cmpAll = window.QUESTIONS.filter(q => silClass(q));
    const cmpPool = Object.fromEntries(cats.map(c => [c, cmpAll.filter(q => q.cat === c)]));
    const taken = new Set(H.used);
    const start = Math.random() < 0.5 ? 0 : 1;
    const flip = {};
    const nextCat = catBag(cats);
    const selCmp = cmpAll.filter(q => cats.includes(q.cat)); // Vergleichspartner möglichst aus den gewählten Kategorien
    const rounds = [];
    for (let i = 0, tries = 0; rounds.length < st.rounds && tries < st.rounds * 20; tries++, i++) {
      const c = nextCat();
      // Im Mix wechselt jede Kategorie für sich zwischen Vergleich und Schätzen, sonst koppelt sich der Typ an die Kategorie
      if (!(c in flip)) flip[c] = (Math.random() < 0.5) === !start;
      const wantCmp = st.mode === 'cmp' || (st.mode === 'mix' && (flip[c] = !flip[c]));
      let r = null;
      if (wantCmp) {
        const own = cmpPool[c];
        // Die gefragte Größe stammt immer aus der gewählten Kategorie; klappt kein sinnvolles Paar, gibt es eine Schätzfrage daraus
        if (own.length >= 1) r = pickPair(own, own.length >= 12 ? own : selCmp.length >= 12 ? selCmp : cmpAll, taken);
      }
      if (!r) {
        const q = guessPool[c].find(x => !taken.has(x.id + '~'));
        if (!q) continue;
        taken.add(q.id + '~');
        r = { type: 'guess', id: q.id };
      }
      rounds.push(r);
    }
    return rounds;
  }

  // ---------- Musik: 30-s-Ausschnitte über die iTunes-Suche (JSONP), Deezer als Ersatz ----------
  function jsonp(url, ms = 6000) {
    return new Promise(resolve => {
      const cb = '__sc' + rid(10), s = document.createElement('script');
      const done = v => { clearTimeout(t); window[cb] = () => {}; s.remove(); resolve(v); };
      const t = setTimeout(() => done(null), ms);
      window[cb] = d => done(d || null);
      s.onerror = () => done(null);
      s.src = url + (url.includes('?') ? '&' : '?') + 'callback=' + cb;
      document.head.appendChild(s);
    });
  }
  // Höchstens n Aufgaben gleichzeitig: die iTunes-Suche sperrt bei vielen parallelen Anfragen
  async function pool(items, n, fn) {
    let i = 0;
    await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) await fn(items[i++]); }));
  }
  const musicCache = {}, musicNet = { itFail: 0 };
  async function findPreview(it) {
    const c = musicCache[it.id];
    if (c && Date.now() - c.t < 10 * 60000) return c.hit; // Deezer-Links laufen nach einer Weile ab
    const na = qnorm(it.artist), nt = qnorm(it.title);
    const fit = (artist, title) => {
      const a = qnorm(artist), t = qnorm(title);
      return !!a && !!t && (a.includes(na) || na.includes(a)) && (t.startsWith(nt) || nt.startsWith(t) || t.includes(nt));
    };
    const term = encodeURIComponent(it.artist + ' ' + it.title);
    const itunes = async country => {
      if (musicNet.itFail >= 3) return null; // iTunes antwortet gerade nicht: nicht weiter warten, Deezer reicht
      const d = await jsonp(`https://itunes.apple.com/search?term=${term}&media=music&entity=song&limit=15&country=${country}`);
      if (!d) { musicNet.itFail++; return null; }
      musicNet.itFail = 0;
      const r = (d.results || []).find(x => x.previewUrl && fit(x.artistName, x.trackName));
      return r ? { audio: r.previewUrl, art: (r.artworkUrl100 || '').replace('100x100', '300x300') } : null;
    };
    const deezer = async () => {
      const d = await jsonp(`https://api.deezer.com/search?q=${term}&limit=15&output=jsonp`);
      const r = d && (d.data || []).find(x => x.preview && fit(x.artist?.name || '', x.title || ''));
      return r ? { audio: r.preview, art: r.album?.cover_medium || '' } : null;
    };
    const [c1, c2] = it.cat !== 'muzik_int' ? ['TR', 'DE'] : ['DE', 'US'];
    const hit = await itunes(c1) || await deezer() || await itunes(c2);
    if (hit) musicCache[it.id] = { hit, t: Date.now() }; // Fehlschläge nicht merken, beim nächsten Spiel neu versuchen
    return hit;
  }
  // Ersetzt Musik-Runden ohne Ausschnitt durch andere Songs derselben Kategorie; Runden ohne Song fallen weg
  async function prepareMusic() {
    const taken = new Set(H.order.map(r => r.id));
    const rounds = H.order.filter(r => QZBYID[r.id]?.kind === 'music');
    // Zeitbudget wächst mit der Zahl der Songs (bei 100 Runden bis 90 s)
    const until = Date.now() + Math.min(90000, 20000 + rounds.length * 700);
    let ok = 0;
    musicNet.itFail = 0;
    await pool(rounds, 3, async r => {
      let it = QZBYID[r.id], hit = Date.now() < until ? await findPreview(it) : null;
      for (let k = 0; !hit && k < 3 && Date.now() < until; k++) {
        const alt = shuffle(QUIZ.filter(x => x.cat === it.cat && !taken.has(x.id) && (r.type !== 'hit' || hitOk(x))))[0];
        if (!alt) break;
        taken.add(alt.id); r.id = alt.id; it = alt;
        hit = await findPreview(alt);
      }
      if (hit) { Object.assign(r, hit); ok++; } else r.drop = true;
      busy(`${T('musicLoading')} ${ok}/${rounds.length}`);
    });
    const memes = H.order.some(r => r.type === 'mimic' && !QZBYID[r.id]);
    H.order = H.order.filter(r => !r.drop || (r.type === 'mimic' && (ok || memes)));
  }

  // ---------- Kapakbilder (Poster) für Serien und Filme ----------
  // Mehrere Quellen nacheinander, bis ein Kapakbild gefunden ist: TMDB (nur mit Schlüssel des Hosts, schriftfreie Poster bevorzugt),
  // TVmaze (Serien), iTunes (Film-Poster bzw. Staffel-Cover), Wikipedia (Bild im Artikel, keine Logos).
  // Normale Poster tragen oben Namen und unten Titel und Credits: im Spiel ist nur die Bildmitte zu sehen (siehe sceneHtml).
  const sceneCache = {};
  const tmdbKey = () => String(store.get('tmdb') || '').trim();
  async function getJSON(url, ms = 6000) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
    try { const r = await fetch(url, { signal: ctl.signal }); return r.ok ? await r.json() : null; } catch { return null; } finally { clearTimeout(t); }
  }
  // N = { q: Titel in Originalschreibweise für die Suche, n: dieselben normalisiert für den Vergleich }
  const nameMatch = (a, N, loose) => { const x = qnorm(String(a || '').replace(/\(.*?\)|,? *(season|staffel|sezon) *\d+.*$/gi, '')); return !!x && N.n.some(y => x === y || (loose && y.length > 3 && (x.startsWith(y) || y.startsWith(x)))); };
  // genauer Titel (mit passendem Jahr) vor ähnlichem Titel
  const bestMatch = (list, nameOf, dateOf, N, yr) => list.find(x => nameMatch(nameOf(x), N) && yearNear(dateOf(x), yr)) || list.find(x => nameMatch(nameOf(x), N)) || list.find(x => nameMatch(nameOf(x), N, true) && yearNear(dateOf(x), yr));
  const yearNear = (d, yr) => !yr || !d || Math.abs(parseInt(String(d).slice(0, 4), 10) - yr) <= 2;
  async function tmdbPoster(key, type, q, yr) {
    const base = 'https://api.themoviedb.org/3', k = encodeURIComponent(key);
    const yp = yr ? `&${type === 'tv' ? 'first_air_date_year' : 'primary_release_year'}=${yr}` : '';
    let s = await getJSON(`${base}/search/${type}?api_key=${k}&query=${encodeURIComponent(q)}${yp}`);
    if (!s?.results?.length && yr) s = await getJSON(`${base}/search/${type}?api_key=${k}&query=${encodeURIComponent(q)}`);
    const hit = s?.results?.[0]; if (!hit) return '';
    // include_image_language=null: Poster ganz ohne Schrift („textless“), dann darf das ganze Bild zu sehen sein
    const im = await getJSON(`${base}/${type}/${hit.id}/images?api_key=${k}&include_image_language=null`);
    const clean = (im?.posters || []).filter(p => !p.iso_639_1).sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0))[0];
    if (clean) return 'https://image.tmdb.org/t/p/w780' + clean.file_path + '#clean';
    return hit.poster_path ? 'https://image.tmdb.org/t/p/w780' + hit.poster_path : '';
  }
  async function tvmazePoster(N, yr) {
    for (const q of N.q.slice(0, 2)) {
      const s = await getJSON(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`);
      const shows = (s || []).map(x => x.show).filter(x => x?.image);
      const hit = bestMatch(shows, x => x.name, x => x.premiered, N, yr);
      if (hit) return hit.image.original || hit.image.medium;
    }
    return '';
  }
  async function itunesPoster(type, N, yr, tr) {
    for (const country of tr ? ['TR', 'DE', 'US'] : ['US', 'DE']) {
      const ent = type === 'tv' ? 'media=tvShow&entity=tvSeason' : 'media=movie&entity=movie';
      const d = await jsonp(`https://itunes.apple.com/search?term=${encodeURIComponent(N.q[0])}&${ent}&limit=25&country=${country}`);
      if (!d) return ''; // iTunes nicht erreichbar
      const hit = bestMatch((d.results || []).filter(x => x.artworkUrl100), x => (type === 'tv' ? x.artistName || x.collectionName : x.trackName), x => (type === 'tv' ? '' : x.releaseDate), N, yr);
      if (hit) return hit.artworkUrl100.replace(/\/\d+x\d+(bb)?\.(jpg|png)$/, type === 'tv' ? '/600x600bb.jpg' : '/600x900bb.jpg');
    }
    return '';
  }
  async function wikiPoster(lang, N, type, yr) {
    const api = `https://${lang}.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages|description&piprop=thumbnail&pithumbsize=780&pilicense=any`;
    // Nur Artikel über die Serie bzw. den Film (Kurzbeschreibung oder Klammerzusatz), keine Logos
    const about = type === 'tv' ? /dizi|series|serie|sitcom|soap|telenovela|programme|show/i : /film|movie/i;
    const ok = p => p?.thumbnail?.source && !/\.svg|logo|title|jenerik|intertitle|wordmark/i.test(p.thumbnail.source) && about.test(`${p.description || ''} ${(p.title.match(/\(.*\)/) || [''])[0]}`);
    const sfx = type === 'tv' ? (lang === 'tr' ? ['(dizi)', '(televizyon dizisi)'] : ['(TV series)', '(Turkish TV series)']) : (lang === 'tr' ? ['(film)', `(${yr} filmi)`] : ['(film)', `(${yr} film)`]);
    // 1. genaue Artikeltitel (mit den üblichen Klammerzusätzen), 2. Volltextsuche
    const titles = [...new Set(N.q.slice(0, 2).flatMap(n => [n, ...sfx.map(s => `${n} ${s}`)]))].slice(0, 12);
    const d = await getJSON(`${api}&titles=${encodeURIComponent(titles.join('|'))}`);
    const pages = Object.values(d?.query?.pages || {}).filter(ok);
    const pref = p => (/\(/.test(p.title) ? 0 : 1) + (p.thumbnail.height >= p.thumbnail.width ? 0 : 2); // Zusatz in Klammern und Hochformat zuerst
    if (pages.length) return pages.sort((a, b) => pref(a) - pref(b))[0].thumbnail.source;
    const kw = type === 'tv' ? (lang === 'tr' ? 'dizi' : 'TV series') : 'film';
    const s = await getJSON(`${api}&generator=search&gsrlimit=6&gsrsearch=${encodeURIComponent(`${N.q[0]} ${yr || ''} ${kw}`)}`);
    const p = Object.values(s?.query?.pages || {}).sort((a, b) => a.index - b.index).find(x => ok(x) && nameMatch(x.title, N, true));
    return p ? p.thumbnail.source : '';
  }
  async function findScene(it) {
    if (sceneCache[it.id]) return sceneCache[it.id];
    const m = it.m || {}, type = m.t || 'tv', tr = it.cat === 'diziler', yr = m.yr || parseInt(String(it.y).match(/\d{4}/)?.[0], 10) || 0;
    const raw = [m.q, ...(tr ? [it.a[1], it.a[0]] : [it.a[0], it.a[1]]), ...(it.al || [])].filter(Boolean);
    const N = { q: [...new Set(raw)], n: [...new Set(raw.map(qnorm).filter(Boolean))] }, key = tmdbKey();
    let url = key ? await tmdbPoster(key, type, N.q[0], yr) : '';
    if (!url && type === 'tv') url = await tvmazePoster(N, yr);
    for (const l of tr ? ['tr', 'en'] : ['en', 'tr']) if (!url) url = await wikiPoster(l, N, type, yr);
    if (!url) url = await itunesPoster(type, N, yr, tr);
    if (url) sceneCache[it.id] = url;
    return url;
  }
  async function prepareScenes() {
    const until = Date.now() + 25000, rounds = H.order.filter(r => QCATS[QZBYID[r.id]?.cat]?.mc);
    let ok = 0;
    await pool(rounds, 4, async r => {
      if (Date.now() < until) r.img = await findScene(QZBYID[r.id]);
      if (r.img) ok++;
      busy(`${T('sceneLoading')} ${ok}/${rounds.length}`);
    });
  }

  let starting = false;
  async function startGame() {
    if (starting) return;
    if (H.settings.app === 'spy' && H.players.filter(p => p.online).length < SPY_MIN) { overlay(T('error'), T('spyMin', { n: SPY_MIN }), [{ t: 'OK', primary: true }]); return; }
    if (H.settings.app === 'mimic' && H.players.filter(p => p.online).length < MIMIC_MIN) { overlay(T('error'), T('drawMin').replace('Draw Clash', 'Mimic Clash'), [{ t: 'OK', primary: true }]); return; }
    if (H.settings.app === 'draw' && H.players.filter(p => p.online).length < DRAW_MIN) { overlay(T('error'), T('drawMin'), [{ t: 'OK', primary: true }]); return; }
    if (['hide', 'bomb'].includes(H.settings.app) && H.players.filter(p => p.online).length < 2) { overlay(T('error'), T(H.settings.app === 'hide' ? 'hideMin' : 'bombMin'), [{ t: 'OK', primary: true }]); return; }
    if (H.settings.app === 'wolf' && H.players.filter(p => p.online).length < WOLF_MIN) { overlay(T('error'), T('wolfMin', { n: WOLF_MIN }), [{ t: 'OK', primary: true }]); return; }
    if (H.settings.app === 'bluff' && H.players.filter(p => p.online).length < BLUFF_MIN) { overlay(T('error'), T('bluffMin', { n: BLUFF_MIN }), [{ t: 'OK', primary: true }]); return; }
    const app = H.settings.app;
    H.order = app === 'geo' ? buildGeoRounds() : app === 'reflex' ? buildRxRounds() : app === 'spy' ? buildSpyRounds() : app === 'hit' ? buildHitRounds() : app === 'draw' ? buildDrawRounds() : app === 'word' ? buildWordRounds() : app === 'price' ? buildPriceRounds() : app === 'mimic' ? buildMimicRounds() : app === 'deep' ? buildDeepRounds() : app === 'sense' ? buildSnRounds() : app === 'hide' ? buildHideRounds() : app === 'bomb' ? buildBombRounds() : app === 'wolf' ? buildWolfRounds() : app === 'bluff' ? buildBluffRounds() : buildRounds();
    if (!H.order.length) { overlay(T('error'), T(H.settings.app === 'geo' ? 'geoNoSpots' : 'noRounds'), [{ t: 'OK', primary: true }]); return; }
    if (H.order.some(r => QZBYID[r.id]?.kind === 'music')) {
      starting = true; busy(T('musicLoading'));
      try { await prepareMusic(); } finally { starting = false; unbusy(); }
      if (!H.order.length) { overlay(T('error'), T('musicFail'), [{ t: T('musicRetry'), primary: true, fn: startGame }, { t: 'OK' }]); return; }
    }
    if (H.order.some(r => QCATS[QZBYID[r.id]?.cat]?.mc)) {
      starting = true; busy(T('sceneLoading'));
      try { await prepareScenes(); } finally { starting = false; unbusy(); }
    }
    H.gid = (H.gid || 0) + 1;
    H.total = H.order.length; H.round = 0; H.best = null; H.worst = null; H.final = null; H.geoBest = null; H.geoWorst = null; H.rxBest = null; H.snBest = null; H.jackpot = null; H.spyStats = {}; H.spyBag = []; H.hitStats = {}; H.drawStats = {}; H.wordStats = {}; H.mimicStats = {}; H.deepStats = {}; H.hideStats = {}; H.bombLog = []; H.wolfStats = {}; H.wolfBag = []; H.bluffStats = {};
    H.players = H.players.filter(p => p.online);
    H.players.forEach(p => Object.assign(p, { score: 0, joker: true, wins: 0, hits: 0, lastAct: Date.now() }));
    resetExtras();
    teamFill();
    H.fast = null;
    nextRound();
  }

  function nextRound() {
    clearTimeout(H.timer);
    H.round++;
    if (H.round > H.total) return finish();
    const spec = H.order[H.round - 1];
    H.ttot = 0;
    if (spec.type === 'spy') return startSpyRound(spec);
    if (spec.type === 'draw') return startDrawRound(spec);
    if (spec.type === 'mimic') return startMimicRound(spec);
    if (spec.type === 'deep') return startDeepRound(spec);
    if (spec.type === 'hide') return startHideRound(spec);
    if (spec.type === 'bomb') return startBombRound(spec);
    if (spec.type === 'wolf') return startWolfRound();
    if (spec.type === 'bluff') return startBluffRound();
    let rxDur = 0;
    if (spec.type === 'geo') nextGeoRound(spec);
    else if (spec.type === 'hit') startHitRound(spec);
    else if (spec.type === 'word') startWordRound(spec);
    else if (spec.type === 'rx') rxDur = startRxRound(spec);
    else if (spec.type === 'sn') rxDur = startSnRound(spec);
    else if (spec.type === 'num') {
      H.q = Object.assign({ type: 'num' }, QBYID[spec.id]);
      H.used.add(H.q.id);
      H.range = makeRange(H.q.v);
      if (H.q.v >= 1 && H.range.lo < 1) H.range = { lo: 1, hi: 1e6 };
      if (H.q.u === '%') H.range = { lo: 1, hi: 100 };
    } else if (spec.type === 'quiz') {
      const it = QZBYID[spec.id];
      H.q = { type: 'quiz', id: it.id, cat: it.cat, kind: it.kind, acc: quizAccepted(it) };
      if (it.kind === 'music') {
        // 4 Antworten: richtiger Song plus 3 andere aus derselben Kategorie (andere Interpreten)
        const others = shuffle(QUIZ.filter(x => x.cat === it.cat && x.artist !== it.artist));
        const opts = [it];
        for (const x of others) { if (opts.length === 4) break; if (!opts.some(o => o.artist === x.artist)) opts.push(x); }
        const order = shuffle(opts);
        H.q.opts = order.map(x => x.a[0]); H.q.ans = order.indexOf(it);
        H.q.audio = spec.audio; H.q.art = spec.art;
        H.q.acc = [qnorm(it.artist), qnorm(it.title)].filter(x => x.length >= 3); // für die Spoiler-Sperre im Chat
      } else if (QCATS[it.cat]?.mc) {
        // Serien und Filme: Szenenbild plus 4 Antworten; falsche Antworten möglichst vom gleichen Typ (Serie bzw. Film)
        const type = x => x.m?.t || 'tv';
        const pool = shuffle(QUIZ.filter(x => x.cat === it.cat && x.id !== it.id));
        const others = [...pool.filter(x => type(x) === type(it)), ...pool.filter(x => type(x) !== type(it))].slice(0, 3);
        const order = shuffle([it, ...others]);
        H.q.mc = true; H.q.opts = order.map(x => x.id); H.q.ans = order.indexOf(it); H.q.img = spec.img || '';
      }
      H.feed = []; H.tries = {}; H.jok = {};
      H.used.add(it.id);
      H.range = null;
    } else if (spec.type === 'cmp') {
      const a = QBYID[spec.a], b = QBYID[spec.b];
      H.q = { type: 'cmp', id: a.id + '~' + b.id, d: a.d, cat: b.cat, ref: a, tgt: b, v: b.v / a.v, e: b.e, n: `${b.n} vs. ${a.n}`, f: b.f };
      H.used.add(a.id); H.used.add(b.id);
      H.range = makeRatioRange(H.q.v);
    } else {
      H.q = Object.assign({ type: 'guess' }, QBYID[spec.id]);
      H.used.add(H.q.id);
      H.range = makeRange(H.q.v);
    }
    H.q.double = H.settings.app === 'size' && !!H.settings.bonus && H.total >= 5 && H.round % 5 === 0;
    H.banned = {};
    H.guesses = {}; H.reveal = null; H.phase = 'question';
    const ms = (rxDur || H.settings.time * 1000) + INTRO_MS;
    H.deadlineAt = Date.now() + ms;
    H.qStart = Date.now() + INTRO_MS;
    H.timer = setTimeout(endRound, ms + 300);
    publish();
  }

  function rankOf(players) {
    const sorted = players.slice().sort((a, b) => b.score - a.score);
    return Object.fromEntries(players.map(p => [p.pid, sorted.findIndex(x => x.score === p.score) + 1]));
  }

  function endQuizRound() {
    const before = rankOf(H.players);
    const total = H.settings.time * 1000;
    const res = [];
    for (const p of H.players) {
      const g = H.guesses[p.pid];
      if (!g) {
        const jl = !!(H.jok?.[p.pid] && p.joker);   // Joker ohne Treffer ist verloren
        if (jl) p.joker = false;
        if (p.online || jl) res.push({ pid: p.pid, o: null, tried: !!H.tries[p.pid], right: false, ms: null, base: 0, pts: 0, joker: jl ? 'lose' : null });
        continue;
      }
      const right = !g.wrong;
      const ms = clamp(g.t - H.qStart, 0, total);
      const base = right ? Math.round(1000 - 500 * ms / total) : 0;
      let pts = base, joker = null;
      if (g.joker && p.joker) { p.joker = false; joker = right ? 'win' : 'lose'; pts = right ? pts * 2 : 0; }
      res.push({ pid: p.pid, o: 1, right, ms, base, pts, joker, pick: g.pick, tried: true });
    }
    const rights = res.filter(r => r.right);
    if (rights.length) {
      const m = Math.min(...rights.map(r => r.ms));
      rights.filter(r => r.ms === m).forEach(r => { r.crown = true; r.pts += 100; });
    }
    roundExtras(res, r => r.right);
    for (const r of res) {
      const p = findP(r.pid);
      p.score += r.pts;
      if (r.crown) p.wins++;
      if (r.right) p.hits++;
    }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    for (const r of rights) if (!H.fast || r.ms < H.fast.ms) H.fast = { pid: r.pid, ms: r.ms, qid: H.q.id, type: 'quiz' };
    const rank = r => (r.right ? 0 : r.tried ? 1e7 : 2e7) + (r.right ? r.ms ?? 0 : 0);
    res.sort((x, y) => rank(x) - rank(y));
    H.reveal = { res };
    if (H.q.kind === 'music' || H.q.mc) Object.assign(H.reveal, { ans: H.q.ans, art: H.q.art || '', img: H.q.img || '' });
    H.phase = 'reveal';
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }

  function endRound() {
    if (H.phase !== 'question') return;
    clearTimeout(H.timer);
    if (H.q.type === 'quiz') return endQuizRound();
    if (H.q.type === 'geo') return endGeoRound();
    if (H.q.type === 'rx') return endRxRound();
    if (H.q.type === 'sn') return endSnRound();
    if (H.q.type === 'spy') return spyTimeout();
    if (H.q.type === 'draw') return drawTimeout();
    if (H.q.type === 'hit') return endHitRound();
    if (H.q.type === 'word') return endWordRound();
    if (H.q.type === 'mimic') return mimicAdvance();
    if (H.q.type === 'deep') return endDeepRound();
    if (H.q.type === 'hide') return H.q.step === 'hide' ? hideSeek() : endHideRound();
    if (H.q.type === 'bomb') return endBombRound('stop');
    if (H.q.type === 'wolf') return wolfTimeout();
    if (H.q.type === 'bluff') return bluffTimeout();
    const a = H.q.v;
    const before = rankOf(H.players);
    const res = [];
    for (const p of H.players) {
      const g = H.guesses[p.pid];
      if (!g) { if (p.online) res.push({ pid: p.pid, v: null, err: 99, base: 0, pts: 0 }); continue; }
      const err = Math.abs(Math.log10(g.v / a));
      // Price Clash wertet strenger: 20 % daneben ≈ 800, doppelt so teuer ≈ 250
      const base = Math.round(1000 * Math.max(0, 1 - err * (H.settings.app === 'price' ? 2.5 : 1)));
      const hit = err <= HIT;
      let pts = base + (hit ? 150 : 0);
      let joker = null;
      if (g.joker && p.joker) {
        p.joker = false;
        joker = base >= JOKER_MIN ? 'win' : 'lose';
        pts = joker === 'win' ? pts * 2 : 0;
      }
      res.push({ pid: p.pid, v: g.v, err, base, hit, pts, joker, locked: g.locked });
    }
    const valid = res.filter(r => r.v != null);
    if (valid.length > 1) {
      const m = Math.min(...valid.map(r => r.err));
      valid.filter(r => r.err === m).forEach(r => { r.crown = true; r.pts += 100; });
    }
    roundExtras(res, r => r.base >= 700);
    for (const r of res) {
      const p = findP(r.pid);
      p.score += r.pts;
      if (r.crown) p.wins++;
      if (r.hit) p.hits++;
    }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    for (const r of valid) {
      const info = { pid: r.pid, err: r.err, v: r.v, a, qid: H.q.id, type: H.q.type, e: H.q.e, u: H.q.u };
      if (!H.best || r.err < H.best.err) H.best = info;
      if (!H.worst || r.err > H.worst.err) H.worst = info;
    }
    res.sort((x, y) => x.err - y.err);
    H.reveal = { a, f: H.q.f, res };
    if (H.q.type === 'cmp') Object.assign(H.reveal, { refV: H.q.ref.v, tgtV: H.q.tgt.v });
    H.phase = 'reveal';
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }

  function advance() {
    clearTimeout(H.timer);
    if (H.phase === 'question') return endRound();
    if (H.round >= H.total) finish(); else nextRound();
  }

  function finish() {
    clearTimeout(H.timer);
    H.phase = 'final'; H.deadlineAt = 0;
    const victim = H.players.slice().sort((a, b) => (b.bannedN || 0) - (a.bannedN || 0))[0];
    H.final = { best: H.best, worst: H.worst, fast: H.fast, geoBest: H.geoBest, geoWorst: H.geoWorst, rxBest: H.rxBest, snBest: H.snBest, jackpot: H.jackpot || null, spy: H.spyStats, hit: H.hitStats, draw: H.drawStats, word: H.wordStats, mimic: H.mimicStats, deep: H.deepStats, hide: H.hideStats, bomb: H.bombLog, wolf: H.wolfStats, bluff: H.bluffStats, streak: H.maxStreak,
      victim: victim && victim.bannedN ? { pid: victim.pid, n: victim.bannedN } : null };
    publish();
  }

  function toLobby() {
    clearTimeout(H.timer); clearTimeout(H.q?.hintT);
    H.phase = 'lobby'; H.q = null; H.reveal = null; H.final = null; H.deadlineAt = 0; H.round = 0;
    H.players = H.players.filter(p => p.online);
    H.players.forEach(p => Object.assign(p, { score: 0, joker: true, wins: 0, hits: 0 }));
    resetExtras();
    publish();
  }

  function publicState() {
    return {
      code: H.code, phase: H.phase, settings: H.settings, round: H.round, total: H.total, gid: H.gid || 0,
      players: H.players.map(({ pid, name, avatar, color, score, online, host, joker, wins, hits, bans, streak, team }) => ({ pid, name, avatar, color, score, online, host, joker, wins, hits, bans: bans || 0, streak: streak || 0, team: H.settings.teams && team != null ? team : null })),
      banned: H.phase === 'question' || H.phase === 'reveal' ? H.banned || {} : {},
      dbl: !!(H.q && H.q.double && H.phase !== 'lobby'),
      ttot: H.phase === 'question' && (H.q?.type === 'spy' || H.q?.type === 'draw' || H.q?.type === 'mimic' || H.q?.type === 'hide' || H.q?.type === 'bomb' || H.q?.type === 'wolf' || H.q?.type === 'bluff') ? H.ttot || 0 : 0,
      q: H.q && H.phase !== 'lobby' ? (H.q.type === 'spy' ? spyPublic(H.q) : H.q.type === 'draw' ? drawPublic(H.q) : H.q.type === 'hit' ? hitPublic(H.q) : H.q.type === 'word' ? wordPublic(H.q) : H.q.type === 'mimic' ? mimicPublic(H.q) : H.q.type === 'deep' ? deepPublic(H.q) : H.q.type === 'hide' ? hidePublic(H.q) : H.q.type === 'bomb' ? bombPublic(H.q) : H.q.type === 'wolf' ? wolfPublic(H.q) : H.q.type === 'bluff' ? bluffPublic(H.q) : H.q.type === 'geo' ? { type: 'geo', id: H.q.id, i: H.q.i } : H.q.type === 'rx' || H.q.type === 'sn' ? { type: H.q.type, id: H.q.id, g: H.q.g, seed: H.q.seed } : H.q.type === 'num'
        ? { type: 'num', id: H.q.id, e: H.q.e, n: H.q.n, p: H.q.p, cat: H.q.cat, u: H.q.u, lo: H.range.lo, hi: H.range.hi }
        : H.q.type === 'quiz'
        ? { type: 'quiz', id: H.q.id, cat: H.q.cat, kind: H.q.kind, opts: H.q.opts, audio: H.q.audio, mc: !!H.q.mc, img: H.q.img || '' }
        : H.q.type === 'cmp'
        ? { type: 'cmp', id: H.q.id, d: H.q.d, cat: H.q.cat, e: H.q.e, n: H.q.n, lo: H.range.lo, hi: H.range.hi,
          ref: { id: H.q.ref.id, e: H.q.ref.e, n: H.q.ref.n }, tgt: { id: H.q.tgt.id, e: H.q.tgt.e, n: H.q.tgt.n } }
        : { type: 'guess', id: H.q.id, e: H.q.e, n: H.q.n, p: H.q.p, cat: H.q.cat, lo: H.range.lo, hi: H.range.hi }) : null,
      // Reflex Clash: wer schon fertig ist, bleibt bis zur Auflösung geheim (kein Häkchen, kein Ton)
      locked: H.phase === 'question' && H.q?.type !== 'rx' && !(H.q?.type === 'sn' && H.q.g === 'tunnel') ? Object.keys(H.guesses).filter(k => H.guesses[k].locked) : [],
      feed: H.q && H.q.type === 'quiz' && (H.phase === 'question' || H.phase === 'reveal') ? H.feed : null,
      reveal: H.phase === 'reveal' || H.phase === 'final' ? H.reveal : null,
      final: H.phase === 'final' ? H.final : null,
      remaining: H.deadlineAt ? Math.max(0, H.deadlineAt - Date.now()) : null,
    };
  }

  function sendTo(pid, msg) {
    if (pid === me.pid) return onClientMsg(msg);
    const c = conns.get(pid); try { if (c && c.open) c.send(msg); } catch { /* ignore */ }
  }

  function broadcast(msg) {
    for (const c of conns.values()) { try { if (c.open) c.send(msg); } catch { /* ignore */ } }
  }

  function publish() {
    const s = publicState();
    broadcast({ t: 'state', s });
    applyState(s);
  }

  // =====================================================================
  //  CLIENT
  // =====================================================================
  function joinRoom(code) {
    if (!saveProfile()) return;
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 5) { shake($('#codeIn')); toast(T('codeInvalid')); return; }
    teardown(true);
    leaving = false; role = 'client'; roomCode = code; joined = false;
    busy(T('connecting', { code }));
    peer = new Peer(peerOpts());
    let unavail = 0;
    const dial = () => {
      hostConn = peer.connect(PREFIX + code, { reliable: true, serialization: 'json' });
      const c = hostConn, mine = f => (...a) => { if (c === hostConn) f(...a); }; // Ereignisse eines abgebrochenen ersten Versuchs ignorieren
      c.on('open', mine(() => c.send({ t: 'hello', pid: me.pid, name: me.name, avatar: me.avatar, v: BUILD })));
      c.on('data', mine(onClientMsg));
      c.on('close', mine(onLost));
      c.on('error', mine(onLost));
    };
    peer.on('open', dial);
    peer.on('error', e => {
      if (e.type === 'peer-unavailable') {
        // Raum gerade nicht erreichbar: Ein Host-Handy meldet sich nach dem Zurückwechseln erst nach ein paar Sekunden wieder an
        if (!joined && unavail++ < 2) { busy(T('joinRetry', { code })); setTimeout(() => { if (!joined && role === 'client' && peer?.open) dial(); }, 3000); return; }
        joinFailed(T('roomNotFound', { code })); return;
      }
      if (!joined) joinFailed(T('connFail') + errDetail(e));
    });
    peer.on('disconnected', () => {
      if (leaving) return;
      setTimeout(() => { try { if (peer && !peer.destroyed && peer.disconnected) peer.reconnect(); } catch { /* ignore */ } }, 1500);
    });
    clearTimeout(joinTimer);
    // Antwortet der Host nicht (z. B. Host-Handy gerade im Hintergrund), nach 12 s ein zweiter Versuch, erst danach Fehler
    joinTimer = setTimeout(() => {
      if (joined || role !== 'client' || !peer || peer.destroyed) return;
      busy(T('joinRetry', { code }));
      try { hostConn?.close(); } catch { /* ignore */ }
      if (peer.open) dial();
      joinTimer = setTimeout(() => { if (!joined && role === 'client') joinFailed(T('timeout')); }, 15000);
    }, 12000);
  }

  function joinFailed(msg) {
    clearTimeout(joinTimer); joined = false; G = {};
    teardown(true);
    unbusy();
    S = null; role = null; mounted = '';
    render();
    overlay(T('joinFailTitle'), msg, [{ t: 'OK', primary: true }]);
  }

  function onClientMsg(d) {
    if (!d || typeof d !== 'object') return;
    switch (d.t) {
      case 'welcome': clearTimeout(joinTimer); joined = true; sess('sc_vr', ''); unbusy(); closeOverlay();
        try { history.replaceState(null, '', location.pathname + location.search + '#' + roomCode); } catch { /* file:// */ }   // Code bleibt beim Neuladen erhalten
        break;
      case 'state': applyState(d.s); break;
      case 'react': showReaction(d.pid, d.e); break;
      case 'chat': addChat(d.pid, d.text, d.ch); break;
      case 'chatLog': chatLogIn(d.log); break;
      case 'chatNo': chatNotice(T(d.code)); break;
      case 'banned': onBanned(d.by, d.target); break;
      case 'banNo': G.banSent = false; G.banAt = 0; toast('🚫 ' + T(d.code)); updateBanBar(); break;
      case 'tpins': geoTeamIn(d); break;
      case 'spyrole': spyRoleIn(d); break;
      case 'spyNo': spyNoIn(d); break;
      case 'drawsec': drawSecIn(d); break;
      case 'draw': drawMsgIn(d); break;
      case 'wordL': case 'wordOk': case 'wordNo': wordMsgIn(d); break;
      case 'mimicClip': mimicClipIn(d); break;
      case 'mimicMine': if (S?.q?.type === 'mimic' && S.q.id === d.id) { G.mimicRate = d.v; mimicRender(true); } break;
      case 'hitMine': if (S?.q?.type === 'hit' && S.q.id === d.id && S.round === d.r) { Object.assign(G, { hitPick: d.pick, aLocked: d.a, hitY: d.y, yLocked: d.yl }); hitUi(); } break;
      case 'deepMine': case 'deepOk': case 'deepNo': deepMsgIn(d); break;
      case 'hideMine': case 'hideFigs': case 'hideHit': case 'hideMiss': hideMsgIn(d); break;
      case 'bombsec': bombSecIn(d); break;
      case 'wolfsec': wolfSecIn(d); break;
      case 'bluffsec': bluffSecIn(d); break;
      case 'bluffart': bluffArtIn(d); break;
      case 'bluffNo': bluffNoIn(d); break;
      case 'drawClose': toast('🤏 ' + T('drawCloseYou')); Sound.beep(520, 0.12, 'triangle', 0.08); break;
      case 'reject':
        // Andere Spielversion: einmal frisch laden (am Cache vorbei) und automatisch wieder beitreten; hilft es nicht, ist der Host veraltet
        if (d.code === 'rejVersion' && sess('sc_vr') !== roomCode) { sess('sc_vr', roomCode); sess('sc_aj', roomCode); leaving = true; const q = new URLSearchParams(location.search); q.set('r', Date.now()); location.replace(`${location.pathname}?${q}#${roomCode}`); break; }
        joinFailed(d.code === 'rejVersion' ? T('rejVersionHost') : d.code ? T(d.code, { n: d.n }) : (d.reason || T('rejected'))); break;
      case 'kicked': {
        const code = roomCode;
        leaving = true; teardown(true); S = null; mounted = ''; afkWarn(0); render();
        if (d.why === 'afk') overlay(T('afkTitle'), T('afkText'), [{ t: T('rejoin'), primary: true, fn: () => joinRoom(code) }, { t: 'OK' }]);
        else overlay(T('kickedTitle'), T('kickedText'), [{ t: 'OK', primary: true }]);
        break;
      }
      case 'note': if (d.k === 'afkKickedOther' || d.k === 'kickedOther' || d.k === 'gameEnded') toast(T(d.k, { who: esc(String(d.who || '')) })); break;
      case 'bye': leaving = true; teardown(true); S = null; mounted = ''; render(); overlay(T('byeTitle'), T('byeText'), [{ t: 'OK', primary: true }]); break;
    }
  }

  function onLost() {
    if (leaving || role !== 'client') return;
    if (!S) return; // Fehler beim Beitritt wird separat behandelt
    const code = roomCode;
    overlay(T('lostTitle'), T('lostText'), [
      { t: T('reconnect'), primary: true, fn: () => joinRoom(code) },
      { t: T('toHome'), fn: () => leave(true) },
    ]);
  }

  function send(msg) {
    if (role === 'host') onHostMsg({ pid: me.pid, send() {} }, msg);
    else if (hostConn && hostConn.open) { try { hostConn.send(msg); } catch { /* ignore */ } }
  }

  function teardown(silent) {
    leaving = true;
    clearTimeout(joinTimer);
    if (H) clearTimeout(H.timer);
    if (role === 'host' && !silent) broadcast({ t: 'bye' });
    try { if (peer) peer.destroy(); } catch { /* ignore */ }
    peer = null; hostConn = null; conns.clear(); H = null;
  }

  function leave(force) {
    G = {};
    if (!force && role === 'host' && S && S.players.length > 1 && !confirm(T('confirmHostLeave'))) return;
    if (!force && role === 'client' && !confirm(T('confirmLeave'))) return;
    const wasHost = role === 'host';
    if (wasHost) broadcast({ t: 'bye' });
    const oldPeer = peer;
    leaving = true;
    clearTimeout(joinTimer);
    if (H) clearTimeout(H.timer);
    peer = null; hostConn = null; conns.clear(); H = null;
    setTimeout(() => { try { if (oldPeer) oldPeer.destroy(); } catch { /* ignore */ } }, wasHost ? 300 : 0);
    S = null; role = null; mounted = ''; roomCode = '';
    try { history.replaceState(null, '', location.pathname + location.search); } catch { /* ignore */ }
    closeOverlay();
    render();
  }

  // =====================================================================
  //  RENDERING
  // =====================================================================
  const app = () => $('#app');
  const myP = () => S && S.players.find(p => p.pid === me.pid);
  const isHost = () => role === 'host';
  const pById = pid => S.players.find(p => p.pid === pid);

  function applyState(s) {
    const prev = S;
    S = s;
    if (s.remaining != null) deadline = Date.now() + s.remaining;
    if (prev && prev.phase !== s.phase) {
      if (s.phase === 'question') Sound.start();
      if (s.phase === 'reveal') Sound.reveal();
      if (s.phase === 'final') Sound.win();
    } else if (!prev && s.phase === 'question') Sound.start();
    if (prev && s.phase === 'question' && prev.phase === 'question' && s.locked.length > prev.locked.length) Sound.pop();
    render();
  }

  // Farbwelt je Spiel (body.geo-app, body.hit-app, …)
  const appTheme = app => APPS.forEach(a => document.body.classList.toggle(`${a}-app`, a === app && a !== 'size'));
  function render() {
    updateHeader();
    mimicMicCheck();
    if (S?.phase !== 'question' && S?.phase !== 'reveal') mimicStopAll();
    if (!S) { stopMusic(); killMaps(); appTheme(me.app); if (mounted !== 'home') { mounted = 'home'; renderHome(); } return; }
    const key = S.phase + ':' + S.round;
    const fresh = key !== mounted;
    mounted = key;
    if (fresh && S.phase !== 'reveal' && !(S.phase === 'question' && S.q?.kind === 'music')) stopMusic();
    if (fresh) killMaps();
    // Neue Runde: nach oben scrollen, sonst bleibt man auf dem Handy dort, wo man in der Lobby war
    if (fresh && S.phase !== 'lobby' && (window.scrollY || 0) > 0) window.scrollTo(0, 0);
    appTheme(S.settings.app);
    ({ lobby: renderLobby, question: renderQuestion, reveal: renderReveal, final: renderFinal })[S.phase](fresh);
    $('#reactbar').hidden = false;
  }

  function updateHeader() {
    const inRoom = !!S;
    document.body.classList.toggle('inroom', inRoom);
    $('#roomChip').hidden = !inRoom;
    $('#leaveBtn').hidden = !inRoom;
    $('#playersBtn').hidden = !(inRoom && role === 'host' && S.phase !== 'lobby');
    $('#endBtn').hidden = !(inRoom && role === 'host' && S.phase !== 'lobby');
    $('#endBtn').title = T('endGame');
    $('#playersBtn').title = T('pmTitle');
    $('#reactbar').hidden = !inRoom;
    $('#chatLbl').textContent = T('chatBtn'); chatPhase();
    if (!inRoom && (chat.log.length || chat.open)) resetChat();
    if (inRoom) $('#roomCode').textContent = S.code;
    $('#muteBtn').textContent = Sound.muted || !Sound.vol ? '🔇' : Sound.vol < 0.4 ? '🔈' : Sound.vol < 0.75 ? '🔉' : '🔊';
    $('#muteBtn').title = T('mute');
    $('#leaveBtn').title = T('leave');
    $('#roomChip').title = T('copyInvite');
    $('#roomLabel').textContent = T('room');
    $('#langBtn').textContent = T('other');
    // Kopfzeile zeigt immer den Namen der Seite; welches Spiel läuft, steht in Lobby und Spielleiste
    $('#logo').innerHTML = `<span class="mark">🎮</span><span>EKİP <b>OYUN ODASI</b></span>`;
    document.title = S ? `${appName(curApp()).replace(/\b\w+/g, w => w[0] + w.slice(1).toLowerCase())} · Ekip Oyun Odası` : 'Ekip Oyun Odası';
    $('#langBtn').title = T('switchTitle');
  }

  // ---------- Startseite ----------
  let homeSeen = false;  // beim ersten Öffnen nicht an der Spieleauswahl vorbeispringen
  function renderHome() {
    const hashCode = (location.hash || '').replace('#', '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    app().innerHTML = `
      <section class="screen home">
        <div class="hero">
          <div class="logo-big site"><span class="l1">EKİP</span> <span class="l2">OYUN ODASI</span></div>
          <p class="tagline">${T('siteTagline', { n: APPS.length })}</p>
        </div>
        <div class="apps">
          ${APPS.map(a => `<button class="appcard ${a} ${me.app === a ? 'on' : ''}" data-app="${a}">
            <span class="ai">${APP_UI[a][0]}</span>
            <span class="at"><b>${appName(a)}</b><small>${T('apps')[a]}</small></span>
            ${NEW_APPS.includes(a) ? `<em>${T('isNew')}</em>` : ''}</button>`).join('')}
        </div>
        <div class="card apppick">
          <div class="apppick-h"><span>${APP_UI[me.app][0]}</span><b>${appName(me.app)}</b></div>
          <p class="tagline">${T({ size: 'tagline', geo: 'geoTagline', reflex: 'rxTagline', spy: 'spyTagline', hit: 'hitTagline', draw: 'drawTagline', word: 'wordTagline', price: 'priceTagline', mimic: 'mimicTagline', deep: 'deepTagline', sense: 'snTagline', hide: 'hideTagline', bomb: 'bombTagline', wolf: 'wolfTagline', bluff: 'bluffTagline' }[me.app])}</p>
        </div>
        <div class="card home-card">
          <div class="field">
            <label for="nameIn">${T('yourName')}</label>
            <input id="nameIn" maxlength="16" autocomplete="off" placeholder="${T('namePh')}" value="${esc(me.name)}">
          </div>
          <div class="field">
            <label>${T('yourAvatar')}</label>
            <div class="avatars">${AVATARS.map(a => `<button class="av ${a === me.avatar ? 'sel' : ''}" data-av="${a}">${a}</button>`).join('')}</div>
          </div>
          <div class="split">
            <div class="pane ${hashCode ? '' : 'hl'}">
              <h3>${T('newGame')}</h3>
              <p>${T('newGameText')}</p>
              <button id="createBtn" class="btn ${hashCode ? '' : 'primary'} wide">${T('createRoom')}</button>
            </div>
            <div class="pane ${hashCode ? 'hl' : ''}">
              <h3>${T('joinTitle')}</h3>
              <div class="joinrow">
                <input id="codeIn" class="code-input" maxlength="5" placeholder="${T('codePh')}" autocomplete="off" value="${esc(hashCode)}">
                <button id="joinBtn" class="btn ${hashCode ? 'primary' : ''}">${T('joinBtn')}</button>
              </div>
            </div>
          </div>
        </div>
        <div class="how">
          <div><span>1</span>${T('how1')}</div>
          <div><span>2</span>${T('how2')}</div>
          <div><span>3</span>${T('how3')}</div>
        </div>
      </section>`;
    $$('[data-app]').forEach(b => b.onclick = () => {
      const inp = $('#nameIn'); if (inp) me.name = inp.value.replace(/\s+/g, ' ').trim().slice(0, 16);
      me.app = b.dataset.app; store.set('app', me.app); Sound.pop(); mounted = ''; render();
    });
    $$('.av').forEach(b => b.onclick = () => { me.avatar = b.dataset.av; store.set('avatar', me.avatar); $$('.av').forEach(x => x.classList.toggle('sel', x === b)); Sound.pop(); });
    $('#createBtn').onclick = createRoom;
    $('#joinBtn').onclick = () => joinRoom($('#codeIn').value);
    $('#codeIn').oninput = e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); };
    $('#codeIn').onkeydown = e => { if (e.key === 'Enter') joinRoom(e.target.value); };
    $('#nameIn').onkeydown = e => { if (e.key === 'Enter') (hashCode ? joinRoom($('#codeIn').value) : createRoom()); };
    (me.name ? (hashCode ? $('#joinBtn') : $('#createBtn')) : $('#nameIn')).focus({ preventScroll: !homeSeen && !hashCode });
    homeSeen = true;
  }

  function saveProfile() {
    const inp = $('#nameIn');
    if (inp) me.name = inp.value.replace(/\s+/g, ' ').trim().slice(0, 16);
    if (!me.name) { if (inp) { shake(inp); inp.focus(); } toast(T('nameFirst')); return false; }
    store.set('name', me.name);
    return true;
  }

  // ---------- Lobby ----------
  function inviteLink() {
    if (!/^https?:/.test(location.protocol)) return '';
    return location.origin + location.pathname + location.search + '#' + S.code;
  }

  const seenSlots = new Set();
  function renderLobby(fresh) {
    const host = isHost();
    const st = S.settings;
    const link = inviteLink();
    const slots = [];
    for (let i = 0; i < MAX_PLAYERS; i++) {
      const p = S.players[i];
      slots.push(p ? `
        <div class="pslot ${seenSlots.has(p.pid) ? 'seen' : ''}" style="--pc:${p.color}">
          <div class="pav">${p.avatar}</div>
          <div class="pname">${st.teams && p.team != null ? `${TEAMS[p.team].e} ` : ''}${esc(p.name)}${p.pid === me.pid ? ` <em>${T('you')}</em>` : ''}</div>
          ${p.host ? '<div class="badge">HOST</div>' : ''}
          ${host && !p.host ? `<button class="kick" data-kick="${esc(p.pid)}" title="${T('kick')}">✕</button>` : ''}
        </div>` : `<div class="pslot empty"><div class="pav">＋</div><div class="pname">${T('free')}</div></div>`);
    }
    const seg = (key, opts, label) => `
      <div class="setting">
        <div class="slabel">${label}</div>
        <div class="seg">${opts.map(([v, t]) => `<button class="${st[key] === v ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="${key}" data-val="${v}">${t}</button>`).join('')}</div>
      </div>`;
    const catCount = c => window.QUESTIONS.filter(q => c === 'all' || q.cat === c).length;
    const qcatCount = c => QUIZ.filter(q => c === 'all' || q.cat === c).length;
    const ncatCount = c => (NUMQ.filter(q => (c === 'all' ? NCATS[q.cat] : q.cat === c)).length);
    const pcatCount = c => (NUMQ.filter(q => (c === 'all' ? PCATS[q.cat] : q.cat === c)).length);
    const isOn = (sel, k) => (k === 'all' ? !sel.length : sel.includes(k));
    const catBtns = (key, DEF, sel, name, count) => Object.entries(DEF).map(([k, c]) =>
      `<button class="${isOn(sel, k) ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="${key}" data-val="${k}"><span>${c.e}</span>${name(k)}<small>${T('nQuestions', { n: (n => (n === Infinity ? '∞' : n))(k === 'all' && sel.length ? sel.reduce((a, x) => a + count(x), 0) : count(k)) })}</small></button>`).join('');
    const geo = st.app === 'geo';
    const appSwitch = `
            <div class="setting">
              <div class="slabel">${T('chooseGame')}</div>
              <div class="seg apps-seg">${APPS.map(a => `<button class="${st.app === a ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="app" data-val="${a}">${APP_UI[a][0]} ${APP_UI[a][1]}</button>`).join('')}</div>
            </div>`;
    const teamSeg = seg('teams', [[0, T('off')], [2, '2'], [3, '3'], [4, '4']], T('teamMode'));
    const geoSettings = `
            ${teamSeg}
            ${seg('rounds', [[3, '3'], [5, '5'], [10, '10']], T('rounds'))}
            ${seg('time', [[60, '1 min'], [120, '2 min'], [180, '3 min'], [300, '5 min']], T('time'))}
            <div class="setting">
              <div class="slabel">${T('geoRegion')}</div>
              <div class="cats">${geoRegions().map(r => `<button class="${(st.region || 'world') === r ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="region" data-val="${r}"><span>${GEO_REGIONS[r]}</span>${T('geoRegions')[r]}<small>${T('geoSpots', { n: geoPool(r).length })}</small></button>`).join('')}</div>
            </div>`;
    const rxSettings = `
            ${seg('rounds', [[5, '5'], [7, '7'], [10, '10'], [15, '15']], T('rounds'))}
            ${teamSeg}
            <div class="setting">
              <div class="slabel">${T('rxPick')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${catBtns('rxg', RXDEF, st.rxg || [], k => (k === 'all' ? T('rxAll') : rxName(k)), k => (k === 'all' ? RX_KEYS.length : 1)).replace(/<small>[^<]*<\/small>/g, '')}</div>
            </div>`;
    const senseSettings = `
            ${seg('rounds', [[5, '5'], [7, '7'], [10, '10'], [16, '16']], T('rounds'))}
            ${teamSeg}
            <div class="setting">
              <div class="slabel">${T('snPick')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${catBtns('sng', SNDEF, st.sng || [], k => (k === 'all' ? T('rxAll') : snName(k)), () => 1).replace(/<small>[^<]*<\/small>/g, '')}</div>
            </div>`;
    const spyTotal = Object.values(SPYW).reduce((a, c) => a + c.w.length, 0);
    const spyNow = spyCount(st.spies, S.players.length), spyShort = S.players.length >= SPY_MIN && (st.spies || 1) > spyNow;
    const spySettings = `
            ${seg('rounds', [[3, '3'], [5, '5'], [8, '8'], [10, '10']], T('rounds'))}
            ${seg('time', [[20, '20 s'], [30, '30 s'], [45, '45 s']], T('spyClueTime'))}
            ${seg('spypass', [[1, '1×'], [2, '2×']], T('spyPasses'))}
            ${seg('spies', [[1, '1'], [2, '2'], [3, '3']], `${T('spyNum')} <em class="smuted ${spyShort ? 'spywarn' : ''}">${spyShort ? T('spyCap', { p: S.players.length, n: spyNow }) : T('spyNumHint')}</em>`)}
            <div class="setting">
              <div class="slabel">${T('spyWords')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${Object.entries(SPYCATS).map(([k, c]) => `<button class="${isOn(st.spycat || [], k) ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="spycat" data-val="${k}"><span>${c.e}</span>${k === 'all' ? T('spyAllCats') : esc(spyCatName(k))}<small>${T('spyNWords', { n: k === 'all' ? spyTotal : SPYW[k].w.length })}</small></button>`).join('')}</div>
            </div>`;
    const hitN = c => hitPool(c === 'all' ? allKeys(HITCATS) : [c]).length;
    const hitSettings = `
            ${seg('rounds', [[5, '5'], [10, '10'], [15, '15'], [20, '20'], [30, '30'], [40, '40'], [50, '50'], [100, '100']], T('rounds'))}
            ${seg('time', [[15, '15 s'], [25, '25 s'], [40, '40 s']], T('time'))}
            ${teamSeg}
            <div class="setting">
              <div class="slabel">${T('hitSongs')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${Object.entries(HITCATS).map(([k, c]) => `<button class="${isOn(st.hitcat || [], k) ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="hitcat" data-val="${k}"><span>${c.e}</span>${k === 'all' ? T('hitAll') : esc(qcatName(k))}<small>${T('hitNSongs', { n: hitN(k) })}</small></button>`).join('')}</div>
            </div>`;
    const drawTotal = Object.values(DRAWW).reduce((a, c) => a + c.w.length, 0);
    const drawSettings = `
            ${seg('drawpass', [[1, '1×'], [2, '2×'], [3, '3×']], T('drawPasses'))}
            ${seg('time', [[60, '60 s'], [80, '80 s'], [100, '100 s'], [120, '120 s']], T('drawTimeL'))}
            <div class="setting">
              <div class="slabel">${T('drawWords')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${Object.entries(DRAWCATS).map(([k, c]) => `<button class="${isOn(st.drawcat || [], k) ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="drawcat" data-val="${k}"><span>${c.e}</span>${k === 'all' ? T('spyAllCats') : esc(drawCatName(k))}<small>${T('spyNWords', { n: k === 'all' ? drawTotal : DRAWW[k].w.length })}</small></button>`).join('')}</div>
            </div>`;
    const hideSettings = `
            ${seg('rounds', [[2, '2'], [4, '4'], [6, '6'], [10, '10']], T('rounds'))}
            ${seg('time', [[45, '45 s'], [75, '75 s'], [120, '120 s']], T('hideTime'))}
            ${seg('hidelvl', [[0, T('lvlEasy')], [1, T('lvlNormal')], [2, T('lvlHard')]], T('hideLvl'))}
            ${teamSeg}`;
    const wolfNow = wolfCount(st.wolves, S.players.length), wolfShort = S.players.length >= WOLF_MIN && (st.wolves || 1) > wolfNow;
    const wolfSettings = `
            ${seg('wolves', [[1, '1 🐺'], [2, '2 🐺'], [3, '3 🐺']], `${T('wolfNum')} <em class="smuted ${wolfShort ? 'spywarn' : ''}">${wolfShort ? T('wolfCap', { p: S.players.length, n: wolfNow }) : T('wolfNumHint')}</em>`)}
            <div class="setting">
              <div class="slabel">${T('wolfSpecial')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${WF_SPECIAL.map(r => `<button class="${(st.wolfroles || []).includes(r) ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="wolfroles" data-val="${r}"><span>${WF_E[r]}</span>${wfRole(r)}<small>${T('wolfShortDesc')[r]}</small></button>`).join('')}</div>
            </div>
            ${seg('time', [[60, '1'], [120, '2'], [180, '3'], [300, '5']], T('wolfTimeL'))}
            ${seg('wolfn1', [[0, T('wolfN1a')], [1, T('wolfN1b')]], T('wolfN1'))}
            ${seg('rounds', [[1, '1'], [2, '2'], [3, '3'], [5, '5']], T('wolfRounds'))}`;
    const bluffSettings = `
            <div class="setting">
              <div class="slabel">${T('bluffLang')}</div>
              <div class="seg">${['tr', 'de'].map(l => `<button class="${(st.blufflang || 'tr') === l ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="blufflang" data-val="${l}">${l === 'tr' ? '🇹🇷 Türkçe' : '🇩🇪 Deutsch'}</button>`).join('')}</div>
            </div>
            ${seg('rounds', [[1, '1'], [2, '2'], [3, '3']], T('bluffRounds'))}
            ${seg('time', [[60, '60 s'], [90, '90 s'], [120, '2 min'], [180, '3 min']], T('drawTimeL'))}`;
    const bombSettings = `
            ${seg('rounds', [[2, '2'], [4, '4'], [6, '6'], [10, '10']], T('bombRounds'))}
            ${seg('bomblvl', BOMB_MODS.map((n, i) => [i, `${T(['lvlEasy', 'lvlNormal', 'lvlHard'][i])} <small>${T('bombN', { n })}</small>`]), T('bombLvl'))}
            ${seg('time', [[180, '3 min'], [240, '4 min'], [300, '5 min'], [420, '7 min']], T('bombTimeL'))}`;
    const deepSettings = `
            <div class="setting">
              <div class="slabel">${T('deepLang')}</div>
              <div class="seg">${['tr', 'de'].map(l => `<button class="${(st.deeplang || 'tr') === l ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="deeplang" data-val="${l}">${l === 'tr' ? '🇹🇷 Türkçe' : '🇩🇪 Deutsch'}</button>`).join('')}</div>
            </div>
            ${seg('rounds', [[5, '5'], [7, '7'], [10, '10'], [15, '15'], [20, '20']], T('rounds'))}
            ${seg('time', [[20, '20 s'], [25, '25 s'], [40, '40 s'], [60, '60 s']], T('time'))}
            ${seg('deepscore', [[0, T('deepScoreBest')], [1, T('deepScoreAll')]], T('deepScore'))}
            <div class="setting">
              <div class="slabel">${T('deepTopic')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${Object.entries(DEEPCATS).map(([k, c]) => `<button class="${isOn(st.deepcat || [], k) ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="deepcat" data-val="${k}"><span>${c.e}</span>${deepCatName(k)}<small>${T('deepNQ', { n: deepCount(k) })}</small></button>`).join('')}</div>
            </div>`;
    const mimicSettings = `
            ${seg('mimicpass', [[1, '1×'], [2, '2×'], [3, '3×']], T('mimicPasses'))}
            ${seg('time', [[45, '45 s'], [60, '60 s'], [90, '90 s']], T('mimicTime'))}
            ${seg('mimicmode', [[0, '🎵 ' + T('memeMode0')], [1, '🎬 ' + T('memeMode1')], [2, '🎲 ' + T('memeMode2')]], T('memeMode'))}
            ${st.mimicmode ? `<div class="setting">
              <div class="slabel">${T('memeCats')} <em class="smuted">${T('memeExtra')}</em></div>
              <div class="cats">${Object.entries(MEMECATS).map(([k, c]) => `<button class="${isOn(st.memecat || [], k) ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="memecat" data-val="${k}"><span>${c.e}</span>${T('memeCatN')[k]}<small>${T('memeN', { n: memePool(k === 'all' ? allKeys(MEMECATS) : [k]).length })}</small></button>`).join('')}</div>
            </div>` : ''}
            <div class="setting" ${st.mimicmode === 1 ? 'hidden' : ''}>
              <div class="slabel">${T('hitSongs')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${Object.entries(HITCATS).map(([k, c]) => `<button class="${isOn(st.mimiccat || [], k) ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="mimiccat" data-val="${k}"><span>${c.e}</span>${k === 'all' ? T('hitAll') : esc(qcatName(k))}<small>${T('hitNSongs', { n: mimicPool(k === 'all' ? allKeys(HITCATS) : [k]).length })}</small></button>`).join('')}</div>
            </div>`;
    const priceSettings = `
            ${seg('rounds', [[5, '5'], [10, '10'], [15, '15'], [20, '20'], [30, '30']], T('rounds'))}
            ${seg('time', [[15, '15 s'], [25, '25 s'], [40, '40 s']], T('time'))}
            ${teamSeg}
            ${seg('bans', [[1, '🚫 ' + T('on')], [0, T('off')]], T('setBans'))}
            <div class="setting">
              <div class="slabel">${T('category')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${catBtns('pcat', PCATS, st.pcat || [], ncatName, pcatCount)}</div>
            </div>`;
    const wordSettings = `
            <div class="setting">
              <div class="slabel">${T('wordLang')}</div>
              <div class="seg">${wordLangs().map(l => `<button class="${(st.wordlang || 'tr') === l ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="wordlang" data-val="${l}">${l === 'tr' ? '🇹🇷 Türkçe' : '🇩🇪 Deutsch'} <small>${T('wordNWords', { n: WORDW[l].length })}</small></button>`).join('')}</div>
            </div>
            ${seg('rounds', [[7, '7'], [14, '14'], [21, '21']], T('wordRounds'))}
            ${seg('time', [[30, '30 s'], [45, '45 s'], [60, '60 s']], T('wordTime'))}
            ${teamSeg}`;
    const catBlock = st.mode === 'num' ? catBtns('ncat', NCATS, st.ncat, ncatName, ncatCount)
      : st.mode === 'quiz' ? catBtns('qcat', QCATS, st.qcat, qcatName, qcatCount)
      : catBtns('cat', CATS, st.cat, catName, catCount);
    app().innerHTML = `
      <section class="screen lobby ${fresh ? '' : 'noanim'}">
        <div class="lobby-grid">
          <div class="card invite">
            <div class="kicker">${T('roomCode')}</div>
            <div class="bigcode" id="bigCode">${esc(S.code)}</div>
            <div class="invite-actions">
              <button class="btn" id="copyCode">${T('copyCode')}</button>
              ${link ? `<button class="btn" id="copyLink">${T('copyLink')}</button>` : ''}
            </div>
            <p class="hint">${link ? T('hintLink') : T('hintFile')}</p>
          </div>
          <div class="card players">
            <div class="card-head"><h3>${T('players')}</h3><span class="count">${S.players.length}/${MAX_PLAYERS}</span></div>
            <div class="pgrid">${slots.join('')}</div>
          </div>
          ${st.teams ? `<div class="card teamcard">
            <div class="card-head"><h3>${T('teamsTitle')}</h3>${host ? `<button class="btn" id="teamShuffle">🎲 ${T('teamShuffle')}</button>` : ''}</div>
            <div class="tgrid">${Array.from({ length: st.teams }, (_, i) => {
              const mem = S.players.filter(p => p.team === i), mine = myP()?.team === i;
              return `<div class="tbox ${mine ? 'mine' : ''}" style="--tc:${TEAMS[i].c}">
                <div class="thead"><span>${TEAMS[i].e}</span><b>${esc(teamName(i))}</b><small>${mem.length}</small></div>
                <div class="tmem">${mem.map(p => `<span class="tchip">${p.avatar} ${esc(p.name)}</span>`).join('') || `<em>${T('teamEmpty')}</em>`}</div>
                ${mine ? '' : `<button class="btn tjoin" data-team="${i}">${T('teamJoin')}</button>`}
              </div>`;
            }).join('')}</div>
            <p class="hint">${T('teamHint')}</p>
          </div>` : ''}
          ${mimicRecList()}
          <div class="card settings">
            <div class="card-head"><h3>${T('settings')}</h3>${host ? '' : `<span class="count">${T('hostOnly')}</span>`}</div>
            ${appSwitch}
            ${st.app === 'spy' ? spySettings : st.app === 'reflex' ? rxSettings : st.app === 'hit' ? hitSettings : st.app === 'draw' ? drawSettings : st.app === 'word' ? wordSettings : st.app === 'price' ? priceSettings : st.app === 'mimic' ? mimicSettings : st.app === 'deep' ? deepSettings : st.app === 'sense' ? senseSettings : st.app === 'hide' ? hideSettings : st.app === 'bomb' ? bombSettings : st.app === 'wolf' ? wolfSettings : st.app === 'bluff' ? bluffSettings : geo ? geoSettings : `<div class="setting">
              <div class="slabel">${T('mode')}</div>
              <div class="cats modes">${Object.entries(MODES).map(([k, m]) => `<button class="${st.mode === k ? 'on' : ''}" ${host ? '' : 'disabled'} data-set="mode" data-val="${k}"><span>${m.e}</span>${T('modes')[k][0]}<small>${T('modes')[k][1]}</small></button>`).join('')}</div>
            </div>
            ${seg('rounds', [[5, '5'], [10, '10'], [15, '15'], [20, '20'], [30, '30'], [40, '40'], [50, '50'], [100, '100']], T('rounds'))}
            ${seg('time', [[15, '15 s'], [25, '25 s'], [40, '40 s'], [60, '60 s']], T('time'))}
            ${teamSeg}
            <div class="duo">
              ${seg('bans', [[1, '🚫 ' + T('on')], [0, T('off')]], T('setBans'))}
              ${seg('bonus', [[1, '⭐🔥 ' + T('on')], [0, T('off')]], T('setBonus'))}
            </div>
            <div class="setting">
              <div class="slabel">${T('category')} <em class="smuted">${T('multiHint')}</em></div>
              <div class="cats">${catBlock}</div>
            </div>
            ${host && st.mode === 'quiz' && pickedCats(st.qcat, QCATS).some(c => QCATS[c].mc) ? `<div class="setting tmdbrow">
              <div class="slabel">🎬 ${T('tmdbLabel')} <em class="smuted">${T('tmdbOpt')}</em></div>
              <input id="tmdbIn" class="tmdbin" type="password" autocomplete="off" spellcheck="false" placeholder="${T('tmdbPh')}" value="${esc(tmdbKey())}">
              <small class="hint">${tmdbKey() ? '✅ ' + T('tmdbOn') : T('tmdbHelp')}</small>
            </div>` : ''}`}
          </div>
          <div class="card rules">
            <h3>${T('rulesTitle')}</h3>
            <ul>${T({ spy: 'spyRules', reflex: 'rxRules', geo: 'geoRules', hit: 'hitRules', draw: 'drawRules', word: 'wordRules', price: 'priceRules', mimic: 'mimicRules', deep: 'deepRules', sense: 'snRules', hide: 'hideRules', bomb: 'bombRules', wolf: 'wolfRules', bluff: 'bluffRules' }[st.app] || 'rules').map(r => `<li>${r}</li>`).join('')}</ul>
          </div>
        </div>
        <div class="lobby-cta">
          ${host
            ? `<button class="btn primary huge" id="startBtn">${T('start')}</button><div class="hint">${st.app === 'bluff' && S.players.length < BLUFF_MIN ? T('bluffMin', { n: BLUFF_MIN }) : st.app === 'wolf' && S.players.length < WOLF_MIN ? T('wolfMin', { n: WOLF_MIN }) : st.app === 'spy' && S.players.length < SPY_MIN ? T('spyMin', { n: SPY_MIN }) : (st.app === 'draw' || st.app === 'mimic') && S.players.length < DRAW_MIN ? T('drawMin').replace('Draw Clash', st.app === 'mimic' ? 'Mimic Clash' : 'Draw Clash') : S.players.length < 2 ? T('alone') : T('allThere')}</div>`
            : `<div class="waiting"><span class="dots"><i></i><i></i><i></i></span> ${T('waitHost')}</div>`}
        </div>
      </section>`;
    S.players.forEach(p => seenSlots.add(p.pid));
    const tk = $('#tmdbIn');
    if (tk) tk.onchange = () => { store.set('tmdb', tk.value.trim()); for (const k in sceneCache) delete sceneCache[k]; toast(tk.value.trim() ? '🎬 ' + T('tmdbOn') : T('tmdbOff')); mounted = ''; render(); };
    $('#copyCode').onclick = () => copy(S.code, T('codeCopied'));
    if (link) $('#copyLink').onclick = () => copy(link, T('linkCopied'));
    if (host) {
      $$('[data-set]').forEach(b => b.onclick = () => {
        const k = b.dataset.set;
        const DEF = { cat: CATS, qcat: QCATS, ncat: NCATS, rxg: RXDEF, sng: SNDEF, spycat: SPYCATS, hitcat: HITCATS, drawcat: DRAWCATS, pcat: PCATS, mimiccat: HITCATS, memecat: MEMECATS, deepcat: DEEPCATS }[k];
        if (DEF) {
          // Mehrfachauswahl: antippen schaltet um, „Alles gemischt“ setzt zurück
          const val = b.dataset.val;
          let sel = (H.settings[k] || []).slice();
          if (val === 'all') sel = [];
          else sel = sel.includes(val) ? sel.filter(x => x !== val) : [...sel, val];
          if (sel.length >= allKeys(DEF).length) sel = [];
          H.settings[k] = sel;
        } else if (k === 'wolfroles') { const v = b.dataset.val, cur = H.settings.wolfroles || []; H.settings.wolfroles = cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v];
        } else if (k === 'app') Object.assign(H.settings, APP_DEF[b.dataset.val]);
        else H.settings[k] = k === 'mode' || k === 'region' || k === 'wordlang' || k === 'deeplang' || k === 'blufflang' ? b.dataset.val : +b.dataset.val;
        if (k === 'teams') { if (H.settings.teams && !H.players.some(p => p.team != null && p.team < H.settings.teams)) teamShuffle(); else teamFill(); }
        Sound.pop(); publish();
      });
      $$('[data-kick]').forEach(b => b.onclick = () => kickPlayer(b.dataset.kick, 'host'));
      $('#startBtn').onclick = startGame;
      if ($('#teamShuffle')) $('#teamShuffle').onclick = () => { teamShuffle(); Sound.pop(); publish(); };
    }
    $$('[data-team]').forEach(b => b.onclick = () => { send({ t: 'team', team: +b.dataset.team }); Sound.pop(); });
  }

  // ---------- Frage ----------
  function posToVal(pos) { const q = S.q; return q.lo * Math.pow(q.hi / q.lo, pos / 1000); }
  function valToPos(v) { const q = S.q; return clamp(Math.log(v / q.lo) / Math.log(q.hi / q.lo) * 1000, 0, 1000); }

  function questionShell(q, body, kicker, keep) {
    const isQuiz = q.type === 'quiz';
    const cat = (isQuiz ? QCATS[q.cat] : isNum(q) ? NCATS[q.cat] || PCATS[q.cat] : CATS[q.cat]) || CATS.all;
    const label = q.type === 'cmp' ? `⚖️ ${T('cmpTitle')}` : `${cat.e} ${isQuiz ? qcatName(q.cat) : isNum(q) ? ncatName(q.cat) : catName(q.cat)}`;
    const introE = q.type === 'cmp' ? '⚖️' : isQuiz ? cat.e : q.e;
    return `
        <section class="screen game">
          <div class="gamebar">
            <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
            <div class="pill cat">${label}</div>
            ${S.dbl ? `<div class="pill dbl">⭐ ${T('dblShort')}</div>` : ''}
            ${timerHtml()}
          </div>
          <div class="banbar" id="banBar" hidden></div>
          ${kicker}
          <div class="card guess ${q.type}" id="guessCard">
            ${body}
            <div class="lockedmsg" id="lockedMsg" hidden></div>
          </div>
          <div class="lockstrip" id="lockstrip"></div>
          ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>${introE}</b>${q.type === 'cmp' ? `<em>${T('cmpTitle')}</em>` : isQuiz ? `<em>${qcatName(q.cat)}</em>` : ''}${S.dbl ? `<i class="dblbadge">⭐ ${T('dblRound')} ⭐</i>` : ''}</div></div>`}
        </section>`;
  }

  const lockControls = () => `
              <button id="jokerBtn" class="btn joker" title="${T(S.q.type === 'quiz' ? 'jokerTitleQuiz' : 'jokerTitle')}">${T('joker')}</button>
              <button id="lockBtn" class="btn primary lockbtn">${T('lock')} <kbd>Enter</kbd></button>`;

  function bindCommon() {
    if ($('#lockBtn')) $('#lockBtn').onclick = lockIn;
    $('#jokerBtn').onclick = () => { if (G.locked || !myP()?.joker) return; G.joker = !G.joker; Sound.pop(); updateGuessUi(); queueSend(true); };
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, INTRO_MS);
  }

  function mountGuess(q, keep) {
    if (!keep) G.cur = Math.sqrt(q.lo * q.hi);
    const tx = qtext(q.id);
    const ticks = [];
    const dec = Math.max(1, Math.round(Math.log10(q.hi / q.lo)));
    for (let k = 0; k <= dec; k++) ticks.push(`<span style="left:${k / dec * 100}%">${fmtQ(q, q.lo * Math.pow(10, k), 1, true)}</span>`);
    app().innerHTML = questionShell(q, `
            ${numPhoto(q.id)}
            <div class="readout">
              <div class="rval"><span id="rNum"></span><span id="rUnit"></span></div>
              <div class="rcmp" id="rCmp"></div>
            </div>
            <div class="slider-wrap">
              <input type="range" id="slider" min="0" max="1000" step="1" value="500" aria-label="${T('ariaGuess')}">
              <div class="ticks">${ticks.join('')}</div>
            </div>
            <div class="controls">
              <div class="exact">
                <input id="numIn" inputmode="decimal" autocomplete="off" aria-label="${T('ariaExact')}">
                <select id="unitSel">${isNum(q) ? MULTS.map(m => `<option value="${m.k}">${multLabel(m.k)}</option>`).join('') : UNITS.map(u => `<option value="${u.k}">${u.k}</option>`).join('')}</select>
                ${isNum(q) && q.u ? `<span class="nunit">${esc(unitLabel(q.u))}</span>` : ''}
              </div>
              ${lockControls()}
            </div>`, `
          <div class="qcard">
            <div class="qemoji">${q.e}</div>
            <div class="qtext"><div class="qname">${esc(tx.n)}</div><h2>${esc(tx.p)}</h2>${tx.c ? `<div class="qctx">ℹ️ ${esc(tx.c)}</div>` : ''}</div>
          </div>`, keep);
    const slider = $('#slider');
    slider.value = valToPos(G.cur);
    slider.oninput = () => { G.cur = posToVal(+slider.value); G.touched = true; syncInputs(); readout(); queueSend(); };
    $('#numIn').oninput = onExact;
    $('#unitSel').onchange = onExact;
    $('#numIn').onkeydown = e => { if (e.key === 'Enter') lockIn(); };
    bindCommon();
    syncInputs(); readout();
  }

  // ---------- Erraten ----------
  function mountQuiz(q, keep) {
    const it = QZBYID[q.id];
    if (!it) return;
    if (it.kind === 'music') return mountMusic(q, it, keep);
    if (q.mc) return mountScene(q, it, keep);
    const draft = keep ? ($('#quizIn')?.value || '') : '';
    app().innerHTML = questionShell(q, `
            <div class="qmedia ${it.kind === 'text' ? 'text' : ''} ${it.kind === 'clue' ? 'clues' : ''} ${it.photo ? 'photo' : ''}">${quizMedia(it)}</div>
            <div class="qhint" id="qHint"></div>
            <div class="qnear" id="qNear"></div>
            <form class="qinput" id="quizForm" autocomplete="off">
              <input id="quizIn" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${T('quizInput')}" value="${esc(draft)}">
              <button class="btn primary" id="quizSend">${T('quizSend')}</button>
            </form>
            <div class="qfeed" id="qFeed"></div>
            <div class="controls quiz">
              <span class="hint">${T('quizHint')}</span>
              ${lockControls().replace(/<button id="lockBtn"[\s\S]*$/, '')}
            </div>`, `
          <div class="qcard slim">
            <div class="qtext"><div class="qname">${QCATS[it.cat].e} ${esc(qcatName(it.cat))}</div><h2>${esc(quizPrompt(it))}</h2></div>
          </div>`, keep);
    $('#quizForm').onsubmit = e => { e.preventDefault(); sendQuiz(); };
    bindCommon();
    G.feedN = -1;
    updateFeed();
    setTimeout(() => { const i = $('#quizIn'); if (i && !chatTyping() && !G.locked && matchMedia('(pointer: fine)').matches) i.focus(); }, keep ? 0 : INTRO_MS);
  }

  // ---------- Musik erraten ----------
  const player = new Audio();
  player.preload = 'auto';
  let audioUnlocked = false;
  // iOS/Safari: Ton erst nach einer Berührung erlaubt; beim ersten Tippen einmal stumm abspielen
  function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    try { player.muted = true; player.play().then(() => { player.pause(); player.muted = Sound.muted; }).catch(() => { player.muted = Sound.muted; }); } catch { /* ignore */ }
  }
  document.addEventListener('pointerdown', unlockAudio, { once: true, capture: true });
  function stopMusic() { try { player.pause(); } catch { /* ignore */ } }
  function playMusic() {
    player.muted = Sound.muted; player.volume = Sound.vol;
    const btn = $('#musicPlay');
    player.play().then(() => { if (btn) btn.hidden = true; $('#musicViz')?.classList.add('on'); })
      .catch(() => { if (btn) btn.hidden = false; });
  }
  function mountMusic(q, it, keep) {
    const opts = q.opts || [];
    app().innerHTML = questionShell(q, `
            <div class="qmedia music">
              <div class="mviz" id="musicViz">${'<i></i>'.repeat(9)}</div>
              <button class="btn primary" id="musicPlay" hidden>▶️ ${T('musicPlay')}</button>
            </div>
            <div class="mopts" id="mOpts">${opts.map((o, i) => `<button class="mopt" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>
            <div class="qfeed" id="qFeed"></div>
            <div class="controls quiz">
              <span class="hint">${T('musicHint')}</span>
              ${lockControls().replace(/<button id="lockBtn"[\s\S]*$/, '')}
            </div>`, `
          <div class="qcard slim">
            <div class="qtext"><div class="qname">${QCATS[it.cat].e} ${esc(qcatName(it.cat))}</div><h2>${esc(quizPrompt(it))}</h2></div>
          </div>`, keep);
    $$('#mOpts .mopt').forEach(b => b.onclick = () => pickMusic(+b.dataset.i));
    $('#musicPlay').onclick = playMusic;
    bindCommon();
    G.feedN = -1;
    updateFeed();
    markMusicPick();
    if (!keep) {
      if (q.audio && player.dataset.src !== q.audio) { player.dataset.src = q.audio; player.src = q.audio; try { player.load(); } catch { /* ignore */ } }
      setTimeout(() => { if (S && S.phase === 'question' && S.q?.id === q.id) playMusic(); }, INTRO_MS);
    } else if (!player.paused) $('#musicViz')?.classList.add('on');
    else if (q.audio) $('#musicPlay').hidden = false;
  }
  // Serien und Filme: Szenenbild, Hinweise nach und nach, 4 Antworten
  const optLabel = (q, i) => (q.mc ? quizAnswer(QZBYID[q.opts[i]] || { a: ['?', '?'] }) : q.opts[i]);
  // Jede Frage bekommt ein Kapakbild, sonst (oder wenn es nicht lädt) eine Filmstreifen-Grafik.
  // In der Frage nur die Bildmitte (Titel und Namen sitzen oben und unten), dahinter dasselbe Bild stark unscharf;
  // in der Auflösung (small) das ganze Poster. Schriftfreie TMDB-Poster (#clean) sind immer ganz zu sehen.
  function sceneHtml(img, small, cat) {
    const ph = `<div class="qscene-ph"><span>${QCATS[cat]?.e || '🎬'}</span><i>🎬</i></div>`;
    if (!img) return `<div class="qscene ph ${small ? 'small' : ''}">${ph}</div>`;
    const full = small || img.endsWith('#clean'), src = esc(img.replace(/#clean$/, ''));
    return `<div class="qscene poster ${full ? 'full' : 'crop'} ${small ? 'small' : ''}"><div class="qscene-bg" style="background-image:url('${src}')"></div><img src="${src}" alt="" draggable="false" referrerpolicy="no-referrer"
      onerror="this.parentNode.classList.add('ph')">${ph}</div>`;
  }
  function mountScene(q, it, keep) {
    const opts = q.opts || [];
    app().innerHTML = questionShell(q, `
            ${sceneHtml(q.img, false, q.cat)}
            <div class="mopts" id="mOpts">${opts.map((o, i) => `<button class="mopt" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(optLabel(q, i))}</span></button>`).join('')}</div>
            <div class="qmedia clues scene-clues">${quizMedia(it)}</div>
            <div class="qfeed" id="qFeed"></div>
            <div class="controls quiz">
              <span class="hint">${T('sceneHint')}</span>
              ${lockControls().replace(/<button id="lockBtn"[\s\S]*$/, '')}
            </div>`, `
          <div class="qcard slim">
            <div class="qtext"><div class="qname">${QCATS[it.cat].e} ${esc(qcatName(it.cat))}</div><h2>${esc(quizPrompt(it))}</h2></div>
          </div>`, keep);
    $$('#mOpts .mopt').forEach(b => b.onclick = () => pickMusic(+b.dataset.i));
    bindCommon();
    G.feedN = -1;
    updateFeed();
    markMusicPick();
  }
  function pickMusic(i) {
    if (G.locked || !S || S.phase !== 'question') return;
    G.pick = i; G.locked = true;
    send({ t: 'guess', pick: i, joker: G.joker });
    Sound.lock(); markMusicPick(); updateGuessUi();
  }
  function markMusicPick() {
    $$('#mOpts .mopt').forEach(b => { b.disabled = G.locked; b.classList.toggle('picked', +b.dataset.i === G.pick); });
  }

  function sendQuiz() {
    const inp = $('#quizIn');
    if (!inp || G.locked || !S || S.phase !== 'question') return;
    const txt = inp.value.replace(/\s+/g, ' ').trim();
    if (!txt) return;
    send({ t: 'guess', text: txt, joker: G.joker });
    inp.value = '';
    inp.focus();
  }

  // Chat der Versuche: falsche Antworten sieht jeder, richtige nur als „hat es!“
  function updateFeed() {
    const box = $('#qFeed'); if (!box || !S.feed) return;
    if (S.feed.length === G.feedN) return;
    const first = G.feedN < 0;
    const fresh = S.feed.slice(Math.max(0, G.feedN));
    G.feedN = S.feed.length;
    box.innerHTML = S.feed.slice(-14).map(f => {
      const p = pById(f.pid);
      const who = `<b style="color:${p?.color || '#aaa'}">${p?.avatar || ''} ${esc(p?.name || '')}</b>`;
      if (f.ans) return `<div class="fe">${S.q?.mc ? '🎬' : '🎵'} ${T('musicAnswered', { who })} <small>${secs(f.ms)}</small></div>`;
      if (f.ok) return `<div class="fe ok">✅ ${T('quizFoundOther', { who })} <small>${secs(f.ms)}</small></div>`;
      // „Nah dran“ sieht nur der Spieler selbst
      const near = f.close && f.pid === me.pid;
      if (f.close && f.pid !== me.pid) return `<div class="fe">${who}: <span class="hidden-guess">🔥 ${T('quizCloseOther')}</span></div>`;
      return `<div class="fe ${near ? 'near' : ''}">${who}: ${esc(f.txt)}${near ? ` <span class="neartag">${T('quizClose')}</span>` : ''}</div>`;
    }).join('');
    box.scrollTop = box.scrollHeight;
    const mineWrong = fresh.filter(f => f.pid === me.pid && !f.ok && !f.ans);
    if (!first && mineWrong.length) {
      const near = mineWrong[mineWrong.length - 1].close;
      shake($('#quizIn'));
      if (near) { Sound.beep(660, 0.1, 'triangle', 0.08); flashNear(); } else Sound.beep(220, 0.12, 'sawtooth', 0.05);
    }
    if (fresh.some(f => f.pid === me.pid && f.ok)) G.foundMs = fresh.find(f => f.pid === me.pid && f.ok).ms;
  }

  function flashNear() {
    const el = $('#qNear'); if (!el) return;
    el.textContent = T('quizCloseBig');
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  }

  // Ab der Hälfte der Zeit: Anfangsbuchstabe und Länge der Antwort in der eigenen Sprache
  function quizHintTick() {
    if (!S || S.phase !== 'question' || S.q?.type !== 'quiz') return;
    const el = $('#qHint'); // fehlt bei Serien & Filme (4 Antworten), die Hinweise müssen trotzdem aufgehen
    const total = S.settings.time * 1000;
    const left = deadline - Date.now();
    const it = QZBYID[S.q.id]; if (!it || it.kind === 'music') return;
    if (it.kind === 'clue') {
      const box = $('#qClues'), k = clueShown(it);
      // nur neu aufgedeckte Hinweise ersetzen, damit die sichtbaren nicht erneut einblenden
      if (box) [...box.children].forEach((el, i) => { if (i < k && el.classList.contains('locked')) el.outerHTML = clueItem(it, i, true); });
    }
    if (!el) return;
    if (S.q.mc || left > total * (it.kind === 'clue' ? 0.25 : 0.5) || G.locked) { el.textContent = ''; return; }
    const ans = quizAnswer(it);
    const mask = [...ans].map((c, i) => (i === 0 ? c : /[\p{L}\p{N}]/u.test(c) ? '_' : c)).join(' ');
    el.innerHTML = `💡 ${T('quizHintLbl')}: <b>${esc(mask)}</b>`;
  }
  setInterval(quizHintTick, 500);

  // ---------- Größenvergleich: Bühne mit Silhouetten ----------
  const SIL = 200; // Basis-Schriftgröße der Silhouetten in px
  function stageHtml(q, labels) {
    const fig = (k, o, lab) => `<div class="fig ${k}"><div class="flabel"><b>${esc(qtext(o.id).n)}</b><small>${lab}</small></div><span class="sil">${o.e}</span></div>`;
    return `<div class="stage" id="stage">${fig('ref', q.ref, labels[0])}${fig('tgt', q.tgt, labels[1])}<div class="ground"></div><div id="glines"></div></div>`;
  }
  function setFig(fig, h) {
    $('.sil', fig).style.transform = `scale(${h / SIL}) translateX(-50%)`;
    $('.flabel', fig).style.bottom = (h < 14 ? h + 30 : h + 10) + 'px';
    fig.classList.toggle('tiny', h < 14);
  }
  function layoutStage(r) {
    const st = $('#stage'); if (!st) return 0;
    const W = st.clientWidth, Hh = st.clientHeight - 18;
    const maxPx = Math.max(40, Math.min(Hh - 66, W * 0.34));
    const unit = maxPx / Math.max(1, r);
    setFig($('.fig.ref', st), unit);
    setFig($('.fig.tgt', st), unit * r);
    return unit;
  }

  function mountCmp(q, keep) {
    if (!keep) G.cur = clamp(1, q.lo, q.hi);
    const w = dimw(q.d);
    const tt = qtext(q.tgt.id), rt = qtext(q.ref.id);
    const ctx = [tt.c ? `<span class="t-red">●</span> <b>${esc(tt.n)}</b>: ${esc(tt.c)}` : '', rt.c ? `<span class="t-blue">●</span> <b>${esc(rt.n)}</b>: ${esc(rt.c)}` : ''].filter(Boolean);
    const ticks = [];
    for (let k = 0; k <= 4; k++) ticks.push(`<span style="left:${k / 4 * 100}%">${fmtRatio(q.lo * Math.pow(10, k))}</span>`);
    app().innerHTML = questionShell(q, `
            ${stageHtml(q, [w.noun + ' ?', w.noun + ' ?'])}
            <div class="readout">
              <div class="rval"><span id="rNum"></span></div>
              <div class="rcmp" id="rCmp"></div>
            </div>
            <div class="slider-wrap">
              <input type="range" id="slider" min="0" max="1000" step="1" value="500" aria-label="${T('ariaRatio')}">
              <div class="ticks">${ticks.join('')}</div>
            </div>
            <div class="controls">
              <div class="exact steps">
                <button class="btn stepbtn" id="minusBtn" title="${T('smaller')}">−</button>
                <button class="btn stepbtn" id="plusBtn" title="${T('bigger')}">+</button>
                <span class="hint">${T('dragHint')}</span>
              </div>
              ${lockControls()}
            </div>`, `
          <div class="qcard slim">
            <div class="qtext"><div class="qname">${T('cmpTitle')} · ${w.noun}</div>
            <h2>${T('cmpQuestion', { adj: w.adj, tgt: `<span class="t-red">${esc(tt.n)}</span>`, ref: `<span class="t-blue">${esc(rt.n)}</span>` })}</h2>
            ${ctx.length ? `<div class="qctx">${ctx.join('<br>')}</div>` : ''}</div>
          </div>`, keep);
    const slider = $('#slider');
    slider.value = valToPos(G.cur);
    slider.oninput = () => { G.cur = posToVal(+slider.value); G.touched = true; cmpReadout(); queueSend(); };
    $('#minusBtn').onclick = () => nudge(-15);
    $('#plusBtn').onclick = () => nudge(15);
    const st = $('#stage');
    st.addEventListener('wheel', e => { e.preventDefault(); nudge(e.deltaY < 0 ? 10 : -10); }, { passive: false });
    let dragY = null;
    st.addEventListener('pointerdown', e => { if (G.locked) return; dragY = e.clientY; st.setPointerCapture(e.pointerId); });
    st.addEventListener('pointermove', e => { if (dragY == null) return; const d = dragY - e.clientY; if (Math.abs(d) >= 2) { nudge(d * 1.6); dragY = e.clientY; } });
    const end = () => { dragY = null; };
    st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
    bindCommon();
    cmpReadout();
  }

  function nudge(d) {
    if (G.locked || !S || S.phase !== 'question') return;
    const slider = $('#slider');
    slider.value = clamp(+slider.value + d, 0, 1000);
    G.cur = posToVal(+slider.value); G.touched = true;
    if (S.q.type === 'cmp') cmpReadout(); else { syncInputs(); readout(); }
    queueSend();
  }

  function cmpReadout() {
    $('#rNum').textContent = fmtRatio(G.cur);
    $('#rCmp').textContent = ratioSentence(S.q, G.cur);
    layoutStage(G.cur);
  }

  function updateLockstrip() {
    $('#lockstrip').innerHTML = S.players.filter(p => p.online).map(p => {
      const l = S.locked.includes(p.pid), b = S.banned?.[p.pid];
      return `<div class="lchip ${l ? 'done' : ''} ${b ? 'banned' : ''}" style="--pc:${p.color}"><span>${p.avatar}</span>${S.settings.teams && p.team != null ? TEAMS[p.team].e : ''}${esc(p.name)}${S.settings.bonus && p.streak >= 2 ? `<em class="fire">🔥${p.streak}</em>` : ''}${S.q?.type === 'word' ? wordMini(S.q, p.pid) : ''}<i>${b ? '🚫' : l ? '✓' : '…'}</i></div>`;
    }).join('');
  }

  function renderQuestion(fresh) {
    const q = S.q;
    if (fresh) {
      const keep = G.round === S.round && G.gid === S.gid; // z. B. nach Sprachwechsel: Eingabe behalten
      if (!keep) G = { gid: S.gid, round: S.round, cur: 1, touched: false, locked: S.locked.includes(me.pid), known: false, joker: false, sendT: null };
      if (q.type === 'spy') mountSpy(q, keep); else if (q.type === 'draw') mountDraw(q, keep); else if (q.type === 'hit') mountHit(q, keep); else if (q.type === 'word') mountWord(q, keep); else if (q.type === 'mimic') mountMimic(q, keep); else if (q.type === 'deep') mountDeep(q, keep); else if (q.type === 'hide') mountHide(q, keep); else if (q.type === 'bomb') mountBomb(q, keep); else if (q.type === 'wolf') mountWolf(q, keep); else if (q.type === 'bluff') mountBluff(q, keep); else if (q.type === 'rx') mountRx(q, keep); else if (q.type === 'sn') mountSn(q, keep); else if (q.type === 'geo') mountGeo(q, keep); else if (q.type === 'quiz') mountQuiz(q, keep); else if (q.type === 'cmp') mountCmp(q, keep); else mountGuess(q, keep);
    }
    if (S.locked.includes(me.pid)) G.locked = true;
    if (q.type === 'geo') { updateGeoUi(); updateLockstrip(); return; }
    if (q.type === 'rx' || q.type === 'sn') { updateLockstrip(); return; }
    if (q.type === 'spy') { spyRender(); return; }
    if (q.type === 'draw') { drawRender(); return; }
    if (q.type === 'hit') { hitUi(); updateLockstrip(); return; }
    if (q.type === 'word') { wordUi(); updateLockstrip(); return; }
    if (q.type === 'mimic') { mimicRender(); updateLockstrip(); return; }
    if (q.type === 'deep') { deepUi(); updateLockstrip(); return; }
    if (q.type === 'hide') { if (!fresh) hideRender(); return; }
    if (q.type === 'bomb') { if (!fresh) bombRender(); return; }
    if (q.type === 'wolf') { if (!fresh) wolfRender(); return; }
    if (q.type === 'bluff') { if (!fresh) bluffRender(); return; }
    applyBan();
    updateGuessUi();
    updateLockstrip();
  }

  function onExact() {
    let raw = $('#numIn').value.replace(/\s/g, '');
    // „84.000“ = 84000, „1.234,5“ = 1234,5; ein einzelner Punkt ohne Komma bleibt Dezimalpunkt („1.5“)
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(raw) || raw.includes(',')) raw = raw.replace(/\./g, '').replace(/,/g, '.');
    const n = parseFloat(raw);
    const u = (isNum(S.q) ? MULTS : UNITS).find(x => x.k === $('#unitSel').value);
    if (!(n > 0) || !u) return;
    G.cur = n * u.f; G.touched = true;
    $('#slider').value = valToPos(G.cur);
    readout(); queueSend();
  }

  function syncInputs() {
    const u = isNum(S.q) ? bestMult(G.cur) : bestUnit(G.cur);
    $('#numIn').value = plain(G.cur / u.f);
    $('#unitSel').value = u.k;
  }

  function readout() {
    const [n, u] = partsQ(S.q, G.cur, 3);
    $('#rNum').textContent = n; $('#rUnit').textContent = u;
    $('#rCmp').textContent = isNum(S.q) ? '' : compare(G.cur, S.q.id);
  }

  function queueSend(now) {
    if (G.locked) return;
    clearTimeout(G.sendT);
    G.sendT = setTimeout(() => { if (!G.locked && S && S.phase === 'question') send({ t: 'guess', v: G.cur, lock: false, joker: G.joker }); }, now ? 0 : 200);
  }

  function lockIn() {
    if (S && S.q?.type === 'geo') return geoLock();
    if (S && (S.q?.type === 'rx' || S.q?.type === 'sn' || S.q?.type === 'spy' || S.q?.type === 'hide' || S.q?.type === 'bomb' || S.q?.type === 'wolf' || S.q?.type === 'bluff')) return;
    if (G.locked || !S || S.phase !== 'question' || S.q.type === 'quiz') return;
    clearTimeout(G.sendT);
    G.locked = true; G.known = true;
    send({ t: 'guess', v: G.cur, lock: true, joker: G.joker });
    Sound.lock();
    updateGuessUi();
  }

  function updateGuessUi() {
    const card = $('#guessCard'); if (!card) return;
    const mine = myP();
    const jokerAvail = !!mine?.joker;
    card.classList.toggle('locked', G.locked);
    card.classList.toggle('joker-on', G.joker);
    ['#slider', '#numIn', '#unitSel', '#lockBtn', '#minusBtn', '#plusBtn'].forEach(s => { const el = $(s); if (el) el.disabled = G.locked; });
    const jb = $('#jokerBtn');
    jb.disabled = G.locked || !jokerAvail;
    jb.classList.toggle('on', G.joker);
    jb.textContent = jokerAvail || G.joker ? (G.joker ? T('jokerOn') : T('joker')) : T('jokerUsed');
    if (S.q.type === 'quiz') { const i = $('#quizIn'); if (i) i.disabled = G.locked; const b = $('#quizSend'); if (b) b.disabled = G.locked; updateFeed(); }
    const lm = $('#lockedMsg');
    lm.hidden = !G.locked;
    if (G.locked && (S.q.kind === 'music' || S.q.mc)) lm.innerHTML = '🔒 ' + T('musicLocked', { j: G.joker ? T('jokerSet') : '' });
    else if (G.locked && S.q.type === 'quiz') lm.innerHTML = '✅ ' + T('quizFound', { s: G.foundMs != null ? secs(G.foundMs) : '…', j: G.joker ? T('jokerSet') : '' });
    else if (G.locked) lm.innerHTML = G.known
      ? '🔒 ' + T('locked', { v: fmtVal(S.q, G.cur, 3), j: G.joker ? T('jokerSet') : '' })
      : '🔒 ' + T('lockedShort');
  }

  // ---------- Teams (Client) ----------
  const TEAMS = [{ e: '🔴', c: '#ff5d5d' }, { e: '🔵', c: '#4f8bff' }, { e: '🟢', c: '#3ddc84' }, { e: '🟡', c: '#ffd43b' }];
  const teamName = i => T('teamNames')[i] || 'Team ' + (i + 1);
  // Teamwertung: Durchschnitt der Mitglieder, damit ungleich große Teams fair verglichen werden
  function teamStand() {
    const n = S.settings.teams || 0, out = [];
    for (let i = 0; i < n; i++) {
      const members = S.players.filter(p => p.team === i);
      if (!members.length) continue;
      const sum = members.reduce((a, p) => a + p.score, 0);
      out.push({ i, members, sum, avg: Math.round(sum / members.length) });
    }
    return out.sort((a, b) => b.avg - a.avg);
  }
  function teamStrip() {
    if (!S.settings.teams) return '';
    return `<div class="teamstrip">${teamStand().map((t, k) => `<div class="tst ${k === 0 ? 'lead' : ''}" style="--tc:${TEAMS[t.i].c}"><span>${TEAMS[t.i].e}</span><b>${esc(teamName(t.i))}</b><em>Ø ${t.avg}</em></div>`).join('')}</div>`;
  }

  // ---------- Bann (Client) ----------
  const banLeft = () => (S.settings.time * 1000 - Math.max(0, deadline - Date.now())) ; // vergangene Zeit seit Rundenstart
  function bannedText(r) { const by = pById(r.banned); return `🚫 ${T('bannedBy', { who: esc(by?.name || '?') })}`; }
  function extraTags(r) {
    return [r.banned ? `<span class="tag ban">🚫 ${T('tagBanned')}</span>` : '',
      r.double ? `<span class="tag dbl">⭐ ×2</span>` : '',
      r.streakBonus ? `<span class="tag fire">🔥 ${T('tagStreak', { n: r.streak, b: r.streakBonus })}</span>` : ''].join('');
  }
  // Inhalt der Bann-Leiste hängt am Element selbst: jede neue Runde baut eine frische (leere) Leiste, die neu gefüllt werden muss
  function updateBanBar() {
    const bar = $('#banBar'); if (!bar || !S || S.phase !== 'question') return;
    const mine = myP();
    if (G.banSent && G.banAt && mine && mine.bans === G.bansBefore && Date.now() - G.banAt > 3000) G.banSent = false; // keine Antwort vom Host
    const elapsed = banLeft();
    const left = Math.ceil((BAN_MS - elapsed) / 1000);
    const targets = S.players.filter(p => p.online && p.pid !== me.pid && !S.banned?.[p.pid] && !(S.settings.teams && p.team === mine?.team));
    const show = S.settings.bans && S.settings.app === 'size' && mine && mine.bans > 0 && !S.banned?.[me.pid] && left > 0 && targets.length && !G.banSent;
    if (!show) { bar.hidden = true; bar.dataset.sig = ''; return; }
    bar.hidden = false;
    const sig = mine.bans + '|' + targets.map(p => p.pid).join();
    if (sig !== bar.dataset.sig) {
      bar.dataset.sig = sig;
      bar.innerHTML = `<div class="banhead"><b>🚫 ${T('banTitle')}</b><span>${T('banLeft', { n: mine.bans })}</span><em id="banSec"></em></div>
        <div class="banchips">${targets.map(p => `<button class="banchip" data-ban="${esc(p.pid)}" style="--pc:${p.color}"><span>${p.avatar}</span>${esc(p.name)}</button>`).join('')}</div><i class="banprog" id="banProg"></i>`;
      $$('#banBar [data-ban]').forEach(b => b.onclick = () => {
        if (G.banSent) return;
        G.banSent = true; G.banAt = Date.now(); G.bansBefore = mine.bans; send({ t: 'ban', target: b.dataset.ban }); bar.hidden = true;
      });
    }
    const sec = $('#banSec'); if (sec) sec.textContent = T('banSecs', { s: Math.min(left, 7) });
    const prog = $('#banProg'); if (prog) prog.style.width = `${clamp((BAN_MS - elapsed) / BAN_MS, 0, 1) * 100}%`;
  }
  setInterval(updateBanBar, 250);
  // Gebannt: Eingabe sperren und deutlich anzeigen
  function applyBan() {
    const by = S.banned?.[me.pid];
    const card = $('#guessCard'); if (!card) return;
    if (!by) return;
    G.locked = true; G.banned = true;
    card.classList.add('banned');
    // Nur ein Banner oben: Frage, Hinweise, Musik und Antworten der anderen bleiben sichtbar, nur die Eingabe ist gesperrt
    if (!$('#banOver')) {
      card.insertAdjacentHTML('afterbegin', `<div class="banover" id="banOver"><div class="bo-e">🚫</div><div><b>${T('youBanned', { who: esc(pById(by)?.name || '?') })}</b><small>${T('youBannedSub')}</small></div></div>`);
      card.querySelectorAll('input, button, select').forEach(el => { if (el.id !== 'musicPlay') el.disabled = true; });
    }
  }
  function onBanned(by, target) {
    if (!S) return;
    const a = pById(by), b = pById(target);
    toast(`🚫 <b>${esc(a?.name || '?')}</b> ${T('bansWho')} <b>${esc(b?.name || '?')}</b>!`);
    Sound.sweep(300, 90, 0.5, 'sawtooth', 0.09); Sound.beep(90, 0.3, 'square', 0.06, 0.12);
    if (target === me.pid) shake($('#guessCard'));
    if (by === me.pid) G.banSent = true;
  }

  // ---------- Timer ----------
  function timerHtml() {
    return `<div class="timer" id="timer"><svg viewBox="0 0 44 44"><circle class="trk" r="19" cx="22" cy="22"/><circle class="bar" id="timerBar" r="19" cx="22" cy="22"/></svg><span id="timerNum"></span></div>`;
  }
  let lastSec = -1;
  setInterval(() => {
    const el = $('#timerNum'); if (!el || !S) return;
    const left = Math.max(0, deadline - Date.now());
    const total = S.ttot || (S.phase === 'question' ? S.settings.time * 1000 : REVEAL_MS);
    const shown = Math.min(left, total);
    const sec = Math.ceil(shown / 1000);
    el.textContent = sec;
    const bar = $('#timerBar');
    const C = 2 * Math.PI * 19;
    bar.style.strokeDasharray = C;
    bar.style.strokeDashoffset = C * (1 - shown / total);
    const urgent = S.phase === 'question' && sec <= 5 && !G.locked;
    $('#timer').classList.toggle('urgent', urgent);
    if (urgent && sec !== lastSec && sec > 0) Sound.tick();
    lastSec = sec;
    const an = $('#autoNext'); if (an) an.textContent = sec;
  }, 150);

  // ---------- Auflösung ----------
  const secs = ms => T('secs', { s: num(ms / 1000, 2) });
  function renderQuizReveal() {
    const q = S.q; const R = S.reveal; const it = QZBYID[q.id];
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const tags = [r.right ? `<span class="tag hit">${T('tagRight')}</span>` : '',
        r.crown ? `<span class="tag crown">${T('tagFast')}</span>` : '',
        r.joker === 'win' ? `<span class="tag jw">${T('tagJw')}</span>` : '', r.joker === 'lose' ? `<span class="tag jl">${T('tagJl')}</span>` : '', extraTags(r)].join('');
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.5 + i * 0.08}s">
        <div class="rk">${r.right ? i + 1 : '–'}</div>
        <div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${tags}</div></div>
        <div class="rg ${r.right ? 'ok' : 'no'}">${r.right ? secs(r.ms) : r.banned ? `<small>${bannedText(r)}</small>` : r.pick != null && q.opts ? `<small class="mwrong">✗ ${esc(optLabel(q, r.pick))}</small>` : `<small>${T('noAnswer')}</small>`}</div>
        <div class="rp">+${r.pts}</div>
        <div class="rt">${r.total}${mv}</div>
      </div>`;
    }).join('');
    const f = it && it.f ? it.f[LI()] : '';
    const wrong = (S.feed || []).filter(x => !x.ok && x.txt).slice(-8);
    app().innerHTML = `
      <section class="screen reveal quizrev">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="qmini">${QCATS[q.cat].e} ${esc(quizPrompt(it))}</div>
          ${timerHtml()}
        </div>
        ${q.mc ? sceneHtml(R.img, true, q.cat) : ''}
        <div class="answer card">
          ${it.kind === 'music' ? `<div class="qmedia small">${R.art ? `<img class="mart" src="${esc(R.art)}" alt="" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=&quot;qimg emo&quot;>🎵</div>'">` : '<div class="qimg emo">🎵</div>'}</div>` : it.kind === 'clue' ? (it.photo ? `<div class="qmedia small"><a class="qthumb" href="${photoPage(it)}" target="_blank" rel="noopener"><img src="${photoUrl(it, 400)}" alt="" referrerpolicy="no-referrer" onerror="this.closest('.qmedia').innerHTML='<div class=&quot;qimg emo&quot;>${QCATS[it.cat].e}</div>'"><small>📷 Wikimedia Commons</small></a></div>` : `<div class="qmedia small"><div class="qimg emo">${QCATS[it.cat].e}</div></div>`) : `<div class="qmedia small">${quizMedia(it)}</div>`}
          <div>
            <div class="kicker">${T('correct')}</div>
            <div class="abig done">${esc(quizAnswer(it))}</div>
            <div class="acmp">${esc(it.kind === 'text' ? it.opts[0][1 - LI()] : it.kind === 'clue' ? (it.a[0] !== it.a[1] ? it.a[1 - LI()] + ' · ' : '') + clueInfo(it) : it.kind === 'music' ? (it.year ? '📅 ' + it.year : '') : it.a[1 - LI()])}</div>
          </div>
        </div>
        ${teamStrip()}
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('thTime')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows || `<p class="hint">${T('nobody')}</p>`}
        </div>
        ${wrong.length ? `<div class="qfeed rev">${wrong.map(x => { const p = pById(x.pid); return `<span><b style="color:${p?.color || '#aaa'}">${p?.avatar || ''}</b> ${esc(x.txt)}</span>`; }).join('')}</div>` : ''}
        ${f ? `<div class="fact">💡 ${esc(f)}</div>` : ''}
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    renderRevealFooter();
  }

  function renderReveal(fresh) {
    if (!fresh) { renderRevealFooter(); return; }
    if (S.q.type === 'quiz') return renderQuizReveal();
    if (S.q.type === 'geo') return renderGeoReveal();
    if (S.q.type === 'rx') return renderRxReveal();
    if (S.q.type === 'sn') return renderSnReveal();
    if (S.q.type === 'spy') return renderSpyReveal();
    if (S.q.type === 'hit') return renderHitReveal();
    if (S.q.type === 'draw') return renderDrawReveal();
    if (S.q.type === 'word') return renderWordReveal();
    if (S.q.type === 'mimic') return renderMimicReveal();
    if (S.q.type === 'deep') return renderDeepReveal();
    if (S.q.type === 'hide') return renderHideReveal();
    if (S.q.type === 'bomb') return renderBombReveal();
    if (S.q.type === 'wolf') return renderWolfReveal();
    if (S.q.type === 'bluff') return renderBluffReveal();
    const q = S.q; const R = S.reveal;
    const isCmp = q.type === 'cmp';
    const tx = qtext(isCmp ? q.tgt.id : q.id);
    const guesses = R.res.filter(r => r.v != null);
    const vals = [R.a, ...guesses.map(r => r.v)].map(v => Math.log10(v));
    let lmin = Math.min(...vals) - 0.35, lmax = Math.max(...vals) + 0.35;
    if (lmax - lmin < 1.2) { const m = (lmax + lmin) / 2; lmin = m - 0.6; lmax = m + 0.6; }
    const pos = v => (Math.log10(v) - lmin) / (lmax - lmin) * 100;
    const ticks = [];
    for (let k = Math.ceil(lmin); k <= Math.floor(lmax); k++) ticks.push(`<span style="left:${pos(Math.pow(10, k))}%">${fmtQ(q, Math.pow(10, k), 1, true)}</span>`);
    const sorted = guesses.slice().sort((a, b) => a.v - b.v);
    const lanes = [];
    const markers = sorted.map((r, i) => {
      const p = pById(r.pid); const x = pos(r.v);
      let lane = lanes.findIndex(last => x - last > 7);
      if (lane === -1) { lane = lanes.length; lanes.push(x); } else lanes[lane] = x;
      return `<div class="gm" style="left:${x}%;--lane:${lane};--pc:${p?.color || '#888'};animation-delay:${0.25 + i * 0.12}s" title="${esc(p?.name)}: ${fmtQ(q, r.v)}"><span>${p?.avatar || '❔'}</span></div>`;
    });
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const tags = [r.hit ? `<span class="tag hit">${T('tagHit')}</span>` : '', r.crown ? `<span class="tag crown">${T('tagCrown')}</span>` : '',
        r.joker === 'win' ? `<span class="tag jw">${T('tagJw')}</span>` : '', r.joker === 'lose' ? `<span class="tag jl">${T('tagJl')}</span>` : '', extraTags(r)].join('');
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.9 + i * 0.08}s">
        <div class="rk">${r.v != null ? i + 1 : '–'}</div>
        <div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${tags}</div></div>
        <div class="rg">${r.v != null ? `${fmtVal(q, r.v)}<small>${deviation(r.v, R.a)}</small>` : `<small>${r.banned ? bannedText(r) : T('noGuess')}</small>`}</div>
        <div class="rp">+${r.pts}</div>
        <div class="rt">${r.total}${mv}</div>
      </div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="qmini">${isCmp ? `⚖️ ${esc(tx.n)} vs. ${esc(qtext(q.ref.id).n)}` : `${q.e} ${esc(tx.p)}`}</div>
          ${timerHtml()}
        </div>
        <div class="answer card">
          <div class="aemoji">${isCmp ? '⚖️' : q.e}</div>
          <div>
            <div class="kicker">${T('correct')}</div>
            <div class="abig" id="abig">…</div>
            <div class="acmp">${isCmp ? esc(ratioSentence(q, R.a)) : isNum(q) ? '' : compare(R.a, q.id)}</div>
          </div>
        </div>
        ${numPhoto(q.id, true)}
        ${isCmp ? `<div class="card stage-card">${stageHtml(q, [fmt(R.refV, 4), fmt(R.tgtV, 4)])}</div>` : `
        <div class="card ruler-card">
          <div class="ruler">
            <div class="line"></div>
            ${markers.join('')}
            <div class="am" style="left:${pos(R.a)}%"><div class="flag">🎯 ${fmtQ(q, R.a, 4)}</div></div>
            <div class="rticks">${ticks.join('')}</div>
          </div>
        </div>`}
        ${teamStrip()}
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('thGuess')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows || `<p class="hint">${T('nobody')}</p>`}
        </div>
        ${tx.f ? `<div class="fact">💡 ${esc(tx.f)}</div>` : ''}
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    if (isCmp) {
      countUp($('#abig'), 1, R.a, v => fmtRatio(v), fmtRatio(R.a, 4));
      revealStage(R);
    } else countUp($('#abig'), q.lo, R.a, v => fmtQ(q, v, 3), fmtQ(q, R.a, 5));
    renderRevealFooter();
  }

  function renderRevealFooter() {
    const f = $('#revealFoot'); if (!f) return;
    const last = S.round >= S.total;
    f.innerHTML = isHost()
      ? `<button class="btn primary big" id="nextBtn">${last ? T('toFinal') : T('next')}</button><span class="hint">${T('autoIn')}</span>`
      : `<span class="hint">${last ? T('finalIn') : T('nextIn')}</span>`;
    if (isHost()) $('#nextBtn').onclick = advance;
  }

  function revealStage(R) {
    const st = $('#stage'); if (!st) return;
    const unit = layoutStage(R.a);
    const top = st.clientHeight - 18 - 22;
    const lines = R.res.filter(r => r.v != null).map(r => ({ r, h: unit * r.v })).sort((a, b) => a.h - b.h);
    let lastH = -99, shift = 0;
    $('#glines').innerHTML = lines.map(({ r, h }, i) => {
      const p = pById(r.pid); if (!p) return '';
      const over = h > top; const y = Math.min(h, top);
      shift = Math.abs(y - lastH) < 26 ? shift + 34 : 0; lastH = y;
      return `<div class="gline ${over ? 'over' : ''}" style="bottom:${y + 18}px;--pc:${p.color};animation-delay:${0.4 + i * 0.12}s"><span style="right:${shift}px">${p.avatar}${over ? '<i>↑</i>' : ''}</span></div>`;
    }).join('');
  }

  function countUp(el, from, to, f, last) {
    const t0 = performance.now(); const d = 1100;
    const a = Math.log(Math.max(from, to / 1e4)); const b = Math.log(to);
    const step = t => {
      const k = Math.min(1, (t - t0) / d); const e = 1 - Math.pow(1 - k, 3);
      el.textContent = k < 1 ? f(Math.exp(a + (b - a) * e)) : last;
      if (k < 1) requestAnimationFrame(step); else el.classList.add('done');
    };
    requestAnimationFrame(step);
  }

  // ---------- Endergebnis ----------
  function renderFinal(fresh) {
    if (!fresh) return;
    if (S.settings.app === 'bomb') return renderBombFinal();
    const ranked = S.players.slice().sort((a, b) => b.score - a.score);
    const rank = p => ranked.findIndex(x => x.score === p.score) + 1;
    const pod = [ranked[1], ranked[0], ranked[2]], tops = ranked.filter(p => p.score === ranked[0].score);
    const noHits = ['mimic', 'deep', 'hide', 'wolf', 'bluff'].includes(S.settings.app);   // dort gibt es keine Volltreffer
    const podium = pod.map((p, i) => p ? `
      <div class="pod p${[2, 1, 3][i]}" style="--pc:${p.color}">
        <div class="pav">${p.avatar}</div>
        <div class="pname">${esc(p.name)}</div>
        <div class="pscore">${p.score}</div>
        <div class="block">${rank(p)}</div>
      </div>` : '<div class="pod empty"></div>').join('');
    const F = S.final || {};
    const award = (icon, title, info, text) => info && pById(info.pid) ? `<div class="award"><div class="aicon">${icon}</div><div><div class="atitle">${title}</div><div><b>${esc(pById(info.pid).name)}</b> ${text}</div></div></div>` : '';
    const mostWins = S.players.slice().sort((a, b) => b.wins - a.wins)[0];
    const awards = S.settings.app === 'geo' ? geoAwards(F, award, mostWins) : S.settings.app === 'reflex' ? rxAwards(F, award, mostWins) : S.settings.app === 'spy' ? spyAwards(F, award, mostWins) : S.settings.app === 'wolf' ? wolfAwards(F, award, mostWins) : S.settings.app === 'bluff' ? bluffAwards(F, award, mostWins) : S.settings.app === 'hit' ? hitAwards(F, award, mostWins) : S.settings.app === 'draw' ? drawAwards(F, award, mostWins) : S.settings.app === 'word' ? wordAwards(F, award, mostWins) : S.settings.app === 'mimic' ? mimicAwards(F, award, mostWins) : S.settings.app === 'deep' ? deepAwards(F, award, mostWins) : S.settings.app === 'sense' ? snAwards(F, award, mostWins) : S.settings.app === 'hide' ? hideAwards(F, award, mostWins) : [
      award('🎯', T('sharp'), F.best, F.best ? (Math.abs(F.best.v / F.best.a - 1) < 0.005 ? T('sharpExact', { q: esc(qLabel(F.best)) }) : T('sharpOff', { q: esc(qLabel(F.best)), off: offText(F.best.v, F.best.a) })) : ''),
      award('🤡', T('worst'), F.worst, F.worst ? T('worstText', { q: esc(qLabel(F.worst)), g: fmtVal(F.worst, F.worst.v), a: fmtVal(F.worst, F.worst.a, 4) }) : ''),
      F.fast ? award('⚡', T('fast'), F.fast, T('fastText', { q: esc(qLabel(F.fast)), s: num(F.fast.ms / 1000, 2) })) : '',
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : '',
      F.streak ? award('🔥', T('streakT'), F.streak, T('streakX', { n: F.streak.n })) : '',
      F.victim ? award('🚫', T('victimT'), F.victim, T('victimX', { n: F.victim.n })) : '',
    ].join('');
    app().innerHTML = `
      <section class="screen final ${S.settings.app === 'geo' ? 'geofinal' : ''}">
        <h1 class="final-title">${S.final?.jackpot && pById(S.final.jackpot.pid) ? `🎯 ${T('rxJackWin', { name: esc(pById(S.final.jackpot.pid).name) })}` : S.settings.teams && teamStand().length ? teamStand()[1]?.avg === teamStand()[0].avg ? T('winsDraw') : `${TEAMS[teamStand()[0].i].e} ${T('teamWins', { name: esc(teamName(teamStand()[0].i)) })}` : T(tops.length > 3 ? 'winsDraw' : tops.length > 1 ? 'winsTie' : 'wins', { name: tops.map(p => esc(p.name)).join(' & ') })}</h1>
        <div class="podium">${podium}</div>
        ${S.settings.teams ? `<div class="card teamfinal"><h3>${T('teamsTitle')}</h3>${teamStand().map((t, k) => `
          <div class="tfrow" style="--tc:${TEAMS[t.i].c}"><span class="rk">${k + 1}.</span><span class="te">${TEAMS[t.i].e}</span><b>${esc(teamName(t.i))}</b>
            <span class="tm">${t.members.map(p => p.avatar).join(' ')}</span><span class="fs">Ø ${t.avg}</span></div>`).join('')}</div>` : ''}
        <div class="final-grid">
          <div class="card">
            <h3>${T('standings')}</h3>
            ${ranked.map(p => `<div class="frow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color}"><span class="rk">${rank(p)}.</span><span>${p.avatar}</span><b>${esc(p.name)}</b><span class="fx">${noHits ? '' : `🎯${p.hits} `}👑${p.wins}</span><span class="fs">${p.score}</span></div>`).join('')}
          </div>
          <div class="card"><h3>${T('awards')}</h3>${awards || `<p class="hint">${T('noAwards')}</p>`}</div>
        </div>
        ${S.settings.app === 'mimic' ? mimicRecList() : ''}
        <div class="lobby-cta">
          ${isHost() ? `<button class="btn primary huge" id="againBtn">${T('again')}</button>` : `<div class="waiting">${T('waitRematch')}</div>`}
        </div>
      </section>`;
    if (isHost()) $('#againBtn').onclick = toLobby;
    confetti();
  }

/* @include geo-app.js */


/* @include reflex.js */

/* @include spy.js */
/* @include hit.js */
/* @include draw.js */
/* @include word.js */
/* @include mimic.js */
/* @include deep.js */
/* @include sense.js */
/* @include hide.js */
/* @include bomb.js */
/* @include wolf.js */
/* @include bluff.js */

  // ---------- Reaktionen ----------
  function showReaction(pid, e) {
    if (!S) return;
    Sound.react(e);
    const p = pById(pid);
    const el = document.createElement('div');
    el.className = 'floater';
    el.style.left = (8 + Math.random() * 84) + '%';
    el.innerHTML = `<b>${esc(e)}</b><small style="background:${p?.color || '#555'}">${esc(p?.name || '')}</small>`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  // ---------- Chat ----------
  const chat = { log: [], open: false, unread: 0, peekT: 0 };
  const chatTyping = () => document.activeElement?.id === 'chatIn';   // dann darf kein Antwortfeld den Cursor klauen
  const CHAT_CH = { wolf: '🐺', ghost: '👻' };   // geheime Kanäle im Werwolf-Spiel
  function chatHtml(m) {
    const p = pById(m.pid), ch = CHAT_CH[m.ch] ? m.ch : '';
    return `<div class="cmsg ${m.pid === me.pid ? 'me' : ''} ${ch ? 'ch-' + ch : ''}">${ch ? `<em>${CHAT_CH[ch]} ${T(ch === 'wolf' ? 'wolfChWolf' : 'wolfChGhost')}</em>` : ''}<b style="color:${p?.color || '#aaa'}">${esc(p?.avatar || m.a || '')} ${esc(p?.name || m.n || '?')}</b> ${esc(m.text)}</div>`;
  }
  function addChat(pid, text, ch) {
    if (!S) return;
    const w = pById(pid); chat.log.push({ pid, text, ch, n: w?.name, a: w?.avatar });   // Name merken, falls jemand später geht
    if (chat.log.length > 60) chat.log.shift();
    const list = $('#chatList');
    if (list) { list.insertAdjacentHTML('beforeend', chatHtml({ pid, text, ch })); while (list.children.length > 60) list.firstChild.remove(); list.scrollTop = list.scrollHeight; }
    if (pid !== me.pid) Sound.beep(880, 0.06, 'sine', 0.05);
    if (!chat.open) {
      if (pid !== me.pid) chat.unread++;
      updateChatBadge();
      // Kurz über der Leiste einblenden, auch wenn der Chat zu ist
      const pk = $('#chatPeek');
      pk.innerHTML = chatHtml({ pid, text, ch }); pk.hidden = false; pk.classList.remove('show'); void pk.offsetWidth; pk.classList.add('show');
      clearTimeout(chat.peekT); chat.peekT = setTimeout(() => { pk.hidden = true; }, 4500);
    }
  }
  function chatLogIn(log) {
    if (!Array.isArray(log)) return;
    chat.log = log.slice(-60).map(m => ({ pid: String(m?.pid || ''), text: String(m?.text || '').slice(0, 140), n: String(m?.n || ''), a: String(m?.a || '') }));
    if (chat.open) toggleChat(true);
  }
  // Handy: neue Runde klappt den offenen Chat zu, damit er keine Antworten verdeckt (außer man schreibt gerade)
  const chatNarrow = matchMedia('(max-width: 860px)');
  function chatPhase() {
    const ph = S?.phase || '', was = chat.phase; chat.phase = ph;
    $('#chatbox').classList.toggle('mini', ph === 'question');
    if (ph === 'question' && was !== ph && chat.open && chatNarrow.matches && document.activeElement !== $('#chatIn') && !$('#chatIn').value) toggleChat(false);
  }
  // Bildschirmtastatur: Chatfenster darüber halten (iPhone verschiebt feste Elemente sonst nicht)
  function chatKb() {
    const v = window.visualViewport; if (!v) return;
    const kb = Math.max(0, Math.round(innerHeight - v.height - v.offsetTop)), on = kb > 100 && document.activeElement === $('#chatIn');
    $('#chatbox').classList.toggle('kb', on); $('#chatbox').style.bottom = on ? kb + 8 + 'px' : '';
  }
  function chatNotice(text) {
    const list = $('#chatList');
    if (list && chat.open) { list.insertAdjacentHTML('beforeend', `<div class="cmsg sys">${esc(text)}</div>`); list.scrollTop = list.scrollHeight; } else toast(esc(text));
    shake($('#chatIn'));
  }
  function updateChatBadge() {
    const b = $('#chatBadge'); if (!b) return;
    b.hidden = !chat.unread; b.textContent = chat.unread > 9 ? '9+' : chat.unread;
  }
  function toggleChat(open = !chat.open) {
    chat.open = open;
    $('#chatbox').hidden = !open;
    if (open) {
      chat.unread = 0; updateChatBadge(); $('#chatPeek').hidden = true;
      $('#chatTitle').textContent = T('chatTitle'); $('#chatIn').placeholder = T('chatPh'); $('#chatSend').textContent = T('chatSend');
      const list = $('#chatList'); list.innerHTML = chat.log.map(chatHtml).join(''); list.scrollTop = list.scrollHeight;
      if (matchMedia('(pointer: fine)').matches) $('#chatIn').focus();
    }
  }
  function resetChat() { chat.log = []; chat.unread = 0; if ($('#chatbox')) toggleChat(false); updateChatBadge(); }

  // Emoji-Leiste: nach 10 Emojis in kurzer Zeit 10 s Pause (der Host prüft das zusätzlich)
  const myReact = {};
  let reactTimer = 0;
  function reactClick(e) {
    const r = spamGuard(myReact);
    if (!r.ok) return;
    send({ t: 'react', e });
    if (r.until > Date.now()) blockReactions(r.until);
  }
  function blockReactions(until) {
    const bar = $('#reactbar');
    bar.classList.add('blocked');
    clearInterval(reactTimer);
    const upd = () => {
      const left = Math.ceil((until - Date.now()) / 1000);
      if (left <= 0) { clearInterval(reactTimer); bar.classList.remove('blocked'); $('#reactWait').hidden = true; return; }
      $('#reactWait').hidden = false; $('#reactWait').textContent = T('reactBlocked', { s: left });
    };
    upd(); reactTimer = setInterval(upd, 250);
  }

  // ---------- UI-Helfer ----------
  function toast(html) {
    const t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = html;
    $('#toasts').appendChild(t);
    setTimeout(() => t.classList.add('out'), 2600);
    setTimeout(() => t.remove(), 3100);
  }
  function busy(text) { $('#busy').hidden = false; $('#busyText').textContent = text; }
  function unbusy() { $('#busy').hidden = true; }
  function overlay(title, text, buttons) {
    unbusy();
    const o = $('#overlay');
    o.innerHTML = `<div class="modal card"><h3>${esc(title)}</h3><p>${esc(text)}</p><div class="mbtns">${buttons.map((b, i) => `<button class="btn ${b.primary ? 'primary' : ''}" data-i="${i}">${esc(b.t)}</button>`).join('')}</div></div>`;
    o.hidden = false;
    $$('[data-i]', o).forEach(btn => btn.onclick = () => { closeOverlay(); const b = buttons[+btn.dataset.i]; if (b.fn) b.fn(); });
  }
  function closeOverlay() { $('#overlay').hidden = true; }
  function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function errDetail(e) { return e && e.type ? ` (${e.type})` : ''; }
  function copy(text, msg) {
    const done = () => toast('✅ ' + msg);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch { prompt(T('copyPrompt'), text); }
    ta.remove();
  }

  function confetti() {
    const c = $('#confetti'); const ctx = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight; c.hidden = false;
    const parts = Array.from({ length: 180 }, () => ({
      x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.6, r: 4 + Math.random() * 6,
      vx: -1.5 + Math.random() * 3, vy: 2 + Math.random() * 3.5, a: Math.random() * 6, va: -0.2 + Math.random() * 0.4,
      col: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    const t0 = performance.now();
    const frame = t => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.col; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
      }
      if (t - t0 < 5000) requestAnimationFrame(frame); else { ctx.clearRect(0, 0, c.width, c.height); c.hidden = true; }
    };
    requestAnimationFrame(frame);
  }

  // ---------- Init ----------
  function init() {
    $('#reactbar').innerHTML = `<div class="rscroll">${REACTIONS.map(e => `<button data-r="${e}">${e}</button>`).join('')}</div>` +
      `<button id="chatBtn" class="chatbtn">💬 <span id="chatLbl"></span><i id="chatBadge" hidden></i></button><div class="reactwait" id="reactWait" hidden></div>`;
    $$('#reactbar [data-r]').forEach(b => b.onclick = () => reactClick(b.dataset.r));
    document.body.insertAdjacentHTML('beforeend', `
      <div class="chatpeek" id="chatPeek" hidden></div>
      <div class="chatbox" id="chatbox" hidden>
        <div class="chathead"><b id="chatTitle"></b><button class="iconbtn" id="chatClose">✕</button></div>
        <div class="chatlist" id="chatList"></div>
        <form class="chatform" id="chatForm" autocomplete="off">
          <input id="chatIn" maxlength="140" autocomplete="off" spellcheck="false">
          <button class="btn primary" id="chatSend"></button>
        </form>
      </div>`);
    $('#chatBtn').onclick = () => toggleChat();
    $('#chatClose').onclick = () => toggleChat(false);
    $('#chatPeek').onclick = () => toggleChat(true);
    window.visualViewport?.addEventListener('resize', chatKb); window.visualViewport?.addEventListener('scroll', chatKb);
    $('#chatIn').onfocus = $('#chatIn').onblur = () => setTimeout(chatKb, 60);
    $('#chatForm').onsubmit = e => {
      e.preventDefault();
      const i = $('#chatIn'), txt = i.value.replace(/\s+/g, ' ').trim();
      if (!txt || !S) return;
      send({ t: 'chat', text: txt }); i.value = '';
    };
    // Lautstärke: Klick auf den Lautsprecher öffnet Regler und Stumm-Schalter (gilt für Effekte und Musik)
    $('#muteBtn').insertAdjacentHTML('afterend', `<div class="volpop" id="volPop" hidden>
      <button class="iconbtn" id="volMute"></button>
      <input type="range" id="volRange" min="0" max="100" step="5">
      <b id="volVal"></b>
    </div>`);
    const syncVol = () => {
      $('#volRange').value = Math.round(Sound.vol * 100);
      $('#volVal').textContent = Sound.muted ? '–' : Math.round(Sound.vol * 100) + ' %';
      $('#volMute').textContent = Sound.muted ? '🔈' : '🔇';
      $('#volMute').title = T('mute'); $('#volRange').title = T('volume');
      player.muted = Sound.muted; player.volume = Sound.vol;
      updateHeader();
    };
    let volBeep = 0;
    $('#muteBtn').onclick = e => { e.stopPropagation(); const pop = $('#volPop'); pop.hidden = !pop.hidden; syncVol(); };
    $('#volMute').onclick = () => { Sound.muted = !Sound.muted; if (!Sound.muted && !Sound.vol) Sound.vol = 0.5; store.set('muted', Sound.muted); store.set('volume', Sound.vol); syncVol(); };
    $('#volRange').oninput = () => {
      Sound.vol = clamp(+$('#volRange').value / 100, 0, 1); Sound.muted = Sound.vol === 0;
      store.set('volume', Sound.vol); store.set('muted', Sound.muted); syncVol();
      if (Date.now() - volBeep > 180) { volBeep = Date.now(); Sound.pop(); }
    };
    document.addEventListener('click', e => { const pop = $('#volPop'); if (!pop.hidden && !pop.contains(e.target)) pop.hidden = true; });
    $('#leaveBtn').onclick = () => leave(false);
    $('#playersBtn').onclick = playersPanel;
    $('#endBtn').onclick = () => { if (role !== 'host' || !H || H.phase === 'lobby') return; overlay(T('endGame'), T('endGameQ'), [{ t: '🏁 ' + T('endGameYes'), primary: true, fn: () => { if (H && H.phase !== 'lobby') { broadcast({ t: 'note', k: 'gameEnded', who: '' }); onClientMsg({ t: 'note', k: 'gameEnded', who: '' }); toLobby(); } } }, { t: T('cancel') }]); };
    $('#roomChip').onclick = () => S && copy(inviteLink() || S.code, inviteLink() ? T('inviteCopied') : T('codeCopied'));
    $('#langBtn').onclick = () => {
      const inp = $('#nameIn'); if (inp) me.name = inp.value.replace(/\s+/g, ' ').trim().slice(0, 16);
      window.I18N.toggle(); mounted = ''; Sound.pop(); render();
    };
    $('#logo').onclick = () => { if (!S) { mounted = ''; render(); } };
    window.addEventListener('resize', () => {
      if (!S || !S.q || S.q.type !== 'cmp') return;
      if (S.phase === 'question') layoutStage(G.cur); else if (S.phase === 'reveal') revealStage(S.reveal);
    });
    document.addEventListener('keydown', e => {
      const ae = document.activeElement;
      const typing = !!ae && (ae.tagName === 'TEXTAREA' || (ae.tagName === 'INPUT' && !['range', 'checkbox', 'radio', 'button'].includes(ae.type)));
      if (S && S.phase === 'question' && S.q?.type === 'cmp' && !typing) {
        if (e.key === '+' || e.key === '=') nudge(15);
        if (e.key === '-') nudge(-15);
      }
      if (e.key === 'Escape' && chat.open) toggleChat(false);
      if (!typing && S && S.phase === 'question' && (S.q?.kind === 'music' || S.q?.mc) && /^[1-4]$/.test(e.key)) pickMusic(+e.key - 1);
      if (e.key === 'Enter' && S && S.phase === 'question' && !typing && !['BUTTON', 'SELECT'].includes(ae?.tagName)) lockIn();
    });
    window.addEventListener('beforeunload', e => {
      if (role === 'host' && S && S.players.length > 1) { e.preventDefault(); e.returnValue = ''; }
    });
    // persisted: Seite kommt aus dem Zwischenspeicher zurück (Handy), dann den Raum nicht auflösen
    window.addEventListener('pagehide', e => { if (e.persisted) return; if (role === 'host') broadcast({ t: 'bye' }); else if (role === 'client' && joined && S) { send({ t: 'off' }); sess('sc_aj', roomCode); } });   // nach dem Neuladen automatisch wieder rein
    if (typeof window.Peer !== 'function') {
      overlay(T('error'), T('libError'), [{ t: 'OK', primary: true }]);
    }
    render();
    // nach dem Neuladen wegen anderer Spielversion automatisch wieder beitreten
    const aj = sess('sc_aj');
    if (aj) { sess('sc_aj', ''); if (aj === (location.hash || '').slice(1).toUpperCase() && me.name && window.Peer) setTimeout(() => joinRoom(aj), 300); }
  }

  // Für automatisierte Tests
  window.__sizeclash = { get state() { return S; }, get host() { return H; }, me, advance: () => role === 'host' && advance() };

  // Bis zum Launch-Termin zeigt launch.js einen Countdown und startet das Spiel danach selbst
  (window.__launchGate || (f => f()))(init);
})();
