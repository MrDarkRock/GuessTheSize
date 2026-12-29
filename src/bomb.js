  // =====================================================================
  //  BOMB CLASH: echtes Zusammenspiel. Einer sieht die Bombe, die anderen haben die Anleitung. Reden statt zeigen.
  //  Jede Bombe hat mehrere Module; die Seiten der Anleitung werden auf die Helfer verteilt und jedes Mal neu ausgewürfelt.
  //  3 Fehler oder Zeit abgelaufen → Bumm. Punkte gelten für alle gleich, es gibt keinen Einzelsieger.
  //  Der Host kennt die Lösungen: Der Entschärfer bekommt nur die Bombe, jeder Helfer nur seine Seiten.
  //  (wird von build.js an der Stelle /* @include bomb.js */ in game.js eingefügt)
  // =====================================================================
  const BOMB_MIN = 2, BOMB_LIVES = 3, BOMB_MODS = [3, 4, 6];
  const BOMB_SYMS = ['🐪', '🐫', '🦊', '🐺', '🦉', '🦅', '🐢', '🐊', '🐙', '🦀', '🐝', '🦋'];
  const BOMB_ITEMS = ['🔔', '🎩', '⚓', '🔑', '🎈', '🌵', '👑', '🥄'], BOMB_GUESTS = ['👮', '👸', '🤡', '👻', '🤖', '🎅', '👽', '🧛'], BOMB_FOOD = ['🍋', '🍓', '🥛', '🍯', '🌶️'];
  const BOMB_LAMPS = ['#ff4b4b', '#3fa7ff', '#4bd66a', '#ffd43b'];
  const BOMB_ICON = { keys: '🔢', sw: '🎚️', dial: '⏲️', path: '🧭', mix: '🍹', face: '🎭' };
  const bRnd = n => Math.floor(Math.random() * n), bSome = (a, n) => shuffle(a.slice()).slice(0, n);

  // ---------- Module: sol = Lösung (nur Host), view = was der Entschärfer sieht, page = Seite der Anleitung ----------
  const BOMB_MAKE = {
    // Vier Tasten in der richtigen Reihenfolge; die Lampe sagt, ob auf- oder absteigend
    keys(lvl) {
      const syms = bSome(BOMB_SYMS, 8), nums = bSome([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 8), sy = bSome([0, 1, 2, 3, 4, 5, 6, 7], 4), lamp = lvl ? bRnd(2) : null, up = lvl ? bRnd(2) : 0;   // up: welche Lampe „klein nach groß“ heißt
      const asc = lamp == null || lamp === up, sol = sy.map((s, i) => [nums[s], i]).sort((a, b) => (asc ? a[0] - b[0] : b[0] - a[0])).map(x => x[1]);
      return { sol, view: { sy: sy.map(i => syms[i]), lamp, done: [] }, page: { t: syms.map((s, i) => [s, nums[i]]), up: lvl ? up : null } };
    },
    // Fünf Schalter, Stellung hängt von der Lampenfarbe ab
    sw() { const pat = []; while (pat.length < 4) { const p = Array.from({ length: 5 }, () => bRnd(2)); if (p.some(Boolean) && !pat.some(q => q.join() === p.join())) pat.push(p); } const lamp = bRnd(4); return { sol: pat[lamp], view: { lamp }, page: { pat } }; },
    // Rechnen: Zeichen und Zahl auf der Bombe, Rechenregel in der Anleitung
    dial() {
      const it = bSome(BOMB_ITEMS, 5), rule = it.map(() => { const k = bRnd(4); return k === 0 ? ['mul', 2, 1 + bRnd(9)] : k === 1 ? ['mul', 3, -bRnd(6)] : k === 2 ? ['add', 0, 10 + bRnd(21)] : ['sub', 0, 20 + bRnd(26)]; }), i = bRnd(5), n = 2 + bRnd(8), [k, a, b] = rule[i];
      return { sol: k === 'mul' ? n * a + b : k === 'add' ? n + b : b - n, view: { s: it[i], n }, page: { r: it.map((s, j) => [s, ...rule[j]]) } };
    },
    // Unsichtbare Minen: Weg vom Start zum Ziel
    path(lvl) {
      const nb = c => [c % 5 && c - 1, c % 5 < 4 && c + 1, c > 4 && c - 5, c < 20 && c + 5].filter((v, i) => typeof v === 'number' && (i !== 0 || c % 5));
      // Weg ohne Abkürzung: jedes neue Feld berührt nur das vorige
      const map = () => { for (;;) { const w = [bRnd(25)]; while (w.length < 9) { const nx = shuffle(nb(w[w.length - 1])).find(v => !w.includes(v) && nb(v).filter(z => w.includes(z)).length === 1); if (nx == null) break; w.push(nx); } if (w.length >= 6) return { w, mines: Array.from({ length: 25 }, (_, i) => i).filter(i => !w.includes(i) && Math.random() < 0.8) }; } };
      const maps = [map(), ...(lvl ? [map()] : [])], k = bRnd(maps.length), m = maps[k];
      return { sol: m.mines, view: { at: m.w[0], from: m.w[0], to: m.w[m.w.length - 1], mark: lvl ? k : null, seen: [m.w[0]] }, page: { maps: maps.map(x => x.mines), mark: !!lvl } };
    },
    // Bestellung: Gast auf der Bombe, Rezept in der Anleitung
    mix() { const g = bSome(BOMB_GUESTS, 4), rec = []; while (rec.length < 4) { const r = BOMB_FOOD.map(() => 0); bSome([0, 1, 2, 3, 4], 2 + bRnd(2)).forEach(i => { r[i] = 1 + bRnd(3); }); if (!rec.some(q => q.join() === r.join())) rec.push(r); } const i = bRnd(4); return { sol: rec[i], view: { g: g[i] }, page: { rec: g.map((x, j) => [x, rec[j]]) } }; },
    // Sechs ähnliche Gesichter, eines ist gesucht
    face(lvl) { const t = [bRnd(4), bRnd(4), bRnd(4), bRnd(4)], all = [t]; while (all.length < 6) { const f = t.slice(); bSome([0, 1, 2, 3], lvl ? 1 + bRnd(2) : 2).forEach(i => { f[i] = (f[i] + 1 + bRnd(3)) % 4; }); if (!all.some(q => q.join() === f.join())) all.push(f); } const f = shuffle(all.slice()); return { sol: f.indexOf(t), view: { f, out: [] }, page: { f: t } }; },
  };
  // Eingabe prüfen: true = gelöst, false = Fehler, null = weiter, undefined = zählt nicht
  function bombTry(m, v) {
    const w = m.view, ok = (a, b) => Array.isArray(a) && a.length === b.length && a.every((x, i) => +x === +b[i]);
    if (m.k === 'keys') { v = Math.floor(+v); if (!(v >= 0 && v < 4) || w.done.includes(v)) return undefined; if (m.sol[w.done.length] !== v) { w.done = []; return false; } w.done.push(v); return w.done.length === 4 || null; }
    if (m.k === 'sw' || m.k === 'mix') return ok(v, m.sol);
    if (m.k === 'dial') return Number.isFinite(+v) ? +v === m.sol : undefined;
    if (m.k === 'face') { v = Math.floor(+v); if (!(v >= 0 && v < 6) || w.out.includes(v)) return undefined; if (v === m.sol) return true; w.out.push(v); return false; }
    if (m.k === 'path') {
      v = Math.floor(+v); if (!(v >= 0 && v < 25) || Math.abs(v % 5 - w.at % 5) + Math.abs(Math.floor(v / 5) - Math.floor(w.at / 5)) !== 1) return undefined;
      if (m.sol.includes(v)) { w.at = w.from; w.seen = [w.from]; return false; } w.at = v; if (!w.seen.includes(v)) w.seen.push(v); return v === w.to || null;
    }
  }

  // ---------- Host ----------
  function buildBombRounds() { const on = shuffle(H.players.filter(p => p.online).map(p => p.pid)); return Array.from({ length: H.settings.rounds }, (_, i) => ({ type: 'bomb', holder: on[i % on.length] })); }
  function startBombRound(spec) {
    const lvl = clamp(H.settings.bomblvl | 0, 0, 2), kinds = bSome(Object.keys(BOMB_MAKE), BOMB_MODS[lvl]);
    H.q = { type: 'bomb', id: `bomb-${H.gid || 0}-${H.round}`, holder: spec.holder, mods: kinds.map(k => ({ k, ...BOMB_MAKE[k](lvl), solved: false, own: [] })), bad: 0, ev: null, evn: 0, over: null };
    H.range = null; H.banned = {}; H.guesses = {}; H.reveal = null; H.phase = 'question';
    if (!findP(spec.holder)?.online) bombHolder();
    if (!H.q.holder) return finish();
    bombDeal();
    const ms = H.settings.time * 1000 + INTRO_MS; H.ttot = ms; H.qStart = Date.now() + INTRO_MS; H.deadlineAt = Date.now() + ms;
    clearTimeout(H.timer); H.timer = setTimeout(() => endBombRound('time'), ms + 300);
    publish(); for (const p of H.players) bombSecrets(p.pid);
  }
  // Entschärfer weg: Es übernimmt, wer bisher am seltensten dran war
  function bombHolder() {
    const cnt = {}; H.order.slice(0, H.round - 1).forEach(r => { cnt[r.holder] = (cnt[r.holder] || 0) + 1; });
    const n = H.players.filter(p => p.online && p.pid !== H.q.holder).sort((a, b) => (cnt[a.pid] || 0) - (cnt[b.pid] || 0))[0]?.pid || null;
    H.q.holder = n; if (n) H.order[H.round - 1].holder = n;
  }
  // Seiten verteilen: jede Seite hat mindestens einen Leser, jeder Helfer mindestens eine Seite. Bestehende Zuordnungen bleiben.
  function bombDeal() {
    const q = H.q, help = H.players.filter(p => p.pid !== q.holder && !isGone(p.pid)).map(p => p.pid), before = JSON.stringify(q.mods.map(m => m.own));
    q.mods.forEach(m => { m.own = m.own.filter(p => help.includes(p)); }); if (!help.length) return false;
    const load = p => q.mods.filter(m => m.own.includes(p)).length;
    q.mods.forEach(m => { if (!m.own.length) m.own.push(help.slice().sort((a, b) => load(a) - load(b))[0]); });
    help.filter(p => !load(p)).forEach(p => { q.mods.slice().sort((a, b) => a.solved - b.solved || a.own.length - b.own.length)[0].own.push(p); });
    return before !== JSON.stringify(q.mods.map(m => m.own));
  }
  function bombSecrets(pid) {
    const q = H.q; if (q?.type !== 'bomb') return; if (pid !== q.holder && !q.mods.some(m => m.own.includes(pid)) && bombDeal()) publish();
    const base = { t: 'bombsec', id: q.id, holder: q.holder };
    if (pid === q.holder) sendTo(pid, { ...base, view: q.mods.map(m => m.view) });
    else sendTo(pid, { ...base, pages: q.mods.map((m, i) => (m.own.includes(pid) ? { i, k: m.k, p: m.page } : null)).filter(Boolean) });
  }
  function bombCheck() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'bomb' || q.over) return;
    if (H.players.filter(p => !isGone(p.pid)).length < 2) return endBombRound('alone');
    let ch = false; if (isGone(q.holder)) { bombHolder(); if (!q.holder) return endBombRound('alone'); ch = true; }
    if (bombDeal() || ch) { publish(); for (const p of H.players) bombSecrets(p.pid); }
  }
  function bombIn(pid, d) {
    const q = H.q; if (d.a === 'sync') return bombSecrets(pid);
    if (d.a !== 'do' || pid !== q.holder || q.over || Date.now() < H.qStart - 300) return;
    const i = Math.floor(+d.i), m = q.mods[i]; if (!m || m.solved) return;
    const r = bombTry(m, d.v); if (r === undefined) return;
    if (r === false) q.bad++; if (r) m.solved = true;
    q.ev = { n: ++q.evn, i, k: r === false ? 'bad' : r ? 'solved' : 'ok' };
    if (q.bad >= BOMB_LIVES) q.over = 'boom'; else if (q.mods.every(x => x.solved)) q.over = 'win';
    if (q.over) { q.left = Math.max(0, H.deadlineAt - Date.now()); clearTimeout(H.timer); H.timer = setTimeout(() => endBombRound(q.over), 900); }
    bombSecrets(pid); publish();
  }
  function endBombRound(why) {
    clearTimeout(H.timer);
    const q = H.q, ok = why === 'win' || q.over === 'win', n = q.mods.filter(m => m.solved).length, total = H.settings.time * 1000, left = ok ? Math.min(total, q.left || 0) : 0;
    const pts = Math.round(400 * n / q.mods.length + (ok ? 300 + 300 * left / total : 0));
    H.bombLog = H.bombLog || []; H.bombLog.push({ holder: q.holder, ok, n, t: q.mods.length, bad: q.bad, ms: ok ? total - left : null, pts });
    const res = H.players.filter(p => p.online).map(p => { p.score += pts; return { pid: p.pid, pts, total: p.score }; });
    H.reveal = { ok, why: ok ? 'win' : q.bad >= BOMB_LIVES ? 'boom' : why === 'alone' ? 'alone' : why === 'time' ? 'time' : 'stop', holder: q.holder, bad: q.bad, left, pts, res, mods: q.mods.map(m => ({ k: m.k, solved: m.solved, own: m.own })) };
    H.phase = 'reveal'; H.ttot = 0; H.deadlineAt = Date.now() + REVEAL_MS; H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }
  const bombPublic = q => ({ type: 'bomb', id: q.id, holder: q.holder, bad: q.bad, ev: q.ev, over: q.over, mods: q.mods.map(m => ({ k: m.k, solved: m.solved, own: m.own })) });

  // ---------- Client ----------
  let bombSec = null;
  const BM = { id: '', loc: {}, ev: 0, sig: '' };
  const myBomb = () => (bombSec && S?.q && bombSec.id === S.q.id && bombSec.holder === S.q.holder ? bombSec : null);
  function bombSecIn(d) { bombSec = d; if (S?.q?.type === 'bomb' && S.phase === 'question') bombRender(); }
  function bombFace([c, h, e, m]) {
    const skin = ['#ffd166', '#7bdff2', '#f7a1c4', '#a3e48a'][c];
    const hat = ['', '<path d="M34 26L38 6H62L66 26Z" fill="#c8322b"/><path d="M50 6Q66 4 70 16" stroke="#222" stroke-width="2.5" fill="none"/><circle cx="70" cy="18" r="3.5" fill="#222"/>', '<rect x="33" y="2" width="34" height="22" fill="#23233f"/><rect x="33" y="16" width="34" height="5" fill="#e04848"/><rect x="22" y="23" width="56" height="6" rx="3" fill="#23233f"/>', '<path d="M24 30Q26 10 50 10Q74 10 76 30Z" fill="#2f6fd0"/><path d="M70 25H95Q92 33 72 32Z" fill="#1f4d96"/>'][h];
    const eye = ['<circle cx="38" cy="50" r="5" fill="#1b1b33"/><circle cx="62" cy="50" r="5" fill="#1b1b33"/>', '<circle cx="37" cy="50" r="11" fill="#fff" stroke="#1b1b33" stroke-width="4"/><circle cx="63" cy="50" r="11" fill="#fff" stroke="#1b1b33" stroke-width="4"/><path d="M48 50H52" stroke="#1b1b33" stroke-width="4"/><circle cx="37" cy="50" r="4" fill="#1b1b33"/><circle cx="63" cy="50" r="4" fill="#1b1b33"/>', '<circle cx="38" cy="50" r="5" fill="#1b1b33"/><path d="M52 42H75L70 60H57Z" fill="#1b1b33"/><path d="M20 40L78 45" stroke="#1b1b33" stroke-width="3.5"/>', '<circle cx="38" cy="50" r="5" fill="#1b1b33"/><path d="M55 51Q62 45 69 51" stroke="#1b1b33" stroke-width="4.5" fill="none" stroke-linecap="round"/>'][e];
    const mou = ['<path d="M36 70Q50 82 64 70" stroke="#1b1b33" stroke-width="4.5" fill="none" stroke-linecap="round"/>', '<path d="M50 65Q40 58 28 70Q42 76 50 70Q58 76 72 70Q60 58 50 65Z" fill="#4a2b16"/><path d="M44 80H56" stroke="#1b1b33" stroke-width="4" stroke-linecap="round"/>', '<ellipse cx="50" cy="74" rx="9" ry="10" fill="#5b1226"/>', '<path d="M34 69H66Q64 82 50 82Q36 82 34 69Z" fill="#5b1226"/><path d="M44 75H56V88Q50 95 44 88Z" fill="#ff6b81"/>'][m];
    return `<svg viewBox="0 0 100 100" class="bface"><circle cx="50" cy="56" r="37" fill="${skin}"/>${hat}${eye}${mou}</svg>`;
  }
  const bLamp = c => `<i class="blamp" style="--l:${BOMB_LAMPS[c]}"></i>`, bCell = i => 'ABCDE'[i % 5] + (Math.floor(i / 5) + 1);
  const bMark = k => (k ? '⭐' : '🌙');
  function mountBomb(q, keep) {
    if (BM.id !== q.id) Object.assign(BM, { id: q.id, loc: {}, ev: q.ev?.n || 0 }); BM.sig = '';
    app().innerHTML = `
      <section class="screen bombq">
        <div class="gamebar"><div class="pill">💣 <b>${S.round}</b> / ${S.total}</div><div class="pill bomblife" id="bombLife"></div>${timerHtml()}</div>
        <div class="card bombrole" id="bombRole"></div>
        <div id="bombBox"></div>
        <div class="lockstrip" id="lockstrip"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('bombOf', { r: S.round, n: S.total })}</small><b>💣</b><em>${q.holder === me.pid ? T('bombYou') : T('bombBy', { name: esc(pById(q.holder)?.name || '?') })}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    if (!myBomb()) send({ t: 'guess', a: 'sync' });
    bombRender();
  }
  function bombRender() {
    const q = S?.q, box = $('#bombBox'); if (!box || q?.type !== 'bomb') return;
    const sec = myBomb(), hold = q.holder === me.pid, names = own => own.map(p => pById(p)).filter(Boolean).map(p => `${p.avatar} ${esc(p.name)}`).join(', ');
    const sig = JSON.stringify([q.mods, q.bad, q.holder, q.over, sec, window.I18N.lang, S.players.map(p => p.name)]);
    if (sig !== BM.sig) {
      BM.sig = sig;
      $('#bombLife').innerHTML = Array.from({ length: BOMB_LIVES }, (_, i) => `<span class="${i < q.bad ? 'x' : ''}">${i < q.bad ? '💥' : '❤️'}</span>`).join('');
      const h = pById(q.holder), n = q.mods.filter(m => m.solved).length;
      $('#bombRole').innerHTML = `<b>${hold ? '✂️ ' + T('bombYouRole') : `📖 ${T('bombHelpRole', { name: esc(h?.name || '?') })}`}</b><small>${T(hold ? 'bombYouTip' : 'bombHelpTip')}</small>
        <div class="bprog">${q.mods.map(m => `<span class="${m.solved ? 'ok' : ''}">${m.solved ? '✅' : BOMB_ICON[m.k]}</span>`).join('')}<em>${n}/${q.mods.length}</em></div>`;
      box.className = hold ? 'bombgrid hold' : 'bombgrid help';
      if (!sec) box.innerHTML = `<p class="hint">${T('bombWait')}</p>`;
      else if (hold) { box.innerHTML = q.mods.map((m, i) => `<div class="card bmod k-${m.k} ${m.solved ? 'solved' : ''}" data-m="${i}"><div class="bhead"><b>${BOMB_ICON[m.k]} ${T('bombMods')[m.k]}</b><small>${m.solved ? '✅ ' + T('bombSolved') : '📖 ' + (names(m.own) || '?')}</small></div>${m.solved ? '' : bombMod(m.k, sec.view[i], i)}</div>`).join(''); bombBind(box, sec); }
      else { const pg = sec.pages.slice().sort((a, b) => q.mods[a.i].solved - q.mods[b.i].solved); box.innerHTML = pg.map(x => `<div class="card bmod page k-${x.k} ${q.mods[x.i].solved ? 'solved' : ''}"><div class="bhead"><b>${BOMB_ICON[x.k]} ${T('bombMods')[x.k]}</b><small>${q.mods[x.i].solved ? '✅ ' + T('bombSolved') : T('bombPage')}</small></div>${q.mods[x.i].solved ? '' : bombPage(x.k, x.p)}</div>`).join(''); }
      $('#lockstrip').innerHTML = S.players.filter(p => p.online).map(p => `<div class="lchip ${p.pid === q.holder ? 'done' : ''}" style="--pc:${p.color}"><span>${p.avatar}</span>${esc(p.name)}<i>${p.pid === q.holder ? '✂️' : '📖'}</i></div>`).join('');
    }
    if (q.ev && q.ev.n > BM.ev) {
      BM.ev = q.ev.n; const el = $(`[data-m="${q.ev.i}"]`);
      if (q.ev.k === 'bad') { Sound.sweep(320, 90, 0.35, 'sawtooth', 0.1); shake(el || $('#bombRole')); $('#bombLife').classList.remove('hit'); void $('#bombLife').offsetWidth; $('#bombLife').classList.add('hit'); if (!q.over) toast('💥 ' + T('bombBad', { n: BOMB_LIVES - q.bad })); }
      if (q.ev.k === 'ok' && hold) Sound.beep(620, 0.07, 'triangle', 0.1);
      if (q.ev.k === 'solved') { Sound.beep(660, 0.1, 'triangle', 0.12); Sound.beep(880, 0.18, 'triangle', 0.12, 0.1); }
    }
  }
  // Was der Entschärfer sieht und bedient
  function bombMod(k, w, i) {
    const L = BM.loc[i] = BM.loc[i] || (k === 'sw' ? [0, 0, 0, 0, 0] : k === 'mix' ? BOMB_FOOD.map(() => 0) : k === 'dial' ? 25 : null), ok = `<button class="btn primary bok" data-ok="1">${T('bombOk')}</button>`;
    if (k === 'keys') return `${w.lamp == null ? '' : `<p class="bline">${T('bombLamp')} ${bLamp(w.lamp)}</p>`}<div class="bkeys">${w.sy.map((s, n) => `<button class="${w.done.includes(n) ? 'on' : ''}" data-v="${n}" ${w.done.includes(n) ? 'disabled' : ''}>${s}</button>`).join('')}</div>`;
    if (k === 'sw') return `<p class="bline">${T('bombLamp')} ${bLamp(w.lamp)}</p><div class="bsw">${L.map((v, n) => `<button class="${v ? 'up' : ''}" data-s="${n}" aria-label="${n + 1}"><i></i></button>`).join('')}</div>${ok}`;
    if (k === 'dial') return `<div class="bdial"><span class="bsym">${w.s}</span><span class="bnum">${w.n}</span></div><div class="snslide"><button class="btn snstep" data-d="-1">−</button><input type="range" min="0" max="50" value="${L}" data-r="1"><button class="btn snstep" data-d="1">+</button></div><div class="bval" data-val="1">${L}</div>${ok}`;
    if (k === 'path') return `${w.mark == null ? '' : `<p class="bline">${T('bombMap')} <b class="bmk">${bMark(w.mark)}</b></p>`}${bombGrid(n => { const near = Math.abs(n % 5 - w.at % 5) + Math.abs(Math.floor(n / 5) - Math.floor(w.at / 5)) === 1; return `<button data-v="${n}" class="${n === w.at ? 'at' : near ? 'near' : ''} ${w.seen.includes(n) ? 'seen' : ''}" ${near ? '' : 'disabled'}>${n === w.at ? '🐭' : n === w.to ? '🧀' : ''}</button>`; })}`;
    if (k === 'mix') return `<div class="bdial"><span class="bsym">${w.g}</span></div><div class="bmix">${BOMB_FOOD.map((f, n) => `<button data-f="${n}">${f}<b>${L[n]}</b></button>`).join('')}</div><div class="bbtns"><button class="btn" data-zero="1">🗑️ ${T('bombEmpty')}</button>${ok}</div>`;
    return `<div class="bfaces">${w.f.map((f, n) => `<button data-v="${n}" ${w.out.includes(n) ? 'disabled' : ''}>${bombFace(f)}</button>`).join('')}</div>`;
  }
  const bombGrid = cell => `<div class="bgrid"><span></span>${[...'ABCDE'].map(c => `<span>${c}</span>`).join('')}${[0, 1, 2, 3, 4].map(y => `<span>${y + 1}</span>${[0, 1, 2, 3, 4].map(x => cell(y * 5 + x)).join('')}`).join('')}</div>`;
  // Was die Helfer lesen
  function bombPage(k, p) {
    if (k === 'keys') return `<p class="bline">${p.up == null ? T('bombKeysUp') : `${bLamp(p.up)} ${T('bombKeysUp')}<br>${bLamp(1 - p.up)} ${T('bombKeysDown')}`}</p><div class="btab">${p.t.map(([s, n]) => `<span>${s}<b>${n}</b></span>`).join('')}</div>`;
    if (k === 'sw') return `<p class="bline">${T('bombSwTip')}</p>${p.pat.map((x, c) => `<div class="bswrow">${bLamp(c)}<div class="bsw sm">${x.map(v => `<span class="${v ? 'up' : ''}"><i></i></span>`).join('')}</div></div>`).join('')}`;
    if (k === 'dial') return `<p class="bline">${T('bombDialTip')}</p><div class="brule">${p.r.map(([s, op, a, b]) => `<div><span>${s}</span><b>${op === 'mul' ? `N × ${a}${b ? (b > 0 ? ` + ${b}` : ` − ${-b}`) : ''}` : op === 'add' ? `N + ${b}` : `${b} − N`}</b></div>`).join('')}</div>`;
    if (k === 'path') return `<p class="bline">${T(p.mark ? 'bombPathTip2' : 'bombPathTip')}</p><div class="bmaps">${p.maps.map((m, i) => `<div>${p.mark ? `<b class="bmk">${bMark(i)}</b>` : ''}${bombGrid(n => `<i class="${m.includes(n) ? 'mine' : ''}">${m.includes(n) ? '💥' : ''}</i>`)}</div>`).join('')}</div>`;
    if (k === 'mix') return `<p class="bline">${T('bombMixTip')}</p><div class="brule">${p.rec.map(([g, r]) => `<div><span>${g}</span><b>${r.map((n, i) => (n ? `${n}${BOMB_FOOD[i]}` : '')).filter(Boolean).join(' ')}</b></div>`).join('')}</div>`;
    return `<p class="bline">${T('bombFaceTip')}</p><div class="bwanted">${bombFace(p.f)}</div>`;
  }
  function bombBind(box, sec) {
    $$('.bmod[data-m]', box).forEach(el => {
      const i = +el.dataset.m, L = BM.loc[i], go = v => { if (S.q.over) return; send({ t: 'guess', a: 'do', i, v }); };
      $$('[data-v]', el).forEach(b => b.onclick = () => go(+b.dataset.v));
      $$('[data-s]', el).forEach(b => b.onclick = () => { const n = +b.dataset.s; L[n] = L[n] ? 0 : 1; b.classList.toggle('up', !!L[n]); Sound.pop(); });
      $$('[data-f]', el).forEach(b => b.onclick = () => { const n = +b.dataset.f; L[n] = L[n] >= 5 ? 0 : L[n] + 1; $('b', b).textContent = L[n]; Sound.pop(); });
      const z = $('[data-zero]', el); if (z) z.onclick = () => { L.fill(0); $$('[data-f] b', el).forEach(x => { x.textContent = 0; }); Sound.pop(); };
      const r = $('[data-r]', el), set = v => { BM.loc[i] = clamp(v, 0, 50); r.value = BM.loc[i]; $('[data-val]', el).textContent = BM.loc[i]; };
      if (r) { r.oninput = () => set(+r.value); $$('[data-d]', el).forEach(b => b.onclick = () => set(BM.loc[i] + +b.dataset.d)); }
      const ok = $('[data-ok]', el); if (ok) ok.onclick = () => go(BM.loc[i]);
    });
  }
  const bombTime = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
  function renderBombReveal() {
    const R = S.reveal, h = pById(R.holder);
    app().innerHTML = `
      <section class="screen reveal bombrev">
        <div class="gamebar"><div class="pill">💣 <b>${S.round}</b> / ${S.total}</div>${timerHtml()}</div>
        <div class="card bombres ${R.ok ? 'ok' : 'no'}"><div class="bbig">${R.ok ? '🎉' : '💥'}</div><h2>${T({ win: 'bombWin', boom: 'bombBoom', time: 'bombTimeUp', alone: 'bombAlone', stop: 'bombStop' }[R.why])}</h2>
          <p>${T('bombHeld', { name: esc(h?.name || '?') })} · ${T('bombErr', { n: R.bad })}${R.ok ? ` · ⏱️ ${T('bombLeft', { t: bombTime(R.left) })}` : ''}</p>
          <div class="bresm">${R.mods.map(m => `<div class="${m.solved ? 'ok' : ''}"><span>${m.solved ? '✅' : '❌'}</span><b>${BOMB_ICON[m.k]} ${T('bombMods')[m.k]}</b><small>${m.own.map(p => pById(p)?.avatar || '').join(' ')}</small></div>`).join('')}</div>
          <div class="bpts">+${R.pts} <small>${T('bombAll')}</small></div></div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    if (R.ok) { confetti(); Sound.win(); } else if (R.why !== 'stop') { Sound.noise(1.1, 0.25, 0, 'lowpass', 900, 60); app().firstElementChild.classList.add('boom'); }
    renderRevealFooter();
  }
  // Endstand: ein gemeinsames Ergebnis statt Siegertreppchen
  function renderBombFinal() {
    const L = S.final?.bomb || [], ok = L.filter(b => b.ok).length, pts = L.reduce((a, b) => a + b.pts, 0), share = L.length ? ok / L.length : 0, stars = share === 1 ? 3 : share >= 0.6 ? 2 : ok ? 1 : 0;
    const award = (icon, title, pid, text) => (pById(pid) ? `<div class="award"><div class="aicon">${icon}</div><div><div class="atitle">${title}</div><div><b>${esc(pById(pid).name)}</b> ${text}</div></div></div>` : '');
    const fast = L.filter(b => b.ok).sort((a, b) => a.ms - b.ms)[0], calm = L.filter(b => b.ok && !b.bad && b !== fast)[0], wild = L.filter(b => b.bad).sort((a, b) => b.bad - a.bad)[0];
    app().innerHTML = `
      <section class="screen final bombfinal">
        <h1 class="final-title">${T(share === 1 ? 'bombF3' : stars === 2 ? 'bombF2' : ok ? 'bombF1' : 'bombF0')}</h1>
        <div class="bstars">${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}">⭐</span>`).join('')}</div>
        <p class="bsum">${T('bombSum', { n: ok, t: L.length, p: pts })}</p>
        <div class="final-grid"><div class="card"><h3>${T('bombList')}</h3>${L.map((b, i) => { const p = pById(b.holder); return `<div class="frow" style="--pc:${p?.color || '#888'}"><span class="rk">${b.ok ? '✅' : '💥'}</span><span>${p?.avatar || '❔'}</span><b>${esc(p?.name || '?')}</b><span class="fx">${b.n}/${b.t}${b.ok ? ` · ${bombTime(b.ms)}` : ''}</span><span class="fs">+${b.pts}</span></div>`; }).join('')}</div>
        <div class="card"><h3>${T('awards')}</h3>${(fast ? award('⚡', T('bombFastA'), fast.holder, T('bombFastX', { t: bombTime(fast.ms) })) : '') + (calm ? award('🧊', T('bombCalmA'), calm.holder, T('bombCalmX')) : '') + (wild ? award('🔥', T('bombWildA'), wild.holder, T('bombWildX', { n: wild.bad })) : '') || `<p class="hint">${T('noAwards')}</p>`}</div></div>
        <div class="lobby-cta">${isHost() ? `<button class="btn primary huge" id="againBtn">${T('again')}</button>` : `<div class="waiting">${T('waitRematch')}</div>`}</div>
      </section>`;
    if (isHost()) $('#againBtn').onclick = toLobby; if (ok) confetti();
  }
