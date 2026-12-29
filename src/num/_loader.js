// Lädt die Fragen des Modus „Zahlen“ aus src/num/<kategorie>.js.
// Zeile: [Emoji, Wert, Einheit, Name DE, Frage DE, Fakt DE, Kontext DE, Name TR, Frage TR, Fakt TR, Kontext TR, Commons-Foto (optional)]
window.NUMQ = [];
(() => {
  const ids = new Set();
  const slug = s => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'q';
  window.NQ = (cat, rows) => {
    for (let [e, v, u, n, p, f, c, tn, tp, tf, tc, img] of rows) {
      let id = 'num-' + slug(n), k = 2;
      while (ids.has(id)) id = 'num-' + slug(n) + '-' + k++;
      ids.add(id);
      // Prozentfragen ohne Einheit bekommen „%“ und im Spiel eine Skala von 1 bis 100
      if (!u && v <= 100 && /prozent/i.test(p)) u = '%';
      window.NUMQ.push({ id, cat, e, v, u, n, p, f, c, img, tr: { n: tn, p: tp, f: tf, c: tc } });
    }
  };
})();
