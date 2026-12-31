  // =====================================================================
  //  SPY CLASH: Alle kennen das geheime Wort, nur der Spion nicht (einstellbar 1 bis 3 Spione, sie kennen einander und gewinnen gemeinsam).
  //  Ablauf pro Runde: Rollen ansehen → reihum Hinweise → Abstimmung → evtl. letzte Chance des Spions → Auflösung.
  //  Das Wort bekommt jeder Spieler einzeln vom Host (nicht im öffentlichen Zustand), der Spion bekommt nur die Kategorie.
  //  (wird von build.js an der Stelle /* @include spy.js */ in game.js eingefügt)
  // =====================================================================
  const SPYW = window.SPYW || {};
  const SPYCATS = Object.assign({ all: { e: '🎲' } }, Object.fromEntries(Object.entries(SPYW).map(([k, v]) => [k, { e: v.e }])));
  const SPY_ROLES_MS = 12000, SPY_VOTE_MS = 45000, SPY_LAST_MS = 30000, SPY_MIN = 3;
  const SPY_PTS = { steal: 1200, escape: 1000, tie: 1000, comeback: 700, agents: 500, vote: 250 };
  // Spione müssen in der Minderheit bleiben: 2 ab 5, 3 ab 7 Spielern
  const spyCount = (want, players) => clamp(Math.min(want || 1, Math.floor((players - 1) / 2)), 1, 3);
  const spyNames = pids => { const a = pids.map(pid => esc(pById(pid)?.name || '?')); return a.length > 1 ? `${a.slice(0, -1).join(', ')} ${T('and')} ${a[a.length - 1]}` : a[0] || '?'; };
  const spyCatName = k => (T('spyCats') || {})[k] || k;
  const spyWord = (cat, i) => { const w = SPYW[cat]?.w[i]; return w ? (window.I18N.lang === 'tr' ? w[1] : w[0]) : '?'; };
  const spyForms = (cat, i) => { const w = SPYW[cat].w[i]; return [w[0], w[1], ...(w[2] || [])].map(qnorm).filter(Boolean); };
  // Verrät der Hinweis das Wort? Lange Formen auch als Teilwort, kurze nur als ganzes Wort (sonst wäre „gerade“ wegen „Rad“ gesperrt)
  function spyLeak(txt, forms) {
    const toks = String(txt).split(/\s+/).map(qnorm).filter(Boolean), all = qnorm(txt);
    return forms.some(f => {
      if (f.length >= 5) return all.includes(f) || toks.some(t => t.length >= 5 && lev(t, f) <= 1);
      if (f.length === 4) return toks.some(t => t.startsWith(f));
      return toks.includes(f);
    });
  }

  // ---------- Host ----------
  function buildSpyRounds() {
    const cats = pickedCats(H.settings.spycat || [], SPYCATS), next = catBag(cats), taken = new Set();
    return Array.from({ length: H.settings.rounds }, () => {
      const cat = next(), n = SPYW[cat].w.length;
      let i, k = 0;
      do i = Math.floor(Math.random() * n); while ((taken.has(cat + i) || H.used.has(`spyw-${cat}-${i}`)) && ++k < 60);
      taken.add(cat + i);
      return { type: 'spy', cat, i };
    });
  }
  // Reihum gerecht ziehen: Beutel mit allen Spielern, erst wenn er leer ist neu mischen
  function pickFair(bag, on, count) {
    const out = []; H[bag] = (H[bag] || []).filter(pid => on.includes(pid));
    while (out.length < count) {
      if (!H[bag].length) H[bag] = [...shuffle(on.filter(pid => !out.includes(pid))), ...out];
      out.push(H[bag].shift());
    }
    return out;
  }
  const spyOnline = () => H.q.order.filter(pid => findP(pid)?.online);
  function startSpyRound(spec) {
    const on = H.players.filter(p => p.online).map(p => p.pid);
    // Jeder ist mal Spion: Beutel mit allen Spielern, erst wenn leer neu mischen
    const spies = pickFair('spyBag', on, spyCount(H.settings.spies, on.length));
    const order = shuffle(on.slice());
    // Ein Spion fängt nie an: mit einem zufälligen Agenten tauschen
    if (spies.includes(order[0])) { const ag = order.map((pid, k) => k).filter(k => !spies.includes(order[k])); if (ag.length) { const k = ag[Math.floor(Math.random() * ag.length)]; [order[0], order[k]] = [order[k], order[0]]; } }
    H.q = { type: 'spy', id: `spy-${H.gid || 0}-${H.round}`, cat: spec.cat, w: spec.i, spies, order, step: 'roles', turn: 0, pass: 1,
      clues: [], votes: {}, ready: [], accused: null, guess: null, guesser: null, guessOk: false, double: false };
    H.used.add(`spyw-${spec.cat}-${spec.i}`);
    H.range = null; H.banned = {}; H.guesses = {}; H.reveal = null; H.phase = 'question';
    spyStep('roles', SPY_ROLES_MS + INTRO_MS);
    spySecrets();
  }
  function spyStep(step, ms) {
    clearTimeout(H.timer);
    H.q.step = step; H.ttot = ms; H.deadlineAt = Date.now() + ms;
    H.timer = setTimeout(spyTimeout, ms + 300);
    publish();
  }
  // Geheime Rolle einzeln zustellen (auch nach einer Neuverbindung)
  function spySecrets(only) {
    const q = H.q;
    for (const p of H.players) {
      if (only && p.pid !== only) continue;
      const isSpy = q.spies.includes(p.pid), inRound = q.order.includes(p.pid);
      // Der Spion bekommt weder Wort noch Kategorie, nur einen einzigen vagen Hinweis
      const hint = SPYW[q.cat].w[q.w][3] || ['?', '?'];
      spyReply(p.pid, isSpy
        ? { t: 'spyrole', gid: H.gid || 0, r: H.round, spy: true, hint, mates: q.spies.filter(x => x !== p.pid), watch: !inRound }
        : { t: 'spyrole', gid: H.gid || 0, r: H.round, spy: false, cat: q.cat, w: inRound ? q.w : null, watch: !inRound });
    }
  }
  const spyReply = (pid, msg) => sendTo(pid, msg);
  function spyNextTurn() {
    const q = H.q;
    while (q.turn < q.order.length && !findP(q.order[q.turn])?.online) q.turn++;
    if (q.turn >= q.order.length) {
      if (q.pass < (H.settings.spypass || 1)) { q.pass++; q.turn = 0; return spyNextTurn(); }
      return spyStep('vote', SPY_VOTE_MS);
    }
    spyStep('clue', H.settings.time * 1000);
  }
  function spyTimeout() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'spy') return;
    if (q.step === 'roles') { q.turn = 0; return spyNextTurn(); }
    if (q.step === 'clue') { q.clues.push({ pid: q.order[q.turn], txt: null, pass: q.pass }); q.turn++; return spyNextTurn(); }
    if (q.step === 'vote') return spyTally();
    if (q.step === 'last') return endSpyRound('caught');
  }
  // Nach Verbindungsabbrüchen: nicht auf Spieler warten, die weg sind
  function spyCheck() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'spy') return;
    const on = spyOnline(), spyOn = on.some(pid => q.spies.includes(pid));
    if (on.length < 2 || on.every(pid => q.spies.includes(pid))) return endSpyRound(spyOn ? 'escape' : 'caught');
    if (q.step === 'roles' && on.every(pid => q.ready.includes(pid))) { q.turn = 0; return spyNextTurn(); }
    if (q.step === 'clue' && !findP(q.order[q.turn])?.online) return spyTimeout();
    if (q.step === 'vote' && on.every(pid => q.votes[pid])) return spyTally();
    if (q.step === 'last' && !findP(q.accused)?.online) return endSpyRound('caught');
  }
  function spyIn(pid, d) {
    const q = H.q;
    if (!q.order.includes(pid)) return; // Zuschauer dieser Runde
    if (d.a === 'ready' && q.step === 'roles') {
      if (!q.ready.includes(pid)) q.ready.push(pid);
      if (spyOnline().every(x => q.ready.includes(x))) { q.turn = 0; return spyNextTurn(); }
      return publish();
    }
    if (d.a === 'clue' && q.step === 'clue' && q.order[q.turn] === pid) {
      const txt = String(d.txt || '').replace(/\s+/g, ' ').trim().slice(0, 40);
      if (!txt) return;
      // Nur Agenten werden gebremst: eine Sperre beim Spion würde ihm das Wort verraten
      if (!q.spies.includes(pid) && spyLeak(txt, spyForms(q.cat, q.w))) return spyReply(pid, { t: 'spyNo', code: 'spyLeak' });
      q.clues.push({ pid, txt, pass: q.pass }); q.turn++;
      return spyNextTurn();
    }
    if (d.a === 'vote' && q.step === 'vote' && !q.votes[pid]) {
      const t = String(d.target || '');
      if (t === pid || !q.order.includes(t)) return;
      q.votes[pid] = t;
      if (spyOnline().every(x => q.votes[x])) return spyTally();
      return publish();
    }
    if (d.a === 'guess' && q.spies.includes(pid) && q.guess == null && (['clue', 'vote'].includes(q.step) || (q.step === 'last' && pid === q.accused))) {
      // Der Spion tippt das Wort selbst; kleine Tippfehler zählen, andere Wörter nicht
      const txt = String(d.txt || '').replace(/\s+/g, ' ').trim().slice(0, 40);
      if (!txt) return;
      const g = qnorm(txt), ok = spyForms(q.cat, q.w).some(f => f === g || (f.length >= 5 && lev(f, g) <= 1));
      q.guess = txt; q.guesser = pid; q.guessOk = ok;
      if (q.step === 'last') return endSpyRound(ok ? 'comeback' : 'caught');
      return endSpyRound(ok ? 'steal' : 'blunder');
    }
  }
  function spyTally() {
    const q = H.q, cnt = {};
    for (const t of Object.values(q.votes)) cnt[t] = (cnt[t] || 0) + 1;
    const max = Math.max(0, ...Object.values(cnt)), top = Object.keys(cnt).filter(k => cnt[k] === max);
    // Gleichstand nur unter Spionen zählt trotzdem als erwischt
    if (!max || (top.length > 1 && !top.every(pid => q.spies.includes(pid)))) return endSpyRound('tie');
    q.accused = top[Math.floor(Math.random() * top.length)];
    if (!q.spies.includes(q.accused)) return endSpyRound('escape');
    if (!findP(q.accused)?.online) return endSpyRound('caught');
    spyStep('last', SPY_LAST_MS);
  }
  function endSpyRound(outcome) {
    clearTimeout(H.timer);
    const q = H.q, before = rankOf(H.players), spyWins = ['steal', 'escape', 'tie', 'comeback'].includes(outcome);
    H.spyStats = H.spyStats || {};
    const st = pid => (H.spyStats[pid] = H.spyStats[pid] || { esc: 0, det: 0, sus: 0 });
    const res = [];
    for (const pid of q.order) {
      const p = findP(pid); if (!p) continue;
      const isSpy = q.spies.includes(pid), vote = q.votes[pid] || null, right = !isSpy && q.spies.includes(vote);
      let pts = 0;
      if (isSpy && spyWins) pts += SPY_PTS[outcome];
      if (!isSpy && !spyWins) pts += SPY_PTS.agents;
      if (right) { pts += SPY_PTS.vote; st(pid).det++; p.hits++; }
      if ((isSpy && spyWins) || (!isSpy && !spyWins)) p.wins++;
      p.score += pts;
      res.push({ pid, spy: isSpy, vote, right, pts, got: Object.values(q.votes).filter(v => v === pid).length });
    }
    if (spyWins) for (const r of res) if (r.spy) st(r.pid).esc++;
    for (const r of res) if (!r.spy) st(r.pid).sus += r.got;
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    res.sort((a, b) => b.pts - a.pts || b.total - a.total);
    H.reveal = { outcome, spyWins, spies: q.spies, cat: q.cat, w: q.w, guess: q.guess, guesser: q.guesser, guessOk: q.guessOk, accused: q.accused, clues: q.clues, order: q.order, res };
    H.phase = 'reveal'; H.ttot = 0;
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }
  // Öffentlich ohne Wort und ohne Kategorie, damit der Spion auch im Zustand nichts findet
  const spyPublic = q => ({ type: 'spy', id: q.id, step: q.step, order: q.order, turn: q.turn, pass: q.pass, passes: H.settings.spypass || 1, spies: q.spies.length,
    clues: q.clues, voted: Object.keys(q.votes), ready: q.ready, accused: q.step === 'last' ? q.accused : null });

  // ---------- Client ----------
  let spyRole = null;
  const mySpy = () => (spyRole && S && spyRole.gid === (S.gid || 0) && spyRole.r === S.round ? spyRole : null);
  function spyRoleIn(d) { spyRole = d; if (S && S.phase === 'question' && S.q?.type === 'spy') spyRender(true); }
  function spyNoIn(d) {
    toast('🤐 ' + T(d.code)); Sound.beep(180, 0.2, 'square', 0.06);
    G.spySent = false; const inp = $('#spyIn'); if (inp) { inp.disabled = false; inp.focus(); shake(inp); } const b = $('#spySend'); if (b) b.disabled = false;
  }
  function mountSpy(q, keep) {
    if (!keep) Object.assign(G, { peek: false, spyOpen: false, spySent: false, draft: '', guessDraft: '' });
    app().innerHTML = `
      <section class="screen spy">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill spybrand">🕵️ SPY CLASH${q.spies > 1 ? ` · ${T('spyN', { n: q.spies })}` : ''}</div>
          <div class="pill spystep" id="spyStep"></div>
          ${timerHtml()}
        </div>
        <div class="spygrid">
          <div class="spycol">
            <div class="spycard" id="spyCard"></div>
          </div>
          <div class="card spyroom" id="spyRoom"></div>
        </div>
        <div class="card spyact" id="spyAct"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>🕵️</b><em>${T(q.spies > 1 ? 'spyIntroN' : 'spyIntro', { n: q.spies })}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    G.sig = {};
    spyRender(true);
  }
  // Nur die Teile neu zeichnen, die sich geändert haben (sonst ginge der Text im Eingabefeld verloren)
  function spyRender(force) {
    const q = S.q; if (!q || q.type !== 'spy' || !$('#spyAct')) return;
    const role = mySpy(), sig = G.sig || (G.sig = {});
    const stepTxt = q.step === 'roles' ? T('spyStepRoles') : q.step === 'clue' ? T('spyStepClue', { p: q.pass, n: q.passes }) : q.step === 'vote' ? T('spyStepVote') : T('spyStepLast');
    $('#spyStep').textContent = stepTxt;
    const cardSig = JSON.stringify([role, G.peek, window.I18N.lang]);
    if (force || sig.card !== cardSig) { sig.card = cardSig; $('#spyCard').innerHTML = spyCardHtml(role); $('#spyCard').onclick = () => { if (role && !role.watch) { G.peek = !G.peek; Sound.pop(); spyRender(); } }; }
    const roomSig = JSON.stringify([q.order, q.turn, q.step, q.clues, q.voted, q.ready, q.accused, S.players.map(p => p.online)]);
    if (force || sig.room !== roomSig) { sig.room = roomSig; $('#spyRoom').innerHTML = spyRoomHtml(q); }
    const actSig = JSON.stringify([q.step, q.turn, q.pass, q.voted.includes(me.pid), q.ready.includes(me.pid), q.voted.length, q.ready.length, q.accused, role, G.spyOpen, window.I18N.lang]);
    if (force || sig.act !== actSig) {
      const was = sig.act ? JSON.parse(sig.act) : null;
      sig.act = actSig; spyActRender(q, role);
      if (was && (was[0] !== q.step || was[1] !== q.turn)) {
        if (q.step === 'clue' && q.order[q.turn] === me.pid) { Sound.beep(660, 0.09, 'triangle', 0.1); Sound.beep(990, 0.12, 'triangle', 0.1, 0.1); }
        else if (q.step !== was[0]) Sound.pop();
      }
    }
  }
  function spyCardHtml(role) {
    if (!role) return `<div class="sc-face wait"><div class="sc-e">📁</div><b>${T('spyWaitRole')}</b></div>`;
    if (role.watch) return `<div class="sc-face wait"><div class="sc-e">👀</div><b>${T('spyWatch')}</b></div>`;
    if (!G.peek) return `<div class="sc-face cover"><div class="sc-stamp">${T('topSecret')}</div><div class="sc-e">🗂️</div><b>${T('spyCover')}</b><small>${T('spyTapOpen')}</small></div>`;
    const cat = role.spy ? '' : `<span class="sc-cat">${SPYW[role.cat]?.e || ''} ${esc(spyCatName(role.cat))}</span>`;
    return role.spy
      ? `<div class="sc-face open spy"><div class="sc-e">🕵️</div><small class="sc-k">${T('spyRoleK')}</small><b class="sc-w">${T(role.mates?.length ? 'spyYouAreN' : 'spyYouAre')}</b>${role.mates?.length ? `<span class="sc-mates">${T('spyMates')} ${role.mates.map(pid => { const p = pById(pid); return p ? `<b>${p.avatar} ${esc(p.name)}</b>` : ''; }).join(' ')}</span>` : ''}<span class="sc-hint">${T('spyHintIs')} <b>„${esc(role.hint[LI()])}“</b></span><p>${T(role.mates?.length ? 'spySpyTipN' : 'spySpyTip')}</p><small class="sc-hide">${T('spyTapHide')}</small></div>`
      : `<div class="sc-face open agent"><div class="sc-e">🔐</div><small class="sc-k">${T('spyYourWord')}</small><b class="sc-w">${esc(spyWord(role.cat, role.w))}</b>${cat}<p>${T(S.q?.spies > 1 ? 'spyAgentTipN' : 'spyAgentTip', { n: S.q?.spies })}</p><small class="sc-hide">${T('spyTapHide')}</small></div>`;
  }
  function spyRoomHtml(q) {
    return `<div class="sr-head"><b>🎙️ ${T('spyRoom')}</b><small>${T('spyRoomSub')}</small></div>` + q.order.map((pid, k) => {
      const p = pById(pid); if (!p) return '';
      const now = q.step === 'clue' && q.turn === k, mine = q.clues.filter(c => c.pid === pid);
      const st = q.step === 'vote' ? (q.voted.includes(pid) ? '✓' : '…') : q.step === 'roles' ? (q.ready.includes(pid) ? '✓' : '…') : '';
      return `<div class="sr-row ${now ? 'now' : ''} ${p.online ? '' : 'off'} ${q.accused === pid ? 'acc' : ''}" style="--pc:${p.color}">
        <div class="sr-av">${p.avatar}</div>
        <div class="sr-main"><b>${esc(p.name)}${pid === me.pid ? ` <em>${T('you')}</em>` : ''}</b>
          <div class="sr-clues">${mine.map(c => `<span class="sr-clue ${c.txt == null ? 'none' : ''}">${c.txt == null ? T('spyNoClue') : esc(c.txt)}</span>`).join('')}${now ? `<span class="sr-typing"><i></i><i></i><i></i></span>` : ''}</div></div>
        <div class="sr-st">${st}</div></div>`;
    }).join('');
  }
  // Der Spion tippt sein Wort frei ein, keine Auswahl
  const spyGuessForm = () => `<form class="qinput spyguessform" id="spyGuessForm" autocomplete="off"><input id="spyGuessIn" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${T('spyGuessPh')}" value="${esc(G.guessDraft || '')}"><button class="btn primary" id="spyTake">${T('spyTake')}</button></form>`;
  function spyActRender(q, role) {
    const a = $('#spyAct'), inRound = q.order.includes(me.pid), isSpy = !!role?.spy;
    // Beim Neuzeichnen Fokus und Cursor behalten (sonst springt beim Tippen die Tastatur weg)
    const ae = document.activeElement, focusId = ae && a.contains(ae) ? ae.id : '', caret = focusId ? ae.selectionStart : null;
    // Neuer Zug: alte Sende-Sperre aufheben (sonst ließ sich der Hinweis in der 2. Runde nicht senden)
    const turnKey = `${S.round}|${q.step}|${q.pass}|${q.turn}`;
    if (G.turnKey !== turnKey) { G.turnKey = turnKey; G.spySent = false; G.draft = ''; clearTimeout(G.spySentT); }
    const name = pid => esc(pById(pid)?.name || '?');
    let h = '';
    if (!inRound) h = `<p class="sa-wait">👀 ${T('spyWatch')}</p>`;
    else if (q.step === 'roles') {
      const ready = q.ready.includes(me.pid);
      h = `<div class="sa-row"><p>${T('spyRolesText')}</p><button class="btn primary" id="spyReady" ${ready ? 'disabled' : ''}>${ready ? '✓' : T('spyReady')}</button></div><small class="sa-n">${T('spyReadyN', { n: q.ready.length, m: q.order.length })}</small>`;
    } else if (q.step === 'clue') {
      const cur = q.order[q.turn];
      if (cur === me.pid) h = `<div class="sa-turn"><b>🎤 ${T('spyYourTurn')}</b>
          <form class="qinput" id="spyForm" autocomplete="off"><input id="spyIn" maxlength="40" autocomplete="off" placeholder="${T('spyCluePh')}" value="${esc(G.draft || '')}"><button class="btn primary" id="spySend">${T('spySend')}</button></form>
          ${isSpy ? '' : `<small>${T('spyAgentHint')}</small>`}</div>`;
      else h = `<p class="sa-wait"><span class="dots"><i></i><i></i><i></i></span> ${T('spyTurnOf', { name: name(cur) })}</p>`;
    } else if (q.step === 'vote') {
      const mine = S.q.voted.includes(me.pid);
      h = mine ? `<p class="sa-wait">🗳️ ${T('spyVotedWait', { n: q.voted.length, m: q.order.length })}</p>`
        : `<b class="sa-q">🗳️ ${T(q.spies > 1 ? 'spyVoteQN' : 'spyVoteQ')}</b><div class="spyvote">${q.order.filter(pid => pid !== me.pid).map(pid => { const p = pById(pid); return p ? `<button class="spyvbtn" data-vote="${pid}" style="--pc:${p.color}"><span>${p.avatar}</span>${esc(p.name)}${role?.mates?.includes(pid) ? ' 🕵️' : ''}</button>` : ''; }).join('')}</div>`;
    } else if (q.step === 'last') {
      h = isSpy && q.accused === me.pid ? `<b class="sa-q red">🚨 ${T('spyLastSpy')}</b>${spyGuessForm()}` : `<p class="sa-last">🚨 ${T('spyLastOther', { name: name(q.accused) })}</p>`;
    }
    // Der Spion darf während Hinweisen und Abstimmung jederzeit raten
    if (isSpy && inRound && (q.step === 'clue' || q.step === 'vote')) {
      h += G.spyOpen ? `<div class="spyguess"><b>🎯 ${T('spyGuessWarn')}</b>${spyGuessForm()}<button class="btn ghost" id="spyCancel">${T('spyCancel')}</button></div>`
        : `<button class="btn spyknow" id="spyKnow">${T('spyKnow')}</button>`;
    }
    a.innerHTML = h;
    const inp = $('#spyIn');
    if (inp) {
      inp.oninput = () => { G.draft = inp.value; };
      if (!focusId && !G.spyOpen) setTimeout(() => { if (document.activeElement?.id !== 'spyGuessIn' && !chatTyping()) inp.focus(); }, 50);
      $('#spyForm').onsubmit = e => {
        e.preventDefault();
        const txt = inp.value.trim(); if (!txt || G.spySent) return;
        G.spySent = true; inp.disabled = true; $('#spySend').disabled = true;
        send({ t: 'guess', a: 'clue', txt });
        // Kommt keine Antwort (Verbindung gewackelt), nach 2,5 s wieder freigeben, Text bleibt stehen
        clearTimeout(G.spySentT);
        G.spySentT = setTimeout(() => { G.spySent = false; const i = $('#spyIn'), b = $('#spySend'); if (i) i.disabled = false; if (b) b.disabled = false; }, 2500);
      };
    }
    if (focusId) { const el = document.getElementById(focusId); if (el && !el.disabled) { el.focus(); try { if (caret != null) el.setSelectionRange(caret, caret); } catch { /* ignore */ } } }
    const r = $('#spyReady'); if (r) r.onclick = () => { r.disabled = true; send({ t: 'guess', a: 'ready' }); Sound.pop(); };
    $$('[data-vote]').forEach(b => b.onclick = () => { send({ t: 'guess', a: 'vote', target: b.dataset.vote }); Sound.lock(); $$('[data-vote]').forEach(x => { x.disabled = true; }); b.classList.add('sel'); });
    const k = $('#spyKnow'); if (k) k.onclick = () => { G.spyOpen = true; Sound.pop(); spyRender(); setTimeout(() => $('#spyGuessIn')?.focus(), 60); };
    const c = $('#spyCancel'); if (c) c.onclick = () => { G.spyOpen = false; spyRender(); };
    const gi = $('#spyGuessIn');
    if (gi) {
      gi.oninput = () => { G.guessDraft = gi.value; };
      if (q.step === 'last') setTimeout(() => { if (!chatTyping()) gi.focus(); }, 60);
      $('#spyGuessForm').onsubmit = e => {
        e.preventDefault();
        const txt = gi.value.trim(); if (!txt) return;
        gi.disabled = true; $('#spyTake').disabled = true;
        send({ t: 'guess', a: 'guess', txt }); Sound.lock();
      };
    }
  }

  function renderSpyReveal() {
    const R = S.reveal, multi = R.spies.length > 1, name = pid => esc(pById(pid)?.name || '?');
    const word = esc(spyWord(R.cat, R.w));
    const who = R.guesser || (R.outcome === 'caught' && R.accused), title = ((multi && T('spyOutN')[R.outcome]) || T('spyOut')[R.outcome])
      .replace('{spy}', () => (who ? name(who) : spyNames(R.spies))).replace('{acc}', () => name(R.accused));
    const votesFor = pid => R.res.filter(r => r.vote === pid).map(r => pById(r.pid)?.avatar || '').join(' ');
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.5 + i * 0.08}s">
        <div class="rk">${i + 1}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.spy ? `<span class="tag ban">🕵️ ${T('spyWasSpy')}</span>` : ''}${r.right ? `<span class="tag hit">🔎 ${T('spyRight')}</span>` : ''}</div></div>
        <div class="rg ${r.right ? 'ok' : 'no'}">${r.vote ? `🗳️ ${name(r.vote)}` : '–'}</div>
        <div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal spyrev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="pill spybrand">🕵️ SPY CLASH</div>${timerHtml()}</div>
        <div class="card spyout ${R.spyWins ? 'spywin' : 'agentwin'}">
          <div class="so-badge">${R.spyWins ? `🕵️ ${T(multi ? 'spyWinSpyN' : 'spyWinSpy')}` : `🎉 ${T('spyWinAgents')}`}</div>
          <h2>${title}</h2>
          <div class="so-row">
            <div class="so-box"><small>${T('spyWordWas')}</small><b class="so-word">${word}</b><span class="sc-cat">${SPYW[R.cat]?.e || ''} ${esc(spyCatName(R.cat))}</span></div>
            <div class="so-box spy" style="--pc:${pById(R.spies[0])?.color || '#fff'}"><small>${T(multi ? 'spyWereSpies' : 'spyWasSpy')}</small>${R.spies.map(pid => `<b>${pById(pid)?.avatar || '🕵️'} ${name(pid)}</b>`).join('')}${R.guess != null ? `<span class="so-guess ${R.guessOk ? 'ok' : 'no'}">${multi ? `${name(R.guesser)} · ` : ''}${T('spyGuessWas', { w: esc(R.guess) })} ${R.guessOk ? '✓' : '✗'}</span>` : ''}</div>
          </div>
        </div>
        <div class="spygrid rev">
          <div class="card spyvotes"><h3>🗳️ ${T('spyVotesT')}</h3>${R.order.map(pid => { const p = pById(pid); return p ? `<div class="sv-row ${R.spies.includes(pid) ? 'spy' : ''}" style="--pc:${p.color}"><span>${p.avatar}</span><b>${esc(p.name)}</b><span class="sv-got">${votesFor(pid) || '–'}</span></div>` : ''; }).join('')}</div>
          <div class="card spyclues"><h3>💬 ${T('spyCluesT')}</h3>${R.order.map(pid => { const p = pById(pid); const cs = R.clues.filter(c => c.pid === pid); return p ? `<div class="sv-row ${R.spies.includes(pid) ? 'spy' : ''}"><span>${p.avatar}</span><div class="sr-clues">${cs.map(c => `<span class="sr-clue ${c.txt == null ? 'none' : ''}">${c.txt == null ? T('spyNoClue') : esc(c.txt)}</span>`).join('') || '–'}</div></div>` : ''; }).join('')}</div>
        </div>
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('spyVotedFor')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows}
        </div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    if (R.spyWins) Sound.sweep(220, 110, 0.6, 'sawtooth', 0.07); else confetti();
    renderRevealFooter();
  }
  function spyAwards(F, award, mostWins) {
    const S2 = F.spy || {}, top = k => { const e = Object.entries(S2).sort((a, b) => b[1][k] - a[1][k])[0]; return e && e[1][k] > 0 ? { pid: e[0], n: e[1][k] } : null; };
    const esc1 = top('esc'), det = top('det'), sus = top('sus');
    return [
      esc1 ? award('🕵️', T('spyMaster'), esc1, T('spyMasterX', { n: esc1.n })) : '',
      det ? award('🔎', T('spyDet'), det, T('spyDetX', { n: det.n })) : '',
      sus ? award('😇', T('spySus'), sus, T('spySusX', { n: sus.n })) : '',
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : '',
    ].join('');
  }
