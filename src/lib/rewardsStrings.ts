/** Strings for rewards (Me → Rewards, leaderboard flair, the unlock on the end card). Titles reuse the badge names. */
import type { Locale } from "./i18n";
import type { RewardKind, Tier } from "./rewards";

export type RewardsStrings = {
  title: string;
  open: string;
  sub: string;
  tabs: Record<RewardKind, string>;
  kindNote: Record<RewardKind, string>;
  on: string;
  use: string;
  level: (n: number) => string;
  earn: (badge: string) => string;
  toLevel: (need: string, n: number) => string;
  newUnlock: string;
  useNow: string;
  equipped: string;
  next: (name: string, n: number) => string;
  lastWeek: string;
  noTitle: string;
  names: Record<string, string>;
  tiers: Record<Tier, string>;
  seenAs: string;
  unlockedAt: (n: number) => string;
  later: string;
  /** How a chest-only reward is got (3 Dec 2026). */
  fromChest: string;
  chestOnly: string;
};

const en: RewardsStrings = {
  title: "Rewards",
  open: "See all rewards",
  sub: "Unlock them by levelling up and winning trophies.",
  tabs: { avatar: "Avatars", back: "Card backs", ball: "Golf balls", frame: "Frames", title: "Titles", table: "Pool tables", sort: "Water Sort looks", memory: "Memory looks", spot: "Spot the Difference looks", hidden: "Hidden Objects looks" },
  kindNote: { avatar: "Your picture on leaderboards and at online tables", back: "Used in your card games", ball: "Mini Golf, solo and online", frame: "Round your name on leaderboards", title: "Shown under your name", table: "Your table in Pool", sort: "Water Sort's look, with its own music", memory: "Memory Match's cards", spot: "Spot the Difference's look, with its own music", hidden: "Hidden Objects' look, with its own music" },
  on: "ON",
  use: "Use",
  level: (n) => `Level ${n}`,
  earn: (b) => `Trophy: ${b}`,
  toLevel: (need, n) => `${need} XP to level ${n}`,
  newUnlock: "New reward",
  useNow: "Use it now",
  equipped: "Using it",
  next: (name, n) => `Next reward: ${name} at level ${n}`,
  lastWeek: "#1 last week",
  noTitle: "No title",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Comet", blaze: "Blaze", carbon: "Carbon", scale: "Dragon Scale", holo: "Holo Foil", chrome: "Chrome", lava: "Lava", stone: "Stone", copper: "Copper", circuit: "Circuit", crystal: "Crystal", cosmos: "Galaxy",
    walnut: "Walnut & brass", tournament: "Tournament black", navy: "Navy & gold", atelier: "Perfume Atelier", matcha: "Matcha Café", moonlit: "Moonlit Apothecary", zellige: "Zellige Tiles", cosmic: "Cosmic Postcards", island: "Island Explorer", ink: "Funny Pages", wash: "Watercolour Atelier", clay: "Clay Diorama", sticker: "Sticker Market", curio: "Curio Shop", pencil: "Pencil Pictures",
    cane: "Candy Cane", flurry: "Flurry", ginger: "Ginger", "holiday-hero": "Holiday Hero",
    letter: "Letter", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Classic", felt: "Felt Green", ruby: "Ruby Crest", vinyl: "Vinyl", starry: "Starry Night", prism: "Prism",
    white: "Classic white", sunny: "Sunny", candy: "Candy", mint: "Mint", neon: "Neon", galaxy: "Galaxy",
    none: "No frame", leaf: "Leaf", rose: "Rose", ember: "Ember", sky: "Sky", violet: "Violet", aurora: "Aurora",
    ribbon: "Mint Ribbon", tide: "Tide", spectrum: "Spectrum", garland: "Rose Garland", sprout: "Sprout", moth: "Lantern Moth", nimbus: "Nimbus", lumen: "Lumen", linen: "Linen", glass: "Stained Glass", goldleaf: "Gold Leaf", marble: "Sea Marble",
  },
  tiers: { c: "Common", r: "Rare", e: "Epic", l: "Legendary" },
  seenAs: "This is how others see you",
  unlockedAt: (n) => `Unlocked at level ${n}`,
  later: "Later",
  fromChest: "From a chest",
  chestOnly: "Chest-only",
};

