import type { Locale } from "@/lib/i18n";
import type { ColourName, Side } from "./engine";

export type Where = "top" | "middle" | "bottom";
export type JigStrings = {
  help: string;
  pieces: string;
  moves: string;
  ghost: string;
  edges: string;
  picture: string;
  pickTitle: string;
  pictureN: (n: number) => string;
  /** Each picture in words (alt text), keyed by scene id. */
  pictureNames: Record<string, string>;
  close: string;
  solved: string;
  solvedBody: string;
  /** Race mode (online): both players get the same picture and cut. */
  race: { intro: string; help: string };
  hop: {
    start: string;
    nice: string[];
    join: string;
    frame: string;
    half: string;
    last: string;
  };
  teach: {
    corner: string;
    edge: (side: Side) => string;
    sky: string;
    colour: (c: ColourName, where: Where) => string;
    next: (c: ColourName) => string;
  };
};

const en: JigStrings = {
  pictureNames: {
    "foxes": "Foxes by the lake",
    "balloons": "Hot-air balloons over the hills",
    "reef": "Coral reef",
    "puffins": "Puffins on the cliffs",
    "pandas": "Pandas in the bamboo",
    "garden": "Flower garden",
    "village": "Lakeside village",
    "savanna": "Animals on the savanna",
    "cabin": "Cabin in the woods",
    "owls": "Owls at night",
    "rainforest": "Rainforest",
    "penguins": "Penguins on the ice",
    "harbour": "Harbour with boats",
    "japanese-garden": "Japanese garden",
    "farm": "Farm",
    "meadow": "Meadow in bloom",
  },
  help: "Drag pieces from the tray onto the board. A piece clicks into place when it's close to its spot. Pieces that fit together join up.",
  pieces: "Pieces",
  moves: "Moves",
  ghost: "Ghost",
  edges: "Edges",
  picture: "Picture",
  pickTitle: "Pick a picture",
  pictureN: (n) => `Picture ${n}`,
  close: "Close",
  solved: "Puzzle done!",
  solvedBody: "Every piece is in place. Another picture?",
  race: {
    intro: "Same picture for both of you. First to finish the puzzle wins!",
    help: "You both get the same picture, cut the same way. Drag pieces from the tray onto the board; Ghost and Edges help as usual. First to put every piece in wins.",
  },
  hop: {
    start: "Find the straight-edged pieces first and build the frame!",
    nice: ["Click! Perfect fit.", "That's the spot!", "Snap! Nice one."],
    join: "Those two fit together!",
    frame: "The frame is done! Now fill in the middle.",
    half: "Halfway there. Keep going!",
    last: "Just one piece left!",
  },
  teach: {
    corner:
      "This is a corner piece: it has two straight sides, so it goes in a corner of the board. Corners are the easiest place to start.",
    edge: (s) =>
      `Start with the edges: pieces with a straight side go on the border. This one's straight side is on the ${s}, so it goes along the ${s} edge.`,
    sky: "Match colours: this piece has the sky in it, so it goes along the top.",
    colour: (c, w) =>
      `Match colours: this piece is mostly ${colourEn[c]}, just like the ${w === "middle" ? "middle" : w} of the picture, so it goes there.`,
    next: (c) =>
      `Build from what you've done: this ${colourEn[c]} piece fits right next to pieces already on the board. Look for the gap its tabs fit into.`,
  },
};
const colourEn: Record<ColourName, string> = {
  blue: "blue",
  teal: "turquoise",
  green: "green",
  yellow: "yellow",
  orange: "orange",
  pink: "pink",
  purple: "purple",
  white: "white",
  dark: "dark",
  brown: "brown",
};

