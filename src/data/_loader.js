// Lädt den Fragenkatalog aus src/data/<kategorie>.js.
// Zeile: [Maß, Emoji, Wert in m, Name DE, Frage DE, Fakt DE, Kontext DE, Name TR, Frage TR, Fakt TR, Kontext TR]
// Maß: h = Höhe, l = Länge, b = Breite, d = Durchmesser, x = nicht vergleichbar
window.QUESTIONS = [];
(() => {
  const ids = new Set();
  const slug = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'q';
  window.Q = (cat, rows) => {
    for (const [d, e, v, n, p, f, c, tn, tp, tf, tc] of rows) {
      let id = slug(n), k = 2;
      while (ids.has(id)) id = slug(n) + '-' + k++;
      ids.add(id);
      window.QUESTIONS.push({ id, cat, d, e, v, n, p, f, c, tr: { n: tn, p: tp, f: tf, c: tc } });
    }
  };
})();
