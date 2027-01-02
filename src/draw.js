  // =====================================================================
  //  DRAW CLASH: Einer zeichnet, alle anderen raten. Reihum zeichnet jeder.
  //  Ablauf pro Runde: Zeichner wählt eins von drei Wörtern → Zeichnen und Raten → Auflösung.
  //  Das Wort kennen nur der Zeichner und wer es schon erraten hat (einzeln vom Host zugestellt).
  //  Die Striche schickt der Zeichner laufend an den Host, der sie an alle weitergibt (Koordinaten 0–1000).
  //  (wird von build.js an der Stelle /* @include draw.js */ in game.js eingefügt)
  // =====================================================================
  const DRAWW = window.DRAWW || {};
  const DRAWCATS = Object.assign({ all: { e: '🎲' } }, Object.fromEntries(Object.entries(DRAWW).map(([k, v]) => [k, { e: v.e }])));
  const DRAW_CHOOSE_MS = 12000, DRAW_MIN = 2, DRAW_HINT_MS = 5000;
  const DRAW_COLORS = ['#111111', '#ffffff', '#e03131', '#f08c00', '#fcc419', '#2f9e44', '#1c7ed6', '#7048e8', '#e64980', '#8d5524'];
  const DRAW_SIZES = [6, 14, 30];
  const drawCatName = k => (T('drawCats') || {})[k] || k;
  const drawWord = (cat, i, li = LI()) => DRAWW[cat]?.w[i]?.[li] || '?';
  const drawForms = (cat, i) => { const w = DRAWW[cat].w[i]; return [w[0], w[1], ...(w[2] || [])].map(qnorm).filter(Boolean); };
  // Buchstaben als Striche, Leerzeichen und Bindestriche bleiben sichtbar, aufgedeckte Buchstaben stehen da
  const drawMask = (word, rev) => [...word].map((ch, i) => (/[\p{L}\p{N}]/u.test(ch) ? (rev.includes(i) ? ch : '_') : ch)).join('');

  // ---------- Host ----------
  function buildDrawRounds() {
    const on = shuffle(H.players.filter(p => p.online).map(p => p.pid));
    const rounds = [];
    for (let k = 0; k < (H.settings.drawpass || 1); k++) for (const pid of on) rounds.push({ type: 'draw', drawer: pid });
    return rounds;
  }
  function drawPickWords() {
    const cats = pickedCats(H.settings.drawcat || [], DRAWCATS), out = [], seen = new Set(out);
    for (let t = 0; out.length < 3 && t < 200; t++) {
      const cat = cats[Math.floor(Math.random() * cats.length)], i = Math.floor(Math.random() * DRAWW[cat].w.length), key = `draww-${cat}-${i}`;
      if (seen.has(key) || (H.used.has(key) && t < 150)) continue;
      seen.add(key); out.push([cat, i]);
    }
    return out;
  }
  function startDrawRound(spec) {
    // Ist der Zeichner nicht mehr da, übernimmt wer bisher am seltensten gezeichnet hat
    let drawer = findP(spec.drawer)?.online ? spec.drawer : null;
    if (!drawer) {
      const done = {}; H.order.slice(0, H.round - 1).forEach(r => { done[r.drawer] = (done[r.drawer] || 0) + 1; });
      drawer = H.players.filter(p => p.online).sort((a, b) => (done[a.pid] || 0) - (done[b.pid] || 0))[0]?.pid;
      if (!drawer) return finish();
      spec.drawer = drawer;
    }
    H.q = { type: 'draw', id: `draw-${H.gid || 0}-${H.round}`, drawer, step: 'choose', choices: drawPickWords(), cat: null, w: null,
      strokes: [], got: {}, feed: [], rev: [[], []], t0: 0, double: false };
    H.range = null; H.banned = {}; H.guesses = {}; H.reveal = null; H.phase = 'question';
    drawStep('choose', DRAW_CHOOSE_MS + INTRO_MS);
    drawSecrets();
  }
  function drawStep(step, ms) {
    clearTimeout(H.timer); clearTimeout(H.q.hintT);
    H.q.step = step; H.ttot = ms; H.deadlineAt = Date.now() + ms;
    H.timer = setTimeout(drawTimeout, ms + 300);
    if (step === 'draw') {
      H.q.t0 = Date.now();
      // Alle 5 Sekunden einen Buchstaben als Hilfe aufdecken
      const q = H.q, hint = () => {
        if (H.phase !== 'question' || H.q !== q || q.step !== 'draw') return;
        drawReveal(); publish();
        q.hintT = setTimeout(hint, DRAW_HINT_MS);
      };
      q.hintT = setTimeout(hint, DRAW_HINT_MS);
    }
    publish();
  }
  function drawReveal() {
    const q = H.q;
    [0, 1].forEach(li => {
      const word = drawWord(q.cat, q.w, li), letters = [...word].map((ch, i) => (/[\p{L}\p{N}]/u.test(ch) && !q.rev[li].includes(i) ? i : -1)).filter(i => i >= 0);
      // Ein Buchstabe bleibt immer verdeckt
      if (letters.length > 1) q.rev[li].push(letters[Math.floor(Math.random() * letters.length)]);
    });
  }
  // Wort einzeln zustellen: Zeichner (Auswahl bzw. Wort), wer es erraten hat (Wort), alle anderen nichts
  function drawSecrets(only) {
    const q = H.q;
    for (const p of H.players) {
      if (only && p.pid !== only) continue;
      const base = { t: 'drawsec', gid: H.gid || 0, r: H.round };
      if (p.pid === q.drawer) sendTo(p.pid, q.step === 'choose' ? { ...base, choices: q.choices } : { ...base, w: [q.cat, q.w] });
      else if (q.got[p.pid] && q.cat) sendTo(p.pid, { ...base, w: [q.cat, q.w] });
    }
    if (only && q.step !== 'choose') sendTo(only, { t: 'draw', k: 'all', id: q.id, strokes: q.strokes });
  }
  function drawTimeout() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'draw') return;
    if (q.step === 'choose') return drawChoose(0);
    endDrawRound();
  }
  function drawChoose(n) {
    const q = H.q, c = q.choices[n] || q.choices[0];
    if (!c) return endDrawRound();
    q.cat = c[0]; q.w = c[1];
    H.used.add(`draww-${c[0]}-${c[1]}`);
    drawStep('draw', H.settings.time * 1000);
    drawSecrets();
  }
  const drawGuessers = () => H.players.filter(p => p.online && p.pid !== H.q.drawer);
  // Nach Verbindungsabbrüchen: Zeichner weg → Runde vorbei; alle Übrigen haben es → Runde vorbei
  function drawCheck() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'draw') return;
    if (isGone(q.drawer)) return endDrawRound();
    const g = drawGuessers();
    if (q.step === 'draw' && g.length && g.every(p => q.got[p.pid])) { clearTimeout(H.timer); H.timer = setTimeout(endDrawRound, 900); }
  }
  // Punkte vom Zeichner prüfen und anhängen (auch für Bluff Clash)
  function strokeIn(strokes, d) {
    const p = Array.isArray(d.p) ? d.p.slice(0, 400).map(v => clamp(Math.round(+v) || 0, 0, 1000)) : [];
    if (!p.length || p.length % 2) return null;
    let s = strokes[strokes.length - 1];
    if (!s || s.id !== d.id) {
      if (strokes.length > 1500) return null;
      s = { id: String(d.id).slice(0, 12), c: DRAW_COLORS.includes(d.c) ? d.c : '#111111', w: DRAW_SIZES.includes(+d.w) || +d.w === 60 ? +d.w : 6, p: [] };
      strokes.push(s);
    }
    if (s.p.length > 20000) return null;
    s.p.push(...p);
    return { s, p };
  }
  function drawIn(pid, d) {
    const q = H.q;
    if (d.a === 'sync') return drawSecrets(pid);
    if (pid === q.drawer) {
      if (d.a === 'choose' && q.step === 'choose') return drawChoose(clamp(Math.floor(+d.n) || 0, 0, 2));
      if (q.step !== 'draw') return;
      if (d.a === 'pts') {
        const r = strokeIn(q.strokes, d); if (!r) return;
        const { s, p } = r;
        return drawCast({ t: 'draw', k: 'pts', id: s.id, c: s.c, w: s.w, p });
      }
      if (d.a === 'undo') { q.strokes.pop(); return drawCast({ t: 'draw', k: 'all', id: q.id, strokes: q.strokes }); }
      if (d.a === 'clear') { q.strokes = []; return drawCast({ t: 'draw', k: 'all', id: q.id, strokes: [] }); }
      return;
    }
    if (d.a !== 'guess' || q.step !== 'draw' || q.got[pid]) return;
    const txt = String(d.txt || '').replace(/\s+/g, ' ').trim().slice(0, 40);
    if (!txt || !spamGuard(spamOf(pid, 'draw'), 8, 5000, 3000).ok) return;
    const g = qnorm(txt), forms = drawForms(q.cat, q.w);
    const ok = forms.some(f => f === g || (f.length >= 5 && lev(f, g) <= 1));
    if (ok) {
      const ms = Date.now() - q.t0, total = H.settings.time * 1000, n = Object.keys(q.got).length;
      // Je schneller, desto mehr; der Erste bekommt 100 extra
      const pts = Math.round(300 + 700 * clamp(1 - ms / total, 0, 1)) + (n === 0 ? 100 : 0);
      q.got[pid] = { ms, pts, n: n + 1 };
      q.feed.push({ pid, ok: true });
      sendTo(pid, { t: 'drawsec', gid: H.gid || 0, r: H.round, w: [q.cat, q.w], ok: true });
      publish();
      return drawCheck();
    }
    // Enthält der Tipp das Wort (oder ist ein Teil davon), wäre er öffentlich ein Hinweis
    const close = forms.some(f => (f.length >= 4 && lev(f, g) <= 2) || (f.length >= 3 && g.includes(f)) || (g.length >= 3 && f.includes(g)));
    // Fast richtig: nur der Ratende erfährt es, die anderen sehen den Text nicht (sonst wäre es ein Hinweis)
    q.feed.push(close ? { pid, close: true } : { pid, txt });
    if (q.feed.length > 40) q.feed.splice(0, q.feed.length - 40);
    if (close) sendTo(pid, { t: 'drawClose' });
    publish();
  }
  // Striche an alle außer dem Zeichner; der Host zeichnet sie auch bei sich (er bekommt seine eigenen Nachrichten nicht)
  function drawCast(msg) {
    for (const [pid, c] of conns) { if (pid !== H.q.drawer) { try { if (c.open) c.send(msg); } catch { /* ignore */ } } }
    if (me.pid !== H.q.drawer) drawMsgIn(msg);
  }
  function endDrawRound() {
    clearTimeout(H.timer); clearTimeout(H.q.hintT);
    const q = H.q, before = rankOf(H.players), res = [];
    H.drawStats = H.drawStats || {};
    const st = pid => (H.drawStats[pid] = H.drawStats[pid] || { fans: 0, got: 0, fast: null });
    const got = Object.entries(q.got), guessers = H.players.filter(p => p.pid !== q.drawer && (p.online || q.got[p.pid]));
    // Zeichner: Punkte nach Anteil der Ratenden, die es geschafft haben
    const share = guessers.length ? got.length / guessers.length : 0;
    const dpts = q.cat && got.length ? Math.round(200 + 600 * share) : 0;
    for (const p of H.players) {
      if (p.pid === q.drawer) { res.push({ pid: p.pid, drawer: true, pts: dpts, n: got.length }); continue; }
      const g = q.got[p.pid];
      if (g) { res.push({ pid: p.pid, ms: g.ms, pts: g.pts, n: g.n }); continue; }
      if (p.online) res.push({ pid: p.pid, ms: null, pts: 0 });
    }
    const first = res.filter(r => !r.drawer && r.n === 1)[0]; if (first) first.crown = true;
    roundExtras(res.filter(r => !r.drawer), r => r.ms != null);
    for (const r of res) {
      const p = findP(r.pid); if (!p) continue;
      p.score += r.pts;
      if (r.crown) p.wins++;
      if (r.ms != null) { p.hits++; const s = st(r.pid); s.got++; if (s.fast == null || r.ms < s.fast) s.fast = r.ms; }
      if (r.drawer) st(r.pid).fans += r.n;
    }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid)?.score || 0; r.move = before[r.pid] - after[r.pid]; }
    const rank = r => (r.drawer ? -1 : r.ms == null ? 1e9 : r.ms);
    res.sort((a, b) => rank(a) - rank(b));
    H.reveal = { drawer: q.drawer, cat: q.cat, w: q.w, res, id: q.id };
    H.phase = 'reveal'; H.ttot = 0;
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }
  // Öffentlich ohne Wort: nur Muster (Striche) in beiden Sprachen, wer es schon hat, und der Rate-Verlauf
  // queue: wer in den nächsten Runden zeichnet (für „als Nächstes dran“)
  const drawPublic = q => ({ type: 'draw', id: q.id, drawer: q.drawer, step: q.step, got: Object.keys(q.got), feed: q.feed, queue: H.order.slice(H.round).map(r => r.drawer),
    mask: q.cat != null ? [drawMask(drawWord(q.cat, q.w, 0), q.rev[0]), drawMask(drawWord(q.cat, q.w, 1), q.rev[1])] : null });

  // ---------- Client ----------
  let drawSec = null;
  const myDraw = () => (drawSec && S && drawSec.gid === (S.gid || 0) && drawSec.r === S.round ? drawSec : null);
  const DR = { id: null, strokes: [], tool: { c: '#111111', w: 6 }, cur: null, buf: [], flushT: 0, n: 0 };
  function drawSecIn(d) {
    const was = myDraw();
    drawSec = Object.assign(was && !d.choices ? { ...was } : {}, d);
    if (d.ok) { Sound.win(); toast('🎉 ' + T('drawYouGot')); }
    if (S && S.phase === 'question' && S.q?.type === 'draw') drawRender(true);
  }
  function drawMsgIn(m) {
    if (!S || !S.q || (S.q.type !== 'draw' && S.phase !== 'reveal')) return;
    if (m.k === 'all') { DR.id = m.id; DR.strokes = (m.strokes || []).map(s => ({ ...s, p: s.p.slice() })); drawRepaint(); return; }
    if (m.k === 'pts') {
      let s = DR.strokes[DR.strokes.length - 1];
      if (!s || s.id !== m.id) { s = { id: m.id, c: m.c, w: m.w, p: [] }; DR.strokes.push(s); }
      const from = s.p.length; s.p.push(...m.p);
      drawSeg(s, Math.max(0, from - 2));
    }
  }
  function mountDraw(q, keep) {
    if (!keep) { Object.assign(G, { drawDraft: '', drawSent: 0 }); if (DR.id !== q.id) { DR.id = q.id; DR.strokes = []; } }
    app().innerHTML = `
      <section class="screen drawq">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill drawbrand">🎨 DRAW CLASH</div>
          <div class="pill drawword" id="drawWord"></div>
          ${timerHtml()}
        </div>
        <div class="drawgrid">
          <div class="drawmain">
            <div class="drawboard" id="drawBoard"><canvas id="drawCv"></canvas><div class="drawwho" id="drawWho"></div><div class="drawcover" id="drawCover"></div></div>
            <div class="drawtools" id="drawTools"></div>
          </div>
          <div class="card drawside">
            <div class="drawplayers" id="drawPlayers"></div>
            <div class="drawfeed" id="drawFeed"></div>
            <form class="qinput drawguess" id="drawForm" autocomplete="off"><input id="drawIn" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${T('drawGuessPh')}" value="${esc(G.drawDraft || '')}"><button class="btn primary" id="drawSend">${T('drawSend')}</button></form>
          </div>
        </div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>🎨</b><em>${T('drawIntro', { name: esc(pById(q.drawer)?.name || '?') })}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    DR.cur = null; DR.buf = []; clearTimeout(DR.flushT); DR.flushT = 0;   // sonst zeichnet ein nicht beendeter Strich in der nächsten Runde weiter
    G.dsig = {};
    drawBind();
    drawRender(true);
    // Striche nachladen, z. B. nach Neuverbindung oder Sprachwechsel
    if (!isHost() || me.pid === q.drawer) { if (!DR.strokes.length && q.step === 'draw') send({ t: 'guess', a: 'sync' }); }
    else if (H?.q?.strokes) { DR.strokes = H.q.strokes.map(s => ({ ...s, p: s.p.slice() })); }
    requestAnimationFrame(drawRepaint);
  }
  const isDrawer = () => S?.q?.drawer === me.pid;
  const canPaint = () => (S?.q?.type === 'bluff' ? blDrawing() : isDrawer() && S.q.step === 'draw');
  const paintRefresh = () => (S?.q?.type === 'bluff' ? bluffRender() : drawRender());
  function drawRender(force) {
    const q = S.q; if (!q || q.type !== 'draw' || !$('#drawFeed')) return;
    const sec = myDraw(), drawer = isDrawer(), got = q.got.includes(me.pid), sig = G.dsig || (G.dsig = {});
    // Wortanzeige: Zeichner und wer es hat sieht das Wort, alle anderen das Muster in ihrer Sprache
    const w = sec?.w ? drawWord(sec.w[0], sec.w[1]) : null;
    const wordHtml = q.step === 'choose' ? `✏️ ${drawer ? T('drawPick') : T('drawChoosing', { name: esc(pById(q.drawer)?.name || '?') })}`
      : w ? `<b>${esc(w)}</b>${got ? ' ✓' : ''}` : `<span class="dmask">${esc(q.mask?.[LI()] || '')}</span><small>${[...(q.mask?.[LI()] || '')].filter(c => c !== ' ').length}</small>`;
    if (force || sig.word !== wordHtml) { sig.word = wordHtml; $('#drawWord').innerHTML = wordHtml; }
    // Auswahl für den Zeichner bzw. Warte-Hinweis über der Zeichenfläche
    const coverSig = JSON.stringify([q.step, drawer, sec?.choices, window.I18N.lang]);
    if (force || sig.cover !== coverSig) {
      sig.cover = coverSig;
      const cv = $('#drawCover');
      if (q.step === 'choose') {
        cv.hidden = false;
        cv.innerHTML = drawer && sec?.choices
          ? `<div class="dpick"><b>${T('drawPickT')}</b><div class="dpicks">${sec.choices.map(([c, i], n) => `<button class="btn dchoice" data-n="${n}"><span>${DRAWW[c]?.e || ''}</span>${esc(drawWord(c, i))}</button>`).join('')}</div></div>`
          : `<div class="dpick wait"><span class="dots"><i></i><i></i><i></i></span><b>${T('drawChoosing', { name: esc(pById(q.drawer)?.name || '?') })}</b></div>`;
        $$('.dchoice').forEach(b => b.onclick = () => { $$('.dchoice').forEach(x => { x.disabled = true; }); send({ t: 'guess', a: 'choose', n: +b.dataset.n }); Sound.pop(); });
      } else { cv.hidden = true; cv.innerHTML = ''; }
    }
    // Werkzeuge nur für den Zeichner
    const toolSig = JSON.stringify([drawer, q.step, DR.tool]);
    if (force || sig.tools !== toolSig) { sig.tools = toolSig; drawToolsRender(drawer && q.step === 'draw'); }
    $('#drawBoard').classList.toggle('mine', drawer && q.step === 'draw');
    // Wer zeichnet gerade (auf der Zeichenfläche), Spielerliste mit Status und Reihenfolge
    const dp = pById(q.drawer), next = (q.queue || []).find(pid => pById(pid)?.online);
    const who = `${dp?.avatar || '🎨'} ${drawer ? T('drawYouNow') : T('drawIntro', { name: esc(dp?.name || '?') })}`;
    if (force || sig.who !== who) { sig.who = who; $('#drawWho').innerHTML = who; $('#drawWho').style.setProperty('--pc', dp?.color || '#fff'); }
    const plSig = JSON.stringify([q.drawer, q.got, next, S.players.map(p => [p.pid, p.score, p.online]), window.I18N.lang]);
    if (force || sig.pl !== plSig) {
      sig.pl = plSig;
      const order = S.players.filter(p => p.online || p.pid === q.drawer).sort((a, b) => (b.pid === q.drawer) - (a.pid === q.drawer) || b.score - a.score);
      $('#drawPlayers').innerHTML = order.map(p => {
        const isD = p.pid === q.drawer, ok = q.got.includes(p.pid), isN = p.pid === next;
        const st = isD ? `<em class="dst draw">🎨 ${T('drawNow')}</em>` : ok ? `<em class="dst ok">✓</em>` : isN ? `<em class="dst next">${T('drawNext')}</em>` : '';
        return `<div class="dpl ${isD ? 'd' : ''} ${ok ? 'ok' : ''}" style="--pc:${p.color}"><span class="dav">${p.avatar}</span><b>${esc(p.name)}${p.pid === me.pid ? ` <i>${T('you')}</i>` : ''}</b><small>${p.score}</small>${st}</div>`;
      }).join('');
    }
    // Rate-Verlauf
    const feedSig = JSON.stringify([q.feed, q.got, window.I18N.lang]);
    if (force || sig.feed !== feedSig) {
      sig.feed = feedSig;
      const box = $('#drawFeed');
      box.innerHTML = q.feed.length ? q.feed.slice(-30).map(f => {
        const p = pById(f.pid); if (!p) return '';
        return f.ok ? `<div class="dfe ok" style="--pc:${p.color}">✅ <b>${esc(p.name)}</b> ${T('drawGotIt')}</div>`
          : f.close ? `<div class="dfe close" style="--pc:${p.color}">🤏 <b>${esc(p.name)}</b> ${T('drawClose')}</div>`
          : `<div class="dfe" style="--pc:${p.color}"><b>${esc(p.name)}:</b> ${esc(f.txt)}</div>`;
      }).join('') : `<p class="dfe hint">${drawer ? T('drawFeedDrawer') : T('drawFeedEmpty')}</p>`;
      box.scrollTop = box.scrollHeight;
      if (sig.feedN != null && q.got.length > sig.feedN) Sound.pop();
      sig.feedN = q.got.length;
    }
    // Eingabe: nicht für den Zeichner und nicht für die, die es schon haben
    const can = !drawer && !got && q.step === 'draw';
    const inp = $('#drawIn'), btn = $('#drawSend');
    inp.disabled = !can; btn.disabled = !can;
    inp.placeholder = drawer ? T('drawYouDraw') : got ? T('drawYouHave') : q.step === 'choose' ? T('drawWaitWord') : T('drawGuessPh');
    if (can && force && matchMedia('(pointer: fine)').matches) setTimeout(() => { if (document.activeElement?.id !== 'chatIn') inp.focus(); }, 60);
  }
  function drawToolsRender(on) {
    const t = $('#drawTools'); if (!t) return;
    if (!on) { t.innerHTML = ''; t.hidden = true; return; }
    t.hidden = false;
    const eraser = DR.tool.c === 'eraser';
    t.innerHTML = `<div class="dcolors">${DRAW_COLORS.map(c => `<button class="dcol ${DR.tool.c === c ? 'on' : ''}" data-c="${c}" style="--c:${c}" aria-label="${c}"></button>`).join('')}</div>
      <div class="dsizes">${DRAW_SIZES.map(w => `<button class="dsz ${DR.tool.w === w && !eraser ? 'on' : ''}" data-w="${w}"><i style="--s:${Math.round(w / 2.2) + 3}px"></i></button>`).join('')}
        <button class="dsz ${eraser ? 'on' : ''}" data-er="1" title="${T('drawEraser')}">🧽</button>
        <button class="dsz" data-undo="1" title="${T('drawUndo')}">↶</button>
        <button class="dsz" data-clear="1" title="${T('drawClear')}">🗑️</button></div>`;
    $$('[data-c]', t).forEach(b => b.onclick = () => { DR.tool = { c: b.dataset.c, w: DR.tool.c === 'eraser' ? 6 : DR.tool.w }; paintRefresh(); });
    $$('[data-w]', t).forEach(b => b.onclick = () => { DR.tool = { c: DR.tool.c === 'eraser' ? '#111111' : DR.tool.c, w: +b.dataset.w }; paintRefresh(); });
    $('[data-er]', t).onclick = () => { DR.tool = { c: 'eraser', w: 60 }; paintRefresh(); };
    $('[data-undo]', t).onclick = () => { DR.strokes.pop(); drawRepaint(); send({ t: 'guess', a: 'undo' }); };
    $('[data-clear]', t).onclick = () => { if (!DR.strokes.length) return; DR.strokes = []; drawRepaint(); send({ t: 'guess', a: 'clear' }); Sound.pop(); };
  }
  // Zeichnen mit Maus, Stift oder Finger; Punkte gesammelt alle 50 ms an den Host
  function drawBind() {
    const cv = $('#drawCv'), form = $('#drawForm'), inp = $('#drawIn');
    if (form) inp.oninput = () => { G.drawDraft = inp.value; };
    if (form) form.onsubmit = e => {
      e.preventDefault();
      const txt = inp.value.trim(); if (!txt || inp.disabled) return;
      send({ t: 'guess', a: 'guess', txt }); inp.value = ''; G.drawDraft = '';
    };
    const pt = e => { const r = cv.getBoundingClientRect(); return [clamp(Math.round((e.clientX - r.left) / r.width * 1000), 0, 1000), clamp(Math.round((e.clientY - r.top) / r.height * 1000), 0, 1000)]; };
    cv.addEventListener('pointerdown', e => {
      if (!canPaint()) return;
      e.preventDefault(); cv.setPointerCapture?.(e.pointerId);
      const c = DR.tool.c === 'eraser' ? '#ffffff' : DR.tool.c, w = DR.tool.c === 'eraser' ? 60 : DR.tool.w;
      DR.cur = { id: Date.now().toString(36).slice(-5) + (++DR.n), c, w, p: [] };
      DR.strokes.push(DR.cur);
      drawAdd(pt(e));
    });
    cv.addEventListener('pointermove', e => {
      if (!DR.cur || !canPaint()) return;
      e.preventDefault();
      const [x, y] = pt(e), p = DR.cur.p;
      if (Math.abs(p[p.length - 2] - x) + Math.abs(p[p.length - 1] - y) < 3) return;
      drawAdd([x, y]);
    });
    const end = () => { if (!DR.cur) return; drawFlush(); DR.cur = null; };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('pointerleave', end);
  }
  function drawAdd(xy) {
    const s = DR.cur, from = s.p.length;
    s.p.push(...xy); DR.buf.push(...xy);
    drawSeg(s, Math.max(0, from - 2));
    if (!DR.flushT) DR.flushT = setTimeout(drawFlush, 50);
  }
  function drawFlush() {
    clearTimeout(DR.flushT); DR.flushT = 0;
    if (!DR.buf.length || !DR.cur) { DR.buf = []; return; }
    send({ t: 'guess', a: 'pts', id: DR.cur.id, c: DR.cur.c, w: DR.cur.w, p: DR.buf });
    DR.buf = [];
  }
  // Zeichenfläche: weiß, Seitenverhältnis 4:3, Linienbreite relativ zur Breite
  function drawCtx(cv = $('#drawCv')) {
    if (!cv) return null;
    const dpr = devicePixelRatio || 1, w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; cv._fresh = true; }
    const ctx = cv.getContext('2d'); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return ctx;
  }
  function drawSeg(s, from, cv) {
    const ctx = drawCtx(cv); if (!ctx) return;
    if (ctx.canvas._fresh) return drawRepaint(cv);
    const W = ctx.canvas.width, Hh = ctx.canvas.height, p = s.p;
    ctx.strokeStyle = s.c; ctx.fillStyle = s.c; ctx.lineWidth = s.w / 1000 * W;
    if (p.length === 2 || from === 0 && p.length <= 2) { ctx.beginPath(); ctx.arc(p[0] / 1000 * W, p[1] / 1000 * Hh, ctx.lineWidth / 2, 0, 6.29); ctx.fill(); return; }
    ctx.beginPath(); ctx.moveTo(p[from] / 1000 * W, p[from + 1] / 1000 * Hh);
    for (let i = from + 2; i < p.length; i += 2) ctx.lineTo(p[i] / 1000 * W, p[i + 1] / 1000 * Hh);
    ctx.stroke();
  }
  function drawRepaint(cv) {
    cv = cv instanceof HTMLCanvasElement ? cv : $('#drawCv');
    const ctx = drawCtx(cv); if (!ctx) return;
    ctx.canvas._fresh = false;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    for (const s of cv._strokes || DR.strokes) { if (s.p.length) drawSeg(s, 0, cv); }
  }
  addEventListener('resize', () => { if ($('#drawCv')) drawRepaint(); if ($('#drawRevCv')) drawRepaint($('#drawRevCv')); bluffPaint(); });

  function renderDrawReveal() {
    const R = S.reveal, dp = pById(R.drawer), name = pid => esc(pById(pid)?.name || '?');
    const wLocal = R.cat ? drawWord(R.cat, R.w) : '–', wOther = R.cat ? drawWord(R.cat, R.w, 1 - LI()) : '';
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      const res = r.drawer ? `🎨 ${T('drawFans', { n: r.n })}` : r.ms == null ? T('noAnswer') : `⏱️ ${num(r.ms / 1000, 1)} s`;
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.5 + i * 0.08}s">
        <div class="rk">${r.drawer ? '🎨' : r.ms != null ? r.n : '–'}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.drawer ? `<span class="tag hit">${T('drawDrawer')}</span>` : ''}${r.crown ? `<span class="tag crown">⚡ ${T('drawFirst')}</span>` : ''}</div></div>
        <div class="rg ${r.drawer || r.ms != null ? 'ok' : 'no'}">${res}</div>
        <div class="rp">+${r.pts}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal drawrev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="pill drawbrand">🎨 DRAW CLASH</div>${timerHtml()}</div>
        <div class="drawrevgrid">
          <div class="card drawsol">
            <small>${T('drawWordWas')}</small>
            <b class="dsolw">${esc(wLocal)}</b>
            ${wOther && qnorm(wOther) !== qnorm(wLocal) ? `<span class="dsolo">${esc(wOther)}</span>` : ''}
            <span class="dsolby" style="--pc:${dp?.color || '#fff'}">${T('drawBy', { name: name(R.drawer) })} ${dp?.avatar || ''}</span>
          </div>
          <div class="drawboard rev"><canvas id="drawRevCv"></canvas></div>
        </div>
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('drawTime')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows}
        </div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    requestAnimationFrame(() => drawRepaint($('#drawRevCv')));
    if (R.res.some(r => !r.drawer && r.ms != null)) Sound.win();
    renderRevealFooter();
  }
  function drawAwards(F, award, mostWins) {
    const st = Object.entries(F.draw || {});
    const top = f => { const e = st.filter(([, s]) => f(s) > 0).sort((a, b) => f(b[1]) - f(a[1]))[0]; return e ? { pid: e[0], n: f(e[1]) } : null; };
    const art = top(s => s.fans), fox = top(s => s.got);
    const fast = st.filter(([, s]) => s.fast != null).sort((a, b) => a[1].fast - b[1].fast)[0];
    return [
      art ? award('🎨', T('drawArtA'), art, T('drawArtX', { n: art.n })) : '',
      fast ? award('⚡', T('drawFastA'), { pid: fast[0] }, T('drawFastX', { s: num(fast[1].fast / 1000, 1) })) : '',
      fox ? award('🔎', T('drawFoxA'), fox, T('drawFoxX', { n: fox.n })) : '',
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('kingText', { n: mostWins.wins })) : '',
    ].join('');
  }