const sideEs: Record<Side, string> = {
  top: "arriba",
  bottom: "abajo",
  left: "a la izquierda",
  right: "a la derecha",
};
const borderEs: Record<Side, string> = {
  top: "superior",
  bottom: "inferior",
  left: "izquierdo",
  right: "derecho",
};
const colourEs: Record<ColourName, string> = {
  blue: "azul",
  teal: "turquesa",
  green: "verde",
  yellow: "amarilla",
  orange: "naranja",
  pink: "rosa",
  purple: "morada",
  white: "blanca",
  dark: "oscura",
  brown: "marrón",
};
const whereEs: Record<Where, string> = {
  top: "la parte de arriba",
  middle: "el centro",
  bottom: "la parte de abajo",
};
const es: JigStrings = {
  pictureNames: {
    "foxes": "Zorros junto al lago",
    "balloons": "Globos sobre las colinas",
    "reef": "Arrecife de coral",
    "puffins": "Frailecillos en los acantilados",
    "pandas": "Pandas entre bambú",
    "garden": "Jardín de flores",
    "village": "Pueblo junto al lago",
    "savanna": "Animales en la sabana",
    "cabin": "Cabaña en el bosque",
    "owls": "Búhos de noche",
    "rainforest": "Selva tropical",
    "penguins": "Pingüinos en el hielo",
    "harbour": "Puerto con barcos",
    "japanese-garden": "Jardín japonés",
    "farm": "Granja",
    "meadow": "Prado en flor",
  },
  help: "Arrastra las piezas de la bandeja al tablero. Una pieza encaja sola cuando está cerca de su sitio. Las piezas que van juntas se unen.",
  pieces: "Piezas",
  moves: "Movimientos",
  ghost: "Guía",
  edges: "Bordes",
  picture: "Imagen",
  pickTitle: "Elige una imagen",
  pictureN: (n) => `Imagen ${n}`,
  close: "Cerrar",
  solved: "¡Rompecabezas completo!",
  solvedBody: "Todas las piezas en su sitio. ¿Otra imagen?",
  race: {
    intro: "La misma imagen para los dos. ¡Gana quien termine primero el puzle!",
    help: "Los dos tienen la misma imagen, cortada igual. Arrastra las piezas de la bandeja al tablero; el fantasma y los bordes ayudan como siempre. Gana quien coloque primero todas las piezas.",
  },
  hop: {
    start: "¡Busca primero las piezas con un lado recto y arma el marco!",
    nice: ["¡Clic! Encaja perfecto.", "¡Ese es su sitio!", "¡Zas! Muy bien."],
    join: "¡Esas dos encajan!",
    frame: "¡Marco terminado! Ahora rellena el centro.",
    half: "Ya vas por la mitad. ¡Sigue así!",
    last: "¡Solo queda una pieza!",
  },
  teach: {
    corner:
      "Esta es una esquina: tiene dos lados rectos, así que va en una esquina del tablero. Las esquinas son el mejor sitio para empezar.",
    edge: (s) =>
      `Empieza por los bordes: las piezas con un lado recto van en el marco. El lado recto de esta está ${sideEs[s]}, así que va en el borde ${borderEs[s]}.`,
    sky: "Fíjate en los colores: esta pieza tiene cielo, así que va arriba.",
    colour: (c, w) =>
      `Fíjate en los colores: esta pieza es casi toda ${colourEs[c]}, como ${whereEs[w]} de la imagen, así que va ahí.`,
    next: (c) =>
      `Sigue desde lo que ya tienes: esta pieza ${colourEs[c]} va justo al lado de piezas que ya están puestas. Busca el hueco donde encajan sus salientes.`,
  },
};

const sidePt: Record<Side, string> = {
  top: "em cima",
  bottom: "embaixo",
  left: "à esquerda",
  right: "à direita",
};
const borderPt: Record<Side, string> = {
  top: "de cima",
  bottom: "de baixo",
  left: "esquerda",
  right: "direita",
};
const colourPt: Record<ColourName, string> = {
  blue: "azul",
  teal: "turquesa",
  green: "verde",
  yellow: "amarela",
  orange: "laranja",
  pink: "rosa",
  purple: "roxa",
  white: "branca",
  dark: "escura",
  brown: "marrom",
};
const wherePt: Record<Where, string> = {
  top: "a parte de cima",
  middle: "o meio",
  bottom: "a parte de baixo",
};
const pt: JigStrings = {
  pictureNames: {
    "foxes": "Raposas à beira do lago",
    "balloons": "Balões sobre as colinas",
    "reef": "Recife de coral",
    "puffins": "Papagaios-do-mar nos penhascos",
    "pandas": "Pandas no bambuzal",
    "garden": "Jardim de flores",
    "village": "Vila à beira do lago",
    "savanna": "Animais na savana",
    "cabin": "Cabana na floresta",
    "owls": "Corujas à noite",
    "rainforest": "Floresta tropical",
    "penguins": "Pinguins no gelo",
    "harbour": "Porto com barcos",
    "japanese-garden": "Jardim japonês",
    "farm": "Fazenda",
    "meadow": "Campo florido",
  },
  help: "Arraste as peças da bandeja para o tabuleiro. A peça encaixa sozinha quando chega perto do lugar certo. Peças que se encaixam ficam juntas.",
  pieces: "Peças",
  moves: "Jogadas",
  ghost: "Guia",
  edges: "Bordas",
  picture: "Imagem",
  pickTitle: "Escolha uma imagem",
  pictureN: (n) => `Imagem ${n}`,
  close: "Fechar",
  solved: "Quebra-cabeça completo!",
  solvedBody: "Todas as peças no lugar. Outra imagem?",
  race: {
    intro: "A mesma imagem para os dois. Quem terminar o quebra-cabeça primeiro vence!",
    help: "Vocês dois recebem a mesma imagem, cortada do mesmo jeito. Arraste as peças da bandeja para o tabuleiro; o fantasma e as bordas ajudam como sempre. Quem encaixar todas as peças primeiro vence.",
  },
  hop: {
    start: "Ache primeiro as peças com um lado reto e monte a moldura!",
    nice: ["Clique! Encaixe perfeito.", "É aí mesmo!", "Encaixou! Boa."],
    join: "Essas duas se encaixam!",
    frame: "Moldura pronta! Agora preencha o meio.",
    half: "Já foi metade. Continue!",
    last: "Só falta uma peça!",
  },
  teach: {
    corner:
      "Esta é uma peça de canto: ela tem dois lados retos, então vai num canto do tabuleiro. Os cantos são o melhor lugar para começar.",
    edge: (s) =>
      `Comece pelas bordas: peças com um lado reto ficam na moldura. O lado reto desta está ${sidePt[s]}, então ela vai na borda ${borderPt[s]}.`,
    sky: "Combine as cores: esta peça tem céu, então vai na parte de cima.",
    colour: (c, w) =>
      `Combine as cores: esta peça é quase toda ${colourPt[c]}, igual a ${wherePt[w]} da imagem, então vai lá.`,
    next: (c) =>
      `Continue a partir do que já montou: esta peça ${colourPt[c]} vai bem ao lado de peças que já estão no tabuleiro. Procure o espaço onde as pontas dela encaixam.`,
  },
};

