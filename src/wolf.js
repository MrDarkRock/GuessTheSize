  // =====================================================================
  //  WERWOLF: das alte Gesellschaftsspiel. 1 bis 3 Werwölfe gegen das Dorf, eine „Runde“ ist eine ganze Partie.
  //  Ablauf: Rollen → Nacht (alle tippen gleichzeitig) → Hexe → Morgen → Diskussion → Abstimmung → Ergebnis → Nacht …
  //  Rollen und nächtliche Aktionen gehen einzeln an die Spieler (wolfsec), der öffentliche Zustand kennt nur aufgedeckte Rollen.
  //  Chat: nachts nur unter Werwölfen, Ausgeschiedene schreiben nur untereinander (wolfChat).
  //  (wird von build.js an der Stelle /* @include wolf.js */ in game.js eingefügt)
  // =====================================================================
  const WOLF_MIN = 4;
  const WF_MS = { roles: 20000, night: 40000, witch: 25000, news: 7500, hunter: 25000, vote: 45000 };
  const WF_PTS = { wolves: 1000, village: 600, alive: 150, vote: 100, hunch: 50, kill: 200 };
  const WF_E = { wolf: '🐺', seer: '🔮', witch: '🧪', hunter: '🏹', villager: '🧑‍🌾' };
  const WF_SPECIAL = ['seer', 'witch', 'hunter'];
  const WF_LEFT_MS = 60000;   // so lange offline = hat das Dorf verlassen
  // Das Dorf muss nach der ersten Opfernacht noch in der Mehrheit sein: 2 Wölfe ab 6, 3 ab 8 Spielern
  const wolfCount = (want, players) => clamp(Math.min(want || 1, Math.floor((players - 2) / 2)), 1, 3);

  // ---------- Host ----------
  const buildWolfRounds = () => Array.from({ length: H.settings.rounds }, () => ({ type: 'wolf' }));
  const wfDead = pid => H.q.dead.some(d => d.pid === pid);
  const wfAlive = () => H.q.order.filter(pid => !wfDead(pid));
  const wfHere = () => wfAlive().filter(pid => !isGone(pid));
  const wfIs = (pid, role) => H.q.roles[pid] === role;
  const wfBonus = (pid, n) => { H.q.bonus[pid] = (H.q.bonus[pid] || 0) + n; };
  function startWolfRound() {
    const on = H.players.filter(p => p.online).map(p => p.pid);
    if (on.length < 3) return finish();
    const wolves = pickFair('wolfBag', on, wolfCount(H.settings.wolves, on.length));
    const rest = shuffle(on.filter(pid => !wolves.includes(pid))), roles = {};
    wolves.forEach(pid => { roles[pid] = 'wolf'; });
    // Mindestens ein einfacher Dorfbewohner bleibt übrig
    const special = WF_SPECIAL.filter(r => (H.settings.wolfroles || []).includes(r)).slice(0, Math.max(0, rest.length - 1));
    rest.forEach((pid, i) => { roles[pid] = special[i] || 'villager'; });
    H.q = { type: 'wolf', id: `wolf-${H.gid || 0}-${H.round}`, order: shuffle(on.slice()), roles, special, wolves: wolves.length, n: 0, step: 'roles', dead: [], ready: [], picks: {}, votes: {},
      seen: {}, heal: true, poison: true, victim: null, act: null, news: null, next: 'night', hunter: null, bonus: {}, right: {}, log: [], peace: false, fake: false };
    H.range = null; H.banned = {}; H.guesses = {}; H.reveal = null; H.phase = 'question';
    wolfStep('roles', WF_MS.roles + INTRO_MS);
  }
  function wolfStep(step, ms) {
    clearTimeout(H.timer);
    H.q.step = step; H.q.closing = false; H.ttot = ms; H.deadlineAt = Date.now() + ms;
    H.timer = setTimeout(wolfTimeout, ms + 300);
    publish(); wolfSecrets();
  }
  function wolfSecrets(only) {
    const q = H.q;
    for (const p of H.players) {
      if (only && !only.includes(p.pid)) continue;
      const pid = p.pid, role = q.roles[pid], base = { t: 'wolfsec', gid: H.gid || 0, r: H.round, n: q.n, step: q.step };
      if (!role) { sendTo(pid, { ...base, watch: true }); continue; }
      const m = { ...base, role, pick: (q.step === 'vote' ? q.votes : q.step === 'night' ? q.picks : {})[pid] || null };
      if (role === 'wolf') { m.mates = q.order.filter(x => x !== pid && wfIs(x, 'wolf')); m.picks = q.step === 'night' ? Object.fromEntries(Object.entries(q.picks).filter(([x]) => wfIs(x, 'wolf'))) : {}; }
      if (role === 'seer') m.seen = q.seen;
      if (role === 'witch') { m.heal = q.heal; m.poison = q.poison; m.act = q.act; if (q.step === 'witch' && q.heal) m.victim = q.victim; }
      if (wfDead(pid) && pid !== q.hunter) m.all = q.roles;   // wer ausgeschieden ist, darf alles sehen (der Jäger erst nach seinem Schuss)
      sendTo(pid, m);
    }
  }
  const wolfPublic = q => ({ type: 'wolf', id: q.id, step: q.step, n: q.n, order: q.order, wolves: q.wolves, special: q.special, peace: q.peace, news: q.news, ready: q.ready,
    dead: q.dead.map(d => ({ pid: d.pid, role: d.role, left: d.why === 'left' })), voted: q.step === 'vote' ? Object.keys(q.votes) : [],
    done: q.step === 'night' ? wfAlive().filter(pid => q.picks[pid]).length : 0, hunter: q.step === 'hunter' ? q.hunter : null });

  // Wer darf gerade mit wem schreiben? null = ganz normal mit allen
  function wolfChat(pid) {
    const q = H.q;
    if (!q.roles[pid]) return q.step === 'night' || q.step === 'witch' ? { no: 1 } : null;
    if (pid === q.hunter) return null;   // letzte Worte, bis der Schuss gefallen ist
    if (wfDead(pid)) return { ch: 'ghost', to: q.dead.map(d => d.pid).filter(x => x !== q.hunter) };
    if (q.step !== 'night' && q.step !== 'witch') return null;
    const pack = wfAlive().filter(x => wfIs(x, 'wolf'));
    return wfIs(pid, 'wolf') && pack.length > 1 ? { ch: 'wolf', to: pack } : { no: 1 };
  }

  function wolfNight() {
    const q = H.q;
    Object.assign(q, { n: q.n + 1, picks: {}, victim: null, act: null, news: null, ready: [], votes: {} });
    q.peace = q.n === 1 && !H.settings.wolfn1;
    wolfStep('night', WF_MS.night);
  }
  const wfTop = list => { const c = {}; list.forEach(x => { c[x] = (c[x] || 0) + 1; }); const m = Math.max(0, ...Object.values(c)); return { max: m, top: Object.keys(c).filter(k => c[k] === m), c }; };
  function wolfNightEnd() {
    const q = H.q, wolfPicks = wfAlive().filter(pid => wfIs(pid, 'wolf') && q.picks[pid] && q.picks[pid] !== 'ok').map(pid => q.picks[pid]);
    if (!q.peace && wolfPicks.length) { const { top } = wfTop(wolfPicks); q.victim = top[Math.floor(Math.random() * top.length)]; }
    const seer = wfAlive().find(pid => wfIs(pid, 'seer'));
    q.log.push({ k: 'night', n: q.n, peace: q.peace, victim: q.victim, seer: seer && q.picks[seer] ? q.picks[seer] : null, act: null, dead: [] });
    // Richtiger Verdacht (oder richtig geprüft) bringt ein paar Punkte
    for (const pid of wfAlive()) if (!wfIs(pid, 'wolf') && wfIs(q.picks[pid], 'wolf')) wfBonus(pid, WF_PTS.hunch);
    const witch = wfAlive().find(pid => wfIs(pid, 'witch'));
    if (!witch || q.peace) return wolfDawn();
    // Hat die Hexe nichts mehr oder ist sie weg, läuft der Schritt zum Schein, sonst wüsste das Dorf Bescheid
    q.fake = isGone(witch) || (!q.heal && !q.poison);
    wolfStep('witch', q.fake ? 6000 + Math.random() * 5000 : WF_MS.witch);
  }
  function wolfDie(pid, why) {
    const q = H.q; if (!pid || wfDead(pid)) return false;
    q.dead.push({ pid, role: q.roles[pid], why, n: q.n });
    if (wfIs(pid, 'hunter') && why !== 'left') q.hunter = pid;
    return true;
  }
  function wolfSweep() {
    return wfAlive().filter(pid => { const p = findP(pid); return !p || p.gone || (!p.online && Date.now() - (p.offAt || 0) > WF_LEFT_MS); }).filter(pid => wolfDie(pid, 'left'));
  }
  function wolfDawn() {
    const q = H.q, L = q.log[q.log.length - 1], act = q.act, out = [];
    if (act?.a === 'heal') q.heal = false;
    if (act?.a === 'poison') q.poison = false;
    if (q.victim && act?.a !== 'heal' && wolfDie(q.victim, 'wolf')) out.push(q.victim);
    if (act?.a === 'poison' && wolfDie(act.target, 'poison')) out.push(act.target);
    L.act = act; L.dead = out.slice();
    q.news = { k: 'dawn', out: shuffle(out), left: wolfSweep() }; q.next = 'day';
    wolfStep('news', WF_MS.news + out.length * 1500);
  }
  function wolfVoteEnd() {
    const q = H.q, { max, top, c } = wfTop(Object.values(q.votes)), names = top.filter(t => t !== 'skip');
    const out = max && names.length === 1 && (c.skip || 0) < max ? names[0] : null;
    for (const [pid, t] of Object.entries(q.votes)) if (!wfIs(pid, 'wolf') && wfIs(t, 'wolf')) { wfBonus(pid, WF_PTS.vote); q.right[pid] = (q.right[pid] || 0) + 1; }
    if (out) wolfDie(out, 'vote');
    q.log.push({ k: 'day', n: q.n, out, votes: { ...q.votes } });
    q.news = { k: 'vote', out: out ? [out] : [], votes: q.votes, tie: !out && names.length > 1, left: wolfSweep() }; q.next = 'night';
    wolfStep('news', WF_MS.news + 2500);
  }
  function wolfShot(target) {
    const q = H.q, by = q.hunter; q.hunter = null;
    const hit = target && wolfDie(target, 'shot');
    if (hit && wfIs(target, 'wolf')) wfBonus(by, WF_PTS.kill);
    q.log.push({ k: 'shot', n: q.n, by, out: hit ? target : null });
    q.news = { k: 'shot', by, out: hit ? [target] : [], left: [] };
    wolfStep('news', hit ? WF_MS.news : 4500);
  }
  function wolfAfterNews() {
    const q = H.q;
    if (q.hunter) { if (!isGone(q.hunter)) return wolfStep('hunter', WF_MS.hunter); q.hunter = null; }
    const al = wfAlive(), w = al.filter(pid => wfIs(pid, 'wolf')).length;
    if (!w) return endWolfRound('village');
    if (w >= al.length - w) return endWolfRound('wolves');
    if (q.next === 'night') return wolfNight();
    q.ready = []; q.news = null; wolfStep('day', H.settings.time * 1000);
  }
  function wolfTimeout() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'wolf') return;
    if (q.step === 'roles') return wolfNight();
    if (q.step === 'night') return wolfNightEnd();
    if (q.step === 'witch') return wolfDawn();
    if (q.step === 'news') return wolfAfterNews();
    if (q.step === 'hunter') return wolfShot(null);
    if (q.step === 'day') { q.votes = {}; return wolfStep('vote', WF_MS.vote); }
    if (q.step === 'vote') return wolfVoteEnd();
  }
  // Weiter, sobald alle fertig sind; auf Spieler, die weg sind, wartet keiner
  function wolfCheck() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'wolf') return;
    if (q.order.filter(pid => !isGone(pid)).length < 2) return endWolfRound('stop');
    const here = wfHere(), wolves = here.filter(pid => wfIs(pid, 'wolf'));
    if (q.step === 'roles' && here.every(pid => q.ready.includes(pid))) return wolfTimeout();
    if (q.step === 'night' && here.every(pid => q.picks[pid]) && (q.peace || new Set(wolves.map(pid => q.picks[pid])).size < 2)) {
      // Kurz stehen lassen, damit die Seherin ihr Ergebnis lesen kann, auch wenn sie als Letzte tippt (immer gleich lang, verrät also nichts)
      if (q.closing) return;
      q.closing = true; clearTimeout(H.timer); H.timer = setTimeout(wolfTimeout, 2600); return;
    }
    if (q.step === 'hunter' && isGone(q.hunter)) return wolfTimeout();
    if (q.step === 'day' && here.length && here.filter(pid => q.ready.includes(pid)).length >= Math.ceil(here.length * 2 / 3)) return wolfTimeout();
    if (q.step === 'vote' && here.every(pid => q.votes[pid])) return wolfTimeout();
  }
  function wolfIn(pid, d) {
    const q = H.q, t = String(d.target || ''), role = q.roles[pid], ok = t !== pid && q.order.includes(t) && !wfDead(t);
    if (!role) return;
    if (q.step === 'hunter') { if (pid === q.hunter && (d.a === 'pass' || (d.a === 'pick' && ok))) wolfShot(d.a === 'pick' ? t : null); return; }
    if (wfDead(pid)) return;
    if (d.a === 'ready' && (q.step === 'roles' || q.step === 'day')) { if (!q.ready.includes(pid)) q.ready.push(pid); publish(); return wolfCheck(); }
    if (q.step === 'night') {
      if (q.closing) return;
      if (role === 'wolf' && q.peace) { if (d.a !== 'ok') return; q.picks[pid] = 'ok'; }
      else {
        if (d.a !== 'pick' || !ok || (role === 'wolf' && wfIs(t, 'wolf')) || (role === 'seer' && q.picks[pid])) return;
        q.picks[pid] = t;
        if (role === 'seer') q.seen[t] = wfIs(t, 'wolf');
      }
      publish(); wolfSecrets(role === 'wolf' ? wfAlive().filter(x => wfIs(x, 'wolf')) : [pid]);
      return wolfCheck();
    }
    if (q.step === 'witch' && role === 'witch' && !q.fake && !q.act) {
      if (d.a === 'heal' && q.heal && q.victim) q.act = { a: 'heal', target: q.victim };
      else if (d.a === 'poison' && q.poison && ok) { q.act = { a: 'poison', target: t }; if (wfIs(t, 'wolf')) wfBonus(pid, WF_PTS.kill); }
      else if (d.a !== 'pass') return;
      return wolfDawn();
    }
    if (q.step === 'vote' && d.a === 'vote' && !q.votes[pid] && (ok || t === 'skip')) { q.votes[pid] = t; publish(); wolfSecrets([pid]); return wolfCheck(); }
  }
  function endWolfRound(win) {
    clearTimeout(H.timer);
    const q = H.q, before = rankOf(H.players), res = [];
    const st = pid => (H.wolfStats[pid] = H.wolfStats[pid] || { wolf: 0, right: 0, alive: 0, first: 0 });
    const firstDead = q.dead.find(d => d.why !== 'left');
    for (const pid of q.order) {
      const p = findP(pid); if (!p) continue;
      const wolf = wfIs(pid, 'wolf'), alive = !wfDead(pid), left = q.dead.some(d => d.pid === pid && d.why === 'left'), won = win !== 'stop' && !left && wolf === (win === 'wolves');
      let pts = 0;
      if (win !== 'stop' && !left) {
        pts = (won ? (wolf ? WF_PTS.wolves : WF_PTS.village) : 0) + (alive ? WF_PTS.alive : 0) + (q.bonus[pid] || 0);
        if (won) p.wins++;
        if (won && wolf) st(pid).wolf++;
        if (alive) st(pid).alive++;
        if (firstDead?.pid === pid) st(pid).first++;
        st(pid).right += q.right[pid] || 0;
      }
      p.score += pts;
      res.push({ pid, role: q.roles[pid], alive, left, won, pts, right: q.right[pid] || 0 });
    }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    res.sort((a, b) => b.pts - a.pts || b.total - a.total);
    H.reveal = { win, order: q.order, roles: q.roles, dead: q.dead, log: q.log, res };
    H.phase = 'reveal'; H.ttot = 0;
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }

  // ---------- Client ----------
  let wolfSec = null;
  const myWolf = () => (wolfSec && S && wolfSec.gid === (S.gid || 0) && wolfSec.r === S.round ? wolfSec : null);
  function wolfSecIn(d) { wolfSec = d; if (S && S.phase === 'question' && S.q?.type === 'wolf') wolfRender(); }
  const wfRole = r => T('wolfRoles')[r];
  const wfName = pid => esc(pById(pid)?.name || '?');
  const wfDot = pid => `<i style="--pc:${pById(pid)?.color || '#888'}" title="${wfName(pid)}">${pById(pid)?.avatar || ''}</i>`;   // Farbe dazu, weil Avatare doppelt sein können
  const wfNames = pids => pids.map(wfName).join(', ');
  // Dorf-Silhouette mit Fenstern (eigene Zeichnung)
  // dreimal nebeneinander, damit es auch am PC die ganze Breite füllt
  const WF_VILLAGE = `<svg class="wfvil" viewBox="0 0 1200 70" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[0, 399, 798].map(x => `<g transform="translate(${x})"><path d="M0 70V52q40-14 80-4t80-2 90 2 80-6 70 10V70Z"/><path d="M30 60V38l14-12 14 12v22ZM66 60V44l11-9 11 9v16ZM118 60V34l16-15 16 15v26ZM128 24v-9h5v5ZM182 60V20l9-17 9 17v40ZM214 60V42l12-10 12 10v18ZM262 60V36l15-13 15 13v24ZM306 60V45l10-8 10 8v15ZM344 60V40l13-11 13 11v20Z"/><g class="wfwin"><path d="M40 44h8v8h-8ZM74 48h6v6h-6ZM129 40h10v9h-10ZM188 26h6v9h-6ZM222 46h8v7h-8ZM272 42h10v9h-10ZM313 48h6v6h-6ZM353 45h8v8h-8Z"/></g></g>`).join('')}</svg>`;
  function mountWolf(q, keep) {
    if (!keep) Object.assign(G, { peek: true, wfPoison: false });
    app().innerHTML = `
      <section class="screen wolfq">
        <div class="gamebar">
          <div class="pill">${T('wolfMatch')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill wolfbrand">🐺 WERWOLF</div>
          <div class="pill" id="wfDay"></div>
          ${timerHtml()}
        </div>
        <div class="card wfscene" id="wfScene"><div class="wfsky"><i class="wforb"></i>${WF_VILLAGE}</div><div class="wftxt" id="wfTxt"></div></div>
        <div class="wfbtns" id="wfBtns"></div>
        <div class="wftiles" id="wfTiles"></div>
        <button class="card wfrole" id="wfRole"></button>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('wolfMatch')} ${S.round} / ${S.total}</small><b>🐺</b><em>${T(q.wolves > 1 ? 'wolfIntroN' : 'wolfIntro', { n: q.wolves })}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    $('#wfRole').onclick = () => { G.peek = !G.peek; Sound.pop(); wolfRender(); };
    G.wfSig = {};
    wolfRender();
  }
  // Was darf ich gerade tun? pick = Ziele, die ich antippen kann, a = Aktion dazu
  function wolfTask(q, sec) {
    const dead = new Set(q.dead.map(d => d.pid)), others = q.order.filter(pid => pid !== me.pid && !dead.has(pid)), cur = sec && sec.step === q.step && sec.n === q.n ? sec : null;
    const mineDead = dead.has(me.pid), out = { cur, mineDead, pick: [], a: 'pick', sel: cur?.pick || (q.step === 'witch' && cur?.victim) || null };
    if (!cur || cur.watch) return out;
    if (q.step === 'hunter' && q.hunter === me.pid) { out.pick = others; return out; }
    if (mineDead) return out;
    if (q.step === 'night') {
      if (sec.role === 'wolf') out.pick = q.peace ? [] : others.filter(pid => !sec.mates.includes(pid));
      else if (sec.role !== 'seer' || !cur.pick) out.pick = others;
    } else if (q.step === 'witch' && sec.role === 'witch' && G.wfPoison && sec.poison) { out.pick = others; out.a = 'poison'; }
    else if (q.step === 'vote' && !cur.pick) { out.pick = others; out.a = 'vote'; }
    return out;
  }
  function wolfText(q, sec, task) {
    const n = q.news, role = sec?.role, vict = sec?.victim;
    if (q.step === 'news' && n) {
      const left = n.left?.length ? `<small>🚪 ${T('wolfLeft', { who: wfNames(n.left) })}</small>` : '';
      const was = n.out.map(pid => { const r = q.dead.find(d => d.pid === pid)?.role; return `<span class="wfwas">${pById(pid)?.avatar || ''} ${wfName(pid)}: ${WF_E[r]} ${wfRole(r)}</span>`; }).join('');
      if (n.k === 'dawn') return [n.out.length ? T(n.out.length > 1 ? 'wolfDied2' : 'wolfDied', { who: wfNames(n.out) }) : T(q.peace ? 'wolfPeaceMorning' : 'wolfNobody'), was + left];
      if (n.k === 'shot') return [n.out.length ? T('wolfShotX', { a: wfName(n.by), b: wfNames(n.out) }) : T('wolfShotNo', { a: wfName(n.by) }), was];
      return [n.out.length ? T('wolfOut', { who: wfNames(n.out) }) : T(n.tie ? 'wolfTie' : 'wolfNoOut'), was + left];
    }
    if (!sec) return [T('spyWaitRole'), ''];
    if (sec.watch) return [T(q.step === 'night' || q.step === 'witch' ? 'wolfSleeps' : q.step === 'vote' ? 'wolfVoteQ' : 'wolfDayQ'), T('wolfWatch')];
    if (q.step === 'roles') return [T('wolfRolesQ'), T('wolfRolesSub')];
    if (q.step === 'hunter') return q.hunter === me.pid ? [T('wolfHunterQ'), T('wolfHunterSub')] : [T('wolfHunterWait', { who: wfName(q.hunter) }), ''];
    if (task.mineDead) return [T(q.step === 'night' || q.step === 'witch' ? 'wolfSleeps' : q.step === 'vote' ? 'wolfVoteQ' : 'wolfDayQ'), T('wolfGhost')];
    if (q.step === 'night') {
      const wait = T('wolfWaitN', { n: q.done, m: q.order.length - q.dead.length });
      if (role === 'wolf') {
        if (q.peace) return [T('wolfPeaceQ'), sec.mates.length ? T('wolfPeaceSubN', { who: wfNames(sec.mates) }) : T('wolfPeaceSub')];
        const alive = sec.mates.filter(pid => !q.dead.some(d => d.pid === pid)), split = alive.length && new Set(Object.values(task.cur?.picks || {})).size > 1;
        return [T('wolfKillQ'), split ? `<b class="wfwarn">${T('wolfSplit')}</b>` : alive.length ? T('wolfKillSubN') : task.sel ? wait : T('wolfKillSub')];
      }
      if (role === 'seer') return task.sel ? [T(sec.seen[task.sel] ? 'wolfSeenYes' : 'wolfSeenNo', { who: wfName(task.sel) }), wait] : [T('wolfSeerQ'), T('wolfSeerSub')];
      return [T('wolfHunchQ'), task.sel ? wait : T('wolfHunchSub')];
    }
    if (q.step === 'witch') {
      if (role !== 'witch' || !(sec.heal || sec.poison)) return [T('wolfWitchWait'), ''];
      return [G.wfPoison ? T('wolfPoisonQ') : vict ? T(vict === me.pid ? 'wolfVictimYou' : 'wolfVictim', { who: wfName(vict) }) : T(sec.heal ? 'wolfVictimNo' : 'wolfWitchQ'), G.wfPoison ? '' : T('wolfWitchSub')];
    }
    if (q.step === 'day') return [T('wolfDayQ'), T('wolfDaySub')];
    if (q.step === 'vote') return [T('wolfVoteQ'), task.cur?.pick ? T('spyVotedWait', { n: q.voted.length, m: q.order.length - q.dead.length }) : T('wolfVoteSub')];
    return ['', ''];
  }
  function wolfBtns(q, sec, task) {
    if (!sec || sec.watch) return '';
    const b = (id, t, cls = 'primary', off = false) => `<button class="btn ${cls}" data-wf="${id}" ${off ? 'disabled' : ''}>${t}</button>`;
    if (q.step === 'hunter' && q.hunter === me.pid) return b('pass', T('wolfNoShot'), 'ghost');
    if (task.mineDead) return '';
    if (q.step === 'roles') { const r = q.ready.includes(me.pid); return b('ready', r ? '✓' : T('spyReady'), 'primary', r) + `<small>${T('spyReadyN', { n: q.ready.length, m: q.order.length })}</small>`; }
    if (q.step === 'night' && sec.role === 'wolf' && q.peace) return b('ok', task.sel ? '✓' : T('wolfOk'), 'primary', !!task.sel);
    if (q.step === 'witch' && sec.role === 'witch' && task.cur) {
      if (G.wfPoison) return b('back', T('spyCancel'), 'ghost');
      return (sec.heal && sec.victim ? b('heal', `💚 ${T('wolfHeal')}`) : '') + (sec.poison ? b('poison', `☠️ ${T('wolfPoison')}`, 'wfbad') : '') + (sec.heal || sec.poison ? b('pass', T('wolfPass'), 'ghost') : '');
    }
    if (q.step === 'day') { const r = q.ready.includes(me.pid), al = q.order.length - q.dead.length; return b('ready', r ? '✓' : `🗳️ ${T('wolfToVote')}`, 'primary', r) + `<small>${T('wolfReadyN', { n: q.ready.length, m: Math.ceil(al * 2 / 3) })}</small>`; }
    if (q.step === 'vote' && !task.cur?.pick) return b('skip', T('wolfSkip'), 'ghost', !task.cur);
    return '';
  }
  function wolfTiles(q, sec, task) {
    const votes = q.step === 'news' && q.news?.k === 'vote' ? q.news.votes : null;
    return q.order.map(pid => {
      const p = pById(pid); if (!p) return '';
      const d = q.dead.find(x => x.pid === pid), can = task.pick.includes(pid), mate = !d && sec?.mates?.includes(pid), seen = sec?.seen && pid in sec.seen ? sec.seen[pid] : null, known = d ? d.role : sec?.all?.[pid];
      const now = q.step === 'news' && q.news?.out.includes(pid), packs = q.step === 'night' && task.cur?.picks ? Object.entries(task.cur.picks).filter(([, t]) => t === pid).map(([x]) => wfDot(x)) : [];
      const by = votes ? Object.entries(votes).filter(([, t]) => t === pid).map(([x]) => wfDot(x)) : packs;
      const mark = q.step === 'roles' || q.step === 'day' ? q.ready.includes(pid) : q.step === 'vote' ? q.voted.includes(pid) : false;
      return `<button class="wftile ${d ? 'dead' : ''} ${can ? 'can' : ''} ${task.sel === pid ? 'sel' : ''} ${now ? 'now' : ''} ${p.online ? '' : 'off'}" style="--pc:${p.color}" ${can ? '' : 'disabled'} data-wt="${esc(pid)}">
        <span class="wfav">${p.avatar}${mark && !d ? '<i>✓</i>' : ''}</span><b>${esc(p.name)}</b>
        <small>${pid === me.pid ? T('you') : ''}${known ? ` ${WF_E[known]} ${wfRole(known)}` : mate ? ` 🐺 ${T('wolfMate')}` : seen != null ? (seen ? ` 🐺 ${wfRole('wolf')}` : ` 😇 ${T('wolfClean')}`) : ''}</small>
        ${by.length ? `<span class="wfby">${by.join('')}</span>` : ''}</button>`;
    }).join('') + (votes && Object.values(votes).includes('skip') ? `<div class="wfskips">${T('wolfSkip')}: ${Object.entries(votes).filter(([, t]) => t === 'skip').map(([x]) => wfDot(x)).join('')}</div>` : '');
  }
  function wolfRoleHtml(q, sec) {
    if (!sec?.role) return `<span class="wfre">📁</span><span class="wfrt"><b>${T(sec?.watch ? 'wolfWatch' : 'spyWaitRole')}</b></span>`;
    if (!G.peek) return `<span class="wfre">🂠</span><span class="wfrt"><b>${T('wolfMyRole')}</b><small>${T('wolfTapOpen')}</small></span>`;
    const pot = sec.role === 'witch' ? `<em>${sec.heal ? '💚' : '✖️'} ${T('wolfHealP')} · ${sec.poison ? '☠️' : '✖️'} ${T('wolfPoisonP')}</em>` : sec.mates?.length ? `<em>${T('spyMates')} ${sec.mates.map(pid => `${pById(pid)?.avatar || ''} ${wfName(pid)}`).join(', ')}</em>` : '';
    return `<span class="wfre">${WF_E[sec.role]}</span><span class="wfrt"><b>${wfRole(sec.role)}</b><small>${T('wolfDesc')[sec.role]}</small>${pot}</span>`;
  }
  // Nur neu zeichnen, was sich geändert hat, sonst flackern die Kacheln bei jeder Kleinigkeit
  function wolfRender() {
    const q = S.q; if (!q || q.type !== 'wolf' || !$('#wfTiles')) return;
    const sec = myWolf(), sig = G.wfSig || (G.wfSig = {}), key = `${S.round}|${q.n}|${q.step}|${q.news?.k || ''}`, was = G.wfKey;
    if (was !== key) {
      G.wfKey = key; G.wfPoison = false;
      if (q.step !== 'roles' && q.n === 1 && q.step === 'night') G.peek = false;   // nach dem Ansehen zudecken
      if (was) wolfSound(q);
    }
    const task = wolfTask(q, sec), night = ['roles', 'night', 'witch'].includes(q.step), [title, sub] = wolfText(q, sec, task);
    const put = (id, html) => { if (sig[id] === html) return false; sig[id] = html; $('#' + id).innerHTML = html; return true; };
    $('.wolfq').className = `screen wolfq st-${q.step} ${night ? 'night' : 'day'} ${q.step === 'news' && q.news?.out.length ? 'blood' : ''}`;
    put('wfDay', q.n ? `${night ? '🌙' : '☀️'} ${T(night ? 'wolfNightN' : 'wolfDayN', { n: q.n })}` : `🗂️ ${T('wolfRolesT')}`);
    put('wfTxt', `<b>${title}</b>${sub ? `<p>${sub}</p>` : ''}${q.step === 'roles' ? `<p class="wfin">${T('wolfInGame')} ${q.wolves}× 🐺 ${q.special.map(r => WF_E[r] + ' ' + wfRole(r)).join(' ')}</p>` : ''}`);
    if (put('wfBtns', wolfBtns(q, sec, task))) $$('[data-wf]').forEach(b => b.onclick = () => {
      const a = b.dataset.wf; Sound.pop();
      if (a === 'poison' || a === 'back') { G.wfPoison = a === 'poison'; return wolfRender(); }
      $$('[data-wf]').forEach(x => { x.disabled = true; });
      send({ t: 'guess', a: a === 'skip' ? 'vote' : a, target: a === 'skip' ? 'skip' : '' });
    });
    if (put('wfTiles', wolfTiles(q, sec, task))) $$('[data-wt]').forEach(b => b.onclick = () => { send({ t: 'guess', a: wolfTask(S.q, myWolf()).a, target: b.dataset.wt }); Sound.lock(); });
    const cnt = q.order.length; $('#wfTiles').style.setProperty('--n', cnt < 6 ? cnt : cnt === 6 ? 3 : cnt < 9 ? 4 : 5);
    $('#wfTiles').classList.toggle('active', !!task.pick.length);
    put('wfRole', wolfRoleHtml(q, sec));
    $('#wfRole').classList.toggle('open', !!(G.peek && sec?.role)); $('#wfRole').classList.toggle('bad', !!(G.peek && sec?.role === 'wolf'));
  }
  function wolfSound(q) {
    if (q.step === 'night') { Sound.sweep(230, 520, 0.6, 'sine', 0.09, 0, 5); Sound.sweep(520, 250, 1.1, 'sine', 0.09, 0.6, 5); }
    else if (q.step === 'news' && q.news?.out.length) { Sound.sweep(300, 70, 0.8, 'sawtooth', 0.06); }
    else if (q.step === 'news') { [523, 659, 784].forEach((f, i) => Sound.beep(f, 0.18, 'triangle', 0.09, i * 0.12)); }
    else if (q.step === 'vote' || (q.step === 'hunter' && q.hunter === me.pid)) { Sound.beep(660, 0.1, 'triangle', 0.1); Sound.beep(880, 0.14, 'triangle', 0.1, 0.12); }
    else Sound.pop();
  }

  function renderWolfReveal() {
    const R = S.reveal, who = pid => `${pById(pid)?.avatar || ''} ${wfName(pid)}`, whoR = pid => `${who(pid)} ${WF_E[R.roles[pid]]}`;
    const line = L => {
      if (L.k === 'shot') return `🏹 ${L.out ? T('wolfShotX', { a: who(L.by), b: whoR(L.out) }) : T('wolfShotNo', { a: who(L.by) })}`;
      if (L.k === 'day') return `<b>☀️ ${T('wolfDayN', { n: L.n })}</b> ${L.out ? T('wolfLogOut', { who: whoR(L.out) }) : T('wolfLogNoOut')}`;
      const a = [];
      if (L.peace) a.push(T('wolfLogPeace')); else a.push(L.victim ? `🐺 → ${who(L.victim)}` : `🐺 ${T('wolfLogNone')}`);
      if (L.seer) a.push(`🔮 → ${whoR(L.seer)}`);
      if (L.act) a.push(`🧪 ${T(L.act.a === 'heal' ? 'wolfLogHeal' : 'wolfLogPoison', { who: whoR(L.act.target) })}`);
      if (!L.peace) a.push(L.dead.length ? `☠️ ${L.dead.map(whoR).join(', ')}` : T('wolfLogNoDead'));
      return `<b>🌙 ${T('wolfNightN', { n: L.n })}</b> ${a.join(' · ')}`;
    };
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.5 + i * 0.08}s">
        <div class="rk">${i + 1}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.won ? `<span class="tag hit">🏆 ${T('wolfWon')}</span>` : ''}${r.right ? `<span class="tag">🔎 ${T('wolfRightN', { n: r.right })}</span>` : ''}</div></div>
        <div class="rg">${WF_E[r.role]}${r.left ? ' 🚪' : r.alive ? '' : ' 👻'}</div>
        <div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal wolfrev">
        <div class="gamebar"><div class="pill">${T('wolfMatch')} <b>${S.round}</b> / ${S.total}</div><div class="pill wolfbrand">🐺 WERWOLF</div>${timerHtml()}</div>
        <div class="card wfend ${R.win}"><div class="wfendE">${R.win === 'wolves' ? '🐺' : R.win === 'village' ? '🏡' : '🏁'}</div><h2>${T(R.win === 'wolves' ? 'wolfWinW' : R.win === 'village' ? 'wolfWinV' : 'wolfStop')}</h2>
          <div class="wfcast">${R.order.map(pid => { const p = pById(pid), d = R.dead.some(x => x.pid === pid); return p ? `<div class="${R.roles[pid] === 'wolf' ? 'wolf' : ''} ${d ? 'dead' : ''}" style="--pc:${p.color}"><span>${p.avatar}</span><b>${esc(p.name)}</b><small>${WF_E[R.roles[pid]]} ${wfRole(R.roles[pid])}</small></div>` : ''; }).join('')}</div></div>
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('wolfRoleT')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows}
        </div>
        ${R.log.length ? `<div class="card wflog"><h3>📜 ${T('wolfLogT')}</h3>${R.log.map(L => `<p>${line(L)}</p>`).join('')}</div>` : ''}
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    const mine = R.res.find(r => r.pid === me.pid);
    if (mine?.won) confetti();
    if (R.win === 'wolves') { Sound.sweep(230, 520, 0.6, 'sine', 0.09, 0, 5); Sound.sweep(520, 250, 1.1, 'sine', 0.09, 0.6, 5); }
    renderRevealFooter();
  }
  function wolfAwards(F, award, mostWins) {
    const W = F.wolf || {}, top = k => { const e = Object.entries(W).sort((a, b) => b[1][k] - a[1][k])[0]; return e && e[1][k] > 0 ? { pid: e[0], n: e[1][k] } : null; };
    return [['wolf', '🐺', 'wolfAwW'], ['right', '🔎', 'wolfAwR'], ['alive', '🛡️', 'wolfAwA'], ['first', '🪦', 'wolfAwF']].map(([k, e, t]) => { const x = top(k); return x ? award(e, T(t), x, T(t + 'X', { n: x.n })) : ''; }).join('') +
      (mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : '');
  }
