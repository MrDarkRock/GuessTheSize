# 🎮 Ekip Oyun Odası

Spieleabend im Browser: fünfzehn Multiplayer-Spiele auf Deutsch und Türkisch (Size Clash, Geo Clash, Reflex Clash,
Spy Clash, Hit Clash, Draw Clash, Word Clash, Price Clash, Mimic Clash, Tiefgang, Sense Clash, Hide Clash, Bomb Clash, Werwolf, Bluff Clash). 2 bis 10 Spieler, ohne Anmeldung.

Kein Server, keine Installation, kein Account. Der Browser des Hosts ist der Spielserver,
die anderen verbinden sich per Raumcode direkt mit ihm (WebRTC über PeerJS).

## Vierzehn Spiele auf einer Seite

- 📏 **Size Clash**: das Party-Quiz mit Schätzen, Vergleichen, Zahlen und Erraten (siehe unten).
- 🌍 **Geo Clash** (neu): wie GeoGuessr. Alle landen am selben Ort in Google Street View, schauen sich um, laufen die Straße entlang und setzen dann ihren Tipp auf der Weltkarte. Punkte nach Entfernung (bis 5000 pro Runde), Auflösung mit allen Pins auf der Karte. 1494 Orte in 110 Ländern, wählbar nach Region (Welt, Europa, Amerika, Asien, Afrika & Ozeanien, Deutschland & Türkei).

- ⚡ **Reflex Clash**, 🕵️ **Spy Clash**: siehe Regeln unten.
- 🎵 **Hit Clash** (neu, wie Hitster): Interpret aus 4 Vorschlägen wie beim Musik-Quiz: ein Klick, ein Versuch, 1000 bis 500 Punkte je nach Tempo, der Schnellste mit der richtigen Antwort gewinnt die Runde. Bonus Erscheinungsjahr: 4 Jahre zur Auswahl, eines stimmt, ein Klick, richtig +300. In der Auflösung sieht man, wer welchen Interpreten und welches Jahr getippt hat. Drei Kategorien: 273 Welthits, 194 türkische Lieder (Pop, Rap, Rock) und 1124 Stücke „Türkü, Sanat & Klassiker“ von 135 Interpreten (Halk, Sanat, Arabesk, Anadolu Rock, z. B. Neşet Ertaş, Edip Akbayram, Ferdi Özbeğen, Murat Göğebakan). Das Jahr wird nur gefragt, wenn es gesichert ist (Wikipedia, Discogs, Presse); bei den meisten alten Stücken entfällt die Jahresfrage.
- 🎨 **Draw Clash** (neu, wie Montagsmaler/skribbl): Reihum zeichnet jeder ein Wort (Wahl aus 3), die anderen raten im Ratefeld auf Deutsch oder Türkisch. Die Striche werden live übertragen, alle 5 Sekunden wird ein Buchstabe aufgedeckt (einer bleibt verdeckt), fast richtige Tipps sieht nur der Ratende. 161 gut zeichenbare Begriffe in 8 Kategorien. Punkte nach Tempo, der Zeichner punktet, wenn viele es erraten.

- 🔤 **Word Clash** (neu, wie „Kelime Oyunu“): Definition lösen, von 4 bis 10 Buchstaben. Jeder kann für sich Buchstaben nehmen („Harf alayım“), jeder Buchstabe und jeder falsche Tipp kostet 100; die anderen sehen live, wer wie viele genommen hat, aber nicht welche; richtig = 100 pro noch verdecktem Buchstaben, der Schnellste +100. Wörter auf Türkisch oder Deutsch (je 84), das Wort kennt nur der Host.

- 🏷️ **Price Clash** (neu): Was kostet das? 119 echte, recherchierte Preise aus Deutschland in 7 Kategorien (Supermarkt & Alltag, Haushalt & Möbel, Technik, Werkzeug & Material, Autos, Haus & Wohnen, Luxus). Schätzen per Regler oder Zahl, strengere Wertung als beim Schätzen (20 % daneben ≈ 800, doppelt so teuer ≈ 250), Volltreffer bis 5 %.

