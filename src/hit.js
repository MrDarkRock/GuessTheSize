  // =====================================================================
  //  HIT CLASH: Song-Ausschnitt hören, den Interpreten erkennen (Hauptpunkte), Bonus für das Erscheinungsjahr
  //  Nur Songs mit gesichertem Jahr; bei Türkü & Sanat (muzik_halk) auch ohne, dann entfällt die Jahresfrage. Der Ausschnitt kommt wie beim Musik-Quiz über die iTunes-Suche.
  //  (wird von build.js an der Stelle /* @include hit.js */ in game.js eingefügt)
  // =====================================================================
  const HITCATS = { all: { e: '🎲' }, muzik_int: { e: '🌍' }, muzik_tr: { e: '🇹🇷' }, muzik_halk: { e: '🪕' } };
  const HIT_ARTIST = 1000, HIT_YEAR = 300;   // richtiger Interpret: 1000 bis 500 je nach Tempo; richtiges Jahr (1 aus 4): 300 Bonus
  const hitArtistPts = (ms, total) => Math.round(HIT_ARTIST - (HIT_ARTIST / 2) * clamp(ms / total, 0, 1));
  const hitOk = x => x.kind === 'music' && (x.year > 0 || x.cat === 'muzik_halk');
  const hitPool = cats => QUIZ.filter(x => hitOk(x) && cats.includes(x.cat));
  // Vier Jahre zur Auswahl, das richtige an zufälliger Stelle. Abstand 2 bis 7 Jahre, bei ganz neuen Songs enger, nie in der Zukunft
  function hitYears(y) {
    if (!y) return [];
    const max = new Date().getFullYear(), rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
    const a = [y], after = rnd(0, clamp(max - y, 0, 3));
    for (let k = after; k > 0; k--) { const hi = Math.min(7, max - a[a.length - 1] - (k - 1)); a.push(a[a.length - 1] + rnd(Math.min(2, hi), hi)); }
    while (a.length < 4) a.unshift(a[0] - rnd(2, 7));
    return a;
  }

  // ---------- Host ----------
  function buildHitRounds() {
    const cats = pickedCats(H.settings.hitcat || [], HITCATS), next = catBag(cats), taken = new Set();
    const rounds = [], recent = [];
    for (let i = 0; i < H.settings.rounds; i++) {
      // Möglichst neue Songs und nicht derselbe Interpret wie in den letzten Runden
      const c = next(), fresh = x => !taken.has(x.id), pool = shuffle(hitPool([c]).filter(fresh));
      const it = pool.find(x => !H.used.has(x.id) && !recent.includes(x.artist)) || pool.find(x => !recent.includes(x.artist)) || pool[0];
      if (!it) continue;
      taken.add(it.id); recent.push(it.artist); if (recent.length > 3) recent.shift();
      rounds.push({ type: 'hit', id: it.id });
    }
    return rounds;
  }
  function startHitRound(spec) {
    const it = QZBYID[spec.id];
    // Hauptfrage: 4 Interpreten aus derselben Kategorie
    const others = shuffle(QUIZ.filter(x => x.kind === 'music' && x.cat === it.cat && x.artist !== it.artist));
    const opts = [it.artist];
    for (const x of others) { if (opts.length === 4) break; if (!opts.includes(x.artist)) opts.push(x.artist); }
    const order = shuffle(opts);
    H.q = { type: 'hit', id: it.id, cat: it.cat, year: it.year, artist: it.artist, title: it.title, audio: spec.audio, art: spec.art || '',
      opts: order, ans: order.indexOf(it.artist), years: hitYears(it.year), acc: [qnorm(it.artist), qnorm(it.title)].filter(x => x.length >= 3) };
    H.used.add(it.id);
    H.range = null;
  }
  // Zwei getrennte Teile: Interpret (ein Klick = festgelegt, Tempo zählt) und Jahr (vier zur Auswahl, ebenfalls ein Klick)
  function hitGuessIn(pid, d) {
    const q = H.q, g = H.guesses[pid] || (H.guesses[pid] = { y: null, pick: -1, pickT: null, aLocked: false, yLocked: false, locked: false });
    if (d.a === 'artist') {
      const pick = Math.floor(+d.pick);
      if (g.aLocked || !(pick >= 0 && pick < q.opts.length)) return;
      Object.assign(g, { pick, pickT: Date.now(), aLocked: true });
    } else if (d.a === 'year') {
      const y = Math.round(+d.y);
      if (g.yLocked || !q.years.includes(y)) return;
      g.y = y; g.yLocked = true;
    } else return;
    // Fertig ist, wer beides festgelegt hat
    g.locked = g.aLocked && (g.yLocked || !q.years.length);
    publish(); checkAllLocked();
  }
  // Nach Neuverbindung: eigene, schon festgelegte Antworten wieder anzeigen
  function hitSecrets(pid) { const g = H.guesses[pid]; if (g) sendTo(pid, { t: 'hitMine', id: H.q.id, r: H.round, pick: g.pick, a: g.aLocked, y: g.y, yl: g.yLocked }); }
  function endHitRound() {
    const q = H.q, before = rankOf(H.players), res = [], total = H.settings.time * 1000;
    H.hitStats = H.hitStats || {};
    const st = pid => (H.hitStats[pid] = H.hitStats[pid] || { exact: 0, artists: 0 });
    for (const p of H.players) {
      const g = H.guesses[p.pid];
      if (!g) { if (p.online) res.push({ pid: p.pid, y: null, d: null, artistOk: false, pts: 0 }); continue; }
      const d = g.y == null ? null : Math.abs(g.y - q.year), artistOk = g.pick === q.ans;
      const ms = g.pickT != null ? clamp(g.pickT - H.qStart, 0, total) : null;
      const apts = artistOk ? hitArtistPts(ms, total) : 0, ypts = d === 0 ? HIT_YEAR : 0;
      res.push({ pid: p.pid, y: g.y, d, pick: g.pick, artistOk, ms, apts, ypts, pts: apts + ypts });
      const s = st(p.pid);
      if (d === 0) s.exact++;
      if (artistOk) s.artists++;
    }
    // Rundensieg: wer den Interpreten am schnellsten richtig hatte (+100)
    const rights = res.filter(r => r.artistOk);
    if (rights.length) { const m = Math.min(...rights.map(r => r.ms)); rights.filter(r => r.ms === m).forEach(r => { r.crown = true; r.pts += 100; }); }
    roundExtras(res, r => r.artistOk);
    for (const r of res) {
      const p = findP(r.pid);
      p.score += r.pts;
      if (r.crown) p.wins++;
      if (r.artistOk) p.hits++;
    }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    res.sort((a, b) => b.pts - a.pts || (a.d ?? 99) - (b.d ?? 99));
    H.reveal = { year: q.year, artist: q.artist, title: q.title, art: q.art, opts: q.opts, ans: q.ans, years: q.years, res };
    H.phase = 'reveal';
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }
  const hitPublic = q => ({ type: 'hit', id: q.id, cat: q.cat, audio: q.audio, opts: q.opts, years: q.years });

  // ---------- Client ----------
  function mountHit(q, keep) {
    if (!keep || G.hitPick == null) Object.assign(G, { hitY: null, hitPick: -1, aLocked: false, yLocked: false });
    if (S.locked.includes(me.pid)) Object.assign(G, { aLocked: true, yLocked: true });
    if (!q.years.length) G.yLocked = true;
    app().innerHTML = `
      <section class="screen hitq">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill hitbrand">🎵 HIT CLASH</div>
          ${timerHtml()}
        </div>
        <div class="card hitcard">
          <div class="hitplayer">
            <div class="vinyl" id="musicViz"><i></i></div>
            <button class="btn primary" id="musicPlay" hidden>▶️ ${T('musicPlay')}</button>
          </div>
          <div class="hitq-t">🎤 ${T('hitArtistQ')} <em class="smuted">⏱ ${HIT_ARTIST / 2}–${HIT_ARTIST}</em></div>
          <div class="mopts" id="hitOpts">${q.opts.map((o, i) => `<button class="mopt ${G.hitPick === i ? 'picked' : ''}" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>
          <small class="hitnote" id="hitANote">${T('hitArtistNote')}</small>
        </div>
        <div class="card hitbonus hityear" ${q.years.length ? '' : 'hidden'}>
          <div class="slabel">📅 ${T('hitQ')} <em class="smuted">+${HIT_YEAR}</em></div>
          <div class="hityears" id="hitYears">${q.years.map((y, i) => `<button class="mopt" data-y="${y}"><kbd>${i + 5}</kbd><span>${y}</span></button>`).join('')}</div>
          <small class="hitnote" id="hitYNote"></small>
        </div>
        <div class="lockstrip" id="lockstrip"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>🎵</b><em>${T('hitIntro')}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    $$('#hitOpts .mopt').forEach(b => b.onclick = () => hitPickArtist(+b.dataset.i));
    $$('#hitYears .mopt').forEach(b => b.onclick = () => hitPickYear(+b.dataset.y));
    $('#musicPlay').onclick = playMusic;
    if (!keep) {
      if (q.audio && player.dataset.src !== q.audio) { player.dataset.src = q.audio; player.src = q.audio; try { player.load(); } catch { /* ignore */ } }
      setTimeout(() => { if (S && S.phase === 'question' && S.q?.id === q.id) playMusic(); }, INTRO_MS);
    } else if (!player.paused) $('#musicViz')?.classList.add('on');
    else if (q.audio) $('#musicPlay').hidden = false;
    hitUi();
  }
  // Interpret: wie beim Musik-Quiz, ein Klick ist die Antwort (kein Umentscheiden)
  function hitPickArtist(i) {
    if (G.aLocked || !S || S.phase !== 'question') return;
    G.hitPick = i; G.aLocked = true;
    send({ t: 'guess', a: 'artist', pick: i });
    Sound.lock(); hitUi();
  }
  function hitPickYear(y) {
    if (G.yLocked || !S || S.phase !== 'question' || !S.q.years.includes(y)) return;
    G.hitY = y; G.yLocked = true;
    send({ t: 'guess', a: 'year', y });
    Sound.pop(); hitUi();
  }
  function hitUi() {
    if (!$('#hitYears')) return;
    G.locked = !!(G.aLocked && G.yLocked);
    $$('#hitOpts .mopt').forEach((b, i) => { b.classList.toggle('picked', G.hitPick === i); b.disabled = !!G.aLocked; });
    $$('#hitYears .mopt').forEach(b => { b.classList.toggle('picked', G.hitY === +b.dataset.y); b.disabled = !!G.yLocked; });
    $('#hitANote').textContent = !G.aLocked ? T('hitArtistNote') : G.yLocked ? T('hitYearDone') : T('hitArtistDone');
    $('#hitYNote').textContent = G.yLocked ? T('hitYearDone') : T('hitYearNote');
  }
  // Tastatur: 1–4 Interpret, 5–8 Jahr
  document.addEventListener('keydown', e => {
    if (!S || S.phase !== 'question' || S.q?.type !== 'hit') return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (/^[1-4]$/.test(e.key)) hitPickArtist(+e.key - 1);
    else if (/^[5-8]$/.test(e.key)) hitPickYear(S.q.years[+e.key - 5]);
  });

  function renderHitReveal() {
    const R = S.reveal;
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      // Getippter Interpret als Schild unter dem Namen, Jahrestipp in der Spalte
      const picked = r.pick != null && r.pick >= 0 ? R.opts[r.pick] : null;
      const artTag = picked ? `<span class="tag ${r.artistOk ? 'hit' : 'miss'}">🎤 ${esc(picked)} ${r.artistOk ? `✓ · ${num(r.ms / 1000, 1)} s` : '✗'}</span>` : '';
      const tip = r.y == null ? (picked ? '–' : T('noAnswer')) : `${r.y} ${r.d === 0 ? '✓' : '✗'}`;
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.5 + i * 0.08}s">
        <div class="rk">${r.pts > 0 ? i + 1 : '–'}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.crown ? `<span class="tag crown">${T('tagCrown')}</span>` : ''}${artTag}${r.d === 0 ? `<span class="tag hit">🎯 ${T('hitExact')}</span>` : ''}</div></div>
        <div class="rg ${r.d === 0 ? 'ok' : 'no'}">${tip}</div>
        <div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    // Vier Jahre mit den Avataren, die darauf getippt haben
    const years = R.years.map(y => `<div class="hityr4 ${y === R.year ? 'right' : ''}"><b>${y}${y === R.year ? ' ✓' : ''}</b><span>${R.res.filter(r => r.y === y).map(r => pById(r.pid)).filter(Boolean).map(p => `<i title="${esc(p.name)}" style="--pc:${p.color}">${p.avatar}</i>`).join('')}</span></div>`).join('');
    app().innerHTML = `
      <section class="screen reveal hitrev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="pill hitbrand">🎵 HIT CLASH</div>${timerHtml()}</div>
        <div class="card hitsong">
          ${R.art ? `<img class="hitcover" src="${esc(R.art)}" alt="" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=&quot;hitcover ph&quot;>🎵</div>'">` : '<div class="hitcover ph">🎵</div>'}
          <div class="hitmeta"><small>${T('hitWas')}</small><b class="hitbig">${esc(R.artist)}</b><span class="hitname">${esc(R.title)}${R.year ? ` · <b class="hityr" id="hitBig">${R.year}</b>` : ''}</span></div>
        </div>
        ${years ? `<div class="card hityears rev">${years}</div>` : ''}
        ${teamStrip()}
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('hitTip')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows || `<p class="hint">${T('nobody')}</p>`}
        </div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    // Jahreszahl hochzählen
    const el = $('#hitBig'), t0 = performance.now(), from = R.year - 20;
    const step = t => { const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3); if (el) el.textContent = Math.round(from + (R.year - from) * e); if (k < 1) requestAnimationFrame(step); };
    if (el) requestAnimationFrame(step);
    if (R.res.some(r => r.pid === me.pid && r.artistOk)) { confetti(); Sound.win(); }
    renderRevealFooter();
  }
  function hitAwards(F, award, mostWins) {
    const st = F.hit || {}, list = Object.entries(st);
    const top = f => { const e = list.filter(([, s]) => f(s) > 0).sort((a, b) => f(b[1]) - f(a[1]))[0]; return e ? { pid: e[0], n: f(e[1]) } : null; };
    const exact = top(s => s.exact), art = top(s => s.artists);
    return [
      exact ? award('🕰️', T('hitTime'), exact, T('hitExactX', { n: exact.n })) : '',
      art ? award('🎤', T('hitArtA'), art, T('hitArtX', { n: art.n })) : '',
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : '',
    ].join('');
  }
