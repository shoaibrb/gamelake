import type { Locale } from "@/lib/i18n";
import type { LineRef } from "./engine";

/** Picture names shown when a puzzle is solved ("A frog!"), keyed by the id without its level prefix. */
type Names = Record<string, string>;

export type NgStrings = {
  help: string;
  helpHard: string;
  fill: string;
  cross: string;
  tapMode: string;
  autoX: string;
  autoXHint: string;
  mistakes: string;
  lives: string;
  pictures: string;
  board: string;
  line: (l: LineRef) => string;
  cell: (r: number, c: number) => string;
  filled: string;
  crossed: string;
  rowClue: (r: number, clue: string) => string;
  colClue: (c: number, clue: string) => string;
  solvedBody: string;
  lostTitle: string;
  lostBody: string;
  retry: string;
  next: string;
  names: Names;
  teach: {
    wrong: (line: string) => string;
    zero: (line: string) => string;
    done: (line: string, clue: string) => string;
    full: (line: string, clue: string, n: number) => string;
    fullOne: (line: string, n: number) => string;
    overlapOne: (line: string, len: number, n: number, k: number) => string;
    overlapMany: (line: string, clue: string) => string;
    cap: (line: string, len: number) => string;
    fixed: (line: string, len: number) => string;
    overlap: (line: string, len: number) => string;
    reach: (line: string, clue: string) => string;
    allFill: (line: string, clue: string) => string;
    allEmpty: (line: string, clue: string) => string;
  };
  /** Race mode (online): both players get the same clues. */
  race: {
    intro: string;
    help: string;
    /** The filled squares don't match the clues yet. */
    notYet: string;
  };
  hop: {
    start: string[];
    hard: string;
    daily: string;
    lineDone: string[];
    mistake: string[];
    lastLife: string;
    lost: string;
  };
};