const es: RewardsStrings = {
  title: "Premios",
  open: "Ver todos los premios",
  sub: "Desbloquéalos subiendo de nivel y ganando trofeos.",
  tabs: { avatar: "Avatares", back: "Dorsos", ball: "Bolas de golf", frame: "Marcos", title: "Títulos", table: "Mesas de billar", sort: "Estilos de Water Sort", memory: "Estilos de Memory", spot: "Estilos de Encuentra las diferencias", hidden: "Estilos de Objetos ocultos" },
  kindNote: { avatar: "Tu imagen en las clasificaciones y en las mesas online", back: "En tus juegos de cartas", ball: "Minigolf, solo y online", frame: "Alrededor de tu nombre en las clasificaciones", title: "Bajo tu nombre", table: "Tu mesa en el billar", sort: "El estilo de Water Sort, con su propia música", memory: "Las cartas de Memory", spot: "El estilo de Encuentra las diferencias, con su propia música", hidden: "El estilo de Objetos ocultos, con su propia música" },
  on: "PUESTO",
  use: "Usar",
  level: (n) => `Nivel ${n}`,
  earn: (b) => `Trofeo: ${b}`,
  toLevel: (need, n) => `${need} XP para el nivel ${n}`,
  newUnlock: "Premio nuevo",
  useNow: "Usarlo ya",
  equipped: "En uso",
  next: (name, n) => `Próximo premio: ${name} en el nivel ${n}`,
  lastWeek: "N.º 1 la semana pasada",
  noTitle: "Sin título",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Cometa", blaze: "Blaze", carbon: "Carbono", scale: "Escamas de dragón", holo: "Holográfico", chrome: "Cromo", lava: "Lava", stone: "Piedra", copper: "Cobre", circuit: "Circuito", crystal: "Cristal", cosmos: "Galaxia",
    walnut: "Nogal y latón", tournament: "Negro torneo", navy: "Azul marino y oro", atelier: "Taller de perfumes", matcha: "Café Matcha", moonlit: "Botica a la luz de la luna", zellige: "Azulejos zellige", cosmic: "Postales cósmicas", island: "Explorador de islas", ink: "Tiras cómicas", wash: "Taller de acuarela", clay: "Diorama de plastilina", sticker: "Mercado de pegatinas", curio: "Tienda de curiosidades", pencil: "Dibujos a lápiz",
    cane: "Bastón de caramelo", flurry: "Flurry", ginger: "Ginger", "holiday-hero": "Héroe navideño",
    letter: "Letra", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Clásico", felt: "Tapete verde", ruby: "Escudo rubí", vinyl: "Vinilo", starry: "Noche estrellada", prism: "Prisma",
    white: "Blanca clásica", sunny: "Sol", candy: "Caramelo", mint: "Menta", neon: "Neón", galaxy: "Galaxia",
    none: "Sin marco", leaf: "Hoja", rose: "Rosa", ember: "Brasa", sky: "Cielo", violet: "Violeta", aurora: "Aurora",
    ribbon: "Cinta menta", tide: "Marea", spectrum: "Espectro", garland: "Guirnalda de rosas", sprout: "Brote", moth: "Polilla farol", nimbus: "Nimbo", lumen: "Lumen", linen: "Lino", glass: "Vidriera", goldleaf: "Pan de oro", marble: "Canica marina",
  },
  tiers: { c: "Común", r: "Raro", e: "Épico", l: "Legendario" },
  seenAs: "Así te ven los demás",
  unlockedAt: (n) => `Desbloqueado en el nivel ${n}`,
  later: "Luego",
  fromChest: "En un cofre",
  chestOnly: "Solo en cofres",
};

const pt: RewardsStrings = {
  title: "Prêmios",
  open: "Ver todos os prêmios",
  sub: "Desbloqueie subindo de nível e conquistando troféus.",
  tabs: { avatar: "Avatares", back: "Versos", ball: "Bolas de golfe", frame: "Molduras", title: "Títulos", table: "Mesas de sinuca", sort: "Visuais do Water Sort", memory: "Visuais do Memory", spot: "Visuais do Jogo dos 7 Erros", hidden: "Visuais de Objetos escondidos" },
  kindNote: { avatar: "Sua imagem nos rankings e nas mesas online", back: "Nos seus jogos de cartas", ball: "Minigolfe, solo e online", frame: "Em volta do seu nome nos rankings", title: "Embaixo do seu nome", table: "Sua mesa na sinuca", sort: "O visual do Water Sort, com música própria", memory: "As cartas do jogo da memória", spot: "O visual do Jogo dos 7 Erros, com música própria", hidden: "O visual de Objetos escondidos, com música própria" },
  on: "EM USO",
  use: "Usar",
  level: (n) => `Nível ${n}`,
  earn: (b) => `Troféu: ${b}`,
  toLevel: (need, n) => `${need} XP para o nível ${n}`,
  newUnlock: "Prêmio novo",
  useNow: "Usar agora",
  equipped: "Em uso",
  next: (name, n) => `Próximo prêmio: ${name} no nível ${n}`,
  lastWeek: "Nº 1 na semana passada",
  noTitle: "Sem título",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Cometa", blaze: "Blaze", carbon: "Carbono", scale: "Escamas de dragão", holo: "Holográfico", chrome: "Cromo", lava: "Lava", stone: "Pedra", copper: "Cobre", circuit: "Circuito", crystal: "Cristal", cosmos: "Galáxia",
    walnut: "Nogueira e latão", tournament: "Preto torneio", navy: "Azul-marinho e ouro", atelier: "Ateliê de Perfumes", matcha: "Café Matcha", moonlit: "Botica ao Luar", zellige: "Azulejos zellige", cosmic: "Postais cósmicos", island: "Explorador de ilhas", ink: "Tirinhas", wash: "Ateliê de aquarela", clay: "Diorama de massinha", sticker: "Feira de adesivos", curio: "Loja de curiosidades", pencil: "Desenhos a lápis",
    cane: "Bengala doce", flurry: "Flurry", ginger: "Ginger", "holiday-hero": "Herói das festas",
    letter: "Letra", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Clássico", felt: "Feltro verde", ruby: "Brasão rubi", vinyl: "Vinil", starry: "Noite estrelada", prism: "Prisma",
    white: "Branca clássica", sunny: "Sol", candy: "Doce", mint: "Menta", neon: "Neon", galaxy: "Galáxia",
    none: "Sem moldura", leaf: "Folha", rose: "Rosa", ember: "Brasa", sky: "Céu", violet: "Violeta", aurora: "Aurora",
    ribbon: "Fita menta", tide: "Maré", spectrum: "Espectro", garland: "Guirlanda de rosas", sprout: "Broto", moth: "Mariposa-lanterna", nimbus: "Nimbo", lumen: "Lúmen", linen: "Linho", glass: "Vitral", goldleaf: "Folha de ouro", marble: "Bola de gude do mar",
  },
  tiers: { c: "Comum", r: "Raro", e: "Épico", l: "Lendário" },
  seenAs: "É assim que os outros te veem",
  unlockedAt: (n) => `Desbloqueado no nível ${n}`,
  later: "Depois",
  fromChest: "Num baú",
  chestOnly: "Só em baús",
};