const sideTr: Record<Side, string> = {
  top: "üstte",
  bottom: "altta",
  left: "solda",
  right: "sağda",
};
const borderTr: Record<Side, string> = {
  top: "üst",
  bottom: "alt",
  left: "sol",
  right: "sağ",
};
const colourTr: Record<ColourName, string> = {
  blue: "mavi",
  teal: "turkuaz",
  green: "yeşil",
  yellow: "sarı",
  orange: "turuncu",
  pink: "pembe",
  purple: "mor",
  white: "beyaz",
  dark: "koyu",
  brown: "kahverengi",
};
const whereTr: Record<Where, string> = {
  top: "üst kısmı",
  middle: "ortası",
  bottom: "alt kısmı",
};
const tr: JigStrings = {
  pictureNames: {
    "foxes": "Göl kenarında tilkiler",
    "balloons": "Tepelerin üstünde balonlar",
    "reef": "Mercan resifi",
    "puffins": "Kayalıklarda deniz papağanları",
    "pandas": "Bambular arasında pandalar",
    "garden": "Çiçek bahçesi",
    "village": "Göl kenarında köy",
    "savanna": "Savanda hayvanlar",
    "cabin": "Ormanda kulübe",
    "owls": "Gece baykuşları",
    "rainforest": "Yağmur ormanı",
    "penguins": "Buzda penguenler",
    "harbour": "Teknelerle liman",
    "japanese-garden": "Japon bahçesi",
    "farm": "Çiftlik",
    "meadow": "Çiçekli çayır",
  },
  help: "Parçaları alttaki tepsiden tahtaya sürükle. Parça yerine yaklaşınca kendiliğinden oturur. Birbirine uyan parçalar birleşir.",
  pieces: "Parça",
  moves: "Hamle",
  ghost: "Silik resim",
  edges: "Kenarlar",
  picture: "Resim",
  pickTitle: "Bir resim seç",
  pictureN: (n) => `Resim ${n}`,
  close: "Kapat",
  solved: "Yapboz tamam!",
  solvedBody: "Bütün parçalar yerinde. Başka bir resim?",
  race: {
    intro: "İkiniz için aynı resim. Yapbozu ilk bitiren kazanır!",
    help: "İkiniz de aynı şekilde kesilmiş aynı resmi alırsınız. Parçaları tepsiden tahtaya sürükle; hayalet ve kenarlar her zamanki gibi yardım eder. Bütün parçaları ilk yerleştiren kazanır.",
  },
  hop: {
    start: "Önce düz kenarlı parçaları bul ve çerçeveyi kur!",
    nice: ["Tık! Tam oturdu.", "İşte yeri burası!", "Şak! Harika."],
    join: "Bu ikisi birbirine uyuyor!",
    frame: "Çerçeve bitti! Şimdi ortayı doldur.",
    half: "Yarısı bitti. Devam!",
    last: "Tek parça kaldı!",
  },
  teach: {
    corner:
      "Bu bir köşe parçası: iki düz kenarı var, bu yüzden tahtanın bir köşesine gider. Başlamak için en kolay yer köşeler.",
    edge: (s) =>
      `Kenarlardan başla: düz kenarlı parçalar çerçeveye gider. Bunun düz kenarı ${sideTr[s]}, yani ${borderTr[s]} kenara gidiyor.`,
    sky: "Renklere bak: bu parçada gökyüzü var, o yüzden en üste gider.",
    colour: (c, w) =>
      `Renklere bak: bu parça çoğunlukla ${colourTr[c]}, tıpkı resmin ${whereTr[w]} gibi, o yüzden oraya gider.`,
    next: (c) =>
      `Bitirdiğin yerden devam et: bu ${colourTr[c]} parça tahtadaki parçaların hemen yanına gidiyor. Çıkıntılarının oturacağı boşluğu ara.`,
  },
};

