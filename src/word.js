  // =====================================================================
  //  WORD CLASH: wie „Kelime Oyunu“. Definition und Buchstabenkästchen (4 bis 10 Buchstaben),
  //  jeder kann für sich Buchstaben nehmen („Harf alayım“), jeder Buchstabe und jeder falsche Tipp kostet 100.
  //  Das Wort kennt nur der Host; genommene Buchstaben bekommt jeder Spieler einzeln, die anderen sehen nur, dass und wo einer genommen wurde.
  //  (wird von build.js an der Stelle /* @include word.js */ in game.js eingefügt)
  // =====================================================================
  const WORDW = window.WORDW || {};
  const WORD_STEP = 100;
  const wordLen = w => [...w].length;
  const wordLangs = () => Object.keys(WORDW);

  // ---------- Host ----------
  function buildWordRounds() {
    const lang = WORDW[H.settings.wordlang] ? H.settings.wordlang : 'tr', list = WORDW[lang];
    // Wie in der Sendung: von kurz nach lang, jede Länge gleich oft
    const per = Math.max(1, Math.round(H.settings.rounds / 7)), rounds = [];
    for (let n = 4; n <= 10; n++) {
      const pool = shuffle(list.map((w, i) => i).filter(i => wordLen(list[i][0]) === n));
      const fresh = pool.filter(i => !H.used.has(`word-${lang}-${i}`));
      for (let k = 0; k < per; k++) { const i = (fresh[k] ?? pool[k % pool.length]); if (i != null) rounds.push({ type: 'word', lang, i }); }
    }
    return rounds;
  }
  function startWordRound(spec) {
    const [w, def] = WORDW[spec.lang][spec.i];
    H.q = { type: 'word', id: `word-${spec.lang}-${spec.i}-${H.round}`, lang: spec.lang, w, def, n: wordLen(w), acc: [qnorm(w)] };
    H.used.add(`word-${spec.lang}-${spec.i}`);
    H.range = null;
  }
  const wordG = pid => (H.guesses[pid] = H.guesses[pid] || { taken: [], wrong: 0, ok: false, locked: false });
  function wordIn(pid, d) {
    const q = H.q, g = wordG(pid);
    if (g.ok) return;
    if (d.a === 'letter') {
      // Mindestens ein Buchstabe bleibt verdeckt
      const free = [...Array(q.n).keys()].filter(i => !g.taken.includes(i));
      if (free.length <= 1) return;
      const i = free[Math.floor(Math.random() * free.length)];
      g.taken.push(i);
      sendTo(pid, { t: 'wordL', gid: H.gid || 0, r: H.round, i, ch: [...q.w][i] });
      return publish();
    }
    if (d.a === 'guess') {
      const txt = String(d.txt || '').replace(/\s+/g, '').slice(0, 20);
      if (!txt || !spamGuard(spamOf(pid, 'word'), 8, 5000, 3000).ok) return;
      if (qnorm(txt) === qnorm(q.w)) {
        Object.assign(g, { ok: true, locked: true, t: Date.now() });
        sendTo(pid, { t: 'wordOk', gid: H.gid || 0, r: H.round, w: q.w });
        publish(); return checkAllLocked();
      }
      g.wrong++;
      return sendTo(pid, { t: 'wordNo', gid: H.gid || 0, r: H.round, txt });
    }
  }
  // Nach Neuverbindung: genommene Buchstaben und ggf. Lösung erneut schicken
  function wordSecrets(pid) {
    const g = H.guesses[pid]; if (!g || H.q?.type !== 'word') return;
    for (const i of g.taken) sendTo(pid, { t: 'wordL', gid: H.gid || 0, r: H.round, i, ch: [...H.q.w][i] });
    if (g.ok) sendTo(pid, { t: 'wordOk', gid: H.gid || 0, r: H.round, w: H.q.w });
  }
  const wordValue = (n, g) => Math.max(0, (n - g.taken.length - g.wrong) * WORD_STEP);
  function endWordRound() {
    const q = H.q, before = rankOf(H.players), res = [];
    H.wordStats = H.wordStats || {};
    const st = pid => (H.wordStats[pid] = H.wordStats[pid] || { ok: 0, clean: 0, letters: 0 });
    for (const p of H.players) {
      const g = H.guesses[p.pid];
      if (!g) { if (p.online) res.push({ pid: p.pid, ok: false, taken: 0, wrong: 0, ms: null, pts: 0 }); continue; }
      const pts = g.ok ? wordValue(q.n, g) : 0, ms = g.ok ? Math.max(0, g.t - H.qStart) : null;
      res.push({ pid: p.pid, ok: g.ok, taken: g.taken.length, wrong: g.wrong, ms, pts });
      const s = st(p.pid); s.letters += g.taken.length; if (g.ok) { s.ok++; if (!g.taken.length && !g.wrong) s.clean++; }
    }
    // Rundensieg: wer das Wort am schnellsten hatte (+100)
    const rights = res.filter(r => r.ok);
    if (rights.length) { const m = Math.min(...rights.map(r => r.ms)); rights.filter(r => r.ms === m).forEach(r => { r.crown = true; r.pts += 100; }); }
    roundExtras(res, r => r.ok);
    for (const r of res) {
      const p = findP(r.pid);
      p.score += r.pts;
      if (r.crown) p.wins++;
      if (r.ok) p.hits++;
    }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    res.sort((a, b) => b.pts - a.pts || (a.ms ?? 1e12) - (b.ms ?? 1e12));
    H.reveal = { w: q.w, def: q.def, n: q.n, lang: q.lang, res };
    H.phase = 'reveal';
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }
  // tk: welche Kästchen jeder schon aufgedeckt hat (nur die Stellen, nie die Buchstaben, sonst lohnt sich Abwarten)
  const wordPublic = q => ({ type: 'word', id: q.id, n: q.n, def: q.def, lang: q.lang, tk: Object.fromEntries(Object.entries(H.guesses).filter(([, g]) => g.taken?.length).map(([pid, g]) => [pid, g.taken])) });

  // ---------- Client ----------
  let wordSec = { key: '', rev: {}, ok: null, wrong: 0 };
  const wordKey = () => `${S?.gid || 0}|${S?.round}`;
  const mySec = () => { if (wordSec.key !== wordKey()) wordSec = { key: wordKey(), rev: {}, ok: null, wrong: 0 }; return wordSec; };
  function wordMsgIn(d) {
    if (`${d.gid}|${d.r}` !== wordKey()) return;
    const w = mySec();
    if (d.t === 'wordL') { w.rev[d.i] = d.ch; Sound.pop(); }
    if (d.t === 'wordOk') { w.ok = d.w; Sound.win(); confetti(); }
    if (d.t === 'wordNo') { w.wrong++; Sound.beep(180, 0.2, 'sawtooth', 0.07); shake($('#wordBoxes')); toast('✗ ' + T('wordWrong', { w: esc(d.txt) })); }
    wordUi();
  }
  function mountWord(q, keep) {
    app().innerHTML = `
      <section class="screen wordq">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill wordbrand">🔤 WORD CLASH</div>
          <div class="pill wordlen">${T('wordLen', { n: q.n })}</div>
          ${timerHtml()}
        </div>
        <div class="card wordcard">
          <div class="worddef">${esc(q.def)}</div>
          <div class="wordboxes" id="wordBoxes" style="--n:${q.n}">${Array.from({ length: q.n }, (_, i) => `<span class="wbox" data-i="${i}"></span>`).join('')}</div>
          <div class="wordfeed" id="wordFeed" aria-live="polite"></div>
          <div class="wordval"><span>${T('wordValue')}</span><b id="wordVal"></b></div>
          <div class="wordacts">
            <button class="btn wordletter" id="wordLetter">🔡 ${T('wordLetter')} <small>−${WORD_STEP}</small></button>
          </div>
          <form class="qinput wordform" id="wordForm" autocomplete="off"><input id="wordIn" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${T('wordPh')}"><button class="btn primary" id="wordSend">${T('wordSend')}</button></form>
          <small class="hint" id="wordHint">${T('wordHint')}</small>
        </div>
        <div class="lockstrip" id="lockstrip"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>🔤</b><em>${T('wordLen', { n: q.n })}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    $('#wordLetter').onclick = () => { const w = mySec(); if (w.ok || Object.keys(w.rev).length >= q.n - 1) return; send({ t: 'guess', a: 'letter' }); };
    $('#wordForm').onsubmit = e => {
      e.preventDefault();
      const inp = $('#wordIn'), txt = inp.value.trim(); if (!txt || mySec().ok) return;
      send({ t: 'guess', a: 'guess', txt }); inp.value = '';
    };
    wordUi();
    setTimeout(() => { const i = $('#wordIn'); if (i && !chatTyping() && !mySec().ok && matchMedia('(pointer: fine)').matches) i.focus(); }, keep ? 0 : INTRO_MS);
  }
  // Kleine Kästchenreihe im Spielerstreifen: gelb = Buchstabe genommen
  const wordMini = (q, pid) => `<span class="wmini">${Array.from({ length: q.n }, (_, i) => `<u class="${(q.tk?.[pid] || []).includes(i) ? 'on' : ''}"></u>`).join('')}</span>`;
  // Meldung im Kasten, wenn ein anderer gerade einen Buchstaben genommen hat
  function wordFeed(q, w) {
    const tk = q.tk || {}, old = w.tk; w.tk = tk; if (!old) return;
    const p = S.players.find(p => p.pid !== me.pid && (tk[p.pid] || []).length > (old[p.pid] || []).length); if (!p) return;
    const el = $('#wordFeed'); el.innerHTML = `<span style="--pc:${p.color}">${p.avatar} <b>${esc(p.name)}</b> ${T('wordFeed', { n: tk[p.pid].length })}</span>`;
    Sound.beep(620, 0.07, 'sine', 0.05);
    clearTimeout(w.feedT); w.feedT = setTimeout(() => { if (el.isConnected) el.innerHTML = ''; }, 3500);
  }
  function wordUi() {
    const q = S?.q; if (!q || q.type !== 'word' || !$('#wordBoxes')) return;
    const w = mySec(), solved = w.ok ? [...w.ok] : null;
    $$('#wordBoxes .wbox').forEach((b, i) => {
      const ch = solved ? solved[i] : w.rev[i] || '';
      b.textContent = ch; b.classList.toggle('on', !!ch); b.classList.toggle('ok', !!solved);
    });
    wordFeed(q, w);
    const val = Math.max(0, (q.n - Object.keys(w.rev).length - w.wrong) * WORD_STEP);
    $('#wordVal').textContent = solved ? `✓ ${val}` : val;
    const done = !!solved, noMore = Object.keys(w.rev).length >= q.n - 1;
    $('#wordLetter').disabled = done || noMore;
    $('#wordIn').disabled = done; $('#wordSend').disabled = done;
    $('#wordHint').textContent = done ? T('wordSolved') : T('wordHint');
    G.locked = done;
  }
  function renderWordReveal() {
    const R = S.reveal;
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      const tags = `${r.crown ? `<span class="tag crown">${T('tagCrown')}</span>` : ''}${r.taken ? `<span class="tag">🔡 ${T('wordTaken', { n: r.taken })}</span>` : r.ok ? `<span class="tag hit">💎 ${T('wordClean')}</span>` : ''}${r.wrong ? `<span class="tag miss">✗ ${r.wrong}</span>` : ''}`;
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.5 + i * 0.08}s">
        <div class="rk">${r.ok ? i + 1 : '–'}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${tags}</div></div>
        <div class="rg ${r.ok ? 'ok' : 'no'}">${r.ok ? `⏱️ ${num(r.ms / 1000, 1)} s` : T('noAnswer')}</div>
        <div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal wordrev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="pill wordbrand">🔤 WORD CLASH</div>${timerHtml()}</div>
        <div class="card wordsol">
          <small>${T('wordWas')}</small>
          <div class="wordboxes sol" style="--n:${R.n}">${[...R.w].map((ch, i) => `<span class="wbox on ok" style="animation-delay:${i * 0.06}s">${esc(ch)}</span>`).join('')}</div>
          <p class="worddef small">${esc(R.def)}</p>
        </div>
        ${teamStrip()}
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('drawTime')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows || `<p class="hint">${T('nobody')}</p>`}
        </div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    renderRevealFooter();
  }
  function wordAwards(F, award, mostWins) {
    const st = Object.entries(F.word || {});
    const top = f => { const e = st.filter(([, s]) => f(s) > 0).sort((a, b) => f(b[1]) - f(a[1]))[0]; return e ? { pid: e[0], n: f(e[1]) } : null; };
    const clean = top(s => s.clean), ok = top(s => s.ok), lett = top(s => s.letters);
    return [
      clean ? award('💎', T('wordCleanA'), clean, T('wordCleanX', { n: clean.n })) : '',
      ok ? award('📚', T('wordOkA'), ok, T('wordOkX', { n: ok.n })) : '',
      lett ? award('🔡', T('wordLetA'), lett, T('wordLetX', { n: lett.n })) : '',
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : '',
    ].join('');
  }
