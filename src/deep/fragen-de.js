// Deutsche Fragen. Je Frage 6 Zeilen: Plankton / Zu schlau / Schwarm / Selten / Tiefsee / Volltreffer.
// Gleichwertige Schreibweisen mit "=" trennen. Kürzel: g Allgemein, w Wörter, f Film, s Sport, e Erdkunde.
window.FRAGEN = window.FRAGEN || {};
FRAGEN.de = [];
{
const Q = (id, tag, frage, sets) => FRAGEN.de.push({ id, tag, frage, sets });

Q('obst','g','Nenne eine Frucht, die man essen kann',`Apfel,Banane,Erdbeere,Orange=Apfelsine
Drachenfrucht=Pitahaya=Pitaya,Mango,Granatapfel
Birne,Kirsche,Traube=Weintraube,Kiwi,Ananas,Zitrone,Melone=Wassermelone,Pfirsich,Himbeere,Pflaume=Zwetschge=Zwetschke,Blaubeere=Heidelbeere,Mandarine=Clementine,Limette,Aprikose=Marille,Brombeere,Johannisbeere,Nektarine
Grapefruit=Pampelmuse,Kokosnuss,Papaya,Maracuja=Passionsfrucht,Feige,Dattel,Stachelbeere,Litschi=Lychee,Quitte,Kaki=Sharon,Mirabelle,Honigmelone,Preiselbeere,Holunderbeere,Avocado,Olive,Cranberry=Moosbeere,Physalis,Sternfrucht=Karambole
Kumquat,Guave,Rambutan,Mangostan=Mangostane,Durian=Stinkfrucht=Zibetfrucht,Jackfrucht,Tamarillo=Baumtomate,Pomelo,Sanddorn,Hagebutte,Schlehe,Maulbeere,Kaktusfeige,Longan,Vogelbeere,Kornelkirsche,Reneklode=Reineclaude,Cherimoya=Rahmapfel,Berberitze,Felsenbirne,Aronia=Apfelbeere,Salak=Schlangenfrucht,Tamarinde,Bergamotte,Yuzu,Kochbanane,Acerola
Mispel`);

Q('gemuese','g','Nenne ein Gemüse',`Karotte=Möhre=Mohrrübe=Rübli,Gurke=Salatgurke,Tomate,Paprika
Aubergine=Melanzani,Brokkoli,Kürbis
Kartoffel=Erdapfel,Zwiebel,Salat=Kopfsalat,Spinat,Blumenkohl=Karfiol,Zucchini,Erbse,Bohne=Grüne Bohne,Mais,Kohlrabi,Lauch=Porree,Spargel,Radieschen,Sellerie,Knoblauch,Rosenkohl,Rotkohl=Blaukraut
Rote Bete=Rote Rübe=Randen,Weißkohl,Wirsing,Grünkohl,Süßkartoffel,Fenchel,Rettich,Mangold,Chinakohl,Artischocke,Chili=Peperoni,Pastinake,Chicorée,Rucola,Linse,Feldsalat,Ingwer,Eisbergsalat,Rübe=Steckrübe,Frühlingszwiebel,Endivie,Schalotte
Schwarzwurzel,Topinambur,Pak Choi=Pak Choy,Okra,Petersilienwurzel,Radicchio,Spitzkohl,Bärlauch,Stangensellerie=Staudensellerie,Romanesco,Meerrettich=Kren,Teltower Rübchen,Maniok,Süßlupine,Brunnenkresse,Portulak,Bambussprosse,Stielmus,Puntarelle,Kichererbse,Edamame,Spitzpaprika,Cardy=Kardone,Yams=Yamswurzel,Taro
Haferwurzel`);

Q('bad','g','Nenne etwas, das man im Badezimmer findet',`Toilette=Klo=WC,Dusche,Waschbecken,Spiegel,Zahnbürste
Klobürste=Toilettenbürste,Quietscheente=Badeente,Fön=Föhn=Haartrockner
Badewanne=Wanne,Handtuch,Seife,Zahnpasta=Zahncreme,Shampoo,Toilettenpapier=Klopapier,Wasserhahn,Duschgel,Bürste=Haarbürste,Kamm,Rasierer,Waschmaschine,Duschvorhang,Waage
Badematte=Badvorleger=Badteppich,Deo=Deodorant,Waschlappen,Mundwasser=Mundspülung,Zahnseide,Fliese=Kachel,Creme,Conditioner=Spülung,Abfluss,Wattestäbchen=Q-Tip,Parfüm=Parfum,Bademantel,Schminke=Make-up,Duschkopf,Heizung=Handtuchheizung,Schwamm,Rasierschaum,Seifenspender,Nagelschere,Pinzette,Wattepad=Abschminkpad,Mülleimer,Wäschekorb,Haargel
Nagelfeile,Bimsstein,Zahnputzbecher,Bidet,Seifenschale,Pümpel=Saugglocke=Pömpel,Lockenstab,Glätteisen,Badesalz,Badebombe,Badeschaum,Haarspray,Haargummi,Haarklammer,Lüfter=Lüftung,Pflaster,Thermometer,Zungenschaber=Zungenreiniger,Nagelknipser,Spülkasten,Abzieher=Duschabzieher,Klorollenhalter=Toilettenpapierhalter,Rasierpinsel,Lippenstift,Haarnetz,Munddusche,Wimpernzange,Tampon,Aftershave,Nagellack,Duschhocker,Fugensilikon=Silikonfuge=Silikon
Siphon=Geruchsverschluss`);

Q('instrument','g','Nenne ein Musikinstrument',`Gitarre,Klavier=Flügel=Piano,Geige=Violine,Schlagzeug
Triangel,Ukulele,Dudelsack=Sackpfeife
Trompete,Flöte=Blockflöte,Bass=E-Bass=Bassgitarre,Saxophon=Saxofon,Cello=Violoncello,Harfe,Trommel,Keyboard,Mundharmonika,Akkordeon=Ziehharmonika=Schifferklavier,Posaune,Klarinette,Tuba,Querflöte,Orgel,Xylophon=Xylofon
Kontrabass,Oboe,Fagott,Pauke,Horn=Waldhorn,Banjo,Bratsche=Viola,Tamburin=Schellenkranz,Cembalo,Panflöte,Laute,Rassel,Mandoline,Zither,Synthesizer,Alphorn,Glockenspiel,Becken,Bongo=Bongos,Cajon,Vuvuzela,Kastagnetten,Saz=Baglama
Gong,Djembe,Didgeridoo,Sitar,Theremin,Balalaika,Marimba=Marimbaphon,Vibraphon,Leier,Drehleier,Maultrommel,Piccolo=Piccoloflöte,Englischhorn,Hackbrett,Harmonium,Fanfare,Kuhglocke,Maracas=Rumbakugeln,Celesta,Ocarina=Okarina,Bandoneon,Spinett,Oud,Ney,Melodica,Kalimba,Schalmei,Flügelhorn,Kazoo,Koto,Steeldrum,Cornet=Kornett,Euphonium,Handpan=Hang,Gambe=Viola da Gamba,Shamisen,Darbuka
Glasharmonika`);

Q('uniform','g','Nenne einen Beruf, bei dem man eine Uniform oder typische Arbeitskleidung trägt',`Polizist=Polizistin=Polizei,Arzt=Ärztin,Feuerwehrmann=Feuerwehrfrau=Feuerwehr,Soldat=Soldatin
Stewardess=Flugbegleiter=Flugbegleiterin,Pilot=Pilotin,Schornsteinfeger=Kaminkehrer=Schornsteinfegerin
Koch=Köchin,Krankenschwester=Krankenpfleger=Pfleger=Pflegekraft,Bäcker=Bäckerin,Richter=Richterin,Postbote=Briefträger=Postbotin,Müllmann=Müllwerker,Kellner=Kellnerin,Sanitäter=Rettungssanitäter=Notfallsanitäter,Bauarbeiter,Handwerker,Metzger=Fleischer=Schlachter,Chirurg=Chirurgin
Zahnarzt=Zahnärztin,Priester=Pfarrer,Mechaniker=Mechatroniker=Automechaniker,Matrose=Seemann,Schaffner=Zugbegleiter,Security=Türsteher=Sicherheitsdienst,Anwalt=Rechtsanwältin=Rechtsanwalt,Maler=Malerin=Lackierer,Apotheker=Apothekerin,Schiedsrichter,Kapitän,Astronaut=Astronautin,Nonne,Mönch,Imam,Zimmermann=Zimmerer,Laborant=Chemiker,Taucher,Rennfahrer,Fußballer,Hotelpage=Page,Butler,Zöllner=Zollbeamter,Justizvollzugsbeamter=Gefängniswärter
Imker=Imkerin,Schweißer,Bergmann=Bergarbeiter,Hebamme,Tierarzt=Tierärztin,Fechter,Dachdecker,Jockey,Rettungsschwimmer=Bademeister,Gardist=Wachsoldat,Förster=Jäger,Clown,Tatortreiniger,Kosmetikerin,Optiker,Lokführer,Busfahrer,Bestatter,Maurer,Schmied,Schiffskoch,Lotse,Konditor,Barista,Straßenbauer,Zirkusdirektor,Torero=Stierkämpfer,Cheerleader,Concierge=Portier,Croupier,Fleischbeschauer,Dirigent,Gärtner
Kunstschmied`);

Q('meer','g','Nenne ein Tier, das im Meer lebt',`Hai,Delfin=Delphin,Wal,Fisch
Seepferdchen,Oktopus=Krake=Tintenfisch,Clownfisch
Qualle,Krebs=Krabbe,Seestern,Robbe=Seehund,Thunfisch,Schildkröte=Meeresschildkröte,Lachs,Orca=Schwertwal,Blauwal,Hummer,Muschel,Rochen=Manta=Mantarochen,Garnele=Shrimp,Hering
Pinguin,Seeigel,Aal,Dorsch=Kabeljau,Makrele,Walross,Schwertfisch,Koralle,Pottwal,Languste,Scholle,Seelöwe,Kalmar,Sardine,Auster,Weißer Hai,Hammerhai,Muräne,Krill,Buckelwal,Kugelfisch,Steinbutt,Seeotter,Doktorfisch,Sardelle=Anchovis,Seegurke,Walhai
Narwal,Seekuh=Manati=Dugong,Anglerfisch=Seeteufel,Barrakuda,Heilbutt,Seezunge,Nautilus=Perlboot,Seeanemone,Schwamm,Einsiedlerkrebs,Beluga,Schweinswal,Mondfisch,Rotfeuerfisch=Feuerfisch,Steinfisch,Zackenbarsch,Riesenkalmar,Napfschnecke,Seepocke,Fangschreckenkrebs,Tigerhai,Flunder,Dorade,Wolfsbarsch,Quastenflosser,Papageifisch,Drachenkopf,Portugiesische Galeere,Seeschlange,Pfeilschwanzkrebs,Fliegender Fisch,Stachelrochen,Sägefisch,Nacktschnecke,Riesenassel=Tiefseeassel,Seefeder,Neunauge,Koboldhai,Wattwurm,Meerechse,Butterfisch
Vampirtintenfisch`);

Q('vogel','g','Nenne eine Vogelart',`Adler=Seeadler=Steinadler,Taube,Spatz=Sperling,Papagei,Amsel
Pinguin,Eisvogel,Kolibri
Ente=Stockente,Huhn=Hahn=Henne,Eule,Storch,Specht,Meise=Kohlmeise=Blaumeise,Rabe,Krähe,Schwan,Gans,Möwe,Falke,Flamingo,Strauß,Schwalbe,Rotkehlchen,Elster,Bussard,Pfau,Kuckuck
Geier,Fasan,Uhu,Kanarienvogel,Wellensittich,Fink=Buchfink,Star,Reiher=Graureiher,Pelikan,Truthahn=Pute,Kranich,Habicht,Lerche,Nachtigall,Dohle,Kakadu,Wachtel,Zaunkönig,Drossel,Ara,Tukan,Emu,Rebhuhn,Kormoran,Milan=Rotmilan,Mauersegler,Eichelhäher,Albatros,Bachstelze,Kleiber,Sperber,Stieglitz=Distelfink
Kiebitz,Wiedehopf,Pirol,Dompfaff=Gimpel,Kiwi,Nandu,Kondor,Zeisig,Auerhahn=Auerhuhn,Papageientaucher,Blässhuhn,Haubentaucher,Austernfischer,Marabu,Ibis,Löffler,Rohrdommel,Basstölpel=Tölpel,Seidenschwanz,Goldhähnchen,Kasuar,Neuntöter,Ziegenpicker,Turmfalke,Fischadler,Schnepfe,Seeschwalbe,Sekretär,Schuhschnabel,Perlhuhn,Beo,Lachender Hans=Kookaburra,Grasmücke,Zilpzalp,Bekassine,Wendehals,Eiderente,Trappe=Großtrappe,Birkhuhn,Nymphensittich,Leierschwanz,Bienenfresser,Girlitz,Ortolan,Ammer=Goldammer,Fregattvogel,Kakapo
Hoatzin`);

Q('insekt','g','Nenne ein Insekt',`Biene,Ameise,Fliege,Mücke=Schnake=Stechmücke,Schmetterling
Gottesanbeterin,Marienkäfer,Libelle
Wespe,Käfer,Hummel,Heuschrecke,Hornisse,Motte,Floh,Grille,Laus,Maikäfer,Kakerlake=Schabe,Grashüpfer,Hirschkäfer
Glühwürmchen=Leuchtkäfer,Termite,Ohrwurm=Ohrenkneifer,Bremse,Mistkäfer,Blattlaus,Wanze=Bettwanze,Zitronenfalter,Silberfischchen=Silberfisch,Schwalbenschwanz,Tagpfauenauge,Kartoffelkäfer,Borkenkäfer,Fruchtfliege=Obstfliege,Feuerwanze,Zikade,Moskito,Eintagsfliege,Admiral,Kohlweißling,Stubenfliege,Waldameise,Stabheuschrecke=Stabschrecke
Wasserläufer,Skarabäus,Florfliege,Schwebfliege,Mehlkäfer=Mehlwurm,Tsetsefliege=Tse-Tse-Fliege,Köcherfliege,Laufkäfer,Rosenkäfer,Nashornkäfer,Rüsselkäfer,Totenkopfschwärmer,Rückenschwimmer,Gelbrandkäfer,Feldgrille,Schnellkäfer,Marmorierte Baumwanze,Kleidermotte,Wollschweber,Bombardierkäfer,Ameisenlöwe,Kriebelmücke,Schlupfwespe,Gallwespe,Trauermücke,Holzwurm=Nagekäfer,Bockkäfer,Goliathkäfer,Blattschneiderameise,Kleiner Fuchs,Distelfalter,Zuckmücke,Wandelndes Blatt,Skorpionsfliege,Steinfliege,Junikäfer,Taubenschwänzchen,Staublaus,Blutströpfchen=Widderchen,Azurjungfer
Maulwurfsgrille`);

Q('hund','g','Nenne eine Hunderasse',`Schäferhund=Deutscher Schäferhund,Dackel=Teckel,Labrador,Pudel,Golden Retriever=Retriever
Shiba=Shiba Inu,Mops,Corgi
Husky=Siberian Husky,Chihuahua,Beagle,Dalmatiner,Bulldogge=Englische Bulldogge,Rottweiler,Boxer,Dobermann,Border Collie,Collie,Dogge=Deutsche Dogge,Bernhardiner,Französische Bulldogge,Australian Shepherd,Pitbull
Jack Russell Terrier=Jack Russell,Yorkshire Terrier=Yorkie,Malteser,Cocker Spaniel=Spaniel,Schnauzer=Riesenschnauzer=Zwergschnauzer,Spitz,Malinois=Belgischer Schäferhund,Windhund=Greyhound,Bullterrier,Neufundländer,Berner Sennenhund,Akita=Akita Inu,Kangal,Rhodesian Ridgeback=Ridgeback,Weimaraner,Terrier,Irish Setter=Setter,Shih Tzu,Pinscher=Zwergpinscher,Chow-Chow=Chow Chow,Bichon Frisé,Havaneser,West Highland Terrier=Westie,Zwergspitz=Pomeranian
Leonberger,Basset=Basset Hound,Hovawart,Pekinese,Afghane=Afghanischer Windhund,Samojede,Papillon,Vizsla=Magyar Vizsla,Bobtail,Mastiff,Bullmastiff,Airedale Terrier,Barsoi,Saluki,Whippet,Foxterrier,Bluthund=Bloodhound,Eurasier,Pointer,Deutsch Kurzhaar,Kleiner Münsterländer=Münsterländer,Irischer Wolfshund,Staffordshire Terrier=Amstaff,Cane Corso,Alaskan Malamute=Malamute,Puli,Komondor,Briard,Lhasa Apso,Shar-Pei=Shar Pei,Cairn Terrier,Coton de Tuléar,Entlebucher Sennenhund,Boston Terrier,Kuvasz,Basenji,Sheltie,Lagotto Romagnolo,Podenco,Deutsch Drahthaar,Affenpinscher
Xoloitzcuintle`);

Q('baum','g','Nenne eine Baumart',`Eiche,Tanne,Birke,Buche=Rotbuche
Trauerweide=Weide,Mammutbaum=Sequoia,Ginkgo=Ginko
Fichte,Ahorn,Kastanie=Rosskastanie,Linde,Kiefer=Föhre,Apfelbaum,Kirschbaum,Palme,Pappel,Esche,Birnbaum
Lärche,Ulme,Erle,Eibe,Platane,Walnuss=Walnussbaum=Nussbaum,Hainbuche=Weißbuche,Akazie,Zeder,Zypresse,Olivenbaum=Ölbaum,Pinie,Eukalyptus,Haselnuss=Hasel,Zirbe=Arve=Zirbelkiefer,Robinie,Pflaumenbaum,Zitronenbaum,Mangobaum,Feigenbaum,Kokospalme,Magnolie,Espe=Zitterpappel,Eberesche=Vogelbeerbaum,Douglasie
Affenbrotbaum=Baobab,Mahagoni,Teak,Ebenholz=Ebenholzbaum,Wacholder,Stechpalme=Ilex,Speierling,Elsbeere,Holunder,Maulbeerbaum,Lorbeer=Lorbeerbaum,Araukarie=Affenschwanzbaum,Tulpenbaum,Trompetenbaum,Amberbaum,Judasbaum,Mandelbaum,Quittenbaum,Balsabaum=Balsa,Drachenbaum,Kautschukbaum=Gummibaum,Götterbaum,Lebensbaum=Thuja,Hemlocktanne=Hemlock,Mangrove,Mispelbaum=Mispel,Tamariske,Banyan,Sumpfzypresse,Traubenkirsche,Weißdorn,Johannisbrotbaum,Kapokbaum,Dattelpalme
Taschentuchbaum`);

Q('blume','g','Nenne eine Blume',`Rose,Tulpe,Sonnenblume,Gänseblümchen
Orchidee,Lavendel,Vergissmeinnicht
Nelke,Lilie,Narzisse=Osterglocke,Löwenzahn=Pusteblume,Veilchen,Krokus,Schneeglöckchen,Mohn=Klatschmohn=Mohnblume,Kornblume,Margerite,Hortensie,Dahlie
Geranie,Chrysantheme,Hyazinthe,Pfingstrose,Stiefmütterchen,Maiglöckchen,Ringelblume=Calendula,Aster,Gerbera,Primel=Schlüsselblume,Edelweiß,Hibiskus,Enzian,Iris=Schwertlilie,Anemone=Buschwindröschen,Jasmin,Distel,Kamille,Gladiole,Begonie,Petunie,Fuchsie,Seerose,Glockenblume,Lotus,Alpenveilchen=Cyclamen,Butterblume=Hahnenfuß,Weihnachtsstern
Ranunkel,Rittersporn,Fingerhut,Akelei,Lupine,Phlox=Flammenblume,Christrose,Storchschnabel,Herbstzeitlose,Studentenblume=Tagetes,Männertreu=Lobelie,Bartnelke,Löwenmäulchen,Amaryllis,Kapuzinerkresse,Strelitzie=Paradiesvogelblume,Stockrose,Tränendes Herz,Küchenschelle=Kuhschelle,Adonisröschen,Zinnie,Winterling,Eisenhut,Immergrün,Wicke,Verbene=Eisenkraut,Prachtkerze,Sonnenhut=Echinacea,Schachblume=Schachbrettblume,Schafgarbe,Leberblümchen,Fleißiges Lieschen,Trollblume,Calla,Kamelie,Freesie,Protea,Sumpfdotterblume
Teufelskralle`);

Q('gewuerz','g','Nenne ein Gewürz oder Küchenkraut',`Salz,Pfeffer,Paprika=Paprikapulver,Basilikum
Safran,Zimt,Kurkuma
Oregano,Petersilie,Schnittlauch,Curry=Currypulver,Chili=Chilipulver,Rosmarin,Thymian,Muskat=Muskatnuss,Knoblauch=Knoblauchpulver,Dill,Vanille,Kümmel,Ingwer
Koriander,Minze=Pfefferminze,Majoran,Lorbeer=Lorbeerblatt,Nelke=Gewürznelke,Salbei,Kreuzkümmel=Cumin,Kardamom,Anis,Senfkörner=Senf=Senfsaat,Kresse,Estragon,Bohnenkraut,Wacholder=Wacholderbeere,Sternanis,Cayennepfeffer,Zitronengras,Bärlauch,Fenchel=Fenchelsamen,Sesam,Liebstöckel=Maggikraut,Kerbel
Bockshornklee,Sumach=Sumak,Schwarzkümmel,Piment=Nelkenpfeffer,Beifuß,Ysop,Borretsch=Gurkenkraut,Garam Masala,Ras el Hanout,Zatar,Kaffirlimette=Kaffirlimettenblatt,Asant=Asafoetida,Mohn,Macis=Muskatblüte,Szechuanpfeffer=Sichuanpfeffer,Tonkabohne,Pimpinelle,Zitronenmelisse=Melisse,Sauerampfer,Galgant,Curryblatt,Weinraute,Waldmeister,Wasabi,Brennnessel,Annatto,Rosa Pfeffer,Fünf-Gewürze-Pulver,Lavendel,Shiso,Berbere,Stevia
Paradieskörner=Paradieskorn`);

Q('kaese','g','Nenne eine Käsesorte',`Gouda,Mozzarella,Emmentaler,Camembert
Parmesan=Parmigiano,Halloumi,Feta
Edamer,Cheddar,Brie,Bergkäse,Frischkäse,Tilsiter,Leerdammer,Ricotta,Harzer=Harzer Käse=Harzer Roller,Gorgonzola,Mascarpone,Butterkäse,Schafskäse,Ziegenkäse,Raclette=Raclettekäse
Appenzeller,Gruyère=Greyerzer,Limburger,Roquefort,Manchego,Pecorino,Hüttenkäse,Burrata,Blauschimmelkäse=Blauschimmel,Provolone,Schmelzkäse,Handkäse=Handkäs,Grana Padano,Maasdamer,Havarti,Obatzda,Münster=Munster,Romadur,Quark,Allgäuer
Tête de Moine,Taleggio,Pecorino Romano,Stilton,Reblochon,Vacherin,Époisses,Comté,Scamorza,Cambozola,Steinbuscher,Esrom,Morbier,Beaufort,Asiago,Weißlacker,Red Leicester,Colby,Monterey Jack,Brillat-Savarin,Sbrinz,Fontina,Chaource,Pont-l'Évêque,Saint Agur,Caciocavallo,Bavaria Blu,Paneer,Brunost=Braunkäse,Wensleydale,Livarot,Danablu,Jarlsberg,Schabziger,Kaschkawal=Kashkaval,Etorki,Kochkäse,Kaşar=Kaschar,Queso Fresco,Provola
Milbenkäse=Würchwitzer Milbenkäse`);

Q('gebaeck','g','Nenne einen Kuchen, eine Torte oder ein süßes Gebäck',`Apfelkuchen,Käsekuchen,Schokokuchen=Schokoladenkuchen,Schwarzwälder Kirschtorte
Tiramisu,Macaron,Franzbrötchen
Marmorkuchen,Croissant,Donut,Muffin,Brownie,Berliner=Krapfen=Pfannkuchen,Keks=Plätzchen,Waffel,Streuselkuchen,Zitronenkuchen,Erdbeerkuchen,Cookie,Sachertorte,Cupcake,Lebkuchen,Stollen=Christstollen
Bienenstich,Donauwelle,Apfelstrudel=Strudel,Cheesecake,Schokocroissant,Zimtschnecke,Baumkuchen,Pflaumenkuchen=Zwetschgenkuchen,Amerikaner,Eclair,Kirschkuchen,Baklava,Nussecke,Windbeutel,Möhrenkuchen=Karottenkuchen,Gugelhupf,Mohnkuchen,Zupfkuchen=Russischer Zupfkuchen,Spritzgebäck,Vanillekipferl,Zimtstern,Schweineohr,Puddingbrezel,Nusskuchen,Kalter Hund,Rhabarberkuchen,Butterkuchen
Frankfurter Kranz,Schneckennudel,Linzer Torte,Spekulatius,Makrone=Kokosmakrone,Spritzkuchen,Prinzregententorte,Herrentorte,Kaiserschmarrn,Engelsauge,Florentiner,Biskuitrolle,Rumkugel,Puffer,Buchtel=Rohrnudel,Mohnschnecke,Käsesahnetorte=Käsesahne,Eierschecke=Dresdner Eierschecke,Springerle,Printe=Aachener Printe,Quarkbällchen,Petit Four,Granatsplitter,Cannoli,Panettone,Mutzen=Mutzenmandeln,Agnes-Bernauer-Torte,Dominostein,Aprikosenkuchen,Fantakuchen,Maulwurfkuchen=Maulwurfstorte,Schichttorte,Profiterole,Madeleine,Bethmännchen,Liebesknochen,Whoopie Pie,Nonnenfürzle=Nonnenfurz,Heidesand,Schillerlocke
Punschkrapfen`);

Q('getraenk','g','Nenne ein Getränk',`Wasser=Mineralwasser,Cola=Coca-Cola,Kaffee,Bier,Tee
Bubble Tea,Matcha=Matcha Latte,Club-Mate=Mate=Matetee
Milch,Saft=Orangensaft=Apfelsaft,Wein=Rotwein=Weißwein,Limonade=Limo,Fanta,Sprite,Kakao=heiße Schokolade,Sekt=Champagner=Prosecco,Wodka,Eistee,Energydrink=Red Bull,Apfelschorle=Schorle,Espresso,Cappuccino,Whisky=Whiskey,Rum
Gin,Spezi=Mezzo Mix,Glühwein,Smoothie,Cocktail,Tonic Water=Tonic,Milchshake,Schnaps,Tequila,Latte Macchiato,Likör,Ayran,Radler=Alster,Kombucha,Eierlikör,Hugo,Aperol Spritz=Aperol,Ginger Ale,Bionade,Punsch,Buttermilch,Hafermilch,Traubensaft,Tomatensaft,Grüner Tee,Mojito,Bowle,Raki,Ouzo,Weizen=Weißbier=Hefeweizen,Bitter Lemon
Absinth,Grappa,Sake,Met,Cognac,Kefir,Molke,Sherry,Portwein,Kwas,Federweißer,Sangria,Cidre=Cider,Rooibos=Rooibostee,Horchata,Lassi,Malzbier,Almdudler,Rivella,Jägermeister,Wermut,Calvados,Kirschwasser,Pisco,Baileys,Caipirinha,Feuerzangenbowle,Pharisäer,Grog,Salep,Kölsch,Berliner Weiße,Chai,Ristretto,Holunderschorle,Kokoswasser,Flat White,Pimm's,Campari,Amaretto,Sambuca,Mirinda,Ovomaltine,Birnenmost=Most,Margarita,Negroni,Tschai,Fassbrause,Dr Pepper
Schwedenbitter`);

Q('werkzeug','g','Nenne ein Werkzeug',`Hammer,Schraubenzieher=Schraubendreher,Säge,Zange
Akkuschrauber,Wasserwaage,Axt=Beil
Bohrer=Bohrmaschine,Schraubenschlüssel,Feile,Meißel,Schaufel=Spaten,Schere,Pinsel,Maßband=Zollstock=Metermaß,Hobel,Kreissäge,Kettensäge,Stichsäge,Inbusschlüssel=Inbus
Schleifmaschine=Schleifer,Cuttermesser=Teppichmesser=Cutter,Spachtel,Kelle=Maurerkelle,Kneifzange=Beißzange,Rohrzange,Flex=Winkelschleifer,Brecheisen=Brechstange=Kuhfuß,Schraubstock,Schraubzwinge=Zwinge,Lötkolben,Ratsche=Knarre,Winkel,Spitzhacke,Rechen=Harke,Bohrhammer,Tacker,Vorschlaghammer,Wagenheber,Seitenschneider,Laubsäge,Bügelsäge,Schleifpapier,Heißklebepistole,Messschieber=Schieblehre,Presslufthammer,Amboss
Stemmeisen=Stechbeitel=Beitel,Oberfräse=Fräse,Raspel,Körner,Reißnadel,Drehmomentschlüssel,Nietzange,Fuchsschwanz,Gummihammer,Lot=Senklot,Bolzenschneider,Bandschleifer,Reibahle=Ahle,Abisolierzange,Crimpzange,Glasschneider,Fliesenschneider,Rohrschneider,Gewindeschneider,Kombizange,Ziehklinge,Drehbank,Storchschnabel,Handbohrer,Schlagschnur,Fäustel,Spannungsprüfer=Phasenprüfer,Multimeter,Kartuschenpistole,Sense,Sichel,Dechsel,Zirkel,Splintentreiber,Schlitzfräse,Schabhobel,Locheisen,Zentrierwinkel,Falzbein,Spitzzange,Gripzange,Engländer
Gehrungssäge=Gehrungslade`);

Q('kueche','g','Nenne ein Gerät oder Utensil aus der Küche',`Messer,Topf,Pfanne,Herd=Ofen=Backofen,Löffel=Kochlöffel
Airfryer=Heißluftfritteuse,Thermomix,Knoblauchpresse
Gabel,Mixer,Kühlschrank,Toaster,Wasserkocher,Mikrowelle,Schneebesen,Spülmaschine=Geschirrspüler,Schneidebrett=Brett,Sieb,Kaffeemaschine,Reibe,Pfannenwender,Schüssel,Schere
Sparschäler=Schäler,Dosenöffner,Nudelholz=Teigrolle,Waage=Küchenwaage,Kelle=Schöpfkelle=Suppenkelle,Pürierstab=Stabmixer,Waffeleisen,Korkenzieher,Flaschenöffner,Trichter,Teller,Messbecher,Zitronenpresse,Kartoffelpresse,Kartoffelstampfer,Rührgerät=Handrührgerät,Küchenmaschine,Backblech,Topflappen,Auflaufform,Backform,Eierkocher,Dunstabzugshaube,Gefrierschrank,Wok,Fritteuse,Reiskocher,Zange=Grillzange,Raclette
Apfelausstecher=Kerngehäuseausstecher,Eierschneider,Mörser=Stößel,Teigschaber,Salatschleuder,Backpinsel,Fleischklopfer,Eieruhr=Küchenwecker,Muskatreibe,Spätzlepresse,Römertopf,Schaumlöffel=Schaumkelle,Fleischthermometer,Wetzstahl,Nussknacker,Spargelschäler,Mandoline=Gemüsehobel,Eisportionierer,Spritzbeutel,Kochtopfdeckel=Deckel,Pfeffermühle,Fonduetopf=Fondue,Sahnesiphon,Pizzaschneider,Fleischwolf,Zestenreißer,Kirschentkerner,Eierstecher=Eierpikser,Dampfgarer,Passiergerät=Flotte Lotte,Tortenheber,Bunsenbrenner=Flambierbrenner,Hackmesser,Gemüseschäler,Austernmesser,Samowar,Schmortopf=Bräter,Dörrautomat,Ausstechform,Joghurtbereiter,Teekanne,Kaffeemühle
Eierschalensollbruchstellenverursacher`);

Q('kleidung','g','Nenne ein Kleidungsstück',`Hose,T-Shirt=Shirt,Pullover=Pulli,Jacke,Socke=Socken=Strumpf
Kimono,Poncho,Lederhose
Schuh=Schuhe,Unterhose,Kleid,Rock,Hemd,Jeans,Mütze,Schal,Mantel,BH=Büstenhalter,Handschuh=Handschuhe,Bluse,Hut,Krawatte,Hoodie=Kapuzenpullover,Kappe=Cap=Basecap,Bikini,Badehose
Strickjacke=Cardigan,Weste,Gürtel,Anzug,Strumpfhose,Unterhemd,Boxershorts,Jogginghose,Shorts=kurze Hose,Leggings,Top=Tanktop,Schlafanzug=Pyjama,Dirndl,Badeanzug,Stiefel,Blazer,Sakko,Regenjacke,Polohemd,Overall,Fliege,Tanga=String,Bademantel,Latzhose,Kopftuch,Smoking,Windjacke,Daunenjacke,Nachthemd,Sweatshirt,Sandale,Frack,Parka
Korsett,Body,Sari,Toga,Kilt,Trenchcoat,Bolero,Stola,Muff,Baskenmütze,Zylinder,Hosenträger,Kniestrümpfe=Kniestrumpf,Stulpen=Beinstulpen,Schürze,Rollkragenpullover,Cordhose,Pullunder,Cape,Umhang,Twinset,Kaftan,Janker,Petticoat,Negligé,Strapse=Strumpfhalter,Sarong,Fäustling,Ohrenschützer,Stirnband,Schlaghose,Knickerbocker,Pumphose,Tutu,Tunika,Bandana,Kittel,Dufflecoat,Kummerbund,Reithose,Gamaschen,Cheongsam=Qipao,Burnus,Jumpsuit
Vatermörder`);

Q('koerper','g','Nenne ein Körperteil oder Organ',`Arm,Bein,Kopf,Herz,Hand
Milz,Blinddarm=Appendix,Ellenbogen=Ellbogen
Fuß,Nase,Auge,Ohr,Finger,Bauch,Mund,Lunge,Leber,Knie,Niere,Magen,Haut,Gehirn=Hirn,Zeh=Zehe,Hals,Schulter,Rücken,Haare=Haar
Zunge,Po=Hintern=Gesäß,Zahn=Zähne,Darm,Daumen,Brust,Lippe,Wade,Oberschenkel,Ferse,Blase=Harnblase,Stirn,Kinn,Wange=Backe,Bauchspeicheldrüse=Pankreas,Nacken,Fingernagel,Hüfte,Handgelenk,Unterarm,Oberarm,Knöchel,Rippe,Bauchnabel=Nabel,Augenbraue,Wimper,Penis,Vagina,Schienbein,Wirbelsäule,Gallenblase=Galle,Achsel,Schläfe,Schilddrüse,Knochen,Muskel
Gebärmutter=Uterus,Zwerchfell,Bizeps,Trizeps,Luftröhre,Speiseröhre,Kehlkopf,Adamsapfel,Kniescheibe,Schlüsselbein,Schulterblatt,Steißbein,Becken,Eierstock,Prostata,Hoden,Thymusdrüse=Thymus,Hypophyse=Hirnanhangdrüse,Trommelfell,Netzhaut,Pupille,Iris,Hornhaut,Augenlid=Lid,Ohrläppchen,Nasenflügel,Zahnfleisch,Gaumen,Mandel=Mandeln,Achillessehne,Kniekehle,Zwölffingerdarm,Dickdarm,Dünndarm,Elle,Speiche,Kiefer,Brustwarze,Leiste,Hammer,Amboss,Steigbügel,Meniskus,Sehnerv,Nebenniere,Brustbein,Lymphknoten,Aorta=Hauptschlagader,Bandscheibe,Rückenmark,Taille,Fußsohle,Handfläche
Gaumenzäpfchen=Zäpfchen`);

Q('element','g','Nenne ein chemisches Element',`Sauerstoff,Wasserstoff,Gold,Eisen
Uran,Helium,Quecksilber
Silber,Kohlenstoff,Kupfer,Stickstoff,Aluminium,Natrium,Kalium,Magnesium,Calcium=Kalzium,Zink,Blei,Schwefel,Chlor,Neon,Platin
Lithium,Titan,Phosphor,Zinn,Nickel,Jod=Iod,Silizium=Silicium,Fluor,Argon,Kobalt=Cobalt,Plutonium,Chrom,Mangan,Arsen,Brom,Wolfram,Radium,Radon,Xenon,Krypton,Bor,Beryllium,Cadmium,Palladium
Francium,Cäsium=Caesium,Barium,Strontium,Selen,Vanadium,Iridium,Osmium,Bismut=Wismut,Antimon,Germanium,Gallium,Polonium,Thorium,Einsteinium,Neodym,Rhodium,Ruthenium,Rubidium,Tantal,Niob,Molybdän,Zirkonium=Zirconium,Indium,Tellur,Thallium,Hafnium,Rhenium,Astat,Actinium,Americium,Curium,Californium,Fermium,Mendelevium,Nobelium,Lawrencium,Rutherfordium,Dubnium,Seaborgium,Bohrium,Hassium,Meitnerium,Darmstadtium,Roentgenium,Copernicium,Nihonium,Flerovium,Moscovium,Livermorium,Tenness=Tennessine,Oganesson,Scandium,Yttrium,Lanthan,Cer=Cerium,Praseodym,Promethium,Samarium,Europium,Gadolinium,Terbium,Dysprosium,Holmium,Erbium,Thulium,Lutetium,Technetium,Protactinium,Neptunium,Berkelium
Ytterbium`);

Q('weltall','g','Nenne etwas, das es im Weltall gibt',`Sonne,Mond,Stern=Sterne,Mars,Erde
Schwarzes Loch,Pluto,Satellit
Planet,Komet,Asteroid,Jupiter,Saturn,Venus,Galaxie,Milchstraße,Merkur,Neptun,Uranus,Rakete,Meteorit=Meteor=Meteoroid,ISS=Raumstation,Astronaut
Sternschnuppe,Weltraumschrott=Weltraummüll,Supernova,Raumschiff,Nebel,Großer Wagen=Großer Bär,Andromeda=Andromedagalaxie,Teleskop=Hubble=Weltraumteleskop=James-Webb-Teleskop,Raumsonde=Sonde,Staub=Sternenstaub,Krater,Gas,Polarstern,Sternbild,Sonnensystem,Dunkle Materie,Kleiner Wagen=Kleiner Bär,Orion,Vakuum,Eis,Strahlung,Asteroidengürtel,Mondlandefähre
Neutronenstern,Pulsar,Quasar,Roter Riese,Weißer Zwerg,Roter Zwerg,Brauner Zwerg,Dunkle Energie,Titan,Europa,Io,Ganymed,Kallisto,Enceladus,Triton,Charon,Phobos,Deimos,Ceres,Eris,Sedna,Makemake,Haumea,Oortsche Wolke,Kuipergürtel,Exoplanet,Sirius,Beteigeuze,Alpha Centauri,Proxima Centauri,Wega,Rigel,Plejaden=Siebengestirn,Wurmloch,Gammablitz,Magnetar,Sonnenwind,Voyager,Halleyscher Komet=Halley,Rover,Kassiopeia,Hintergrundstrahlung,Kugelsternhaufen=Sternhaufen,Zwergplanet,Aldebaran,Antares,Gravitationswelle,Pferdekopfnebel,Protostern,Oumuamua
Tesla=Tesla Roadster=Starman`);

Q('stein','g','Nenne einen Edelstein oder Schmuckstein',`Diamant=Brillant,Rubin,Smaragd,Saphir
Amethyst,Bernstein,Rosenquarz
Opal,Topas,Jade,Türkis,Perle,Aquamarin,Bergkristall,Quarz,Granat,Onyx
Lapislazuli,Tigerauge,Achat,Mondstein,Turmalin,Malachit,Jaspis,Citrin=Zitrin,Zirkon=Zirkonia,Obsidian,Peridot=Olivin,Karneol,Hämatit,Koralle
Tansanit,Alexandrit,Spinell,Labradorit,Aventurin,Chrysopras,Rauchquarz,Sonnenstein,Rhodonit,Rhodochrosit,Heliotrop,Beryll,Chrysoberyll,Sodalith,Fluorit,Larimar,Moldavit,Chalcedon,Amazonit,Pyrit,Morganit,Kunzit,Serpentin,Ametrin,Azurit,Gagat,Howlith,Sugilith,Goldberyll,Apatit,Zoisit,Iolith,Demantoid,Hiddenit,Heliodor,Sardonyx,Paraiba-Turmalin,Charoit
Benitoit`);

Q('auto','g','Nenne eine Automarke',`BMW,Mercedes=Mercedes-Benz,Audi,VW=Volkswagen
Tesla,Ferrari,Lamborghini
Porsche,Opel,Ford,Toyota,Fiat,Renault,Peugeot,Skoda,Seat,Mazda,Volvo,Honda,Hyundai,Kia,Nissan,Mini,Citroën,Bugatti
Smart,Dacia,Suzuki,Mitsubishi,Jeep,Bentley,Rolls-Royce,Maserati,Jaguar,Land Rover=Range Rover,Alfa Romeo,Chevrolet,Subaru,Lexus,Cadillac,McLaren,Aston Martin,Dodge,Lada,Cupra,Trabant=Trabi,Chrysler,Mustang,BYD,Maybach,Polestar
Saab,Lancia,Daihatsu,Lotus,Koenigsegg,Pagani,Wartburg,Borgward,Tata,Infiniti,Buick,GMC,Lincoln,Pontiac,Hummer,Rover,Alpina,DS,MG,Nio,Genesis,Acura,Isuzu,DeLorean,Horch,DKW,NSU,Simca,Daewoo,SsangYong,Abarth,Morgan,Rivian,Lucid,Wiesmann,Oldsmobile,Datsun,Fisker,Xpeng,Lynk & Co=Lynk,Rimac,Geely,Togg,Triumph,Austin,Moskwitsch,Auto Union,Matra,Alpine,Ram,Barkas,Studebaker,Packard,Hispano-Suiza,Caterham,De Tomaso,Aiways,Great Wall,Melkus
Messerschmitt`);

Q('tasten','g','Nenne etwas, das Tasten oder Knöpfe hat',`Tastatur,Klavier=Piano=Flügel,Fernbedienung,Handy=Telefon=Smartphone
Akkordeon,Aufzug=Fahrstuhl=Lift,Schreibmaschine
Computer=Laptop=PC,Taschenrechner,Hemd,Controller=Gamepad,Maus=Computermaus,Keyboard,Jacke,Radio,Gameboy,Bluse,Mikrowelle,Drucker
Hose,Mantel,Waschmaschine,Klingel=Türklingel,Kaffeemaschine,Geldautomat=Bankautomat,Fernseher,Kamera,Orgel,Spülmaschine,Herd,Lichtschalter,Taschenlampe,Wecker,Auto,Fahrkartenautomat,Getränkeautomat=Snackautomat,Synthesizer,Playstation=Konsole=Xbox,Kasse,Ampel,Lenkrad,Kopierer,Walkman
Cembalo,Saxophon,Klarinette,Trompete,Oboe,Bettwäsche,Faxgerät,Autoschlüssel,Alarmanlage,Tresor=Safe,Stoppuhr,Diktiergerät,Morsegerät,Telefonzelle,Sprechanlage=Gegensprechanlage,Mixer,Mischpult,Blutdruckmessgerät,Walkie-Talkie=Funkgerät,EC-Gerät=Kartenlesegerät,Uhr=Digitaluhr,Steckdosenleiste,Buzzer,Jukebox,Hörgerät,Teddybär=Teddy,Sofa=Chesterfield,Cockpit=Flugzeug,U-Boot,Harmonium,Spieluhr,Bus,Navi,Staubsauger,Parkscheinautomat,Flipperautomat=Flipper,Thermostat,Trommelcomputer
Stenomaschine=Stenograf`);

Q('raeder','g','Nenne etwas mit Rädern oder Rollen',`Auto,Fahrrad=Rad,Bus,Motorrad,LKW=Lastwagen
Einkaufswagen,Skateboard,Koffer=Rollkoffer
Roller=Tretroller=E-Scooter,Zug=Bahn,Kinderwagen,Rollstuhl,Traktor=Trecker,Inliner=Inlineskates=Inlineskater,Rollschuhe=Rollschuh,Anhänger,Flugzeug,Straßenbahn=Tram,Schubkarre,Dreirad,Taxi,Bagger,Kutsche
Bürostuhl=Schreibtischstuhl,Bobbycar=Bobby Car,Wohnwagen=Wohnmobil,Mofa=Moped,Rollator,Quad,U-Bahn,Einrad,Mülltonne,Krankenwagen,Bollerwagen,Rasenmäher,Go-Kart=Kart,Gabelstapler,Panzer,Feuerwehrauto,Uhr,Tandem,Mähdrescher,Laufrad,Polizeiauto,Staubsauger,Lokomotive,Sackkarre,Fahrradanhänger,Servierwagen,Longboard
Krankenhausbett=Krankenbett,Seifenkiste,Heelys,Windmühle,Rikscha,Getriebe,Saugroboter,Segway,Hoverboard,Mondauto=Rover=Marsrover,Draisine,Streitwagen,Achterbahn,Trolley,Spielzeugauto,Computermaus,Riesenrad,Garagentor,Schiebetür,Planwagen,Leichenwagen=Bestattungswagen,Flaschenzug,Limousine,Pferdewagen,Sattelschlepper,Tieflader,Kanone,Müllwagen,Gepäckwagen,Rollbrett,Schublade,Duschtür,Asphaltwalze=Dampfwalze,Betonmischer,Hamsterrad,Wasserrad,Golfcart,Tretauto,Spinnrad,Puppenwagen,Sulky,Trolleybus=Oberleitungsbus
Infusionsständer=Tropfständer`);

Q('verlieren','g','Nenne etwas, das man verlieren kann',`Schlüssel,Handy,Geld,Spiel=Match
Verstand,Faden,Gedächtnis=Erinnerung
Geldbeutel=Portemonnaie=Brieftasche=Geldbörse,Socke,Zahn=Zähne=Milchzahn,Haare=Haar,Ring=Ehering,Job=Arbeit=Arbeitsplatz,Zeit,Geduld,Wette,Kontrolle,Freund=Freunde,Hoffnung,Brille,Gewicht,Leben,Ohrring,Regenschirm=Schirm,Ausweis=Personalausweis
Nerven,Kopf,Führerschein,Orientierung,Mut,Würde,Blut,Vertrauen,Lust,Interesse,Gleichgewicht,Konzentration,Herz,Handschuh,Fernbedienung,Stimme,Hund=Haustier,Kreditkarte=Karte,Familie,Liebe,Bewusstsein,Appetit,Krieg,Ehre,Motivation,Selbstvertrauen,Glaube,Überblick,Gesicht,Fassung,Respekt,Heimat,Haus=Wohnung,Ruf
Unschuld=Jungfräulichkeit,Prozess,Kontaktlinse,Wahl,Titel,Anschluss,Bodenhaftung,Macht,Lebensfreude,Halt,Blätter,Kind=Kinder,Freiheit,Schwung,Staatsbürgerschaft,Gehör,Augenlicht=Sehkraft,Koffer=Gepäck,Humor,Traum,Schuh,Beweglichkeit,Passwort,Fahrkarte=Ticket,Signal=Empfang=Netz,Rekord,Wert,Patent,Anstand,Garantie,Punkte,Farbe,Öl,Körperteil=Arm=Bein,Bezug zur Realität=Realitätsbezug,Fahrt,Krone,Anhänger,Maß,Contenance,Kopfhörer=AirPod=AirPods
Schatten`);

Q('klebt','g','Nenne etwas, das klebt oder klebrig ist',`Kleber=Klebstoff=Leim,Honig,Kaugummi,Tesafilm=Klebeband=Klebestreifen
Harz,Zuckerwatte,Sekundenkleber
Sticker=Aufkleber,Pflaster,Marmelade=Konfitüre,Bonbon,Briefmarke,Post-it=Haftnotiz=Klebezettel,Lutscher=Lolli,Sirup=Ahornsirup,Karamell,Nutella,Klebestift=Pritt,Panzertape=Gaffa=Gaffer Tape,Teig
Spinnennetz,Reis=Klebreis,Blut,Eis,Schleim,Teer,Zucker,Tapete=Tapetenkleister=Kleister,Etikett,Cola=Limo=Limonade,Schweiß,Briefumschlag,Fliegenfalle=Fliegenfänger=Fliegenpapier,Heißkleber,Schokolade,Farbe,Knete,Gummibärchen=Gummibär,Kinderhände=Hände,Malzbier,Popcorn,Wachs,Klette=Klettverschluss,Fett,Obst,Rotz=Popel,Kinoboden,Apfelkraut=Rübenkraut,Erdnussbutter,Schnecke
Klebefalle,Agavendicksaft,Gecko,Frosch=Laubfrosch,Marshmallow,Lack,Silikon,Melasse,Haarspray,Haargel,Epoxidharz,Baklava,Mochi,Lehm=Matsch=Schlamm,Tattoo=Klebetattoo,Haarwachs,Dattel,Asphalt,Nikotinpflaster,Klebereiweiß=Gluten,Karnivore Pflanze=Sonnentau,Lakritz,Toffee,Türkischer Honig=Nougat,Likör,Zahnkleber=Haftcreme,Wandtattoo,Gummi Arabicum,Gelatine,Lokum,Malerkrepp=Kreppband,Fugendichtmasse,Eiweiß,Kondensmilch,Fruchtsaft=Saft,Enthaarungswachs,Latex
Baumwachs`);

Q('farbe','g','Nenne eine Farbe oder einen Farbton',`Rot,Blau,Grün,Gelb,Schwarz
Magenta,Türkis,Lila=Violett
Weiß,Orange,Rosa=Pink,Braun,Grau,Gold,Silber,Beige,Cyan,Dunkelblau,Hellblau,Marineblau
Bordeaux=Weinrot,Khaki,Ocker,Mint,Himmelblau,Creme,Purpur,Olivgrün=Oliv,Lavendel,Koralle,Apricot,Bronze,Neongelb,Flieder,Scharlachrot=Scharlach,Karminrot=Karmin,Anthrazit,Petrol,Indigo,Lachs,Smaragdgrün,Rostrot,Senfgelb,Dunkelgrün,Hellgrün,Dunkelrot,Azurblau,Königsblau
Elfenbein,Aubergine,Fuchsia,Mauve,Taupe,Umbra,Sepia,Zinnoberrot=Zinnober,Terrakotta,Champagner,Aquamarin,Kobaltblau,Ultramarin,Moosgrün,Siena=Terra di Siena,Kastanienbraun,Karmesin,Ecru,Chartreuse,Perlmutt,Rubinrot,Altrosa,Preußischblau,Jadegrün,Kupfer,Honiggelb,Schilfgrün,Schiefergrau,Zitronengelb,Kadmiumgelb,Kanariengelb,Mokka,Safrangelb,Mahagoni,Nachtblau,Sand,Pistazie,Limette=Limettengrün,Feldgrau,Enzianblau,Bernstein,Rauchblau,Taubenblau,Krapprot,Verkehrsrot,Lapislazuli,Stahlblau
Coelinblau=Cölinblau`);

Q('spiel','g','Nenne ein Brett-, Karten- oder Gesellschaftsspiel',`Monopoly,Mensch ärgere dich nicht,Uno,Schach
Catan=Siedler von Catan=Die Siedler,Risiko,Codenames
Memory,Skat,Poker,Mau-Mau=Mau Mau,Scrabble,Mühle,Dame,Kniffel=Yahtzee,Activity,Tabu,Spiel des Lebens,Phase 10,Trivial Pursuit,Halma,Cluedo,Stadt Land Fluss,Backgammon=Tavla,Jenga
Rommé,Skip-Bo,Schwimmen,Black Jack=Blackjack,Quartett,Vier gewinnt,Schiffe versenken,Carcassonne,Rummikub=Okey,Doppelkopf,Canasta,Zug um Zug,Twister,Looping Louie,Wizard,Das verrückte Labyrinth,Scotland Yard,Exploding Kittens,Domino,Mikado,Solitär=Solitaire,Bridge,Die Werwölfe vom Düsterwald=Werwolf=Werwölfe,Cards Against Humanity,Dobble,6 nimmt=6 nimmt!,Schafkopf,Flaschendrehen,Schnauz,Malefiz,Pictionary,Kakerlakenpoker,Elfer raus,Hase und Igel
Dixit,Azul,Qwirkle,Flügelschlag,Dominion,Pandemie=Pandemic,Terraforming Mars,Agricola,Munchkin,Kingdom Builder,Go,Mahjong,Tichu,Watten,Jass,Hanabi,Stratego,Abalone,Heimlich & Co,Splendor,Durak,Tarock,Binokel,Bohnanza,The Mind,Gloomhaven,Camel Up,Cascadia,Kingdomino,Puerto Rico,Funkelschatz,Tier auf Tier,Café International,Sagaland,Fang den Hut,Schwarzer Peter,Obstgarten,Räuber Rommé,Bingo,Die Crew,Just One,Heckmeck=Heckmeck am Bratwurmeck,Arschloch,Black Stories,Kuhhandel,Roulette,Mancala=Kalaha,Take It Easy,Tikal,Zooloretto,El Grande,Baccara=Baccarat,Hanafuda,Shogi,Sechsundsechzig,Ganz schön clever,Thurn und Taxis,Nobody is perfect
Mausefalle`);

Q('schreibtisch','g','Nenne etwas, das auf einem Schreibtisch liegt oder steht',`Computer=Laptop=PC,Stift=Kugelschreiber=Kuli=Bleistift,Lampe=Schreibtischlampe,Papier=Blatt,Tastatur
Pflanze=Zimmerpflanze=Kaktus,Post-it=Haftnotiz=Klebezettel,Kaffeetasse=Tasse=Becher
Bildschirm=Monitor,Maus,Telefon=Handy,Buch=Bücher,Schere,Lineal,Radiergummi,Drucker,Heft,Kalender,Ordner,Locher,Tacker=Hefter,Notizblock=Block=Notizbuch,Bilderrahmen=Foto=Bild,Mousepad=Mauspad
Büroklammer,Anspitzer=Spitzer,Taschenrechner,Tesafilm=Klebeband,Stifthalter=Stiftebecher,Textmarker=Marker,Kleber=Klebestift,Ladekabel=Kabel,Kopfhörer=Headset,Lautsprecher=Boxen,Uhr=Wecker,Flasche=Wasserflasche,Umschlag=Briefumschlag=Brief,Füller,USB-Stick,Schlüssel,Geodreieck,Zirkel,Terminplaner,Brille,Dokumente=Akten=Unterlagen,Snack=Süßigkeiten=Kekse,Taschentücher,Rechnung,Schreibtischunterlage,Webcam,Mikrofon,Handcreme,Staub
Heftzwecke=Reißzwecke=Pinnnadel,Stempel=Stempelkissen,Briefbeschwerer,Brieföffner,Tintenpatrone=Patrone,Globus,Dockingstation,Ablagekorb=Ablage,Zettelkasten,Tippex=Korrekturroller=Tipp-Ex,Visitenkarte,Router,Festplatte,Newtonpendel=Kugelstoßpendel,Mikroskop,Aktenvernichter,Tintenfass=Tinte,Briefmarken,Briefwaage,Schreibmaschine,Diktiergerät,Heftklammern=Heftklammer,Gummiband,Schneidematte,Ladestation,Anti-Stress-Ball=Stressball,Zauberwürfel=Rubiks Cube,Wörterbuch=Duden,Kartenhalter,Grafiktablett,Siegelwachs,Katze,Rolodex,Buchstütze,Lesezeichen,Vase=Blumen,Ventilator,Klemmbrett,Monitorständer,Mülleimer=Papierkorb,Quietscheente
Löschwiege=Löschpapier`);

Q('strand','g','Nenne etwas, das man am Strand sieht',`Sand,Meer=Wasser,Sonnenschirm,Handtuch=Strandtuch,Muschel=Muscheln
Rettungsschwimmer=Bademeister,Strandkorb,Flaschenpost
Palme,Bikini,Sandburg,Sonne,Ball=Strandball=Wasserball,Eis,Möwe,Badehose,Sonnencreme,Schaufel,Eimer,Boot,Krebs=Krabbe,Liege=Sonnenliege,Steine=Stein,Welle=Wellen,Qualle,Surfer=Surfbrett
Sonnenbrille,Algen=Seetang,Flip-Flops=Badelatschen,Volleyball=Volleyballnetz=Beachvolleyball,Schiff,Düne,Luftmatratze,Eisdiele=Eiswagen,Kinder,Menschen=Touristen,Badeanzug,Strandbar=Bar,Kühlbox,Schwimmflügel,Steg,Leuchtturm,Segelboot,Seestern,Fisch,Hund,Müll=Plastik,Frisbee,Taucher=Taucherbrille=Schnorchel,Buch,Sonnenbrand,Hut=Strohhut,Schwimmreifen,Picknick=Picknickdecke,Treibholz,Drachen,Fußabdruck=Fußspuren,Jetski,Kiosk,Förmchen
Boje,Strandhafer,Wellenbrecher=Buhne,Bernstein,Strandmuschel,Bananenboot,Kitesurfer=Kite,Tretboot,Umkleidekabine,Sonnenuntergang,Horizont,Ebbe=Flut,Anker,Fischernetz,Metalldetektor,Hängematte,Priel,Wattwurm,Strandpromenade=Promenade,Dusche,Bademantel,Fernglas,FKK=Nackte,Nussverkäufer,Kokosnuss,Seeigel,Klippe=Felsen,Seepferdchen,Schildkröte,Robbe=Seehund,Pommes=Pommesbude,Zigarettenstummel=Kippe,Boule=Boccia,SUP=Stand-up-Paddle,Warnflagge=Flagge,Pareo,Windschutz,Gischt,Feuerquallen,Deich,Pier=Seebrücke,Fischbrötchen,Tintenfischschulp=Schulp
Donnerkeil=Belemnit`);

Q('mythos','g','Nenne ein Fabelwesen oder eine mythologische Figur',`Drache,Einhorn,Zeus,Meerjungfrau=Nixe
Medusa,Phönix,Pegasus
Zwerg,Elfe=Elf,Riese,Troll,Hexe,Vampir,Werwolf,Thor,Zentaur=Kentaur,Fee,Kobold,Poseidon,Hades,Herkules=Herakles,Odin,Zyklop,Geist,Yeti,Minotaurus
Athene=Athena,Apollo=Apollon,Aphrodite,Hera,Ares,Artemis,Hermes,Sphinx,Loki,Kerberos=Zerberus,Kraken,Greif,Gnom,Zauberer,Zombie,Nymphe,Satyr,Oger,Dämon,Achilles,Odysseus,Nessie=Ungeheuer von Loch Ness,Ork,Faun,Basilisk,Amor=Eros,Hydra,Bigfoot,Anubis,Ra=Re,Osiris,Isis,Dschinn,Goblin,Sirene=Sirenen,Lorelei=Loreley,Venus,Mars,Neptun,Jupiter,Ikarus,Golem
Wolpertinger,Rübezahl,Klabautermann,Fenrir=Fenriswolf,Freya=Freyja,Heinzelmännchen,Frau Holle,Chimäre,Harpyie=Harpyien,Prometheus,Orpheus,Sisyphos,Atlas,Pandora,Persephone,Dionysos,Hephaistos,Gaia,Kronos,Horus,Seth,Thot,Bastet,Aton,Hel,Walküre=Walküren,Midgardschlange=Jörmungandr,Baldur=Balder,Siegfried,Anansi,Banshee,Leprechaun,Leviathan,Behemoth,Chupacabra,Nøkk=Wassermann,Aufhocker,Tatzelwurm,Elwetritsch=Elwedritsche,Nachtkrapp,Quetzalcoatl,Ganesha,Shiva,Vishnu,Kali,Baba Jaga,Kelpie,Mantikor,Nemesis,Eurydike,Charon,Kitsune,Kappa,Tengu,Simurgh,Schahmaran,Roch=Rock,Ariadne,Theseus,Perseus,Nibelungen=Alberich,Bahkauv,Moiren,Hippogreif,Selkie,Wendigo,Aspidochelone,Alb,Dryade,Heimdall,Ouroboros
Sleipnir`);

Q('nudel','g','Nenne eine Nudel- oder Pastasorte',`Spaghetti,Penne,Lasagne=Lasagneplatten,Fusilli=Spirelli=Spiralnudeln
Farfalle=Schmetterlingsnudeln,Gnocchi,Maultasche=Maultaschen
Tagliatelle,Ravioli,Tortellini,Makkaroni=Maccheroni,Rigatoni,Spätzle,Linguine,Bandnudeln,Ramen,Glasnudeln
Cannelloni,Tortelloni,Udon,Orecchiette,Fettuccine,Pappardelle,Conchiglie=Muschelnudeln,Reisnudeln,Schupfnudeln,Buchstabennudeln,Fadennudeln,Soba,Mie-Nudeln=Mie,Capellini=Engelshaar,Hörnchen=Hörnchennudeln,Kritharaki=Orzo=Risoni,Suppennudeln,Eiernudeln,Tortiglioni
Bucatini,Cavatelli,Cavatappi,Trofie,Strozzapreti,Paccheri,Ditalini,Mezzelune,Casarecce,Garganelli,Agnolotti,Radiatori=Radiatore,Campanelle,Stelline,Vermicelli,Gemelli,Pici,Fregola,Mafaldine,Ziti,Culurgiones,Anelli,Calamarata,Malloreddus,Knöpfle,Sedani,Caserecce,Gigli,Orecchioni,Lumaconi=Lumache,Tagliolini,Trottole,Creste di Gallo,Somen,Maltagliati,Lo Mein,Filini,Spaghettoni,Spaghettini,Biang Biang=Biang-Biang-Nudeln,Manti,Pelmeni,Wan Tan=Wantan,Couscous
Su Filindeu`);

Q('loecher','g','Nenne etwas mit Löchern',`Käse=Emmentaler,Socke=Socken,Sieb,Donut
Golfplatz,Flöte=Blockflöte,Nudelsieb
Schwamm,Knopf,Netz=Fischernetz,Straße,Hose=Jeans,Gürtel,Nase,Nadel,Bagel,Schweizer Käse,Ohr=Ohren=Ohrläppchen,Tor=Tornetz,Schuh=Schuhe=Schnürschuh,Zaun=Maschendrahtzaun,Steckdose,Crocs,Salzstreuer,Papier=Lochpapier,Kleidung,Bowlingkugel
Abfluss,Garten=Maulwurfshügel,Duschkopf,Mond,CD=Schallplatte,Lochkarte,Zahn=Karies,Spitze,Gitarre,Tennisschläger,Reibe,Brezel,Ring,Schlüssel,Ordner,Teesieb,Piercing,Reifen,Basketballkorb,Schraubenmutter=Mutter,Billardtisch,Knäckebrot,Butterkeks,Gießkanne,Vogelhaus,Moskitonetz=Fliegengitter,Haut=Poren,Perle=Perlen,Schädel=Totenkopf,Waffel,Locher,Lautsprecher,Bohrwand,Strickpullover=Pullover,Nudel=Makkaroni,Strumpfhose,Gummihose,Bienenstock=Bienenwabe
Ozonschicht,Luffa,Eishockeymaske=Hockeymaske,Klarinette,Kanaldeckel=Gullydeckel,Bimsstein,Koralle,Aquädukt,Ziegelstein=Ziegel,Wäschekorb,Backblech,Steckbrett,Alibi,Haushalt=Haushaltsplan,Lüftungsgitter=Gitter,Theorie,Tattoo-Tunnel=Tunnel,Taucheranzug,Dudelsack,Panflöte,Sägeblatt,Schäler,Baumstamm=Baum,Schaumlöffel,Nadelöhr,Handbrause,Tacker,Waschtrommel=Wäschetrommel,Einkaufswagen,Einkaufskorb,Augenbinde,Sturmhaube,Pyramide,Blatt=Monstera,Lebkuchen=Spekulatius,Gedächtnis,Backstein,Pfeife,Dübel,Dreadlocks,Stollen,Lotus=Lotusfrucht
Gesetz=Gesetze`);

// ---------- Wörter & Sprache
Q('sagen','w','Nenne ein anderes Verb für „sagen“',`sprechen,reden,erzählen
flüstern,behaupten,verkünden
schreien,rufen,antworten,fragen,erklären,meinen,äußern,mitteilen,berichten,erwähnen,brüllen,plaudern,quatschen
murmeln,stottern,nuscheln,entgegnen,erwidern,betonen,bemerken,anmerken,hinzufügen,schwatzen=schwätzen,labern,verraten,ankündigen,feststellen,versichern,versprechen,widersprechen,ausdrücken,diskutieren,jammern,schimpfen,zugeben,gestehen,ergänzen,kundtun,informieren,tuscheln,petzen,beichten,vortragen,formulieren,kommentieren
wispern,raunen,säuseln,stammeln,lispeln,predigen,krächzen,keuchen,fauchen,zischen,faseln,palavern,parlieren,proklamieren,verlautbaren,deklarieren,konstatieren,schwadronieren,postulieren,plappern,nörgeln,brabbeln,brummen,knurren,seufzen,schluchzen,hauchen,bekunden,kontern,einwenden,einwerfen,beteuern,preisgeben,ausplaudern,offenbaren,rezitieren,referieren,dozieren,schnattern,klönen,schnacken,babbeln,artikulieren,monieren,salbadern,sülzen,munkeln,vermelden,darlegen,erläutern,nölen,poltern,mosern,lästern,bezeugen,statuieren,krakeelen
bramarbasieren`);

Q('gehen','w','Nenne ein anderes Verb für „gehen“ zu Fuß',`laufen,rennen,spazieren
schleichen,wandern,schlendern
joggen,marschieren,bummeln,hüpfen,sprinten,hinken=humpeln,trödeln,stolpern,springen,eilen,krabbeln,torkeln
schreiten,flanieren,watscheln,trampeln,stampfen,stapfen,tänzeln,tippeln,schlurfen,trotten,traben,flitzen,hasten,taumeln,stolzieren,kriechen,pirschen,waten,huschen,trippeln,rasen,latschen,pilgern,streifen,stiefeln,schwanken,hetzen,schleppen,spurten
lustwandeln,promenieren,zockeln,stöckeln,tapsen,staksen,wanken,trudeln,strawanzen,stromern,streunen,wetzen,tigern,zotteln,preschen,galoppieren,tapern,wuseln,sausen,wandeln,paradieren,walken,trekken,tollen,schlappen,hatschen,wackeln,pesen,trappeln,stelzen,defilieren,dackeln,schwärmen,tappen,sich schleppen,vagabundieren,wallfahren,tingeln
mäandern`);

Q('schoen','w','Nenne ein anderes Adjektiv für „schön“',`hübsch,wunderschön,toll,attraktiv
ästhetisch,anmutig,bezaubernd
süß,gutaussehend,herrlich,wunderbar,heiß,geil,sexy,niedlich,prächtig,nett,elegant,schick,traumhaft,umwerfend
reizend,entzückend,zauberhaft,charmant,anziehend,blendend,himmlisch,göttlich,ansehnlich,fantastisch,großartig,hinreißend,ansprechend,malerisch,idyllisch,bildschön,atemberaubend,lieblich,bildhübsch,fesch,makellos,edel,stilvoll,apart,strahlend,glänzend,faszinierend,geschmackvoll,exquisit,perfekt,ausgezeichnet
betörend,grazil,graziös,pittoresk,formschön,schmuck,adrett,wohlgestaltet,wohlgeformt,berückend,bestrickend,holdselig,hold,liebreizend,ebenmäßig,stattlich,ätherisch,feenhaft,superb,famos,bravourös,erhaben,sinnlich,verführerisch,märchenhaft,paradiesisch,erlesen,fotogen,vollkommen,harmonisch,dekorativ,goldig,schnieke,schnuckelig,ornamental,grandios,gefällig,wonnig,sagenhaft,mondän,engelsgleich,prunkvoll,exzellent
pulchritudinös`);

Q('doppelvokal','w','Nenne ein deutsches Wort mit aa, ee oder oo',`Meer,See,Tee,Kaffee,Boot
Moor,Zoo,Klee
Haar,Schnee,Paar,Idee,Armee,Allee,leer,Beere,Moos,Saal,Fee,Seele,Teer,Staat,Heer,Waage,Beet,Speer,doof
Aal,Aas,Saat,Erdbeere,Himbeere,Püree,Tournee,Klischee,Gelee,Lorbeer,Komitee,Kaktee,Resümee,Frottee,Schneemann,Seehund,Teetasse,Kanapee,Haarspray,Meerschweinchen,Reederei,Livree,Renommee,Moschee,Dragee,Koog,Porree,Seepferdchen,Leerzeichen,Cool,Pool,Football,Shampoo,Kleeblatt,Teelicht,Zoologe,Koordination=koordinieren,Teenager,Jeep,Speed,Brombeere
Paarung=paaren,verheeren,Matinee,Orchidee,Panazee,Negligee,Soiree,Entree,Odyssee,Chaussee,Geest,Reede,Reeder,Speerwurf,Aasgeier,Maar,Saarland=Saar,Aachen,Boom,Doom,Zooplankton,Kooperation=kooperieren,Melee,Apogee,Varietee,Seegurke,beseelen=beseelt,Seelachs,scheel,Haarspalterei,Moorleiche,Bootsmann,Lee,Fricassee,Defilee,Canapee,Saale,Teesieb,Aar
Perigee`);

Q('haus','w','Nenne ein zusammengesetztes Wort, das auf „-haus“ endet',`Krankenhaus,Kaufhaus,Hochhaus,Baumhaus
Irrenhaus,Freudenhaus,Lebkuchenhaus=Knusperhaus
Gartenhaus,Rathaus,Einfamilienhaus,Reihenhaus,Gewächshaus,Parkhaus,Treppenhaus,Autohaus,Schneckenhaus,Ferienhaus,Puppenhaus,Vogelhaus,Gasthaus,Bauernhaus,Mehrfamilienhaus,Möbelhaus,Wohnhaus
Warenhaus,Fachwerkhaus,Holzhaus,Gotteshaus,Schulhaus,Elternhaus,Wirtshaus,Doppelhaus,Bootshaus,Hexenhaus,Fertighaus,Brauhaus,Zollhaus,Geisterhaus,Strandhaus,Opernhaus,Schauspielhaus,Leichenhaus,Schlachthaus,Zuchthaus,Waisenhaus,Forsthaus,Pfarrhaus,Jugendhaus,Glashaus,Gemeindehaus,Tropenhaus,Landhaus,Weißes Haus,Königshaus,Hundehaus,Lagerhaus,Hinterhaus,Vorderhaus,Affenhaus,Frauenhaus,Musterhaus,Bürohaus,Tollhaus,Stadthaus
Spritzenhaus=Feuerwehrhaus,Backhaus,Armenhaus,Beinhaus,Badehaus,Lichtspielhaus,Funkhaus,Teehaus,Kaffeehaus,Zeughaus,Herrenhaus,Torhaus,Kartenhaus,Kesselhaus,Maschinenhaus,Ruderhaus,Steuerhaus,Pumpenhaus,Bankhaus,Auktionshaus,Verlagshaus,Oberhaus,Unterhaus,Abgeordnetenhaus,Repräsentantenhaus,Mietshaus,Siechenhaus,Hospizhaus,Kornhaus,Kelterhaus,Gutshaus,Wochenendhaus,Passivhaus,Pförtnerhaus,Bahnwärterhaus,Klohaus=Toilettenhaus,Schwesternhaus,Kurhaus,Blockhaus,Langhaus,Festspielhaus,Mutterhaus,Trauerhaus,Eishaus,Konzerthaus,Gästehaus,Palmenhaus,Insektenhaus,Rasthaus,Jagdhaus,Vaterhaus,Kinderhaus,Weinhaus,Geburtshaus,Schützenhaus,Traumhaus,Spukhaus,Backsteinhaus
Deckhaus`);

Q('wasser','w','Nenne ein zusammengesetztes Wort, das mit „Wasser-“ beginnt',`Wasserfall,Wasserflasche,Wasserhahn,Wasserball
Wassermelone,Wasserschaden,Wasserwaage
Wasserrutsche,Wasserkocher,Wassermann,Wasserbett,Wasserski,Wasserpistole,Wasserglas,Wasserfarbe=Wasserfarben,Wasserbombe,Wasserkraft,Wasserkraftwerk,Wasserdampf,Wasserturm
Wasserstoff,Wasserrohr,Wasserleitung,Wasserpfeife,Wasserzeichen,Wasserspiegel,Wasserstand,Wasserwerk,Wasserrad,Wassermühle,Wasserpark,Wasserratte,Wasserläufer,Wasserbad,Wasserpflanze,Wasserkanister,Wasserkasten,Wasserstrahl,Wassertropfen,Wasserspeier,Wasserverbrauch,Wasserschlauch,Wasserburg,Wasserschlacht,Wasserspiel,Wassertank,Wasserspender,Wasserfilter,Wasserrechnung,Wasserdruck,Wasserkopf,Wasserschloss,Wasserstoffbombe,Wasserleiche,Wasserwerfer,Wasserpest,wasserdicht,wasserfest
Wasserscheide,Wasserader,Wasserhärte,Wasserfloh,Wassersucht,Wasserscheu,Wasserstoffperoxid,Wasserweg,Wasserstraße,Wasserbüffel,Wasserlinse,Wasserschutzgebiet,Wasseramsel,Wassertreten,Wassergymnastik,Wasserspülung,Wasserkunst,Wasserfahrzeug,Wassergeist,Wassergraben,Wassersport,Wasserkreislauf,Wasseruhr,Wasserzähler,Wasserwacht,Wasserschutzpolizei,Wassergeburt,Wasserflugzeug,Wasserhose,Wassernixe,Wasserlassen,Wasserloch,Wasserschildkröte,Wasserpegel,Wasserschwein,Wasserrutschbahn,Wasserlilie,Wasserspitzmaus,Wasserstoffauto,Wasserkresse,Wasserknappheit,Wassermangel,Wasserwelle,Wasserquelle,Wasserwirtschaft,Wasserkessel,Wassereis,Wasserkühlung,Wasserfrosch,Wasserdost,Wasserstelle,Wasserpfütze,Wasserjungfer,Wasserkefir,wasserlöslich,Wasseranschluss,wasserstoffblond
Wasserglaslösung`);

Q('gefuehl','w','Nenne ein Gefühl',`Liebe,Hass,Wut=Zorn,Freude,Trauer=Traurigkeit
Schadenfreude,Eifersucht,Fernweh
Angst=Furcht,Glück,Neid,Ekel,Scham,Stolz,Einsamkeit,Sehnsucht,Hoffnung,Überraschung,Langeweile,Mitleid,Schmerz,Enttäuschung,Hunger
Heimweh,Verzweiflung,Aufregung,Nervosität,Dankbarkeit,Zufriedenheit,Lust,Verliebtheit,Panik,Mitgefühl,Reue,Vertrauen,Müdigkeit,Geborgenheit,Euphorie,Melancholie,Schuld=Schuldgefühl,Frust=Frustration,Verachtung,Erleichterung,Ärger,Vorfreude,Unsicherheit,Begeisterung,Kummer,Gier,Leidenschaft,Zuneigung,Misstrauen,Durst,Ruhe,Verwirrung,Stress,Neugier,Leere,Freundschaft,Druck
Ohnmacht,Wehmut,Demut,Sorge,Verbitterung,Resignation,Empathie,Nostalgie,Ehrfurcht,Bewunderung,Groll,Rachsucht=Rache,Missgunst,Unbehagen,Gelassenheit,Entsetzen,Verlegenheit,Peinlichkeit,Verlangen=Begierde,Hilflosigkeit,Zärtlichkeit,Übermut,Weltschmerz,Entrüstung=Empörung,Betroffenheit,Rührung,Ekstase,Apathie,Wonne,Trübsal,Lampenfieber,Unlust,Staunen,Überforderung,Ungeduld,Fremdscham,Gleichgültigkeit,Bestürzung,Genugtuung,Sinnlichkeit,Lebensfreude,Grauen,Abscheu,Schwermut,Heiterkeit,Mut,Entspannung,Seligkeit,Zerrissenheit,Argwohn,Kränkung
Weltekel`);

Q('tierlaut','w','Nenne ein Verb für einen Tierlaut',`bellen,miauen,muhen
schnurren,krähen,summen
wiehern,grunzen,zwitschern,quaken,brüllen,gackern,blöken=mähen,piepen=piepsen,zischen,knurren,fauchen,schnattern,heulen,quieken,meckern
kläffen,gurren,krächzen,zirpen,jaulen,röhren,trompeten,winseln,schnauben,brummen,singen,tschilpen,trällern,pfeifen,quietschen,kreischen,surren,schreien,plappern,flöten,klappern,iahen
gluckern=glucken,unken,balzen,schuhuen,kollern,keckern,fiepen,röcheln,schnalzen,rufen,schackern,trillern,ächzen,knören,schmettern,schnaufen,schilpen,klicken,wummern,tirilieren,schlagen,orgeln,schmälen,maunzen,ruckedigu,girren,lachen,trenzen,schwirren,rätschen,hecheln,klopfen,schrecken,grummeln,krakeelen,raunzen
quorren`);

// ---------- Film & Serie
Q('disney','f','Nenne einen Animationsfilm von Disney oder Pixar',`König der Löwen=Der König der Löwen,Die Eiskönigin=Eiskönigin=Frozen,Findet Nemo,Toy Story
Oben,Alles steht Kopf,Ratatouille
Arielle=Arielle die Meerjungfrau,Schneewittchen=Schneewittchen und die sieben Zwerge,Cinderella=Aschenputtel,Aladdin,Bambi,Das Dschungelbuch=Dschungelbuch,Cars,Monster AG=Die Monster AG,Die Schöne und das Biest,Dumbo,Mulan,Vaiana=Moana,Peter Pan,Rapunzel=Rapunzel neu verföhnt,Tarzan,Zoomania=Zootopia,Pinocchio,Dornröschen,Coco,Aristocats=Die Aristocats
Encanto,Susi und Strolch,101 Dalmatiner,Pocahontas,Lilo & Stitch=Lilo und Stitch,Hercules,Wall-E,Die Unglaublichen,Alice im Wunderland,Winnie Puuh,Robin Hood,Küss den Frosch,Baymax,Merida,Das große Krabbeln,Findet Dorie,Soul,Luca,Rot,Bernard und Bianca,Der Glöckner von Notre Dame,Cap und Capper,Ralph reichts,Elemental,Die Hexe und der Zauberer,Bärenbrüder,Monster Uni=Die Monster Uni
Ein Königreich für ein Lama,Fantasia,Der Schatzplanet,Atlantis,Taran und der Zauberkessel,Basil der große Mäusedetektiv=Basil,Oliver & Co=Oliver und Co,Himmel und Huhn,Triff die Robinsons,Bolt,Die Kühe sind los,Chaos im Netz,Raya und der letzte Drache=Raya,Strange World,Wish,Onward,Arlo & Spot=Arlo und Spot,Lightyear,Elio,Dinosaurier,Drei Caballeros,Saludos Amigos,Merlin und Mim,Fröhlich frei Spaß dabei,Make Mine Music,Zoomania 2,Alles steht Kopf 2,Vaiana 2,Planes,Tinkerbell,Die Eiskönigin 2
Musik Tanz und Rhythmus`);

Q('potter','f','Nenne eine Figur aus „Harry Potter“',`Harry Potter=Harry,Ron Weasley=Ron,Hermine Granger=Hermine,Dumbledore=Albus Dumbledore,Voldemort=Tom Riddle=Lord Voldemort
Dobby,Luna Lovegood=Luna,Neville Longbottom=Neville
Hagrid=Rubeus Hagrid,Snape=Severus Snape,Draco Malfoy=Draco=Malfoy,Sirius Black=Sirius,McGonagall=Minerva McGonagall,Ginny Weasley=Ginny,Hedwig,Bellatrix Lestrange=Bellatrix,Fred Weasley=Fred,George Weasley=George,Dudley Dursley=Dudley,Umbridge=Dolores Umbridge,Lupin=Remus Lupin
Lucius Malfoy=Lucius,Cedric Diggory=Cedric,Moody=Mad-Eye Moody=Alastor Moody,Tonks=Nymphadora Tonks,Cho Chang=Cho,Molly Weasley=Molly,Arthur Weasley=Arthur,Percy Weasley=Percy,Bill Weasley=Bill,Fleur Delacour=Fleur,Viktor Krum=Krum,Vernon Dursley=Onkel Vernon,Petunia Dursley=Tante Petunia,Lily Potter=Lily,James Potter=James,Crabbe,Goyle,Filch=Argus Filch,Quirrell,Lockhart=Gilderoy Lockhart,Slughorn=Horace Slughorn,Trelawney,Peter Pettigrew=Wurmschwanz=Pettigrew,Seamus Finnigan=Seamus,Dean Thomas=Dean,Maulende Myrte,Krätze,Fawkes,Seidenschnabel
Mrs Norris,Kreacher,Rita Kimmkorn,Narzissa Malfoy=Narzissa,Pansy Parkinson,Oliver Wood,Charlie Weasley,Lavender Brown,Parvati Patil,Padma Patil,Cornelius Fudge=Fudge,Kingsley Shacklebolt=Kingsley,Mundungus Fletcher,Xenophilius Lovegood,Barty Crouch,Fenrir Greyback,Grindelwald=Gellert Grindelwald,Aberforth Dumbledore=Aberforth,Ollivander,Griphook,Peeves,Nagini,Aragog,Fluffy,Norbert,Krummbein,Fast Kopfloser Nick,Blutiger Baron,Graue Dame,Madam Pomfrey,Madam Hooch,Flitwick,Sprout,Professor Binns,Firenze,Grawp,Igor Karkaroff,Madame Maxime,Rufus Scrimgeour,Stan Shunpike,Winky,Regulus Black,Kendra Dumbledore,Ariana Dumbledore,Ernie Macmillan,Justin Finch-Fletchley,Colin Creevey,Lee Jordan,Marge Dursley=Tante Magda,Fang,Bathilda Bagshot,Pius Thicknesse,Dolohow,Alicia Spinnet
Merope Gaunt`);

Q('helden','f','Nenne einen Superhelden oder eine Superheldin',`Batman,Superman,Spider-Man=Spiderman,Iron Man,Hulk
Deadpool,Aquaman,Ant-Man
Captain America,Thor,Wonder Woman,Black Panther,Wolverine,Flash=The Flash,Doctor Strange=Dr Strange,Black Widow,Robin,Hawkeye,Supergirl,Green Lantern,Catwoman,Captain Marvel
Daredevil,Batgirl,Groot,Star-Lord=Starlord,Vision,Scarlet Witch=Wanda,Falcon,Professor X,Storm,Cyclops,Green Arrow,Silver Surfer,Human Torch=Die Fackel,Ghost Rider,Punisher,Hellboy,Cyborg,Shazam,Rocket Raccoon=Rocket,Gamora,Drax,Mr Fantastic,Das Ding,Hancock,Mr Incredible,Elastigirl,Kick-Ass,Blade,Magneto,Winter Soldier=Bucky,Jessica Jones,Luke Cage,Superwoman,Meteor Man,Miles Morales,Wasp
Moon Knight,Shang-Chi,She-Hulk,Ms Marvel,Iron Fist,Nightcrawler,Beast,Jean Grey=Phoenix,Rogue,Gambit,Colossus,Mystique,Nightwing,Martian Manhunter,Beast Boy,Starfire,Raven,Constantine,Swamp Thing,Blue Beetle,Black Canary,Hawkgirl,Hawkman,Doctor Fate,Booster Gold,Rorschach,Doctor Manhattan,Nite Owl,Silk Spectre,Spawn,Invisible Woman,Nova,Quicksilver,Mantis,Nebula,War Machine,Black Bolt,Namor,Cable,Domino,Jubilee,Squirrel Girl,Captain Britain,Plastic Man,Zatanna,Green Hornet,The Mask,Darkwing Duck,Phantomias,Super Goof=Supergoof,Homelander,Starlight,Saitama=One Punch Man,Invincible,Static Shock,Batwoman,Black Lightning,Atom,Huntress,Sentry,Moon Girl,Spider-Gwen=Ghost-Spider,Captain Planet,Underdog,Bananaman
Doctor Mid-Nite`);

Q('serie','f','Nenne eine Fernseh- oder Streamingserie',`Breaking Bad,Game of Thrones,Die Simpsons=Simpsons,Friends,Stranger Things
Dark,The Office,Tatort
Squid Game,The Big Bang Theory=Big Bang Theory,How I Met Your Mother,Two and a Half Men,The Walking Dead=Walking Dead,Spongebob=Spongebob Schwammkopf,Grey's Anatomy,Haus des Geldes,Gute Zeiten schlechte Zeiten=GZSZ,Family Guy,South Park,Peaky Blinders,Better Call Saul,Stromberg,Vikings,The Witcher,Sherlock,Prison Break,Naruto,One Piece
Lost,Scrubs,Dr House=House,Dexter,Black Mirror,Wednesday,Bridgerton,The Crown,Narcos,Suits,Gilmore Girls,Gossip Girl,The Mandalorian,The Boys,Vampire Diaries,Alarm für Cobra 11,Berlin Tag & Nacht,Lindenstraße,Verbotene Liebe,Babylon Berlin,Biene Maja,Avatar,Rick and Morty,Futurama,Modern Family,Brooklyn Nine-Nine,Desperate Housewives,Sex and the City,Homeland,Westworld,The Last of Us,The Bear,Succession,Sopranos=Die Sopranos,The Wire,Chernobyl,Death Note,Dragonball,Pokemon,Star Trek=Raumschiff Enterprise,Der Bergdoktor,Der letzte Bulle,Pastewka,Tatortreiniger=Der Tatortreiniger,In aller Freundschaft,Sturm der Liebe,Hubert und Staller,Euphoria,Sex Education,You,Emily in Paris,Baywatch,Knight Rider,Akte X,ALF,MacGyver
Fargo,True Detective,Severance,Fleabag,Mad Men,Twin Peaks,The Expanse,Battlestar Galactica,Firefly,Derry Girls,4 Blocks,How to Sell Drugs Online,Kleo,Das Boot,Weissensee,Dittsche,Mord mit Aussicht,Derrick,Der Alte,Ein Fall für Zwei,Schwarzwaldklinik=Die Schwarzwaldklinik,Diese Drombuschs,Ein Herz und eine Seele,Berlin Alexanderplatz,Heimat,Kir Royal,Monaco Franze,Columbo,Magnum,Miami Vice,Dallas,Denver Clan,Golden Girls,Der Prinz von Bel-Air,Full House,Seinfeld,Frasier,Malcolm mittendrin,Doctor Who,Downton Abbey,Hannibal,Mindhunter,Ozark,Atypical,After Life,Ted Lasso,Silo,Foundation,Shogun,Fallout,Arcane,Attack on Titan,Lucifer,Supernatural,Bones,Castle,Navy CIS=NCIS,CSI,Criminal Minds,Monk,Psych,Fringe,Merlin,Outlander,Sons of Anarchy,Boardwalk Empire,Rom,Spartacus,Borgen,Die Brücke,Lupin,Elite,Biohackers,Barbaren,1899,Die Kaiserin,Neue Vahr Süd,Türkisch für Anfänger,Doctor's Diary,Danni Lowinski,Club der roten Bänder,Jerks,Check Check,Löwenzahn,Siebenstein,Das Traumschiff=Traumschiff
Raumpatrouille Orion=Raumpatrouille`);

Q('genre','f','Nenne ein Film- oder Seriengenre',`Action,Horror,Komödie,Drama
Film Noir,Biopic,Mockumentary
Thriller,Krimi,Science-Fiction=Sci-Fi,Fantasy,Romantik=Liebesfilm=Romanze,Dokumentation=Dokumentarfilm=Doku,Western,Abenteuer=Abenteuerfilm,Zeichentrick=Animation=Animationsfilm,Kriegsfilm,Musical,Anime
Mystery,Kinderfilm,Familienfilm,Romcom=Liebeskomödie,Sitcom,Superheldenfilm,Tragikomödie,Porno=Erotik=Erotikfilm,Historienfilm,Heimatfilm,Stummfilm,Psychothriller,Splatter,Zombiefilm,Actionkomödie,Katastrophenfilm,Reality=Reality-TV,Soap=Seifenoper,Agentenfilm=Spionagefilm,Tragödie,Satire,Sportfilm,Parodie,Märchenfilm,True Crime,Slasher,Coming of Age,Politthriller,Kurzfilm,Tanzfilm,Monsterfilm,Telenovela
Italowestern=Spaghettiwestern,Bollywood,Blaxploitation,Exploitation,Found Footage,Dystopie=Endzeitfilm,Roadmovie,Heist=Heist-Movie,Giallo,Martial Arts=Kung-Fu-Film,Samuraifilm,Gangsterfilm=Mafiafilm,Gerichtsdrama=Justizdrama,Monumentalfilm=Sandalenfilm,Experimentalfilm,Autorenfilm,Piratenfilm,Bodyhorror,Slapstick,Steampunk,Space Opera,Nouvelle Vague,Trashfilm,Musikfilm,Antikriegsfilm,Mantel-und-Degen-Film,Schwarze Komödie,Naturfilm,Cyberpunk,Edgar-Wallace-Film,Kammerspiel,Propagandafilm,Bergfilm,Rape and Revenge,Kaiju,Vampirfilm,Buddy-Movie,Trümmerfilm,Screwball=Screwball-Komödie,Weihnachtsfilm,Arthouse,Puppenfilm
Mumblecore`);

// ---------- Sport
Q('olympia','s','Nenne eine olympische Sportart (Sommer oder Winter)',`Schwimmen,Fußball,Leichtathletik=Laufen=Sprint,Turnen,Skifahren=Ski alpin=Ski
Curling,Breakdance=Breaking,Bogenschießen
Tennis,Volleyball,Basketball,Handball,Boxen,Judo,Reiten,Fechten,Rudern,Biathlon,Skispringen,Eishockey,Radfahren=Radsport,Eiskunstlauf,Bobfahren=Bob,Marathon,Hochsprung,Speerwurf,Snowboard=Snowboarden,Weitsprung,Hockey=Feldhockey
Rodeln,Tischtennis,Badminton,Ringen,Gewichtheben,Triathlon,Segeln,Schießen,Wasserspringen=Turmspringen,Taekwondo,Golf,Beachvolleyball,Kugelstoßen,Diskuswurf,Eisschnelllauf,Skilanglauf=Langlauf,Skeleton,Stabhochsprung,Klettern,Skateboard=Skateboarden,Surfen,Hürdenlauf,Kanu=Kanufahren,Kajak,Wasserball,Baseball,Rugby,Staffellauf,Hammerwurf,Karate,Nordische Kombination,Slalom
Synchronschwimmen,Dressurreiten=Dressur,Moderner Fünfkampf=Fünfkampf,Shorttrack,BMX,Rhythmische Sportgymnastik,Trampolin=Trampolinturnen,Dreisprung,Zehnkampf,Siebenkampf,Softball,Mountainbike,Vielseitigkeitsreiten=Vielseitigkeit,Springreiten,Buckelpiste,Skicross,Halfpipe,Big Air,Slopestyle,Gehen,Hindernislauf,Tontaubenschießen=Trap,Bahnradfahren=Bahnrad,Keirin,Freestyle=Freestyle-Skiing,Ski-Bergsteigen=Skibergsteigen,Wildwasser=Kanuslalom,Windsurfen,Kitesurfen,Cricket,Squash,Lacrosse,Flag Football,Eistanz,Reck,Barren,Schwebebalken,Pauschenpferd,Super-G,Tauziehen,Madison,Ringe
Omnium`);

Q('ball','s','Nenne eine Sportart, die mit einem Ball gespielt wird',`Fußball,Basketball,Handball,Tennis,Volleyball
Wasserball,Cricket,Polo
Golf,Tischtennis,Baseball,Football=American Football,Rugby,Hockey=Feldhockey,Billard=Pool,Bowling,Squash,Beachvolleyball,Völkerball
Kegeln,Softball,Faustball,Futsal,Padel,Lacrosse,Minigolf,Snooker,Boule=Pétanque,Boccia,Krocket,Prellball,Brennball,Beachhandball,Tischfußball=Kicker,Rollhockey,Flag Football,Beachsoccer,Kickball,Racquetball,Hallenfußball
Hurling,Camogie,Pelota,Korfball,Netball,Schlagball,Australian Football=Aussie Rules,Gaelic Football,Sepak Takraw,Floorball=Unihockey,Bandy,Tchoukball,Bossaball,Kin-Ball,Fives,Bubble Soccer,Radball,Fußballtennis=Fußtennis,Headis,Spikeball=Roundnet,Teqball,Pickleball,Shinty,Goalball,Torball,Sitzball,Bowls=Lawn Bowls,Wallball,Medizinball,Beachtennis,Unterwasserrugby,Kanupolo,Motoball,Rounders,Quidditch,Pesäpallo,Slamball,Carambolage=Karambolage,Klootschießen,Boßeln,Jeu de Paume,Stoolball,Footgolf,Ringtennis,Wiffleball
Buzkaschi`);

Q('bundesliga','s','Nenne einen Verein, der schon einmal in der Fußball-Bundesliga (Männer) gespielt hat',`Bayern München=FC Bayern=Bayern,Borussia Dortmund=BVB=Dortmund,Schalke 04=Schalke
Union Berlin=1. FC Union Berlin,SC Freiburg=Freiburg,Tasmania Berlin
Bayer Leverkusen=Leverkusen,Borussia Mönchengladbach=Gladbach=Mönchengladbach,Werder Bremen=Bremen=Werder,Hamburger SV=HSV,RB Leipzig=Leipzig,VfB Stuttgart=Stuttgart,Eintracht Frankfurt=Frankfurt,1. FC Köln=Köln=FC Köln,Hertha BSC=Hertha,VfL Wolfsburg=Wolfsburg,Mainz 05=Mainz,TSG Hoffenheim=Hoffenheim,FC Augsburg=Augsburg
FC St. Pauli=St. Pauli=Sankt Pauli,VfL Bochum=Bochum,1. FC Kaiserslautern=Kaiserslautern,Hannover 96=Hannover,1. FC Nürnberg=Nürnberg,Darmstadt 98=Darmstadt,Fortuna Düsseldorf=Düsseldorf,Arminia Bielefeld=Bielefeld,Hansa Rostock=Rostock,1860 München=1860,MSV Duisburg=Duisburg,Karlsruher SC=Karlsruhe=KSC,Heidenheim=1. FC Heidenheim,FC Ingolstadt=Ingolstadt,SC Paderborn=Paderborn,Holstein Kiel=Kiel,Greuther Fürth=Fürth,Energie Cottbus=Cottbus,Eintracht Braunschweig=Braunschweig,Dynamo Dresden=Dresden,Alemannia Aachen=Aachen
SpVgg Unterhaching=Unterhaching,SSV Ulm=Ulm,Rot-Weiss Essen=Essen,Rot-Weiß Oberhausen=Oberhausen,Kickers Offenbach=Offenbach,Waldhof Mannheim=Mannheim,Wattenscheid 09=Wattenscheid,KFC Uerdingen=Bayer Uerdingen=Uerdingen,FC Homburg=Homburg,Stuttgarter Kickers,Fortuna Köln,Tennis Borussia Berlin=TeBe,1. FC Saarbrücken=Saarbrücken,Wuppertaler SV=Wuppertal,VfB Leipzig,Borussia Neunkirchen=Neunkirchen,SV Elversberg=Elversberg,Blau-Weiß 90 Berlin=Blau-Weiß 90
Preußen Münster=Münster`);

Q('kampf','s','Nenne eine Kampfsportart oder Kampfkunst',`Karate,Boxen,Judo,Kickboxen
Krav Maga,Capoeira,Sumo=Sumoringen
Taekwondo,Kung Fu,Ringen,MMA=Mixed Martial Arts,Fechten,Muay Thai=Thaiboxen,Jiu-Jitsu=Ju-Jutsu=Jiu Jitsu,Wrestling=Catchen,Aikido
Kendo,Wing Tsun=Wing Chun,Tai Chi=Taiji=Schattenboxen,Brazilian Jiu-Jitsu=BJJ,Ninjutsu,Bogenschießen,Selbstverteidigung,Kyudo,Wushu,Straßenkampf,Stockkampf
Sambo,Hapkido,Savate,Kali=Arnis=Eskrima,Iaido,Pencak Silat=Silat,Shaolin Kung Fu,Systema,Jeet Kune Do,Kalarippayattu=Kalaripayattu,Tang Soo Do,Shotokan,Kobudo,Kenjutsu,Glima,Pankration,Lethwei,Qigong,Sanda=Sanshou,Grappling,Luta Livre,Kenpo=Kempo,Bojutsu,Naginata=Naginatajutsu,Vovinam,Schwingen,Ölringen=Yagli Gures,Bare-Knuckle,Combat Sambo,Baguazhang,Xingyiquan,Goju-Ryu,Wado-Ryu,Kyokushin=Kyokushinkai,Taido,Allkampf,Shorinji Kempo,Ranggeln,Tricking,Hojojutsu,Kudo
Bartitsu`);

Q('gym','s','Nenne etwas, das man im Fitnessstudio findet',`Hantel=Hanteln=Kurzhantel,Laufband,Spiegel,Gewichte=Gewicht
Proteinshake=Eiweißshake=Proteinpulver,Kettlebell,Sauna
Langhantel,Hantelbank=Bank,Matte=Yogamatte,Crosstrainer,Fahrrad=Ergometer=Heimtrainer,Handtuch,Beinpresse,Trainer=Fitnesstrainer=Personal Trainer,Umkleide=Umkleidekabine,Dusche,Spind,Wasserflasche=Trinkflasche,Rudergerät,Schweiß,Stepper,Hantelscheibe=Gewichtsscheiben,Musik=Lautsprecher,Muskeln
Klimmzugstange,Kabelzug=Seilzug,Butterfly=Butterflymaschine,Boxsack,Medizinball,Springseil,Gymnastikball=Pezziball,Latzug,Theraband=Widerstandsband=Resistance Band,Faszienrolle=Blackroll,Fernseher,Getränkeautomat,Desinfektionsmittel=Desinfektionsspray,Waage,Smith Machine=Multipresse,Bizepsmaschine,Bauchtrainer,Theke=Rezeption=Tresen,Squat Rack=Rack=Kniebeugenständer,Toilette,Solarium,Spinning-Rad=Spinning,Beinstrecker,Fitnesshandschuhe=Handschuhe,Kopfhörer,Influencer=Selfie,Sportschuhe,Handy,Drehkreuz,Wasserspender,Brustpresse,Schulterpresse,Beinbeuger,Kursraum,Poster,Klimaanlage,Step=Stepbrett
Abduktorenmaschine=Adduktorenmaschine,Dip-Station=Dipbarren,Battle Rope=Battle Ropes=Schwungseil,TRX=Schlingentrainer,SZ-Stange,Hip-Thrust-Maschine,Preacher Curl=Curlpult=Scottbank,Gewichthebergürtel=Gürtel,Zughilfen,Magnesia=Kreide=Magnesium,Bulgarian Bag,Landmine,Hyperextension=Rückenstrecker,Wadenmaschine,Plyobox=Sprungbox,Bosu-Ball=Bosu,Balance Board,Hantelständer,Schlitten=Gewichtsschlitten,Hackenschmidt=Hackenschmidt-Maschine,Sprossenwand,Trapezstange=Hex-Bar=Trap Bar,Federverschluss=Hantelverschluss,Shaker,Defibrillator,T-Bar,Pull-over-Maschine,Pilates-Reformer=Reformer,Vibrationsplatte,Creatin=Kreatin,Handgelenkbandagen,Gummimatte,Trainingsplan,Körperfettwaage=Körperanalysegerät,Stairmaster,Skierg,Gewichtsweste,Mitgliedskarte
Indian Clubs=Clubbell=Keulen`);

// ---------- Erdkunde
Q('stadt','e','Nenne eine Großstadt in Deutschland',`Berlin,Hamburg,München,Köln
Leipzig,Bielefeld,Freiburg=Freiburg im Breisgau
Frankfurt=Frankfurt am Main,Stuttgart,Düsseldorf,Dortmund,Bremen,Dresden,Hannover,Nürnberg,Essen,Bonn,Münster,Augsburg,Duisburg,Mannheim,Karlsruhe,Heidelberg
Bochum,Wuppertal,Kiel,Aachen,Rostock,Mainz,Kassel,Braunschweig,Magdeburg,Erfurt,Potsdam,Wiesbaden,Lübeck,Regensburg,Würzburg,Halle=Halle (Saale),Chemnitz,Krefeld,Oberhausen,Mönchengladbach,Gelsenkirchen,Saarbrücken,Ulm,Wolfsburg,Osnabrück,Oldenburg,Darmstadt,Jena,Göttingen,Ingolstadt,Paderborn,Koblenz,Trier,Leverkusen
Hagen,Hamm,Mülheim=Mülheim an der Ruhr,Ludwigshafen,Neuss,Solingen,Herne,Offenbach=Offenbach am Main,Pforzheim,Heilbronn,Fürth,Erlangen,Bottrop,Recklinghausen,Reutlingen,Bremerhaven,Bergisch Gladbach,Remscheid,Hildesheim,Kaiserslautern,Gütersloh,Hanau,Siegen,Cottbus,Witten,Esslingen=Esslingen am Neckar,Ludwigsburg,Gera,Iserlohn,Düren,Moers
Salzgitter`);

Q('fluss','e','Nenne einen Fluss irgendwo auf der Welt',`Rhein,Donau,Elbe,Nil,Amazonas
Spree,Ganges,Mississippi
Main,Weser,Oder,Mosel,Neckar,Isar,Themse,Seine,Wolga,Inn,Ruhr,Tiber,Po,Jangtse=Jangtsekiang
Rhone,Loire,Euphrat,Tigris,Saale,Havel,Mekong,Kongo,Lech,Ems,Neiße,Weichsel,Moldau,Fulda,Werra,Nahe,Lahn,Colorado=Colorado River,Rio Grande,Hudson=Hudson River,Missouri,Indus,Jordan,Leine,Aare,Drau,Limmat,Salzach,Etsch,Arno,Dnepr=Dnipro,Don,Sambesi,Niger,Gelber Fluss=Huang He,Tejo,Ebro,Duero=Douro
Unstrut,Mulde,Schwarze Elster,Aller,Regnitz,Altmühl,Naab,Pegnitz,Iller,Enns,Mur,Theiß,Save,Pruth,Dnister=Dnjestr,Ob,Jenissei,Lena,Amur,Kolyma,Orinoco,Paraná,Paraguay,Uruguay,Rio Negro,Madeira,Xingu,Irrawaddy,Brahmaputra,Salween,Oranje,Limpopo,Volta,Senegal,Okavango,Murray,Darling,Yukon,Mackenzie,Columbia,Ohio,Arkansas,Snake River,Potomac,Garonne,Dordogne,Saône,Marne,Maas,Schelde,Severn,Shannon,Mersey,Kızılırmak,Mäander=Menderes,Aras,Kura,Memel,Düna,Newa,Ural,Guadalquivir,Tajo,Guadiana,Piave,Isonzo,Lippe,Wupper,Sieg,Ilm,Bode,Wümme,Oker,Tauber,Kocher,Jagst,Swir,Blauer Nil,Schari
Peene`);

Q('berg','e','Nenne einen Berg oder ein Gebirge',`Mount Everest=Everest,Alpen,Zugspitze,Himalaya
Matterhorn,Kilimandscharo=Kilimanjaro,K2
Mont Blanc,Harz,Brocken,Anden,Rocky Mountains=Rockies,Pyrenäen,Großglockner,Watzmann,Ätna,Fuji=Fudschijama=Mount Fuji,Vesuv,Schwarzwald,Karpaten,Erzgebirge
Eiger,Olymp,Ural,Kaukasus,Dolomiten,Ararat,Feldberg,Appalachen,Atlas=Atlasgebirge,Vogesen,Apennin,Jungfrau,Mönch,Taunus,Eifel,Hohe Tatra=Tatra,Bayerischer Wald,Thüringer Wald,Balkan=Balkangebirge,Zuckerhut,Uluru=Ayers Rock,Schwäbische Alb,Sauerland=Rothaargebirge,Elbrus,Denali=Mount McKinley,Wasserkuppe,Rhön,Riesengebirge,Mount Rushmore,Hunsrück,Fichtelgebirge,Nanga Parbat,Annapurna,Säntis,Pilatus,Rigi,Wendelstein,Jura,Tafelberg
Aconcagua,Mount Vinson,Kangchendzönga=Kangchenjunga,Lhotse,Makalu,Cho Oyu,Manaslu,Dhaulagiri,Popocatépetl,Mount St. Helens,Mauna Kea,Mauna Loa,Teide,Stromboli,Krakatau,Ben Nevis,Snowdon,Triglav,Piz Buin,Piz Bernina,Dufourspitze,Ortler,Wildspitze,Hochkönig,Dachstein,Großvenediger,Alpspitze,Hochvogel,Nebelhorn,Karwendel,Wettersteingebirge=Wetterstein,Kailash,Karakorum,Hindukusch,Tian Shan,Altai,Pamir,Taurus=Taurusgebirge,Zagros,Sinai=Mosesberg,Drakensberge,Mount Kenya,Ruwenzori,Sierra Nevada,Cascade Range=Kaskadengebirge,Mount Cook=Aoraki,Mount Kosciuszko,Carstensz-Pyramide=Puncak Jaya,Great Dividing Range,Vitosha,Rila,Rhodopen,Musala,Skanden,Galdhøpiggen,Kebnekaise,Schneekoppe,Spessart,Odenwald,Teutoburger Wald,Fichtelberg,Großer Arber=Arber,Kahler Asten,Ochsenkopf,Grand Teton,Mount Rainier,Fitz Roy,Cotopaxi,Chimborazo,Ojos del Salado,Monte Rosa,Weisshorn,Piton de la Fournaise,Erciyes,Mount Erebus,Kamerunberg,Pico de Orizaba
Gasherbrum=Hidden Peak`);

Q('insel','e','Nenne eine Insel',`Mallorca,Sylt,Hawaii,Kreta
Malediven,Bora Bora,Osterinsel=Rapa Nui
Ibiza,Rügen,Sizilien,Sardinien,Korsika,Bali,Kuba,Zypern,Helgoland,Teneriffa,Gran Canaria,Rhodos,Madagaskar,Island,Malta,Fuerteventura,Lanzarote,Grönland,Borkum,Usedom,Fehmarn,Norderney,Amrum,Föhr,Korfu,Kos,Irland,Großbritannien=England,Capri
Menorca,Santorin=Santorini,Madeira,Mykonos,Elba,Langeoog,Juist,Baltrum,Spiekeroog,Wangerooge,Pellworm,Hiddensee,Mainau,Sri Lanka=Ceylon,Jamaika,Mauritius,Seychellen,Java,Sumatra,Borneo,Honshu,Tasmanien,La Palma,La Gomera,Formentera,Bornholm,Gotland,Texel,Barbados,Haiti=Hispaniola,Puerto Rico,Zakynthos,Lesbos,Samos,Phuket,Manhattan,Alcatraz,Taiwan,Neuguinea,Reichenau,Lindau,Poel,Ischia,Djerba,Aruba,Trinidad,Curaçao,Tahiti,Galapagos=Galápagos,Sansibar,Naxos,Singapur
El Hierro,Spitzbergen,Hallig Hooge=Hooge,Neuwerk,Isle of Man,Isle of Skye=Skye,Jersey,Guernsey,Réunion,Martinique,Guadeloupe,Karpathos,Lampedusa,Stromboli,Lipari,Gozo,Krk,Hvar,Brac=Brač,Korčula,Rab,Ösel=Saaremaa,Öland,Fünen,Seeland,Lolland,Falster,Sokotra,Komoren,St. Helena=Sankt Helena,Tristan da Cunha,Robben Island,Baffininsel,Neufundland,Vancouver Island,Long Island,Key West,Hokkaido,Kyushu,Shikoku,Okinawa,Jeju,Hainan,Sulawesi,Lombok,Timor,Komodo,Luzon,Mindanao,Palawan,Boracay,Guam,Samoa,Fidschi,Tonga,Pitcairn,Bouvetinsel,Südgeorgien,Falklandinseln,Feuerland,Chiloé,Ascension,Bioko,Gökçeada,Bozcaada,Büyükada,Patmos,Ithaka,Kefalonia,Thassos,Skiathos,Paros,Milos,Ios,Lefkada,Museumsinsel,Herreninsel=Herrenchiemsee,Fraueninsel,Pfaueninsel,Wilhelmsburg,Kangaroo Island,Rottnest Island,Robinson-Crusoe-Insel,Sable Island,Nauru,Neuseeland,Bahrain,Vulcano
North Sentinel Island=North Sentinel=Nord-Sentinel`);

Q('hauptstadt','e','Nenne eine Hauptstadt in Europa',`Berlin,Paris,London,Rom,Madrid
Reykjavik,Lissabon,Kopenhagen
Wien,Amsterdam,Prag,Warschau,Athen,Budapest,Stockholm,Oslo,Brüssel,Moskau,Kiew=Kyjiw,Helsinki,Bern,Dublin
Belgrad,Zagreb,Sofia,Bukarest,Luxemburg=Luxembourg,Riga,Tallinn,Vilnius,Bratislava=Pressburg,Ljubljana,Sarajevo,Minsk,Monaco,Ankara
Skopje,Tirana,Podgorica,Pristina=Prishtina,Valletta,Chișinău=Chisinau,Vaduz,Andorra la Vella,San Marino,Nikosia,Vatikanstadt=Vatikan,Tiflis=Tbilissi,Eriwan=Jerewan,Baku,Cardiff,Edinburgh,Belfast
Tórshavn`);

Q('sprache','e','Nenne eine Sprache',`Deutsch,Englisch,Spanisch,Französisch
Latein=Lateinisch,Esperanto,Klingonisch
Italienisch,Türkisch,Russisch,Chinesisch=Mandarin,Japanisch,Portugiesisch,Polnisch,Arabisch,Griechisch,Niederländisch=Holländisch,Schwedisch,Koreanisch,Dänisch,Kroatisch,Hindi
Finnisch,Norwegisch,Ungarisch,Tschechisch,Serbisch,Rumänisch,Bulgarisch,Hebräisch,Ukrainisch,Persisch=Farsi,Albanisch,Kurdisch,Vietnamesisch,Thailändisch=Thai,Isländisch,Slowakisch,Slowenisch,Bosnisch,Katalanisch,Baskisch,Indonesisch,Irisch=Gälisch,Afrikaans,Suaheli=Swahili,Litauisch,Lettisch,Estnisch,Urdu,Gebärdensprache,Armenisch,Georgisch,Mazedonisch,Rätoromanisch,Schweizerdeutsch,Plattdeutsch=Niederdeutsch,Walisisch,Sanskrit,Kantonesisch,Luxemburgisch,Sorbisch,Jiddisch
Friesisch,Bretonisch,Bengalisch=Bengali,Tamil=Tamilisch,Telugu,Marathi,Gujarati,Pandschabi=Punjabi,Paschtu,Dari,Amharisch,Tigrinya,Somali,Hausa,Yoruba,Igbo,Zulu,Xhosa,Maltesisch,Aramäisch,Altgriechisch,Belarussisch=Weißrussisch,Aserbaidschanisch,Kasachisch,Usbekisch,Kirgisisch,Tadschikisch,Turkmenisch,Tatarisch,Uigurisch,Mongolisch,Tibetisch,Nepali=Nepalesisch,Singhalesisch,Birmanisch,Khmer,Laotisch,Malaiisch,Tagalog=Filipino,Javanisch,Maori,Hawaiianisch,Samoanisch,Quechua,Aymara,Guaraní,Nahuatl,Navajo,Inuktitut,Grönländisch,Färöisch,Samisch,Korsisch,Sardisch,Galicisch,Okzitanisch,Romani=Romanes,Manx,Kornisch,Scots,Lingala,Wolof,Kinyarwanda,Malagasy=Madagassisch,Kreolisch,Volapük,Elbisch=Sindarin=Quenya,Dothraki,Ladinisch,Tschetschenisch,Berberisch,Koptisch,Akkadisch,Sumerisch,Hethitisch,Toki Pona,Ainu,Lasisch,Tok Pisin
Silbo Gomero=Silbo`);

Q('waehrung','e','Nenne eine Währung (heutig oder historisch)',`Euro,Dollar=US-Dollar,Pfund=Britisches Pfund,Yen
Bitcoin,D-Mark=Deutsche Mark=Mark,Drachme
Franken=Schweizer Franken,Lira=Türkische Lira,Rubel,Peso,Krone=Schwedische Krone=Dänische Krone=Norwegische Krone,Zloty,Rupie,Yuan=Renminbi,Won,Peseta,Schilling,Franc,Forint
Gulden,Taler,Dinar,Real,Rand,Schekel,Baht,Dirham,Kuna,Riyal=Rial,Lew,Leu,Ethereum,Reichsmark,Groschen,Pfennig,Cent,Escudo,Australischer Dollar,Kanadischer Dollar,Denar,Dogecoin,Dong,Heller,Dukat
Hrywnja=Griwna,Lari,Dram,Manat,Tenge,Som,Sum,Tugrik,Kyat,Kip,Riel,Ringgit,Rupiah,Taka,Afghani,Naira,Cedi,Birr,Shilling,Kwacha,Kwanza,Pula,Lempira,Quetzal,Colón,Córdoba,Balboa,Bolívar,Boliviano,Sol,Guaraní,Gourde,Sesterz=Sesterze,Kreuzer,Batzen,Louis d'or,Dublone,Florin,Krügerrand,Metical,Ariary,Dalasi,Leone,Ouguiya,Loti,Lilangeni,Nakfa,Pataca,Ngultrum,Rufiyaa,Tala,Vatu,Paʻanga=Paanga,Kina,Lek,Tolar,Lats,Litas,Markka=Finnmark,Rentenmark,Ostmark=Mark der DDR,Konvertible Mark,Akçe=Akce,Kurush=Kurus,Tögrög,Karbowanez,Sucre,Austral,Cruzeiro,Zaire,CFA-Franc,Obolus=Obolos,As,Aureus,Solidus,Zechine,Guinee,Farthing,Belarussischer Rubel
Notgeld`);

Q('bauwerk','e','Nenne ein berühmtes Bauwerk',`Eiffelturm,Brandenburger Tor,Kolosseum,Kölner Dom
Neuschwanstein=Schloss Neuschwanstein,Taj Mahal,Machu Picchu
Freiheitsstatue,Big Ben,Chinesische Mauer=Große Mauer,Schiefer Turm von Pisa=Schiefer Turm,Pyramiden=Pyramiden von Gizeh=Cheops-Pyramide,Burj Khalifa,Berliner Fernsehturm=Fernsehturm,Elbphilharmonie=Elphi,Empire State Building,Sagrada Familia,Reichstag=Bundestag,Weißes Haus,Petersdom,Notre-Dame=Notre Dame,Tower Bridge,Hagia Sophia,Stonehenge,Akropolis,Golden Gate Bridge,Berliner Mauer
Oper von Sydney=Sydney Opera House=Opernhaus Sydney,Louvre,Semperoper,Frauenkirche,Triumphbogen=Arc de Triomphe,Kreml,Blaue Moschee=Sultan-Ahmed-Moschee,World Trade Center,Pantheon,Buckingham Palace,Schloss Versailles=Versailles,Sphinx,Schloss Sanssouci=Sanssouci,Petra,Trevi-Brunnen,Siegessäule,Zwinger,Ulmer Münster,Atomium,Parthenon,Tower of London,London Eye,Christusstatue=Cristo Redentor=Christusstatue von Rio,Basilius-Kathedrale,Prager Burg,Karlsbrücke,Rialtobrücke,Stephansdom,Schloss Schönbrunn=Schönbrunn,Hermannsdenkmal,Völkerschlachtdenkmal,Bosporusbrücke,Topkapi-Palast=Topkapi,Heidelberger Schloss,Wartburg,Pentagon,Kaaba,Felsendom,Holstentor,Chrysler Building,Michel,Alhambra
Angkor Wat,Borobudur,Chichén Itzá=Chichen Itza,Verbotene Stadt,Potala-Palast=Potala,Petronas Towers,Taipei 101,CN Tower,Space Needle,Hoover-Damm,Guggenheim-Museum,Centre Pompidou,Mont-Saint-Michel,Pont du Gard,Porta Nigra,Speyerer Dom,Aachener Dom,Wieskirche,Göltzschtalbrücke,Hohenzollernbrücke,Burg Hohenzollern=Hohenzollern,Wewelsburg,Burg Eltz=Eltz,Aquädukt von Segovia,Mezquita,Torre de Belém=Turm von Belém,Westminster Abbey,St Paul's Cathedral,Windsor Castle,Hadrianswall,Edinburgh Castle,Hundertwasserhaus,Goldenes Dachl,Uhrturm Graz,Markusdom,Dogenpalast,Mailänder Dom,Engelsburg,Uffizien,Moai,Teotihuacán,Goldener Tempel,Lotustempel,Hawa Mahal,Himeji=Burg Himeji,Tokyo Tower,Tokyo Skytree,Marina Bay Sands,Shwedagon-Pagode,Ephesos=Celsus-Bibliothek,Galataturm,Dolmabahçe-Palast=Dolmabahce,Selimiye-Moschee,Göbekli Tepe,Persepolis,Abu Simbel,Karnak,Al-Aqsa-Moschee,Leuchtturm von Alexandria,Koloss von Rhodos,Hängende Gärten=Hängende Gärten der Semiramis,Tempel der Artemis,Mausoleum von Halikarnassos,Obelisk von Axum,Mount Rushmore,Gateway Arch,Flatiron Building,Brooklyn Bridge,Millau-Viadukt=Viadukt von Millau,Öresundbrücke,Kleine Meerjungfrau,Manneken Pis,Bauhaus=Bauhaus Dessau,Checkpoint Charlie,Gendarmenmarkt,Panamakanal,Eremitage,Bernsteinzimmer,Ishtar-Tor,Pergamonaltar,Schloss Bran,Groß-Simbabwe
Newgrange`);
}
