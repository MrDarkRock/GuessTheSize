// Zusätzlich akzeptierte Antworten im Modus „Erraten“ (neben dem deutschen und türkischen Namen).
// Schlüssel: Flaggen per ISO-Code, Logos per Kürzel, sonst per deutscher Antwort. Groß-/Kleinschreibung,
// Akzente, Artikel am Anfang und kleine Tippfehler werden beim Vergleich ohnehin ignoriert.
window.QUIZ_ALIAS = {
  flaggen: {
    us: ['usa', 'us', 'amerika', 'vereinigte staaten', 'abd', 'amerika birleşik devletleri'],
    gb: ['england', 'uk', 'vereinigtes königreich', 'britannien', 'ingiltere', 'büyük britanya'],
    nl: ['holland', 'hollanda'], cz: ['tschechische republik', 'çek cumhuriyeti'], kr: ['korea', 'kore'],
    ae: ['vae', 'emirate', 'arabische emirate', 'bae'], ba: ['bosnien', 'bosna'], mk: ['mazedonien', 'makedonya'],
    tr: ['türkiye'], ru: ['rusya'], ch: ['isviçre'], de: ['almanya'], sa: ['saudi arabien', 'suudi arabistan'],
    za: ['südafrika', 'güney afrika'], nz: ['neuseeland'], cy: ['kıbrıs', 'zypern'],
  },
  logos: {
    mcdonalds: ['mc donalds', 'mcdonald'], x: ['x', 'twitter'], googlechrome: ['chrome'], deutschebahn: ['db', 'bahn'],
    deutschetelekom: ['deutsche telekom', 't mobile'],
    turkishairlines: ['thy', 'türk hava yolları', 'turkish airlines'], playstation: ['ps', 'sony'], jordan: ['air jordan'],
    newbalance: ['nb'], mastercard: ['master card'], redbull: ['red bull'], whatsapp: ['whats app'],
    sahibinden: ['sahibinden', 'sahibinden com'], prosieben: ['pro7', 'pro sieben', 'pro 7'], sat1: ['sat 1', 'sat eins'], deutschepost: ['post'], tui: ['tui fly'],
    youtube: ['you tube'], tiktok: ['tik tok'], paypal: ['pay pal'], airbnb: ['air bnb'],
    battledotnet: ['battle net', 'battlenet', 'blizzard'], ea: ['electronic arts', 'ea sports'], counterstrike: ['cs', 'csgo', 'cs go', 'cs2'],
    leagueoflegends: ['lol'], rockstargames: ['rockstar'], riotgames: ['riot'], applemusic: ['apple music', 'itunes'],
    monster: ['monster energy'], claude: ['claude', 'anthropic'], meta: ['meta', 'facebook meta'], messenger: ['facebook messenger'],
    deutschebank: ['deutsche bank'], sparkasse: ['sparkasse'], mediamarkt: ['media markt'], googlechrome: ['chrome'],
  },
  autos: {
    volkswagen: ['vw'], rollsroyce: ['rolls royce'], chevrolet: ['chevy'], mitsubishi: ['mitsubishi motors'], yamahamotorcorporation: ['yamaha'],
    smart: ['smart fortwo'], skoda: ['škoda'], citroen: ['citroën'],
  },



};