const tr: RewardsStrings = {
  title: "Ödüller",
  open: "Tüm ödülleri gör",
  sub: "Seviye atlayıp kupa kazanarak aç.",
  tabs: { avatar: "Avatarlar", back: "Kart arkaları", ball: "Golf topları", frame: "Çerçeveler", title: "Unvanlar", table: "Bilardo masaları", sort: "Water Sort görünümleri", memory: "Hafıza görünümleri", spot: "Farkı Bul görünümleri", hidden: "Gizli Nesneler görünümleri" },
  kindNote: { avatar: "Sıralamalarda ve çevrimiçi masalarda resmin", back: "Kart oyunlarında", ball: "Mini golf, tek ve çevrimiçi", frame: "Sıralamalarda adının çevresinde", title: "Adının altında", table: "Bilardoda masan", sort: "Water Sort'un görünümü, kendi müziğiyle", memory: "Hafıza oyununun kartları", spot: "Farkı Bul'un görünümü, kendi müziğiyle", hidden: "Gizli Nesneler'in görünümü, kendi müziğiyle" },
  on: "AÇIK",
  use: "Kullan",
  level: (n) => `Seviye ${n}`,
  earn: (b) => `Kupa: ${b}`,
  toLevel: (need, n) => `${n}. seviyeye ${need} XP`,
  newUnlock: "Yeni ödül",
  useNow: "Hemen kullan",
  equipped: "Kullanılıyor",
  next: (name, n) => `Sıradaki ödül: ${n}. seviyede ${name}`,
  lastWeek: "Geçen hafta 1.",
  noTitle: "Unvan yok",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Kuyrukluyıldız", blaze: "Blaze", carbon: "Karbon", scale: "Ejderha Pulu", holo: "Hologram", chrome: "Krom", lava: "Lav", stone: "Taş", copper: "Bakır", circuit: "Devre", crystal: "Kristal", cosmos: "Galaksi",
    walnut: "Ceviz ve pirinç", tournament: "Turnuva siyahı", navy: "Lacivert ve altın", atelier: "Parfüm Atölyesi", matcha: "Matcha Kafe", moonlit: "Ay Işığında Eczane", zellige: "Zellige Çinileri", cosmic: "Kozmik Kartpostallar", island: "Ada Kâşifi", ink: "Gazete Karikatürü", wash: "Suluboya Atölyesi", clay: "Kil Diorama", sticker: "Çıkartma Pazarı", curio: "Antikacı Dükkânı", pencil: "Kurşun Kalem Çizimler",
    cane: "Şeker kamış", flurry: "Flurry", ginger: "Ginger", "holiday-hero": "Yılbaşı kahramanı",
    letter: "Harf", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Klasik", felt: "Yeşil çuha", ruby: "Yakut arma", vinyl: "Plak", starry: "Yıldızlı gece", prism: "Prizma",
    white: "Klasik beyaz", sunny: "Güneş", candy: "Şeker", mint: "Nane", neon: "Neon", galaxy: "Galaksi",
    none: "Çerçeve yok", leaf: "Yaprak", rose: "Gül", ember: "Kor", sky: "Gökyüzü", violet: "Menekşe", aurora: "Kutup ışığı",
    ribbon: "Nane kurdele", tide: "Gelgit", spectrum: "Tayf", garland: "Gül çelengi", sprout: "Filiz", moth: "Fener güvesi", nimbus: "Bulutçuk", lumen: "Lümen", linen: "Keten", glass: "Vitray", goldleaf: "Altın varak", marble: "Deniz bilyesi",
  },
  tiers: { c: "Sıradan", r: "Nadir", e: "Epik", l: "Efsanevi" },
  seenAs: "Diğerleri seni böyle görüyor",
  unlockedAt: (n) => `${n}. seviyede açıldı`,
  later: "Sonra",
  fromChest: "Sandıktan çıkar",
  chestOnly: "Sadece sandıkta",
};

const fr: RewardsStrings = {
  title: "Récompenses",
  open: "Voir toutes les récompenses",
  sub: "Débloquez-les en montant de niveau et en gagnant des trophées.",
  tabs: { avatar: "Avatars", back: "Dos de cartes", ball: "Balles de golf", frame: "Cadres", title: "Titres", table: "Tables de billard", sort: "Ambiances de Water Sort", memory: "Styles de Memory", spot: "Styles du Jeu des différences", hidden: "Styles d'Objets cachés" },
  kindNote: { avatar: "Votre image dans les classements et aux tables en ligne", back: "Dans vos jeux de cartes", ball: "Mini-golf, en solo et en ligne", frame: "Autour de votre nom dans les classements", title: "Sous votre nom", table: "Votre table au billard", sort: "L'ambiance de Water Sort, avec sa propre musique", memory: "Les cartes du Memory", spot: "Le style du Jeu des différences, avec sa propre musique", hidden: "Le style d'Objets cachés, avec sa propre musique" },
  on: "ACTIF",
  use: "Utiliser",
  level: (n) => `Niveau ${n}`,
  earn: (b) => `Trophée : ${b}`,
  toLevel: (need, n) => `${need} XP avant le niveau ${n}`,
  newUnlock: "Nouvelle récompense",
  useNow: "L'utiliser",
  equipped: "Utilisé",
  next: (name, n) => `Prochaine récompense : ${name} au niveau ${n}`,
  lastWeek: "N° 1 la semaine dernière",
  noTitle: "Sans titre",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Comète", blaze: "Blaze", carbon: "Carbone", scale: "Écailles de dragon", holo: "Holographique", chrome: "Chrome", lava: "Lave", stone: "Pierre", copper: "Cuivre", circuit: "Circuit", crystal: "Cristal", cosmos: "Galaxie",
    walnut: "Noyer et laiton", tournament: "Noir tournoi", navy: "Marine et or", atelier: "Atelier de parfums", matcha: "Café Matcha", moonlit: "Apothicaire au clair de lune", zellige: "Zelliges", cosmic: "Cartes postales cosmiques", island: "Explorateur des îles", ink: "Pages de BD", wash: "Atelier aquarelle", clay: "Diorama en pâte à modeler", sticker: "Marché aux autocollants", curio: "Cabinet de curiosités", pencil: "Dessins au crayon",
    cane: "Sucre d'orge", flurry: "Flurry", ginger: "Ginger", "holiday-hero": "Héros des fêtes",
    letter: "Lettre", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Classique", felt: "Tapis vert", ruby: "Blason rubis", vinyl: "Vinyle", starry: "Nuit étoilée", prism: "Prisme",
    white: "Blanche classique", sunny: "Soleil", candy: "Bonbon", mint: "Menthe", neon: "Néon", galaxy: "Galaxie",
    none: "Sans cadre", leaf: "Feuille", rose: "Rose", ember: "Braise", sky: "Ciel", violet: "Violet", aurora: "Aurore",
    ribbon: "Ruban menthe", tide: "Marée", spectrum: "Spectre", garland: "Guirlande de roses", sprout: "Pousse", moth: "Papillon lanterne", nimbus: "Nimbus", lumen: "Lumen", linen: "Lin", glass: "Vitrail", goldleaf: "Feuille d'or", marble: "Bille marine",
  },
  tiers: { c: "Commun", r: "Rare", e: "Épique", l: "Légendaire" },
  seenAs: "C'est ainsi que les autres vous voient",
  unlockedAt: (n) => `Débloqué au niveau ${n}`,
  later: "Plus tard",
  fromChest: "Dans un coffre",
  chestOnly: "Exclusif coffre",
};

