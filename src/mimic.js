  // =====================================================================
  //  MIMIC CLASH (Sing-Spiel): Reihum singt einer den Refrain eines Songs, die anderen BEWERTEN mit 1 bis 5 Sternen.
  //  Der Sänger kann den Ausschnitt (Refrain-Stelle aus iTunes/Deezer, wie bei Hit Clash) vorher anhören (Start/Stopp),
  //  beim Aufnehmen stoppt die Musik. Bei den Zuhörern läuft die Melodie im Hintergrund ohne Gesang
  //  (Karaoke-Filter: Mitte = Gesang wird herausgerechnet, Bass bleibt).
  //  Modus „Memes & Szenen“ (Einstellung mimicmode, Standard ist nur Musik): statt eines Songs eine bekannte Szene aus meme.js.
  //  Jeder startet das Video selbst: im offiziellen YouTube-Player (lädt erst beim Antippen) oder über den Link.
  //  Punkte: Durchschnitt × 200 (5 Sterne = 1000) für den Sänger.
  //  (wird von build.js an der Stelle /* @include mimic.js */ in game.js eingefügt)
  // =====================================================================
  const MIMIC_MIN = 2, MIMIC_CLIP_S = 30, MIMIC_CHUNK = 12000, MIMIC_RATE_MS = 20000, MIMIC_BG_VOL = 0.45;
  const mimicPool = cats => QUIZ.filter(x => x.kind === 'music' && cats.includes(x.cat));
  const MEMES = window.MEMES || [], MEMEBYID = Object.fromEntries(MEMES.map(m => [m.id, m]));
  const MEMECATS = { all: { e: '🎲' }, de: { e: '🇩🇪' }, tr: { e: '🇹🇷' }, int: { e: '🎬' } }, MEME_EXTRA_MS = 30000;   // Memes: 30 s mehr, das Video will erst angesehen werden
  const memePool = cats => MEMES.filter(m => cats.includes(m.c));
  const memeOf = q => MEMEBYID[q?.song] || null;
  const memeLine = m => (typeof m.l === 'string' ? m.l : m.l[window.I18N.lang] || m.l.de);
  // Texte: für Memes gibt es eigene Fassungen mit angehängtem M (z. B. mimicActorM)
  const mt = (q, k, v) => T(memeOf(q) ? k + 'M' : k, v);
  const mimicTitle = q => { const m = memeOf(q); if (m) return m.t; const it = QZBYID[q.song]; return it ? `${it.artist} – ${it.title}` : '?'; };
  const stars = n => '★'.repeat(Math.round(n)) + '☆'.repeat(Math.max(0, 5 - Math.round(n)));

  // ---------- Host ----------
  // Jede Runde ein Song; prepareMusic() sucht danach die Ausschnitte (audio) und ersetzt Songs ohne Ausschnitt
  function buildMimicRounds() {
    const on = shuffle(H.players.filter(p => p.online).map(p => p.pid)), rounds = [];
    const cats = pickedCats(H.settings.mimiccat || [], HITCATS), next = catBag(cats), taken = new Set(), recent = [];
    const mode = +H.settings.mimicmode || 0, nextM = catBag(pickedCats(H.settings.memecat || [], MEMECATS));
    let meme = mode === 1 || (mode === 2 && Math.random() < .5);
    for (let k = 0; k < (H.settings.mimicpass || 1); k++) for (const pid of on) {
      if (meme) {
        const list = shuffle(memePool([nextM()]).filter(m => !taken.has(m.id))), m = list.find(x => !H.used.has('mimic-' + x.id)) || list[0];
        if (m) { taken.add(m.id); rounds.push({ type: 'mimic', actor: pid, id: m.id }); }
        if (mode === 2) meme = false;
        continue;
      }
      if (mode === 2) meme = true;
      const pool = shuffle(mimicPool([next()]).filter(x => !taken.has(x.id)));
      const it = pool.find(x => !H.used.has('mimic-' + x.id) && !recent.includes(x.artist)) || pool.find(x => !recent.includes(x.artist)) || pool[0];
      if (!it) continue;
      taken.add(it.id); recent.push(it.artist); if (recent.length > 3) recent.shift();
      rounds.push({ type: 'mimic', actor: pid, id: it.id });
    }
    return rounds;
  }
  function startMimicRound(spec) {
    let actor = findP(spec.actor)?.online ? spec.actor : null;
    if (!actor) {
      const done = {}; H.order.slice(0, H.round - 1).forEach(r => { done[r.actor] = (done[r.actor] || 0) + 1; });
      actor = H.players.filter(p => p.online).sort((a, b) => (done[a.pid] || 0) - (done[b.pid] || 0))[0]?.pid;
      if (!actor) return finish();
      spec.actor = actor;
    }
    H.used.add('mimic-' + spec.id);
    H.q = { type: 'mimic', id: `mimic-${H.gid || 0}-${H.round}`, song: spec.id, actor, audio: spec.audio || '', art: spec.art || '', step: 'act', skips: 0, rates: {}, rateAt: {}, clip: 0 };
    H.range = null; H.banned = {}; H.guesses = {}; H.reveal = null; H.phase = 'question';
    const act = H.settings.time * 1000 + (MEMEBYID[spec.id] ? MEME_EXTRA_MS : 0), ms = act + INTRO_MS;
    H.ttot = act; H.deadlineAt = Date.now() + ms; H.qStart = Date.now() + INTRO_MS;
    clearTimeout(H.timer); H.timer = setTimeout(mimicToRate, ms + 300);
    publish();
  }
  // Anderer Song (einmal pro Runde): nur einer, für den es einen Ausschnitt gibt
  async function mimicSkip() {
    const q = H.q; if (q.skips >= 1 || q.busy) return;
    const was = MEMEBYID[q.song];
    if (was) {
      const m = shuffle(memePool([was.c]).filter(x => x.id !== was.id && !H.used.has('mimic-' + x.id)))[0] || shuffle(memePool([was.c]).filter(x => x.id !== was.id))[0];
      if (m) { H.used.add('mimic-' + m.id); Object.assign(q, { song: m.id, skips: q.skips + 1 }); publish(); }
      return;
    }
    q.busy = true;
    const cat = QZBYID[q.song]?.cat, pool = shuffle(mimicPool([cat]).filter(x => !H.used.has('mimic-' + x.id)));
    for (const it of pool.slice(0, 4)) {
      const hit = await findPreview(it).catch(() => null);
      if (H.q !== q || q.step !== 'act') return;
      if (hit) { H.used.add('mimic-' + it.id); Object.assign(q, { song: it.id, audio: hit.audio, art: hit.art || '', skips: q.skips + 1 }); break; }
    }
    q.busy = false; publish();
  }
  const mimicRaters = () => H.players.filter(p => p.online && p.pid !== H.q.actor);
  // Auftritt vorbei: Bewertungsphase
  function mimicToRate() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'mimic' || q.step !== 'act') return;
    clearTimeout(H.timer);
    if (!mimicRaters().length) return endMimicRound();
    q.step = 'rate'; mimicRateTimer();
    publish();
    mimicCheck();
  }
  // Mit Aufnahme mehr Zeit: sie muss einmal ganz durchlaufen können
  function mimicRateTimer() {
    const ms = MIMIC_RATE_MS + (H.q.clip ? H.q.clipMs || 0 : 0);
    clearTimeout(H.timer); H.ttot = ms; H.deadlineAt = Date.now() + ms;
    H.timer = setTimeout(endMimicRound, ms + 300);
  }
  // Nach Neuverbindung: eigene Bewertung und letzte Aufnahme erneut schicken
  function mimicSecrets(pid) {
    const q = H.q; if (pid === q.actor) return;
    if (q.rates[pid]) sendTo(pid, { t: 'mimicMine', id: q.id, v: q.rates[pid] });
    if (q.clip) (q.clipMsgs || []).forEach(m => sendTo(pid, m));
  }
  const mimicAdvance = () => (H.q?.step === 'act' ? mimicToRate() : endMimicRound());
  function mimicCheck() {
    const q = H.q; if (H.phase !== 'question' || q?.type !== 'mimic') return;
    if (q.step === 'act' && isGone(q.actor)) return mimicToRate();
    if (q.step !== 'rate') return;
    const r = mimicRaters();
    if (r.length && !r.every(p => q.rates[p.pid])) return;
    // Wer schon vor der Aufnahme bewertet hat, soll sie erst hören und die Sterne noch ändern können
    const wait = q.clip && r.some(p => q.rateAt[p.pid] < q.clipAt) ? Math.max(0, q.clipAt + q.clipMs + 3000 - Date.now()) : 0;
    clearTimeout(H.timer); H.timer = setTimeout(endMimicRound, Math.max(1500, wait));
  }
  function mimicIn(pid, d) {
    const q = H.q;
    if (pid === q.actor) {
      if (q.step === 'act' && d.a === 'skip') return void mimicSkip();
      if (q.step === 'act' && d.a === 'done') return mimicToRate();
      // Sprachaufnahme in Stücken weiterreichen (JSON-Kanal verträgt keine großen Nachrichten)
      if (d.a === 'clip' && typeof d.data === 'string' && d.data.length <= MIMIC_CHUNK && +d.n <= 120) {
        const msg = { t: 'mimicClip', gid: H.gid || 0, r: H.round, id: String(d.id).slice(0, 16), i: +d.i, n: +d.n, mime: String(d.mime || '').slice(0, 40), data: d.data };
        for (const [p, c] of conns) { if (p !== q.actor) { try { if (c.open) c.send(msg); } catch { /* ignore */ } } }
        if (me.pid !== q.actor) mimicClipIn(msg);
        if (!msg.i) q.clipMsgs = [];
        (q.clipMsgs = q.clipMsgs || []).push(msg);   // für alle, die später oder nach einem Neuladen dazukommen
        if (+d.i === +d.n - 1) {
          q.clip++; q.clipAt = Date.now(); q.clipMs = clamp(+d.ms || 0, 0, MIMIC_CLIP_S * 1000);
          if (q.step === 'rate') mimicRateTimer();
          publish(); mimicCheck();
        }
      }
      return;
    }
    // Bewerten: schon während des Auftritts möglich, bis zum Ende änderbar
    if (d.a === 'rate') {
      const v = Math.round(+d.v); if (!(v >= 1 && v <= 5)) return;
      q.rates[pid] = v; q.rateAt[pid] = Date.now(); H.guesses[pid] = { locked: true };
      publish(); return mimicCheck();
    }
  }
  function endMimicRound() {
    clearTimeout(H.timer);
    const q = H.q, before = rankOf(H.players), res = [];
    H.mimicStats = H.mimicStats || {};
    const st = pid => (H.mimicStats[pid] = H.mimicStats[pid] || { sum: 0, n: 0, best: 0, gSum: 0, gN: 0 });
    const vals = Object.entries(q.rates).filter(([pid]) => findP(pid) && pid !== q.actor), n = vals.length;
    const avg = n ? vals.reduce((s, [, v]) => s + v, 0) / n : 0, pts = Math.round(avg * 200);
    res.push({ pid: q.actor, actor: true, pts });
    if (n) { const s = st(q.actor); s.sum += avg; s.n++; s.best = Math.max(s.best, avg); }
    for (const p of H.players) {
      if (p.pid === q.actor) continue;
      const v = q.rates[p.pid];
      if (v) { const s = st(p.pid); s.gSum += v; s.gN++; }
      if (v || p.online) res.push({ pid: p.pid, v: v || null, pts: 0 });
    }
    const a = findP(q.actor);
    if (a) { a.score += pts; if (avg >= 4.5) a.wins++; }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid)?.score || 0; r.move = before[r.pid] - after[r.pid]; }
    res.sort((x, y) => (x.actor ? -1 : y.actor ? 1 : (y.v || 0) - (x.v || 0)));
    H.reveal = { actor: q.actor, song: q.song, art: q.art, avg, n, pts, res };
    H.phase = 'reveal'; H.ttot = 0;
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }
  const mimicPublic = q => ({ type: 'mimic', id: q.id, song: q.song, actor: q.actor, audio: q.audio, art: q.art, step: q.step, rated: Object.keys(q.rates), clip: q.clip, skips: q.skips, busy: !!q.busy });

  // ---------- Client: Audio ----------
  // Sänger: Original-Ausschnitt mit Gesang (Start/Stopp). Zuhörer: Melodie ohne Gesang im Hintergrund.
  const MA = { song: null, bg: null, bgSrc: '', bgOk: null, ctx: null, clip: null };
  function mimicStopAll() {
    for (const k of ['song', 'bg']) { try { MA[k]?.pause(); } catch { /* ignore */ } }
    try { MA.clip?.pause(); } catch { /* ignore */ }
  }
  function mimicSong(url) {
    if (!url) return null;
    if (!MA.song || MA.song.dataset.src !== url) { try { MA.song?.pause(); } catch { /* ignore */ } MA.song = new Audio(url); MA.song.dataset.src = url; MA.song.onended = () => mimicRender(true); }
    MA.song.volume = Sound.vol; MA.song.muted = Sound.muted;
    return MA.song;
  }
  // Video zur Szene. Eigener Kasten außerhalb von #mimicStage, damit es beim Neuzeichnen nicht von vorn anfängt.
  // Startsekunde: selbst gemerkte Stelle (📍, bleibt auf diesem Gerät) vor der mitgelieferten (b)
  const vidStart = m => { const v = store.get('vstart', {})[m.id]; return Number.isFinite(v) ? v : m.b || 0; };
  const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const ytLink = m => `https://www.youtube.com/watch?v=${m.v}${vidStart(m) ? `&t=${vidStart(m)}s` : ''}`;
  // Der YouTube-Player meldet seine aktuelle Sekunde per postMessage, sobald man sich als Zuhörer anmeldet
  const VT = { t: null, timer: 0 };
  addEventListener('message', e => {
    const f = document.querySelector('.mvid iframe');
    if (!f || e.source !== f.contentWindow || e.origin !== 'https://www.youtube-nocookie.com') return;
    let d; try { d = JSON.parse(e.data); } catch { return; }
    const t = d?.info?.currentTime;
    if (Number.isFinite(t)) { VT.t = t; const b = $('#mvidMark'); if (b) b.disabled = false; }
  });
  function vidListen() {
    clearInterval(VT.timer); VT.t = null;
    if (!$('.mvid iframe')) return;
    VT.timer = setInterval(() => {
      const f = document.querySelector('.mvid iframe');
      if (!f || VT.t != null) return clearInterval(VT.timer);
      f.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), 'https://www.youtube-nocookie.com');
    }, 500);
  }
  const ytSearch = m => `https://www.youtube.com/results?search_query=${encodeURIComponent(m.s)}`;
  function mimicVidClose() { if (G.vidOpen) { G.vidOpen = null; mimicVid(); } }
  function mimicVid() {
    const box = $('#mimicVid'); if (!box) return;
    const m = memeOf(S?.q), sig = m ? [m.id, G.vidOpen === m.id, !!G.rec, window.I18N.lang].join() : '';
    if (box.dataset.sig === sig) return;
    box.dataset.sig = sig; box.hidden = !m;
    if (!m) { box.innerHTML = ''; return; }
    const open = G.vidOpen === m.id && !G.rec;
    box.innerHTML = `
      ${open ? `<div class="mvid"><iframe src="https://www.youtube-nocookie.com/embed/${m.v}?autoplay=1&playsinline=1&rel=0&enablejsapi=1${/^http/.test(location.origin) ? `&origin=${encodeURIComponent(location.origin)}` : ''}${vidStart(m) ? `&start=${vidStart(m)}` : ''}" title="${esc(m.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : ''}
      <button class="btn ${open ? '' : 'primary'}" id="mvidBtn" ${G.rec ? 'disabled' : ''}>${open ? `✕ ${T('memeClose')}` : `🎬 ${T('memeWatch')}`}</button>
      ${open ? `<button class="btn" id="mvidMark" disabled title="${T('memeMarkTip')}">📍 ${T('memeMark')}</button>` : ''}
      <small class="mhint">${T('memeFail')} <a href="${ytLink(m)}" target="_blank" rel="noopener">${T('memeOpenYt')} ↗</a> · <a href="${ytSearch(m)}" target="_blank" rel="noopener">${T('memeSearch')} ↗</a></small>`;
    $('#mvidBtn').onclick = () => {
      if (G.vidOpen === m.id) G.vidOpen = null;
      else { mimicStopAll(); G.vidOpen = m.id; }   // nie Aufnahme und Video gleichzeitig
      mimicVid();
    };
    vidListen();
    if (open) $('#mvidMark').onclick = () => {
      const s = Math.max(0, Math.floor(VT.t || 0)), all = store.get('vstart', {});
      all[m.id] = s; store.set('vstart', all);   // 0 = wieder von vorn
      const a = box.querySelector('a'); if (a) a.href = ytLink(m);
      Sound.pop(); toast('📍 ' + T('memeMarked', { t: mmss(s) }));
    };
    box.querySelectorAll('a').forEach(a => { a.onclick = () => { mimicStopAll(); mimicVidClose(); }; });
  }
  // Karaoke-Filter: Gesang liegt meist in der Mitte (links = rechts). L − R löscht die Mitte, ein Tiefpass behält Bass und Schlagzeug-Fundament.
  function mimicBg(url) {
    if (!url) return null;
    if (MA.bg && MA.bgSrc === url) return MA.bg;
    try { MA.bg?.pause(); } catch { /* ignore */ }
    MA.bgSrc = url; MA.bgOk = null;
    const au = new Audio(); au.crossOrigin = 'anonymous'; au.loop = true; au.preload = 'auto';
    au.onerror = () => { if (MA.bg === au) { MA.bgOk = false; mimicRender(true); } }; // ohne CORS kein Filter möglich: dann lieber gar nichts als mit Gesang
    au.oncanplay = () => { if (MA.bg === au && MA.bgOk == null) { MA.bgOk = true; mimicRender(true); } };
    au.src = url; MA.bg = au;
    try {
      const ctx = MA.ctx = Sound.ctx = Sound.ctx || new (window.AudioContext || window.webkitAudioContext)(); // gemeinsamer Kontext: ist nach dem ersten Klick schon freigeschaltet
      const src = ctx.createMediaElementSource(au), split = ctx.createChannelSplitter(2);
      const gL = ctx.createGain(), gR = ctx.createGain(), side = ctx.createGain(), lp = ctx.createBiquadFilter(), bass = ctx.createGain(), out = ctx.createGain();
      gR.gain.value = -1; lp.type = 'lowpass'; lp.frequency.value = 160; bass.gain.value = 0.7;
      src.connect(split); split.connect(gL, 0); split.connect(gR, 1); gL.connect(side); gR.connect(side);
      src.connect(lp); lp.connect(bass);
      side.connect(out); bass.connect(out); out.connect(ctx.destination);
      au._out = out;
    } catch { MA.bgOk = false; }
    return au;
  }
  function mimicBgVol() { if (MA.bg?._out) MA.bg._out.gain.value = Sound.muted ? 0 : Sound.vol * MIMIC_BG_VOL; }
  async function mimicBgPlay(fromStart) {
    const q = S?.q; const au = mimicBg(q?.audio); if (!au || MA.bgOk === false) return;
    try { await MA.ctx?.resume(); } catch { /* ignore */ }
    mimicBgVol(); if (fromStart) au.currentTime = 0;
    await au.play().catch(() => {});
    // Ohne Klick erlaubt der Browser oft keinen Ton: dann Knopf „Melodie abspielen“ zeigen
    if (MA.ctx && MA.ctx.state !== 'running') au.pause();
    mimicRender(true);
  }

  // ---------- Client ----------
  // Aufnahmen der laufenden Partie zum Herunterladen: nur im Speicher dieses Geräts, weg beim Neuladen oder mit der nächsten Partie
  let mimicRecs = [], mimicRecsFor = '';
  const recMime = t => (/^audio\/(mp4|webm|ogg)\b/i.test(t || '') ? t : 'audio/webm');
  function mimicRecsNew() {
    const k = `${S.code}|${S.gid || 0}`; if (k === mimicRecsFor) return;
    mimicRecsFor = k; mimicRecs.forEach(r => URL.revokeObjectURL(r.url)); mimicRecs = [];
  }
  function mimicRecAdd(id, blob) {
    mimicRecsNew();
    const q = S.q || S.reveal, p = pById(q?.actor), had = mimicRecs.find(r => r.id === id); if (had) return had.url;   // nach Neuverbindung kommt dieselbe noch einmal
    const title = q ? mimicTitle(q) : '', ext = /mp4/i.test(blob.type) ? 'm4a' : /ogg/i.test(blob.type) ? 'ogg' : 'webm';
    const file = `Mimic ${mimicRecs.length + 1} ${p?.name || ''} ${title}`.replace(/ı/g, 'i').replace(/ß/g, 'ss').normalize('NFD').replace(/\p{M}/gu, '')   // Umlaute und türkische Zeichen vertragen nicht alle Geräte im Dateinamen
      .replace(/[^\p{L}\p{N} _-]+/gu, '').replace(/\s+/g, ' ').trim().slice(0, 80) + '.' + ext;
    const r = { id, round: S.round, name: p?.name || '?', avatar: p?.avatar || '🎤', color: p?.color || '#fff', title, file, url: URL.createObjectURL(blob) };
    mimicRecs.push(r); return r.url;
  }
  const mimicSaveBtn = r => `<a class="btn msave" href="${r.url}" download="${esc(r.file)}">⬇️ ${T('mimicSave')}</a>`;
  // Liste: eine Runde (Auflösung) oder die ganze Partie (Ende und Lobby danach)
  function mimicRecList(round) {
    const l = mimicRecs.filter(r => (round ? r.round === round : true)); if (!l.length || !mimicRecsFor.startsWith(S.code + '|')) return '';
    return `<div class="card mrecs"><h3>🎙️ ${T('mimicRecs')}</h3><div class="mrecl">${l.map(r => `<div class="mrec" style="--pc:${r.color}"><span>${r.avatar}</span><div><b>${esc(r.name)}</b><small>${esc(r.title)}</small></div>${mimicSaveBtn(r)}</div>`).join('')}</div>${round ? '' : `<small class="mhint">${T('mimicRecsHint')}</small>`}</div>`;
  }
  const clips = {};
  function mimicClipIn(m) {
    if (!S || `${m.gid}|${m.r}` !== `${S.gid || 0}|${S.round}`) return;
    const c = clips[m.id] = clips[m.id] || { parts: [], n: m.n, mime: m.mime };
    c.parts[m.i] = m.data;
    if (c.parts.filter(Boolean).length === c.n) {
      const bin = atob(c.parts.join('')), buf = new Uint8Array(bin.length);
      for (let k = 0; k < bin.length; k++) buf[k] = bin.charCodeAt(k);
      G.mimicClip = mimicRecAdd(m.id, new Blob([buf], { type: recMime(c.mime) }));
      mimicClipAudio(G.mimicClip);
      delete clips[m.id];
      Sound.pop(); toast('🎙️ ' + T('mimicClipNew'));
      mimicRender(true);
    }
  }
  // Eine einzige Wiedergabe für die Aufnahme (nicht im neu gezeichneten HTML, sonst laufen zwei Kopien gleichzeitig).
  // Läuft die Aufnahme, stoppt der Original-Refrain und die Melodie ohne Gesang startet synchron von vorn.
  function mimicClipAudio(url) {
    try { MA.clip?.pause(); } catch { /* ignore */ }
    const au = MA.clip = new Audio(url); au.preload = 'auto';
    const bar = () => { const b = $('#mclipBar'); if (b && au.duration > 0 && isFinite(au.duration)) b.style.width = `${Math.min(100, au.currentTime / au.duration * 100)}%`; };
    au.onplay = () => {
      try { MA.song?.pause(); } catch { /* ignore */ }
      mimicVidClose();
      const q = S?.q;
      if (q?.audio && MA.bgOk !== false) { const bg = mimicBg(q.audio); if (bg) { try { bg.currentTime = au.currentTime || 0; } catch { /* ignore */ } } mimicBgPlay(false); }
      mimicRender(true);
    };
    au.onpause = () => { try { MA.bg?.pause(); } catch { /* ignore */ } mimicRender(true); };
    au.onended = au.onpause;
    au.ontimeupdate = bar;
    return au;
  }
  function mimicClipToggle(fromStart) {
    const au = MA.clip; if (!au) return;
    if (!au.paused && !fromStart) { au.pause(); return; }
    au.volume = Sound.vol; au.muted = Sound.muted; au.currentTime = 0;
    au.play().catch(() => {});
  }
  // Rundenende, Lobby oder Raum verlassen: Mikrofon aus, Aufnahme verwerfen. Nur Auftritt vorbei: Aufnahme noch abschicken
  let mimicMic = null;
  function mimicMicCheck() {
    if (!mimicMic) return;
    if (S?.phase === 'question' && S.q?.type === 'mimic' && S.q.id === mimicMic._q) { if (S.q.step === 'act') return; } else mimicMic._drop = true;
    try { mimicMic.stop(); } catch { /* schon gestoppt */ }
  }
  const isActor = () => S?.q?.actor === me.pid;
  function mountMimic(q, keep) {
    mimicRecsNew();
    if (!keep) { G.mimicClip = null; G.mimicRate = null; G.vidOpen = null; mimicStopAll(); }
    const actor = pById(q.actor);
    app().innerHTML = `
      <section class="screen mimicq">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill mimicbrand">🎤 MIMIC CLASH</div>
          ${timerHtml()}
        </div>
        <div class="card mimicstage" id="mimicStage"></div>
        <div class="card mimicvid" id="mimicVid" hidden></div>
        <div class="lockstrip" id="lockstrip"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>${memeOf(q)?.e || '🎤'}</b><em>${T('mimicIntro', { name: esc(actor?.name || '?') })}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    G.msig = '';
    mimicRender(true);
    // Zuhörer: Melodie ohne Gesang gleich starten (klappt, wenn der Browser es erlaubt; sonst per Knopf)
    if (q.actor !== me.pid && q.step === 'act') setTimeout(() => { if (S?.q?.id === q.id && S.q.step === 'act') mimicBgPlay(true); }, keep ? 0 : INTRO_MS);
  }
  function mimicRender(force) {
    const q = S?.q; if (!q || q.type !== 'mimic' || !$('#mimicStage')) return;
    mimicVid();
    const actor = pById(q.actor), mine = isActor(), meme = memeOf(q);
    const songOn = !!MA.song && !MA.song.paused, bgOn = !!MA.bg && !MA.bg.paused, clipOn = !!MA.clip && !MA.clip.paused;
    const sig = JSON.stringify([q.song, q.audio, q.step, q.rated, q.clip, q.skips, q.busy, G.mimicRate, !!G.mimicClip, !!G.rec, songOn, bgOn, clipOn, MA.bgOk, window.I18N.lang]);
    if (!force && sig === G.msig) return;
    G.msig = sig;
    const nRaters = S.players.filter(p => p.online && p.pid !== q.actor).length;
    let html = `<div class="mcard"><small>${mine ? mt(q, 'mimicYouAct') : mt(q, 'mimicActing', { name: esc(actor?.name || '?') })}</small>
      ${q.art ? `<img class="mart" src="${esc(q.art)}" alt="">` : `<div class="mc-e">${meme?.e || '🎤'}</div>`}
      <b class="mc-title">${esc(mimicTitle(q))}</b>${meme ? `<b class="mc-line">${esc(memeLine(meme))}</b>` : ''}<span class="mc-task">${T(meme && !meme.song ? 'mimicSingTaskM' : meme ? 'mimicSingTaskMS' : 'mimicSingTask')}</span></div>`;
    const myRec = mimicRecs.filter(r => r.round === S.round).pop();
    if (mine) {
      html += q.step === 'act' ? `
        <div class="mbtns2">
          ${q.audio ? `<button class="btn ${songOn ? '' : 'primary'}" id="mimicHear">${songOn ? `⏸️ ${T('mimicHearStop')}` : `🎧 ${T('mimicHear')}`}</button>` : ''}
          <button class="btn" id="mimicRec">${G.rec ? `⏹️ ${T('mimicStop')}` : `🎙️ ${T('mimicRec', { s: MIMIC_CLIP_S })}`}</button>
          <button class="btn primary" id="mimicDone">✅ ${T('mimicDone')}</button>
          ${q.skips < 1 ? `<button class="btn" id="mimicSkip" ${q.busy || G.rec ? 'disabled' : ''}>🔄 ${mt(q, 'mimicSkip')}</button>` : ''}
        </div>
        <small class="mhint">${G.rec ? mt(q, 'mimicRecOn') : q.clip ? T('mimicClipSent', { n: q.clip }) : mt(q, 'mimicActHint')}</small>
        ${myRec ? mimicSaveBtn(myRec) : ''}<small class="mhint">ℹ️ ${T('mimicSaveNote')}</small>`
        : `<p class="mhint"><span class="dots"><i></i><i></i><i></i></span> ${T('mimicBeingRated', { n: q.rated.length, m: nRaters })}</p>${myRec ? mimicSaveBtn(myRec) : ''}`;
    } else {
      if (G.mimicClip) html += `<div class="mclip"><button class="btn ${clipOn ? '' : 'primary'}" id="mimicPlay">${clipOn ? `⏹️ ${T('mimicClipStop')}` : `▶️ ${T('mimicPlay')}`}</button><div class="mclipbar"><i id="mclipBar"></i></div>${myRec ? mimicSaveBtn(myRec) : ''}</div>`;
      else if (q.step === 'act') html += `<p class="mhint">${mt(q, 'mimicLiveHint')}</p>`;
      if (q.audio && q.step === 'act' && !clipOn) html += MA.bgOk === false ? `<small class="mhint">${T('mimicBgNo')}</small>`
        : `<button class="btn mbg" id="mimicBg">${bgOn ? `🔇 ${T('mimicBgOff')}` : `🎵 ${T('mimicBgOn')}`}</button>`;
      html += `
        <div class="mrate ${q.step === 'rate' ? 'now' : ''}">
          <b>${q.step === 'rate' ? T('mimicRateNow') : T('mimicRateEarly')}</b>
          <div class="mstars" id="mimicStars">${[1, 2, 3, 4, 5].map(v => `<button class="mstar ${G.mimicRate >= v ? 'on' : ''}" data-v="${v}" aria-label="${v}">★</button>`).join('')}</div>
          <small class="mhint">${G.mimicRate ? `${T('mimicRateLbl')[G.mimicRate - 1]} · ${T('mimicRateChange')}` : T('mimicRateHint')}</small>
        </div>`;
    }
    $('#mimicStage').innerHTML = html;
    const on = (id, fn) => { const el = $(id); if (el) el.onclick = fn; };
    on('#mimicHear', () => { const au = mimicSong(q.audio); if (!au) return; if (au.paused) au.play().catch(() => toast(T('mimicHearFail'))).finally(() => mimicRender(true)); else { au.pause(); mimicRender(true); } });
    on('#mimicRec', () => (G.rec ? mimicRecStop() : mimicRecStart()));
    on('#mimicSkip', e => { e.currentTarget.disabled = true; try { MA.song?.pause(); } catch { /* ignore */ } send({ t: 'guess', a: 'skip' }); });
    on('#mimicDone', e => { mimicVidClose(); e.currentTarget.disabled = true; try { MA.song?.pause(); } catch { /* ignore */ } if (G.rec) { G.rec._done = true; mimicRecStop(); } else send({ t: 'guess', a: 'done' }); });   // läuft noch eine Aufnahme: erst sie schicken, dann fertig
    on('#mimicBg', () => { if (MA.bg && !MA.bg.paused) { MA.bg.pause(); mimicRender(true); } else mimicBgPlay(false); });
    on('#mimicPlay', () => mimicClipToggle(false));
    $$('#mimicStars .mstar').forEach(b => b.onclick = () => mimicRateIt(+b.dataset.v));
    if (G.mimicClip && G.clipAuto !== G.mimicClip) { G.clipAuto = G.mimicClip; mimicClipToggle(true); }
    if (MA.clip) MA.clip.ontimeupdate?.();
  }
  function mimicRateIt(v) {
    const q = S?.q; if (!q || q.type !== 'mimic' || isActor() || S.phase !== 'question') return;
    G.mimicRate = v; send({ t: 'guess', a: 'rate', v }); Sound.lock(); mimicRender(true);
  }
  document.addEventListener('keydown', e => {
    if (!S || S.phase !== 'question' || S.q?.type !== 'mimic' || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '')) return;
    if (/^[1-5]$/.test(e.key)) mimicRateIt(+e.key);
  });
  // Sprachaufnahme (für Spieler, die nicht am selben Ort sind): max. 30 s, danach automatisch senden. Musik stoppt dabei.
  async function mimicRecStart() {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { toast('🎙️ ' + T('mimicNoMic')); return; }
    try { MA.song?.pause(); } catch { /* ignore */ }
    mimicVidClose();
    try {
      const qid = S.q.id, stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Während der Mikrofon-Abfrage kann die Runde schon weiter sein
      if (S?.phase !== 'question' || S.q?.id !== qid || S.q.step !== 'act' || mimicMic) { stream.getTracks().forEach(t => t.stop()); return; }
      const mime = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(m => MediaRecorder.isTypeSupported(m)) || '';
      const rec = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 32000 } : undefined), chunks = [];
      rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      const t0 = Date.now();
      rec.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        const ms = Date.now() - t0; clearTimeout(rec._t);
        if (mimicMic === rec) mimicMic = null;
        if (G.rec === rec) G.rec = null;
        if (rec._drop) return;
        const blob = new Blob(chunks, { type: rec.mimeType || mime || 'audio/webm' });
        const b64 = await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1] || ''); fr.readAsDataURL(blob); });
        const id = Date.now().toString(36), n = Math.ceil(b64.length / MIMIC_CHUNK);
        const done = () => { if (rec._done) send({ t: 'guess', a: 'done' }); };
        if (S?.q?.id !== qid) return;
        if (!n || n > 120) { toast('🎙️ ' + T('mimicNoMic')); mimicRender(true); return done(); }
        for (let k = 0; k < n; k++) send({ t: 'guess', a: 'clip', id, i: k, n, ms, mime: blob.type, data: b64.slice(k * MIMIC_CHUNK, (k + 1) * MIMIC_CHUNK) });
        mimicRecAdd(id, new Blob(chunks, { type: recMime(blob.type) }));
        done(); toast('🎙️ ' + T('mimicSent')); mimicRender(true);
      };
      rec._q = qid; rec.start(); G.rec = mimicMic = rec; Sound.pop();
      // Spätestens kurz vor Ablauf der Zeit stoppen, damit die Aufnahme noch ankommt
      rec._t = setTimeout(() => { try { rec.stop(); } catch { /* schon gestoppt */ } }, clamp(deadline - Date.now() - 1200, 500, MIMIC_CLIP_S * 1000));
      mimicRender(true);
    } catch { toast('🎙️ ' + T('mimicNoMic')); }
  }
  function mimicRecStop() { try { G.rec?.stop(); } catch { /* ignore */ } }

  function renderMimicReveal() {
    mimicStopAll();
    const R = S.reveal, actor = pById(R.actor), meme = memeOf(R);
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      const tip = r.actor ? (R.n ? `<span class="mst">${stars(R.avg)}</span> ${num(R.avg, 1)}` : '–') : r.v ? `<span class="mst">${stars(r.v)}</span>` : T('noAnswer');
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.5 + i * 0.08}s">
        <div class="rk">${r.actor ? '🎤' : '🧑‍⚖️'}</div><div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags"><span class="tag ${r.actor ? 'hit' : ''}">${r.actor ? mt(R, 'mimicActor') : T('mimicJury')}</span></div></div>
        <div class="rg ${r.actor ? 'ok' : ''}">${tip}</div>
        <div class="rp">${r.actor ? '+' + r.pts : ''}</div><div class="rt">${r.total}${mv}</div></div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal mimicrev">
        <div class="gamebar"><div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div><div class="pill mimicbrand">🎤 MIMIC CLASH</div>${timerHtml()}</div>
        <div class="card mimicsol">
          <div class="mc-e">${actor?.avatar || '🎤'}</div>
          <small>${mt(R, 'mimicWas', { name: esc(actor?.name || '?'), t: esc(mimicTitle(R)) })}</small>
          <b class="msolw">${R.n ? stars(R.avg) : '–'}</b>
          <p class="mscore">${R.n ? `${num(R.avg, 1)} / 5 · <b>+${R.pts}</b>` : T('mimicNoRates')}</p>
          ${R.n ? `<p class="mhint">${mt(R, 'mimicVerdict')[Math.max(0, Math.round(R.avg) - 1)]}</p>` : ''}
          ${meme ? `<a class="btn memelink" href="${ytLink(meme)}" target="_blank" rel="noopener">🎬 ${T('memeOriginal')} ↗</a>` : ''}
        </div>
        ${mimicRecList(S.round)}
        <div class="card results">
          <div class="rrow head"><div class="rk"></div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('mimicRating')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows}
        </div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    if (R.actor === me.pid && R.avg >= 4) { confetti(); Sound.win(); }
    renderRevealFooter();
  }
  function mimicAwards(F, award) {
    const st = Object.entries(F.mimic || {});
    const best = (f, ok, dir = 1) => { const e = st.filter(([, s]) => ok(s)).sort((a, b) => dir * (f(b[1]) - f(a[1])))[0]; return e ? { pid: e[0], v: f(e[1]) } : null; };
    const star = best(s => s.sum / s.n, s => s.n > 0), top = best(s => s.best, s => s.n > 0);
    const soft = best(s => s.gSum / s.gN, s => s.gN > 0), hard = best(s => s.gSum / s.gN, s => s.gN > 0, -1);
    const two = hard && soft && hard.pid !== soft.pid && hard.v !== soft.v;
    return [
      star ? award('🌟', T('mimicStarA'), star, T('mimicStarX', { s: num(star.v, 1) })) : '',
      top && top.pid !== star?.pid ? award('🏆', T('mimicTopA'), top, T('mimicTopX', { s: num(top.v, 1) })) : '',
      two ? award('🧐', T('mimicHardA'), hard, T('mimicGaveX', { s: num(hard.v, 1) })) : '',
      two ? award('🥰', T('mimicSoftA'), soft, T('mimicGaveX', { s: num(soft.v, 1) })) : '',
    ].join('');
  }