- 🎤 **Mimic Clash** (neu, Sing-Spiel): Reihum singt einer den Refrain eines Songs (alle Songs aus Hit Clash), live oder per Sprachaufnahme bis 30 s. Der Sänger kann den Ausschnitt vorher mit Start/Stopp anhören, beim Aufnehmen stoppt die Musik. Aufnahmen lassen sich in der Runde, am Spielende und danach in der Lobby herunterladen, bis die Seite neu geladen wird oder die nächste Partie beginnt; sie liegen nur im Speicher der Geräte. Bei den Zuhörern läuft die Melodie ohne Gesang (Karaoke-Filter im Browser). Nicht raten, sondern bewerten: 1 bis 5 Sterne, Punkte = Schnitt × 200. Standard ist nur Musik; auf Wunsch auch „Memes & Szenen“ (29 deutsche, 26 türkische, 19 internationale samt Anime; nur gesprochene Szenen von 10 bis 20 Sekunden) zum Nachspielen: Jeder startet das YouTube-Video selbst im offiziellen Player oder per Link, nichts wird heruntergeladen.
- 🦐 **Tiefgang** (neu): aus dem Spiel Tiefgang / Derin Dalış. Alle bekommen dieselbe Aufgabe („Nenne eine Hunderasse“) und tippen geheim bis zu 12 Antworten. Je seltener, desto mehr Punkte (6 Stufen von 10 bis 100); hatte noch jemand dieselbe Antwort, wird geteilt. Rund 280 Fragen auf Deutsch oder Türkisch in 7 Themen (Alltag & Natur, Wörter & Sprache, Film & Serie, Sport, Erdkunde, Musik & Stars, Essen & Trinken); die Seltenheitsstufen der neuen Fragen sind geschätzt, Wertung beste oder alle Antworten.
- 👁️ **Sense Clash** (neu): 16 Sinnestests für alle gleichzeitig: Gelbanteil, Farbgedächtnis, Tonsuche, Lampendauer, Wo lag es?, Balance, Bild gerade hängen, Çay einschenken, Dolmuş im Tunnel, Fadenlänge, Takt halten, Pizza teilen, Schafe schätzen, Melonengröße, Balllandung, Strich hinter der Wand. Alle bekommen dieselbe Aufgabe, in der Auflösung liegen alle Schätzungen nebeneinander. Bis 1000 Punkte pro Runde nach Genauigkeit, Tests einzeln an- und abwählbar.
- 🙈 **Hide Clash** (neu): Alle verstecken gleichzeitig dieselbe weiße Figur im selben Bild (10 Motive, jedes Mal neu erzeugt): Platz wählen, Farben aus dem Bild aufnehmen, anmalen. Danach suchen alle gleichzeitig. Bis 600 Punkte fürs Finden, bis 500 fürs Nicht-gefunden-Werden. In der Suche gibt es keine Hinweise, eine perfekt bemalte Figur kann also unentdeckt bleiben.
- 💣 **Bomb Clash** (neu, Koop): Reihum sieht einer die Bombe, die anderen haben verteilte Seiten der Anleitung. 6 Modularten (Tasten, Schalter, Drehknopf, Minenfeld, Bestellung, Gesicht), Bombe und Anleitung werden jedes Mal neu ausgewürfelt. 3 Fehler oder Zeit abgelaufen = Bumm. Punkte zählen fürs ganze Team. Am besten mit Sprachchat. Inaktive Spieler werden hier erst nach 10 Minuten entfernt, weil Helfer nur vorlesen.
- 🖼️ **Bluff Clash** (neu, 3 bis 10 Spieler): Museum der falschen Titel. Alle malen gleichzeitig einen geheimen, schrägen Titel, dann hängt ein Bild nach dem anderen an der Wand: Titel erfinden, den echten suchen, Auflösung. Am Ende Lieblingsbild und Galerie zum Speichern. Titel: `src/bluff/prompts.js`, Spiel: `src/bluff.js`.
- 🐺 **Werwolf** (4 bis 10 Spieler): das alte Gesellschaftsspiel mit einstellbar 1 bis 3 Werwölfen (2 ab 6, 3 ab 8 Spielern). Nachts tippen alle gleichzeitig: Wölfe ein Opfer, Seherin eine Prüfung, alle anderen einen Verdacht. Danach Hexe, Morgen, Diskussion, Abstimmung. Seherin, Hexe und Jäger einzeln an- und abwählbar, erste Nacht friedlich oder mit Opfer. Rollen gehen nur einzeln an die Spieler. Der Chat ist nachts nur für die Wölfe offen, Ausgeschiedene schreiben nur untereinander. Wer länger als 1 Minute offline ist, scheidet aus; inaktive Spieler werden hier erst nach 10 Minuten entfernt.
- 🏁 **Spiel beenden**: Der Host kann jedes laufende Spiel beenden (Knopf oben bzw. im Spieler-Menü 👥). Alle kommen zurück in die Lobby, Raum und Spieler bleiben.

