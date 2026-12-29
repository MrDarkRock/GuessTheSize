// Türkische Fragen. Aufbau wie fragen-de.js: Plankton / Zu schlau / Schwarm / Selten / Tiefsee / Volltreffer.
window.FRAGEN = window.FRAGEN || {};
FRAGEN.tr = [];
{
const Q = (id, tag, frage, sets) => FRAGEN.tr.push({ id, tag, frage, sets });

Q('obst','g','Yenebilen bir meyve söyle',`Elma,Muz,Çilek,Portakal
Ejder meyvesi=Pitaya,Mango,Nar
Armut,Kiraz,Üzüm,Karpuz,Kavun,Şeftali,Kivi,Ananas,Mandalina,Erik=Yeşil erik,Kayısı,İncir,Limon,Vişne,Ayva
Dut=Karadut,Hurma,Avokado,Greyfurt,Ahududu,Böğürtlen,Yaban mersini,Hindistan cevizi,Trabzon hurması=Cennet hurması,Nektarin,Papaya,Muşmula,Yenidünya=Malta eriği,Çarkıfelek=Passiflora=Tutku meyvesi,Zeytin,Frenk üzümü,Turunç,Bergamot
Kızılcık,Alıç,İğde,Kuşburnu,Üvez,Keçiboynuzu=Harnup,Liçi,Guava,Kumkuat=Kamkat,Bektaşi üzümü,Altın çilek,Kaktüs meyvesi=Frenk inciri=Dikenli incir,Yıldız meyvesi=Karambola,Rambutan,Mangostan,Durian,Pomelo=Şadok,Demirhindi,Mürdüm eriği,Papaz eriği,Kan portakalı,Ağaç çileği,Jakfrut=Jackfruit,Aronya,Mürver,Turna yemişi=Kranberi,Lime=Misket limonu,Çakal eriği,Hünnap,Can eriği,Goji berry=Goji,Kudret narı,Yuzu,Longan,Cherimoya,Nashi
Dağ çileği=Kocayemiş`);

Q('gemuese','g','Bir sebze söyle',`Domates,Salatalık=Hıyar,Biber=Yeşil biber,Patates,Havuç
Brokoli,Enginar,Balkabağı=Bal kabağı
Patlıcan,Soğan=Kuru soğan,Ispanak,Kabak,Marul,Fasulye=Taze fasulye,Bezelye,Lahana,Karnabahar,Pırasa,Sarımsak,Mısır,Maydanoz,Turp,Bamya
Kereviz,Semizotu,Pancar,Roka,Taze soğan=Yeşil soğan,Kuşkonmaz,Pazı,Bakla,Brüksel lahanası,Kırmızı lahana=Mor lahana,Yer elması,Dereotu,Barbunya,Mantar,Tere,Nane,Göbek marul,Kırmızı biber=Kapya biber,Tatlı patates,Zencefil,Börülce,Acur,Kıvırcık=Kıvırcık marul,Sivri biber,Dolmalık biber
Şevketibostan=Şevketi bostan,Ebegümeci,Isırgan=Isırgan otu,Rezene,Şalgam,Çarliston biber,Kuzukulağı,Deniz börülcesi,Radika,Hindiba,Kaya koruğu,Madımak,Turpotu=Turp otu,Kenger,Arapsaçı,Cibes,Kara lahana=Karalahana,Pak choi=Çin lahanası,Bambu filizi,Romanesko,Sakız kabağı,Bal kabağı çiçeği=Kabak çiçeği,Soya filizi,Arpacık soğan,Yaban turpu=Bayır turpu,Endivyen,Çiriş=Çiriş otu,Gelincik otu
Gölevez`);

Q('bad','g','Banyoda bulunan bir şey söyle',`Klozet=Tuvalet,Duş,Lavabo,Ayna,Diş fırçası,Sabun
Tuvalet fırçası,Tas=Hamam tası,Maşrapa
Havlu,Şampuan,Diş macunu,Küvet,Musluk,Tuvalet kağıdı,Çamaşır makinesi,Tarak,Saç kurutma makinesi=Fön makinesi=Fön,Lif,Duş jeli,Tıraş makinesi=Jilet=Tıraş bıçağı,Bornoz,Çöp kovası=Çöp kutusu,Terlik=Banyo terliği
Paspas,Duş perdesi,Duşakabin,Krem=Yüz kremi,Saç kremi,Fayans,Deodorant,Parfüm,Kirli sepeti=Çamaşır sepeti,Diş ipi,Kese,Sıvı sabun,Şofben=Kombi=Termosifon,Tıraş köpüğü,Makas,Pamuk,Kulak çubuğu=Kulak pamuğu,Toka,Ağız suyu=Gargara,Havlu askısı=Askı,Cımbız,Tırnak makası,Kova,Peçete,Makyaj malzemesi=Makyaj,Tartı=Baskül,Dolap=Banyo dolabı
Ponza taşı=Ponza,Bide=Taharet musluğu,Sabunluk,Gider=Süzgeç,Pompa=Lavabo pompası,Saç maşası=Maşa,Düzleştirici=Saç düzleştirici,Kolonya,Vantilatör=Aspiratör,Törpü,Rezervuar=Sifon,Tabure=Banyo taburesi,Lastik ördek=Oyuncak ördek,Banyo tuzu,Banyo köpüğü,Bebek küveti,Radyatör=Havlupan,Etajer,Jöle,Hijyenik ped=Ped,Tuvalet kağıtlığı,Çamaşır suyu,Deterjan,Kireç çözücü,Duş başlığı,Epilatör,Ağda,Diş fırçalığı,Sünger,Saç fırçası,Ruj,Rimel,Yara bandı,Mum,Kına,Lazımlık,Ustura
Kurna`);

Q('instrument','g','Bir müzik aleti söyle',`Gitar,Piyano,Keman,Davul,Bağlama=Saz
Üçgen=Çelik üçgen,Ukulele,Gayda
Flüt=Yan flüt,Bateri,Ney,Ud,Kanun,Kemençe,Trompet,Klarnet,Saksafon=Saksofon,Zurna,Darbuka,Def=Tef,Çello=Viyolonsel,Akordeon,Arp,Org,Melodika,Mızıka=Ağız armonikası,Bas gitar=Bas
Kaval,Cümbüş,Kontrbas,Tambur=Tanbur,Tulum,Trombon,Viyola,Obua,Fagot,Tuba,Zil,Marakas,Bongo,Ksilofon,Lir,Kopuz,Elektro gitar,Korno,Banjo,Mandolin,Bendir,Kudüm,Blok flüt,Rebap=Rebab,Sipsi,Kaşık,Timpani,Pan flüt,Cura
Zilli maşa=Maşa,Mey,Duduk,Balaban,Çığırtma,Divan sazı,Santur,Tar,Nefir,Kabak kemane,Çeng,Kastanyet,Klavsen,Çelesta,Marimba,Vibrafon,Didgeridoo,Sitar,Balalayka,Djembe=Cembe,Cajon=Kahon,Gong,Handpan,Kalimba,Okarina,Teremin,Sentezleyici=Synthesizer,Klavinet,Kös,Nakkare,Boru,Dombra,Kobuz,Yaylı tambur,Lavta,Lut,Ağız kopuzu,Arbane=Erbane,Koltuk davulu=Koltuk,Pikolo,Vuvuzela,Bandoneon,Tenor saksafon,Hang drum,Shamisen,Koto,Çan,Bozuk,Asma davul,Dilli kaval
Mıskal=Musikar`);

Q('uniform','g','Üniforma veya özel iş kıyafeti giyilen bir meslek söyle',`Polis,Doktor,Asker,İtfaiyeci,Hemşire
Hostes=Kabin memuru,Pilot,Baca temizleyicisi
Aşçı=Şef,Garson,Hakim=Yargıç,Avukat,Öğretmen,Savcı,Güvenlik görevlisi=Güvenlik=Bekçi,Postacı,Çöpçü=Temizlik işçisi,İşçi=İnşaat işçisi,Cerrah,Jandarma,Kasap,Kurye=Motokurye
İmam,Zabıta,Diş hekimi=Dişçi,Eczacı,Veteriner,Denizci=Gemici,Kaptan,Astronot,Hakem,Futbolcu,Tamirci=Oto tamircisi,Boyacı,Madenci,Berber=Kuaför,Fırıncı,Öğrenci,Ambulans şoförü=Paramedik,Gardiyan=İnfaz koruma memuru,Kapıcı,Rahibe,Papaz=Rahip,Ebe,Laborant,Hizmetçi,Cankurtaran,Pompacı=Benzinci,Vale,Çiftçi
Dalgıç,Arıcı,Kaynakçı,Eskrimci,Jokey,Palyaço,Bellboy=Belboy,Resepsiyonist,Kondüktör,Makinist,Orman muhafaza memuru=Ormancı,Mehter=Mehteran,Mevlevi=Semazen,Komi,Barista,Radyolog,Kimyager,Gümrük memuru=Gümrükçü,Sahil güvenlik,Kasiyer,Hademe,Marangoz,Demirci,Güreşçi,Boksör,Balıkçı,Matador,Tellak,Şövalye,Bahriyeli,Tekniker,Kaymakam,Muhafız,Amigo=Ponpon kız,Mübaşir,Yarış pilotu,Orkestra şefi,Bando=Bandocu,Akrobat,Kozmetikçi
Natır`);

Q('meer','g','Denizde yaşayan bir hayvan söyle',`Köpekbalığı=Köpek balığı,Yunus,Balina,Balık,Ahtapot
Denizatı=Deniz atı,Palyaço balığı=Palyaço balık,Mürekkep balığı
Denizanası,Yengeç,Denizyıldızı=Deniz yıldızı,Kaplumbağa=Deniz kaplumbağası=Caretta caretta,Fok=Ayı balığı,Hamsi,Karides,Istakoz,Midye,Kalamar,Levrek,Çipura,Palamut,Orka=Katil balina,Mavi balina,Vatoz,Somon
Lüfer,İstavrit,Uskumru,Sardalya,Ton balığı=Orkinos,Mezgit,Barbun=Barbunya,Kılıç balığı=Kılıçbalığı,İstiridye,Denizkestanesi=Deniz kestanesi,Kalkan,Penguen,Mors,Yılan balığı=Yılanbalığı,Balon balığı,Mercan,Deniz aslanı,Kefal,Torik,Kırlangıç balığı=Kırlangıç,Dil balığı,Akdeniz foku,Beyaz köpekbalığı=Büyük beyaz köpekbalığı,Denizhıyarı=Deniz hıyarı,Fener balığı,Krill=Kril,Çekiç başlı köpekbalığı=Çekiçbaş köpekbalığı,Aslan balığı,Müren
Deniz gergedanı=Narval,Deniz ineği=Dugong=Manati,Kambur balina,İspermeçet balinası=Kaşalot,Beluga,Mutur=Yakamoz balığı,Zargana,Tekir,Lagos=Lahos,Orfoz,Sinarit,Karagöz,Sarpa,İzmarit,Kupes=Kupez,Melanur,Mırmır,Eşkina,Minekop,İskorpit,Çinekop,Sarıkanat,Kofana,Kolyoz,Tirsi,Çaça,Akya,Fangri,Barakuda,Keşiş yengeci,Deniz şakayığı,Deniz salyangozu,Sünger,Nautilus,Pavurya,Böcek,Deniz minaresi,Pina,Kum midyesi=Akivades,Ay balığı=Güneş balığı,Taş balığı,Uçan balık,Testere balığı,Kaplan köpekbalığı,Balina köpekbalığı,Deniz yılanı,Deniz samuru,At nalı yengeci,Mantis karidesi,Trakonya,Mersin balığı,Kaya balığı,Lipsoz,Papağan balığı,Deniz iguanası,Trança,Camgöz,Elektrikli vatoz,Dev izopod
Vampir mürekkep balığı=Vampir kalamar`);

Q('vogel','g','Bir kuş türü söyle',`Kartal,Güvercin,Serçe,Papağan,Karga
Penguen,Yalıçapkını,Sinek kuşu=Kolibri
Martı,Leylek,Baykuş,Kanarya,Muhabbet kuşu,Tavuk=Horoz,Ördek,Kaz,Kuğu,Şahin,Bülbül,Kırlangıç,Devekuşu=Deve kuşu,Flamingo,Saka,Ağaçkakan,Hindi,Tavus kuşu=Tavuskuşu,Doğan
Keklik,Bıldırcın,Akbaba,Turna,Kumru,Sülün,Saksağan,Pelikan,Atmaca,Sığırcık,İbibik=Hüthüt=Çavuşkuşu,Kaknüs,Balıkçıl,Karabatak,İspinoz,Guguk=Guguk kuşu,Çulluk,Tukan,Albatros,Kuzgun,Kelaynak,Karatavuk,Florya,Toygar=Tarla kuşu,Jako papağanı=Jako,Kakadu,Kızılgerdan=Nar bülbülü,Sultan papağanı,İskete,Kiwi=Kivi
Arı kuşu=Arıkuşu,Kerkenez,Çaylak,Toy,Ebabil,Sakarmeke,Yelve,Balaban,Puhu,Kukumav,Alakarga,Çalıkuşu,Baştankara,Kızılkuyruk,Kuyruksallayan=Kuyrukkakan,Bahri,Angut,Yeşilbaş,Suna,Elmabaş,Kızkuşu=Kız kuşu,Uzunbacak,Kaşıkçı=Kaşıkçı kuşu,Flurya,Kocabaş,Sumru,Dikkuyruk,Turaç,Meke,Yaban kazı,Emu,Nandu,Kondor,Marabu,İbis,Beç tavuğu,Sekreter kuşu,Cennet kuşu,Kasuar,Gökkuzgun,Örümcekkuşu,Sıvacı kuşu,Çobanaldatan,Çil keklik,Ur keklik,Küçük akbaba,Sakallı akbaba,Pufin=Deniz papağanı,Macaw=Ara,Papuç gagalı kuş=Pabuçgaga
Boyunçeviren=Boyunburan`);

Q('insekt','g','Bir böcek söyle',`Arı=Bal arısı,Karınca,Sinek=Karasinek,Sivrisinek,Kelebek
Peygamberdevesi,Uğur böceği,Yusufçuk
Hamam böceği=Hamamböceği,Çekirge,Ağustos böceği,Ateş böceği,Eşek arısı,Yaban arısı,Pire,Bit,Güve,Cırcır böceği,Tahtakurusu,Kulağakaçan
Mayıs böceği,Termit,Gümüş böceği=Gümüşçün,Bok böceği,Yaprak biti,Meyve sineği=Sirke sineği,Gergedan böceği,Geyik böceği,At sineği,Tatarcık,Danaburnu,İpek böceği=İpekböceği,Patates böceği,Süne,Kokarca böceği=Kahverengi kokarca,Bombus arısı,Kraliçe arı,Su böceği,Un kurdu,Tırtıl,Çöl çekirgesi,Osurgan böceği,Monark kelebeği
Çeçe sineği,Skarabe,Un biti,Ev sineği,Zeytin sineği,Sakız sineği,Kabuk böceği,Çubuk böceği=Değnek böceği,Yaprak böceği,Su yürüyeni=Su örümceği böceği,Karınca aslanı,Çiçek sineği,Uzun antenli böcek=Teke böceği,Beyaz sinek,Altın böcek,Atlas kelebeği,Kırlangıçkuyruk=Kırlangıçkuyruk kelebeği,Ateş karıncası,Yaprak kesen karınca,Mayıs sineği,Bombardıman böceği,Buğday biti,Kelebek sineği,Koşnil,Pamuk kurdu,Çam kese böceği,Herkül böceği,Golyat böceği,Ay güvesi,Kuru kafa güvesi,Yer böceği,Dana burnu,Yaprak piresi,Kan biti,Orak böceği,Domuzlan
Zabro=Ekin kambur böceği`);

Q('hund','g','Bir köpek ırkı söyle',`Kangal,Alman kurdu=Alman çoban köpeği,Golden Retriever=Golden,Labrador,Pitbull
Shiba=Shiba Inu,Pug=Mops,Corgi
Husky=Sibirya kurdu,Chihuahua=Çivava,Kaniş=Poodle,Rottweiler,Doberman,Terrier=Teriyer,Bulldog=İngiliz Bulldog,Beagle,Dalmaçyalı,Boxer,Cocker=Cocker Spaniel,Buldok=Fransız Bulldog,Malta=Maltese,Collie,Dachshund=Sosis köpek
Akbaş,Çatalburun,Border Collie,Pomeranian=Pomeranya,Yorkshire Terrier,Jack Russell=Jack Russell Terrier,Dogo Argentino=Dogo,Setter=İrlanda Setteri,Pointer,Saint Bernard=Sen Bernar,Malinois=Belçika Malinois=Belçika çoban köpeği,Pekinez,Shih Tzu,Akita,Tazı,Danua=Great Dane,Cane Corso,Staffordshire Terrier=Amstaff,Chow Chow,Samoyed,Kars çoban köpeği=Kafkas çoban köpeği,Schnauzer,Greyhound=İngiliz tazısı,Alaskan Malamute=Malamute,Spitz,Papillon,Bernese=Bernese dağ köpeği
Aksaray Malaklısı=Malaklı,Tarsus çatalburun,Koyun köpeği,Tüysüz köpek,Zağar,Bullmastiff,Mastiff=Napoli Mastifi,Weimaraner,Vizsla=Macar Vizslası,Afgan tazısı,Basset Hound=Basset,Bull Terrier,West Highland Terrier=Westie,Cavalier King Charles=King Charles,Boston Terrier,Shar Pei,Bichon Frise,Havanese,Lhasa Apso,Newfoundland,Leonberger,Whippet,Saluki,Bloodhound,Barzoi=Borzoi,Australian Shepherd=Avustralya çoban köpeği,Rhodesian Ridgeback=Ridgeback,Basenji,Komondor,Puli,Alabay=Orta Asya çoban köpeği,Tosa Inu=Tosa,Presa Canario,Fila Brasileiro,Fox Terrier,Airedale Terrier,Eurasier,Epagneul Breton=Breton,Kurzhaar=Alman kısa tüylü pointer,Drahthaar
Xoloitzcuintli=Meksika tüysüz köpeği`);

Q('baum','g','Bir ağaç türü söyle',`Çam,Çınar,Meşe,Kavak
Salkım söğüt=Söğüt,Sekoya,Ginkgo=Mabet ağacı
Elma ağacı=Elma,Ceviz=Ceviz ağacı,Zeytin=Zeytin ağacı,Palmiye,Köknar,Selvi=Servi,Ladin,Kestane,Kayın,Gürgen,Akasya,Kiraz ağacı=Kiraz,Sedir,Ardıç,Incir ağacı=İncir
Dut ağacı=Dut,Ihlamur,Okaliptüs,Huş=Huş ağacı,Akçaağaç,Dişbudak,Karaağaç,Erik ağacı=Erik,Erguvan,Defne,Manolya,At kestanesi,Limon ağacı=Limon,Portakal ağacı=Portakal,Fındık=Fındık ağacı,Çitlembik,Karaçam,Kızılçam,Sarıçam,Kızılağaç,Armut ağacı=Armut,Nar ağacı=Nar,Badem ağacı=Badem,İğde=İğde ağacı,Mazı,Hurma ağacı=Hurma,Kauçuk=Kauçuk ağacı,Fıstık çamı,Jakaranda
Sığla=Günlük ağacı,Porsuk=Porsuk ağacı,Baobab,Melez=Melez çamı,Keçiboynuzu=Harnup,Maun,Tik=Tik ağacı,Abanoz,Mangrov,Titrek kavak,Üvez,Alıç,Menengiç,Şimşir,Kızılcık,Lale ağacı,Katalpa,Paulownia=Pavlonya,Arokarya=Maymun çıkmaz ağacı,Zakkum,Sandal ağacı,Kocayemiş,Sumak,Ilgın,Akkavak,Yalancı akasya,Gülibrişim,Dağ servisi=Limon servisi,Sakız ağacı,Kafur ağacı,Balsa,Kapok,Banyan,Antep fıstığı,Ayva,Tespih ağacı,Mimoza,Sabun ağacı,Himalaya sediri,Toros sediri,Tunç köknar,Ejder ağacı,Kokar ağaç,Mantar meşesi,Pırnal=Pırnal meşesi,Yabani zeytin=Delice
Istranca meşesi`);

Q('blume','g','Bir çiçek söyle',`Gül,Papatya,Lale,Karanfil,Menekşe
Orkide,Lavanta,Unutmabeni=Unutma beni
Sümbül,Nergis,Zambak,Ayçiçeği,Yasemin,Gelincik,Ortanca,Sardunya,Begonya,Kasımpatı=Krizantem,Kardelen,Leylak,Manolya,Nilüfer=Lotus,Açelya,Begonvil,Petunya
Çuha çiçeği=Çuha,Hanımeli,Kamelya,Süsen=İris,Yıldız çiçeği=Dalya,Hercai menekşe=Hercai,Sıklamen=Siklamen,Gerbera,Glayöl=Kuzgunkılıcı,Şakayık,Karahindiba,Kaktüs çiçeği=Kaktüs,Atatürk çiçeği,Küpe çiçeği=Küpeli,Mimoza,Akşamsefası,Kadife çiçeği=Kadife,Şebboy,Ağlayan gelin=Ters lale,Çiğdem,Zakkum,Afrika menekşesi,Düğün çiçeği,Hatmi,Müge=İnci çiçeği,Lilyum,Fulya,Frezya,Hibiskus=Japon gülü,Aslanağzı,Kına çiçeği,Safran
Akzambak,Yılbaşı çiçeği,Cam güzeli,Mine çiçeği=Mine,Ateş çiçeği,Horozibiği,Peygamber çiçeği,Sarmaşık gülü,Yüksük otu,Hezaren,Ranunkulus=Şam gülü,Anemon=Manisa lalesi=Dağ lalesi,Agapantus,Gazanya,Vapur dumanı,Kartopu,Gala=Kala=Gelin çiçeği,Latin çiçeği,Sarısabır,Gecesefası,Itır,Itır çiçeği,Zinya=Kirli hanım,Çan çiçeği,Haseki küpesi,Yıldız yasemini,Mum çiçeği,Çarkıfelek,Öküzgözü,Civanperçemi,Ebegümeci,Starliçe=Cennet kuşu çiçeği,Salkım=Mor salkım,Ekinezya,Hüsnüyusuf,Boru çiçeği,Kum zambağı,Acem borusu,Telgraf çiçeği,Taflan,Sığırkuyruğu,Çöven,Gözyaşı çiçeği,Saat çiçeği,Pas çiçeği,Antoryum=Flamingo çiçeği,Barış çiçeği=Spatifilyum,Protea
Sevgi çiçeği=Yanardöner`);

Q('gewuerz','g','Bir baharat veya mutfak otu söyle',`Karabiber,Tuz,Pul biber=Kırmızı biber,Nane,Kimyon,Kekik
Safran,Zerdeçal,Tarçın
Zencefil,Sumak,Köri,Karanfil,Fesleğen=Reyhan,Biberiye,Defne yaprağı=Defne,Susam,Çörek otu,Yenibahar,Maydanoz,Dereotu,Vanilya
Kakule,Muskat=Küçük Hindistan cevizi,Toz biber=Tatlı toz biber,Kişniş,Sarımsak tozu=Sarımsak,Soğan tozu,Mahlep,Anason,Adaçayı,Haşhaş,İsot,Rezene,Beyaz biber,Yıldız anason,Köfte baharatı,Hardal=Hardal tohumu,Tarhun,Çemen=Çemen otu,Damla sakızı=Sakız,Keten tohumu,Acı biber
Zahter,Mercanköşk,Lavanta,Limon otu,Frenk soğanı,Kaya tuzu,Garam masala,Yedi baharat,Ras el hanut,Tonka fasulyesi,Sivri kekik,Limon tuzu,Harnup tozu,Hibiskus,Melisa,Kuzukulağı,Ardıç=Ardıç tohumu,Besbase=Muskat çiçeği,Havlıcan,Udi hindi,Aspir=Haspir=Yalancı safran,Meyan kökü,Frenk kimyonu=Karaman kimyonu,Şeytantersi=Asafoetida,Pembe biber,Tane karabiber,Wasabi,Kebabiye=Kuyruklu biber,Oğulotu,Isırgan,Sater=Zater,Selamotu,Roka tohumu,Reyhan tohumu,Demirhindi,Füme biber,Salep,Kafir limonu,Cayenne biberi=Arnavut biberi,Siçuan biberi
Darülfülfül`);

Q('kaese','g','Bir peynir çeşidi söyle',`Beyaz peynir,Kaşar=Kaşar peyniri,Mozzarella,Çökelek
Parmesan,Hellim,Cheddar=Çedar
Tulum peyniri=Tulum,Lor=Lor peyniri,Labne,Krem peynir,Ezine=Ezine peyniri,Örgü peyniri=Diyarbakır örgü peyniri,Dil peyniri,Keçi peyniri,Gouda,Eski kaşar,Üçgen peynir=Karper,Taze kaşar,Koyun peyniri
Rokfor=Roquefort,Mihaliç=Mihaliç peyniri=Kelle peyniri,Gravyer=Kars gravyeri,Brie,Camembert,Otlu peynir=Van otlu peyniri,Erzincan tulumu=Erzincan tulum peyniri,Feta,İzmir tulumu=İzmir tulum peyniri,Çeçil=Civil peyniri=Çeçil peyniri=Tel peyniri,Süzme peynir,Emmental,Edam,Ricotta,Mascarpone,Gorgonzola,Telli peynir=Trabzon telli peyniri,Kolot=Kolot peyniri,Abaza peyniri,Çerkez peyniri=Çerkes peyniri,Antep peyniri,Hatay peyniri=Sünme peyniri,Burrata,Küflü peynir=Konya küflü peyniri
Obruk peyniri=Divle obruk peyniri=Divle,Kirlihanım peyniri=Kirli hanım,Sepet peyniri=Ayvalık sepet peyniri,Kopanisti,Carra=Testi peyniri=Çara,Golot,Külek peyniri,Minzi=Minci,Urfa peyniri,Malatya peyniri,Edirne peyniri,Bergama tulumu,Armola,Pecorino,Provolone,Manchego,Halep peyniri,Cevizli çökelek=Sürk,Yörük peyniri,Çanak peyniri=Yozgat çanak peyniri,Maraş parmak peyniri=Sıkma peynir,Afyon tulumu=Tomas,Çimi tulumu,Balıkesir manyas peyniri=Manyas,Gruyere,Raclette,Stilton,Taleggio,Grana Padano,Keş,Ağrı peyniri,Göğermiş peynir=Kars göğermiş,Kargı tulumu,Isparta tulumu,Paneer,Füme peynir=İsli peynir,Havarti,Limburger,Monterey Jack,Kağızman peyniri
Motal=Motal peyniri`);

Q('gebaeck','g','Bir tatlı söyle',`Baklava,Künefe,Sütlaç,Kadayıf,Pasta
Tiramisu,San Sebastian=San Sebastian cheesecake,Trileçe
Kazandibi,Şekerpare,Revani,Lokma,Tulumba,Aşure,Güllaç,Puding=Supangle=Sup,Profiterol,Cheesecake,Waffle,Magnolia,Muhallebi,Helva=İrmik helvası=Un helvası=Tahin helvası,Dondurma,Kek
Ekler,Brownie,Kabak tatlısı,Ayva tatlısı,Tavukgöğsü,Keşkül,Lokum,Mozaik pasta,Kurabiye,Katmer,Şöbiyet,Bülbül yuvası,Sufle,Krem karamel,Lalanga,Donut=Donat,Dilber dudağı,Ekmek kadayıfı,Krep,İncir tatlısı=İncir uyutması=İncir uyuşturması,Zerde,Pişmaniye,Halka tatlısı,Laz böreği,Hoşmerim=Höşmerim,Krem brüle=Crème brûlée,Jöle,Makaron,Kemalpaşa=Kemalpaşa tatlısı,Rulo pasta,Muffin
Vezir parmağı,Hanım göbeği,Saray sarması,Fıstık sarma=Sarma,Dolama,Burma kadayıf,Tel kadayıf,Haytalı,Bici bici,Şambali=Şam tatlısı=Şambalı,Kerebiç,Nuriye=Sütlü Nuriye,Cennet çamuru,Taş kadayıf=Yassı kadayıf,Peynir helvası,Cezerye,Pelte,Paluze,Sütlü irmik=İrmik tatlısı,Peynir tatlısı,Kalburabastı=Hurma tatlısı,Samsa,Dibile=Dibla,Ekşili tatlı,Kaygana,Palize,Nevzine,Badem ezmesi,Kestane şekeri,Koz helva,Halfeti tatlısı,Balkabağı tatlısı,Acıbadem=Acıbadem kurabiyesi,Zülbiye,Karadeniz burma,Kaymaklı ekmek kadayıfı,Demir tatlısı,Fırın sütlaç,Kuymak tatlısı,Su muhallebisi,Pestil,Köme=Orcik,Panna cotta,Cannoli,Eclair,Yalancı profiterol,Ağlayan pasta=Ağlayan kek,Hasude,Nişasta helvası,Gelin parmağı,Tahinli kabak,Çikolatalı fondü=Fondü
Gaziler helvası`);

Q('getraenk','g','Bir içecek söyle',`Su,Çay,Kola=Coca-Cola=Coca Cola,Ayran,Kahve=Türk kahvesi
Bubble tea,Matcha,Kombucha
Meyve suyu=Portakal suyu=Vişne suyu,Gazoz,Limonata,Süt,Soda=Maden suyu,Bira,Rakı,Şarap,Fanta,Sprite,Ice tea=Soğuk çay,Şalgam=Şalgam suyu,Salep,Boza,Enerji içeceği=Red Bull,Sıcak çikolata,Şerbet
Kefir,Votka,Viski,Nescafe,Latte,Cappuccino,Espresso,Milkshake,Komposto=Hoşaf,Yeşil çay,Bitki çayı,Ihlamur,Adaçayı,Smoothie,Şampanya,Tekila,Cin,Americano,Rom,Kakao,Likör,Tonik,Kokteyl,Nar suyu,Demirhindi şerbeti=Demirhindi,Pepsi,Kuşburnu çayı=Kuşburnu,Papatya çayı,Elma çayı,Limonlu soda,Churchill,Frappe,Uludağ gazozu
Mırra,Menengiç kahvesi=Menengiç,Dibek kahvesi,Lohusa şerbeti,Kımız,Sübye,Turşu suyu,Pekmez şerbeti,Meyan kökü şerbeti=Meyan şerbeti=Biyan balı,Reyhan şerbeti,Osmanlı şerbeti,Hardaliye,Tarçın çayı,Zencefil çayı,Rooibos,Mate,Absent,Cin tonik,Mojito,Margarita,Sangria,Sake,Konyak,Vermut,Aperol=Aperol Spritz,Prosecco,Sıcak şarap,Pina Colada,Atom,Yayık ayranı,Susurluk ayranı,Badem sütü,Yulaf sütü,Soya sütü,Hindistan cevizi suyu,Karadut şurubu=Karadut suyu,Niğde gazozu,Çamlıca,Ouzo,Grappa,Flat white,Cortado,Cold brew,Affogato,Kvas,Lassi,Horchata,Mirinda,Schweppes,Gül şerbeti,Koruk suyu=Koruk şerbeti,Zahter çayı,Kaçak çay,Oralet,Tang,Süvari=Süvari kahvesi,Zerdeçallı süt
Şıra`);

Q('werkzeug','g','Bir el aleti veya tamir aleti söyle',`Çekiç,Tornavida,Testere,Pense,Matkap
Su terazisi,Balta,Kerpeten
İngiliz anahtarı,Anahtar=Somun anahtarı,Eğe=Törpü,Metre=Şerit metre,Kürek,Makas,Fırça,Kazma,Maket bıçağı=Falçata,Şarjlı matkap,Rende,Keser,Alyan=Alyan anahtarı,Mengene,Levye
Mala,Spatula,Spiral=Taşlama=Avuç taşlama,Keski,Lokma takımı=Lokma,Zımpara=Zımpara makinesi,Havya,Kriko,Balyoz,Yan keski,Dekupaj=Dekupaj testere,Kontrol kalemi,Zımba,Tırmık,Çapa,Hilti=Kırıcı,Motorlu testere=Elektrikli testere,Silikon tabancası,Boru anahtarı,İskarpela,Kıl testere,Rulo,Bel,Kaynak makinesi,Gönye,Orak
Kumpas,Mikrometre,Cırcır,Karga burun=Kargaburun,Fort pense,Papağan pense,Kurbağacık,Yıldız anahtar,Tork anahtarı,Freze,Planya,Torna,Çektirme,Kablo soyucu,Pafta,Kılavuz,Rayba,Zımba teli makinesi,Perçin makinesi=Perçin tabancası,Multimetre=Avometre,Şakül=Çekül,Tokmak=Lastik tokmak,Nacak,Bız,Oluklu keski,Elmas uç=Cam elması,Fayans kesme makinesi,Demir makası,Boru kesici,İşkence,Dremel,Sunta testeresi=Daire testere=Sunta kesme,Kancalı bıçak,Örs,Körük,Tırpan,Zıvana=Zıvana kalemi,Nokta=Nokta zımba,Pürmüz,Sıva tahtası,Mastar,Çelik cetvel,Takoz,Dübel tabancası=Çivi tabancası,Kollu testere,Murç,Kompresör,Hava tabancası,Segman pensesi
Külünk`);

Q('kueche','g','Mutfakta kullanılan bir alet veya eşya söyle',`Bıçak,Tencere,Tava,Kaşık,Çatal
Airfryer=Fritöz,Çaydanlık=Demlik,Sarımsak ezeceği=Sarımsak presi
Tabak,Bardak,Rende,Kepçe,Buzdolabı,Fırın,Ocak,Kesme tahtası,Blender,Oklava=Merdane,Bulaşık makinesi,Mikrodalga,Mikser,Süzgeç,Cezve,Tost makinesi,Kevgir,Spatula,Su ısıtıcısı=Kettle,Tepsi,Düdüklü=Düdüklü tencere
Konserve açacağı=Açacak,Çırpıcı,Kase,Havan,Limon sıkacağı=Narenciye sıkacağı,Soyacak,Mutfak robotu,Rondo,Terazi=Mutfak tartısı,Ölçü kabı,Huni,Maşa,Borcam,Mutfak makası,Kek kalıbı,Aspiratör=Davlumbaz,Kahve makinesi,Güveç,Nihale,Tuzluk,Biberlik,Sürahi,Elek,Leğen,Fincan,Tirbuşon,Spatül,Saklama kabı,Eldiven=Fırın eldiveni,Ekmek kızartma makinesi,Fırça=Yağ fırçası,Peçetelik,Derin dondurucu,Ekmek kutusu,Meyve sıkacağı=Katı meyve sıkacağı
Satır,Sac,Masat=Bileyici,Sini,Yastıağaç=Hamur tahtası,Tokmak=Et döveceği=Et tokmağı,Semaver,Kahve değirmeni,Karabiber değirmeni=Değirmen,Zırh,Kıyma makinesi,Mantı kalıbı,Yumurta fırçası,Yumurta dilimleyici,Krema sıkma torbası=Sıkma torbası,Pizza kesici=Pizza ruleti,Dondurma kaşığı,Ceviz kıracağı=Fındık kıracağı,Bakır sahan=Sahan,Wok,Fondü tenceresi,Termometre=Et termometresi,Mandolin=Mandolin dilimleyici,Bakraç,Kurabiye kalıbı,Salata kurutucu,Patates ezici=Püre ezeceği,Elma dilimleyici,Buharlı pişirici,Zeytin çekirdeği çıkarıcı,Yoğurt makinesi,Ekmek yapma makinesi,Pilav makinesi,Şiş,Mangal,Külbastı ızgarası=Izgara,Çay süzgeci,Yağdanlık,Dibek,Pürmüz,Lokma dökme aparatı,Köfte presi,Zester,Tart kalıbı,Silikon mat=Pişirme kağıdı,Kabak oyacağı=Oyacak,Sefer tası
Evirgeç=Evreğeç=Pişirgeç`);

Q('kleidung','g','Bir giysi söyle',`Pantolon,Tişört=T-shirt,Kazak,Gömlek,Çorap,Mont
Kimono,Panço,Şalvar
Elbise,Etek,Ayakkabı,Şort,Ceket,Şapka,Bere,Eldiven,Atkı,Hırka,Kot=Kot pantolon=Jean,Külot=Don,Sütyen,Bluz,Pijama,Eşofman,Kaban,Atlet,Kravat,Sweatshirt=Sweat
Takım elbise,Yelek,Kemer,Mayo,Bikini,Palto,Şal,Başörtüsü=Eşarp,Tayt,Külotlu çorap,Boxer,Pardösü,Gecelik,Bornoz,Tunik,Gelinlik,Smokin,Yağmurluk,Çizme,Bot,Sandalet,Trençkot,Polo=Polo yaka,Crop=Crop top,Salopet,Tulum,Blazer,Fular,Papyon,Abiye,Ferace,Önlük,Kapüşonlu=Hoodie,Deri ceket,Fanila,İçlik,Büstiyer,Terlik,Kasket
Kaftan,Çarşaf,Fes,Sarık,Cepken,Potur,Üç etek,Bindallı,Peştamal,Yemeni,Çarık,Yaşmak,Cübbe,Entari,Zıbın,Patik,Pelerin,Korse,Jartiyer,Kilt,Sari,Toga,Frak,Bolero,Kuşak,Etol,Tozluk,Jile,Bermuda,Kapri,İspanyol paça,Babet,Poşu=Puşi,Fistan,Peruk,Tülbent,Kombinezon,Body,Slip,Haşema,Bandana,Kürk,Tutu,Mintan,İşlik,Jüpon,Aba,Silindir şapka,Anorak,Pantolon askısı,Parka,Panama şapka,Kepenek,Zıpka,Takke,Kalpak,Peçe,Kutnu entari
Göynek`);

Q('koerper','g','Bir vücut parçası veya organ söyle',`Kol,Bacak,Baş=Kafa,El,Göz,Kalp
Dalak,Apandis=Apandisit,Dirsek
Ayak,Burun,Kulak,Ağız,Parmak,Karın,Mide,Akciğer,Karaciğer,Böbrek,Diz,Beyin,Cilt=Deri,Boyun,Omuz,Sırt,Saç,Diş,Dil,Bel
Bağırsak,Popo=Kalça=Kıç,Göğüs,Dudak,Alın,Çene,Yanak,Topuk,Göbek,Göbek deliği,Ense,Tırnak,Bilek=El bileği,Ayak bileği,Kaş,Kirpik,Başparmak,Mesane=İdrar torbası,Pankreas,Safra kesesi,Kaburga,Omurga,Baldır,Uyluk,Koltuk altı,Şakak,Tiroit=Tiroid,Kemik,Kas,Bıyık=Sakal,Avuç,Boğaz,Damar,Penis,Vajina,Rahim,Kasık,Gerdan,Serçe parmak
Diyafram,Yemek borusu,Soluk borusu=Nefes borusu,Gırtlak,Bademcik,Damak,Diş eti,Yumurtalık,Testis,Prostat,Timüs,Hipofiz=Hipofiz bezi,Kulak zarı,Kulak memesi,Retina,İris,Göz bebeği,Kornea,Göz kapağı,Köprücük kemiği,Kürek kemiği,Kuyruk sokumu,Leğen kemiği,Diz kapağı,Kaval kemiği,Menisküs,Aşil tendonu,Pazı=Biseps,Triseps,Onikiparmak bağırsağı=On iki parmak bağırsağı,Kalın bağırsak,İnce bağırsak,Örs,Çekiç,Üzengi,Adem elması,Aort,Omurilik,Beyincik,Böbrek üstü bezi,Lenf düğümü,Yüzük parmağı,Orta parmak,İşaret parmağı,Meme ucu,Burun deliği,Taban=Ayak tabanı,Salyangoz,Kıkırdak,Ön kol,Eklem,Sinir,Uvula=Küçük dil,Göğüs kemiği=İman tahtası,Mitral kapak,Kursak
Bıngıldak`);

Q('element','g','Bir kimyasal element söyle',`Oksijen,Hidrojen,Altın,Demir,Karbon
Uranyum,Helyum,Cıva=Civa
Gümüş,Bakır,Azot=Nitrojen,Alüminyum,Sodyum,Potasyum,Magnezyum,Kalsiyum,Çinko,Kurşun,Kükürt,Klor,Neon,Platin,Bor
Lityum,Titanyum,Fosfor,Kalay,Nikel,İyot,Silisyum=Silikon,Flor,Argon,Kobalt,Plütonyum,Krom,Mangan,Arsenik,Brom,Tungsten=Volfram,Radyum,Radon,Ksenon,Kripton,Berilyum,Kadmiyum,Paladyum,Selenyum
Fransiyum,Sezyum,Baryum,Stronsiyum,Vanadyum,İridyum,Osmiyum,Bizmut,Antimon,Germanyum,Galyum,Polonyum,Toryum,Aynştaynyum=Einsteinyum,Neodimyum=Neodim,Rodyum,Rutenyum,Rubidyum,Tantal,Niyobyum,Molibden,Zirkonyum,İndiyum,Tellür,Talyum,Hafniyum,Renyum,Astatin,Aktinyum,Amerikyum,Küriyum,Kaliforniyum,Fermiyum,Mendelevyum,Nobelyum,Lavrensiyum,Rutherfordiyum,Dubniyum,Seaborgiyum,Bohriyum,Hassiyum,Meitneriyum,Darmstadtiyum,Röntgenyum,Kopernikyum,Nihonyum,Flerovyum,Moskovyum,Livermoryum,Tennesin,Oganesson,Skandiyum,İtriyum,Lantan,Seryum,Praseodim=Praseodimyum,Prometyum,Samaryum,Evropiyum,Gadolinyum,Terbiyum,Disprozyum,Holmiyum,Erbiyum,Tulyum,Lutesyum,Teknesyum,Protaktinyum,Neptünyum,Berkelyum
İterbiyum`);

Q('weltall','g','Uzayda bulunan bir şey söyle',`Güneş,Ay,Yıldız,Mars,Dünya
Kara delik,Plüton,Uydu
Gezegen,Kuyruklu yıldız,Asteroit=Göktaşı,Meteor=Meteorit,Jüpiter,Satürn,Venüs,Galaksi=Gök ada,Samanyolu,Merkür,Neptün,Uranüs,Roket,Uzay istasyonu=ISS=Uluslararası Uzay İstasyonu,Astronot,Uzay gemisi=Uzay mekiği
Yıldız kayması,Uzay çöpü=Uzay çöpleri,Süpernova,Bulutsu=Nebula,Büyük Ayı,Küçük Ayı,Kutup Yıldızı,Andromeda,Hubble=Teleskop=Uzay teleskobu=James Webb,Uzay sondası=Sonda,Krater,Gaz,Toz=Yıldız tozu,Takımyıldızı=Takımyıldız,Güneş sistemi,Karanlık madde,Orion=Avcı,Boşluk=Vakum,Asteroit kuşağı,Radyasyon,Buz,Işık,Çoban Yıldızı,Türksat
Nötron yıldızı,Pulsar=Atarca,Kuasar,Kırmızı dev,Beyaz cüce,Kırmızı cüce,Kahverengi cüce,Karanlık enerji,Titan,Europa,Io,Ganymede=Ganimet,Callisto=Kallisto,Enceladus,Triton,Charon,Phobos,Deimos,Ceres,Eris,Sedna,Makemake,Haumea,Oort bulutu,Kuiper kuşağı,Ötegezegen=Öte gezegen,Sirius=Akyıldız,Betelgeuse=İkizlerevi,Alfa Centauri,Proxima Centauri,Vega,Rigel,Ülker=Süreyya=Pleiades,Solucan deliği,Gama ışını patlaması,Magnetar,Güneş rüzgarı,Voyager,Halley=Halley kuyruklu yıldızı,Rover=Keşif aracı,Kasiyopeia=Koltuk,Kozmik ışın,Yıldız kümesi,Cüce gezegen,Aldebaran,Antares,Kütleçekim dalgası,Atbaşı Bulutsusu,Oumuamua,Göktürk,İmece,Rasat,Sputnik,Güneş lekesi
Tesla=Starman=Tesla Roadster`);

Q('stein','g','Bir değerli taş veya süs taşı söyle',`Elmas=Pırlanta,Yakut,Zümrüt,Safir
Ametist,Kehribar,Pembe kuvars
Opal,Topaz,Yeşim,Turkuaz=Firuze,İnci,Akuamarin,Kuvars,Akik,Oniks,Lal=Granat=Grena
Lapis lazuli=Lapis=Lacivert taşı,Kaplan gözü,Ay taşı=Aytaşı,Turmalin,Malahit,Jasper=Yeşim taşı jasper,Sitrin,Zirkon,Obsidyen,Peridot=Zeberced,Karneol,Hematit,Mercan,Oltu taşı,Lületaşı
Zultanit=Diaspor,Tanzanit,Aleksandrit,Spinel,Labradorit,Aventurin,Krizopras,Dumanlı kuvars,Güneş taşı,Rodonit,Rodokrozit,Beril,Krizoberil,Sodalit,Florit,Larimar,Moldavit,Kalsedon=Mavi kalsedon,Amazonit,Pirit,Morganit,Kunzit,Serpantin,Ametrin,Azurit,Havlit,Sugilit,Apatit,Mor yeşim,Kedi gözü,Yılan taşı,Selenit,Kan taşı=Kantaşı,Krizokol,Dağ kristali=Necef taşı=Necef,Kuvarsit,Demirkıratı,Sardoniks,Iolit,Seraphinite,Ateş opali,Yıldız safir
Benitoit`);

Q('auto','g','Bir otomobil markası söyle',`BMW,Mercedes=Mercedes-Benz,Audi,Fiat=Tofaş,Renault,Volkswagen=VW
Tesla,Ferrari,Togg
Porsche,Opel,Ford,Toyota,Peugeot,Skoda,Seat,Volvo,Honda,Hyundai,Kia,Nissan,Mini=Mini Cooper,Citroen,Dacia,Lamborghini,Bugatti,Mazda
Smart,Suzuki,Mitsubishi,Jeep,Bentley,Rolls-Royce,Maserati,Jaguar,Land Rover=Range Rover,Alfa Romeo,Chevrolet,Subaru,Lexus,Cadillac,McLaren,Aston Martin,Dodge,Lada,Cupra,Chrysler,Mustang,BYD,Maybach,Chery,MG,Anadol,Devrim,Murat,Şahin,Proton
Saab,Lancia,Daihatsu,Lotus,Koenigsegg,Pagani,Trabant,Tata,Infiniti,Buick,GMC,Lincoln,Pontiac,Hummer,Rover,DS,Nio,Genesis,Acura,Isuzu,DeLorean,Daewoo,SsangYong=KGM,Abarth,Morgan,Rivian,Lucid,Polestar,Oldsmobile,Datsun,Geely,Leapmotor,Skywell,Jaecoo,Omoda,Haval=Great Wall,Hongqi,Maxus,Seres,Voyah,Rimac,Austin,Moskviç=Moskvitch,Volga,Alpine,Ram,Karsan,Etox,Geo,Mahindra,Wartburg,Talbot,Triumph,Studebaker,Packard,Hispano-Suiza,Lynk & Co,Xpeng,Plymouth,Aro,Zastava=Yugo,Tatra,Faraday Future
Onuk=Onuk Sazan`);

Q('tasten','g','Tuşu veya düğmesi olan bir şey söyle',`Klavye,Piyano,Kumanda,Telefon=Cep telefonu
Akordeon,Asansör,Daktilo
Bilgisayar=Laptop,Hesap makinesi,Gömlek,Oyun kolu=Gamepad=Joystick,Mouse=Fare,Ceket,Radyo,Televizyon,Mikrodalga,Zil=Kapı zili,Çamaşır makinesi,Bulaşık makinesi,Yazıcı
Pantolon,Hırka,Mont=Kaban=Palto,Kahve makinesi,ATM=Bankamatik,Fotoğraf makinesi=Kamera,Org,Işık=Elektrik düğmesi=Lamba,Araba=Otomobil,El feneri,Saat=Çalar saat=Dijital saat,Otomat,Playstation=Oyun konsolu=Xbox,Kasa=Yazar kasa,Trafik lambası,Direksiyon,Fırın,Ocak,Klima,Walkman,Elektrik süpürgesi,Blender,Atari,Tetris,POS cihazı=POS makinesi,Fön makinesi
Klarnet,Saksafon,Trompet,Flüt,Nevresim=Yastık kılıfı,Faks,Araba anahtarı,Alarm,Çelik kasa,Kronometre,Telsiz,Ankesörlü telefon,Diafon=Diyafon=Megafon,Mikser=Ses mikseri,Tansiyon aleti,Termostat=Kombi,Uzaktan kumandalı araba,Jukebox=Müzik kutusu,İşitme cihazı,Oyuncak ayı,Koltuk=Chester koltuk,Uçak=Kokpit,Teyp,Pikap,Zikirmatik,Navigasyon,Otobüs,Fotokopi makinesi,Elektrikli diş fırçası,Ütü,Tartı,Dikiş makinesi,Mors aleti,Çağrı cihazı,Langırt=Tilt=Pinball,Şifreli kilit,Turnike,Denizaltı,Yarışma butonu=Buton,Cübbe,Yelek,Nükleer çanta,Ekmek kızartma makinesi,Pompa=Benzin pompası,Şarjlı matkap,Metronom,Bas gitar pedalı=Pedal
Stenotip=Steno makinesi`);

Q('raeder','g','Tekerleği olan bir şey söyle',`Araba=Otomobil,Bisiklet,Otobüs,Motosiklet=Motor,Kamyon
Alışveriş arabası=Market arabası,Kaykay,Bavul=Valiz
Scooter=Elektrikli scooter,Tren,Bebek arabası,Tekerlekli sandalye,Traktör,Paten,Uçak,Tramvay,El arabası,Üç tekerlekli bisiklet,Taksi,Minibüs=Dolmuş,Kamyonet,Tır,At arabası,Metro,Römork
Ofis koltuğu=Ofis sandalyesi=Sandalye,Karavan,Ambulans,İtfaiye=İtfaiye aracı,Polis arabası,ATV,Çöp konteyneri=Çöp kutusu,Pazar arabası,Çim biçme makinesi,Go-kart,Forklift,Tank,Fayton,Biçerdöver,Elektrikli süpürge,Çekici,Kepçe,Dozer,Sepet=Tekerlekli sepet,Oyuncak araba,Jip,Limuzin,Servis arabası,Mobilet=Moped,Yük arabası,Simitçi arabası=Simit arabası,Sedye,Yürüteç,Kağnı,Metrobüs
Hasta yatağı,Çekçek,Hoverboard,Segway,Robot süpürge,Mars aracı=Rover,Drezin,Savaş arabası,Lunapark treni=Hız treni,Dönme dolap,Tekerlekli ayakkabı=Heelys,Cenaze arabası,Beton mikseri,Silindir,Vinç,Top arabası=Top,Çeyiz arabası,Çekçekli çanta=Çekçek çanta,Tornet=Bilyeli araba,Longboard,Tek tekerlekli bisiklet,Tandem bisiklet=Tandem,Su değirmeni,Çıkrık,Çömlekçi çarkı,Hamster çarkı,Bilgisayar faresi=Mouse,Sürgülü kapı,Kamera arabası,Golf arabası,Çay arabası,Kokoreç arabası=Seyyar tezgah,Pilav arabası,Makara,Motokros,Karting,Lokomotif,Vagon,Zırhlı araç,Pat pat=Patpat,Uçak merdiveni,Bagaj arabası,Troleybüs,Nostaljik tramvay,Tulumba arabası,Serum askısı
Triportör`);

Q('verlieren','g','İnsanın kaybedebileceği bir şey söyle',`Anahtar,Para,Telefon,Cüzdan
Akıl=Aklını,Hafıza,Kendini=Kendi
Zaman=Vakit,Umut,Çorap,Yüzük=Alyans,Küpe,Saç,Diş,Maç=Oyun,İş,Sabır,Arkadaş=Dost,Gözlük,Kilo,Kimlik,Aşk=Sevgili,Hayat=Can,Güven,Şemsiye,Kalem,Kontrol
Bahis=İddia,Yol,Yön,Denge,Cesaret,Kan,İtibar,Onur=Gurur=Şeref=Namus,Heyecan,Motivasyon,Eldiven,Kumanda,Ses,Köpek=Kedi=Evcil hayvan,Kredi kartı=Kart,Aile,Bilinç,İştah,Savaş,Özgüven,İnanç,Saygı,Ev,Çocuk,Ehliyet,Seçim,Dava,Bilet,Sağlık,Çakmak,Kulaklık,Çanta,Haysiyet,Rüya=Hayal,Uyku,Neşe,Huzur,Tat=Lezzet,Konsantrasyon=Odak=Dikkat,Pasaport,Toka,Şans,Fırsat
Masumiyet,Bekaret,Lens,Şampiyonluk,Kupa,Taht,Bağlantı=Sinyal,Toprak,Özgürlük,Vatandaşlık,Vatan,Görme yetisi=Görme=Göz,İşitme,Bavul=Valiz,Mizah,Ayakkabı,Şifre,Rekor,Değer,Garanti,Puan,Renk,Uzuv=Kol=Bacak,Gerçeklik=Gerçeklik algısı,Hız,Taç,İvme,Ritim,Servet=Miras,Tasma,Makam=Koltuk,İrtifa,Gençlik,Güzellik,Cennet,Vicdan,Miğfer,Rota,Üstünlük,Ruh,Zihin,Yetki,Müşteri,Oy,Reyting,Form=Kondisyon,Tespih,Bilye,Yaka düğmesi=Düğme,Silgi,Nişan,Takipçi,Kolye,Kemik=Kemik yoğunluğu,Tapu,Mevzi=Cephe
Gölge`);

Q('klebt','g','Yapışkan bir şey söyle',`Yapıştırıcı=Tutkal=Uhu,Bal,Sakız,Bant=Koli bandı=Selobant
Reçine=Çam reçinesi,Pamuk şeker,Japon yapıştırıcısı=Süper yapıştırıcı
Sticker=Çıkartma=Etiket,Yara bandı,Reçel,Şeker,Pul,Post-it=Yapışkanlı not kağıdı,Lolipop,Pekmez,Karamel,Nutella,Çikolata,Baklava,Hamur,Ağda,Lokum
Örümcek ağı,Kan,Dondurma,Slime,Zift=Katran,Tutkallı kağıt,Duvar kağıdı,Kola,Ter,Sinek kağıdı=Sinek bandı,Silikon,Boya,Oyun hamuru,Jelibon,Çocuk eli=El,Mum=Balmumu,Pıtrak,Cırt cırt,Yağ,Şerbet,Sümük,Patafix=Hamur yapıştırıcı,Macun,Şurup,Künefe,Lokma,Tatlı,Pestil,Zamk,Marmelat,Akide şekeri,Tahin,Salyangoz,Elma şekeri,Meyve suyu,Kaymak
Fare kapanı=Fare yapışkanı,Mesir macunu,Macun şekeri=Osmanlı macunu,Kurbağa,Kertenkele=Geko,Marshmallow,Vernik,Melas,Saç spreyi,Jöle,Epoksi,Mochi,Çamur,Geçici dövme=Dövme,Hurma,Asfalt,Nikotin bandı,Gluten,Böcekçil bitki=Güneş gülü,Meyan balı,Nuga=Koz helva,Diş protezi yapıştırıcısı,Arap zamkı,Jelatin,Kağıt bant,Yumurta akı,Yumurta sarısı,Kaşar peyniri=Eriyen peynir,Agav şurubu,Akçaağaç şurubu,Keçiboynuzu pekmezi,Cezerye,Hünnap,Nişasta,Pirinç=Lapa pilav,Zamklı zarf=Zarf,Derz dolgusu,Köpük=Montaj köpüğü,Protez tırnak yapıştırıcısı,Damla sakızı,Kına,Çiriş,İncir sütü,Ökse=Ökse otu
Kitre`);

Q('farbe','g','Bir renk veya renk tonu söyle',`Kırmızı,Mavi,Yeşil,Sarı,Siyah,Beyaz
Turkuaz,Mor,Eflatun
Turuncu,Pembe,Kahverengi,Gri,Lacivert,Bej,Bordo,Altın=Altın sarısı,Gümüş,Lila,Açık mavi,Krem,Haki
Fuşya,Camgöbeği,Mürdüm,Füme,Hardal,Vişneçürüğü=Vişne çürüğü,Gök mavisi,Fıstık yeşili,Mint=Mint yeşili,Zümrüt yeşili,Buz mavisi,Bronz,Zeytin yeşili,Petrol mavisi=Petrol yeşili=Petrol,Pudra=Pudra pembesi,Gül kurusu,Somon,Taba,Vizon,Mercan,Koyu mavi,Koyu yeşil,Açık yeşil,Limon sarısı,Ten rengi,Çivit mavisi=Çivit,Saks mavisi=Saks,Magenta=Macenta,Kiremit=Kiremit rengi,Nar çiçeği,Antrasit,Yavruağzı,Cyan,Bebek mavisi,Neon yeşili
Tavşankanı,Kavuniçi,Patlıcan moru=Patlıcan,Şarabi,Leylak,Gece mavisi,Kobalt mavisi=Kobalt,Kestane=Kestane rengi,Karamel,Safran sarısı=Safran,Al,Ak,Kara,Kızıl,Bakır=Bakır rengi,Toprak rengi,Kum rengi=Kum,Parlament mavisi=Parlament,Okyanus mavisi,Çağla yeşili=Çağla,Su yeşili,Çimen yeşili=Çim yeşili,Civciv sarısı,Kanarya sarısı,Fildişi,Sedef,Ekru,Kan kırmızısı,Alev kırmızısı,Bayrak kırmızısı,Kök boya=Kökboya,Galibarda,Erguvani=Erguvan,Menekşe,Kına rengi=Kına,Tarçın,Devetüyü,Kurşuni,Küf yeşili,Nefti,Tirşe,Ördekbaşı yeşili=Ördekbaşı,Ultramarin,Oksit sarı,Sepya,İndigo,Kehribar,Barut rengi,Demirkırı,Şeker pembesi,Çingene pembesi,Vapur dumanı,Güvercin boynu,Kuzguni,Çakır,Ela,Samani,Zifiri
Aşı boyası=Aşı boyası kırmızısı`);

Q('spiel','g','Bir masa, kart veya grup oyunu söyle',`Okey,Tavla,Satranç,Monopoly,Uno
Catan,Risk,Vampir Köylü
Tabu,Dama,Batak,King,Pişti,Poker,Jenga,İsim şehir=İsim şehir hayvan,Kızma birader,Scrabble,Domino,Sessiz sinema,51=Elli bir,101=Yüz bir=Yüzbir okey,Tombala,Hafıza oyunu,Bingo
Konken,Papaz kaçtı,Remi=Remi oyunu,Solitaire=Solitaire kart oyunu=Pasyans,Cluedo,Trivial Pursuit,Twister,Blackjack=Yirmi bir,Amiral battı,XOX=SOS,Adam asmaca,Mikado,Dokuz taş,Rummikub,Codenames,Dixit,Şişe çevirmece,Go,Mangala,Kelime oyunu=Kelimelik,Zar oyunu=Zar,Yılanlar ve merdivenler=Yılan merdiven,Bilardo,Langırt,Exploding Kittens=Patlayan kedicikler,Cards Against Humanity,Eşli batak=İhaleli batak,Altmış altı=66,Üç taş,Puzzle=Yapboz,Rulet
Bezik,Briç,Prafa,Blöf,Kaptıkaçtı,Hoşkin,Preferans,Bom,Otuz bir=31,Kanasta,Bakara=Baccarat,Hanabi,Azul,Carcassonne,Ticket to Ride,Pandemic,Splendor,Terraforming Mars,7 Harikalar=7 Wonders,Munchkin,Agricola,Dominion,Dobble,Stratego,Mahjong,Reversi=Othello,Halma,Katamino,Dungeons & Dragons=DnD,Kulaktan kulağa,Yüzük oyunu=Fincan oyunu,Aşık=Aşık oyunu,Dokuztaş,Beş taş,Scythe,Gloomhaven,Pictionary,Activity,Dört bir sırada=Connect Four=4'lü bağla,Yahtzee,Kakuro,Barbut,Alman okeyi,Çift okey,Kaçkaç=Maça kızı=Maça kızı kaçtı,Fanorona,Shogi,Vist,Banko,Hex,İstanbul=İstanbul oyunu,Hive,Saboteur=Sabotajcı
Peçiç`);

Q('schreibtisch','g','Çalışma masasının üstünde duran bir şey söyle',`Bilgisayar=Laptop,Kalem=Tükenmez kalem=Kurşun kalem,Defter,Kitap,Lamba=Masa lambası
Bitki=Saksı=Kaktüs,Post-it=Not kağıdı=Yapışkanlı not,Kahve=Kahve fincanı
Klavye,Mouse=Fare,Monitör=Ekran,Telefon,Kağıt,Silgi,Cetvel,Makas,Kalemlik,Zımba,Takvim,Dosya=Klasör,Bardak=Kupa,Yazıcı,Çerçeve=Fotoğraf=Resim,Ajanda,Mousepad=Fare altlığı
Ataş=Ataç,Kalemtıraş,Hesap makinesi,Bant,Fosforlu kalem,Yapıştırıcı,Şarj aleti=Kablo,Kulaklık,Hoparlör,Saat,Su şişesi=Su,Zarf,Dolma kalem,USB bellek=USB=Flash bellek,Anahtar,Gönye,Pergel,Gözlük,Evrak=Belge,Atıştırmalık=Bisküvi=Çikolata,Peçete=Mendil,Fatura,Web kamerası=Kamera,Mikrofon,El kremi,Toz,Tablet,Delgeç,İsimlik,Not defteri,Kolonya,Çay=Çay bardağı,Kartvizit,Test kitabı
Raptiye,Kaşe=Mühür,Istampa,Kağıt ağırlığı,Mektup açacağı,Mürekkep=Hokka,Küre=Dünya küresi=Yer küre,Docking station,Evrak rafı=Evraklık,Daksil=Tipeks,Modem=Router,Harici disk=Hard disk,Newton beşiği=Newton topları,Mikroskop,Pul,Daktilo,Ses kayıt cihazı,Zımba teli,Lastik,Stres topu,Rubik küp=Zeka küpü,Sözlük,Çizim tableti,Kedi,Kitap ayracı,Vazo=Çiçek,Vantilatör=Fan,Çöp kutusu,Bayrak=Masa bayrağı,Sümen,Atatürk büstü=Büst,Nazar boncuğu,Biblo,Kül tablası=Küllük,Maket bıçağı,Projeksiyon,Kitap desteği=Kitap tutucu,Mum,Büyüteç,Kartlık,Para kasası,Dekont,Hap=İlaç,Pil,Göz damlası,Laptop standı,Rozet,Sekreterlik,Kesim matı,Oda kokusu,Kumbara
Divit`);

Q('strand','g','Plajda görülen bir şey söyle',`Kum,Deniz=Su,Şemsiye=Güneş şemsiyesi=Plaj şemsiyesi,Havlu=Plaj havlusu,Şezlong
Cankurtaran,Mısırcı=Mısır,Deniz kabuğu
Palmiye,Bikini,Mayo,Kumdan kale,Güneş,Top=Deniz topu,Dondurma=Dondurmacı,Martı,Güneş kremi,Kova,Kürek,Bot=Tekne=Kayık,Yengeç,Taş=Çakıl,Dalga,Terlik,Güneş gözlüğü,Simit=Can simidi=Şişme simit
Yosun,Voleybol=Voleybol filesi=Plaj voleybolu,Gemi,Deniz yatağı,İnsan=İnsanlar=Turist,Büfe=Kafe=Bar=Beach club,Buzluk,Kolluk,İskele,Deniz feneri,Yelkenli,Denizyıldızı,Denizanası,Balık,Köpek,Çöp=Plastik şişe,Frizbi,Şnorkel=Deniz gözlüğü=Palet,Kitap,Şapka=Hasır şapka,Karpuz,Ayak izi,Jet ski,Uçurtma,Midyeci=Midye=Midye dolma,Simitçi,Çocuk=Çocuklar,Soyunma kabini,Duş,Kamp sandalyesi,Çadır,Hasır,Plaj çantası,Sörf=Sörf tahtası=Sörfçü,Mangal,Semaver=Termos,Güneş yanığı,Çekirdek
Şamandıra,Kumul,Dalgakıran,Muz=Banana=Muz botu,Uçurtma sörfü=Kitesurf,Deniz bisikleti,Gün batımı,Ufuk,Çapa,Balık ağı,Metal dedektörü,Hamak,Dürbün,Pareo,Hindistan cevizi,Denizkestanesi,Kayalık=Kaya,Caretta=Caretta caretta=Kaplumbağa,İzmarit,Raket=Plaj raketi=Tenis raketi,Kano,Mavi bayrak,Köpük,Balıkçı,Olta,Köfte ekmek,Gözleme=Gözlemeci,Paraşüt=Parasailing,Tuz,Kum zambağı,Şişe içinde mektup=Şişedeki mesaj,Uyarı levhası=Tabela,Lokmacı=Lokma,Drone,Fotoğrafçı,Müzik=Hoparlör,Kum saati,Bavul,Ördek,Kıyı=Sahil,Su kaydırağı,Buzlu badem=Bademci,Peştamal,Tavla,Kabuklu badem,Çardak=Kamelya
Deniz minaresi=Şeytan minaresi`);

Q('mythos','g','Mitolojik veya masalsı bir varlık söyle',`Ejderha,Tek boynuzlu at=Unicorn,Zeus,Deniz kızı=Denizkızı
Medusa,Anka kuşu=Zümrüdüanka=Anka=Phoenix,Pegasus
Cüce,Peri,Dev,Cadı,Vampir,Kurt adam,Thor,Cin,Poseidon,Hades,Herkül=Herakles,Odin,Şahmeran,Hayalet,Afrodit,Athena,Apollon=Apollo,Troll,Elf,Zombi,Goblin
Hera,Ares,Artemis,Hermes,Sfenks,Loki,Kerberos,Kraken,Tepegöz,Minotor=Minotaur,Kiklop,Yeti,Kentaur=Sentor=At adam,Satir,Aşil=Akhilleus,Odysseus,Umacı=Öcü,Gulyabani,Karabasan,Alkarısı=Al karısı=Albastı,Simurg,Nympha=Su perisi,Eros=Cupid,Hidra=Hydra,Bigfoot=Koca ayak,Van Gölü Canavarı,Nessie=Loch Ness canavarı,Anubis,Ra,Osiris,İsis,Keloğlan,Büyücü,Hızır,Grifon,Ork,Venüs,Mars,Ülgen=Bay Ülgen,Erlik=Erlik Han,Umay=Umay Ana,Asena,Tanrıça Kibele=Kibele,Lokman Hekim
Hüma=Hüma kuşu,Burak,Yecüc Mecüc,Dabbetülarz=Dabbe,Çarşamba karısı=Çarşamba,Hınkır Munkur=Munkar Nekir,Demirkıynak,Karakoncolos,Congolos,Yelbegen,Abra,Kayra=Kayra Han,Kızagan,Mergen,Ayzıt,Ötüken,Su iyesi,Ev iyesi,Tulpar,Bozkurt,Karakura,Hınkırmunkur,Enkidu,Gılgamış,İştar,İnanna,Marduk,Tiamat,Tarhun=Teşup,Prometheus,Orpheus,Sisifos,Atlas,Pandora,Persephone,Dionysos,Hephaistos,Gaia,Kronos,Midas,Narkissos,Horus,Set,Thoth,Bastet,Fenrir,Freya,Valkür,Leviathan,Behemot,Banshee,Leprikon=Leprechaun,Basilisk,Harpi,Kimera=Khimaira,Sirenler=Siren,Charon=Kharon,Hipogrif,Kitsune,Baba Yaga,Golem,Ganeşa,Şiva,Chupacabra,Bellerophontes,Truva atı,Helen,Rüstem,Zaloğlu Rüstem,Dehhak,Demirci Kawa=Demirci Kava,Arçura=Archura
Şüreli=Şürele`);

Q('nudel','g','Bir çorba çeşidi söyle',`Mercimek=Mercimek çorbası,Ezogelin,Tarhana,Yayla=Yayla çorbası
İşkembe,Kelle paça=Kellepaça,Beyran
Domates=Domates çorbası,Tavuk suyu=Tavuk çorbası,Şehriye=Şehriye çorbası=Tel şehriye,Mantar=Mantar çorbası,Yoğurt çorbası,Sebze çorbası,Düğün çorbası,Brokoli çorbası,Balık çorbası,Paça=Ayak paça,Süzme mercimek
Kremalı mantar,Lahana çorbası=Karalahana çorbası,Yüksük çorbası,Ispanak çorbası,Ramen,Kabak çorbası=Balkabağı çorbası,Un çorbası,Pirinç çorbası,Analı kızlı,Erişte çorbası,Nohut çorbası,Toyga=Toyga çorbası,Kremalı domates,Bezelye çorbası,Borş=Borç,Beyin çorbası,Soğan çorbası,Patates çorbası,Havuç çorbası,Yeşil mercimek,Bamya çorbası,Arpa şehriye,Buğday çorbası,Terbiyeli tavuk,Dil paça,Kuzu kelle,Semizotu çorbası,Erişteli mercimek=Erişteli yeşil mercimek
Lebeniye,Mahluta,Alaca=Alaca çorba,Kesme aşı=Kesme çorba,Tutmaç,Arabaşı=Arabaşı çorbası,Ayran aşı,Helle=Helle çorbası,Dövme çorbası,Oğmaç=Omaç=Ovmaç,Sütlü çorba,Batırık,Tirit,Ekşili çorba,Püşürük,Gendime,Cılbır,Miyane=Miyane çorbası,Pancar çorbası=Karadeniz pancar çorbası,Mısır çorbası=Korkota,Kulak çorbası,Mantı çorbası=Tatar çorbası,Umaç,Misket çorbası,Badem çorbası,Isırgan çorbası,Gazpacho=Gaspaço,Miso,Pho,Tom yum,Minestrone,Gulaş,Lakşa,Bouillabaisse,Hamsi çorbası,Tandır çorbası,Kereviz çorbası,Karnabahar çorbası,Kuşkonmaz çorbası,Göce çorbası=Göce tarhanası,Uşak tarhanası,Kızılcık tarhanası,Maraş tarhanası,Üzlemeli çorba,Muhliya=Moloheya,Dul avrat=Dul avrat çorbası,Topalak=Topalak çorbası,Zırva,Keledoş,Çatal çorbası,Çirli çorba,Şalgam çorbası,Fellah köftesi,Lepe
Gılorık=Gılorik`);

Q('loecher','g','Üzerinde delik olan bir şey söyle',`Peynir=Kaşar=Gravyer,Çorap,Süzgeç=Kevgir,Simit,Elek
Golf sahası,Kaval=Flüt,Donut
Sünger,Düğme,Ağ=Balık ağı=File,Yol=Asfalt,Pantolon=Kot,Kemer,Burun,İğne,Kulak=Kulak memesi,Kale=Kale ağı,Ayakkabı,Çit=Tel çit,Priz,Tuzluk,Kağıt,Terlik=Crocs,Bowling topu,Ozon=Ozon tabakası,Duvar,Halka
Gider=Lavabo gideri,Köstebek yuvası=Köstebek deliği,Duş başlığı,CD=Plak,Diş=Çürük diş,Dantel,Gitar=Bağlama,Tenis raketi,Rende,Yüzük,Anahtar,Çay süzgeci,Piercing,Küpe,Lastik=Tekerlek,Pota,Somun,Bilardo masası,Bisküvi,Sulama kabı=Süzgeçli kova,Sineklik,Cilt=Gözenek=Deri,Boncuk,Tespih,Delgeç,Hoparlör,Kazak,Makarna,Külotlu çorap,Kuş evi,Petek=Arı peteği=Bal peteği,Bütçe=Cep,Tavan,Lokma,Halka tatlısı,Ney,Zurna,Klarnet,Boru,Cibinlik
Lif=Kabak lifi,Rögar=Rögar kapağı=Logar kapağı,Ponza taşı,Mercan,Tuğla,Kirli sepeti,Izgara=Mazgal,Tünel,Matkap ucu,Kafatası,Testere,Ağaç kovuğu=Ağaç,İğne deliği,Çamaşır makinesi kazanı,Market arabası=Alışveriş arabası,Maske=Kar maskesi,Peri bacası,Dübel,Nargile,Pipo,Yaprak,Mağara,Ekmek=Bazlama,Krep=Kaygana=Akıtma,Baca,Güvercinlik,Kuyu,Hokey maskesi,Fırın tepsisi,Nal,Kazan,Kanun=Yasa,Gömlek,Eldiven,Pul=Damga pulu,Kalbur,Biberlik,Kepçe,Kartvizit,Obruk,Mum,Yular,Lotus,Tencere kapağı,Alibi=Mazeret,Hafıza,Dalgıç kıyafeti,Kolye ucu,Makara,Etiket,Ok hedefi=Hedef tahtası
Delikli kuruş=Delikli para`);

// ---------- Kelimeler
Q('sagen','w','„Söylemek“ yerine kullanılabilecek bir fiil söyle',`Konuşmak,Anlatmak,Demek
Fısıldamak,İddia etmek,Beyan etmek
Bağırmak,Sormak,Cevaplamak=Cevap vermek=Yanıtlamak,Açıklamak,Belirtmek,İfade etmek,Bildirmek,Haykırmak,Aktarmak,Seslenmek,Dile getirmek,Sohbet etmek,Dedikodu yapmak
Vurgulamak,Mırıldanmak,Homurdanmak,Eklemek,İtiraf etmek,Duyurmak,İlan etmek,Haber vermek,Nakletmek,İletmek,Bahsetmek,Söz etmek,Değinmek,Kekelemek,Gevelemek,Zırvalamak=Saçmalamak,Tartışmak,Şikayet etmek,Rica etmek,Emretmek,Önermek=Teklif etmek,Savunmak,Çığlık atmak,Dillendirmek,Lafa karışmak,İtiraz etmek,Uyarmak,Öne sürmek=İleri sürmek,Sızlanmak,Yakınmak,Okumak,Laf atmak,Lafı gevelemek,Söylenmek,Ağzından kaçırmak,Yalan söylemek
Buyurmak,Telaffuz etmek,Zikretmek,Arz etmek,İzah etmek,Tebliğ etmek,Vızıldanmak,Dırdır etmek,Çene çalmak,Lakırdı etmek,Hitap etmek,Hatırlatmak,Fısıldaşmak,Tekrarlamak,Kelam etmek,Beyanda bulunmak,İhbar etmek,Ötmek,Gammazlamak,İspiyonlamak,Fikir beyan etmek,Nutuk atmak,Nutuk çekmek,Lafazanlık etmek,Laklak etmek,Tıslamak,Kükremek,Gürlemek,Hırlamak,Zırlamak,Hıçkırmak,Rivayet etmek,Vaaz vermek,Yemin etmek,Ant içmek,Müjdelemek,İma etmek,Çıtlatmak,Dem vurmak,Laf sokmak,Ağız açmak,Atıp tutmak,Dikte etmek,Özetlemek,Tasvir etmek,Betimlemek,Öğütlemek,Tembihlemek,İkrar etmek,Mızmızlanmak,Lafügüzaf etmek
Serdetmek`);

Q('gehen','w','„Yürümek“ yerine kullanılabilecek, yaya hareket bildiren bir fiil söyle',`Koşmak,Gitmek,Gezmek
Dolaşmak,Sürünmek,Adımlamak
Emeklemek,Zıplamak,Atlamak,İlerlemek,Topallamak,Sendelemek,Tırmanmak,Sıçramak,Seğirtmek,Gezinmek,Kaçmak,Sallanmak,Hoplamak
Aylaklık etmek,Volta atmak,Turlamak,Yalpalamak,Seyirtmek,Sekmek,Aksamak,Paytak paytak yürümek=Paytaklamak,Tur atmak,Fırlamak,Sokulmak,Parmak ucunda yürümek,Uygun adım yürümek,Kovalamak,Yaklaşmak,Uzaklaşmak,Avarelik etmek,Tökezlemek,Tabana kuvvet kaçmak=Tabanları yağlamak,Yola koyulmak,Süzülmek,Salınmak,Taban tepmek,Arşınlamak,Dolanmak,Depar atmak,Yol almak,Sıvışmak,Ayak sürümek=Ayaklarını sürümek,Göçmek,Gelmek,Girmek,Çıkmak,İnmek,Geçmek,Seyahat etmek,Hızlanmak,Yarışmak
Sürtmek,Tıpış tıpış gitmek,Yelmek,Kırıtmak,Seke seke gitmek,Fink atmak,Piyasa yapmak,Yaylanmak,Tüymek,Toz olmak,Kirişi kırmak,Sinsice yaklaşmak,Hacca gitmek,Dört nala koşmak,Tırıs gitmek,Rap rap yürümek,Merdiven çıkmak,Yol tepmek,Dağa çıkmak,Doğa yürüyüşü yapmak,Sel gibi akmak=Akın etmek=Akmak,Geri geri gitmek=Gerilemek,Dümdüz gitmek,Sürüklenmek,Sekiyerek gitmek,Ayak uydurmak,Aşındırmak,Adım atmak,Geziye çıkmak,Badi badi yürümek=Badiklemek,Yollara düşmek,Yayan gitmek,Tin tin yürümek,Kaldırım mühendisliği yapmak,Kaldırım aşındırmak,Sallapati yürümek
Pıtı pıtı yürümek=Pıtırdamak`);

Q('schoen','w','„Güzel“ yerine kullanılabilecek bir sıfat söyle',`Hoş,Tatlı,Çekici,Harika,Şirin
Zarif,Estetik,Alımlı
Muhteşem,Mükemmel,Yakışıklı,Şık,Sevimli,Seksi,Nefis,Şahane,Güzelim,Etkileyici,Büyüleyici,İyi,Süslü,Havalı,Olağanüstü,Fıstık=Fıstık gibi
Göz alıcı,Göz kamaştırıcı,Cazibeli,Cazip,Albenili,Albenisi olan,Enfes,Müthiş,Fevkalade,Latif,Hoşa giden,Nazik,Asil,Kusursuz,Eşsiz,Görkemli,Parlak,Işıltılı,Ahenkli,Zevkli,Cici,Afet=Afet gibi,Bakımlı,Endamlı,Dilber,Taş gibi=Taş,Ay parçası=Ay parçası gibi,Masalsı,Rüya gibi,Cennet gibi,Efsane,Sempatik,Fotojenik,Nadide,Ahu=Ahu gözlü,Harikulade,Sıra dışı,Uyumlu,Hayran bırakan
Dilrüba,Peri gibi,Huri gibi,Fidan gibi=Fidan boylu,Ceylan gibi=Ceylan gözlü,Nur yüzlü,Nurlu,Pürüzsüz,İnce,Narin,Nazenin,Fettan,Cilveli,Gözde,Seçkin,Seçme,Mutena,Muazzam,Gösterişli,İhtişamlı,Mest edici,Gönül çelen,İç açıcı,Pitoresk,Şairane,Lirik,Enteresan,Bedii,Leziz,Güzide,Biçimli,Boylu poslu,Şuh,Alengirli,Civan,Işveli=İşveli,Ferah,Güleç,Ballı,Âlâ=Ala,Dört dörtlük,Göksel,İlahi,Yakıcı,Afili,Şeker gibi=Şeker,Dilnişin,Dilfüruz
Dilfirib`);

Q('doppelvokal','w','Sonu „ğ“ ile biten bir kelime söyle',`Dağ,Yağ,Ağ
Çağ,Çığ
Bağ,Sağ,Beğ,Sığ
Iğ,Doğ,Boğ,Yığ,Uludağ,Tekirdağ,Elmadağ,Ortaçağ,Eğ,Değ,Karadağ,Akdağ
Otağ,Bozdağ,Kazdağ,Çiğ,Yeğ,Öğ,Emirdağ,Babadağ,Ağrıdağ,İlkçağ,Yeniçağ,Yakınçağ,Eskiçağ,Tığ,Aladağ,Beydağ,Nemrutdağ,Başbuğ,Uluğ,Karacadağ,Gökdağ,Kızıldağ,Altındağ,Dumanlıdağ,Akçadağ,Yanardağ,Hasandağ,Karabağ,Buzulçağ,Kağ
Tuğ`);

Q('haus','w','„-hane“ ile biten bir kelime söyle',`Hastane=Hastahane,Eczane=Eczahane,Postane=Postahane,Kahvehane
Kütüphane,Meyhane,Pastane=Pastahane
Çayhane,Kıraathane,Dershane=Dersane,Hapishane,Yemekhane,Kerhane=Genelhane,Yatakhane,Matbaahane=Basımhane,Muayenehane,Kumarhane,Birahane,Çamaşırhane,Tımarhane
İmalathane,Tersane=Tershane,Ameliyathane,Batakhane,Bilardohane,Darphane,Ticarethane,Yazıhane,Gümüşhane,Kağıthane,Mezbahane=Salhane,Boyahane,Doğumhane,Şifahane,Rasathane,Çilehane,Balıkhane,Yetimhane,Misafirhane,Depohane,Aşhane,Tamirhane,Bakımhane,Tophane,Demirhane,Semahane=Semahhane,Dökümhane,Gasilhane,İbadethane,Buzhane,Marangozhane
Mehterhane,Kuşhane,Nakkaşhane,Baruthane,Debbağhane=Tabakhane,Şekerhane,Esirhane,Kalhane,Kiremithane,Tuğlahane,Çinihane,Helvahane,Yağhane,Mumhane,Şaraphane,Simithane,Peynirhane,Zindanhane,Nezarethane,Sebilhane,Mevlevihane,Fişekhane,Humbarahane,Feshane,Telgrafhane,Arşivhane,Hazinehane,Emanethane,Haddehane,Kireçhane,Dikimhane,Sorguhane,İplikhane,Kimyahane,Bozahane,Miskinhane,Cüzzamhane,Divanhane,Tavhane,Mühendishane,Tıphane,Resimhane,Kayıkhane,Tütünhane,Arabahane,Vezirhane,Çuhahane,Kârhane=Karhane,Ulufehane,Fakirhane,Baskıhane,Cephane
Muvakkithane`);

Q('wasser','w','„Baş-“ ile başlayan bir kelime söyle',`Başkan,Başkent,Başarı,Başlık
Başrol,Başparmak,Başıboş
Başbakan,Başlangıç,Başlamak,Başak,Başörtüsü,Başhekim,Baş,Başka,Başvuru,Başarılı,Baştan,Başharf=Baş harf,Başsağlığı,Başucu
Başkomutan,Başsavcı,Başöğretmen,Başyazar,Başmüfettiş,Başrahip,Başaşağı,Başıbozuk,Başvurmak,Başarısız,Başarmak,Başkanlık,Başlatmak,Başkaldırı,Başkalaşım,Başına buyruk,Başağrısı=Baş ağrısı,Başbuğ,Başaltı,Başyapıt,Baştankara,Baştan savma,Baştan çıkarmak,Başbaşa=Baş başa,Başgarson,Başhemşire,Başçavuş,Başkomiser,Başköşe,Başlıca,Başlı başına
Başpehlivan,Başaktör,Başmakale,Başmüezzin,Başkonsolos,Başdanışman,Başbayi,Başeser,Başat,Başgöstermek,Başıkabak,Başkahraman,Başmelek,Başmisafir,Başoyuncu,Başteknisyen,Başvekil,Başvezir,Başyaver,Başyıldız,Başyardımcı,Başasistan,Başkişi,Başkalfa,Başkâtip=Başkatip,Başkumandan,Başhakem,Başgardiyan,Başıbağlı,Başdöndürücü=Baş döndürücü,Başdizgici,Başbuğluk,Başşehir,Başmühendis,Başağaç,Başaktris,Başatlık,Başbakanlık,Başbelası=Baş belası,Başiskele,Başakşehir,Başkale,Başmakçı,Başçiftlik,Başyayla,Başlala,Başıbozukluk
Başmabeyinci`);

Q('gefuehl','w','Bir duygu söyle',`Mutluluk=Sevinç,Üzüntü,Aşk=Sevgi,Öfke=Kızgınlık=Sinir,Korku
Hüzün,Kıskançlık,Özlem=Hasret
Nefret,Heyecan,Şaşkınlık,Utanç=Utanma,Gurur,Yalnızlık,Umut,Acı,Merak,Tiksinti=İğrenme,Pişmanlık,Endişe=Kaygı,Stres,Güven,Hayal kırıklığı
Huzur,Panik,Merhamet,Acıma,Minnet=Minnettarlık=Şükran,Coşku,Tutku,Umutsuzluk,Çaresizlik,Mahcubiyet,Hayranlık,Suçluluk,Melankoli,Bıkkınlık=Bezginlik,Can sıkıntısı=Sıkıntı=Sıkılmak,Haset,Keder=Gam,Yorgunluk,Şefkat,Şüphe,Kin,Saygı,Şehvet=Arzu,Neşe,Rahatlama,Açlık,İntikam,Hırs,Küskünlük=Kırgınlık,Cesaret,Empati,Tedirginlik,Dostluk,Hoşgörü,Keyif=Zevk
Elem,Dehşet,Ürperti,Efkar=Efkâr,Hicran,Vicdan azabı,Nostalji,Öfori,Kayıtsızlık=Umursamazlık,Gıpta,İmrenme,Hiddet,Gazap,Garez,Husumet,Vuslat,Sadakat,Boşluk,Ferahlık,Tatmin,Tevazu,Kibir,Küçümseme,Horgörü=Hor görme,Hınç,Bağlılık,Aidiyet,Huşu,Vecd,Sükunet=Sükûnet,Gerginlik,Teslimiyet,Telaş,Afallama,Kararsızlık,Çekingenlik,Burukluk,Karamsarlık,İyimserlik,Dayanışma,Duygudaşlık,Sempati,Antipati,Hoşnutluk,Hoşnutsuzluk,Vefa,Eziklik,Üstünlük,Aşağılık,Dargınlık,Yılgınlık,Sabırsızlık,Esef,Teessür,Kasvet,Matem,Yas,Sevda,Meftunluk,Gönül yarası,Bahtiyarlık,Ümit,Tahammül,Hüsran
İnkisar`);

Q('tierlaut','w','Bir hayvan sesiyle ilgili fiil söyle',`Havlamak,Miyavlamak,Ötmek
Mırlamak=Mırıldamak,Kişnemek,Vızıldamak
Melemek,Böğürmek,Kükremek,Anırmak,Gıdaklamak,Ulumak,Hırlamak,Cıvıldamak,Tıslamak,Möölemek=Mölemek,Vaklamak=Vakvaklamak,Vıraklamak
Şakımak,Gaklamak,Guguklamak,Cırlamak,Viyaklamak,Ciyaklamak,Bağırmak,Cik ciklemek=Ciklemek,Homurdanmak,Çığlık atmak,Uğuldamak,Inlemek=İnlemek,Zırlamak
Dem çekmek,Kurbağalamak=Kurbağa sesi çıkarmak,Cırıldamak=Cır cır etmek,Gurklamak=Gurk olmak,Vıyaklamak,Hav hav etmek,Çemkirmek,Höykürmek,Gurlamak=Guruldamak,Hırıldamak,Çağırmak,Dırlamak,Ürümek,Bozulamak=Bozlamak,Hünkürmek,Gurultu çıkarmak,Feryat etmek,Figan etmek,Zırıldamak,Haykırmak,Hıçkırmak,Horlamak,Ünlemek
Pavkırmak`);

// ---------- Film & dizi
Q('disney','f','Bir Disney veya Pixar animasyon filmi söyle',`Aslan Kral,Karlar Ülkesi=Frozen=Elsa,Kayıp Balık Nemo=Nemo,Oyuncak Hikayesi=Toy Story
Yukarı Bak,Ters Yüz=Inside Out,Ratatuy=Ratatouille
Küçük Deniz Kızı,Pamuk Prenses=Pamuk Prenses ve Yedi Cüceler,Külkedisi=Sindirella,Aladdin=Alaaddin,Bambi,Orman Çocuğu=Jungle Book,Arabalar=Cars,Sevimli Canavarlar=Canavarlar Şirketi,Güzel ve Çirkin,Dumbo,Mulan,Moana,Peter Pan,Karmakarışık=Rapunzel,Tarzan,Zootropolis=Zootopia,Pinokyo,Uyuyan Güzel,Coco,Aristokediler
Enkanto=Encanto=Enkanto Sihirli Dünya,Leydi ile Sokak Köpeği=Leydi ve Sokak Köpeği,101 Dalmaçyalı,Pocahontas,Lilo ve Stiç=Lilo & Stitch=Lilo ve Stitch,Herkül,Wall-E=Vol-i,İnanılmaz Aile,Alice Harikalar Diyarında,Winnie the Pooh=Ayı Winnie,Robin Hood,Prenses ve Kurbağa,6 Süper Kahraman=Altı Süper Kahraman=Big Hero 6,Cesur=Brave,Bir Böceğin Yaşamı,Kayıp Balık Dori,Soul=Ruh,Luca=Luka,Kırmızı=Turning Red,Notre Dame'ın Kamburu,Oyunbozan Ralph,Element=Elemental,Taştaki Kılıç,Ayı Kardeş,Canavarlar Üniversitesi=Sevimli Canavarlar Üniversitesi,Volt
İmparatorun Yeni Giysileri=İmparatorun Yeni Çılgınlığı,Fantasia=Fantazya,Define Gezegeni,Atlantis=Atlantis Kayıp İmparatorluk,Kara Kazan,Büyük Fare Dedektif=Basil,Oliver ve Şirketi,Robinson Ailesi=Robinson'larla Tanış,Raya ve Son Ejderha=Raya,Garip Dünya=Tuhaf Bir Dünya,Dilek=Wish,Hadi Gidelim=Onward,İyi Bir Dinozor,Lightyear=Işıkyılı,Elio,Dinozor,Cesur Civciv,Çiftlik İsyanı,Üç Caballero,Ralph ve İnternet,Tilki ile Avcı Köpeği=Tilki ve Avcı Köpeği,Kurtarıcılar,Zootropolis 2,Ters Yüz 2,Moana 2,Uçaklar,Tinker Bell,Karlar Ülkesi 2
Melodi Zamanı=Melody Time`);

Q('potter','f','„Harry Potter“ dünyasından bir karakter söyle',`Harry Potter=Harry,Ron Weasley=Ron,Hermione Granger=Hermione,Dumbledore=Albus Dumbledore,Voldemort=Tom Riddle=Lord Voldemort
Dobby,Luna Lovegood=Luna,Neville Longbottom=Neville
Hagrid=Rubeus Hagrid,Snape=Severus Snape,Draco Malfoy=Draco=Malfoy,Sirius Black=Sirius,McGonagall=Minerva McGonagall,Ginny Weasley=Ginny,Hedwig,Bellatrix Lestrange=Bellatrix,Fred Weasley=Fred,George Weasley=George,Dudley Dursley=Dudley,Umbridge=Dolores Umbridge,Lupin=Remus Lupin
Lucius Malfoy=Lucius,Cedric Diggory=Cedric,Moody=Deligöz Moody=Alastor Moody,Tonks=Nymphadora Tonks,Cho Chang=Cho,Molly Weasley=Molly,Arthur Weasley=Arthur,Percy Weasley=Percy,Bill Weasley=Bill,Fleur Delacour=Fleur,Viktor Krum=Krum,Vernon Dursley=Vernon Enişte,Petunia Dursley=Petunia Teyze,Lily Potter=Lily,James Potter=James,Crabbe,Goyle,Filch=Argus Filch,Quirrell,Lockhart=Gilderoy Lockhart,Slughorn=Horace Slughorn,Trelawney,Peter Pettigrew=Kılkuyruk=Pettigrew,Seamus Finnigan=Seamus,Dean Thomas=Dean,Mızmız Myrtle=Myrtle,Scabbers,Fawkes,Şahgaga
Mrs Norris=Bayan Norris,Kreacher,Rita Skeeter,Narcissa Malfoy=Narcissa,Pansy Parkinson,Oliver Wood,Charlie Weasley,Lavender Brown,Parvati Patil,Padma Patil,Cornelius Fudge=Fudge,Kingsley Shacklebolt=Kingsley,Mundungus Fletcher,Xenophilius Lovegood,Barty Crouch,Fenrir Greyback,Grindelwald=Gellert Grindelwald,Aberforth Dumbledore=Aberforth,Ollivander,Griphook,Peeves,Nagini,Aragog,Fluffy,Norbert,Crookshanks,Neredeyse Kafasız Nick,Kanlı Baron,Gri Leydi,Madam Pomfrey,Madam Hooch,Flitwick,Sprout,Profesör Binns,Firenze,Grawp,Igor Karkaroff,Madam Maxime,Rufus Scrimgeour,Stan Shunpike,Winky,Regulus Black,Ariana Dumbledore,Ernie Macmillan,Justin Finch-Fletchley,Colin Creevey,Lee Jordan,Marge Hala,Fang,Bathilda Bagshot,Pius Thicknesse,Dolohov,Alicia Spinnet
Merope Gaunt`);

Q('helden','f','Bir süper kahraman söyle',`Batman,Superman=Süpermen,Örümcek Adam=Spider-Man=Spiderman,Demir Adam=Iron Man,Hulk
Deadpool,Aquaman,Karınca Adam=Ant-Man
Kaptan Amerika,Thor,Wonder Woman,Black Panther=Kara Panter,Wolverine,Flash,Doctor Strange=Doktor Strange,Black Widow=Kara Dul,Robin,Hawkeye,Supergirl=Süper Kız,Green Lantern=Yeşil Fener,Kedi Kadın=Catwoman,Captain Marvel=Kaptan Marvel
Daredevil,Batgirl,Groot,Star-Lord=Starlord,Vision,Scarlet Witch=Wanda,Falcon,Professor X=Profesör X,Storm,Cyclops,Green Arrow,Silver Surfer=Gümüş Sörfçü,Alev Adam=Human Torch,Ghost Rider=Hayalet Sürücü,Punisher=Cezalandırıcı,Hellboy,Cyborg,Shazam,Rocket Raccoon=Rocket,Gamora,Drax,Mr Fantastic,Taş Adam=The Thing=Şey,Hancock,Bay İnanılmaz=Mr Incredible,Elastigirl,Blade,Magneto,Kış Askeri=Winter Soldier=Bucky,Jessica Jones,Miles Morales,Wasp,Tarkan,Hakan=Muhafız=Hakan Muhafız,Karaoğlan,Kara Murat
Moon Knight,Shang-Chi,She-Hulk,Ms Marvel,Iron Fist,Nightcrawler,Beast,Jean Grey=Phoenix,Rogue,Gambit,Colossus,Mystique,Nightwing,Martian Manhunter,Beast Boy,Starfire,Raven,Constantine,Swamp Thing,Blue Beetle,Black Canary,Hawkgirl,Hawkman,Doctor Fate,Booster Gold,Rorschach,Doctor Manhattan,Nite Owl,Silk Spectre,Spawn,Görünmez Kadın=Invisible Woman,Nova,Quicksilver,Mantis,Nebula,War Machine,Black Bolt,Namor,Cable,Domino,Jubilee,Squirrel Girl,Plastic Man,Zatanna,Green Hornet=Yeşil Yaban Arısı,Maske=The Mask,Darkwing Duck,Homelander,Starlight,Saitama=One Punch Man,Invincible,Static Shock,Batwoman,Black Lightning,Atom,Huntress,Sentry,Spider-Gwen=Ghost-Spider,Kaptan Gezegen,Kızılmaske=Phantom,Mandrake,Zagor,Zorro,Judge Dredd,Kick-Ass
Doctor Mid-Nite`);

Q('serie','f','Bir dizi söyle (yerli veya yabancı)',`Kurtlar Vadisi,Breaking Bad,Game of Thrones,Çukur,Avrupa Yakası
Leyla ile Mecnun,Behzat Ç=Behzat Ç.,Dark
Muhteşem Yüzyıl,Diriliş Ertuğrul=Diriliş,Kuruluş Osman,Aşk-ı Memnu,Friends,La Casa de Papel=Money Heist,Squid Game,Stranger Things,Arka Sokaklar,Çocuklar Duymasın,Yaprak Dökümü,Ezel,Kiralık Aşk,Prison Break,Peaky Blinders,Gibi,Kızılcık Şerbeti,Yargı,Seksenler,Gülse Birsel=Jet Sosyete,İşler Güçler,Bir Demet Tiyatro
Fatmagül'ün Suçu Ne=Fatmagül,Kuzey Güney,Kara Sevda,Medcezir,Öyle Bir Geçer Zaman ki,Adını Feriha Koydum,Doktorlar,Asmalı Konak,Ekmek Teknesi,Perihan Abla,Bizimkiler,Hababam Sınıfı,Yalan Dünya,Şahsiyet,Masumlar Apartmanı,Sen Çal Kapımı,Hekimoğlu,Poyraz Karayel,Karadayı,Ufak Tefek Cinayetler,Bir Başkadır,Kulüp,Vikings,The Office,How I Met Your Mother,The Big Bang Theory=Big Bang Theory,Simpsonlar=The Simpsons,The Walking Dead=Walking Dead,Better Call Saul,Sherlock,Lost,Dexter,Black Mirror,Wednesday,The Witcher,Narcos,Suits,Two and a Half Men,Dr House=House,The Boys,Chernobyl,Payitaht Abdülhamid=Payitaht,Teşkilat,Söz,Uzak Şehir,Yalı Çapkını,Kızıl Goncalar,Bahar,Siyah Kalp,Selena,Sihirli Annem,Bez Bebek,Akasya Durağı,Geniş Aile,Beyaz Melek,İçerde,Suskunlar
İkinci Bahar,Süper Baba,Mahallenin Muhtarları,Kaynanalar,Tatlı Kaçıklar,En Son Babalar Duyar,Ayrılsak da Beraberiz,Yabancı Damat,Sıla,Binbir Gece,Gümüş,Hatırla Sevgili,Çemberimde Gül Oya,Bu Kalp Seni Unutur mu,Deli Yürek,Yılan Hikayesi,Aliye,Zerda,Kınalı Kar,Haziran Gecesi,Hayat Bilgisi,Çiçek Taksi,Baba Evi,Üvey Baba,Canım Ailem,Melekler Korusun,Küçük Ağa,Küçük Sırlar,Kavak Yelleri,Lise Defteri,Kampüsistan,Son,Uçurum,20 Dakika,Galip Derviş,Kayıp,Merhamet,Vatanım Sensin,Filinta,Kaderimin Yazıldığı Gün,Paramparça,Kırgın Çiçekler,Anne,Cesur ve Güzel,Fi,Atiye,50 m2,Hakan Muhafız,Mucize Doktor,Zalim İstanbul,Hercai,Bir Zamanlar Çukurova,Kadın,Alev Alev,Sadakatsiz,Camdaki Kız,Aile,Ömer,Maraşlı,Alparslan Büyük Selçuklu,Uyanış Büyük Selçuklu,Barbaroslar,Destan,Mehmed Fetihler Sultanı,Prens,Magarsus,Bozkır,Saygı,Alef,Masum,Bartu Ben,Dudullu Postası,Sıfır Bir=Sıfır Bir Bir Zamanlar Adana'da,Kardeş Payı,Beş Kardeş,Ben de Özledim,Sopranos=The Sopranos,The Wire,Mad Men,Twin Peaks,True Detective,Fargo,Severance,Succession,Mr Robot,Westworld,Mindhunter,Ozark,Columbo=Komiser Kolombo,Dallas,Köle Isaura,Yalan Rüzgarı,Alf,Kara Şimşek,A Takımı,Seinfeld,Doctor Who,Naruto,One Piece,Attack on Titan,Lupin,Elite,Homeland,Spartacus,Supernatural,Vampire Diaries=Vampir Günlükleri,Gossip Girl,Grey's Anatomy
Kartallar Yüksek Uçar`);

Q('genre','f','Bir film veya dizi türü söyle',`Komedi,Korku,Aksiyon,Dram=Drama,Romantik=Aşk
Kara film=Film noir,Biyografi,Mockumentary
Gerilim,Bilim kurgu=Bilimkurgu,Fantastik,Polisiye,Belgesel,Macera,Animasyon=Çizgi film,Savaş,Müzikal,Western=Kovboy,Tarihi=Tarih,Gizem,Suç,Romantik komedi
Anime,Gençlik,Aile filmi=Aile,Çocuk filmi,Psikolojik gerilim=Psikolojik,Sitcom=Durum komedisi,Süper kahraman filmi=Süper kahraman,Erotik=Porno,Sessiz film,Zombi filmi,Felaket filmi,Casusluk=Ajan filmi,Trajedi,Spor filmi,Parodi,Kısa film,Mafya filmi=Mafya,Pembe dizi,Reality şov=Reality show,Kara mizah=Kara komedi,Trajikomedi,Dönem filmi=Dönem dizisi,Arabesk film=Arabesk,Yeşilçam,Dedektif,Slasher,Politik=Siyasi film,Masal,Distopya
Spagetti western,Bollywood,Buluntu film=Found footage,Yol filmi,Soygun filmi,Giallo,Dövüş filmi=Kung fu filmi=Karate filmi,Samuray filmi,Mahkeme filmi,Destansı film=Epik,Deneysel,Sanat filmi,Korsan filmi,Vücut korkusu=Body horror,Slapstick=Fars,Steampunk,Uzay operası,Yeni dalga,B filmi,Müzik filmi,Savaş karşıtı film,Cyberpunk=Siberpunk,Propaganda filmi,Vampir filmi,Kaiju=Canavar filmi,Noel filmi,Melodram,Gore=Splatter,Köy filmi,Dans filmi,Hapishane filmi,Telenovela,Absürt komedi,Skeç,Post-apokaliptik=Kıyamet filmi,Doğaüstü,İntikam filmi,Arthouse,Mini dizi,Absürt,Kült film,Denizaltı filmi,Kostüme avantür=Avantür,Kemalettin Tuğcu filmi,Cin filmi
Mumblecore`);

// ---------- Spor
Q('olympia','s','Bir olimpiyat sporu söyle (yaz veya kış)',`Yüzme,Futbol,Atletizm=Koşu,Güreş,Basketbol,Voleybol
Curling=Körling,Breakdans=Breaking,Okçuluk
Tenis,Halter,Boks,Judo,Tekvando=Taekwondo,Eskrim,Jimnastik,Hentbol,Binicilik,Kürek,Bisiklet,Kayak=Alp disiplini,Maraton,Yüksek atlama,Uzun atlama,Cirit atma=Cirit,Buz hokeyi,Buz pateni=Artistik buz pateni,Karate,Masa tenisi
Badminton,Atıcılık,Triatlon,Yelken,Golf,Plaj voleybolu,Gülle atma,Disk atma,Çekiç atma,Sırıkla atlama=Sırıkla yüksek atlama,Snowboard,Kaykay,Sörf,Engelli koşu,Kano,Su topu,Beyzbol,Ragbi,Bayrak yarışı,Biatlon,Kızak=Luge,Bobsled=Bobsleigh,Kayakla atlama,Çim hokeyi,Tramplen atlama=Kule atlama=Atlama,Kayaklı koşu,Slalom,Spor tırmanış=Tırmanış
Senkronize yüzme=Artistik yüzme,Modern pentatlon,Short track=Kısa kulvar sürat pateni,Sürat pateni,Skeleton,BMX,Ritmik jimnastik,Trambolin,Üç adım atlama,Dekatlon,Heptatlon,Softbol,Dağ bisikleti,Dresaj=At terbiyesi,Engel atlama,Kuzey kombine,Freestyle kayak=Serbest stil kayak,Halfpipe,Big air,Slopestyle,Yürüyüş,Su engelli koşu,Trap,Skeet,Pist bisikleti,Keirin,Dağ kayağı,Slalom kano,Rüzgar sörfü,Uçurtma sörfü,Kriket,Squash,Lakros,Bayrak futbolu,Buz dansı,Barfiks,Paralel bar=Asimetrik paralel,Denge aleti,Kulplu beygir,Halka,Super G,Halat çekme,Madison,Grekoromen,Serbest güreş,Ters takla=Mogul
Omnium`);

Q('ball','s','Topla oynanan bir spor veya oyun söyle',`Futbol,Basketbol,Voleybol,Hentbol,Tenis
Su topu,Kriket,Polo
Golf,Masa tenisi=Pinpon,Beyzbol,Amerikan futbolu,Ragbi,Bilardo,Bowling,Squash,Plaj voleybolu,Yakan top=Yakantop,Çim hokeyi=Hokey,Halı saha
Softbol,Futsal=Salon futbolu,Padel,Lakros,Mini golf,Snooker,Langırt,Bocce=Bocci,Kroket,İstop,Dokuz aylık,Plaj futbolu,Kort tenisi,Ayak tenisi,Ortada sıçan=Ortada sıçan oyunu,Tek kale,Japon kale,Plaj hentbolu,Pickleball,Tekerlekli sandalye basketbolu,Raketbol,Alman kale
Petank,Hurling,Pelota,Korfbol,Netbol,Avustralya futbolu,Galya futbolu=Gal futbolu,Sepak takraw,Floorball,Bossaball,Teqball=Tekbol,Goalball=Golbol,Bubble futbol=Balon futbolu,Bisiklet futbolu,Headis,Spikeball,Su altı ragbisi,Kano polo,Quidditch,Çevgan=Çöğen,Yedi kiremit=Yedi taş=Dalye,Bilye,Tepük,Fistball,Kin-ball,Plaj tenisi,3x3 basketbol=Üçe üç basketbol=Sokak basketbolu,Karambol=Karambole,Rounders,Footgolf,Tchoukball,Bandy,Medikal top=Sağlık topu,Kick ball,Bayrak futbolu,Eşek vurdu,Çim bowlingi=Bowls,Shinty
Buzkaşi=Kökbörü`);

Q('bundesliga','s','Süper Lig’de (eski adıyla 1. Lig) oynamış bir futbol takımı söyle',`Galatasaray,Fenerbahçe,Beşiktaş,Trabzonspor
Fatih Karagümrük=Karagümrük,Göztepe,Hatayspor
Başakşehir=İstanbul Başakşehir,Bursaspor,Antalyaspor,Konyaspor,Kayserispor,Sivasspor,Kasımpaşa,Gaziantep FK=Gaziantep Futbol Kulübü,Alanyaspor,Rizespor=Çaykur Rizespor,Samsunspor,Eskişehirspor,Gençlerbirliği,Ankaragücü=MKE Ankaragücü,Adana Demirspor,Adanaspor,Denizlispor
Kocaelispor,Gaziantepspor,Malatyaspor,Yeni Malatyaspor,Manisaspor=Vestel Manisaspor,Akhisarspor=Akhisar Belediyespor=Akhisar,Karabükspor,Elazığspor,Mersin İdman Yurdu=Mersin İdmanyurdu,Osmanlıspor=Ankaraspor,Altay,Giresunspor,Erzurumspor=Erzurum BB=BB Erzurumspor,Ümraniyespor,İstanbulspor,Pendikspor,Eyüpspor,Bodrum FK=Bodrumspor,Orduspor,Diyarbakırspor,Sakaryaspor,Balıkesirspor,Karşıyaka,Boluspor,Zonguldakspor,Siirtspor=Siirt Jetpaspor,Vanspor,Hacettepe=Hacettepespor,Bucaspor,Akçaabat Sebatspor=Sebatspor,Çorum FK=Çorumspor
Altınordu,Vefa,Feriköy,Beykoz=Beykozspor,İzmirspor,PTT,Beyoğluspor,Yeşildirek,Sarıyer,Zeytinburnuspor,Bakırköyspor,Petrol Ofisi=Petrolofisi,Kırıkkalespor,Aydınspor,Çanakkale Dardanelspor=Dardanelspor,Kayseri Erciyesspor=Erciyesspor,Ankara Demirspor,Kahramanmaraşspor,Amedspor=Amed Sportif=Diyarbakır Büyükşehir,Yozgatspor=Yimpaş Yozgatspor,Üsküdar Anadolu,Istanbul BB=İstanbul BB=İstanbul Büyükşehir Belediyespor,Adalet
Ankara Şekerspor=Şekerspor`);

Q('kampf','s','Bir dövüş sporu veya savunma sanatı söyle',`Karate,Boks,Judo,Güreş,Kick boks=Kickboks
Krav Maga,Capoeira=Kapoera,Sumo=Sumo güreşi
Tekvando=Taekwondo,Kung fu,MMA=Karma dövüş sanatları,Eskrim,Muay Thai=Tayland boksu,Jiu Jitsu=Jujitsu=Ju Jitsu,Aikido,Yağlı güreş
Kendo,Wing Chun=Wing Tsun,Tai Chi,Brezilya Jiu Jitsu=BJJ,Ninjutsu=Ninjitsu,Okçuluk,Wushu,Sokak dövüşü,Karakucak=Karakucak güreşi,Amerikan güreşi=Wrestling,Serbest güreş,Grekoromen=Grekoromen güreş,Savunma sanatı=Öz savunma,Bilek güreşi,Matrak
Sambo,Hapkido,Savate,Kali=Arnis=Escrima,İaido,Pencak Silat=Silat,Shaolin=Şaolin,Systema,Jeet Kune Do,Kalaripayattu,Tang Soo Do,Şotokan=Shotokan,Kobudo,Kenjutsu,Glima,Pankration=Pankreas,Lethwei,Qigong,Sanda=Sanshou,Grappling,Kempo=Kenpo,Bojutsu,Naginata,Vovinam,Aba güreşi,Şalvar güreşi,Kuşak güreşi,Alpagut,Kurash=Kuraş,Alış güreşi,Sayokan,Schwingen,Kyokushin,Kyudo,Full contact,Çıplak yumruk boksu,Goju Ryu,Deve güreşi,Cirit,Kılıç kalkan
Bartitsu`);

Q('gym','s','Spor salonunda bulunan bir şey söyle',`Dambıl=Ağırlık=Halter,Koşu bandı,Ayna,Bisiklet=Kondisyon bisikleti
Protein tozu=Protein shake=Whey,Kettlebell,Sauna
Bench=Bench press=Sehpa,Mat=Yoga matı=Minder,Eliptik,Havlu,Barfiks=Barfiks demiri,Antrenör=Hoca=PT=Personal trainer,Soyunma odası,Duş,Dolap=Kilitli dolap,Su şişesi=Suluk=Matara,Kürek makinesi=Kürek,Ter,Leg press,Müzik=Hoparlör,Plaka=Ağırlık plakası,Kas=Kaslı insanlar
Kablo makinesi=Cable crossover=Cable,Kelebek=Butterfly,Kum torbası=Boks torbası,Sağlık topu,İp=Atlama ipi,Pilates topu,Lat pulldown=Lat makinesi,Direnç bandı=Pilates bandı=Lastik,Foam roller=Köpük rulo,Televizyon,Otomat,Dezenfektan,Tartı=Baskül,Smith machine=Smith makinesi,Mekik sehpası=Mekik aleti,Resepsiyon=Banko,Squat rack=Squat sehpası=Power rack,Tuvalet,Solaryum,Step=Step tahtası,Eldiven=Fitness eldiveni,Kulaklık,Turnike,Su sebili=Sebil,Göğüs presi=Chest press,Omuz presi=Shoulder press,Klima=Vantilatör,Kreatin,Z bar=Z barı,Bar=Olimpik bar,Leg extension,Leg curl,Shaker,Selfie=Selfie çeken biri,Buhar odası,Spor ayakkabı,Spinning bisikleti
Dips barı=Dips=Paralel bar,Battle rope=Savaş halatı=Halat,TRX,Hip thrust makinesi=Hip thrust,Preacher curl=Scott sehpası,Kemer=Ağırlık kemeri,Strap=Bilek kayışı,Magnezyum=Tebeşir=Magnezyum tozu,Bulgarian bag=Bulgar çantası,Landmine,Hyperextension=Ters mekik sehpası,Calf makinesi=Kalf makinesi,Plyo box=Sıçrama kutusu,Bosu=Bosu topu,Denge tahtası,Dambıl rafı,Kızak=Sled,Hack squat,İsveç duvarı=Jimnastik duvarı,Trap bar=Hex bar,Klips=Bar klipsi=Yay,Defibrilatör,T-bar row=T bar,Pullover makinesi,Reformer=Pilates reformer,Titreşim plakası,Bilek sargısı=Bandaj,Kauçuk zemin,Antrenman programı,Vücut analiz cihazı,Kayıp eşya kutusu,Merdiven makinesi=Stairmaster,Ağırlık yeleği,Üyelik kartı,Pre-workout=Pre workout,BCAA,Abdüktör=Adüktör=Abductor,Pec deck,Tırmanma duvarı,Seated row,Dumbbell pullover,Jakuzi,Çalma listesi,Masaj koltuğu,Rulo kağıt havlu=Kağıt havlu
Lobut`);

// ---------- Coğrafya
Q('stadt','e','Türkiye’den bir il söyle',`İstanbul,Ankara,İzmir,Antalya
Hakkari=Hakkâri,Trabzon,Bayburt
Bursa,Adana,Konya,Gaziantep=Antep,Mersin=İçel,Kayseri,Eskişehir,Samsun,Diyarbakır,Muğla,Sivas,Erzurum,Hatay=Antakya,Denizli,Rize,Van,Çanakkale,Edirne,Balıkesir
Aydın,Manisa,Kocaeli=İzmit,Sakarya=Adapazarı,Malatya,Kahramanmaraş=Maraş,Şanlıurfa=Urfa,Mardin,Batman,Elazığ,Ordu,Giresun,Artvin,Kars,Ağrı,Bolu,Zonguldak,Tekirdağ,Kütahya,Afyonkarahisar=Afyon,Isparta,Nevşehir,Aksaray,Tokat,Çorum,Yozgat,Kırşehir,Sinop,Kastamonu,Tunceli=Dersim,Erzincan,Yalova
Adıyaman,Bingöl,Bitlis,Muş,Siirt,Şırnak,Iğdır,Ardahan,Gümüşhane,Amasya,Çankırı,Karabük,Bartın,Düzce,Bilecik,Uşak,Burdur,Kırklareli,Kırıkkale,Niğde,Osmaniye,Karaman
Kilis`);

Q('fluss','e','Dünyadan bir nehir veya ırmak söyle',`Kızılırmak,Fırat,Dicle,Nil,Amazon
Tuna,Ganj,Mississippi
Yeşilırmak,Sakarya,Seyhan,Ceyhan,Meriç,Çoruh,Gediz,Büyük Menderes=Menderes,Ren,Volga,Thames,Sen=Seine,Aras,Asi
Küçük Menderes,Göksu,Manavgat=Manavgat Çayı,Dalaman=Dalaman Çayı,Köprüçay,Kelkit,Porsuk=Porsuk Çayı,Susurluk,Bakırçay,Ergene,Munzur=Munzur Çayı,Zap=Büyük Zap,Kura,Yangtze=Yangçe,Sarı Irmak=Sarı Nehir,Mekong,İndus,Kongo,Elbe,Po,Tiber,Colorado,Rio Grande,Hudson,Missouri,Ürdün=Şeria,Botan=Botan Çayı,Murat=Murat Nehri,Karasu,Aksu,Filyos,Bartın Çayı=Bartın,Melet,Eşen=Eşen Çayı
Nijer,Zambezi,Loire,Rhone=Ron,Garonne,Dinyeper,Dinyester,Don,Ob,Yenisey,Lena,Amur,İrtiş,Seyhun=Siri Derya=Sirderya,Ceyhun=Amu Derya=Amuderya,İli,Orhun,Selenga,Tarım,Talas,Çu,Orinoco,Parana,Paraguay,Uruguay,Madeira,Rio Negro,İravadi,Brahmaputra,Salween,Orange,Limpopo,Volta,Senegal,Okavango,Murray,Darling,Yukon,Mackenzie,Columbia,Ohio,Arkansas,Potomac,Vistül=Vistula,Oder,Neckar,Main,Mosel=Moselle,İnn,İsar,Weser,Drava,Sava,Tisa,Morava,Vardar,Struma=Karasu Nehri,Arda,Tunca,Drina,Neretva,Bosna,Miljacka,Ebro,Tejo=Tajo,Duero=Douro,Guadalquivir,Arno,Adige,Mavi Nil,Beyaz Nil,Shannon,Severn,Habur,Batman Çayı=Batman,Garzan,Kocaçay,Biga Çayı,Delice=Delice Irmağı,Çekerek,Tohma,Berdan=Berdan Çayı,Alara,Melen=Büyük Melen,Fırtına Deresi=Fırtına,Emet,Simav,Granikos,Skamandros=Karamenderes
Harşit=Harşit Çayı`);

Q('berg','e','Bir dağ veya sıradağ söyle',`Everest,Ağrı Dağı=Ağrı,Uludağ,Erciyes,Himalayalar
Alpler,Kilimanjaro=Klimanjaro,K2
Toroslar=Toros Dağları,Nemrut=Nemrut Dağı,Süphan=Süphan Dağı,Hasan Dağı,Kaçkar=Kaçkarlar=Kaçkar Dağları,Palandöken,Kaz Dağları=Kaz Dağı=İda,And Dağları,Fuji,Vezüv,Etna,Olimpos=Olympos,Bozdağ=Boz Dağlar,Ilgaz=Ilgaz Dağı,Kartepe,Erek
Karadeniz Dağları=Kuzey Anadolu Dağları,Küre Dağları,Köroğlu Dağları,Bey Dağları=Beydağları,Aladağlar,Amanos=Nur Dağları=Amanoslar,Munzur Dağları=Munzur,Cilo=Cilo Dağı,Canik Dağları,Rocky Dağları=Kayalık Dağlar,Ural Dağları=Ural,Kafkas Dağları=Kafkaslar,Pireneler,Karpatlar,Altay Dağları=Altaylar,Tanrı Dağları=Tien Şan,Balkan Dağları=Balkanlar,Mont Blanc,Matterhorn,Spil=Spil Dağı,Honaz=Honaz Dağı,Tahtalı=Tahtalı Dağı,Babadağ,Kop Dağı=Kop,Karacadağ,Istranca=Yıldız Dağları,Elbruz=Elbrus,Sultan Dağları,Davraz,Yıldız Dağı,Aydos,Dedegöl,Samanlı Dağları=Samanlı,Bolkar=Bolkarlar=Bolkar Dağları,Tendürek,Akdağ,Uhud=Uhud Dağı,Hira=Nur Dağı,Tur Dağı=Sina Dağı,Cudi=Cudi Dağı,Arafat
Aconcagua=Akonkagua,Denali=McKinley,Vinson,Kangchenjunga,Lhotse,Makalu,Cho Oyu,Manaslu,Annapurna,Nanga Parbat,Dhaulagiri,Popocatepetl,St Helens,Mauna Kea,Mauna Loa,Teide,Stromboli,Krakatoa,Ben Nevis,Triglav,Eiger,Jungfrau,Zugspitze,Grossglockner,Dolomitler,Apeninler,Atlas Dağları=Atlas,Karakurum,Hindukuş,Pamir=Pamirler,Zagros=Zagros Dağları,Demavend=Demavent,Drakensberg,Kenya Dağı,Ruwenzori,Sierra Nevada,Cook Dağı,Kosciuszko,Rodop=Rodoplar,Pirin,Rila,Vitoşa,Musala,Demirkazık,Verçenik,Altıparmak,Kavrun,Allahuekber Dağları=Allahuekber,Esence=Keşiş Dağı,Mescit=Mescit Dağları,Giresun Dağları,Geyik Dağı=Geyik Dağları,Tecer Dağı=Tecer,Binboğa=Binboğa Dağları,Engizek,Sandras,Latmos=Beşparmak Dağları=Beşparmak,Mimas,Yunt Dağı,Murat Dağı,Türkmen Dağı,Sündiken,Elmadağ,İdris Dağı,Hüseyin Gazi,Karadağ,Melendiz,Göllü Dağ,Bingöl Dağları,Şerafettin Dağları,Sipan,Artos,Kato=Kato Dağı,Gabar,Herekol,Kailash,Uluru,Rushmore,Masa Dağı,Tabor,Zeytin Dağı,Erebus,Cotopaxi,Chimborazo,Fitz Roy,Gasherbrum=Gaşerbrum
Kısır Dağı`);

Q('insel','e','Bir ada söyle',`Kıbrıs,Bozcaada,Gökçeada,Büyükada,Hawaii
Maldivler,Bora Bora,Paskalya Adası
Heybeliada,Burgazada,Kınalıada,Cunda=Alibey Adası,Avşa,Marmara Adası,Girit,Rodos,Sicilya,Bali,Küba,Madagaskar,İzlanda,Malta,Midilli=Lesbos,Sakız=Sakız Adası,Santorini,Mikonos=Mykonos,Grönland,İbiza,Büyük Britanya=Britanya=İngiltere,Kos=İstanköy
Sardinya,Korsika,Mayorka,İrlanda,Sri Lanka,Jamaika,Mauritius,Seyşeller,Java,Sumatra,Borneo,Honshu,Tazmanya,Meis,Sisam=Samos,Taiwan=Tayvan,Yeni Gine,Kanarya Adaları,Tenerife,Phuket,Manhattan,Alcatraz,Kızkulesi=Kız Kulesi,Yassıada=Demokrasi ve Özgürlükler Adası,İmralı,Akdamar=Akdamar Adası,Sedef Adası,Kekova,Sedir Adası=Kleopatra Adası,Haiti=Hispanyola,Porto Riko,Barbados,Bahreyn,Zanzibar,Galapagos,Singapur,Korfu,Yeni Zelanda,Capri,Tavşan Adası,Kaşık Adası,Sivriada,Galatasaray Adası=Kuruçeşme Adası,Paşalimanı,Ekinlik,Koyun Adası,Eğriboz,Limni,Taşoz
Çarpanak=Çarpanak Adası,Kuş Adası,Karaada,Giresun Adası=Aretias,Kefken Adası=Kefken,Suluada,Gemiler Adası,Salih Adası,Garip Adası,Kalem Adası,Yılan Adası,Dana Adası,Kardak,Semadirek,Leros=İleryoz,Kalimnos,Patmos,Karpathos=Kerpe,Naxos=Nakşa,Paros,İos,Zakintos=Zante,Kefalonya,İthaka,Hydra=Çamlıca,Madeira,Azor Adaları=Azorlar,Elba,İschia,Lampedusa,Krk,Hvar,Lipari,Vulcano,Man Adası,Skye,Jersey,Guernsey,Reunion,Martinik,Guadeloupe,Curaçao,Aruba,Trinidad,Tahiti,Sokotra,Komor Adaları=Komorlar,St Helena=Saint Helena=Sen Helen,Baffin,Newfoundland,Long Island,Hokkaido,Kyushu,Okinawa,Jeju,Hainan,Sulawesi,Lombok,Timor,Komodo,Luzon,Mindanao,Palawan,Boracay,Guam,Samoa,Fiji,Tonga,Pitcairn,Bouvet Adası=Bouvet,Falkland,Ateş Toprakları=Tierra del Fuego,Robben Adası,Cerbe,Sahalin,Spitsbergen=Svalbard,Gotland,Öland,Sylt,Nauru,Tuvalu,Robinson Crusoe Adası,Diego Garcia,Kerguelen,Kuzey Sentinel Adası=Kuzey Sentinel,Fener Adası,Eşek Adası
Hayırsızada`);

Q('hauptstadt','e','Avrupa’dan bir başkent söyle',`Paris,Londra,Berlin,Roma,Madrid
Reykjavik=Reykyavik,Lizbon,Kopenhag
Viyana,Amsterdam,Prag,Varşova,Atina,Budapeşte,Stockholm,Oslo,Brüksel,Moskova,Kiev=Kıyiv,Helsinki,Bern,Dublin,Ankara,Sofya,Saraybosna
Belgrad,Zagreb,Bükreş,Lüksemburg,Riga,Tallinn=Talin,Vilnius,Bratislava,Ljubljana=Lübliyana,Minsk,Monako,Üsküp,Tiran,Lefkoşa,Bakü,Tiflis
Podgorica,Priştine,Valletta=Valetta,Kişinev,Vaduz,Andorra la Vella,San Marino,Vatikan,Erivan,Cardiff,Edinburgh,Belfast
Torshavn`);

Q('sprache','e','Bir dil söyle',`Türkçe,İngilizce,Almanca,Fransızca,İspanyolca
Latince,Esperanto,Klingonca
İtalyanca,Rusça,Çince=Mandarin,Japonca,Arapça,Yunanca,Portekizce,Felemenkçe=Hollandaca=Flemenkçe,Korece,Kürtçe,Farsça,Azerbaycanca=Azerice,İsveççe,Hintçe,Bulgarca,Osmanlıca=Osmanlı Türkçesi
Fince,Norveççe,Danca,Lehçe=Polonyaca,Macarca,Çekçe,Sırpça,Hırvatça,Boşnakça,Rumence,İbranice,Ukraynaca,Arnavutça,Ermenice,Gürcüce,Lazca,Zazaca,Çerkesçe=Çerkezce,Vietnamca,Tayca,İzlandaca,Slovakça,Slovence,Katalanca,Baskça,Endonezce,İrlandaca,Afrikaanca,Svahili=Swahili,Urduca,Makedonca,Kazakça,Özbekçe,Kırgızca,Türkmence,Tatarca,Uygurca,Süryanice,İşaret dili,Moğolca,Peştuca,Sanskritçe
Litvanca,Letonca,Estonca,Galce,Bretonca,Bengalce,Tamilce,Teluguca,Marathi,Gucaratça,Pencapça,Darice,Amharca,Tigrinya,Somalice,Hausaca=Hausa,Yoruba,İgbo,Zuluca,Xhosa,Maltaca,Aramice,Antik Yunanca,Belarusça,Tacikçe,Başkurtça,Çuvaşça,Yakutça=Sahaca,Tuvaca,Gagavuzca,Kumukça,Nogayca,Karakalpakça,Hakasça,Altayca,Halaçça,Kaşkayca,Çeçence,Abhazca,Gürani=Goranice,Hemşince,Ladino=Judeo-Espanyol,Romanca,Yidiş=Yidişçe,Sümerce,Akadca,Hititçe,Likyaca,Lidyaca,Urartuca,Tibetçe,Nepalce,Seylanca=Sinhala,Birmanca,Kmerce,Laoca,Malayca,Tagalogca=Filipince,Cavaca,Maorice,Hawaiice,Keçuva=Keçuvaca,Aymara,Guarani,Navajo,İnuitçe,Grönlandca,Faroece,Laponca=Samice,Korsikaca,Galiçyaca,Lüksemburgca,Lingala,Wolof,Malgaşça,Göktürkçe,Çağatayca,Avarca,Lezgice,Udice,Osetçe,Dothraki,Elfçe,Volapük,Kıptice,Berberice,Frizce,Karaçay-Balkarca=Karaçayca
Ubıhça`);

Q('waehrung','e','Bir para birimi söyle (güncel veya tarihi)',`Türk lirası=Lira,Euro=Avro,Dolar=ABD doları,Sterlin=Pound
Bitcoin,Yen,Drahmi
Kuruş,Mark=Alman markı,Frank=İsviçre frangı,Ruble,Riyal,Dinar,Manat,Peso,Yuan,Rupi,Won,Akçe,Kron=İsveç kronu=Norveç kronu=Danimarka kronu
Dirhem,Real,Rand,Şekel,Baht,Leva,Ley,Forint,Zloti,Liret,Peseta,Şilin,Florin,Grivna,Lari,Tenge,Som,Ethereum,Tümen,Cent=Sent,Kanada doları,Avustralya doları,Escudo,Altın=Osmanlı altını,Kuna,Para,Dogecoin,Tether,Dong,Afgani,Gulden
Sikke,Mangır,Metelik,Mecidiye,Sultani,Duka,Beşlik,Reşat altını=Reşat,Hamidiye,Cumhuriyet altını,Kaime,Dram,Sum,Tugrik,Kyat,Kip,Riel,Ringgit,Rupiah,Taka,Naira,Cedi,Birr,Kvaça,Kwanza,Pula,Lempira,Quetzal=Ketzal,Kolon,Kordoba,Balboa,Bolivar,Boliviano,Sol,Guarani,Gurd,Sestertius=Sesterce,Denarius,Solidus,Aureus,Obol,Taler,Krugerrand,Metikal,Ariary,Dalasi,Leone,Ouguiya,Loti,Lilangeni,Nakfa,Pataca,Ngultrum,Rufiyaa,Tala,Vatu,Kina,Lek,Tolar,Lat,Litas,Denar=Makedon dinarı,Markka,Konvertibl mark,Kreuzer,Gine,Farthing,Zeçine,Pfennig,Peni,Kapik=Kopek,CFA frangı,Reichsmark,Sucre,Austral,Cruzeiro,Onluk,Yüzlük
Zolota`);

Q('bauwerk','e','Ünlü bir yapı söyle',`Eyfel Kulesi=Eyfel,Ayasofya,Kolezyum,Kız Kulesi,Galata Kulesi
Tac Mahal=Taj Mahal,Göbeklitepe=Göbekli Tepe,Machu Picchu
Anıtkabir,Topkapı Sarayı=Topkapı,Dolmabahçe Sarayı=Dolmabahçe,Sultanahmet Camii=Sultanahmet,Özgürlük Heykeli=Özgürlük Anıtı,Big Ben,Çin Seddi,Pisa Kulesi,Piramitler=Mısır piramitleri=Keops Piramidi=Gize Piramitleri,Burj Khalifa=Burç Halife,Süleymaniye=Süleymaniye Camii,Selimiye=Selimiye Camii,Kabe=Kâbe,Boğaziçi Köprüsü=15 Temmuz Şehitler Köprüsü,Empire State=Empire State Binası,Beyaz Saray,Atakule,Efes=Celsus Kütüphanesi,Yerebatan Sarnıcı=Yerebatan
Sümela Manastırı=Sümela,İshak Paşa Sarayı,Çanakkale Şehitler Abidesi=Şehitler Abidesi,1915 Çanakkale Köprüsü,Fatih Sultan Mehmet Köprüsü,Yavuz Sultan Selim Köprüsü,Osmangazi Köprüsü,Rumeli Hisarı,Anadolu Hisarı,Beylerbeyi Sarayı=Beylerbeyi,Çırağan Sarayı=Çırağan,Haydarpaşa Garı=Haydarpaşa,Kapalıçarşı,Mısır Çarşısı,Saat Kulesi=İzmir Saat Kulesi,Aspendos,Mevlana Müzesi=Mevlana Türbesi,Çamlıca Camii,Çamlıca Kulesi,Brandenburg Kapısı,Sagrada Familia,Notre Dame,Aziz Petrus Bazilikası,Tower Bridge=Kule Köprüsü,Stonehenge,Akropolis,Golden Gate=Golden Gate Köprüsü,Berlin Duvarı,Sidney Opera Binası=Sidney Opera Evi,Louvre,Zafer Takı,Kremlin,Pantheon,Buckingham Sarayı,Versay Sarayı=Versay,Sfenks,Petra,Trevi Çeşmesi=Aşk Çeşmesi,Mescid-i Aksa,Mescid-i Nebevi,Kubbet-üs Sahra=Kubbetüs Sahra,Mostar Köprüsü,Elhamra=Elhamra Sarayı,Kurtarıcı İsa Heykeli=İsa Heykeli,Atomium,London Eye,Neuschwanstein
Divriği Ulu Camii,Ani Harabeleri=Ani,Malabadi Köprüsü,Varda Köprüsü,Taşköprü,Çifte Minareli Medrese,Gök Medrese,Alaeddin Camii,Kızıl Kule,Bodrum Kalesi,Van Kalesi,Diyarbakır Surları,Mardin Kalesi,Zeynel Abidin Türbesi=Zeynel Bey Türbesi,Hasankeyf,Akdamar Kilisesi,Kariye=Kariye Camii,Dikilitaş,Yılanlı Sütun,Çemberlitaş,Alman Çeşmesi,Bozdoğan Kemeri=Valens Kemeri,Yedikule,Küçüksu Kasrı,Ihlamur Kasrı,Yıldız Sarayı,Edirne Sarayı,Yeşil Türbe,Ulu Cami=Bursa Ulu Camii,Irgandı Köprüsü,Safranbolu Evleri,Truva Atı=Truva,Bergama=Zeus Sunağı=Bergama Akropolü,Pamukkale=Hierapolis,Perge,Myra,Halikarnas Mozolesi,Artemis Tapınağı,İskenderiye Feneri,Rodos Heykeli,Babil'in Asma Bahçeleri=Babil Asma Bahçeleri,Angkor Wat,Borobudur,Chichen Itza,Yasak Şehir,Potala Sarayı,Petronas Kuleleri,Taipei 101,CN Tower,Space Needle,Hoover Barajı,Atatürk Barajı,Keban Barajı,Guggenheim,Pompidou=Centre Pompidou,Köln Katedrali,Milano Katedrali=Duomo,Westminster,Windsor Kalesi,Abu Simbel,Karnak,Luksor,Persepolis,Registan,Hoca Ahmed Yesevi Türbesi,Himeji Kalesi,Tokyo Kulesi,Marina Bay Sands,Moai Heykelleri=Moai,Bran Kalesi=Drakula'nın Şatosu,Rushmore=Rushmore Dağı,Brooklyn Köprüsü,Chrysler Binası,Nemrut Heykelleri=Nemrut,Vank Katedrali,Karlov Köprüsü=Charles Köprüsü,Schönbrunn Sarayı,Pentagon,Karatay Medresesi,Buruciye Medresesi
Cacabey Medresesi`);
}