const sideFr: Record<Side, string> = {
  top: "en haut",
  bottom: "en bas",
  left: "à gauche",
  right: "à droite",
};
const borderFr: Record<Side, string> = {
  top: "du haut",
  bottom: "du bas",
  left: "de gauche",
  right: "de droite",
};
const colourFr: Record<ColourName, string> = {
  blue: "bleue",
  teal: "turquoise",
  green: "verte",
  yellow: "jaune",
  orange: "orange",
  pink: "rose",
  purple: "violette",
  white: "blanche",
  dark: "sombre",
  brown: "marron",
};
const whereFr: Record<Where, string> = {
  top: "le haut",
  middle: "le centre",
  bottom: "le bas",
};
const fr: JigStrings = {
  pictureNames: {
    "foxes": "Renards au bord du lac",
    "balloons": "Montgolfières sur les collines",
    "reef": "Récif de corail",
    "puffins": "Macareux sur les falaises",
    "pandas": "Pandas dans les bambous",
    "garden": "Jardin fleuri",
    "village": "Village au bord du lac",
    "savanna": "Animaux de la savane",
    "cabin": "Cabane dans les bois",
    "owls": "Hiboux la nuit",
    "rainforest": "Forêt tropicale",
    "penguins": "Manchots sur la glace",
    "harbour": "Port et bateaux",
    "japanese-garden": "Jardin japonais",
    "farm": "Ferme",
    "meadow": "Prairie en fleurs",
  },
  help: "Faites glisser les pièces du plateau du bas vers le cadre. Une pièce se met en place toute seule quand elle est près de son emplacement. Les pièces qui vont ensemble s'assemblent.",
  pieces: "Pièces",
  moves: "Coups",
  ghost: "Modèle",
  edges: "Bords",
  picture: "Image",
  pickTitle: "Choisissez une image",
  pictureN: (n) => `Image ${n}`,
  close: "Fermer",
  solved: "Puzzle terminé !",
  solvedBody: "Toutes les pièces sont en place. Une autre image ?",
  race: {
    intro: "La même image pour vous deux. Le premier à finir le puzzle gagne !",
    help: "Vous avez tous les deux la même image, découpée pareil. Faites glisser les pièces sur le cadre ; le fantôme et les bords aident comme d'habitude. Le premier à poser toutes les pièces gagne.",
  },
  hop: {
    start: "Cherchez d'abord les pièces à bord droit et faites le cadre !",
    nice: ["Clic ! Parfait.", "C'est sa place !", "Et hop, emboîtée !"],
    join: "Ces deux-là vont ensemble !",
    frame: "Le cadre est fini ! Remplissez le milieu.",
    half: "À mi-chemin. Continuez !",
    last: "Plus qu'une pièce !",
  },
  teach: {
    corner:
      "C'est un coin : cette pièce a deux bords droits, elle va donc dans un coin du puzzle. Les coins sont le meilleur point de départ.",
    edge: (s) =>
      `Commencez par les bords : les pièces avec un côté droit forment le cadre. Le côté droit de celle-ci est ${sideFr[s]}, elle va donc sur le bord ${borderFr[s]}.`,
    sky: "Regardez les couleurs : cette pièce montre le ciel, elle va donc en haut.",
    colour: (c, w) =>
      `Regardez les couleurs : cette pièce est surtout ${colourFr[c]}, comme ${whereFr[w]} de l'image, elle va donc par là.`,
    next: (c) =>
      `Partez de ce qui est fait : cette pièce ${colourFr[c]} se place juste à côté de pièces déjà posées. Cherchez le creux où ses tenons s'emboîtent.`,
  },
};

const sideDe: Record<Side, string> = {
  top: "oben",
  bottom: "unten",
  left: "links",
  right: "rechts",
};
const borderDe: Record<Side, string> = {
  top: "oberen",
  bottom: "unteren",
  left: "linken",
  right: "rechten",
};
const colourDe: Record<ColourName, string> = {
  blue: "blau",
  teal: "türkis",
  green: "grün",
  yellow: "gelb",
  orange: "orange",
  pink: "rosa",
  purple: "lila",
  white: "weiß",
  dark: "dunkel",
  brown: "braun",
};
const whereDe: Record<Where, string> = {
  top: "der obere Teil",
  middle: "die Mitte",
  bottom: "der untere Teil",
};
const de: JigStrings = {
  pictureNames: {
    "foxes": "Füchse am See",
    "balloons": "Heißluftballons über den Hügeln",
    "reef": "Korallenriff",
    "puffins": "Papageitaucher an den Klippen",
    "pandas": "Pandas im Bambus",
    "garden": "Blumengarten",
    "village": "Dorf am See",
    "savanna": "Tiere in der Savanne",
    "cabin": "Hütte im Wald",
    "owls": "Eulen bei Nacht",
    "rainforest": "Regenwald",
    "penguins": "Pinguine auf dem Eis",
    "harbour": "Hafen mit Booten",
    "japanese-garden": "Japanischer Garten",
    "farm": "Bauernhof",
    "meadow": "Blühende Wiese",
  },
  help: "Zieh die Teile aus der Ablage aufs Brett. Ein Teil rastet ein, sobald es nah an seinem Platz ist. Teile, die zusammenpassen, verbinden sich.",
  pieces: "Teile",
  moves: "Züge",
  ghost: "Vorlage",
  edges: "Ränder",
  picture: "Bild",
  pickTitle: "Bild auswählen",
  pictureN: (n) => `Bild ${n}`,
  close: "Schließen",
  solved: "Puzzle fertig!",
  solvedBody: "Alle Teile sind an ihrem Platz. Noch ein Bild?",
  race: {
    intro: "Dasselbe Bild für euch beide. Wer zuerst fertig puzzelt, gewinnt!",
    help: "Ihr bekommt beide dasselbe Bild, gleich zerschnitten. Zieh die Teile aus der Ablage aufs Brett; Geist und Ränder helfen wie immer. Wer zuerst alle Teile gelegt hat, gewinnt.",
  },
  hop: {
    start: "Such zuerst die Teile mit geradem Rand und bau den Rahmen!",
    nice: ["Klick! Passt genau.", "Genau da gehört es hin!", "Schnapp! Super."],
    join: "Die zwei passen zusammen!",
    frame: "Der Rahmen steht! Jetzt füll die Mitte.",
    half: "Halb geschafft. Weiter so!",
    last: "Nur noch ein Teil!",
  },
  teach: {
    corner:
      "Das ist ein Eckteil: Es hat zwei gerade Seiten und gehört deshalb in eine Ecke. Mit den Ecken fängt man am leichtesten an.",
    edge: (s) =>
      `Fang mit dem Rand an: Teile mit einer geraden Seite gehören an den Rahmen. Bei diesem Teil ist die gerade Seite ${sideDe[s]}, also kommt es an den ${borderDe[s]} Rand.`,
    sky: "Achte auf die Farben: In diesem Teil ist Himmel, also gehört es nach oben.",
    colour: (c, w) =>
      `Achte auf die Farben: Dieses Teil ist fast ganz ${colourDe[c]}, genau wie ${whereDe[w]} des Bildes, also gehört es dorthin.`,
    next: (c) =>
      `Bau an dem weiter, was schon liegt: Dieses Teil ist ${colourDe[c]} und passt direkt neben Teile, die schon auf dem Brett liegen. Such die Lücke, in die seine Nasen passen.`,
  },
};