Das Spiel wählt man auf der Startseite; der Host kann es in der Lobby auch umstellen.

## Schnellstart für heute Abend

**Variante A: Datei verschicken (am schnellsten)**

1. `index.html` herunterladen und an alle schicken (Discord, WhatsApp, …).
2. Jeder öffnet die Datei per Doppelklick in Chrome, Edge oder Firefox.
3. Einer klickt auf **Raum erstellen** und sagt den 5-stelligen Code an.
4. Alle anderen geben den Code ein und klicken auf **Beitreten**.
5. Host wählt Runden, Zeit und Kategorie und startet.

**Variante B: als Webseite (dann gibt es auch einen Einladungslink)**

Die Datei `index.html` auf einen beliebigen statischen Hoster legen, z. B. GitHub Pages
(Repo öffentlich machen → Settings → Pages → Branch auswählen → Save).
Der Host kann dann in der Lobby einen Link kopieren, der den Raumcode schon enthält.
In der Lobby und im laufenden Spiel (Knopf 👥 oben) kann der Host Spieler entfernen; wer vom Host entfernt wurde, kommt in diesen Raum nicht wieder rein. Wer im Spiel 1 Minute lang nichts tippt oder klickt, bekommt nach 40 s eine Warnung und wird nach 60 s automatisch entfernt; er kann mit einem Tipp sofort wieder beitreten und behält seine Punkte.

Internet wird in beiden Fällen gebraucht (für den kostenlosen PeerJS-Vermittlungsserver).

## Spielmodi

- 📏 **Schätzen**: Wie hoch, lang oder weit ist das? Antwort per logarithmischem Regler oder exakter Eingabe mit Einheit.
- ⚖️ **Größenvergleich**: Eine blaue Referenz-Silhouette steht neben einer roten. Skaliere die rote (Regler, Mausrad, Ziehen oder +/−), bis das Größenverhältnis stimmt.
- 🎲 **Mix**: abwechselnd beides.
- 🔢 **Zahlen**: Mengen statt Größen schätzen, z. B. Weltbevölkerung, Rekord-Ablösen, Instagram-Follower, Karriere-Tore oder Knochen im Körper. Rund 530 Fragen in 8 Kategorien (Deutschland & Türkei, Türkische Serien, Türkisches Essen, Welt & Länder, Geld & Preise, Sport in Zahlen, Internet & Medien, Körper & Wissen). Regler oder exakte Eingabe mit Tsd./Mio./Mrd./Bio., Wertung wie beim Größenschätzen.
- 🧩 **Erraten** (wie PopSauce auf jklm.fun): Ein Markenlogo, eine Automarke, ein Fußballwappen (ohne Vereinsnamen) oder eine Flagge erscheint, alle tippen den Namen ein. Bei „Türkische Serien“ (über 160 Serien von Kaynanalar bis Yalı Çapkını) decken sich stattdessen drei Hinweise nacheinander auf, von schwer bis leicht: Wer die Serie schon am ersten Hinweis erkennt, holt die meisten Punkte. Genauso funktionieren „Sehenswürdigkeiten Welt“ (68 Orte) und „Sehenswürdigkeiten Türkei“ (67 Orte), dort fast immer zusätzlich mit Foto. Bei „Welthits“ und „Türkische Lieder“ (je über 200 Lieder, Oldies bis heute) läuft der offizielle 30-Sekunden-Ausschnitt (über die iTunes-Suche, im Browser des Hosts geladen) und alle wählen aus 4 Antworten, nur ein Versuch. Deutsch und Türkisch werden akzeptiert, kleine Tippfehler auch, Versuche sind unbegrenzt. Falsche Versuche sieht jeder im Chat. Wer zuerst richtig tippt, bekommt die meisten Punkte (500 bis 1000 je nach Tempo, Schnellster +100). Ab der Hälfte der Zeit gibt es einen Buchstaben-Tipp, und wer fast richtig liegt, sieht privat „Ganz nah dran!“.