const de: RewardsStrings = {
  title: "Belohnungen",
  open: "Alle Belohnungen",
  sub: "Schalte sie mit Levels und Trophäen frei.",
  tabs: { avatar: "Avatare", back: "Kartenrücken", ball: "Golfbälle", frame: "Rahmen", title: "Titel", table: "Billardtische", sort: "Water-Sort-Looks", memory: "Memory-Looks", spot: "Suchbilder-Looks", hidden: "Wimmelbild-Looks" },
  kindNote: { avatar: "Dein Bild in Bestenlisten und an Online-Tischen", back: "In deinen Kartenspielen", ball: "Minigolf, allein und online", frame: "Um deinen Namen in den Bestenlisten", title: "Unter deinem Namen", table: "Dein Tisch beim Billard", sort: "Der Look von Water Sort, mit eigener Musik", memory: "Die Karten in Memory", spot: "Der Look der Suchbilder, mit eigener Musik", hidden: "Der Look von Wimmelbild, mit eigener Musik" },
  on: "AN",
  use: "Nutzen",
  level: (n) => `Level ${n}`,
  earn: (b) => `Trophäe: ${b}`,
  toLevel: (need, n) => `${need} XP bis Level ${n}`,
  newUnlock: "Neue Belohnung",
  useNow: "Gleich nutzen",
  equipped: "In Nutzung",
  next: (name, n) => `Nächste Belohnung: ${name} auf Level ${n}`,
  lastWeek: "Platz 1 letzte Woche",
  noTitle: "Kein Titel",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Komet", blaze: "Blaze", carbon: "Carbon", scale: "Drachenschuppen", holo: "Holofolie", chrome: "Chrom", lava: "Lava", stone: "Stein", copper: "Kupfer", circuit: "Schaltkreis", crystal: "Kristall", cosmos: "Galaxie",
    walnut: "Nussbaum & Messing", tournament: "Turnierschwarz", navy: "Marineblau & Gold", atelier: "Parfüm-Atelier", matcha: "Matcha-Café", moonlit: "Mondschein-Apotheke", zellige: "Zellige-Fliesen", cosmic: "Kosmische Postkarten", island: "Inselentdecker", ink: "Comicseite", wash: "Aquarell-Atelier", clay: "Knete-Diorama", sticker: "Sticker-Markt", curio: "Kuriositätenladen", pencil: "Bleistiftbilder",
    cane: "Zuckerstange", flurry: "Flurry", ginger: "Ginger", "holiday-hero": "Feiertagsheld",
    letter: "Buchstabe", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Klassisch", felt: "Grüner Filz", ruby: "Rubinwappen", vinyl: "Vinyl", starry: "Sternennacht", prism: "Prisma",
    white: "Klassisch weiß", sunny: "Sonne", candy: "Bonbon", mint: "Minze", neon: "Neon", galaxy: "Galaxie",
    none: "Kein Rahmen", leaf: "Blatt", rose: "Rose", ember: "Glut", sky: "Himmel", violet: "Violett", aurora: "Polarlicht",
    ribbon: "Minzband", tide: "Gezeiten", spectrum: "Spektrum", garland: "Rosengirlande", sprout: "Spross", moth: "Laternenfalter", nimbus: "Nimbus", lumen: "Lumen", linen: "Leinen", glass: "Buntglas", goldleaf: "Blattgold", marble: "Meeresmurmel",
  },
  tiers: { c: "Gewöhnlich", r: "Selten", e: "Episch", l: "Legendär" },
  seenAs: "So sehen dich die anderen",
  unlockedAt: (n) => `Freigeschaltet auf Level ${n}`,
  later: "Später",
  fromChest: "Aus einer Truhe",
  chestOnly: "Nur in Truhen",
};