const pl: JigStrings = {
  pictureNames: {
    "foxes": "Lisy nad jeziorem",
    "balloons": "Balony na ogrzane powietrze nad wzgórzami",
    "reef": "Rafa koralowa",
    "puffins": "Maskonury na klifach",
    "pandas": "Pandy w bambusach",
    "garden": "Ogród kwiatowy",
    "village": "Wioska nad jeziorem",
    "savanna": "Zwierzęta na sawannie",
    "cabin": "Chatka w lesie",
    "owls": "Sowy nocą",
    "rainforest": "Las deszczowy",
    "penguins": "Pingwiny na lodzie",
    "harbour": "Port z łódkami",
    "japanese-garden": "Ogród japoński",
    "farm": "Farma",
    "meadow": "Kwitnąca łąka",
  },
  help: "Przeciągaj elementy z tacki na planszę. Element zaskakuje na miejsce, gdy jest blisko swojego pola. Pasujące do siebie elementy łączą się ze sobą.",
  pieces: "Elementy",
  moves: "Ruchy",
  ghost: "Podgląd",
  edges: "Brzegi",
  picture: "Obraz",
  pickTitle: "Wybierz obraz",
  pictureN: (n) => `Obraz ${n}`,
  close: "Zamknij",
  solved: "Puzzle gotowe!",
  solvedBody: "Każdy element jest na swoim miejscu. Może kolejny obraz?",
  race: {
    intro: "Ten sam obraz dla was obojga. Kto pierwszy ułoży puzzle, wygrywa!",
    help: "Oboje dostajecie ten sam obraz, pocięty tak samo. Przeciągajcie elementy z tacki na planszę; Podgląd i Brzegi działają jak zawsze. Wygrywa ten, kto pierwszy ułoży wszystko.",
  },
  hop: {
    start: "Zacznij od elementów z prostym brzegiem i zbuduj ramkę!",
    nice: ["Klik! Idealnie pasuje.", "To właśnie to miejsce!", "Kliknęło! Świetnie."],
    join: "Te dwa do siebie pasują!",
    frame: "Ramka gotowa! Teraz uzupełnij środek.",
    half: "Połowa za tobą. Tak trzymaj!",
    last: "Został już tylko jeden element!",
  },
  teach: {
    corner:
      "To element narożny: ma dwa proste boki, więc trafia w róg planszy. Od rogów najłatwiej zacząć.",
    edge: (s) =>
      `Zacznij od brzegów: elementy z prostym bokiem idą na obramowanie. Ten ma prosty bok po stronie: ${s}, więc pasuje na ten brzeg.`,
    sky: "Dopasuj kolory: na tym elemencie jest niebo, więc idzie na samą górę.",
    colour: (c, w) =>
      `Dopasuj kolory: ten element ma głównie kolor: ${colourEn[c]}, tak jak obraz w tym miejscu (${w === "middle" ? "środek" : w}), więc pasuje właśnie tam.`,
    next: (c) =>
      `Buduj na tym, co już leży: ten element (kolor: ${colourEn[c]}) pasuje tuż obok elementów na planszy. Poszukaj luki, w którą wejdą jego wypustki.`,
  },
};