Kategorien sind in jedem Modus mehrfach wählbar (z. B. nur Sport und Weltall); „Alles gemischt“ nimmt alle.

## Regeln

- Alle sehen gleichzeitig dieselbe Frage.
- Punkte nach Genauigkeit, bis zu **1000**: Faktor 2 daneben ≈ 700, Faktor 10 daneben = 0.
- 🎯 **Volltreffer** (max. 5 % daneben): +150
- 👑 **Bester der Runde**: +100
- 🃏 **Alles-oder-nichts-Joker** (1× pro Spiel): mindestens 700 Grundpunkte = doppelte Punkte, sonst 0.
- Wer nicht rechtzeitig festlegt, bekommt den zuletzt eingestellten Wert gewertet.
- Emoji-Reaktionen fliegen live über alle Bildschirme, jede mit eigenem Sound. Nach 10 Emojis in kurzer Zeit gibt es 10 Sekunden Pause.
- 💬 Chat im Spiel. Beim Erraten blockiert der Chat Nachrichten, die die Lösung verraten.
- 🚫 **Bann**: In den ersten Sekunden jeder Runde kann man einen Mitspieler bannen, der die Runde dann aussetzt (pro 5 Runden 1×). ⭐ Jede 5. Runde zählt doppelt. 🔥 Ab 3 starken Runden in Folge gibt es Serienbonus (+50, +100 … bis +200). Beides lässt sich in der Lobby abschalten.
- 🎬 **Serien & Filme** (Modus Erraten): Türkische Serien & Filme (198 Serien, 54 Kinofilme von Yeşilçam bis heute) und neu Internationale Serien & Filme (50 Serien, 60 Filme aus den Top-Listen). Es gibt das Poster, 3 Hinweise nach und nach und 4 Antworten. Ohne Schlüssel kommt das Poster von TVmaze (Serien), aus dem Wikipedia-Artikel oder von iTunes; während der Frage ist nur die Bildmitte zu sehen (Titel und Namen stehen oben und unten), in der Auflösung das ganze Poster. Mit einem kostenlosen TMDB-API-Schlüssel, den der Host in der Lobby einträgt (er bleibt nur in seinem Browser), gibt es für viele Titel Poster ganz ohne Schrift. Die Song-Ausschnitte kommen von der iTunes-Suche, ersatzweise von Deezer.
- 🕵️ **Spy Clash** (neu, viertes Spiel, ab 3 Spielern): Alle kennen das geheime Wort, nur der Spion nicht. Reihum Hinweise geben, abstimmen, den Spion entlarven. Der Spion sieht weder Wort noch Kategorie, nur einen einzigen vagen Hinweis, und tippt das Wort selbst ein (jederzeit, nach der Enttarnung mit letzter Chance). Einstellbar sind 1 bis 3 Spione (2 ab 5, 3 ab 7 Spielern): Sie kennen einander, gewinnen gemeinsam, einen zu erwischen reicht. Rund 220 Begriffe auf Deutsch und Türkisch in 6 Kategorien, Hinweise und Chat-Nachrichten mit dem Wort werden gesperrt.
- ⚡ **Reflex Clash** (drittes Spiel): 12 Party-Minispiele für Reaktion und Zeitgefühl (Blind-Stopp, Ampel-Reflex, Zielscheiben, Farbfalle, Such den Unterschied, Kopfrechnen-Blitz, Tipp-Marathon, neu: Zahlenjagd, Pfeilsturm, Größte Zahl, Blitzblick, Farbgedächtnis). Gewertet wird auf die Hundertstel genau auf einer durchgehenden Skala; Rundensieger ist nur der genau Beste. Jedes Handy misst die Zeit selbst, also fair auch bei langsamem Netz.
- 👀 **Augenmaß** (Kategorie im Zahlen-Modus): echte Fotos von Wikimedia Commons, geschätzt wird eine belegte Anzahl (Glasscheiben der Louvre-Pyramide, Autos in einem AutoTurm, Säulen der Basilika-Zisterne …). In der Auflösung führt ein Link zur Bildquelle mit Urheber und Lizenz.
- 👥 **Team-Modus** (2 bis 4 Teams, in beiden Spielen): Teams wählen oder mischen lassen, Teamwertung = Durchschnitt der Mitglieder, Teamkollegen kann man nicht bannen.
- Bei mehreren gewählten Kategorien wechseln sich die Kategorien reihum ab, nie zweimal dieselbe direkt hintereinander.
- Am Ende: Podium, Scharfschützen-, Fehlschuss- und Rundenkönig-Award.

