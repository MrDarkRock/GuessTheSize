// Lädt die Inhalte des Modus „Erraten“ aus src/quiz/<kategorie>.js.
// Antworten, Fragen und Fakten liegen als [DE, TR] vor.
window.QUIZ = [];
(() => {
  const ids = new Set();
  const slug = s => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'q';
  const uid = base => { let id = base, k = 2; while (ids.has(id)) id = base + '-' + k++; ids.add(id); return id; };
  const FLAG_CDN = 'https://cdn.jsdelivr.net/npm/flag-icons@7.5.0/flags/4x3/';
  window.QZ = (cat, kind, rows) => {
    for (const r of rows) {
      let it;
      if (kind === 'flag') {
        const [code, g, de, tr, svg] = r;
        it = { id: uid('flag-' + code), g, a: [de, tr], img: svg ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) : FLAG_CDN + code + '.svg' };
      } else if (kind === 'img') {
        const [k, g, de, tr, al, img] = r;
        it = { id: uid(cat + '-' + k), g, a: [de, tr], al, img };
      } else if (kind === 'logo') {
        const [s, g, n, hex, d] = r;
        it = { id: uid('logo-' + s), g, a: [n, n], hex, d };
      } else if (kind === 'clue') {
        // Hinweis-Quiz: [Info (Jahre · Sender bzw. Ort DE · Ort TR), Name oder [Name DE, Name TR], [Aliase], [Hinweise DE], [Hinweise TR], Fakt DE, Fakt TR, Commons-Foto?, Medien-Info?]
        const [y, n, al, cde, ctr, fde, ftr, photo, media] = r;
        const a = Array.isArray(n) ? n : [n, n];
        it = { id: uid((cat === 'diziler' ? 'dizi-' : cat + '-') + slug(a[0])), y, a, al, cl: [cde, ctr], f: [fde, ftr] };
        if (photo) it.photo = photo;
        if (media) it.m = media; // Serien/Filme: { t: 'tv' | 'movie', q: Suchtitel, yr: Jahr } für das Szenenbild
      } else if (kind === 'music') {
        // Musik: [Interpret, Titel, Jahr]; der 30-s-Ausschnitt wird erst im Spiel über die iTunes-Suche geladen
        const [artist, title, year] = r;
        const ans = artist + ' – ' + title;
        it = { id: uid(cat + '-' + slug(artist + ' ' + title)), a: [ans, ans], artist, title, year };
      } else if (kind === 'emoji') {
        const [g, e, de, tr, fde, ftr, pde, ptr] = r;
        it = { id: uid(cat + '-' + slug(de)), g, e, a: [de, tr], f: [fde, ftr], p: pde ? [pde, ptr] : null };
      } else if (kind === 'text') {
        const [g, e, pde, ptr, ok, w1, w2, w3, fde, ftr] = r;
        it = { id: uid(cat + '-' + slug(pde)), g, e, p: [pde, ptr], opts: [ok, w1, w2, w3], f: [fde, ftr] };
      } else continue;
      it.cat = cat; it.kind = kind;
      window.QUIZ.push(it);
    }
  };
})();