const pl: RewardsStrings = {
  title: "Nagrody",
  open: "Zobacz wszystkie nagrody",
  sub: "Odblokujesz je, zdobywając poziomy i trofea.",
  tabs: { avatar: "Awatary", back: "Rewersy kart", ball: "Piłki golfowe", frame: "Ramki", title: "Tytuły", table: "Stoły bilardowe", sort: "Wygląd Water Sort", memory: "Wygląd Memory", spot: "Wygląd Znajdź różnice", hidden: "Wygląd Ukrytych przedmiotów" },
  kindNote: { avatar: "Twój obrazek w rankingach i przy stołach online", back: "W twoich grach karcianych", ball: "Minigolf, solo i online", frame: "Wokół twojej nazwy w rankingach", title: "Pod twoją nazwą", table: "Twój stół w bilardzie", sort: "Wygląd Water Sort, z własną muzyką", memory: "Karty w grze Memory", spot: "Wygląd gry Znajdź różnice, z własną muzyką", hidden: "Wygląd gry Ukryte przedmioty, z własną muzyką" },
  on: "WŁ.",
  use: "Użyj",
  level: (n) => `Poziom ${n}`,
  earn: (b) => `Trofeum: ${b}`,
  toLevel: (need, n) => `${need} XP do poziomu ${n}`,
  newUnlock: "Nowa nagroda",
  useNow: "Użyj teraz",
  equipped: "W użyciu",
  next: (name, n) => `Następna nagroda: ${name} na poziomie ${n}`,
  lastWeek: "Nr 1 w zeszłym tygodniu",
  noTitle: "Bez tytułu",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Kometa", blaze: "Blaze", carbon: "Karbon", scale: "Smocza łuska", holo: "Hologram", chrome: "Chrom", lava: "Lawa", stone: "Kamień", copper: "Miedź", circuit: "Obwód", crystal: "Kryształ", cosmos: "Galaktyka",
    walnut: "Orzech i mosiądz", tournament: "Turniejowa czerń", navy: "Granat i złoto", atelier: "Pracownia perfum", matcha: "Kawiarnia Matcha", moonlit: "Apteka w blasku księżyca", zellige: "Kafle zellige", cosmic: "Kosmiczne pocztówki", island: "Odkrywca wysp", ink: "Komiks z gazety", wash: "Pracownia akwareli", clay: "Diorama z plasteliny", sticker: "Targ naklejek", curio: "Sklep z osobliwościami", pencil: "Rysunki ołówkiem",
    cane: "Laska cukrowa", flurry: "Flurry", ginger: "Ginger", "holiday-hero": "Świąteczny bohater",
    letter: "Litera", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Klasyczny", felt: "Zielone sukno", ruby: "Rubinowy herb", vinyl: "Winyl", starry: "Gwiaździsta noc", prism: "Pryzmat",
    white: "Klasyczna biała", sunny: "Słoneczna", candy: "Cukierek", mint: "Miętowa", neon: "Neon", galaxy: "Galaktyka",
    none: "Bez ramki", leaf: "Liść", rose: "Róża", ember: "Żar", sky: "Niebo", violet: "Fiolet", aurora: "Zorza",
    ribbon: "Miętowa wstążka", tide: "Przypływ", spectrum: "Widmo", garland: "Girlanda róż", sprout: "Kiełek", moth: "Ćma latarenka", nimbus: "Nimbus", lumen: "Lumen", linen: "Len", glass: "Witraż", goldleaf: "Płatek złota", marble: "Morska kulka",
  },
  tiers: { c: "Zwykły", r: "Rzadki", e: "Epicki", l: "Legendarny" },
  seenAs: "Tak widzą cię inni",
  unlockedAt: (n) => `Odblokowano na poziomie ${n}`,
  later: "Później",
  fromChest: "Ze skrzyni",
  chestOnly: "Tylko w skrzyniach",
};

const it: RewardsStrings = {
  title: "Premi",
  open: "Vedi tutti i premi",
  sub: "Sbloccali salendo di livello e vincendo trofei.",
  tabs: { avatar: "Avatar", back: "Dorsi", ball: "Palline da golf", frame: "Cornici", title: "Titoli", table: "Tavoli da biliardo", sort: "Stili di Water Sort", memory: "Stili di Memory", spot: "Stili di Trova le differenze", hidden: "Stili di Oggetti nascosti" },
  kindNote: { avatar: "La tua immagine in classifica e ai tavoli online", back: "Nei tuoi giochi di carte", ball: "Minigolf, da solo e online", frame: "Intorno al tuo nome nelle classifiche", title: "Sotto il tuo nome", table: "Il tuo tavolo nel biliardo", sort: "Lo stile di Water Sort, con la sua musica", memory: "Le carte di Memory", spot: "Lo stile di Trova le differenze, con la sua musica", hidden: "Lo stile di Oggetti nascosti, con la sua musica" },
  on: "ATTIVO",
  use: "Usa",
  level: (n) => `Livello ${n}`,
  earn: (b) => `Trofeo: ${b}`,
  toLevel: (need, n) => `${need} XP al livello ${n}`,
  newUnlock: "Nuovo premio",
  useNow: "Usalo subito",
  equipped: "In uso",
  next: (name, n) => `Prossimo premio: ${name} al livello ${n}`,
  lastWeek: "N. 1 la settimana scorsa",
  noTitle: "Nessun titolo",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Cometa", blaze: "Blaze", carbon: "Carbonio", scale: "Scaglie di drago", holo: "Olografico", chrome: "Cromo", lava: "Lava", stone: "Pietra", copper: "Rame", circuit: "Circuito", crystal: "Cristallo", cosmos: "Galassia",
    walnut: "Noce e ottone", tournament: "Nero torneo", navy: "Blu notte e oro", atelier: "Atelier dei profumi", matcha: "Caffè Matcha", moonlit: "Speziale al chiaro di luna", zellige: "Piastrelle zellige", cosmic: "Cartoline cosmiche", island: "Esploratore delle isole", ink: "Pagine a fumetti", wash: "Atelier di acquerello", clay: "Diorama di plastilina", sticker: "Mercato di adesivi", curio: "Bottega delle curiosità", pencil: "Disegni a matita",
    cane: "Bastoncino di zucchero", flurry: "Flurry", ginger: "Ginger", "holiday-hero": "Eroe delle feste",
    letter: "Lettera", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Classico", felt: "Panno verde", ruby: "Stemma rubino", vinyl: "Vinile", starry: "Notte stellata", prism: "Prisma",
    white: "Bianca classica", sunny: "Sole", candy: "Caramella", mint: "Menta", neon: "Neon", galaxy: "Galassia",
    none: "Nessuna cornice", leaf: "Foglia", rose: "Rosa", ember: "Brace", sky: "Cielo", violet: "Viola", aurora: "Aurora",
    ribbon: "Nastro menta", tide: "Marea", spectrum: "Spettro", garland: "Ghirlanda di rose", sprout: "Germoglio", moth: "Falena lanterna", nimbus: "Nembo", lumen: "Lumen", linen: "Lino", glass: "Vetrata", goldleaf: "Foglia d'oro", marble: "Biglia marina",
  },
  tiers: { c: "Comune", r: "Raro", e: "Epico", l: "Leggendario" },
  seenAs: "Così ti vedono gli altri",
  unlockedAt: (n) => `Sbloccato al livello ${n}`,
  later: "Dopo",
  fromChest: "In un forziere",
  chestOnly: "Solo nei forzieri",
};