Rund 1400 Schätzfragen in 10 Kategorien, mit Schwerpunkt Deutschland und Türkei (Bauwerke, Strecken, Fußballer, Promis, Geld und Alltag aus beiden Ländern): Bauwerke, Technik & Verkehr, Natur & Landschaft, Menschen & Rekorde, Sport, Türkisches Essen, Alltag, Weltall, Geografie & Entfernungen, Popkultur & Games. Alle Fragen gibt es auf Deutsch und Türkisch (jeder Spieler wählt seine Sprache über die Flagge), mit kurzer Erklärung, was gemeint ist. Gefragt wird nur nach genau bestimmbaren Maßen: Bauwerke, Normen, Herstellerangaben, offizielle Regelmaße und benannte Rekorde.

## Gut zu wissen

- Der Host muss den Tab offen lassen. Schließt er ihn, endet das Spiel für alle.
- Lädt ein Mitspieler die Seite neu, kann er mit demselben Code wieder beitreten und behält seine Punkte.
- Sehr restriktive Netzwerke (Firmen- oder Uni-WLAN) können Peer-to-Peer blockieren. Dann hilft ein Handy-Hotspot.

## Entwicklung

Quellen liegen in `src/`. `node build.js` baut daraus die eigenständige `index.html`
(CSS, Fragen, Spiellogik und PeerJS werden eingebettet).

Fragen ergänzen: in `src/data/<kategorie>*.js`, eine Zeile pro Frage:
`[Maß, Emoji, Wert in Metern, Name DE, Frage DE, Fakt DE, Kontext DE, Name TR, Frage TR, Fakt TR, Kontext TR]`.
Maß: `h` Höhe, `l` Länge, `dia` Durchmesser, `x` nicht im Silhouettenvergleich. Neue Dateien in `src/data/` werden beim Build automatisch eingebunden.

Fragen für „Zahlen“ liegen in `src/num/` (Format siehe `src/num/_loader.js`), Inhalte für „Erraten“ in `src/quiz/` (Format siehe `src/quiz/_loader.js`).
Flaggen stammen aus [flag-icons](https://github.com/lipis/flag-icons) (MIT), Logos aus [Simple Icons](https://simpleicons.org) (CC0), Vereinswappen aus [football-logos](https://github.com/luukhopman/football-logos); Marken und Wappen gehören ihren Inhabern. Fotos der Sehenswürdigkeiten werden beim Spielen direkt von [Wikimedia Commons](https://commons.wikimedia.org) geladen (freie Lizenzen der jeweiligen Urheber; bei der Auflösung führt ein Klick aufs Foto zur Dateiseite mit Urheber und Lizenz).

Geo Clash: Street-View-Standorte aus [WorldGuessr](https://github.com/codergautam/worldguessr) (Stand unter MIT-Lizenz, © 2024 Gautam Anand, Lizenztext in `src/geo/spots.js`); die Panoramen werden direkt von Google Street View eingebettet. Karte mit [Leaflet](https://leafletjs.com) (BSD-2-Clause), Kartenkacheln © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende über openstreetmap.de (deutsche Beschriftung) und Esri Light Gray Canvas (ohne Schrift, mit eigenen türkischen bzw. deutschen Ländernamen). Ländernamen und -mittelpunkte aus [mledoze/countries](https://github.com/mledoze/countries) (ODbL 1.0).

Optional eigener PeerServer (z. B. im LAN): `index.html?ps=host:port`.