const it: JigStrings = {
  pictureNames: {
    "foxes": "Volpi vicino al lago",
    "balloons": "Mongolfiere sulle colline",
    "reef": "Barriera corallina",
    "puffins": "Pulcinelle di mare sulle scogliere",
    "pandas": "Panda nel bambù",
    "garden": "Giardino fiorito",
    "village": "Villaggio sul lago",
    "savanna": "Animali nella savana",
    "cabin": "Baita nel bosco",
    "owls": "Gufi di notte",
    "rainforest": "Foresta pluviale",
    "penguins": "Pinguini sul ghiaccio",
    "harbour": "Porto con barche",
    "japanese-garden": "Giardino giapponese",
    "farm": "Fattoria",
    "meadow": "Prato in fiore",
  },
  help: "Trascina i pezzi dal vassoio sulla tavola. Un pezzo scatta al suo posto quando è vicino alla posizione giusta. I pezzi che combaciano si uniscono.",
  pieces: "Pezzi",
  moves: "Mosse",
  ghost: "Fantasma",
  edges: "Bordi",
  picture: "Immagine",
  pickTitle: "Scegli un’immagine",
  pictureN: (n) => `Immagine ${n}`,
  close: "Chiudi",
  solved: "Puzzle completato!",
  solvedBody: "Tutti i pezzi sono al loro posto. Un’altra immagine?",
  race: {
    intro: "Stessa immagine per tutti e due. Vince chi finisce per primo il puzzle!",
    help: "Avete la stessa immagine, tagliata allo stesso modo. Trascina i pezzi dal vassoio sulla tavola; Fantasma e Bordi aiutano come al solito. Vince chi mette per primo tutti i pezzi al loro posto.",
  },
  hop: {
    start: "Cerca prima i pezzi con il lato dritto e costruisci la cornice!",
    nice: ["Clic! Incastro perfetto.", "Ecco il posto giusto!", "Snap! Bel colpo."],
    join: "Quei due combaciano!",
    frame: "La cornice è pronta! Ora riempi il centro.",
    half: "Siamo a metà strada. Continua così!",
    last: "Manca solo un pezzo!",
  },
  teach: {
    corner:
      "Questo è un pezzo d’angolo: ha due lati dritti, quindi va in un angolo della tavola. Gli angoli sono il punto più facile da cui partire.",
    edge: (s) =>
      `Parti dai bordi: i pezzi con un lato dritto vanno sul perimetro. Il lato dritto di questo è ${s}, quindi va lungo il bordo ${s}.`,
    sky: "Abbina i colori: questo pezzo ha dentro il cielo, quindi va lungo la parte alta.",
    colour: (c, w) =>
      `Abbina i colori: questo pezzo è quasi tutto ${colourEn[c]}, proprio come ${w === "middle" ? "il centro" : w} dell’immagine, quindi va lì.`,
    next: (c) =>
      `Costruisci a partire da quello che hai già messo: questo pezzo ${colourEn[c]} combacia proprio accanto ai pezzi già sulla tavola. Cerca lo spazio in cui entrano le sue sporgenze.`,
  },
};

const ko: JigStrings = {
  pictureNames: {
    "foxes": "호숫가의 여우들",
    "balloons": "언덕 위의 열기구",
    "reef": "산호초",
    "puffins": "절벽 위의 퍼핀",
    "pandas": "대나무 숲의 판다",
    "garden": "꽃 정원",
    "village": "호숫가 마을",
    "savanna": "사바나의 동물들",
    "cabin": "숲속의 오두막",
    "owls": "밤의 부엉이",
    "rainforest": "열대우림",
    "penguins": "얼음 위의 펭귄",
    "harbour": "배가 있는 항구",
    "japanese-garden": "일본 정원",
    "farm": "농장",
    "meadow": "꽃이 핀 초원",
  },
  help: "트레이의 조각을 판 위로 끌어 놓으세요. 제자리에 가까워지면 딸깍 맞춰져요. 서로 맞는 조각은 하나로 붙어요.",
  pieces: "조각",
  moves: "이동",
  ghost: "밑그림",
  edges: "테두리",
  picture: "그림",
  pickTitle: "그림을 고르세요",
  pictureN: (n) => `그림 ${n}`,
  close: "닫기",
  solved: "퍼즐 완성!",
  solvedBody: "모든 조각을 맞췄어요. 다른 그림도 해 볼까요?",
  race: {
    intro: "둘 다 같은 그림이에요. 퍼즐을 먼저 완성하는 사람이 이겨요!",
    help: "둘 다 같은 그림을 같은 모양으로 자른 조각을 받아요. 트레이의 조각을 판 위로 끌어 놓으세요. 밑그림과 테두리도 평소처럼 쓸 수 있어요. 모든 조각을 먼저 맞춘 사람이 이겨요.",
  },
  hop: {
    start: "곧은 테두리가 있는 조각부터 찾아서 틀을 만들어 봐!",
    nice: ["딸깍! 딱 맞아.", "바로 거기야!", "착! 잘했어."],
    join: "그 두 개가 서로 맞아!",
    frame: "테두리 완성! 이제 가운데를 채워 봐.",
    half: "절반 왔어. 계속 가자!",
    last: "딱 한 조각 남았어!",
  },
  teach: {
    corner:
      "이건 모서리 조각이에요. 곧은 면이 두 개라서 판의 모서리에 들어가요. 모서리는 시작하기 가장 쉬운 곳이에요.",
    edge: (s) =>
      `테두리부터 시작하세요. 곧은 면이 있는 조각은 가장자리에 들어가요. 이 조각은 곧은 면이 ${({ top: "위", bottom: "아래", left: "왼쪽", right: "오른쪽" } as Record<string, string>)[s]}에 있으니 ${({ top: "위", bottom: "아래", left: "왼쪽", right: "오른쪽" } as Record<string, string>)[s]} 가장자리를 따라 놓으세요.`,
    sky: "색을 맞춰 보세요. 이 조각에는 하늘이 있으니 위쪽을 따라 들어가요.",
    colour: (c, w) =>
      `색을 맞춰 보세요. 이 조각은 대부분 ${({ blue: "파란색", teal: "청록색", green: "초록색", yellow: "노란색", orange: "주황색", pink: "분홍색", purple: "보라색", white: "흰색", dark: "어두운색", brown: "갈색" } as Record<string, string>)[c]}이라서 그림의 ${({ top: "위쪽", middle: "가운데", bottom: "아래쪽" } as Record<string, string>)[w]}과 같으니 그쪽에 들어가요.`,
    next: (c) =>
      `맞춘 곳에서부터 넓혀 가세요. 이 ${({ blue: "파란색", teal: "청록색", green: "초록색", yellow: "노란색", orange: "주황색", pink: "분홍색", purple: "보라색", white: "흰색", dark: "어두운색", brown: "갈색" } as Record<string, string>)[c]} 조각은 판에 이미 있는 조각 바로 옆에 들어가요. 튀어나온 부분이 들어갈 빈틈을 찾아보세요.`,
  },
};