const ko: RewardsStrings = {
  title: "보상",
  open: "모든 보상 보기",
  sub: "레벨을 올리고 트로피를 모아 잠금 해제하세요.",
  tabs: { avatar: "아바타", back: "카드 뒷면", ball: "골프공", frame: "프레임", title: "칭호", table: "당구대", sort: "워터 소트 테마", memory: "기억력 게임 스타일", spot: "틀린그림찾기 테마", hidden: "숨은그림찾기 테마" },
  kindNote: { avatar: "리더보드와 온라인 테이블에 보이는 내 사진", back: "카드게임에서 사용돼요", ball: "미니 골프, 혼자 하기와 온라인", frame: "리더보드에서 내 이름을 둘러싸요", title: "내 이름 아래에 표시돼요", table: "당구에서 쓰는 내 테이블", sort: "워터 소트의 테마, 전용 음악과 함께", memory: "기억력 게임의 카드", spot: "틀린그림찾기의 테마, 전용 음악과 함께", hidden: "숨은그림찾기의 테마, 전용 음악과 함께" },
  on: "사용 중",
  use: "사용",
  level: (n) => `레벨 ${n}`,
  earn: (b) => `트로피: ${b}`,
  toLevel: (need, n) => `레벨 ${n}까지 ${need} XP`,
  newUnlock: "새 보상",
  useNow: "지금 사용",
  equipped: "사용 중",
  next: (name, n) => `다음 보상: 레벨 ${n}에서 ${name}`,
  lastWeek: "지난주 1위",
  noTitle: "칭호 없음",
  names: {
    buzz: "버즈", hoot: "후트", bao: "바오", comet: "코멧", blaze: "블레이즈", carbon: "카본", scale: "드래곤 비늘", holo: "홀로그램", chrome: "크롬", lava: "용암", stone: "스톤", copper: "코퍼", circuit: "서킷", crystal: "크리스털", cosmos: "갤럭시",
    walnut: "호두나무 & 황동", tournament: "토너먼트 블랙", navy: "네이비 & 골드", atelier: "향수 아틀리에", matcha: "말차 카페", moonlit: "달빛 약방", zellige: "젤리주 타일", cosmic: "우주 엽서", island: "섬 탐험가", ink: "신문 만화", wash: "수채화 아틀리에", clay: "점토 디오라마", sticker: "스티커 시장", curio: "골동품 가게", pencil: "연필 그림",
    cane: "캔디 케인", flurry: "눈송이", ginger: "진저", "holiday-hero": "홀리데이 히어로",
    letter: "글자", blob: "말랑이", bot: "볼트", cat: "모찌", ghost: "부", astro: "노바", fox: "러스티", dragon: "스파키", octo: "잉키", alien: "지브",
    classic: "클래식", felt: "펠트 그린", ruby: "루비 크레스트", vinyl: "바이닐", starry: "별이 빛나는 밤", prism: "프리즘",
    white: "클래식 화이트", sunny: "써니", candy: "캔디", mint: "민트", neon: "네온", galaxy: "갤럭시",
    none: "프레임 없음", leaf: "나뭇잎", rose: "장미", ember: "불씨", sky: "하늘", violet: "바이올렛", aurora: "오로라",
    ribbon: "민트 리본", tide: "물결", spectrum: "스펙트럼", garland: "장미 화환", sprout: "새싹", moth: "등불 나방", nimbus: "님버스", lumen: "루멘", linen: "리넨", glass: "스테인드글라스", goldleaf: "금박", marble: "바다 구슬",
  },
  tiers: { c: "일반", r: "레어", e: "에픽", l: "전설" },
  seenAs: "다른 사람에게는 이렇게 보여요",
  unlockedAt: (n) => `레벨 ${n}에서 잠금 해제`,
  later: "나중에",
  fromChest: "상자에서",
  chestOnly: "상자 전용",
};

