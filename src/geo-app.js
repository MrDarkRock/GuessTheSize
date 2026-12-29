  // =====================================================================
  //  GEO CLASH: Wo auf der Welt bist du? Street View ansehen, laufen, auf der Karte tippen
  //  (wird von build.js an der Stelle /* @include geo-app.js */ in game.js eingefügt)
  // =====================================================================
  const GEO = window.GEO_SPOTS || [];            // [lat, lng, Blickrichtung, Panorama-ID, Ländercode]
  const GEO_CONT = (() => {
    const m = {};
    const add = (k, s) => s.split(' ').forEach(c => { m[c] = k; });
    add('eu', 'AL AD AT BY BE BA BG HR CY CZ DK EE FO FI FR DE GI GR HU IS IE IM IT XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA GB VA JE GG AX SJ TR');
    add('am', 'US CA MX GT BZ SV HN NI CR PA CU DO HT JM PR BS BB TT AR BO BR CL CO EC GY PY PE SR UY VE GL VI CW AW BM KY');
    add('as', 'AF AM AZ BH BD BT BN KH CN GE HK IN ID IR IQ IL JP JO KZ KW KG LA LB MO MY MV MN MM NP KP OM PK PS PH QA SA SG KR LK SY TW TJ TH TL TM AE UZ VN YE');
    add('af', 'DZ AO BJ BW BF BI CV CM CF TD KM CD CG CI DJ EG GQ ER SZ ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU MA MZ NA NE NG RW ST SN SC SL SO ZA SS SD TZ TG TN UG ZM ZW RE');
    add('oc', 'CX AU NZ FJ PG SB VU WS TO FM PW MH KI NR TV GU NC PF AS MP');
    return m;
  })();
  const GEO_REGIONS = { world: '🌍', eu: '🏰', am: '🗽', as: '🏯', afoc: '🦘', detr: '🤝' };
  const geoInRegion = (s, r) => r === 'world' || (r === 'detr' ? s[4] === 'DE' || s[4] === 'TR'
    : r === 'afoc' ? ['af', 'oc'].includes(GEO_CONT[s[4]]) : GEO_CONT[s[4]] === r);
  const geoPool = r => GEO.map((s, i) => i).filter(i => geoInRegion(GEO[i], r));
  const geoRegions = () => Object.keys(GEO_REGIONS).filter(r => geoPool(r).length >= 5);
  const ccFlag = cc => (/^[A-Z]{2}$/.test(cc || '') ? String.fromCodePoint(...[...cc].map(c => 127397 + c.charCodeAt(0))) : '🏳️');
  function ccName(cc) {
    try { return new Intl.DisplayNames([T('locale')], { type: 'region' }).of(cc); } catch { return cc || '?'; }
  }
  const geoPlace = s => (s && s[4] ? `${ccFlag(s[4])} ${ccName(s[4])}` : '🌍');
  // Entfernung (Haversine) und Punkte wie bei GeoGuessr: 5000 bei Volltreffer, halbiert sich etwa alle 1000 km
  function haversine(a1, o1, a2, o2) {
    const r = Math.PI / 180, x = Math.sin((a2 - a1) * r / 2) ** 2 + Math.cos(a1 * r) * Math.cos(a2 * r) * Math.sin((o2 - o1) * r / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(x)));
  }
  const geoPoints = km => (km < 0.15 ? 5000 : Math.round(5000 * Math.exp(-km / 1492.7)));
  const fmtKm = km => (km == null ? '–' : km < 1 ? `${Math.round(km * 1000)} m` : `${num(km, km < 10 ? 2 : km < 100 ? 3 : 4)} km`);
  const wrapLng = x => ((((x + 180) % 360) + 360) % 360) - 180;

  // ---------- Host ----------
  function buildGeoRounds() {
    const pool = shuffle(geoPool(H.settings.region || 'world')).sort((a, b) => H.used.has('geo-' + a) - H.used.has('geo-' + b));
    const out = [];
    // nach Möglichkeit nie zweimal dasselbe Land hintereinander
    for (const i of pool) {
      if (out.length >= H.settings.rounds) break;
      if (out.length && GEO[out[out.length - 1]][4] === GEO[i][4] && pool.length > H.settings.rounds * 2) continue;
      out.push(i);
    }
    for (const i of pool) { if (out.length >= H.settings.rounds) break; if (!out.includes(i)) out.push(i); }
    return out.map(i => ({ type: 'geo', i }));
  }
  function nextGeoRound(spec) {
    const s = GEO[spec.i];
    H.q = { type: 'geo', id: 'geo-' + spec.i, i: spec.i, lat: s[0], lng: s[1] };
    H.used.add(H.q.id);
    H.range = null;
  }
  function geoGuessIn(pid, d) {
    const lat = +d.lat, lng = +d.lng;
    if (!(isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90)) return;
    H.guesses[pid] = { lat, lng: wrapLng(lng), locked: !!d.lock };
    geoTeamShare(pid);
    if (d.lock) { publish(); checkAllLocked(); }
  }
  // Teammodus: Pins nur an das eigene Team schicken, damit man sich vor dem Raten absprechen kann
  function geoTeamShare(pid) {
    const p = H.players.find(x => x.pid === pid);
    if (!H.settings.teams || !p || p.team == null) return;
    const mates = H.players.filter(x => x.team === p.team);
    const pins = mates.filter(x => H.guesses[x.pid]).map(x => ({ pid: x.pid, lat: H.guesses[x.pid].lat, lng: H.guesses[x.pid].lng, locked: !!H.guesses[x.pid].locked }));
    const msg = { t: 'tpins', r: H.round, pins };
    for (const m of mates) {
      if (m.pid === me.pid) geoTeamIn(msg);
      else { const c = conns.get(m.pid); try { if (c && c.open) c.send(msg); } catch { /* ignore */ } }
    }
  }
  let teamMarkers = {};
  function geoTeamIn(d) {
    if (!S || S.phase !== 'question' || S.q?.type !== 'geo' || d.r !== S.round) return;
    G.tpins = (d.pins || []).filter(x => x.pid !== me.pid);
    drawTeamPins();
  }
  function drawTeamPins() {
    if (!geoMap) return;
    for (const m of Object.values(teamMarkers)) { try { m.remove(); } catch { /* ignore */ } }
    teamMarkers = {};
    for (const t of G.tpins || []) {
      const p = pById(t.pid); if (!p) continue;
      const m = L.marker([t.lat, t.lng], { icon: pinIcon(p.color, p.avatar, false, true), zIndexOffset: -100 }).addTo(geoMap);
      m.bindTooltip(`${esc(p.name)}${t.locked ? ' ✓' : ''} · ${T('geoTeamTake')}`, { direction: 'top', offset: [0, -40] });
      m.on('click', () => { if (!G.locked) { geoSetPin(t.lat, t.lng, true); toast(T('geoTeamTook', { n: p.name })); } });
      teamMarkers[t.pid] = m;
    }
    const h = $('#geoTeamHint');
    if (h) h.hidden = !(G.tpins || []).length;
  }
  function endGeoRound() {
    const before = rankOf(H.players);
    const res = [];
    for (const p of H.players) {
      const g = H.guesses[p.pid];
      if (!g) { if (p.online) res.push({ pid: p.pid, km: null, pts: 0 }); continue; }
      const km = haversine(H.q.lat, H.q.lng, g.lat, g.lng);
      res.push({ pid: p.pid, lat: g.lat, lng: g.lng, km, pts: geoPoints(km) });
    }
    const valid = res.filter(r => r.km != null);
    if (valid.length > 1) {
      const m = Math.min(...valid.map(r => r.km));
      valid.filter(r => r.km === m).forEach(r => { r.crown = true; });
    }
    for (const r of res) {
      const p = findP(r.pid);
      p.score += r.pts;
      if (r.crown) p.wins++;
      if (r.km != null && r.km < 25) p.hits++;
    }
    const after = rankOf(H.players);
    for (const r of res) { r.total = findP(r.pid).score; r.move = before[r.pid] - after[r.pid]; }
    for (const r of valid) {
      const info = { pid: r.pid, km: r.km, i: H.q.i };
      if (!H.geoBest || r.km < H.geoBest.km) H.geoBest = info;
      if (!H.geoWorst || r.km > H.geoWorst.km) H.geoWorst = info;
    }
    res.sort((x, y) => (x.km ?? 1e9) - (y.km ?? 1e9));
    H.reveal = { lat: H.q.lat, lng: H.q.lng, i: H.q.i, res };
    H.phase = 'reveal';
    H.deadlineAt = Date.now() + REVEAL_MS;
    H.timer = setTimeout(advance, REVEAL_MS);
    publish();
  }

  // ---------- Client: Karte ----------
  let geoMap = null, geoMarker = null, revMap = null;
  function killMaps() {
    for (const m of [geoMap, revMap]) { try { if (m) m.remove(); } catch { /* ignore */ } }
    geoMap = revMap = geoMarker = null; teamMarkers = {};
  }
  // Kartenkacheln: OpenStreetMap; fällt der Server aus, automatisch auf Esri ausweichen
  // Kartenkacheln in der Sprache des Spielers (Sprachknopf oben rechts):
  // Deutsch: deutsche OSM-Karte (alle Namen deutsch). Türkisch: Karte ohne Schrift plus eigene türkische Ländernamen.
  // Fällt eine Quelle aus, wird automatisch auf die andere gewechselt.
  const OSM_ATTR = '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  const TILES = {
    osmde: { url: 'https://tile.openstreetmap.de/{z}/{x}/{y}.png', max: 18, attr: OSM_ATTR + ' · openstreetmap.de' },
    gray: { url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', max: 16, attr: 'Kacheln © Esri, HERE, Garmin, ' + OSM_ATTR, labels: true,
      ref: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}' },
  };
  const tileOrder = () => (window.I18N.lang === 'tr' ? ['gray', 'osmde'] : ['osmde', 'gray']);
  const tileFailed = new Set();
  function countryLabels(map) {
    const tr = window.I18N.lang === 'tr';
    const tier = a => (a > 2.5e6 ? 0 : a > 1e6 ? 1 : a > 2e5 ? 2 : a > 3e4 ? 3 : 4); // je kleiner das Land, desto später erscheint der Name
    const grp = L.layerGroup((window.GEO_CTRY || []).map(([, lat, lng, area, de, trn]) =>
      L.marker([lat, lng], { interactive: false, keyboard: false, icon: L.divIcon({ className: `cl t${tier(area)}`, html: `<span>${esc(tr ? trn : de)}</span>`, iconSize: [0, 0] }) })));
    grp.addTo(map);
    const z = () => { map.getContainer().dataset.z = Math.round(map.getZoom()); };
    map.on('zoomend', z); z();
    return grp;
  }
  function geoTiles(map) {
    const order = tileOrder().filter(k => !tileFailed.has(k));
    const key = order[0] || tileOrder()[0], src = TILES[key];
    const layers = [L.tileLayer(src.url, { maxZoom: 19, maxNativeZoom: src.max, minZoom: 1, attribution: src.attr }).addTo(map)];
    if (src.ref) layers.push(L.tileLayer(src.ref, { maxZoom: 19, maxNativeZoom: src.max, minZoom: 7 }).addTo(map));
    const labels = src.labels ? countryLabels(map) : null;
    let errs = 0;
    layers[0].on('tileerror', () => {
      if (++errs < 4 || order.length < 2 || tileFailed.has(key)) return;
      tileFailed.add(key);
      layers.forEach(l => map.removeLayer(l)); if (labels) map.removeLayer(labels);
      geoTiles(map);
    });
  }
  const pinIcon = (color, label, me, mate) => L.divIcon({ className: 'gpin' + (me ? ' me' : '') + (mate ? ' mate' : ''), html: `<div style="--pc:${color}"><span>${label}</span></div>`, iconSize: [36, 46], iconAnchor: [18, 44] });
  const goalIcon = () => L.divIcon({ className: 'gpin goal', html: '<div><span>🏁</span></div>', iconSize: [42, 52], iconAnchor: [21, 50] });
  // Street View ohne API-Schlüssel: mit Panorama-ID per Embed-Link, sonst über die Koordinaten
  function svUrl(s, alt) {
    const [lat, lng, h, pano] = s;
    return pano && !alt
      ? `https://www.google.com/maps/embed?pb=!4v1!6m8!1m7!1s${encodeURIComponent(pano)}!2m2!1d${lat}!2d${lng}!3f${h}!4f0!5f0.7820865974627469`
      : `https://www.google.com/maps?layer=c&cbll=${lat},${lng}&cbp=12,${h},0,0,0&source=embed&output=svembed`;
  }

  function mountGeo(q, keep) {
    killMaps();
    const s = GEO[q.i];
    if (!s) return;
    if (!keep) G.alt = false;
    app().innerHTML = `
      <section class="screen geo">
        <div class="gamebar geobar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="pill geobrand">🌍 GEO CLASH</div>
          ${timerHtml()}
        </div>
        <div class="geostage" id="geoStage">
          <iframe id="svFrame" src="${svUrl(s, G.alt)}" title="Street View" allow="accelerometer; gyroscope; fullscreen" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
          <div class="svmask">📍 ${T('geoWhere')}</div>
          <div class="geotools">
            <button class="gtool" id="svReset" title="${T('geoReset')}">⟲</button>
            <button class="gtool" id="svAlt" title="${T('geoAlt')}">↻</button>
          </div>
          <div class="geomap" id="geoBox">
            <div class="geomap-head"><b>🗺️ ${T('geoMapTitle')}</b><button class="gtool sm" id="geoPinMap" title="${T('geoPinMap')}">📌</button><button class="gtool sm" id="geoClose">✕</button></div>
            <div id="geoMap"></div>
            <div class="geoteam" id="geoTeamHint" hidden>👥 ${T('geoTeamHint')}</div>
            <button class="btn primary geolock" id="geoLock" disabled>${T('geoPinFirst')}</button>
          </div>
          <button class="btn primary geomap-open" id="geoOpen">🗺️ ${T('geoMapTitle')}</button>
          <div class="geolocked" id="geoLocked" hidden></div>
        </div>
        <div class="lockstrip" id="lockstrip"></div>
        ${keep ? '' : `<div class="intro" id="intro"><div><small>${T('roundOf', { r: S.round, n: S.total })}</small><b>🌍</b><em>${T('geoWhere')}</em></div></div>`}
      </section>`;
    setTimeout(() => { const el = $('#intro'); if (el) el.remove(); }, keep ? 0 : INTRO_MS);
    geoMap = L.map('geoMap', { worldCopyJump: true, zoomControl: true, attributionControl: true }).setView([25, 10], 1);
    geoTiles(geoMap);
    geoMap.on('click', e => geoSetPin(e.latlng.lat, e.latlng.lng, true));
    if (G.lat != null) geoSetPin(G.lat, G.lng, false);
    drawTeamPins();
    // Karte wächst beim Darüberfahren (Desktop); auf dem Handy als Vollbild-Ebene
    const box = $('#geoBox');
    const fit = () => setTimeout(() => { try { geoMap && geoMap.invalidateSize(); } catch { /* ignore */ } }, 260);
    box.addEventListener('mouseenter', fit); box.addEventListener('mouseleave', fit);
    $('#geoOpen').onclick = () => { box.classList.add('open'); fit(); };
    $('#geoClose').onclick = () => { box.classList.remove('open'); fit(); };
    $('#geoPinMap').onclick = () => { box.classList.toggle('pinned'); fit(); };
    $('#geoLock').onclick = geoLock;
    $('#svReset').onclick = () => { $('#svFrame').src = svUrl(s, G.alt); Sound.pop(); };
    $('#svAlt').onclick = () => { G.alt = !G.alt; $('#svFrame').src = svUrl(s, G.alt); Sound.pop(); };
    fit();
    updateGeoUi();
  }
  let geoSendT = 0;
  function geoSetPin(lat, lng, user) {
    if ((G.locked && user) || !geoMap) return; // nach Neuaufbau den gesperrten Pin trotzdem wieder zeigen
    G.lat = lat; G.lng = wrapLng(lng);
    const col = myP()?.color || '#fff';
    if (!geoMarker) geoMarker = L.marker([lat, lng], { icon: pinIcon(col, myP()?.avatar || '📍', true) }).addTo(geoMap);
    else geoMarker.setLatLng([lat, lng]);
    if (user) {
      Sound.pop();
      // Pin schon vorab senden: läuft die Zeit ab, zählt der zuletzt gesetzte Pin
      clearTimeout(geoSendT);
      geoSendT = setTimeout(() => { if (!G.locked && S && S.phase === 'question') send({ t: 'guess', lat: G.lat, lng: G.lng, lock: false }); }, 250);
    }
    updateGeoUi();
  }
  function geoLock() {
    if (G.locked || G.lat == null || !S || S.phase !== 'question') return;
    clearTimeout(geoSendT);
    G.locked = true;
    send({ t: 'guess', lat: G.lat, lng: G.lng, lock: true });
    Sound.lock();
    $('#geoBox')?.classList.remove('open');
    updateGeoUi();
  }
  function updateGeoUi() {
    const b = $('#geoLock'); if (!b) return;
    b.disabled = G.locked || G.lat == null;
    b.textContent = G.locked ? '✓ ' + T('geoLocked') : G.lat == null ? T('geoPinFirst') : T('geoLock');
    const l = $('#geoLocked');
    l.hidden = !G.locked;
    l.textContent = '✓ ' + T('geoWait');
    $('#geoOpen').classList.toggle('done', !!G.locked);
  }

  // ---------- Client: Auflösung ----------
  function renderGeoReveal() {
    killMaps();
    const R = S.reveal, s = GEO[R.i] || [R.lat, R.lng, 0, '', ''];
    const rows = R.res.map((r, i) => {
      const p = pById(r.pid); if (!p) return '';
      const mv = r.move > 0 ? `<i class="up">▲${r.move}</i>` : r.move < 0 ? `<i class="down">▼${-r.move}</i>` : '';
      return `<div class="rrow ${p.pid === me.pid ? 'me' : ''}" style="--pc:${p.color};animation-delay:${0.6 + i * 0.08}s">
        <div class="rk">${r.km != null ? i + 1 : '–'}</div>
        <div class="ra">${p.avatar}</div>
        <div class="rn"><b>${esc(p.name)}</b><div class="tags">${r.crown ? `<span class="tag crown">${T('geoClosest')}</span>` : ''}${r.km != null && r.km < 25 ? `<span class="tag hit">${T('geoBull')}</span>` : ''}</div></div>
        <div class="rg ${r.km != null && r.km < 500 ? 'ok' : r.km == null ? 'no' : ''}">${r.km != null ? fmtKm(r.km) : `<small>${T('geoNone')}</small>`}</div>
        <div class="rp">+${r.pts}</div>
        <div class="rt">${r.total}${mv}</div>
      </div>`;
    }).join('');
    app().innerHTML = `
      <section class="screen reveal georev">
        <div class="gamebar">
          <div class="pill">${T('round')} <b>${S.round}</b> / ${S.total}</div>
          <div class="qmini">📍 ${esc(geoPlace(s))}</div>
          ${timerHtml()}
        </div>
        <div class="card georevmap"><div id="revMap"></div>
          <div class="geoplace"><span class="gflag">${ccFlag(s[4])}</span><div><div class="kicker">${T('geoWas')}</div><b>${esc(s[4] ? ccName(s[4]) : '?')}</b>
            <a class="gmlink" href="https://www.google.com/maps/search/?api=1&query=${R.lat},${R.lng}" target="_blank" rel="noopener">${T('geoOpenMaps')} ↗</a></div></div>
        </div>
        ${teamStrip()}
        <div class="card results">
          <div class="rrow head"><div class="rk">#</div><div class="ra"></div><div class="rn">${T('thPlayer')}</div><div class="rg">${T('geoDist')}</div><div class="rp">${T('thPoints')}</div><div class="rt">${T('thTotal')}</div></div>
          ${rows || `<p class="hint">${T('nobody')}</p>`}
        </div>
        <div class="reveal-foot" id="revealFoot"></div>
      </section>`;
    revMap = L.map('revMap', { worldCopyJump: true, zoomControl: true, scrollWheelZoom: true });
    geoTiles(revMap);
    const goal = [R.lat, R.lng];
    L.marker(goal, { icon: goalIcon(), zIndexOffset: 1000 }).addTo(revMap);
    const pts = [goal];
    R.res.filter(r => r.km != null).forEach((r, i) => {
      const p = pById(r.pid); if (!p) return;
      // Längengrad so verschieben, dass die Linie den kürzeren Weg nimmt
      let lng = r.lng; while (lng - R.lng > 180) lng -= 360; while (R.lng - lng > 180) lng += 360;
      const ll = [r.lat, lng];
      L.polyline([goal, ll], { color: p.color, weight: 3, opacity: 0.9, dashArray: '6 8', className: 'gline-geo' }).addTo(revMap);
      L.marker(ll, { icon: pinIcon(p.color, p.avatar, p.pid === me.pid), zIndexOffset: 500 - i }).bindTooltip(`${esc(p.name)} · ${fmtKm(r.km)}`, { direction: 'top', offset: [0, -40] }).addTo(revMap);
      pts.push(ll);
    });
    if (pts.length > 1) revMap.fitBounds(L.latLngBounds(pts), { padding: [50, 50], maxZoom: 13 });
    else revMap.setView(goal, 5);
    setTimeout(() => { try { revMap && revMap.invalidateSize(); } catch { /* ignore */ } }, 80);
    renderRevealFooter();
  }

  // ---------- Auszeichnungen am Ende ----------
  function geoAwards(F, award, mostWins) {
    const place = info => geoPlace(GEO[info.i]);
    return [
      award('🎯', T('geoBestT'), F.geoBest, F.geoBest ? T('geoBestX', { d: fmtKm(F.geoBest.km), p: esc(place(F.geoBest)) }) : ''),
      award('🧭', T('geoWorstT'), F.geoWorst, F.geoWorst ? T('geoWorstX', { d: fmtKm(F.geoWorst.km), p: esc(place(F.geoWorst)) }) : ''),
      mostWins && mostWins.wins ? award('👑', T('king'), { pid: mostWins.pid }, T('geoKingX', { n: mostWins.wins })) : '',
    ].join('');
  }