const ja: JigStrings = {
  pictureNames: {
    "foxes": "湖のほとりのキツネ",
    "balloons": "丘の上の熱気球",
    "reef": "サンゴ礁",
    "puffins": "断崖のパフィン",
    "pandas": "竹林のパンダ",
    "garden": "花の庭",
    "village": "湖畔の村",
    "savanna": "サバンナの動物たち",
    "cabin": "森のログハウス",
    "owls": "夜のフクロウ",
    "rainforest": "熱帯雨林",
    "penguins": "氷の上のペンギン",
    "harbour": "船のいる港",
    "japanese-garden": "日本庭園",
    "farm": "農場",
    "meadow": "花咲く野原",
  },
  help: "トレイからボードにピースをドラッグしましょう。正しい場所の近くに置くとカチッとはまります。合うピース同士はつながります。",
  pieces: "ピース数",
  moves: "手数",
  ghost: "お手本",
  edges: "端のみ",
  picture: "絵柄",
  pickTitle: "絵柄を選ぼう",
  pictureN: (n) => `絵柄${n}`,
  close: "閉じる",
  solved: "パズル完成！",
  solvedBody: "すべてのピースがそろいました。ほかの絵柄にも挑戦しますか？",
  race: {
    intro: "2人とも同じ絵柄です。先に完成させたほうの勝ち！",
    help: "2人とも同じ絵柄を、同じ形にカットして遊びます。トレイからボードにピースをドラッグしましょう。「お手本」と「端のみ」もいつも通り使えます。先にすべてのピースをはめた人の勝ちです。",
  },
  hop: {
    start: "まずはまっすぐな辺のあるピースを探して、枠を作ろう！",
    nice: ["カチッ！ぴったりだね。", "そこで正解！", "はまった！いいね。"],
    join: "その2つ、くっつくよ！",
    frame: "枠ができたよ！次は真ん中を埋めよう。",
    half: "半分まできたよ。この調子！",
    last: "あと1ピースだけ！",
  },
  teach: {
    corner:
      "これは角のピースです。まっすぐな辺が2つあるので、ボードの角に入ります。角は、いちばん始めやすい場所です。",
    edge: (s) =>
      `まずは端から。まっすぐな辺のあるピースは外枠に入ります。このピースのまっすぐな辺は${s}側なので、${s}の端に置きましょう。`,
    sky: "色を合わせてみましょう。このピースには空が写っているので、上のほうに入ります。",
    colour: (c, w) =>
      `色を合わせてみましょう。このピースは${colourEn[c]}っぽい色で、絵の${w === "middle" ? "中央" : w}と同じなので、そこに入ります。`,
    next: (c) =>
      `できたところから広げていきましょう。この${colourEn[c]}のピースは、すでにボードにあるピースのすぐ隣に入ります。出っぱりがはまるすき間を探してみてください。`,
  },
};