const ja: RewardsStrings = {
  title: "ごほうび",
  open: "ごほうびを見る",
  sub: "レベルアップとトロフィー獲得で解放されます。",
  tabs: { avatar: "アバター", back: "カードの裏柄", ball: "ゴルフボール", frame: "フレーム", title: "称号", table: "ビリヤード台", sort: "ウォーターソートの見た目", memory: "神経衰弱の見た目", spot: "間違い探しの見た目", hidden: "隠し絵の見た目" },
  kindNote: { avatar: "ランキングやオンラインの対戦テーブルで表示されます", back: "トランプゲームで使われます", ball: "ミニゴルフ（ひとり・オンライン）で使われます", frame: "ランキングの名前のまわりに表示されます", title: "名前の下に表示されます", table: "ビリヤードで使うテーブルです", sort: "ウォーターソートの見た目です。それぞれに音楽があります", memory: "神経衰弱のカード", spot: "間違い探しの見た目です。それぞれに音楽があります", hidden: "隠し絵の見た目です。それぞれに音楽があります" },
  on: "ON",
  use: "使う",
  level: (n) => `レベル${n}`,
  earn: (b) => `トロフィー：${b}`,
  toLevel: (need, n) => `レベル${n}まであと${need} XP`,
  newUnlock: "新しいごほうび",
  useNow: "今すぐ使う",
  equipped: "使用中",
  next: (name, n) => `次のごほうび：${name}（レベル${n}）`,
  lastWeek: "先週1位",
  noTitle: "称号なし",
  names: {
    buzz: "バズ", hoot: "フート", bao: "バオ", comet: "コメット", blaze: "ブレイズ", carbon: "カーボン", scale: "ドラゴンスケイル", holo: "ホログラム", chrome: "クローム", lava: "溶岩", stone: "ストーン", copper: "カッパー", circuit: "サーキット", crystal: "クリスタル", cosmos: "ギャラクシー",
    walnut: "ウォルナット＆ブラス", tournament: "トーナメントブラック", navy: "ネイビー＆ゴールド", atelier: "香水のアトリエ", matcha: "抹茶カフェ", moonlit: "月夜の薬屋", zellige: "ゼリージュのタイル", cosmic: "宇宙の絵はがき", island: "島の探検家", ink: "新聞マンガ", wash: "水彩のアトリエ", clay: "ねんどのジオラマ", sticker: "シールの市場", curio: "骨董屋", pencil: "えんぴつの絵",
    cane: "キャンディケーン", flurry: "粉雪", ginger: "ジンジャー", "holiday-hero": "ホリデーヒーロー",
    letter: "レター", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "クラシック", felt: "フェルトグリーン", ruby: "ルビークレスト", vinyl: "ビニール", starry: "星月夜", prism: "プリズム",
    white: "クラシックホワイト", sunny: "サニー", candy: "キャンディ", mint: "ミント", neon: "ネオン", galaxy: "ギャラクシー",
    none: "フレームなし", leaf: "リーフ", rose: "ローズ", ember: "エンバー", sky: "スカイ", violet: "バイオレット", aurora: "オーロラ",
    ribbon: "ミントリボン", tide: "潮", spectrum: "スペクトル", garland: "バラのガーランド", sprout: "新芽", moth: "ランタン蛾", nimbus: "ニンバス", lumen: "ルーメン", linen: "リネン", glass: "ステンドグラス", goldleaf: "金箔", marble: "海のビー玉",
  },
  tiers: { c: "コモン", r: "レア", e: "エピック", l: "レジェンド" },
  seenAs: "ほかの人にはこう見えます",
  unlockedAt: (n) => `レベル${n}で解放`,
  later: "あとで",
  fromChest: "宝箱から",
  chestOnly: "宝箱限定",
};

const nl: RewardsStrings = {
  title: "Beloningen",
  open: "Bekijk alle beloningen",
  sub: "Ontgrendel ze door te levelen en trofeeën te winnen.",
  tabs: { avatar: "Avatars", back: "Kaartruggen", ball: "Golfballen", frame: "Kaders", title: "Titels", table: "Pooltafels", sort: "Water Sort-looks", memory: "Memory-stijlen", spot: "Zoek de verschillen-looks", hidden: "Verborgen voorwerpen-looks" },
  kindNote: { avatar: "Je plaatje op ranglijsten en aan online tafels", back: "Gebruikt in je kaartspellen", ball: "Minigolf, solo en online", frame: "Rond je naam op ranglijsten", title: "Staat onder je naam", table: "Jouw tafel bij pool", sort: "De look van Water Sort, met eigen muziek", memory: "De kaarten van Memory", spot: "De look van Zoek de verschillen, met eigen muziek", hidden: "De look van Verborgen voorwerpen, met eigen muziek" },
  on: "AAN",
  use: "Gebruik",
  level: (n) => `Level ${n}`,
  earn: (b) => `Trofee: ${b}`,
  toLevel: (need, n) => `${need} XP tot level ${n}`,
  newUnlock: "Nieuwe beloning",
  useNow: "Gebruik nu",
  equipped: "In gebruik",
  next: (name, n) => `Volgende beloning: ${name} op level ${n}`,
  lastWeek: "#1 vorige week",
  noTitle: "Geen titel",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Komeet", blaze: "Blaze", carbon: "Carbon", scale: "Drakenschubben", holo: "Holofolie", chrome: "Chroom", lava: "Lava", stone: "Steen", copper: "Koper", circuit: "Circuit", crystal: "Kristal", cosmos: "Galaxy",
    walnut: "Notenhout & messing", tournament: "Toernooizwart", navy: "Marineblauw & goud", atelier: "Parfumatelier", matcha: "Matcha Café", moonlit: "Maanlicht-apotheek", zellige: "Zellige-tegels", cosmic: "Kosmische ansichtkaarten", island: "Eilandverkenner", ink: "Stripboek", wash: "Aquarelatelier", clay: "Kleidiorama", sticker: "Stickermarkt", curio: "Rariteitenwinkel", pencil: "Potloodtekeningen",
    cane: "Zuurstok", flurry: "Flurry", ginger: "Ginger", "holiday-hero": "Feestheld",
    letter: "Brief", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Klassiek", felt: "Speelkleed groen", ruby: "Robijnwapen", vinyl: "Vinyl", starry: "Sterrennacht", prism: "Prisma",
    white: "Klassiek wit", sunny: "Zonnig", candy: "Snoep", mint: "Munt", neon: "Neon", galaxy: "Galaxy",
    none: "Geen kader", leaf: "Blad", rose: "Roos", ember: "Gloed", sky: "Lucht", violet: "Violet", aurora: "Aurora",
    ribbon: "Mintlint", tide: "Getij", spectrum: "Spectrum", garland: "Rozenslinger", sprout: "Spruit", moth: "Lantaarnmot", nimbus: "Nimbus", lumen: "Lumen", linen: "Linnen", glass: "Glas-in-lood", goldleaf: "Bladgoud", marble: "Zeeknikker",
  },
  tiers: { c: "Gewoon", r: "Zeldzaam", e: "Episch", l: "Legendarisch" },
  seenAs: "Zo zien anderen je",
  unlockedAt: (n) => `Ontgrendeld op level ${n}`,
  later: "Later",
  fromChest: "Uit een kist",
  chestOnly: "Alleen in kisten",
};