export const ngStrings: Record<Locale, NgStrings> = {
  en: {
    help: "Numbers show the blocks of filled squares in each line, in order. Fill them in to reveal the picture.",
    helpHard:
      "Hard: nothing is checked until the picture is right. Use ✕ to keep track of empty squares.",
    fill: "Fill",
    cross: "Cross",
    tapMode: "What a tap does",
    autoX: "Auto ✕",
    autoXHint: "Cross out the rest of a line when its blocks are done",
    mistakes: "Mistakes",
    lives: "Lives",
    pictures: "Pictures solved",
    board: "Nonogram grid",
    line: (l) => (l.kind === "row" ? `row ${l.i + 1}` : `column ${l.i + 1}`),
    cell: (r, c) => `Row ${r}, column ${c}`,
    filled: "filled",
    crossed: "crossed out",
    rowClue: (r, clue) => `Row ${r}: ${clue}`,
    colClue: (c, clue) => `Column ${c}: ${clue}`,
    solvedBody: "Picture solved!",
    lostTitle: "Out of lives",
    lostBody:
      "Three wrong squares this time. The picture is still waiting for you!",
    retry: "Try again",
    next: "Next picture",
    names: {
      heart: "A heart!",
      house: "A little house!",
      star: "A star!",
      fish: "A fish!",
      leaf: "A leaf!",
      moon: "The moon!",
      mushroom: "A mushroom!",
      sun: "The sun!",
      tree: "A tree!",
      flower: "A flower!",
      cherries: "Cherries!",
      butterfly: "A butterfly!",
      boat: "A sailboat!",
      duck: "A duck!",
      snail: "A snail!",
      frog: "A frog!",
      lotus: "A lily pad!",
      turtle: "A turtle!",
      sailboat: "A sailboat!",
      bee: "A bee!",
      apple: "An apple!",
      owl: "An owl!",
      crab: "A crab!",
      whale: "A whale!",
      cat: "A cat!",
      bird: "A bluebird!",
      dragonfly: "A dragonfly!",
      mushroomhouse: "A mushroom house!",
      lighthouse: "A lighthouse!",
      rocket: "A rocket!",
      umbrella: "An umbrella!",
      key: "A key!",
      cup: "A cup of tea!",
      bell: "A bell!",
      cactus: "A cactus!",
      icecream: "An ice cream!",
      crown: "A crown!",
      anchor: "An anchor!",
      car: "A car!",
      pine: "A pine tree!",
      kite: "A kite!",
      penguin: "A penguin!",
      rabbit: "A rabbit!",
      balloon: "A balloon!",
      strawberry: "A strawberry!",
    },
    teach: {
      wrong: (l) =>
        `This square isn't part of the picture. Clear it, then look at ${l} again.`,
      zero: (l) =>
        `${cap(l)} has a 0, so none of its squares are filled. Cross them all out.`,
      done: (l, c) =>
        `${cap(l)} is finished: its ${c} is all drawn. Cross out the squares that are left.`,
      full: (l, c, n) =>
        `${cap(l)} needs ${c}. With one gap between the blocks that adds up to exactly ${n} squares, so the whole line is known.`,
      fullOne: (l, n) =>
        `${cap(l)} needs all ${n} squares filled. Fill the whole line.`,
      overlapOne: (l, len, n, k) =>
        `${cap(l)} needs ${len} filled in a row of ${n}: wherever it starts, the middle ${k} must be filled.`,
      overlapMany: (l, c) =>
        `${cap(l)} needs ${c}. Push every block as far as it goes to one end, then to the other: squares covered both times must be filled.`,
      cap: (l, len) =>
        `The ${len} in ${l} is already complete, so the square next to it must be empty.`,
      fixed: (l, len) =>
        `The ${len} in ${l} can only go here: there's no other space it fits.`,
      overlap: (l, len) =>
        `Wherever the ${len} in ${l} can still go, it always covers these squares.`,
      reach: (l, c) =>
        `None of the blocks in ${l} (${c}) can reach these squares, so cross them out.`,
      allFill: (l, c) =>
        `Try every way ${c} can fit in ${l}: these squares are filled in all of them.`,
      allEmpty: (l, c) =>
        `Try every way ${c} can fit in ${l}: these squares are empty in all of them.`,
    },
    race: {
      intro: "Same clues for both of you. First to draw the picture wins!",
      help: "Same clues, nothing is checked until the end. When every line matches its numbers, the table checks your picture.",
      notYet: "Almost! Some lines don't match their numbers yet.",
    },
    hop: {
      start: [
        "Read the numbers, find the picture!",
        "Start with the biggest numbers.",
        "What's hiding in the pond today?",
      ],
      hard: "Hard mode: I won't check your squares. Trust the numbers!",
      daily: "Same picture for everyone today. Can you find it?",
      lineDone: [
        "That line's done!",
        "Nice line!",
        "Another one finished!",
        "Neat!",
      ],
      mistake: [
        "Oops, not that one!",
        "Splash! That square's empty.",
        "Hmm, check the numbers again.",
      ],
      lastLife: "Careful, one life left!",
      lost: "Aww, so close! Try again?",
    },
  },
  es: {
    help: "Los números indican los bloques de casillas pintadas de cada línea, en orden. Píntalas para descubrir el dibujo.",
    helpHard:
      "Difícil: no se comprueba nada hasta que el dibujo esté bien. Usa ✕ para marcar casillas vacías.",
    fill: "Pintar",
    cross: "Tachar",
    tapMode: "Qué hace un toque",
    autoX: "✕ auto",
    autoXHint: "Tacha el resto de una línea cuando sus bloques están completos",
    mistakes: "Errores",
    lives: "Vidas",
    pictures: "Dibujos resueltos",
    board: "Cuadrícula del nonograma",
    line: (l) =>
      l.kind === "row" ? `la fila ${l.i + 1}` : `la columna ${l.i + 1}`,
    cell: (r, c) => `Fila ${r}, columna ${c}`,
    filled: "pintada",
    crossed: "tachada",
    rowClue: (r, clue) => `Fila ${r}: ${clue}`,
    colClue: (c, clue) => `Columna ${c}: ${clue}`,
    solvedBody: "¡Dibujo resuelto!",
    lostTitle: "Sin vidas",
    lostBody:
      "Tres casillas equivocadas esta vez. ¡El dibujo te sigue esperando!",
    retry: "Reintentar",
    next: "Siguiente dibujo",
    names: {
      heart: "¡Un corazón!",
      house: "¡Una casita!",
      star: "¡Una estrella!",
      fish: "¡Un pez!",
      leaf: "¡Una hoja!",
      moon: "¡La luna!",
      mushroom: "¡Una seta!",
      sun: "¡El sol!",
      tree: "¡Un árbol!",
      flower: "¡Una flor!",
      cherries: "¡Cerezas!",
      butterfly: "¡Una mariposa!",
      boat: "¡Un velero!",
      duck: "¡Un pato!",
      snail: "¡Un caracol!",
      frog: "¡Una rana!",
      lotus: "¡Un nenúfar!",
      turtle: "¡Una tortuga!",
      sailboat: "¡Un velero!",
      bee: "¡Una abeja!",
      apple: "¡Una manzana!",
      owl: "¡Un búho!",
      crab: "¡Un cangrejo!",
      whale: "¡Una ballena!",
      cat: "¡Un gato!",
      bird: "¡Un pájaro azul!",
      dragonfly: "¡Una libélula!",
      mushroomhouse: "¡Una casa seta!",
      lighthouse: "¡Un faro!",
      rocket: "¡Un cohete!",
      umbrella: "¡Un paraguas!",
      key: "¡Una llave!",
      cup: "¡Una taza de té!",
      bell: "¡Una campana!",
      cactus: "¡Un cactus!",
      icecream: "¡Un helado!",
      crown: "¡Una corona!",
      anchor: "¡Un ancla!",
      car: "¡Un coche!",
      pine: "¡Un pino!",
      kite: "¡Una cometa!",
      penguin: "¡Un pingüino!",
      rabbit: "¡Un conejo!",
      balloon: "¡Un globo!",
      strawberry: "¡Una fresa!",
    },
    teach: {
      wrong: (l) =>
        `Esta casilla no es parte del dibujo. Bórrala y vuelve a mirar ${l}.`,
      zero: (l) =>
        `${cap(l)} tiene un 0: ninguna casilla va pintada. Táchalas todas.`,
      done: (l, c) =>
        `${cap(l)} ya está: su ${c} está completo. Tacha las casillas que quedan.`,
      full: (l, c, n) =>
        `${cap(l)} necesita ${c}. Con un hueco entre bloques suma justo ${n} casillas, así que conoces toda la línea.`,
      fullOne: (l, n) =>
        `${cap(l)} necesita sus ${n} casillas pintadas. Píntala entera.`,
      overlapOne: (l, len, n, k) =>
        `${cap(l)} necesita ${len} seguidas en ${n} casillas: empiece donde empiece, las ${k} del medio van pintadas.`,
      overlapMany: (l, c) =>
        `${cap(l)} necesita ${c}. Empuja los bloques hasta un extremo y luego hasta el otro: lo que queda cubierto las dos veces va pintado.`,
      cap: (l, len) =>
        `El ${len} de ${l} ya está completo, así que la casilla de al lado va vacía.`,
      fixed: (l, len) =>
        `El ${len} de ${l} solo puede ir aquí: no cabe en ningún otro sitio.`,
      overlap: (l, len) =>
        `Vaya donde vaya el ${len} de ${l}, siempre cubre estas casillas.`,
      reach: (l, c) =>
        `Ningún bloque de ${l} (${c}) llega a estas casillas, así que táchalas.`,
      allFill: (l, c) =>
        `Prueba todas las formas de colocar ${c} en ${l}: estas casillas van pintadas en todas.`,
      allEmpty: (l, c) =>
        `Prueba todas las formas de colocar ${c} en ${l}: estas casillas quedan vacías en todas.`,
    },
    race: {
      intro: "Las mismas pistas para los dos. ¡Gana quien dibuje primero la imagen!",
      help: "Mismas pistas y nada se comprueba hasta el final. Cuando cada línea encaje con sus números, la mesa revisa tu dibujo.",
      notYet: "¡Casi! Algunas líneas aún no encajan con sus números.",
    },
    hop: {
      start: [
        "¡Lee los números y encuentra el dibujo!",
        "Empieza por los números más grandes.",
        "¿Qué se esconde hoy en el estanque?",
      ],
      hard: "Modo difícil: no compruebo tus casillas. ¡Confía en los números!",
      daily: "Hoy todos tienen el mismo dibujo. ¿Lo encuentras?",
      lineDone: [
        "¡Línea lista!",
        "¡Buena línea!",
        "¡Otra terminada!",
        "¡Genial!",
      ],
      mistake: [
        "¡Uy, esa no!",
        "¡Splash! Esa casilla va vacía.",
        "Mmm, revisa los números.",
      ],
      lastLife: "¡Cuidado, te queda una vida!",
      lost: "¡Ay, casi! ¿Otra vez?",
    },
  },
  pt: {
    help: "Os números mostram os blocos de quadrados pintados em cada linha, em ordem. Pinte-os para revelar o desenho.",
    helpHard:
      "Difícil: nada é verificado até o desenho estar certo. Use ✕ para marcar quadrados vazios.",
    fill: "Pintar",
    cross: "Marcar ✕",
    tapMode: "O que um toque faz",
    autoX: "✕ auto",
    autoXHint:
      "Marca o resto de uma linha quando os blocos dela estão completos",
    mistakes: "Erros",
    lives: "Vidas",
    pictures: "Desenhos resolvidos",
    board: "Grade do nonograma",
    line: (l) =>
      l.kind === "row" ? `a linha ${l.i + 1}` : `a coluna ${l.i + 1}`,
    cell: (r, c) => `Linha ${r}, coluna ${c}`,
    filled: "pintado",
    crossed: "marcado com ✕",
    rowClue: (r, clue) => `Linha ${r}: ${clue}`,
    colClue: (c, clue) => `Coluna ${c}: ${clue}`,
    solvedBody: "Desenho resolvido!",
    lostTitle: "Sem vidas",
    lostBody:
      "Três quadrados errados desta vez. O desenho continua esperando por você!",
    retry: "Tentar de novo",
    next: "Próximo desenho",
    names: {
      heart: "Um coração!",
      house: "Uma casinha!",
      star: "Uma estrela!",
      fish: "Um peixe!",
      leaf: "Uma folha!",
      moon: "A lua!",
      mushroom: "Um cogumelo!",
      sun: "O sol!",
      tree: "Uma árvore!",
      flower: "Uma flor!",
      cherries: "Cerejas!",
      butterfly: "Uma borboleta!",
      boat: "Um veleiro!",
      duck: "Um pato!",
      snail: "Um caracol!",
      frog: "Um sapo!",
      lotus: "Uma vitória-régia!",
      turtle: "Uma tartaruga!",
      sailboat: "Um veleiro!",
      bee: "Uma abelha!",
      apple: "Uma maçã!",
      owl: "Uma coruja!",
      crab: "Um caranguejo!",
      whale: "Uma baleia!",
      cat: "Um gato!",
      bird: "Um passarinho azul!",
      dragonfly: "Uma libélula!",
      mushroomhouse: "Uma casa de cogumelo!",
      lighthouse: "Um farol!",
      rocket: "Um foguete!",
      umbrella: "Um guarda-chuva!",
      key: "Uma chave!",
      cup: "Uma xícara de chá!",
      bell: "Um sino!",
      cactus: "Um cacto!",
      icecream: "Um sorvete!",
      crown: "Uma coroa!",
      anchor: "Uma âncora!",
      car: "Um carro!",
      pine: "Um pinheiro!",
      kite: "Uma pipa!",
      penguin: "Um pinguim!",
      rabbit: "Um coelho!",
      balloon: "Um balão!",
      strawberry: "Um morango!",
    },
    teach: {
      wrong: (l) =>
        `Este quadrado não faz parte do desenho. Apague e olhe ${l} de novo.`,
      zero: (l) =>
        `${cap(l)} tem um 0: nenhum quadrado é pintado. Marque todos com ✕.`,
      done: (l, c) =>
        `${cap(l)} está pronta: o ${c} já está completo. Marque com ✕ o que sobrou.`,
      full: (l, c, n) =>
        `${cap(l)} precisa de ${c}. Com um espaço entre os blocos isso dá exatamente ${n} quadrados, então você já sabe a linha toda.`,
      fullOne: (l, n) =>
        `${cap(l)} precisa dos ${n} quadrados pintados. Pinte a linha inteira.`,
      overlapOne: (l, len, n, k) =>
        `${cap(l)} precisa de ${len} seguidos em ${n} quadrados: comece onde começar, os ${k} do meio são pintados.`,
      overlapMany: (l, c) =>
        `${cap(l)} precisa de ${c}. Empurre os blocos até uma ponta e depois até a outra: o que fica coberto nas duas vezes é pintado.`,
      cap: (l, len) =>
        `O ${len} da ${l.replace(/^a /, "")} já está completo, então o quadrado ao lado fica vazio.`,
      fixed: (l, len) =>
        `O ${len} da ${l.replace(/^a /, "")} só cabe aqui: não há outro espaço para ele.`,
      overlap: (l, len) =>
        `Onde quer que o ${len} da ${l.replace(/^a /, "")} vá, ele sempre cobre estes quadrados.`,
      reach: (l, c) =>
        `Nenhum bloco d${l} (${c}) alcança estes quadrados, então marque-os com ✕.`,
      allFill: (l, c) =>
        `Teste todas as formas de encaixar ${c} n${l}: estes quadrados são pintados em todas.`,
      allEmpty: (l, c) =>
        `Teste todas as formas de encaixar ${c} n${l}: estes quadrados ficam vazios em todas.`,
    },
    race: {
      intro: "As mesmas dicas para os dois. Quem desenhar a imagem primeiro vence!",
      help: "Mesmas dicas, e nada é conferido até o fim. Quando cada linha bater com seus números, a mesa confere o seu desenho.",
      notYet: "Quase! Algumas linhas ainda não batem com os números.",
    },
    hop: {
      start: [
        "Leia os números e ache o desenho!",
        "Comece pelos números maiores.",
        "O que está escondido na lagoa hoje?",
      ],
      hard: "Modo difícil: não vou conferir seus quadrados. Confie nos números!",
      daily: "Todo mundo tem o mesmo desenho hoje. Consegue achar?",
      lineDone: [
        "Linha pronta!",
        "Boa linha!",
        "Mais uma completa!",
        "Mandou bem!",
      ],
      mistake: [
        "Opa, esse não!",
        "Splash! Esse quadrado é vazio.",
        "Hmm, confira os números.",
      ],
      lastLife: "Cuidado, só resta uma vida!",
      lost: "Ah, quase! De novo?",
    },
  },
  tr: {
    help: "Sayılar her satırdaki boyalı kare bloklarını sırasıyla gösterir. Onları boya, resmi ortaya çıkar.",
    helpHard:
      "Zor: resim doğru olana kadar hiçbir şey kontrol edilmez. Boş kareleri ✕ ile işaretle.",
    fill: "Boya",
    cross: "Çarpı",
    tapMode: "Dokununca ne olsun",
    autoX: "Oto ✕",
    autoXHint: "Blokları tamamlanan satırın kalanını çarpıyla işaretler",
    mistakes: "Hata",
    lives: "Can",
    pictures: "Çözülen resimler",
    board: "Nonogram ızgarası",
    line: (l) => (l.kind === "row" ? `${l.i + 1}. satır` : `${l.i + 1}. sütun`),
    cell: (r, c) => `${r}. satır, ${c}. sütun`,
    filled: "boyalı",
    crossed: "çarpılı",
    rowClue: (r, clue) => `${r}. satır: ${clue}`,
    colClue: (c, clue) => `${c}. sütun: ${clue}`,
    solvedBody: "Resim çözüldü!",
    lostTitle: "Canın bitti",
    lostBody: "Bu sefer üç yanlış kare. Resim hâlâ seni bekliyor!",
    retry: "Tekrar dene",
    next: "Sonraki resim",
    names: {
      heart: "Bir kalp!",
      house: "Küçük bir ev!",
      star: "Bir yıldız!",
      fish: "Bir balık!",
      leaf: "Bir yaprak!",
      moon: "Ay!",
      mushroom: "Bir mantar!",
      sun: "Güneş!",
      tree: "Bir ağaç!",
      flower: "Bir çiçek!",
      cherries: "Kirazlar!",
      butterfly: "Bir kelebek!",
      boat: "Bir yelkenli!",
      duck: "Bir ördek!",
      snail: "Bir salyangoz!",
      frog: "Bir kurbağa!",
      lotus: "Bir nilüfer yaprağı!",
      turtle: "Bir kaplumbağa!",
      sailboat: "Bir yelkenli!",
      bee: "Bir arı!",
      apple: "Bir elma!",
      owl: "Bir baykuş!",
      crab: "Bir yengeç!",
      whale: "Bir balina!",
      cat: "Bir kedi!",
      bird: "Mavi bir kuş!",
      dragonfly: "Bir yusufçuk!",
      mushroomhouse: "Bir mantar ev!",
      lighthouse: "Bir deniz feneri!",
      rocket: "Bir roket!",
      umbrella: "Bir şemsiye!",
      key: "Bir anahtar!",
      cup: "Bir fincan çay!",
      bell: "Bir çan!",
      cactus: "Bir kaktüs!",
      icecream: "Bir dondurma!",
      crown: "Bir taç!",
      anchor: "Bir çapa!",
      car: "Bir araba!",
      pine: "Bir çam ağacı!",
      kite: "Bir uçurtma!",
      penguin: "Bir penguen!",
      rabbit: "Bir tavşan!",
      balloon: "Bir balon!",
      strawberry: "Bir çilek!",
    },
    teach: {
      wrong: (l) =>
        `Bu kare resmin parçası değil. Sil ve ${l} çizgisine yeniden bak.`,
      zero: (l) =>
        `${cap(l)} için ipucu 0: hiçbir kare boyanmaz. Hepsini çarpıyla işaretle.`,
      done: (l, c) =>
        `${cap(l)} tamam: ${c} çizildi. Kalan kareleri çarpıyla işaretle.`,
      full: (l, c, n) =>
        `${cap(l)} ${c} istiyor. Bloklar arasında birer boşlukla bu tam ${n} kare eder, yani bütün çizgi belli.`,
      fullOne: (l, n) =>
        `${cap(l)} ${n} karenin hepsinin boyanmasını istiyor. Bütün çizgiyi boya.`,
      overlapOne: (l, len, n, k) =>
        `${cap(l)} ${n} karede yan yana ${len} boyalı istiyor: nereden başlarsa başlasın ortadaki ${k} kare boyalı olmalı.`,
      overlapMany: (l, c) =>
        `${cap(l)} ${c} istiyor. Blokları önce bir uca, sonra öbür uca it: iki seferde de kapanan kareler boyalı olmalı.`,
      cap: (l, len) =>
        `${cap(l)} içindeki ${len} zaten tamam, o yüzden hemen yanındaki kare boş olmalı.`,
      fixed: (l, len) =>
        `${cap(l)} içindeki ${len} sadece buraya sığar: başka yerde ona yer yok.`,
      overlap: (l, len) =>
        `${cap(l)} içindeki ${len} nereye giderse gitsin bu kareleri hep kaplar.`,
      reach: (l, c) =>
        `${cap(l)} içindeki hiçbir blok (${c}) bu karelere ulaşamaz, onları çarpıyla işaretle.`,
      allFill: (l, c) =>
        `${c} ipucunu ${l} içine sığdırmanın her yolunu dene: bu kareler hepsinde boyalı.`,
      allEmpty: (l, c) =>
        `${c} ipucunu ${l} içine sığdırmanın her yolunu dene: bu kareler hepsinde boş.`,
    },
    race: {
      intro: "İkiniz için aynı ipuçları. Resmi ilk çizen kazanır!",
      help: "Aynı ipuçları; sonuna kadar hiçbir şey kontrol edilmez. Her satır sayılarına uyunca resmini masa kontrol eder.",
      notYet: "Az kaldı! Bazı satırlar henüz sayılarına uymuyor.",
    },
    hop: {
      start: [
        "Sayıları oku, resmi bul!",
        "En büyük sayılardan başla.",
        "Bugün gölde ne saklanıyor?",
      ],
      hard: "Zor mod: karelerini kontrol etmeyeceğim. Sayılara güven!",
      daily: "Bugün herkese aynı resim. Bulabilir misin?",
      lineDone: [
        "Bu çizgi tamam!",
        "Güzel çizgi!",
        "Bir tane daha bitti!",
        "Harika!",
      ],
      mistake: [
        "Eyvah, o değil!",
        "Şap! O kare boş.",
        "Hmm, sayılara bir daha bak.",
      ],
      lastLife: "Dikkat, bir canın kaldı!",
      lost: "Off, az kalmıştı! Tekrar?",
    },
  },
  fr: {
    help: "Les nombres donnent les blocs de cases noircies de chaque ligne, dans l'ordre. Remplissez-les pour révéler le dessin.",
    helpHard:
      "Difficile : rien n'est vérifié avant que le dessin soit juste. Utilisez ✕ pour noter les cases vides.",
    fill: "Remplir",
    cross: "Croix",
    tapMode: "Effet d'un appui",
    autoX: "✕ auto",
    autoXHint: "Barre le reste d'une ligne quand ses blocs sont complets",
    mistakes: "Erreurs",
    lives: "Vies",
    pictures: "Dessins résolus",
    board: "Grille de logimage",
    line: (l) =>
      l.kind === "row" ? `la ligne ${l.i + 1}` : `la colonne ${l.i + 1}`,
    cell: (r, c) => `Ligne ${r}, colonne ${c}`,
    filled: "remplie",
    crossed: "barrée",
    rowClue: (r, clue) => `Ligne ${r} : ${clue}`,
    colClue: (c, clue) => `Colonne ${c} : ${clue}`,
    solvedBody: "Dessin résolu !",
    lostTitle: "Plus de vies",
    lostBody:
      "Trois cases fausses cette fois. Le dessin vous attend toujours !",
    retry: "Réessayer",
    next: "Dessin suivant",
    names: {
      heart: "Un cœur !",
      house: "Une petite maison !",
      star: "Une étoile !",
      fish: "Un poisson !",
      leaf: "Une feuille !",
      moon: "La lune !",
      mushroom: "Un champignon !",
      sun: "Le soleil !",
      tree: "Un arbre !",
      flower: "Une fleur !",
      cherries: "Des cerises !",
      butterfly: "Un papillon !",
      boat: "Un voilier !",
      duck: "Un canard !",
      snail: "Un escargot !",
      frog: "Une grenouille !",
      lotus: "Un nénuphar !",
      turtle: "Une tortue !",
      sailboat: "Un voilier !",
      bee: "Une abeille !",
      apple: "Une pomme !",
      owl: "Une chouette !",
      crab: "Un crabe !",
      whale: "Une baleine !",
      cat: "Un chat !",
      bird: "Un oiseau bleu !",
      dragonfly: "Une libellule !",
      mushroomhouse: "Une maison champignon !",
      lighthouse: "Un phare !",
      rocket: "Une fusée !",
      umbrella: "Un parapluie !",
      key: "Une clé !",
      cup: "Une tasse de thé !",
      bell: "Une cloche !",
      cactus: "Un cactus !",
      icecream: "Une glace !",
      crown: "Une couronne !",
      anchor: "Une ancre !",
      car: "Une voiture !",
      pine: "Un sapin !",
      kite: "Un cerf-volant !",
      penguin: "Un manchot !",
      rabbit: "Un lapin !",
      balloon: "Un ballon !",
      strawberry: "Une fraise !",
    },
    teach: {
      wrong: (l) =>
        `Cette case ne fait pas partie du dessin. Effacez-la, puis regardez à nouveau ${l}.`,
      zero: (l) =>
        `${cap(l)} a un 0 : aucune case n'est remplie. Barrez-les toutes.`,
      done: (l, c) =>
        `${cap(l)} est terminée : son ${c} est tracé. Barrez les cases qui restent.`,
      full: (l, c, n) =>
        `${cap(l)} demande ${c}. Avec une case vide entre les blocs, cela fait exactement ${n} cases : toute la ligne est connue.`,
      fullOne: (l, n) =>
        `${cap(l)} demande ses ${n} cases remplies. Remplissez toute la ligne.`,
      overlapOne: (l, len, n, k) =>
        `${cap(l)} demande ${len} cases à la suite sur ${n} : où qu'il commence, les ${k} du milieu sont remplies.`,
      overlapMany: (l, c) =>
        `${cap(l)} demande ${c}. Poussez tous les blocs vers un bout, puis vers l'autre : les cases couvertes les deux fois sont remplies.`,
      cap: (l, len) =>
        `Le ${len} de ${l} est déjà complet, donc la case juste à côté est vide.`,
      fixed: (l, len) =>
        `Le ${len} de ${l} ne peut aller qu'ici : il n'a de place nulle part ailleurs.`,
      overlap: (l, len) =>
        `Où que le ${len} de ${l} se place encore, il couvre toujours ces cases.`,
      reach: (l, c) =>
        `Aucun bloc de ${l} (${c}) n'atteint ces cases : barrez-les.`,
      allFill: (l, c) =>
        `Essayez toutes les façons de placer ${c} dans ${l} : ces cases sont remplies à chaque fois.`,
      allEmpty: (l, c) =>
        `Essayez toutes les façons de placer ${c} dans ${l} : ces cases restent vides à chaque fois.`,
    },
    race: {
      intro: "Les mêmes indices pour vous deux. Le premier à dessiner l'image gagne !",
      help: "Mêmes indices, rien n'est vérifié avant la fin. Quand chaque ligne colle à ses chiffres, la table vérifie votre dessin.",
      notYet: "Presque ! Certaines lignes ne collent pas encore à leurs chiffres.",
    },
    hop: {
      start: [
        "Lisez les nombres, trouvez le dessin !",
        "Commencez par les plus grands nombres.",
        "Qu'est-ce qui se cache dans la mare aujourd'hui ?",
      ],
      hard: "Mode difficile : je ne vérifie pas vos cases. Faites confiance aux nombres !",
      daily: "Le même dessin pour tout le monde aujourd'hui. Vous le trouvez ?",
      lineDone: [
        "Ligne terminée !",
        "Belle ligne !",
        "Encore une de finie !",
        "Bravo !",
      ],
      mistake: [
        "Oups, pas celle-là !",
        "Plouf ! Cette case est vide.",
        "Hmm, relisez les nombres.",
      ],
      lastLife: "Attention, plus qu'une vie !",
      lost: "Oh, presque ! On réessaie ?",
    },
  },
  de: {
    help: "Die Zahlen zeigen die Blöcke gefüllter Felder in jeder Zeile, der Reihe nach. Füll sie aus und das Bild erscheint.",
    helpHard:
      "Schwer: Nichts wird geprüft, bis das Bild stimmt. Markiere leere Felder mit ✕.",
    fill: "Füllen",
    cross: "Kreuz",
    tapMode: "Was ein Tippen macht",
    autoX: "Auto-✕",
    autoXHint: "Kreuzt den Rest einer Linie an, wenn ihre Blöcke fertig sind",
    mistakes: "Fehler",
    lives: "Leben",
    pictures: "Gelöste Bilder",
    board: "Nonogramm-Gitter",
    line: (l) => (l.kind === "row" ? `Zeile ${l.i + 1}` : `Spalte ${l.i + 1}`),
    cell: (r, c) => `Zeile ${r}, Spalte ${c}`,
    filled: "gefüllt",
    crossed: "angekreuzt",
    rowClue: (r, clue) => `Zeile ${r}: ${clue}`,
    colClue: (c, clue) => `Spalte ${c}: ${clue}`,
    solvedBody: "Bild gelöst!",
    lostTitle: "Keine Leben mehr",
    lostBody: "Diesmal drei falsche Felder. Das Bild wartet noch auf dich!",
    retry: "Nochmal",
    next: "Nächstes Bild",
    names: {
      heart: "Ein Herz!",
      house: "Ein kleines Haus!",
      star: "Ein Stern!",
      fish: "Ein Fisch!",
      leaf: "Ein Blatt!",
      moon: "Der Mond!",
      mushroom: "Ein Pilz!",
      sun: "Die Sonne!",
      tree: "Ein Baum!",
      flower: "Eine Blume!",
      cherries: "Kirschen!",
      butterfly: "Ein Schmetterling!",
      boat: "Ein Segelboot!",
      duck: "Eine Ente!",
      snail: "Eine Schnecke!",
      frog: "Ein Frosch!",
      lotus: "Ein Seerosenblatt!",
      turtle: "Eine Schildkröte!",
      sailboat: "Ein Segelboot!",
      bee: "Eine Biene!",
      apple: "Ein Apfel!",
      owl: "Eine Eule!",
      crab: "Eine Krabbe!",
      whale: "Ein Wal!",
      cat: "Eine Katze!",
      bird: "Ein blauer Vogel!",
      dragonfly: "Eine Libelle!",
      mushroomhouse: "Ein Pilzhaus!",
      lighthouse: "Ein Leuchtturm!",
      rocket: "Eine Rakete!",
      umbrella: "Ein Regenschirm!",
      key: "Ein Schlüssel!",
      cup: "Eine Tasse Tee!",
      bell: "Eine Glocke!",
      cactus: "Ein Kaktus!",
      icecream: "Ein Eis!",
      crown: "Eine Krone!",
      anchor: "Ein Anker!",
      car: "Ein Auto!",
      pine: "Eine Tanne!",
      kite: "Ein Drachen!",
      penguin: "Ein Pinguin!",
      rabbit: "Ein Hase!",
      balloon: "Ein Luftballon!",
      strawberry: "Eine Erdbeere!",
    },
    teach: {
      wrong: (l) =>
        `Dieses Feld gehört nicht zum Bild. Lösche es und schau dir ${l} nochmal an.`,
      zero: (l) => `${l} hat eine 0: kein Feld ist gefüllt. Kreuz alle an.`,
      done: (l, c) =>
        `${l} ist fertig: die ${c} ist komplett. Kreuz die übrigen Felder an.`,
      full: (l, c, n) =>
        `${l} braucht ${c}. Mit je einer Lücke zwischen den Blöcken sind das genau ${n} Felder, also steht die ganze Linie fest.`,
      fullOne: (l, n) =>
        `${l} braucht alle ${n} Felder gefüllt. Füll die ganze Linie.`,
      overlapOne: (l, len, n, k) =>
        `${l} braucht ${len} am Stück in ${n} Feldern: Egal wo der Block anfängt, die mittleren ${k} sind immer gefüllt.`,
      overlapMany: (l, c) =>
        `${l} braucht ${c}. Schieb alle Blöcke ganz an ein Ende, dann ans andere: Was beide Male bedeckt ist, muss gefüllt sein.`,
      cap: (l, len) =>
        `Die ${len} in ${l} ist schon komplett, also muss das Feld direkt daneben leer sein.`,
      fixed: (l, len) =>
        `Die ${len} in ${l} passt nur hierhin: Nirgends sonst ist Platz für sie.`,
      overlap: (l, len) =>
        `Wo die ${len} in ${l} auch hinkommt, sie bedeckt immer diese Felder.`,
      reach: (l, c) =>
        `Kein Block von ${l} (${c}) reicht bis zu diesen Feldern, also kreuz sie an.`,
      allFill: (l, c) =>
        `Probier alle Möglichkeiten, ${c} in ${l} unterzubringen: Diese Felder sind jedes Mal gefüllt.`,
      allEmpty: (l, c) =>
        `Probier alle Möglichkeiten, ${c} in ${l} unterzubringen: Diese Felder sind jedes Mal leer.`,
    },
    race: {
      intro: "Dieselben Hinweise für euch beide. Wer das Bild zuerst malt, gewinnt!",
      help: "Gleiche Hinweise, geprüft wird erst am Ende. Wenn jede Zeile zu ihren Zahlen passt, prüft der Tisch dein Bild.",
      notYet: "Fast! Ein paar Zeilen passen noch nicht zu ihren Zahlen.",
    },
    hop: {
      start: [
        "Lies die Zahlen, finde das Bild!",
        "Fang mit den größten Zahlen an.",
        "Was versteckt sich heute im Teich?",
      ],
      hard: "Schwer: Ich prüfe deine Felder nicht. Vertrau den Zahlen!",
      daily: "Heute hat jeder dasselbe Bild. Findest du es?",
      lineDone: [
        "Linie fertig!",
        "Schöne Linie!",
        "Wieder eine geschafft!",
        "Super!",
      ],
      mistake: [
        "Hoppla, das nicht!",
        "Platsch! Das Feld ist leer.",
        "Hmm, schau nochmal auf die Zahlen.",
      ],
      lastLife: "Vorsicht, nur noch ein Leben!",
      lost: "Oh, fast! Nochmal?",
    },
  },
  it: {
    help: "I numeri indicano i blocchi di caselle piene di ogni riga, in ordine. Riempili per far apparire il disegno.",
    helpHard:
      "Difficile: non viene controllato niente finché il disegno non è giusto. Usa ✕ per segnare le caselle vuote.",
    fill: "Riempi",
    cross: "Croce",
    tapMode: "Cosa fa un tocco",
    autoX: "✕ auto",
    autoXHint: "Segna con ✕ il resto della riga quando i suoi blocchi sono completi",
    mistakes: "Errori",
    lives: "Vite",
    pictures: "Disegni risolti",
    board: "Griglia del nonogramma",
    line: (l) => (l.kind === "row" ? `riga ${l.i + 1}` : `colonna ${l.i + 1}`),
    cell: (r, c) => `Riga ${r}, colonna ${c}`,
    filled: "piena",
    crossed: "segnata con ✕",
    rowClue: (r, clue) => `Riga ${r}: ${clue}`,
    colClue: (c, clue) => `Colonna ${c}: ${clue}`,
    solvedBody: "Disegno risolto!",
    lostTitle: "Vite finite",
    lostBody:
      "Stavolta tre caselle sbagliate. Il disegno ti aspetta ancora!",
    retry: "Riprova",
    next: "Prossimo disegno",
    names: {
      heart: "Un cuore!",
      house: "Una casetta!",
      star: "Una stella!",
      fish: "Un pesce!",
      leaf: "Una foglia!",
      moon: "La luna!",
      mushroom: "Un fungo!",
      sun: "Il sole!",
      tree: "Un albero!",
      flower: "Un fiore!",
      cherries: "Delle ciliegie!",
      butterfly: "Una farfalla!",
      boat: "Una barca a vela!",
      duck: "Una papera!",
      snail: "Una lumaca!",
      frog: "Una rana!",
      lotus: "Una ninfea!",
      turtle: "Una tartaruga!",
      sailboat: "Una barca a vela!",
      bee: "Un'ape!",
      apple: "Una mela!",
      owl: "Un gufo!",
      crab: "Un granchio!",
      whale: "Una balena!",
      cat: "Un gatto!",
      bird: "Un uccellino azzurro!",
      dragonfly: "Una libellula!",
      mushroomhouse: "Una casa-fungo!",
      lighthouse: "Un faro!",
      rocket: "Un razzo!",
      umbrella: "Un ombrello!",
      key: "Una chiave!",
      cup: "Una tazza di tè!",
      bell: "Una campana!",
      cactus: "Un cactus!",
      icecream: "Un gelato!",
      crown: "Una corona!",
      anchor: "Un'ancora!",
      car: "Una macchina!",
      pine: "Un pino!",
      kite: "Un aquilone!",
      penguin: "Un pinguino!",
      rabbit: "Un coniglio!",
      balloon: "Un palloncino!",
      strawberry: "Una fragola!",
    },
    teach: {
      wrong: (l) =>
        `Questa casella non fa parte del disegno. Cancellala, poi guarda di nuovo ${l}.`,
      zero: (l) =>
        `${cap(l)} ha uno 0, quindi nessuna delle sue caselle è piena. Segnale tutte con ✕.`,
      done: (l, c) =>
        `${cap(l)} è completa: ${c} è già tutto disegnato. Segna con ✕ le caselle rimaste.`,
      full: (l, c, n) =>
        `${cap(l)} richiede ${c}. Con una casella vuota tra i blocchi fanno esattamente ${n} caselle, quindi la riga è già tutta definita.`,
      fullOne: (l, n) =>
        `${cap(l)} richiede tutte le ${n} caselle piene. Riempi tutta la riga.`,
      overlapOne: (l, len, n, k) =>
        `${cap(l)} richiede ${len} caselle piene in fila su ${n}: ovunque parta, le ${k} caselle centrali sono sicuramente piene.`,
      overlapMany: (l, c) =>
        `${cap(l)} richiede ${c}. Spingi ogni blocco il più possibile verso un'estremità, poi verso l'altra: le caselle coperte in entrambi i casi sono piene.`,
      cap: (l, len) =>
        `Il ${len} in ${l} è già completo, quindi la casella accanto deve essere vuota.`,
      fixed: (l, len) =>
        `Il ${len} in ${l} può stare solo qui: non c'è nessun altro spazio dove entra.`,
      overlap: (l, len) =>
        `Ovunque possa ancora andare il ${len} in ${l}, copre sempre queste caselle.`,
      reach: (l, c) =>
        `Nessuno dei blocchi in ${l} (${c}) può arrivare a queste caselle, quindi segnale con ✕.`,
      allFill: (l, c) =>
        `Prova tutti i modi in cui ${c} può entrare in ${l}: queste caselle sono piene in ognuno.`,
      allEmpty: (l, c) =>
        `Prova tutti i modi in cui ${c} può entrare in ${l}: queste caselle sono vuote in ognuno.`,
    },
    race: {
      intro: "Stessi indizi per tutti e due. Vince chi disegna per primo!",
      help: "Stessi indizi, non viene controllato niente fino alla fine. Quando ogni riga corrisponde ai suoi numeri, il tavolo controlla il tuo disegno.",
      notYet: "Quasi! Alcune righe non corrispondono ancora ai loro numeri.",
    },
    hop: {
      start: [
        "Leggi i numeri, scopri il disegno!",
        "Parti dai numeri più grandi.",
        "Cosa si nasconde oggi nello stagno?",
      ],
      hard: "Modalità difficile: non controllo le tue caselle. Fidati dei numeri!",
      daily: "Oggi lo stesso disegno per tutti. Riuscirai a trovarlo?",
      lineDone: [
        "Questa riga è fatta!",
        "Bella riga!",
        "Un'altra completata!",
        "Pulito!",
      ],
      mistake: [
        "Ops, quella no!",
        "Splash! Quella casella è vuota.",
        "Mmh, ricontrolla i numeri.",
      ],
      lastLife: "Attenzione, ti resta una vita!",
      lost: "Uffa, ci eri vicino! Riprovi?",
    },
  },
  pl: {
    help: "Liczby pokazują kolejne bloki zamalowanych pól w każdej linii. Zamaluj je i odkryj obrazek.",
    helpHard:
      "Trudny: nic nie jest sprawdzane, dopóki obrazek nie będzie dobry. Użyj ✕, żeby oznaczać puste pola.",
    fill: "Zamaluj",
    cross: "Przekreśl",
    tapMode: "Co robi dotyk",
    autoX: "Auto ✕",
    autoXHint: "Przekreśl resztę linii, gdy jej bloki są gotowe",
    mistakes: "Błędy",
    lives: "Życia",
    pictures: "Rozwiązane obrazki",
    board: "Siatka nonogramu",
    line: (l) => (l.kind === "row" ? `wiersz ${l.i + 1}` : `kolumna ${l.i + 1}`),
    cell: (r, c) => `Wiersz ${r}, kolumna ${c}`,
    filled: "zamalowane",
    crossed: "przekreślone",
    rowClue: (r, clue) => `Wiersz ${r}: ${clue}`,
    colClue: (c, clue) => `Kolumna ${c}: ${clue}`,
    solvedBody: "Obrazek rozwiązany!",
    lostTitle: "Koniec żyć",
    lostBody:
      "Tym razem trzy błędne pola. Obrazek wciąż na ciebie czeka!",
    retry: "Spróbuj jeszcze raz",
    next: "Następny obrazek",
    names: {
      heart: "Serce!",
      house: "Domek!",
      star: "Gwiazda!",
      fish: "Ryba!",
      leaf: "Liść!",
      moon: "Księżyc!",
      mushroom: "Grzyb!",
      sun: "Słońce!",
      tree: "Drzewo!",
      flower: "Kwiatek!",
      cherries: "Wiśnie!",
      butterfly: "Motyl!",
      boat: "Żaglówka!",
      duck: "Kaczka!",
      snail: "Ślimak!",
      frog: "Żaba!",
      lotus: "Liść lilii wodnej!",
      turtle: "Żółw!",
      sailboat: "Żaglówka!",
      bee: "Pszczoła!",
      apple: "Jabłko!",
      owl: "Sowa!",
      crab: "Krab!",
      whale: "Wieloryb!",
      cat: "Kot!",
      bird: "Niebieski ptaszek!",
      dragonfly: "Ważka!",
      mushroomhouse: "Grzybowy domek!",
      lighthouse: "Latarnia morska!",
      rocket: "Rakieta!",
      umbrella: "Parasol!",
      key: "Klucz!",
      cup: "Filiżanka herbaty!",
      bell: "Dzwonek!",
      cactus: "Kaktus!",
      icecream: "Lody!",
      crown: "Korona!",
      anchor: "Kotwica!",
      car: "Samochód!",
      pine: "Sosna!",
      kite: "Latawiec!",
      penguin: "Pingwin!",
      rabbit: "Królik!",
      balloon: "Balon!",
      strawberry: "Truskawka!",
    },
    teach: {
      wrong: (l) =>
        `Tego pola nie ma w obrazku. Wyczyść je i spójrz jeszcze raz: ${l}.`,
      zero: (l) =>
        `${cap(l)} ma 0, więc żadne pole nie jest zamalowane. Przekreśl je wszystkie.`,
      done: (l, c) =>
        `${cap(l)}: wszystkie bloki (${c}) są już narysowane. Przekreśl pozostałe pola.`,
      full: (l, c, n) =>
        `${cap(l)} ma bloki: ${c}. Z przerwami po jednym polu zajmują dokładnie ${n} pól, więc znasz całą linię.`,
      fullOne: (l, n) =>
        `${cap(l)} wymaga zamalowania wszystkich ${n} pól. Zamaluj całą linię.`,
      overlapOne: (l, len, n, k) =>
        `${cap(l)}: blok długości ${len} w linii o długości ${n}. Gdziekolwiek się zaczyna, zawsze zakrywa środkowe pola (${k}).`,
      overlapMany: (l, c) =>
        `${cap(l)} ma bloki: ${c}. Przesuń każdy blok maksymalnie na jeden koniec, potem na drugi: pola zakryte za każdym razem muszą być zamalowane.`,
      cap: (l, len) =>
        `${cap(l)}: blok ${len} jest już kompletny, więc pole obok niego musi być puste.`,
      fixed: (l, len) =>
        `${cap(l)}: blok ${len} może być tylko tutaj, bo nigdzie indziej się nie mieści.`,
      overlap: (l, len) =>
        `${cap(l)}: gdziekolwiek jeszcze zmieści się blok ${len}, zawsze zakryje te pola.`,
      reach: (l, c) =>
        `${cap(l)} (${c}): żaden blok nie sięga do tych pól, więc przekreśl je.`,
      allFill: (l, c) =>
        `${cap(l)}: sprawdź wszystkie sposoby ułożenia bloków ${c}. Te pola są zamalowane w każdym z nich.`,
      allEmpty: (l, c) =>
        `${cap(l)}: sprawdź wszystkie sposoby ułożenia bloków ${c}. Te pola są puste w każdym z nich.`,
    },
    race: {
      intro: "Te same wskazówki dla was obojga. Kto pierwszy narysuje obrazek, wygrywa!",
      help: "Te same wskazówki, nic nie jest sprawdzane do końca. Gdy każda linia pasuje do liczb, gra sprawdzi twój obrazek.",
      notYet: "Prawie! Niektóre linie nie pasują jeszcze do liczb.",
    },
    hop: {
      start: [
        "Przeczytaj liczby, znajdź obrazek!",
        "Zacznij od największych liczb.",
        "Co dziś kryje się w stawie?",
      ],
      hard: "Tryb trudny: nie sprawdzam twoich pól. Zaufaj liczbom!",
      daily: "Dziś ten sam obrazek dla wszystkich. Znajdziesz go?",
      lineDone: [
        "Ta linia gotowa!",
        "Ładna linia!",
        "Kolejna skończona!",
        "Elegancko!",
      ],
      mistake: [
        "Ups, nie to!",
        "Plusk! To pole jest puste.",
        "Hmm, sprawdź jeszcze raz liczby.",
      ],
      lastLife: "Uważaj, zostało jedno życie!",
      lost: "Ojej, tak blisko! Jeszcze raz?",
    },
  },
  nl: {
    help: "De cijfers laten per rij en kolom zien hoe lang elk blok ingekleurde vakjes is, in volgorde. Kleur ze in en het plaatje verschijnt.",
    helpHard:
      "Moeilijk: er wordt niets gecontroleerd tot het plaatje klopt. Gebruik ✕ om lege vakjes bij te houden.",
    fill: "Vullen",
    cross: "Kruisje",
    tapMode: "Wat een tik doet",
    autoX: "Auto ✕",
    autoXHint: "Streep de rest van een lijn door als de blokken klaar zijn",
    mistakes: "Fouten",
    lives: "Levens",
    pictures: "Opgeloste plaatjes",
    board: "Nonogram-raster",
    line: (l) => (l.kind === "row" ? `rij ${l.i + 1}` : `kolom ${l.i + 1}`),
    cell: (r, c) => `Rij ${r}, kolom ${c}`,
    filled: "gevuld",
    crossed: "doorgestreept",
    rowClue: (r, clue) => `Rij ${r}: ${clue}`,
    colClue: (c, clue) => `Kolom ${c}: ${clue}`,
    solvedBody: "Plaatje opgelost!",
    lostTitle: "Geen levens meer",
    lostBody:
      "Deze keer drie foute vakjes. Het plaatje wacht nog steeds op je!",
    retry: "Probeer opnieuw",
    next: "Volgend plaatje",
    names: {
      heart: "Een hart!",
      house: "Een huisje!",
      star: "Een ster!",
      fish: "Een vis!",
      leaf: "Een blad!",
      moon: "De maan!",
      mushroom: "Een paddenstoel!",
      sun: "De zon!",
      tree: "Een boom!",
      flower: "Een bloem!",
      cherries: "Kersen!",
      butterfly: "Een vlinder!",
      boat: "Een zeilboot!",
      duck: "Een eend!",
      snail: "Een slak!",
      frog: "Een kikker!",
      lotus: "Een waterlelieblad!",
      turtle: "Een schildpad!",
      sailboat: "Een zeilboot!",
      bee: "Een bij!",
      apple: "Een appel!",
      owl: "Een uil!",
      crab: "Een krab!",
      whale: "Een walvis!",
      cat: "Een kat!",
      bird: "Een blauw vogeltje!",
      dragonfly: "Een libel!",
      mushroomhouse: "Een paddenstoelhuisje!",
      lighthouse: "Een vuurtoren!",
      rocket: "Een raket!",
      umbrella: "Een paraplu!",
      key: "Een sleutel!",
      cup: "Een kopje thee!",
      bell: "Een bel!",
      cactus: "Een cactus!",
      icecream: "Een ijsje!",
      crown: "Een kroon!",
      anchor: "Een anker!",
      car: "Een auto!",
      pine: "Een dennenboom!",
      kite: "Een vlieger!",
      penguin: "Een pinguïn!",
      rabbit: "Een konijn!",
      balloon: "Een ballon!",
      strawberry: "Een aardbei!",
    },
    teach: {
      wrong: (l) =>
        `Dit vakje hoort niet bij het plaatje. Haal het weg en kijk nog eens naar ${l}.`,
      zero: (l) =>
        `${cap(l)} heeft een 0, dus geen enkel vakje is gevuld. Streep ze allemaal door.`,
      done: (l, c) =>
        `${cap(l)} is klaar: alle blokken (${c}) staan erin. Streep de overgebleven vakjes door.`,
      full: (l, c, n) =>
        `${cap(l)} heeft ${c} nodig. Met één leeg vakje tussen de blokken is dat precies ${n} vakjes, dus de hele lijn ligt vast.`,
      fullOne: (l, n) =>
        `${cap(l)} heeft alle ${n} vakjes gevuld nodig. Vul de hele lijn.`,
      overlapOne: (l, len, n, k) =>
        `${cap(l)} heeft ${len} gevulde vakjes op een rij van ${n} nodig: waar het blok ook begint, de middelste ${k} zijn altijd gevuld.`,
      overlapMany: (l, c) =>
        `${cap(l)} heeft ${c} nodig. Schuif elk blok zo ver mogelijk naar het ene uiteinde en dan naar het andere: vakjes die beide keren gevuld zijn, moeten gevuld zijn.`,
      cap: (l, len) =>
        `De ${len} in ${l} is al compleet, dus het vakje ernaast moet leeg zijn.`,
      fixed: (l, len) =>
        `De ${len} in ${l} kan alleen hier: er is geen andere plek waar hij past.`,
      overlap: (l, len) =>
        `Waar de ${len} in ${l} ook nog kan staan, hij bedekt altijd deze vakjes.`,
      reach: (l, c) =>
        `Geen van de blokken in ${l} (${c}) kan bij deze vakjes komen, dus streep ze door.`,
      allFill: (l, c) =>
        `Probeer alle manieren waarop ${c} in ${l} past: deze vakjes zijn bij elke manier gevuld.`,
      allEmpty: (l, c) =>
        `Probeer alle manieren waarop ${c} in ${l} past: deze vakjes zijn bij elke manier leeg.`,
    },
    race: {
      intro: "Dezelfde aanwijzingen voor jullie allebei. Wie het plaatje het eerst tekent, wint!",
      help: "Dezelfde aanwijzingen, er wordt pas aan het eind gecontroleerd. Als elke lijn bij zijn cijfers past, wordt je plaatje nagekeken.",
      notYet: "Bijna! Een paar lijnen kloppen nog niet met hun cijfers.",
    },
    hop: {
      start: [
        "Lees de cijfers, vind het plaatje!",
        "Begin met de grootste cijfers.",
        "Wat zit er vandaag in de vijver verstopt?",
      ],
      hard: "Moeilijke stand: ik controleer je vakjes niet. Vertrouw op de cijfers!",
      daily: "Vandaag voor iedereen hetzelfde plaatje. Kun jij het vinden?",
      lineDone: [
        "Die lijn is af!",
        "Mooie lijn!",
        "Alweer eentje klaar!",
        "Netjes!",
      ],
      mistake: [
        "Oeps, die niet!",
        "Plons! Dat vakje is leeg.",
        "Hmm, kijk de cijfers nog eens na.",
      ],
      lastLife: "Pas op, nog maar één leven!",
      lost: "Ach, bijna! Nog een keer proberen?",
    },
  },
  sv: {
    help: "Siffrorna visar blocken av ifyllda rutor i varje rad, i ordning. Fyll i dem för att avslöja bilden.",
    helpHard:
      "Svår: inget kontrolleras förrän bilden är rätt. Använd ✕ för att hålla koll på tomma rutor.",
    fill: "Fyll",
    cross: "Kryssa",
    tapMode: "Vad ett tryck gör",
    autoX: "Auto ✕",
    autoXHint: "Kryssa resten av raden när blocken är klara",
    mistakes: "Misstag",
    lives: "Liv",
    pictures: "Lösta bilder",
    board: "Nonogramrutnät",
    line: (l) => (l.kind === "row" ? `rad ${l.i + 1}` : `kolumn ${l.i + 1}`),
    cell: (r, c) => `Rad ${r}, kolumn ${c}`,
    filled: "ifylld",
    crossed: "överkryssad",
    rowClue: (r, clue) => `Rad ${r}: ${clue}`,
    colClue: (c, clue) => `Kolumn ${c}: ${clue}`,
    solvedBody: "Bilden är klar!",
    lostTitle: "Slut på liv",
    lostBody:
      "Tre felaktiga rutor den här gången. Bilden väntar fortfarande på dig!",
    retry: "Försök igen",
    next: "Nästa bild",
    names: {
      heart: "Ett hjärta!",
      house: "Ett litet hus!",
      star: "En stjärna!",
      fish: "En fisk!",
      leaf: "Ett löv!",
      moon: "Månen!",
      mushroom: "En svamp!",
      sun: "Solen!",
      tree: "Ett träd!",
      flower: "En blomma!",
      cherries: "Körsbär!",
      butterfly: "En fjäril!",
      boat: "En segelbåt!",
      duck: "En anka!",
      snail: "En snigel!",
      frog: "En groda!",
      lotus: "Ett näckrosblad!",
      turtle: "En sköldpadda!",
      sailboat: "En segelbåt!",
      bee: "Ett bi!",
      apple: "Ett äpple!",
      owl: "En uggla!",
      crab: "En krabba!",
      whale: "En val!",
      cat: "En katt!",
      bird: "En blåfågel!",
      dragonfly: "En trollslända!",
      mushroomhouse: "Ett svamphus!",
      lighthouse: "Ett fyrtorn!",
      rocket: "En raket!",
      umbrella: "Ett paraply!",
      key: "En nyckel!",
      cup: "En kopp te!",
      bell: "En klocka!",
      cactus: "En kaktus!",
      icecream: "En glass!",
      crown: "En krona!",
      anchor: "Ett ankare!",
      car: "En bil!",
      pine: "En gran!",
      kite: "En drake!",
      penguin: "En pingvin!",
      rabbit: "En kanin!",
      balloon: "En ballong!",
      strawberry: "En jordgubbe!",
    },
    teach: {
      wrong: (l) =>
        `Den här rutan är inte en del av bilden. Rensa den och titta på ${l} igen.`,
      zero: (l) =>
        `${cap(l)} har en 0, så inga rutor där är ifyllda. Kryssa över alla.`,
      done: (l, c) =>
        `${cap(l)} är klar: alla block (${c}) är ritade. Kryssa över rutorna som är kvar.`,
      full: (l, c, n) =>
        `${cap(l)} behöver ${c}. Med en lucka mellan blocken blir det precis ${n} rutor, så hela raden är känd.`,
      fullOne: (l, n) =>
        `${cap(l)} behöver alla ${n} rutor ifyllda. Fyll i hela raden.`,
      overlapOne: (l, len, n, k) =>
        `${cap(l)} har ett block på ${len} bland ${n} rutor: var det än börjar måste de ${k} i mitten vara ifyllda.`,
      overlapMany: (l, c) =>
        `${cap(l)} behöver ${c}. Skjut varje block så långt det går åt ena hållet och sedan åt andra: rutor som täcks båda gångerna måste vara ifyllda.`,
      cap: (l, len) =>
        `Blocket på ${len} i ${l} är redan klart, så rutan intill måste vara tom.`,
      fixed: (l, len) =>
        `Blocket på ${len} i ${l} kan bara ligga här: det får inte plats någon annanstans.`,
      overlap: (l, len) =>
        `Var blocket på ${len} i ${l} än kan ligga täcker det alltid de här rutorna.`,
      reach: (l, c) =>
        `Inget av blocken i ${l} (${c}) når de här rutorna, så kryssa över dem.`,
      allFill: (l, c) =>
        `Prova alla sätt ${c} kan få plats i ${l}: de här rutorna är ifyllda i alla.`,
      allEmpty: (l, c) =>
        `Prova alla sätt ${c} kan få plats i ${l}: de här rutorna är tomma i alla.`,
    },
    race: {
      intro: "Samma ledtrådar till er båda. Först med att rita bilden vinner!",
      help: "Samma ledtrådar, inget kontrolleras förrän på slutet. När varje rad stämmer med sina siffror kontrollerar bordet din bild.",
      notYet: "Nästan! Några rader stämmer inte med siffrorna än.",
    },
    hop: {
      start: [
        "Läs siffrorna, hitta bilden!",
        "Börja med de största siffrorna.",
        "Vad gömmer sig i dammen i dag?",
      ],
      hard: "Svårt läge: jag kollar inte dina rutor. Lita på siffrorna!",
      daily: "Samma bild för alla i dag. Kan du hitta den?",
      lineDone: [
        "Den raden är klar!",
        "Fin rad!",
        "Ännu en klar!",
        "Snyggt!",
      ],
      mistake: [
        "Oj, inte den där!",
        "Plask! Den rutan är tom.",
        "Hmm, kolla siffrorna igen.",
      ],
      lastLife: "Se upp, bara ett liv kvar!",
      lost: "Åh, så nära! Försöker du igen?",
    },
  },
  ja: {
    help: "数字は、その列で続けて塗るマスの数を順番に表しています。塗っていくと絵が現れます。",
    helpHard:
      "むずかしい：絵が完成するまで判定されません。✕を使って空のマスをメモしましょう。",
    fill: "塗る",
    cross: "✕",
    tapMode: "タップの動作",
    autoX: "自動✕",
    autoXHint: "列のブロックが全部そろったら、残りに✕を付けます",
    mistakes: "ミス",
    lives: "ライフ",
    pictures: "クリアした絵",
    board: "お絵かきロジックの盤面",
    line: (l) => (l.kind === "row" ? `${l.i + 1}行目` : `${l.i + 1}列目`),
    cell: (r, c) => `${r}行${c}列`,
    filled: "塗り",
    crossed: "✕",
    rowClue: (r, clue) => `${r}行目：${clue}`,
    colClue: (c, clue) => `${c}列目：${clue}`,
    solvedBody: "絵が完成しました！",
    lostTitle: "ライフがなくなりました",
    lostBody:
      "今回は3マス間違えました。絵はまだあなたを待っています！",
    retry: "もう一度",
    next: "次の絵",
    names: {
      heart: "ハート！",
      house: "小さな家！",
      star: "星！",
      fish: "さかな！",
      leaf: "葉っぱ！",
      moon: "月！",
      mushroom: "きのこ！",
      sun: "太陽！",
      tree: "木！",
      flower: "花！",
      cherries: "さくらんぼ！",
      butterfly: "ちょうちょ！",
      boat: "ヨット！",
      duck: "あひる！",
      snail: "かたつむり！",
      frog: "かえる！",
      lotus: "スイレンの葉！",
      turtle: "かめ！",
      sailboat: "ヨット！",
      bee: "みつばち！",
      apple: "りんご！",
      owl: "ふくろう！",
      crab: "かに！",
      whale: "くじら！",
      cat: "ねこ！",
      bird: "青い鳥！",
      dragonfly: "とんぼ！",
      mushroomhouse: "きのこの家！",
      lighthouse: "灯台！",
      rocket: "ロケット！",
      umbrella: "かさ！",
      key: "かぎ！",
      cup: "お茶のカップ！",
      bell: "ベル！",
      cactus: "サボテン！",
      icecream: "アイスクリーム！",
      crown: "王冠！",
      anchor: "いかり！",
      car: "くるま！",
      pine: "松の木！",
      kite: "たこ！",
      penguin: "ペンギン！",
      rabbit: "うさぎ！",
      balloon: "風船！",
      strawberry: "いちご！",
    },
    teach: {
      wrong: (l) =>
        `このマスは絵に含まれません。消してから、もう一度${l}を見てみましょう。`,
      zero: (l) =>
        `${l}は0なので、塗るマスはありません。すべて✕にしましょう。`,
      done: (l, c) =>
        `${l}は完成です。${c}がすべて塗れています。残りのマスは✕にしましょう。`,
      full: (l, c, n) =>
        `${l}は${c}です。ブロックの間に1マスずつ空けるとちょうど${n}マスになるので、この列は全部わかります。`,
      fullOne: (l, n) =>
        `${l}は${n}マスすべてを塗ります。列全体を塗りましょう。`,
      overlapOne: (l, len, n, k) =>
        `${l}は${n}マス中に${len}マス続けて塗ります。どこから始まっても、真ん中の${k}マスは必ず塗られます。`,
      overlapMany: (l, c) =>
        `${l}は${c}です。ブロックを左端いっぱいに寄せ、次に右端いっぱいに寄せてみましょう。どちらでも重なるマスは塗られます。`,
      cap: (l, len) =>
        `${l}の${len}はもう完成しているので、その隣のマスは空きです。`,
      fixed: (l, len) =>
        `${l}の${len}は、ここにしか入りません。ほかに入る場所がないのです。`,
      overlap: (l, len) =>
        `${l}の${len}がどこに入っても、このマスは必ず含まれます。`,
      reach: (l, c) =>
        `${l}のどのブロック（${c}）もこのマスには届かないので、✕にしましょう。`,
      allFill: (l, c) =>
        `${l}に${c}を入れるすべての並べ方を試してみましょう。このマスはどの並べ方でも塗られます。`,
      allEmpty: (l, c) =>
        `${l}に${c}を入れるすべての並べ方を試してみましょう。このマスはどの並べ方でも空きです。`,
    },
    race: {
      intro: "ふたりとも同じヒントです。先に絵を完成させた人の勝ち！",
      help: "同じヒントで、最後まで判定されません。すべての列が数字と合うと、盤面をチェックします。",
      notYet: "おしい！数字と合っていない列がまだあります。",
    },
    hop: {
      start: [
        "数字を読んで、絵を見つけよう！",
        "いちばん大きな数字から始めよう。",
        "今日は池に何がいるかな？",
      ],
      hard: "むずかしいモードでは、マスを判定しません。数字を信じよう！",
      daily: "今日はみんな同じ絵だよ。見つけられるかな？",
      lineDone: [
        "その列は完成！",
        "いいね、完成！",
        "また1列できたね！",
        "きれいだね！",
      ],
      mistake: [
        "あっ、そこじゃないよ！",
        "ぽちゃん！そのマスは空きだよ。",
        "うーん、もう一度数字を見てみよう。",
      ],
      lastLife: "気をつけて、ライフはあと1つ！",
      lost: "あーん、おしい！もう一度やってみる？",
    },
  },
  ko: {
    help: "숫자는 각 줄에서 칠해진 칸 덩어리를 순서대로 알려 줘요. 칸을 칠해서 그림을 완성하세요.",
    helpHard:
      "어려움: 그림이 맞을 때까지 아무것도 확인하지 않아요. ✕로 빈칸을 표시해 두세요.",
    fill: "칠하기",
    cross: "✕ 표시",
    tapMode: "탭하면",
    autoX: "자동 ✕",
    autoXHint: "줄의 덩어리를 다 칠하면 나머지 칸에 ✕를 표시해요",
    mistakes: "실수",
    lives: "목숨",
    pictures: "완성한 그림",
    board: "노노그램 판",
    line: (l) => (l.kind === "row" ? `${l.i + 1}행` : `${l.i + 1}열`),
    cell: (r, c) => `${r}행 ${c}열`,
    filled: "칠함",
    crossed: "✕ 표시함",
    rowClue: (r, clue) => `${r}행: ${clue}`,
    colClue: (c, clue) => `${c}열: ${clue}`,
    solvedBody: "그림 완성!",
    lostTitle: "목숨을 다 썼어요",
    lostBody:
      "이번엔 틀린 칸이 세 개였어요. 그림이 아직 기다리고 있어요!",
    retry: "다시 하기",
    next: "다음 그림",
    names: {
      heart: "하트!",
      house: "작은 집!",
      star: "별!",
      fish: "물고기!",
      leaf: "나뭇잎!",
      moon: "달!",
      mushroom: "버섯!",
      sun: "해!",
      tree: "나무!",
      flower: "꽃!",
      cherries: "체리!",
      butterfly: "나비!",
      boat: "돛단배!",
      duck: "오리!",
      snail: "달팽이!",
      frog: "개구리!",
      lotus: "연잎!",
      turtle: "거북이!",
      sailboat: "돛단배!",
      bee: "꿀벌!",
      apple: "사과!",
      owl: "부엉이!",
      crab: "게!",
      whale: "고래!",
      cat: "고양이!",
      bird: "파랑새!",
      dragonfly: "잠자리!",
      mushroomhouse: "버섯 집!",
      lighthouse: "등대!",
      rocket: "로켓!",
      umbrella: "우산!",
      key: "열쇠!",
      cup: "차 한 잔!",
      bell: "종!",
      cactus: "선인장!",
      icecream: "아이스크림!",
      crown: "왕관!",
      anchor: "닻!",
      car: "자동차!",
      pine: "소나무!",
      kite: "연!",
      penguin: "펭귄!",
      rabbit: "토끼!",
      balloon: "풍선!",
      strawberry: "딸기!",
    },
    teach: {
      wrong: (l) =>
        `이 칸은 그림에 없어요. 지운 다음 ${l}을 다시 보세요.`,
      zero: (l) =>
        `${l}은 0이라서 칠할 칸이 하나도 없어요. 모두 ✕로 표시하세요.`,
      done: (l, c) =>
        `${l}은 끝났어요: ${c}을(를) 다 칠했어요. 남은 칸에 ✕를 표시하세요.`,
      full: (l, c, n) =>
        `${l}에는 ${c}이(가) 필요해요. 덩어리 사이에 한 칸씩 띄우면 정확히 ${n}칸이 되니까, 줄 전체가 정해져요.`,
      fullOne: (l, n) =>
        `${l}은 ${n}칸을 모두 칠해야 해요. 줄 전체를 칠하세요.`,
      overlapOne: (l, len, n, k) =>
        `${l}에는 ${n}칸 중 ${len}칸을 이어서 칠해야 해요: 어디서 시작하든 가운데 ${k}칸은 칠해져요.`,
      overlapMany: (l, c) =>
        `${l}에는 ${c}이(가) 필요해요. 모든 덩어리를 한쪽 끝으로 최대한 밀고, 다시 반대쪽 끝으로 밀어 보세요: 두 번 다 덮이는 칸은 칠해야 해요.`,
      cap: (l, len) =>
        `${l}의 ${len}은(는) 이미 완성됐어요. 그러니 바로 옆 칸은 비어 있어야 해요.`,
      fixed: (l, len) =>
        `${l}의 ${len}은(는) 여기에만 들어가요: 맞는 자리가 여기밖에 없어요.`,
      overlap: (l, len) =>
        `${l}의 ${len}이(가) 어디에 들어가든 항상 이 칸들을 덮어요.`,
      reach: (l, c) =>
        `${l}의 덩어리(${c})는 어느 것도 이 칸들에 닿지 않아요. ✕로 표시하세요.`,
      allFill: (l, c) =>
        `${l}에 ${c}이(가) 들어가는 모든 경우를 생각해 보세요: 이 칸들은 어느 경우에나 칠해져요.`,
      allEmpty: (l, c) =>
        `${l}에 ${c}이(가) 들어가는 모든 경우를 생각해 보세요: 이 칸들은 어느 경우에나 비어 있어요.`,
    },
    race: {
      intro: "둘 다 같은 숫자예요. 그림을 먼저 완성하면 이겨요!",
      help: "같은 숫자로, 끝날 때까지 아무것도 확인하지 않아요. 모든 줄이 숫자와 맞으면 테이블이 그림을 확인해요.",
      notYet: "거의 다 왔어요! 아직 숫자와 맞지 않는 줄이 있어요.",
    },
    hop: {
      start: [
        "숫자를 읽고 그림을 찾아 봐!",
        "가장 큰 숫자부터 시작해.",
        "오늘은 연못에 뭐가 숨어 있을까?",
      ],
      hard: "어려움 모드: 칸을 확인 안 해 줄 거야. 숫자를 믿어!",
      daily: "오늘은 모두 같은 그림이야. 찾을 수 있겠어?",
      lineDone: [
        "그 줄 끝!",
        "멋진 줄이야!",
        "또 하나 끝났다!",
        "깔끔해!",
      ],
      mistake: [
        "앗, 그 칸 아니야!",
        "첨벙! 그 칸은 비어 있어.",
        "음, 숫자를 다시 봐.",
      ],
      lastLife: "조심해, 목숨이 하나 남았어!",
      lost: "아, 아깝다! 다시 해 볼래?",
    },
  },
};

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
