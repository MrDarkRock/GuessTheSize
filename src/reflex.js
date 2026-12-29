  // =====================================================================
  //  REFLEX CLASH: Party-Minispiele für Reaktion, Zeitgefühl und Tempo
  //  Jeder spielt lokal (faire Zeitmessung ohne Netzverzögerung), der Host vergibt die Punkte.
  //  (wird von build.js an der Stelle /* @include reflex.js */ in game.js eingefügt)
  // =====================================================================
  const RX_PREP = 3500;  // Anleitung + Countdown vor dem Start
  const RX_PAD = 1500;   // Puffer nach dem Spiel
  // Kleiner Zufallsgenerator mit Startwert: alle Geräte bauen dieselbe Runde
  const mulberry = seed => () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const lin = (v, best, worst) => Math.round(1000 * clamp((worst - v) / (worst - best), 0, 1));
  // Punkte auf einer durchgehenden Skala: der „beste“ Wert ist praktisch unerreichbar, damit jede Hundertstel zählt
  // und nicht alle Schnellen gleich 1000 bekommen. better(): kleiner ist besser (für den Rundensieg, ganz genau)
  const RX = {
    stop: { e: '⏱️', ms: 26000, pts: (r, s) => Math.round(1000 * Math.exp(-(Math.abs(r - s.target) / s.target) * 10 / 1.2)), key: (r, s) => Math.abs(r - s.target) },
    light: { e: '🚦', ms: 26000, pts: r => lin(r, 100, 600) },
    aim: { e: '🎯', ms: 20000, pts: r => lin(r, 2000, 16000) },
    stroop: { e: '🎨', ms: 26000, pts: r => lin(r, 2000, 24000) },
    odd: { e: '🔍', ms: 26000, pts: r => lin(r, 2000, 25000) },
    math: { e: '🧮', ms: 26000, pts: r => lin(r, 3000, 25000) },
    mash: { e: '👆', ms: 6000, pts: r => Math.min(1000, Math.round(r * 12)), key: r => -r },
    seq: { e: '🔢', ms: 30000, pts: r => lin(r, 3000, 30000) },
    arrow: { e: '➡️', ms: 24000, pts: r => lin(r, 2500, 24000) },
    big: { e: '🔝', ms: 24000, pts: r => lin(r, 2500, 24000) },
    count: { e: '👀', ms: 30000, pts: r => lin(r, 1500, 20000) },
    simon: { e: '🧠', ms: 34000, pts: r => lin(r, 1500, 20000) },
  };
  const rxKey = (g, r, s) => (RX[g].key ? RX[g].key(r, s) : r);
  const RX_KEYS = Object.keys(RX);
  const RXDEF = Object.assign({ all: { e: '🎲' } }, RX);
  // Spielparameter aus dem gemeinsamen Zufallswert
  function rxSetup(g, seed) {
    const r = mulberry(seed), R = (a, b) => a + r() * (b - a);
    if (g === 'stop') return { target: [7, 10, 10, 12, 15][Math.floor(r() * 5)], show: 2000 };
    if (g === 'light') return { waits: [R(1800, 5200), R(1500, 4500), R(1800, 5500)] };
    if (g === 'aim') return { pts: Array.from({ length: 10 }, () => [R(8, 92), R(10, 88), R(0.75, 1.15)]) };
    if (g === 'stroop') return { items: Array.from({ length: 10 }, () => { const w = Math.floor(r() * 4); let c; do c = Math.floor(r() * 4); while (c === w && r() < 0.85); return [w, c]; }) };
    if (g === 'odd') {
      const pairs = [['😐', '😑'], ['🌕', '🌖'], ['🕐', '🕑'], ['🙂', '🙃'], ['📗', '📘'], ['😀', '😃'], ['🔒', '🔓'], ['⏳', '⌛']];
      const order = pairs.map(p => [p, r()]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
      return { boards: [5, 6, 6, 7, 8].map((n, i) => ({ n, a: order[i][0], b: order[i][1], odd: Math.floor(r() * n * n) })) };
    }
    if (g === 'math') {
      return { items: Array.from({ length: 6 }, (_, i) => {
        const op = i < 2 ? '+' : i < 4 ? '−' : '×';
        const a = op === '×' ? Math.floor(R(3, 13)) : Math.floor(R(12, 99)), b = op === '×' ? Math.floor(R(3, 13)) : Math.floor(R(5, op === '−' ? a : 99));
        const ans = op === '+' ? a + b : op === '−' ? a - b : a * b;
        const opts = new Set([ans]);
        while (opts.size < 4) opts.add(ans + [-10, -2, -1, 1, 2, 10, 3, -3][Math.floor(r() * 8)] * (op === '×' ? Math.ceil(r() * 3) : 1));
        return { a, b, op, ans, opts: [...opts].sort(() => r() - 0.5) };
      }) };
    }
    if (g === 'seq') { const n = Array.from({ length: 16 }, (_, i) => i + 1); return { cells: n.map(v => [v, r()]).sort((a, b) => a[1] - b[1]).map(x => x[0]) }; }
    if (g === 'arrow') return { items: Array.from({ length: 12 }, (_, i) => ({ d: Math.floor(r() * 4), inv: i > 1 && r() < 0.35 })) };
    if (g === 'big') {
      return { boards: Array.from({ length: 8 }, () => {
        const base = Math.floor(R(15, 85)), vals = new Set();
        while (vals.size < 6) vals.add(base + Math.floor(R(-9, 14)));
        return [...vals].map(v => [v, r()]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
      }) };
    }
    if (g === 'count') {
      const set = [['🍎', '🍌', '🍇'], ['⚽', '🏀', '🎾'], ['🐶', '🐱', '🐭'], ['⭐', '🌙', '☀️'], ['🚗', '🚕', '🚌']];
      return { boards: Array.from({ length: 5 }, (_, i) => {
        const em = set[i], n = 3 + Math.floor(r() * 6), cells = Array(16).fill('');
        const free = Array.from({ length: 16 }, (_, k) => [k, r()]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
        free.slice(0, n).forEach(k => { cells[k] = em[0]; });
        free.slice(n, n + 4 + Math.floor(r() * 4)).forEach(k => { cells[k] = em[1 + Math.floor(r() * 2)]; });
        const opts = new Set([n]); while (opts.size < 4) opts.add(Math.max(1, n + [-2, -1, 1, 2][Math.floor(r() * 4)]));
        return { cells, t: em[0], n, opts: [...opts].sort((a, b) => a - b) };
      }) };
    }
    if (g === 'simon') return { seqs: [4, 5, 6].map(len => Array.from({ length: len }, () => Math.floor(r() * 4))) };
    return { dur: 6000 };
  }

  // ---------- Host ----------
  function buildRxRounds() {
    const games = pickedCats(H.settings.rxg || [], RXDEF);
    const next = catBag(games);
    return Array.from({ length: H.settings.rounds }, () => ({ type: 'rx', g: next(), seed: 1 + Math.floor(Math.random() * 2147483000) }));
  }
  function startRxRound(spec) {
    H.q = { type: 'rx', id: `rx-${spec.g}-${spec.seed}`, g: spec.g, seed: spec.seed };
    H.range = null;
    return RX_PREP + RX[spec.g].ms + RX_PAD;   // Dauer der Fragephase ab Ende des Intros
  }
  function rxGuessIn(pid, d) {
    const res = +d.res;
    if (!isFinite(res) || res < 0) return;
    H.guesses[pid] = { res, fail: !!d.fail, locked: true, t: Date.now() };
    // Nicht veröffentlichen: sonst sähen und hörten die anderen, wann jemand gestoppt hat, und könnten sich danach richten
    checkAllLocked();
  }
  function endRxRound() {
    const before = rankOf(H.players), s = rxSetup(H.q.g, H.q.seed), res = [];
    for (const p of H.players) {
      const g = H.guesses[p.pid];
      if (!g) { if (p.online) res.push({ pid: p.pid, res: null, pts: 0 }); continue; }
      res.push({ pid: p.pid, res: g.res, fail: g.fail, pts: g.fail ? 0 : RX[H.q.g].pts(g.res, s) });
    }
    const valid = res.filter(r => r.pts > 0);
    if (valid.length > 1) { const k = r => rxKey(H.q.g, r.res, s), m = Math.min(...valid.map(k)); valid.filter(r => k(r) === m).forEach(r => { r.crown = true; r.pts += 100; }); }
    for (const r of res) {
      const p = findP(r.pid);
      p.score += r.pts;
      if (r.crown) p.wins++;
      if (r.pts >= 900) p.hits++;
      if (r.pts > 0) { H.rxBest = H.rxBest || {}; const b = H.rxBest[H.q.g]; if (!b || r.pts > b.pts) H.rxBest[H.q.g] = { pid: r.pid, pts: r.pts, res: r.res, g: H.q.g, target: s.target }; }
    }
    // Jackpot im Blind-Stopp: genau auf die Hundertstel getroffen (z. B. 10,00) gewinnt sofort das ganze Spiel
    const jack = H.q.g === 'stop' ? rxJackpot(res, s.target) : null;
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    res.sort((x, y) => y.pts - x.pts);
    H.reveal = { g: H.q.g, seed: H.q.seed, res, jackpot: jack ? jack.pid : null };
    if (jack) { H.total = H.round; H.jackpot = { pid: jack.pid, res: jack.res }; } // nach dieser Auflösung direkt zum Endstand
    H.phase = 'reveal';
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }

  function rxJackpot(res, target) {
    const exact = res.filter(r => r.res != null && !r.fail && Math.round(r.res * 100) === Math.round(target * 100));
    if (!exact.length) return null;
    exact.sort((a, b) => (H.guesses[a.pid]?.t || 0) - (H.guesses[b.pid]?.t || 0)); // gleichzeitig genau: wer zuerst gestoppt hat
    const jr = exact[0], p = findP(jr.pid);
    // So viele Punkte dazu, dass er sicher vorne liegt (im Teammodus auch sein Team)
    const others = H.players.filter(x => x !== p);
    let bonus = Math.max(0, Math.max(0, ...others.map(x => x.score)) - p.score) + 1000;
    if (H.settings.teams && p.team != null) {
      const avg = t => { const m = H.players.filter(x => x.team === t); return m.length ? m.reduce((a, x) => a + x.score, 0) / m.length : 0; };
      const mine = H.players.filter(x => x.team === p.team), otherTeams = [...new Set(H.players.map(x => x.team).filter(t => t != null && t !== p.team))];
      const need = Math.max(0, ...otherTeams.map(avg)) + 1000;
      bonus = Math.max(bonus, Math.ceil(need * mine.length - mine.reduce((a, x) => a + x.score, 0)));
    }
    p.score += bonus; jr.pts += bonus; jr.jackpot = true; p.wins++;
    return jr;
  }

  // ---------- Client ----------
  const rxName = g => (T('rxGames')[g] || [g])[0];
  const rxHelp = g => (T('rxGames')[g] || ['', ''])[1];
  function rxFmt(g, v, s, fail) {
    if (v == null) return T('noAnswer');
    if (fail) return g === 'light' ? T('rxFalse') : T('rxFail');
    const f2 = x => x.toLocaleString(T('locale'), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (g === 'stop') { const d = v - s.target; return `${f2(v)} s (${d >= 0 ? '+' : '−'}${f2(Math.abs(d))} s)`; }
    if (g === 'light') return `Ø ${Math.round(v)} ms`;
    if (g === 'mash') return T('rxTaps', { n: Math.round(v) });
    return `${f2(v / 1000)} s`;
  }
  let rxTick = 0;
  function mountRx(q, keep) {
    clearInterval(rxTick);
    const s = rxSetup(q.g, q.seed);
    if (!keep || !G.rx) G.rx = { s, state: 'prep', start: deadline - RX[q.g].ms - RX_PAD, res: null, n: 0, pen: 0, excl: 0, t0: 0, step: 0, taps: 0 };
    app().innerHTML = `
      <section class="screen rx">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill rxbrand">⚡ REFLEX CLASH</div>
          <div class="pill rxname">${RX[q.g].e} ${esc(rxName(q.g))}</div>
        </div>
        <div class="card rxarena" id="rxArena"></div>
        <div class="lockstrip" id="lockstrip"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>${RX[q.g].e}</b><em>${esc(rxName(q.g))}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    rxRender();
    rxTick = setInterval(rxLoop, 30);
  }
  const rxNow = () => Date.now() - G.rx.start;     // ms seit Spielstart (negativ = Countdown)
  function rxDone(res, fail) {
    if (!G.rx || G.rx.state === 'done') return;
    G.rx.state = 'done'; G.rx.res = res; G.rx.fail = !!fail; G.locked = true;
    send({ t: 'guess', res, fail: !!fail });
    // Blind-Stopp lautlos: am selben Tisch würden die anderen den Ton hören und mitdrücken
    if (S?.q?.g !== 'stop') Sound.lock();
    rxRender();
  }
  function rxLoop() {
    const R = G.rx, a = $('#rxArena');
    if (!R || !a || !S || S.phase !== 'question' || S.q?.type !== 'rx') { clearInterval(rxTick); return; }
    const t = rxNow(), g = S.q.g;
    if (R.state === 'prep') {
      const cd = $('#rxCd'); if (cd) { const n = Math.ceil(-t / 1000); cd.textContent = n > 0 ? n : '!'; if (n !== R.lastCd && n > 0 && n <= 3) { Sound.tick(); R.lastCd = n; } }
      if (t >= 0) {
        R.state = 'play'; R.t0 = Date.now(); Sound.start(); rxRender();
        // Niedrige Bildschirme (Handy quer): Spielfeld nach oben holen, damit nichts unter den Rand rutscht
        if (innerHeight < 560) $('#rxArena')?.scrollIntoView({ block: 'start' });
      }
      return;
    }
    if (R.state !== 'play') return;
    if (t > RX[g].ms) { if (g === 'mash') return rxDone(R.taps); return rxDone(t, true); }
    if (g === 'stop') {
      // Nur am Anfang sichtbar, danach komplett blind: keine Ziffern mehr im Bild, auch nicht verschwommen
      const el = $('#rxClock');
      if (el && t <= R.s.show) el.textContent = (t / 1000).toFixed(2).replace('.', T('locale').startsWith('de') || T('locale').startsWith('tr') ? ',' : '.');
      else if (el && !el.classList.contains('blind')) { el.classList.add('blind'); el.textContent = '🙈 ?,??'; }
    } else if (g === 'light') {
      const w = R.s.waits[R.step];
      if (R.phase === 'wait' && Date.now() - R.since >= w) { R.phase = 'go'; R.goAt = Date.now(); rxRender(); Sound.beep(880, 0.08, 'square', 0.08); }
    } else if (g === 'count' && R.sub === 'look' && Date.now() - R.subAt >= 1600) {
      // Bild weg, jetzt zählt die Zeit (die Anschauzeit wird abgezogen)
      R.excl = (R.excl || 0) + (Date.now() - R.subAt); R.sub = 'ask'; rxRender();
    } else if (g === 'simon' && R.sub === 'show') {
      const seq = R.s.seqs[R.step], el = Date.now() - R.subAt - 500, k = Math.floor(el / 700), lit = el >= 0 && k < seq.length && el % 700 < 500 ? seq[k] : -1;
      if (lit !== R.lit) { R.lit = lit; $$('#rxArena .rxpad').forEach((b, i) => b.classList.toggle('lit', i === lit)); if (lit >= 0) Sound.beep([330, 440, 550, 660][lit], 0.25, 'triangle', 0.07); }
      if (el >= seq.length * 700) { R.excl = (R.excl || 0) + (Date.now() - R.subAt); R.sub = 'input'; R.pos = 0; R.lit = -1; rxRender(); }
    } else if (g === 'mash') {
      const el = $('#rxLeft'); if (el) el.textContent = num(Math.max(0, (R.s.dur - t) / 1000), 2) + ' s';
      if (t >= R.s.dur) rxDone(R.taps);
    }
  }
  // Eingabe für die Spiele, die nur „jetzt!“ brauchen (Stopp, Ampel, Marathon)
  function rxHit(e) {
    const R = G.rx; if (!R || R.state !== 'play' || !S || S.q?.type !== 'rx') return;
    const g = S.q.g;
    if (g === 'stop') return rxDone((Date.now() - R.t0) / 1000);
    if (g === 'mash') { R.taps++; const el = $('#rxTaps'); if (el) el.textContent = R.taps; Sound.beep(500 + (R.taps % 8) * 40, 0.03, 'square', 0.04); const b = $('#rxMash'); if (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } return; }
    if (g === 'light') {
      if (R.phase === 'go') { R.times = R.times || []; R.times.push(Date.now() - R.goAt); Sound.pop(); }
      else { R.times = R.times || []; R.times.push(1000); R.false = (R.false || 0) + 1; Sound.beep(160, 0.25, 'sawtooth', 0.08); shake($('#rxArena')); }
      R.step++;
      if (R.step >= 3) { const avg = R.times.reduce((x, y) => x + y, 0) / 3; return rxDone(avg, R.false === 3); }
      R.phase = 'wait'; R.since = Date.now(); rxRender();
    }
  }
  function rxPenalty(ms) { G.rx.pen += ms; Sound.beep(180, 0.2, 'sawtooth', 0.07); shake($('#rxArena')); }
  function rxNext(total) {
    const R = G.rx; R.step++; Sound.pop();
    R.sub = null;
    if (R.step >= total) return rxDone(Date.now() - R.t0 + R.pen - (R.excl || 0));
    rxRender();
  }
  const RX_COLORS = ['#ff4d4d', '#4dabf7', '#51cf66', '#ffd43b'];
  function rxRender() {
    const a = $('#rxArena'); if (!a) return;
    const R = G.rx, g = S.q.g, s = R.s;
    a.className = `card rxarena g-${g} st-${R.state}`;
    if (R.state === 'prep') {
      a.innerHTML = `<div class="rxprep"><div class="rxe">${RX[g].e}</div><h2>${esc(rxName(g))}</h2><p>${T('rxHelp_' + g, { t: s.target })}</p><div class="rxcd" id="rxCd"></div></div>`;
      return;
    }
    if (R.state === 'done') {
      // Blind-Stopp: auch das eigene Ergebnis bleibt verdeckt, alle sehen ihre Zeiten erst gemeinsam in der Auflösung
      a.innerHTML = g === 'stop'
        ? `<div class="rxprep"><div class="rxe">🤫</div><h2>${T('rxStopSecret')}</h2><p>${T('rxStopSecretSub')}</p></div>`
        : `<div class="rxprep"><div class="rxe">${R.fail ? '😬' : '✅'}</div><h2>${esc(rxFmt(g, R.res, s, R.fail))}</h2><p>${T('rxWait')}</p></div>`;
      return;
    }
    if (g === 'stop') {
      a.innerHTML = `<button class="rxbig" id="rxBtn"><div class="rxtarget">${T('rxStopAt', { t: s.target })}</div><div class="rxclock" id="rxClock">0,00</div><div class="rxhint">${T('rxTapAnywhere')}</div></button>`;
    } else if (g === 'light') {
      if (!R.phase) { R.phase = 'wait'; R.since = Date.now(); }
      a.innerHTML = `<button class="rxbig light ${R.phase}" id="rxBtn"><div class="rxlamp"></div><div class="rxclock">${R.phase === 'go' ? T('rxNow') : T('rxWaitGreen')}</div><div class="rxhint">${T('rxTry', { n: R.step + 1 })}</div></button>`;
    } else if (g === 'mash') {
      a.innerHTML = `<button class="rxbig mash" id="rxMash"><div class="rxclock" id="rxTaps">${R.taps}</div><div class="rxhint" id="rxLeft"></div></button>`;
    } else if (g === 'aim') {
      const [x, y, z] = s.pts[R.step];
      a.innerHTML = `<div class="rxfield"><div class="rxcount">${R.step + 1} / ${s.pts.length}</div><button class="rxtgt" id="rxTgt" style="left:${x}%;top:${y}%;--z:${z}"></button></div>`;
      $('#rxTgt').addEventListener('pointerdown', e => { e.preventDefault(); rxNext(s.pts.length); });
      $('.rxfield').addEventListener('pointerdown', e => { if (e.target.classList.contains('rxfield')) rxPenalty(400); });
      return;
    } else if (g === 'stroop') {
      const [w, c] = s.items[R.step];
      a.innerHTML = `<div class="rxquiz"><div class="rxcount">${R.step + 1} / ${s.items.length}</div><div class="rxword" style="color:${RX_COLORS[c]}">${T('rxColors')[w]}</div><p>${T('rxInk')}</p>
        <div class="rxopts c4">${RX_COLORS.map((col, i) => `<button class="rxopt col" data-i="${i}" style="--oc:${col}">${T('rxColors')[i]}</button>`).join('')}</div></div>`;
      $$('#rxArena [data-i]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (+b.dataset.i === c) rxNext(s.items.length); else rxPenalty(1500); }));
      return;
    } else if (g === 'odd') {
      const B = s.boards[R.step];
      a.innerHTML = `<div class="rxquiz"><div class="rxcount">${R.step + 1} / ${s.boards.length} · ${T('rxFindOdd')}</div>
        <div class="rxgrid" style="--n:${B.n}">${Array.from({ length: B.n * B.n }, (_, i) => `<button data-i="${i}">${i === B.odd ? B.b : B.a}</button>`).join('')}</div></div>`;
      $$('#rxArena [data-i]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (+b.dataset.i === B.odd) rxNext(s.boards.length); else rxPenalty(1000); }));
      return;
    } else if (g === 'math') {
      const m = s.items[R.step];
      a.innerHTML = `<div class="rxquiz"><div class="rxcount">${R.step + 1} / ${s.items.length}</div><div class="rxword">${m.a} ${m.op} ${m.b}</div>
        <div class="rxopts c4">${m.opts.map(o => `<button class="rxopt" data-v="${o}">${o}</button>`).join('')}</div></div>`;
      $$('#rxArena [data-v]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (+b.dataset.v === m.ans) rxNext(s.items.length); else rxPenalty(2000); }));
      return;
    } else if (g === 'seq') {
      a.innerHTML = `<div class="rxquiz"><div class="rxcount">${T('rxNextNum', { n: R.step + 1 })}</div>
        <div class="rxgrid rxseq" style="--n:4">${s.cells.map(v => `<button data-v="${v}" class="${v <= R.step ? 'ok' : ''}" ${v <= R.step ? 'disabled' : ''}>${v}</button>`).join('')}</div></div>`;
      $$('#rxArena [data-v]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (+b.dataset.v === R.step + 1) rxNext(16); else if (+b.dataset.v > R.step) rxPenalty(1000); }));
      return;
    } else if (g === 'arrow') {
      const it = s.items[R.step], AR = ['←', '↑', '↓', '→'];
      a.innerHTML = `<div class="rxquiz"><div class="rxcount">${R.step + 1} / ${s.items.length}</div>
        <div class="rxarrow ${it.inv ? 'inv' : ''}">${AR[it.d]}</div><p>${T('rxArrowHint')}</p>
        <div class="rxopts c4 rxdirs">${AR.map((x, i) => `<button class="rxopt" data-d="${i}">${x}</button>`).join('')}</div></div>`;
      const ok = it.inv ? 3 - it.d : it.d;
      $$('#rxArena [data-d]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (+b.dataset.d === ok) rxNext(s.items.length); else rxPenalty(1500); }));
      return;
    } else if (g === 'big') {
      const B = s.boards[R.step], max = Math.max(...B);
      a.innerHTML = `<div class="rxquiz"><div class="rxcount">${R.step + 1} / ${s.boards.length} · ${T('rxBigQ')}</div>
        <div class="rxgrid rxbig" style="--n:3">${B.map(v => `<button data-v="${v}">${v}</button>`).join('')}</div></div>`;
      $$('#rxArena [data-v]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (+b.dataset.v === max) rxNext(s.boards.length); else rxPenalty(1500); }));
      return;
    } else if (g === 'count') {
      const B = s.boards[R.step];
      if (!R.sub) { R.sub = 'look'; R.subAt = Date.now(); }
      a.innerHTML = R.sub === 'look'
        ? `<div class="rxquiz"><div class="rxcount">${R.step + 1} / ${s.boards.length}</div><b class="rxq">${T('rxCountLook', { e: B.t })}</b>
          <div class="rxgrid rxlook" style="--n:4">${B.cells.map(c => `<button tabindex="-1">${c}</button>`).join('')}</div></div>`
        : `<div class="rxquiz"><div class="rxcount">${R.step + 1} / ${s.boards.length}</div><div class="rxword">${B.t} ?</div><p>${T('rxCountQ', { e: B.t })}</p>
          <div class="rxopts c4">${B.opts.map(o => `<button class="rxopt" data-v="${o}">${o}</button>`).join('')}</div></div>`;
      $$('#rxArena [data-v]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (+b.dataset.v !== B.n) rxPenalty(2500); rxNext(s.boards.length); }));
      return;
    } else if (g === 'simon') {
      const seq = s.seqs[R.step];
      if (!R.sub) { R.sub = 'show'; R.subAt = Date.now(); R.lit = -1; }
      const st = R.sub === 'show' ? T('rxSimonWatch') : T('rxSimonGo', { i: R.pos || 0, n: seq.length });
      a.innerHTML = `<div class="rxquiz"><div class="rxcount">${T('rxLevel', { n: R.step + 1 })}</div><b class="rxq" id="rxSimonSt">${st}</b>
        <div class="rxsimon ${R.sub}">${RX_COLORS.map((c, i) => `<button class="rxpad" data-p="${i}" style="--oc:${c}"></button>`).join('')}</div></div>`;
      $$('#rxArena [data-p]').forEach(b => b.addEventListener('pointerdown', e => {
        e.preventDefault(); if (R.sub !== 'input') return;
        const i = +b.dataset.p;
        b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap');
        if (i === seq[R.pos]) {
          Sound.beep([330, 440, 550, 660][i], 0.15, 'triangle', 0.07); R.pos++;
          if (R.pos >= seq.length) return rxNext(s.seqs.length);
          const el = $('#rxSimonSt'); if (el) el.textContent = T('rxSimonGo', { i: R.pos, n: seq.length });
        } else { rxPenalty(2000); R.pos = 0; const el = $('#rxSimonSt'); if (el) el.textContent = T('rxSimonGo', { i: 0, n: seq.length }); }
      }));
      return;
    }
    const btn = $('#rxBtn') || $('#rxMash');
    if (btn) btn.addEventListener('pointerdown', e => { e.preventDefault(); rxHit(e); });
  }
  // Leertaste/Enter für Stopp, Ampel und Marathon
  document.addEventListener('keydown', e => {
    if (!S || S.phase !== 'question' || S.q?.type !== 'rx' || e.repeat) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if ((e.key === ' ' || e.key === 'Enter') && ['stop', 'light', 'mash'].includes(S.q.g)) { e.preventDefault(); rxHit(e); }
  });

  function renderRxReveal() {
    const R = S.reveal, s = rxSetup(R.g, R.seed);
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.4 + i * 0.08}s">
        <div class="rk">${r.pts > 0 ? i + 1 : '–'}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.crown ? `<span class="tag crown">${T('tagCrown')}</span>` : ''}${r.pts >= 900 ? `<span class="tag hit">🔥 ${T('rxTop')}</span>` : ''}</div></div>
        <div class="rg ${r.fail || r.res == null ? 'no' : 'ok'}">${esc(rxFmt(R.g, r.res, s, r.fail))}</div>
        <div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    // Stopp-Spiel: alle Zeiten auf einer Skala um das Ziel
    let viz = '';
    if (R.g === 'stop') {
      const lo = s.target - 3, hi = s.target + 3, pos = v => clamp((v - lo) / (hi - lo) * 100, 0, 100);
      viz = `<div class="card rxviz"><div class="rxscale"><div class="rxgoal" style="left:50%">🎯 ${s.target} s</div>${R.res.filter(r => r.res != null && !r.fail).map(r => { const p = pById(r.pid); return `<div class="rxmark" style="left:${pos(r.res)}%;--pc:${p?.color}">${p?.avatar || ''}</div>`; }).join('')}</div></div>`;
    }
    app().innerHTML = `
      <section class="screen reveal rxrev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="qmini">${RX[R.g].e} ${esc(rxName(R.g))}</div>${timerHtml()}</div>
        ${R.jackpot ? `<div class="card rxjack"><div class="rj-e">🎯</div><div><b>${T('rxJackTitle')}</b><span>${T('rxJackText', { name: esc(pById(R.jackpot)?.name || '?'), t: esc(rxFmt('stop', R.res.find(r => r.pid === R.jackpot)?.res, s).split(' (')[0]) })}</span></div></div>` : ''}
        ${viz}
        ${teamStrip()}
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('rxResult')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows || `<p class="hint">${T('nobody')}</p>`}
        </div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    renderRevealFooter();
    if (R.jackpot) jackpotShow(R, s);
  }

  // ---------- Jackpot-Show: Slot-Maschine, Tröte, Feuerwerk, Münzregen, Krone, weinende Verlierer ----------
  const jackShown = new Set();
  function jackpotShow(R, s) {
    const key = `${S.gid}|${S.round}`;
    if (jackShown.has(key)) return;
    jackShown.add(key);
    const win = pById(R.jackpot); if (!win) return;
    const time = rxFmt('stop', R.res.find(r => r.pid === R.jackpot)?.res, s).split(' (')[0].replace(/\s*s$/, '');
    const losers = S.players.filter(p => p.pid !== R.jackpot);
    const lines = T('rxJackLines');
    const line = lines[Math.floor(Math.random() * lines.length)].replace('{name}', esc(win.name));
    const reel = ch => /\d/.test(ch)
      ? `<div class="jk-reel" data-d="${ch}"><div class="jk-strip">${'0123456789'.repeat(4).split('').map(n => `<i>${n}</i>`).join('')}</div></div>`
      : `<div class="jk-sep">${esc(ch)}</div>`;
    const ov = document.createElement('div');
    ov.className = 'jackshow';
    ov.innerHTML = `
      <canvas class="jk-fw"></canvas>
      <div class="jk-beams"><i></i><i></i><i></i></div>
      <div class="jk-coins"></div>
      <div class="jk-stage">
        <div class="jk-machine"><div class="jk-lights"></div><div class="jk-reels">${[...time].map(reel).join('')}<div class="jk-sep s">s</div></div></div>
        <div class="jk-title">JACKPOT!</div>
        <div class="jk-hero" style="--pc:${win.color}"><span class="jk-crown">👑</span><span class="jk-av">${win.avatar}</span></div>
        <div class="jk-name">${esc(win.name)}</div>
        <div class="jk-sub">${T('rxJackShowSub', { t: time })}</div>
        <div class="jk-line">${line}</div>
        <div class="jk-losers">${losers.map((p, i) => `<span style="animation-delay:${3.6 + i * 0.15}s">${p.avatar}<b>${['😭', '😱', '🤯', '😩', '🥲'][i % 5]}</b></span>`).join('')}</div>
        <button class="btn primary jk-close">${T('rxJackClose')}</button>
      </div>`;
    document.body.appendChild(ov);
    const close = () => { if (!ov.isConnected) return; ov.classList.add('out'); stopFw(); setTimeout(() => ov.remove(), 600); };
    ov.querySelector('.jk-close').onclick = close;
    ov.addEventListener('click', e => { if (ov.classList.contains('landed') && !e.target.closest('.jk-close')) close(); });
    // 1) Trommelwirbel, während die Walzen drehen
    for (let i = 0; i < 22; i++) Sound.noise(0.05, 0.05 + i * 0.004, i * 0.1, 'bandpass', 180, 120);
    // 2) Walzen halten nacheinander an
    const reels = [...ov.querySelectorAll('.jk-reel')];
    reels.forEach((r, i) => setTimeout(() => {
      const d = +r.dataset.d, strip = r.querySelector('.jk-strip');
      strip.style.animation = 'none';
      strip.style.transform = `translateY(calc(-${30 + d} * var(--rh)))`;
      r.classList.add('stop');
      Sound.beep(880 + i * 120, 0.12, 'square', 0.08);
    }, 1500 + i * 420));
    // 3) Knall: Blitz, Tröte, Fanfare, Feuerwerk, Münzen
    const boom = 1500 + reels.length * 420 + 250;
    setTimeout(() => {
      ov.classList.add('landed');
      [[233, 466], [277, 554], [311, 622]].forEach(([a, b], i) => { Sound.sweep(a, b, 0.5, 'sawtooth', 0.09, i * 0.04, 6); });
      Sound.win(); confetti();
      startFw(); coinRain();
    }, boom);
    const auto = setTimeout(close, boom + 9000);
    ov.addEventListener('remove', () => clearTimeout(auto));

    // Feuerwerk auf Canvas
    let raf = 0, rockets = [], sparks = [];
    const cv = ov.querySelector('.jk-fw'), ctx = cv.getContext('2d'), dpr = devicePixelRatio || 1;
    const size = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
    size();
    const cols = ['#ffd43b', '#ff3d7f', '#34d3ff', '#8b5cff', '#3ddc97', '#ffffff', '#ff9f1c'];
    function launch() {
      rockets.push({ x: (0.15 + Math.random() * 0.7) * cv.width, y: cv.height, vx: (Math.random() - 0.5) * 2 * dpr, vy: -(11 + Math.random() * 5) * dpr, c: cols[Math.floor(Math.random() * cols.length)] });
    }
    function explode(r) {
      const n = 70 + Math.floor(Math.random() * 40), heart = Math.random() < 0.25;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, sp = (2 + Math.random() * 4) * dpr;
        const vx = heart ? 16 * Math.sin(a) ** 3 * 0.32 * dpr : Math.cos(a) * sp, vy = heart ? -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.32 * dpr : Math.sin(a) * sp;
        sparks.push({ x: r.x, y: r.y, vx, vy, life: 1, c: Math.random() < 0.2 ? '#fff' : r.c });
      }
      Sound.noise(0.35, 0.12, 0, 'lowpass', 600, 120);
    }
    function frame() {
      ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.globalCompositeOperation = 'lighter';
      if (Math.random() < 0.06) launch();
      rockets = rockets.filter(r => { r.x += r.vx; r.y += r.vy; r.vy += 0.18 * dpr; ctx.fillStyle = r.c; ctx.beginPath(); ctx.arc(r.x, r.y, 3 * dpr, 0, 6.28); ctx.fill(); if (r.vy >= -1 * dpr) { explode(r); return false; } return true; });
      sparks = sparks.filter(p => { p.x += p.vx; p.y += p.vy; p.vy += 0.06 * dpr; p.vx *= 0.985; p.life -= 0.012; ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 2.2 * dpr, 0, 6.28); ctx.fill(); return p.life > 0; });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    function startFw() { for (let i = 0; i < 4; i++) setTimeout(launch, i * 180); raf = requestAnimationFrame(frame); }
    function stopFw() { cancelAnimationFrame(raf); }
    function coinRain() {
      const box = ov.querySelector('.jk-coins');
      box.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * 2.5).toFixed(2)}s;animation-duration:${(2.2 + Math.random() * 2).toFixed(2)}s;font-size:${18 + Math.floor(Math.random() * 22)}px">${['🪙', '💰', '⭐', '🎉', '💎'][i % 5]}</i>`).join('');
    }
  }
  function rxAwards(F, award, mostWins) {
    const B = F.rxBest || {};
    const pick = ['light', 'stop', 'aim', 'mash', 'stroop', 'odd', 'math', 'seq', 'arrow', 'big', 'count', 'simon'].filter(g => B[g]).slice(0, 4);
    const jp = F.jackpot ? award('🎯', T('rxJackAward'), F.jackpot, T('rxJackAwardX', { t: esc(rxFmt('stop', F.jackpot.res, { target: Math.round(F.jackpot.res) }).split(' (')[0]) })) : '';
    return jp + [...pick.map(g => award(RX[g].e, T('rxAward')[g] || rxName(g), B[g], esc(rxFmt(g, B[g].res, { target: B[g].target })))),
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : ''].join('');
  }
