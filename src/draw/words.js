// Draw Clash: Begriffe zum Zeichnen. Pro Wort: [Deutsch, Türkisch, [weitere richtige Schreibweisen]]
// Nur Dinge, die man gut zeichnen kann und die jeder kennt. Geraten wird in beiden Sprachen, kleine Tippfehler zählen.
window.DRAWW = {
  tiere: { e: '🐘', w: [
    ['Katze', 'Kedi', []], ['Hund', 'Köpek', []], ['Elefant', 'Fil', []], ['Giraffe', 'Zürafa', []], ['Löwe', 'Aslan', ['loewe']],
    ['Pferd', 'At', []], ['Kuh', 'İnek', []], ['Schwein', 'Domuz', []], ['Schaf', 'Koyun', []], ['Huhn', 'Tavuk', ['henne']],
    ['Fisch', 'Balık', []], ['Hai', 'Köpekbalığı', []], ['Schlange', 'Yılan', []], ['Schildkröte', 'Kaplumbağa', ['schildkroete']],
    ['Spinne', 'Örümcek', []], ['Biene', 'Arı', []], ['Schmetterling', 'Kelebek', []], ['Affe', 'Maymun', []], ['Hase', 'Tavşan', ['kaninchen']],
    ['Maus', 'Fare', []], ['Frosch', 'Kurbağa', []], ['Pinguin', 'Penguen', []], ['Eule', 'Baykuş', []], ['Krokodil', 'Timsah', []],
    ['Kamel', 'Deve', []], ['Schnecke', 'Salyangoz', []], ['Wal', 'Balina', []], ['Ente', 'Ördek', []], ['Bär', 'Ayı', ['baer']], ['Zebra', 'Zebra', []],
  ] },
  essen: { e: '🍕', w: [
    ['Pizza', 'Pizza', []], ['Banane', 'Muz', []], ['Apfel', 'Elma', []], ['Erdbeere', 'Çilek', []], ['Wassermelone', 'Karpuz', ['melone']],
    ['Kirsche', 'Kiraz', []], ['Ananas', 'Ananas', []], ['Karotte', 'Havuç', ['möhre', 'mohrrübe']], ['Brot', 'Ekmek', []], ['Ei', 'Yumurta', []],
    ['Eis', 'Dondurma', ['eiscreme']], ['Torte', 'Pasta', ['kuchen']], ['Döner', 'Döner', ['kebab']], ['Simit', 'Simit', []], ['Brezel', 'Pretzel', []],
    ['Hamburger', 'Hamburger', ['burger']], ['Pommes', 'Patates kızartması', ['patates', 'pommes frites']], ['Käse', 'Peynir', []], ['Zitrone', 'Limon', []],
    ['Tomate', 'Domates', []], ['Pilz', 'Mantar', []], ['Popcorn', 'Patlamış mısır', ['misir']], ['Lolli', 'Lolipop', ['lutscher']], ['Trauben', 'Üzüm', ['traube']],
  ] },
  dinge: { e: '🏠', w: [
    ['Haus', 'Ev', []], ['Stuhl', 'Sandalye', []], ['Tisch', 'Masa', []], ['Bett', 'Yatak', []], ['Lampe', 'Lamba', []], ['Schlüssel', 'Anahtar', []],
    ['Brille', 'Gözlük', []], ['Handy', 'Telefon', ['cep telefonu', 'smartphone']], ['Uhr', 'Saat', []], ['Regenschirm', 'Şemsiye', ['schirm']],
    ['Schere', 'Makas', []], ['Gitarre', 'Gitar', []], ['Ball', 'Top', []], ['Buch', 'Kitap', []], ['Kerze', 'Mum', []], ['Tür', 'Kapı', []],
    ['Fenster', 'Pencere', []], ['Zahnbürste', 'Diş fırçası', []], ['Kamera', 'Fotoğraf makinesi', ['fotoapparat']], ['Fernseher', 'Televizyon', ['tv']],
    ['Krone', 'Taç', []], ['Geschenk', 'Hediye', []], ['Ballon', 'Balon', ['luftballon']], ['Hammer', 'Çekiç', []], ['Glühbirne', 'Ampul', ['birne']],
    ['Teekanne', 'Çaydanlık', []], ['Koffer', 'Valiz', ['bavul']], ['Kopfhörer', 'Kulaklık', []], ['Spiegel', 'Ayna', []], ['Anker', 'Çapa', []],
  ] },
  natur: { e: '🌳', w: [
    ['Sonne', 'Güneş', []], ['Mond', 'Ay', []], ['Stern', 'Yıldız', []], ['Wolke', 'Bulut', []], ['Regenbogen', 'Gökkuşağı', []], ['Blitz', 'Şimşek', []],
    ['Baum', 'Ağaç', []], ['Blume', 'Çiçek', []], ['Kaktus', 'Kaktüs', []], ['Berg', 'Dağ', []], ['Vulkan', 'Yanardağ', ['volkan']], ['Insel', 'Ada', []],
    ['Schneemann', 'Kardan adam', []], ['Regen', 'Yağmur', []], ['Feuer', 'Ateş', []], ['Welle', 'Dalga', []], ['Palme', 'Palmiye', []], ['Blatt', 'Yaprak', []],
  ] },
  fahrzeuge: { e: '🚗', w: [
    ['Auto', 'Araba', []], ['Fahrrad', 'Bisiklet', ['rad']], ['Flugzeug', 'Uçak', []], ['Schiff', 'Gemi', []], ['Zug', 'Tren', []], ['Bus', 'Otobüs', []],
    ['Hubschrauber', 'Helikopter', []], ['Rakete', 'Roket', []], ['Motorrad', 'Motosiklet', []], ['Traktor', 'Traktör', []], ['Boot', 'Tekne', ['kayık']],
    ['Feuerwehrauto', 'İtfaiye aracı', ['itfaiye']], ['Krankenwagen', 'Ambulans', []], ['Taxi', 'Taksi', []], ['Ufo', 'Ufo', []],
  ] },
  koerper: { e: '👕', w: [
    ['Auge', 'Göz', []], ['Nase', 'Burun', []], ['Mund', 'Ağız', []], ['Ohr', 'Kulak', []], ['Hand', 'El', []], ['Fuß', 'Ayak', ['fuss']],
    ['Zahn', 'Diş', []], ['Herz', 'Kalp', []], ['Hut', 'Şapka', []], ['Schuh', 'Ayakkabı', []], ['Socke', 'Çorap', []], ['Hose', 'Pantolon', []],
    ['T-Shirt', 'Tişört', ['tshirt']], ['Kleid', 'Elbise', []], ['Krawatte', 'Kravat', []], ['Schnurrbart', 'Bıyık', ['bart']],
  ] },
  orte: { e: '🏰', w: [
    ['Burg', 'Kale', ['schloss']], ['Moschee', 'Cami', []], ['Kirche', 'Kilise', []], ['Leuchtturm', 'Deniz feneri', []], ['Brücke', 'Köprü', []],
    ['Pyramide', 'Piramit', []], ['Eiffelturm', 'Eyfel Kulesi', []], ['Zelt', 'Çadır', []], ['Strand', 'Plaj', []], ['Bahnhof', 'Tren istasyonu', ['istasyon']],
    ['Krankenhaus', 'Hastane', []], ['Schule', 'Okul', []], ['Spielplatz', 'Oyun parkı', ['park']], ['Fußballstadion', 'Futbol stadyumu', ['stadion', 'stadyum']],
  ] },
  aktion: { e: '🏃', w: [
    ['Schwimmen', 'Yüzmek', ['yüzme']], ['Schlafen', 'Uyumak', ['uyku']], ['Tanzen', 'Dans etmek', ['dans']], ['Kochen', 'Yemek yapmak', ['yemek pişirmek']],
    ['Angeln', 'Balık tutmak', []], ['Lachen', 'Gülmek', []], ['Weinen', 'Ağlamak', []], ['Fußball', 'Futbol', []], ['Skifahren', 'Kayak', []],
    ['Grillen', 'Mangal', []], ['Selfie', 'Selfie', []], ['Hochzeit', 'Düğün', []], ['Geburtstag', 'Doğum günü', []], ['Zähneputzen', 'Diş fırçalamak', []],
  ] },
};
