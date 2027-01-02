  // =====================================================================
  //  BLUFF CLASH: Museum der falschen Titel. Alle malen gleichzeitig einen geheimen, schrägen Titel.
  //  Danach hängt ein Bild nach dem anderen an der Wand: Titel erfinden → den echten suchen → Auflösung, am Ende Lieblingsbild.
  //  Eine „Runde“ = jeder malt ein Bild, alle Bilder werden gespielt. Der echte Titel bleibt bis zur Auflösung beim Host.
  //  Striche gehen einzeln an den Host und erst beim Aufhängen an alle (bluffart). Zeichenfläche und Werkzeuge kommen aus draw.js.
  //  (wird von build.js an der Stelle /* @include bluff.js */ in game.js eingefügt)
  // =====================================================================
  const BLUFFP = window.BLUFFP || [];
  const BLUFF_MIN = 3, BL_LEN = 48, BL_OPTS = 4;
  const BL_MS = { write: 50000, vote: 35000, show: 9000, fav: 30000 };
  const BL_PTS = { right: 600, artist: 200, fooled: 400, fav: 100, best: 200 };
  const blUp = (txt, lang) => String(txt).toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'de-DE');
  // Alle Titel gleich aussehen lassen, sonst verrät die Schreibweise den echten
  const blClean = (txt, lang) => blUp(String(txt || '').replace(/\s+/g, ' ').trim().slice(0, BL_LEN).replace(/^["'„“”»«\s]+|["'„“”»«.!?,;:\s]+$/g, ''), lang);
  function blNear(a, b) {
    const x = qnorm(a).replace(/ /g, ''), y = qnorm(b).replace(/ /g, '');
    return x === y || (y.length >= 5 && (x.includes(y) || lev(x, y) <= Math.max(1, Math.floor(y.length * 0.2))));
  }

  // ---------- Host ----------
  const buildBluffRounds = () => Array.from({ length: H.settings.rounds }, () => ({ type: 'bluff' }));
  const blTitle = i => blUp(BLUFFP[i][H.q.lang === 'tr' ? 1 : 0], H.q.lang);
  const blHere = () => H.players.filter(p => !isGone(p.pid)).map(p => p.pid);
  const blArt = () => H.q.arts[H.q.k];
  const blVoters = () => blHere().filter(pid => pid !== blArt()?.pid);
  const blFavers = () => blHere().filter(pid => H.q.arts.some(a => a.pid !== pid));
  function blPick(skip) {
    let i, k = 0;
    do i = Math.floor(Math.random() * BLUFFP.length); while ((skip.includes(i) || H.used.has('bluff-' + i)) && ++k < 300);
    while (skip.includes(i)) i = (i + 1) % BLUFFP.length;
    return i;
  }
  function startBluffRound() {
    const on = H.players.filter(p => p.online).map(p => p.pid);
    if (on.length < 2) return finish();
    const works = {}, taken = [];
    for (const pid of on) { const i = blPick(taken); taken.push(i); H.used.add('bluff-' + i); works[pid] = { pid, i, strokes: [] }; }
    H.q = { type: 'bluff', id: `bluff-${H.gid || 0}-${H.round}`, lang: H.settings.blufflang || 'tr', works, order: on, step: 'draw', done: [], arts: [], k: -1, fakes: {}, opts: [], votes: {}, favs: {}, show: null,
      pts: {}, right: {}, fooled: {} };
    H.range = null; H.banned = {}; H.guesses = {}; H.reveal = null; H.phase = 'question';
    bluffStep('draw', H.settings.time * 1000 + INTRO_MS);
  }
  function bluffStep(step, ms) {
    clearTimeout(H.timer);
    H.q.step = step; H.ttot = ms; H.deadlineAt = Date.now() + ms;
    H.timer = setTimeout(bluffTimeout, ms + 300);
    publish(); bluffSecrets();
  }
  function bluffSecrets(only, full) {
    const q = H.q;
    for (const p of H.players) {
      if (only && p.pid !== only) continue;
      const w = q.works[p.pid], base = { t: 'bluffsec', gid: H.gid || 0, r: H.round, k: q.k, step: q.step };
      if (H.phase === 'question') sendTo(p.pid, { ...base, title: w ? blTitle(w.i) : null, fake: q.fakes[p.pid] || null, mine: q.opts.findIndex(o => o.by.includes(p.pid)), vote: q.votes[p.pid] ?? null, fav: q.favs[p.pid] || null });
      if (full) {
        if (q.step === 'draw' && w) sendTo(p.pid, { t: 'bluffart', id: q.id, k: -1, strokes: w.strokes });
        q.arts.slice(0, q.k + 1).forEach((a, k) => sendTo(p.pid, { t: 'bluffart', id: q.id, k, strokes: a.strokes }));
      }
    }
  }
  function bluffTimeout() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'bluff') return;
    if (q.step === 'draw') { q.arts = shuffle(q.order.map(pid => q.works[pid]).filter(w => w.strokes.some(s => s.p.length))); return bluffNext(); }
    if (q.step === 'write') return bluffVote();
    if (q.step === 'vote') return bluffShow();
    if (q.step === 'show') return bluffNext();
    endBluffRound();
  }
  function bluffNext() {
    const q = H.q; q.k++;
    Object.assign(q, { fakes: {}, opts: [], votes: {}, show: null });
    if (q.k >= q.arts.length) { q.k = q.arts.length - 1; return q.arts.length > 1 ? bluffStep('fav', BL_MS.fav) : endBluffRound(); }
    const msg = { t: 'bluffart', id: q.id, k: q.k, strokes: blArt().strokes };
    broadcast(msg); onClientMsg(msg);
    bluffStep('write', BL_MS.write);
  }
  function bluffVote() {
    const q = H.q, opts = [{ txt: blTitle(blArt().i), by: [], real: true }], skip = Object.values(q.works).map(w => w.i);
    for (const [pid, txt] of Object.entries(q.fakes)) {
      const same = opts.find(o => !o.real && qnorm(o.txt) === qnorm(txt));
      if (same) same.by.push(pid); else opts.push({ txt, by: [pid] });
    }
    // Zu wenige Titel: das Museum hängt eigene falsche dazu
    while (opts.length < BL_OPTS) { const i = blPick(skip); skip.push(i); opts.push({ txt: blTitle(i), by: [], house: true }); }
    q.opts = shuffle(opts);
    bluffStep('vote', BL_MS.vote);
  }
  function bluffShow() {
    const q = H.q, art = blArt(), gain = {}, add = (pid, n) => { gain[pid] = (gain[pid] || 0) + n; q.pts[pid] = (q.pts[pid] || 0) + n; };
    const opts = q.opts.map((o, i) => ({ ...o, votes: Object.keys(q.votes).filter(pid => q.votes[pid] === i) }));
    for (const o of opts) for (const v of o.votes) {
      if (o.real) { add(v, BL_PTS.right); add(art.pid, BL_PTS.artist); q.right[v] = (q.right[v] || 0) + 1; }
      else o.by.forEach(pid => { add(pid, BL_PTS.fooled); q.fooled[pid] = (q.fooled[pid] || 0) + 1; });
    }
    q.show = { opts, gain };
    bluffStep('show', BL_MS.show + opts.length * 1200);
  }
  // Auf Spieler, die weg sind, wartet keiner
  function bluffCheck() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'bluff') return;
    if (blHere().length < 2) return endBluffRound();
    const all = (list, has) => list.length && list.every(has);
    if (q.step === 'draw' && all(q.order.filter(pid => !isGone(pid)), pid => q.done.includes(pid))) return bluffTimeout();
    if (q.step === 'write' && all(blVoters(), pid => q.fakes[pid])) return bluffTimeout();
    if (q.step === 'vote' && all(blVoters(), pid => q.votes[pid] != null)) return bluffTimeout();
    if (q.step === 'fav' && all(blFavers(), pid => q.favs[pid])) return bluffTimeout();
  }
  function bluffIn(pid, d) {
    const q = H.q, w = q.works[pid];
    if (d.a === 'sync') return bluffSecrets(pid, true);
    if (q.step === 'draw') {
      if (!w) return;
      if (d.a === 'done') { q.done = q.done.filter(x => x !== pid); if (d.on && w.strokes.some(s => s.p.length)) q.done.push(pid); publish(); return bluffCheck(); }
      if (q.done.includes(pid)) return;
      if (d.a === 'pts' && w.strokes.reduce((a, s) => a + s.p.length, 0) < 40000) strokeIn(w.strokes, d);
      else if (d.a === 'undo') w.strokes.pop();
      else if (d.a === 'clear') w.strokes = [];
      return;
    }
    const artist = pid === blArt()?.pid;
    if (q.step === 'write' && d.a === 'fake' && !artist && !q.fakes[pid]) {
      const txt = blClean(d.txt, q.lang);
      if (qnorm(txt).length < 2) return sendTo(pid, { t: 'bluffNo', code: 'bluffShort' });
      if (blNear(txt, blTitle(blArt().i))) return sendTo(pid, { t: 'bluffNo', code: 'bluffNear' });
      q.fakes[pid] = txt; publish(); bluffSecrets(pid); return bluffCheck();
    }
    if (q.step === 'vote' && d.a === 'vote' && !artist && q.votes[pid] == null) {
      const n = Math.floor(+d.n);
      if (!(n >= 0 && n < q.opts.length) || q.opts[n].by.includes(pid)) return;
      q.votes[pid] = n; publish(); bluffSecrets(pid); return bluffCheck();
    }
    if (q.step === 'fav' && d.a === 'fav' && !q.favs[pid]) {
      const t = String(d.target || '');
      if (t === pid || !q.arts.some(a => a.pid === t)) return;
      q.favs[pid] = t; publish(); bluffSecrets(pid); return bluffCheck();
    }
  }
  // Echte Titel, die noch nicht aufgelöst sind, gehören nicht in den Chat
  function bluffSpoil(txt) {
    const q = H.q, x = qnorm(txt).replace(/ /g, ''), shown = q.arts.slice(0, q.k + (q.step === 'show' || q.step === 'fav' ? 1 : 0));
    return Object.values(q.works).some(w => !shown.includes(w) && (y => x.includes(y) || lev(x, y) <= 2)(qnorm(blTitle(w.i)).replace(/ /g, '')));
  }
  function endBluffRound() {
    clearTimeout(H.timer);
    const q = H.q, before = rankOf(H.players), fav = {}, res = [];
    Object.values(q.favs).forEach(t => { fav[t] = (fav[t] || 0) + 1; });
    const best = Math.max(0, ...Object.values(fav));
    for (const p of H.players) {
      const pid = p.pid, f = fav[pid] || 0;
      if (!p.online && !q.pts[pid] && !f) continue;
      const pts = (q.pts[pid] || 0) + f * BL_PTS.fav + (f && f === best ? BL_PTS.best : 0);
      const s = (H.bluffStats[pid] = H.bluffStats[pid] || { fooled: 0, right: 0, fav: 0 });
      s.fooled += q.fooled[pid] || 0; s.right += q.right[pid] || 0; s.fav += f;
      p.score += pts; p.hits += q.right[pid] || 0;
      res.push({ pid, pts, right: q.right[pid] || 0, fooled: q.fooled[pid] || 0, fav: f, crown: !!f && f === best });
    }
    res.sort((a, b) => b.pts - a.pts);
    if (res[0]?.pts) res.filter(r => r.pts === res[0].pts).forEach(r => { findP(r.pid).wins++; });
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    H.reveal = { id: q.id, res, arts: q.arts.slice(0, q.k + 1).map(a => ({ pid: a.pid, title: blTitle(a.i), fav: fav[a.pid] || 0 })) };
    H.phase = 'reveal'; H.ttot = 0;
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }
  const bluffPublic = q => ({ type: 'bluff', id: q.id, step: q.step, lang: q.lang, order: q.order, done: q.done, k: q.k, n: q.arts.length, artist: q.k >= 0 ? q.arts[q.k]?.pid : null,
    wrote: Object.keys(q.fakes), voted: Object.keys(q.votes), faved: Object.keys(q.favs), opts: q.step === 'vote' ? q.opts.map(o => o.txt) : null, show: q.step === 'show' ? q.show : null,
    arts: q.step === 'fav' ? q.arts.map(a => ({ pid: a.pid, title: blTitle(a.i) })) : null });

  // ---------- Client ----------
  let bluffSec = null;
  const BL = { id: null, arts: {} };   // Bilder dieser Runde, sobald sie aufgehängt wurden
  const myBluff = () => (bluffSec && S && bluffSec.gid === (S.gid || 0) && bluffSec.r === S.round ? bluffSec : null);
  const blName = pid => esc(pById(pid)?.name || '?');
  const blDrawing = () => S?.q?.type === 'bluff' && S.q.step === 'draw' && S.q.order.includes(me.pid) && !S.q.done.includes(me.pid);
  function bluffSecIn(d) { bluffSec = d; if (S?.phase === 'question' && S.q?.type === 'bluff') bluffRender(); }
  function bluffArtIn(d) {
    if (BL.id !== d.id) { BL.id = d.id; BL.arts = {}; }
    const st = (d.strokes || []).map(s => ({ ...s, p: s.p.slice() }));
    if (d.k === -1) { DR.id = d.id; DR.strokes = st; if ($('#drawCv')) drawRepaint(); } else { BL.arts[d.k] = st; bluffPaint(); }
  }
  function bluffNoIn(d) {
    toast('🖼️ ' + T(d.code)); Sound.beep(180, 0.2, 'square', 0.06);
    G.blSent = false; const i = $('#blIn'), b = $('#blSend'); if (i) { i.disabled = false; i.focus(); shake(i); } if (b) b.disabled = false;
  }
  // Alle aufgehängten Bilder zeichnen (data-art = Nummer)
  function bluffPaint() {
    $$('canvas[data-art]').forEach(cv => { cv._strokes = BL.arts[+cv.dataset.art] || []; drawRepaint(cv); });
  }
  const blFrame = (k, cap = '') => `<figure class="blframe"><canvas data-art="${k}"></canvas>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
  function mountBluff(q, keep) {
    if (!keep) { Object.assign(G, { blDraft: '', blSent: false }); DR.id = q.id; DR.strokes = []; }
    DR.cur = null; DR.buf = []; clearTimeout(DR.flushT); DR.flushT = 0;
    app().innerHTML = `
      <section class="screen drawq bluffq">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill bluffbrand">🖼️ BLUFF CLASH</div>
          <div class="pill" id="blStep"></div>
          ${timerHtml()}
        </div>
        <div id="blMain"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>🖼️</b><em>${T('bluffIntro')}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    G.blSig = {};
    // Nach Neuladen oder Sprachwechsel fehlen Bilder oder eigene Striche: nachholen
    if (!myBluff() || keep || (q.k >= 0 && !(BL.id === q.id && BL.arts[q.k]))) send({ t: 'guess', a: 'sync' });
    bluffRender();
  }
  const blWho = (list, done, skip) => `<div class="blwho">${S.players.filter(p => p.online && list(p.pid)).map(p => `<span class="${done.includes(p.pid) ? 'ok' : ''}" style="--pc:${p.color}" title="${esc(p.name)}">${p.avatar}${done.includes(p.pid) ? '<i>✓</i>' : ''}</span>`).join('')}</div>`;
  function bluffRender() {
    const q = S.q, main = $('#blMain'); if (!q || q.type !== 'bluff' || !main) return;
    const sec = myBluff(), cur = sec && sec.step === q.step && sec.k === q.k ? sec : null, sig = G.blSig || (G.blSig = {}), art = q.artist === me.pid;
    $('#blStep').textContent = q.step === 'draw' ? `🎨 ${T('bluffSDraw')}` : q.step === 'fav' ? `⭐ ${T('bluffSFav')}` : `${T('bluffPic')} ${q.k + 1}/${q.n}`;
    // Grundgerüst nur beim Schrittwechsel neu, sonst gingen Zeichnung und Text im Feld verloren
    const key = `${q.step}|${q.k}`;
    if (sig.key !== key) {
      const was = sig.key; sig.key = key; sig.a = sig.b = null;
      G.blSent = false; if (was && q.step === 'write') G.blDraft = '';
      if (q.step === 'draw') {
        main.innerHTML = `<div class="card bltask" id="blTask"></div><div class="drawmain"><div class="drawboard" id="drawBoard"><canvas id="drawCv"></canvas></div><div class="drawtools" id="drawTools"></div></div><div class="blbar" id="blBar"></div>`;
        drawBind(); requestAnimationFrame(() => drawRepaint());
      } else if (q.step === 'fav') main.innerHTML = `<h2 class="blhead">${T('bluffFavQ')}</h2><p class="blsub" id="blBar"></p><div class="blgal" id="blTask"></div>`;
      else main.innerHTML = `<div class="blgrid"><div class="blwall">${blFrame(q.k, `${T('drawBy', { name: blName(q.artist) })} ${pById(q.artist)?.avatar || ''}`)}</div><div class="blside"><div id="blTask"></div><div id="blBar"></div></div></div>`;
      if (was) { if (q.step === 'show') Sound.win(); else Sound.pop(); }
      if (was && q.step !== 'draw') scrollTo({ top: 0 });
      requestAnimationFrame(bluffPaint);
    }
    const put = (k, id, html) => { if (sig[k] === html) return false; sig[k] = html; $('#' + id).innerHTML = html; return true; };
    if (q.step === 'draw') {
      const inR = q.order.includes(me.pid), done = q.done.includes(me.pid);
      put('a', 'blTask', !inR ? `<b>${T('bluffWatch')}</b>` : sec?.title ? `<small>${T('bluffYour')}</small><b>${esc(sec.title)}</b>` : `<b>…</b>`);
      const ts = JSON.stringify([inR && !done, DR.tool]); if (sig.tools !== ts) { sig.tools = ts; drawToolsRender(inR && !done); }
      $('#drawBoard').classList.toggle('mine', inR && !done);
      if (put('b', 'blBar', (inR ? `<button class="btn ${done ? 'ghost' : 'primary'}" id="blDone">${done ? `✏️ ${T('bluffEdit')}` : `✓ ${T('bluffDone')}`}</button>` : '') + blWho(pid => q.order.includes(pid), q.done)) && inR)
        $('#blDone').onclick = () => { if (!done && !DR.strokes.length) { toast('🎨 ' + T('bluffEmpty')); return; } drawFlush(); DR.cur = null; send({ t: 'guess', a: 'done', on: !done }); Sound.lock(); };
      return;
    }
    const wait = (txt, done) => `<p class="blwait">${txt}</p>${blWho(pid => pid !== q.artist, done)}`;
    if (q.step === 'write') {
      const mine = cur?.fake;
      if (put('a', 'blTask', art ? `<h2 class="blhead">${T('bluffYours')}</h2><p class="blsub">${T('bluffYoursSub')}</p><div class="blplate">${esc(sec?.title || '')}</div>`
        : mine ? `<h2 class="blhead">${T('bluffHung')}</h2><div class="blplate">${esc(mine)}</div>`
        : `<h2 class="blhead">${T('bluffWriteQ')}</h2><p class="blsub">${T(q.lang === 'tr' ? 'bluffWriteTr' : 'bluffWriteDe')}</p><form class="qinput" id="blForm" autocomplete="off"><input id="blIn" maxlength="${BL_LEN}" autocomplete="off" spellcheck="false" placeholder="${T('bluffPh')}" value="${esc(G.blDraft || '')}"><button class="btn primary" id="blSend">${T('bluffHang')}</button></form>`) && $('#blForm')) {
        const i = $('#blIn'); i.oninput = () => { G.blDraft = i.value; };
        if (matchMedia('(pointer: fine)').matches && !chatTyping()) setTimeout(() => $('#blIn')?.focus(), 60);
        $('#blForm').onsubmit = e => {
          e.preventDefault(); const txt = i.value.trim(); if (!txt || G.blSent) return;
          G.blSent = true; i.disabled = true; $('#blSend').disabled = true; send({ t: 'guess', a: 'fake', txt });
          // Keine Antwort (Verbindung gewackelt): wieder freigeben, Text bleibt stehen
          setTimeout(() => { G.blSent = false; const x = $('#blIn'), b = $('#blSend'); if (x) x.disabled = false; if (b) b.disabled = false; }, 2500);
        };
      }
      put('b', 'blBar', wait(T('bluffWroteN', { n: q.wrote.length }), q.wrote));
    } else if (q.step === 'vote') {
      const v = cur?.vote;
      if (put('a', 'blTask', `<h2 class="blhead">${T(art ? 'bluffVoteArt' : 'bluffVoteQ')}</h2><div class="blopts">${(q.opts || []).map((o, i) => `<button class="blopt ${v === i ? 'sel' : ''} ${cur?.mine === i ? 'own' : ''}" data-o="${i}" ${art || !cur || v != null || cur.mine === i ? 'disabled' : ''}>${esc(o)}${cur?.mine === i ? `<small>${T('bluffOwn')}</small>` : ''}</button>`).join('')}</div>`))
        $$('[data-o]').forEach(b => b.onclick = () => { $$('[data-o]').forEach(x => { x.disabled = true; }); b.classList.add('sel'); Sound.lock(); send({ t: 'guess', a: 'vote', n: +b.dataset.o }); });
      put('b', 'blBar', wait(T('bluffVotedN', { n: q.voted.length }), q.voted));
    } else if (q.step === 'show' && q.show) {
      const list = q.show.opts.slice().sort((a, b) => !!a.real - !!b.real || a.votes.length - b.votes.length), dots = l => l.map(pid => `<i style="--pc:${pById(pid)?.color || '#888'}" title="${blName(pid)}">${pById(pid)?.avatar || ''}</i>`).join('');
      put('a', 'blTask', `<h2 class="blhead">${T('bluffShowQ')}</h2><div class="blres">${list.map((o, i) => `<div class="blr ${o.real ? 'real' : ''}" style="animation-delay:${0.2 + i * 0.45}s"><b>${esc(o.txt)}</b><small>${o.real ? `✅ ${T('bluffReal')}` : o.house ? `🏛️ ${T('bluffHouse')}` : `🎭 ${T('bluffFakeBy', { who: o.by.map(blName).join(', ') })}`}</small><span class="blv">${o.votes.length ? dots(o.votes) : ''}</span></div>`).join('')}</div>`);
      const g = Object.entries(q.show.gain).sort((a, b) => b[1] - a[1]);
      if (put('b', 'blBar', `<div class="blgain">${g.map(([pid, n]) => `<span style="--pc:${pById(pid)?.color || '#888'}">${pById(pid)?.avatar || ''} ${blName(pid)} <b>+${n}</b></span>`).join('') || T('bluffNoPts')}</div>${isHost() ? `<button class="btn primary" id="blNext">${T('bluffNext')}</button>` : ''}`) && isHost()) $('#blNext').onclick = () => { if (H?.q?.type === 'bluff' && H.q.step === 'show') advance(); };
    } else if (q.step === 'fav') {
      const f = cur?.fav;
      if (put('a', 'blTask', (q.arts || []).map((a, k) => `<button class="blpic ${f === a.pid ? 'sel' : ''}" data-f="${esc(a.pid)}" ${a.pid === me.pid || f || !cur ? 'disabled' : ''}>${blFrame(k)}<b>${esc(a.title)}</b><small>${pById(a.pid)?.avatar || ''} ${blName(a.pid)}${a.pid === me.pid ? ` ${T('you')}` : ''}</small></button>`).join(''))) {
        bluffPaint(); requestAnimationFrame(bluffPaint);
        $$('[data-f]').forEach(b => b.onclick = () => { $$('[data-f]').forEach(x => { x.disabled = true; }); b.classList.add('sel'); Sound.lock(); send({ t: 'guess', a: 'fav', target: b.dataset.f }); });
      }
      put('b', 'blBar', f ? T('spyVotedWait', { n: q.faved.length, m: S.players.filter(p => p.online).length }) : T('bluffFavSub'));
    }
  }
  // Bild mit Titel als PNG sichern
  function bluffSave(k, title) {
    const cv = document.createElement('canvas'), W = 1000, Hp = 750; cv.width = W; cv.height = Hp + 90;
    const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, Hp + 90); ctx.lineCap = ctx.lineJoin = 'round';
    for (const s of BL.arts[k] || []) {
      const p = s.p; if (!p.length) continue;
      ctx.strokeStyle = ctx.fillStyle = s.c; ctx.lineWidth = s.w; ctx.beginPath();
      if (p.length === 2) { ctx.arc(p[0], p[1] * 0.75, s.w / 2, 0, 6.29); ctx.fill(); continue; }
      ctx.moveTo(p[0], p[1] * 0.75); for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1] * 0.75); ctx.stroke();
    }
    ctx.fillStyle = '#14251f'; ctx.fillRect(0, Hp, W, 90); ctx.fillStyle = '#f3d58a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '700 34px system-ui, sans-serif'; ctx.fillText(title, W / 2, Hp + 46, W - 40);
    const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = `bluff-clash-${k + 1}.png`; document.body.appendChild(a); a.click(); a.remove();
  }
  function renderBluffReveal() {
    const R = S.reveal;
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.3 + i * 0.08}s">
        <div class="rk">${i + 1}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.crown ? `<span class="tag crown">⭐ ${T('bluffBest')}</span>` : ''}${r.fooled ? `<span class="tag">🎭 ${T('bluffFooledN', { n: r.fooled })}</span>` : ''}</div></div>
        <div class="rg ${r.right ? 'ok' : 'no'}">✅ ${r.right}</div>
        <div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal bluffrev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="pill bluffbrand">🖼️ BLUFF CLASH</div>${timerHtml()}</div>
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('bluffRightT')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows}
        </div>
        ${R.arts.length ? `<h2 class="blhead">${T('bluffGallery')}</h2><div class="blgal">${R.arts.map((a, k) => `<div class="blpic">${blFrame(k)}<b>${esc(a.title)}</b><small>${pById(a.pid)?.avatar || ''} ${blName(a.pid)}${a.fav ? ` · ⭐ ${a.fav}` : ''}</small><button class="btn blsave" data-sv="${k}">⬇️ ${T('bluffSave')}</button></div>`).join('')}</div>` : `<p class="hint">${T('bluffNone')}</p>`}
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    $$('[data-sv]').forEach(b => b.onclick = () => bluffSave(+b.dataset.sv, R.arts[+b.dataset.sv].title));
    if (R.arts.length && BL.id !== R.id) send({ t: 'art' });
    bluffPaint(); requestAnimationFrame(bluffPaint); Sound.win();
    renderRevealFooter();
  }
  function bluffAwards(F, award, mostWins) {
    const W = F.bluff || {}, top = k => { const e = Object.entries(W).sort((a, b) => b[1][k] - a[1][k])[0]; return e && e[1][k] > 0 ? { pid: e[0], n: e[1][k] } : null; };
    return [['fooled', '🎭', 'bluffAwF'], ['right', '🔎', 'bluffAwR'], ['fav', '🎨', 'bluffAwA']].map(([k, e, t]) => { const x = top(k); return x ? award(e, T(t), x, T(t + 'X', { n: x.n })) : ''; }).join('') +
      (mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : '');
  }