const sv: RewardsStrings = {
  title: "Belöningar",
  open: "Se alla belöningar",
  sub: "Lås upp dem genom att gå upp i nivå och vinna troféer.",
  tabs: { avatar: "Avatarer", back: "Kortbaksidor", ball: "Golfbollar", frame: "Ramar", title: "Titlar", table: "Biljardbord", sort: "Water Sort-utseenden", memory: "Memory-utseenden", spot: "Hitta felen-utseenden", hidden: "Gömda föremål-utseenden" },
  kindNote: { avatar: "Din bild på topplistor och vid onlinebord", back: "Används i dina kortspel", ball: "Minigolf, ensam och online", frame: "Runt ditt namn på topplistor", title: "Visas under ditt namn", table: "Ditt bord i biljard", sort: "Utseendet i Water Sort, med egen musik", memory: "Korten i Memory", spot: "Utseendet i Hitta felen, med egen musik", hidden: "Utseendet i Gömda föremål, med egen musik" },
  on: "PÅ",
  use: "Använd",
  level: (n) => `Nivå ${n}`,
  earn: (b) => `Trofé: ${b}`,
  toLevel: (need, n) => `${need} XP till nivå ${n}`,
  newUnlock: "Ny belöning",
  useNow: "Använd nu",
  equipped: "Används",
  next: (name, n) => `Nästa belöning: ${name} på nivå ${n}`,
  lastWeek: "#1 förra veckan",
  noTitle: "Ingen titel",
  names: {
    buzz: "Buzz", hoot: "Hoot", bao: "Bao", comet: "Komet", blaze: "Blaze", carbon: "Kolfiber", scale: "Drakfjäll", holo: "Holofolie", chrome: "Krom", lava: "Lava", stone: "Sten", copper: "Koppar", circuit: "Krets", crystal: "Kristall", cosmos: "Galax",
    walnut: "Valnöt & mässing", tournament: "Turneringssvart", navy: "Marinblått & guld", atelier: "Parfymateljé", matcha: "Matchakafé", moonlit: "Månskensapotek", zellige: "Zelligekakel", cosmic: "Kosmiska vykort", island: "Öutforskaren", ink: "Seriesidan", wash: "Akvarellateljé", clay: "Leradiorama", sticker: "Klistermärkesmarknad", curio: "Kuriosabod", pencil: "Blyertsbilder",
    cane: "Polkagris", flurry: "Snöfall", ginger: "Pepparkaka", "holiday-hero": "Julhjälte",
    letter: "Brev", blob: "Blobby", bot: "Bolt", cat: "Mochi", ghost: "Boo", astro: "Nova", fox: "Rusty", dragon: "Sparky", octo: "Inky", alien: "Zib",
    classic: "Klassisk", felt: "Spelbordsgrön", ruby: "Rubinvapen", vinyl: "Vinyl", starry: "Stjärnnatt", prism: "Prisma",
    white: "Klassisk vit", sunny: "Solig", candy: "Godis", mint: "Mint", neon: "Neon", galaxy: "Galax",
    none: "Ingen ram", leaf: "Löv", rose: "Ros", ember: "Glöd", sky: "Himmel", violet: "Violett", aurora: "Aurora",
    ribbon: "Mintband", tide: "Tidvatten", spectrum: "Spektrum", garland: "Rosengirlang", sprout: "Grodd", moth: "Lyktmal", nimbus: "Nimbus", lumen: "Lumen", linen: "Linne", glass: "Blyglas", goldleaf: "Bladguld", marble: "Havskula",
  },
  tiers: { c: "Vanlig", r: "Sällsynt", e: "Episk", l: "Legendarisk" },
  seenAs: "Så ser andra dig",
  unlockedAt: (n) => `Upplåst på nivå ${n}`,
  later: "Senare",
  fromChest: "Ur en kista",
  chestOnly: "Bara i kistor",
};

export const rewardsStrings: Record<Locale, RewardsStrings> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };

/** The display name of a reward: titles use the badge names (passed in), the rest come from `names`. */
export function rewardName(s: RewardsStrings, kind: RewardKind, id: string, badges: Record<string, [string, string]>): string {
  if (kind === "title") return id === "none" ? s.noTitle : (badges[id]?.[0] ?? s.names[id] ?? id);
  if (kind === "back" && id === "none") return s.names.classic;
  return s.names[id] ?? id;
}

/** A title's name for boards and seats: a badge name, or an event title's own name. */
export function titleName(locale: Locale, id: string, badges: Record<string, [string, string]>): string {
  return badges[id]?.[0] ?? rewardsStrings[locale].names[id] ?? id;
}
