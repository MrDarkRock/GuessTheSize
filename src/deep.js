  // =====================================================================
  //  TIEFGANG (Derin Dalış): Alle bekommen dieselbe Aufgabe („Nenne eine Frucht …“) und tippen geheim Antworten.
  //  Je seltener die Antwort, desto mehr Punkte (6 Stufen: 10, 15, 30, 60, 85, 100). Hatte sie noch jemand, wird geteilt.
  //  Fragen, Stufen und Erkennung stammen aus dem Spiel Tiefgang (src/deep/fragen-*.js), gespielt wie dort „Gemeinsam tauchen“.
  //  Der Host prüft jede Antwort und meldet sie nur dem Spieler zurück.
  //  (wird von build.js an der Stelle /* @include deep.js */ in game.js eingefügt)
  // =====================================================================
  const DEEPQ = window.FRAGEN || { de: [], tr: [] };
  const DEEP_PKT = [10, 15, 30, 60, 85, 100], DEEP_EMOJI = ['🫧', '🧠', '🐟', '🦞', '🦑', '💎'], DEEP_COL = ['#b9cad9', '#ffb074', '#5fe0ef', '#ff8288', '#b69bff', '#ffd166'], DEEP_MAX = 12;
  const DEEPCATS = { all: { e: '🎲' }, g: { e: '🌿' }, w: { e: '🔤' }, f: { e: '🎬' }, s: { e: '⚽' }, e: { e: '🗺️' }, m: { e: '🎵' }, k: { e: '🍽️' } };
  const DEEPBY = Object.fromEntries(['de', 'tr'].map(l => [l, Object.fromEntries((DEEPQ[l] || []).map(q => [q.id, q]))]));
  const DEEP_IDS = (DEEPQ.de || []).map(q => q.id).filter(i => DEEPBY.tr[i]);
  const deepCatName = k => (T('deepCats') || {})[k] || k;
  const deepCount = k => DEEP_IDS.filter(i => k === 'all' || DEEPBY.de[i].tag === k).length;

  // ---------- Antworten erkennen (aus Tiefgang übernommen, Sprache als Parameter) ----------
  const dGlatt = (s, l) => { s = s.normalize('NFC').toLocaleLowerCase(l).replace(/ß/g, 'ss').replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/đ/g, 'd').replace(/ł/g, 'l').replace(/&/g, l === 'de' ? ' und ' : ' ve '); if (l === 'de') s = s.replace(/^\s*(der|die|das|den|dem|ein|eine|einen)\s+(?=\S)/, ''); else s = s.replace(/^\s*bir\s+(?=\S)/, ''); return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^\p{L}\p{N}]/gu, ''); };
  const dLang = (s, l) => dGlatt(s.toLocaleLowerCase(l).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'), l);
  const dStamm = (s, l) => { if (l === 'tr') s = s.replace(/(mak|mek)$/, ''); const m = l === 'de' ? /(ern|en|er|es|e|n|s)$/ : /(lari|leri|lar|ler|si|su|i|u)$/; const k = s.replace(m, ''); return k.length > 3 ? k : s; };
  function dAbstand(a, b, max) { if (Math.abs(a.length - b.length) > max) return 99; let v2, v = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) { n[j] = Math.min(v[j] + 1, n[j - 1] + 1, v[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) n[j] = Math.min(n[j], v2[j - 2] + 1); } v2 = v; v = n; } return v[b.length]; }
  const dSpeicher = {};
  function deepListe(l, id) {
    const k = l + id; if (dSpeicher[k]) return dSpeicher[k];
    const stufen = DEEPBY[l][id].sets.split('\n').map(z => z.split(',').map(x => x.trim())), keys = new Map(), st = new Map(), klar = stufen.map(() => []);
    stufen.forEach((z, t) => z.forEach(x => { const al = x.split('='), e = { t, wort: al[0] }; if (!keys.has(dGlatt(al[0], l))) klar[t].push(al[0]); for (const a of al) for (const key of l === 'de' ? [dGlatt(a, l), dLang(a, l)] : [dGlatt(a, l)]) if (key && !keys.has(key)) { keys.set(key, e); const q = dStamm(key, l); if (!st.has(q)) st.set(q, e); } }));
    return dSpeicher[k] = { stufen: klar, keys, st };
  }
  function deepFinde(l, id, text) {
    const { keys, st } = deepListe(l, id), k = dGlatt(text, l); if (!k) return null; if (keys.has(k)) return keys.get(k); const q = dStamm(k, l); if (keys.has(q)) return keys.get(q); if (st.has(q)) return st.get(q);
    const max = k.length < 5 ? 0 : k.length < 8 ? 1 : 2; let best = null, d0 = max + 1; if (!max) return null;
    for (const [key, e] of keys) { if (key.length < 4 || (k.length < 8 && key[0] !== k[0])) continue; const d = dAbstand(k, key, max); if (d < d0 || (d === d0 && best && e.t < best.t)) { d0 = d; best = e; } }
    return best;
  }

  // ---------- Host ----------
  function buildDeepRounds() {
    const lang = H.settings.deeplang === 'de' ? 'de' : 'tr', cats = pickedCats(H.settings.deepcat || [], DEEPCATS);
    const pool = shuffle(DEEP_IDS.filter(i => cats.includes(DEEPBY.de[i].tag)));
    const fresh = pool.filter(i => !H.used.has('deep-' + i)), order = [...fresh, ...pool.filter(i => !fresh.includes(i))];
    return order.slice(0, Math.min(H.settings.rounds, order.length)).map(qid => ({ type: 'deep', qid, lang }));
  }
  function startDeepRound(spec) {
    H.used.add('deep-' + spec.qid);
    H.q = { type: 'deep', id: `deep-${H.gid || 0}-${H.round}`, qid: spec.qid, lang: spec.lang, ans: {}, done: {} };
    H.range = null; H.banned = {}; H.guesses = {}; H.reveal = null; H.phase = 'question';
    const ms = H.settings.time * 1000 + INTRO_MS;
    H.ttot = 0; H.deadlineAt = Date.now() + ms; H.qStart = Date.now() + INTRO_MS;
    clearTimeout(H.timer); H.timer = setTimeout(endDeepRound, ms + 300);
    publish();
  }
  // Eigene Antworten nach einer Neuverbindung wieder zustellen
  function deepSecrets(pid) { const q = H.q; if (q?.type === 'deep') sendTo(pid, { t: 'deepMine', gid: H.gid || 0, r: H.round, list: q.ans[pid] || [], done: !!q.done[pid] }); }
  function deepCheck() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'deep') return;
    const on = H.players.filter(p => p.online);
    if (on.length && on.every(p => q.done[p.pid])) { clearTimeout(H.timer); H.timer = setTimeout(endDeepRound, 700); }
  }
  function deepIn(pid, d) {
    const q = H.q, reply = m => sendTo(pid, { ...m, gid: H.gid || 0, r: H.round });
    if (q.done[pid]) return;
    if (d.a === 'done') { q.done[pid] = 1; H.guesses[pid] = { locked: true }; publish(); return deepCheck(); }
    if (d.a !== 'ans') return;
    const txt = String(d.txt || '').slice(0, 60).trim(); if (!txt) return;
    const mine = q.ans[pid] = q.ans[pid] || [];
    const e = deepFinde(q.lang, q.qid, txt);
    if (!e) return reply({ t: 'deepNo', code: 'echo', x: txt });
    if (mine.some(m => m.wort === e.wort)) return reply({ t: 'deepNo', code: 'dup', x: e.wort });
    if (mine.length >= DEEP_MAX) return reply({ t: 'deepNo', code: 'full', x: txt });
    mine.push({ wort: e.wort, t: e.t });
    reply({ t: 'deepOk', wort: e.wort, tier: e.t });
    publish();
  }
  function endDeepRound() {
    clearTimeout(H.timer);
    const q = H.q, before = rankOf(H.players), res = [], all = H.settings.deepscore === 1;
    H.deepStats = H.deepStats || {};
    const st = pid => (H.deepStats[pid] = H.deepStats[pid] || { pts: 0, best: -1, bestW: '', n: 0, solo: 0 });
    const zahl = {};
    for (const list of Object.values(q.ans)) for (const e of list) zahl[e.wort] = (zahl[e.wort] || 0) + 1;
    for (const p of H.players) {
      const list = q.ans[p.pid] || [];
      if (!list.length && !p.online) continue;
      const w = list.map(e => ({ ...e, k: zahl[e.wort], p: Math.round(DEEP_PKT[e.t] / zahl[e.wort]) })).sort((a, b) => b.p - a.p || b.t - a.t);
      const pts = all ? w.reduce((a, e) => a + e.p, 0) : w[0]?.p || 0;
      res.push({ pid: p.pid, best: w[0] || null, n: w.length, words: w.slice(0, DEEP_MAX), pts });
      const s = st(p.pid); s.pts += pts; s.n += w.length; s.solo += w.filter(e => e.k === 1 && e.t >= 3).length;
      if (w[0] && (w[0].t > s.best)) { s.best = w[0].t; s.bestW = w[0].wort; }
    }
    const top = Math.max(0, ...res.map(r => r.pts));
    for (const r of res) {
      const p = findP(r.pid); if (!p) continue;
      if (top > 0 && r.pts === top) { r.crown = true; p.wins++; }
      p.score += r.pts;
    }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid)?.score || 0; r.move = before[r.pid] - after[r.pid]; }
    res.sort((a, b) => b.pts - a.pts || (b.best?.t ?? -1) - (a.best?.t ?? -1));
    // „Das wäre tief gewesen“: seltene Antworten, die keiner hatte
    const said = new Set(Object.keys(zahl)), L2 = deepListe(q.lang, q.qid).stufen;
    const miss = [5, 4, 3].flatMap(t => shuffle(L2[t].filter(w => !said.has(w))).slice(0, 2).map(wort => ({ wort, t }))).slice(0, 5);
    H.reveal = { qid: q.qid, lang: q.lang, res, miss, all };
    H.phase = 'reveal'; H.ttot = 0;
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }
  const deepPublic = q => ({ type: 'deep', id: q.id, qid: q.qid, lang: q.lang, cnt: Object.fromEntries(Object.entries(q.ans).map(([p, l]) => [p, l.length])), done: Object.keys(q.done) });

  // ---------- Client ----------
  let deepSec = { key: '', list: [], done: false };
  const deepKey = () => `${S?.gid || 0}|${S?.round}`;
  const myDeep = () => { if (deepSec.key !== deepKey()) deepSec = { key: deepKey(), list: [], done: false }; return deepSec; };
  const deepFrage = (lang, qid) => DEEPBY[lang]?.[qid]?.frage || '?';
  function deepMsgIn(d) {
    if (`${d.gid}|${d.r}` !== deepKey()) return;
    const m = myDeep();
    if (d.t === 'deepMine') { m.list = d.list || []; m.done = !!d.done; }
    if (d.t === 'deepOk') { m.list.push({ wort: d.wort, t: d.tier }); Sound.beep(300 + d.tier * 110, 0.12, 'triangle', 0.1); deepInfo(`${DEEP_EMOJI[d.tier]} ${T('deepTiers')[d.tier]} · ${DEEP_PKT[d.tier]} · ${T('deepMore')}`, true); }
    if (d.t === 'deepNo') { Sound.beep(170, 0.14, 'square', 0.05); shake($('#deepIn')); deepInfo(T(d.code === 'dup' ? 'deepDup' : d.code === 'full' ? 'deepFull' : 'deepEcho', { x: esc(d.x) }), false); }
    deepUi();
  }
  function deepInfo(html, ok) { const el = $('#deepInfo'); if (el) { el.innerHTML = html; el.className = 'deepinfo ' + (ok ? 'ok' : 'no'); } }
  function mountDeep(q, keep) {
    const other = q.lang !== window.I18N.lang;
    app().innerHTML = `
      <section class="screen deepq">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill deepbrand">🦐 TIEFGANG</div>
          ${timerHtml()}
        </div>
        <div class="card deepcard">
          <small class="deepcat">${DEEPCATS[DEEPBY.de[q.qid]?.tag]?.e || ''} ${deepCatName(DEEPBY.de[q.qid]?.tag)}</small>
          <h2 class="deepfrage">${esc(deepFrage(q.lang, q.qid))}</h2>
          ${other ? `<small class="mhint">${T('deepLangNote', { l: T('deepLangName')[q.lang] })}</small>` : ''}
          <form class="qinput deepform" id="deepForm" autocomplete="off"><input id="deepIn" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" placeholder="${T('deepPh')}"><button class="btn primary" id="deepSend">${T('deepSend')}</button></form>
          <p class="deepinfo" id="deepInfo">${T('deepHint')}</p>
          <div class="deepmine" id="deepMine"></div>
          <button class="btn" id="deepDone">✅ ${T('deepDone')}</button>
        </div>
        <div class="lockstrip" id="lockstrip"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>🦐</b><em>${T('deepIntro')}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    $('#deepForm').onsubmit = e => {
      e.preventDefault();
      const inp = $('#deepIn'), txt = inp.value.trim(); if (!txt || myDeep().done) return;
      send({ t: 'guess', a: 'ans', txt }); inp.value = '';
    };
    $('#deepDone').onclick = () => { const m = myDeep(); if (m.done) return; m.done = true; send({ t: 'guess', a: 'done' }); deepUi(); };
    deepUi();
    setTimeout(() => { const i = $('#deepIn'); if (i && !chatTyping() && !myDeep().done && matchMedia('(pointer: fine)').matches) i.focus(); }, keep ? 0 : INTRO_MS);
  }
  function deepUi() {
    const q = S?.q; if (!q || q.type !== 'deep' || !$('#deepMine')) return;
    const m = myDeep(), done = m.done || q.done.includes(me.pid);
    $('#deepMine').innerHTML = [...m.list].sort((a, b) => b.t - a.t).map(e => `<span class="dchip" style="--f:${DEEP_COL[e.t]}">${DEEP_EMOJI[e.t]} ${esc(e.wort)} <b>${DEEP_PKT[e.t]}</b></span>`).join('');
    $('#deepIn').disabled = done; $('#deepSend').disabled = done; $('#deepDone').disabled = done;
    if (done) deepInfo(T('deepWait'), true);
    G.locked = done;
  }
  function renderDeepReveal() {
    const R = S.reveal;
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      const b = r.best;
      const tip = b ? `<span class="dchip" style="--f:${DEEP_COL[b.t]}">${DEEP_EMOJI[b.t]} ${esc(b.wort)}</span><small>${T('deepTiers')[b.t]}${b.k > 1 ? ` · ${T('deepShared', { p: DEEP_PKT[b.t], k: b.k })}` : ''}${r.n > 1 ? ` · ${T('deepN', { n: r.n })}` : ''}</small>` : T('noAnswer');
      const more = R.all && r.words.length > 1 ? `<div class="dwords">${r.words.slice(1).map(e => `<span class="dchip sm" style="--f:${DEEP_COL[e.t]}">${esc(e.wort)} <b>${e.p}</b></span>`).join('')}</div>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.5 + i * 0.08}s">
        <div class="rk">${i + 1}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.crown ? `<span class="tag crown">${T('tagCrown')}</span>` : ''}</div></div>
        <div class="rg deeptip">${tip}${more}</div>
        <div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal deeprev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="pill deepbrand">🦐 TIEFGANG</div>${timerHtml()}</div>
        <div class="card deepsol"><h2 class="deepfrage">${esc(deepFrage(R.lang, R.qid))}</h2></div>
        ${teamStrip()}
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('deepBest')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows || `<p class="hint">${T('nobody')}</p>`}
        </div>
        ${R.miss.length ? `<div class="card deepmiss"><small>${T('deepMiss')}</small><div>${R.miss.map(e => `<span class="dchip" style="--f:${DEEP_COL[e.t]}">${DEEP_EMOJI[e.t]} ${esc(e.wort)} <b>${DEEP_PKT[e.t]}</b></span>`).join('')}</div></div>` : ''}
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    const mine = R.res.find(r => r.pid === me.pid);
    if (mine?.best?.t >= 4) { confetti(); Sound.win(); }
    renderRevealFooter();
  }
  function deepAwards(F, award, mostWins) {
    const st = Object.entries(F.deep || {});
    const top = f => { const e = st.filter(([, s]) => f(s) > 0).sort((a, b) => f(b[1]) - f(a[1]))[0]; return e ? { pid: e[0], v: f(e[1]), s: e[1] } : null; };
    const deep = top(s => s.best + 1), many = top(s => s.n), solo = top(s => s.solo);
    return [
      deep ? award(DEEP_EMOJI[deep.v - 1], T('deepFindA'), deep, T('deepFindX', { w: esc(deep.s.bestW), t: T('deepTiers')[deep.v - 1] })) : '',
      solo ? award('🦑', T('deepSoloA'), solo, T('deepSoloX', { n: solo.v })) : '',
      many ? award('🐟', T('deepManyA'), many, T('deepManyX', { n: many.v })) : '',
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : '',
    ].join('');
  }