const nl: JigStrings = {
  pictureNames: {
    "foxes": "Vossen bij het meer",
    "balloons": "Luchtballonnen boven de heuvels",
    "reef": "Koraalrif",
    "puffins": "Papegaaiduikers op de kliffen",
    "pandas": "Panda's in het bamboe",
    "garden": "Bloementuin",
    "village": "Dorpje aan het meer",
    "savanna": "Dieren in de savanne",
    "cabin": "Hut in het bos",
    "owls": "Uilen in de nacht",
    "rainforest": "Regenwoud",
    "penguins": "Pinguïns op het ijs",
    "harbour": "Haven met boten",
    "japanese-garden": "Japanse tuin",
    "farm": "Boerderij",
    "meadow": "Bloeiende weide",
  },
  help: "Sleep stukjes van de bak naar het bord. Een stukje klikt vast als het dicht bij zijn plek is. Stukjes die bij elkaar passen, sluiten op elkaar aan.",
  pieces: "Stukjes",
  moves: "Zetten",
  ghost: "Spookbeeld",
  edges: "Randen",
  picture: "Afbeelding",
  pickTitle: "Kies een afbeelding",
  pictureN: (n) => `Afbeelding ${n}`,
  close: "Sluiten",
  solved: "Puzzel af!",
  solvedBody: "Elk stukje ligt op zijn plek. Nog een afbeelding?",
  race: {
    intro: "Dezelfde afbeelding voor jullie allebei. Wie de puzzel als eerste afheeft, wint!",
    help: "Jullie krijgen allebei dezelfde afbeelding, op dezelfde manier gesneden. Sleep stukjes van de bak naar het bord; Spookbeeld en Randen helpen zoals altijd. Wie als eerste alle stukjes op hun plek heeft, wint.",
  },
  hop: {
    start: "Zoek eerst de stukjes met een rechte rand en bouw het kader!",
    nice: ["Klik! Perfecte pasvorm.", "Dat is de plek!", "Klik! Goed gedaan."],
    join: "Die twee passen bij elkaar!",
    frame: "Het kader is klaar! Nu het midden nog.",
    half: "Halverwege. Ga zo door!",
    last: "Nog maar één stukje!",
  },
  teach: {
    corner:
      "Dit is een hoekstukje: het heeft twee rechte kanten, dus het hoort in een hoek van het bord. Hoeken zijn de makkelijkste plek om mee te beginnen.",
    edge: (s) =>
      `Begin met de randen: stukjes met een rechte kant horen op de rand. Dit stukje heeft de rechte kant aan de ${s}, dus het hoort langs die rand.`,
    sky: "Let op de kleuren: in dit stukje zit lucht, dus het hoort bovenaan.",
    colour: (c, w) =>
      `Let op de kleuren: dit stukje is vooral ${colourEn[c]}, net als het ${w === "middle" ? "middle" : w} van de afbeelding, dus het hoort daar.`,
    next: (c) =>
      `Bouw verder op wat je al hebt: dit ${colourEn[c]} stukje past precies naast stukjes die al op het bord liggen. Zoek de opening waar de uitsteeksels in passen.`,
  },
};

const sv: JigStrings = {
  pictureNames: {
    "foxes": "Rävar vid sjön",
    "balloons": "Luftballonger över kullarna",
    "reef": "Korallrev",
    "puffins": "Lunnefåglar på klipporna",
    "pandas": "Pandor i bambun",
    "garden": "Blomsterträdgård",
    "village": "By vid sjön",
    "savanna": "Djur på savannen",
    "cabin": "Stuga i skogen",
    "owls": "Ugglor om natten",
    "rainforest": "Regnskog",
    "penguins": "Pingviner på isen",
    "harbour": "Hamn med båtar",
    "japanese-garden": "Japansk trädgård",
    "farm": "Bondgård",
    "meadow": "Blommande äng",
  },
  help: "Dra bitar från brickan till brädet. En bit klickar på plats när den är nära sin plats. Bitar som passar ihop fogas samman.",
  pieces: "Bitar",
  moves: "Drag",
  ghost: "Spökbild",
  edges: "Kanter",
  picture: "Bild",
  pickTitle: "Välj en bild",
  pictureN: (n) => `Bild ${n}`,
  close: "Stäng",
  solved: "Pusslet är klart!",
  solvedBody: "Varenda bit sitter på plats. Vill du ha en bild till?",
  race: {
    intro: "Samma bild till er båda. Den som blir klar först vinner!",
    help: "Ni får samma bild, skuren på samma sätt. Dra bitar från brickan till brädet; Spökbild och Kanter hjälper som vanligt. Den som först får alla bitar på plats vinner.",
  },
  hop: {
    start: "Hitta bitarna med rak kant först och bygg ramen!",
    nice: ["Klick! Perfekt passform.", "Där satt den!", "Klick! Bra jobbat."],
    join: "De två passar ihop!",
    frame: "Ramen är klar! Fyll nu i mitten.",
    half: "Halvvägs. Fortsätt!",
    last: "Bara en bit kvar!",
  },
  teach: {
    corner:
      "Det här är en hörnbit: den har två raka sidor, så den hör hemma i ett hörn på brädet. Hörnen är det lättaste stället att börja på.",
    edge: (s) =>
      `Börja med kanterna: bitar med en rak sida hör hemma i ramen. Den här har sin raka sida mot ${s}, så den ska längs den kanten.`,
    sky: "Matcha färger: den här biten innehåller himmel, så den hör hemma högst upp.",
    colour: (c, w) =>
      `Matcha färger: den här biten är mest ${colourEn[c]}, precis som ${w === "middle" ? "mitten" : w} av bilden, så den hör hemma där.`,
    next: (c) =>
      `Bygg vidare på det du redan gjort: den här biten (${colourEn[c]}) passar precis intill bitar som redan ligger på brädet. Leta efter luckan där dess flikar får plats.`,
  },
};

export const jigStrings: Record<Locale, JigStrings> = {
  en,
  es,
  pt,
  tr,
  fr,
  de,
  pl,
  it, nl, sv, ja, ko,
};
