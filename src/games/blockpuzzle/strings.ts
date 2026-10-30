import type { Locale } from "@/lib/i18n";

type LineRef = { kind: "row" | "col" | "box"; i: number };

export type BpStrings = {
  help: string;
  best: string;
  target: string;
  undo: string;
  undoLeft: string;
  piece: (n: number, cells: number) => string;
  board: string;
  /** "row 4", "column 6", "the middle box" */
  line: (l: LineRef) => string;
  and: string;
  combo: (n: number) => string;
  streak: (n: number) => string;
  overTitle: string;
  overBody: string;
  wonTitle: string;
  wonBody: (target: number) => string;
  stuckTitle: string;
  stuckBody: string;
  finish: string;
  lines: string;
  coachTitle: string;
  coach: string[];
  ok: string;
  teach: {
    clear: (lines: string, many: boolean) => string;
    almost: (line: string, gaps: number) => string;
    snug: string;
    bigFirst: string;
    middle: string;
  };
  hop: {
    start: string;
    daily: (target: number) => string;
    nice: string[];
    double: string[];
    big: string[];
    streak: (n: number) => string;
    target: string;
    tight: string;
    stuck: string;
    over: string;
    undone: string;
    noFit: string;
  };
};

const ordinalBoxes: Record<Locale, string[]> = {
  en: [
    "the top-left box",
    "the top box",
    "the top-right box",
    "the left box",
    "the middle box",
    "the right box",
    "the bottom-left box",
    "the bottom box",
    "the bottom-right box",
  ],
  es: [
    "el cuadro de arriba a la izquierda",
    "el cuadro de arriba",
    "el cuadro de arriba a la derecha",
    "el cuadro de la izquierda",
    "el cuadro del centro",
    "el cuadro de la derecha",
    "el cuadro de abajo a la izquierda",
    "el cuadro de abajo",
    "el cuadro de abajo a la derecha",
  ],
  pt: [
    "o quadrado de cima à esquerda",
    "o quadrado de cima",
    "o quadrado de cima à direita",
    "o quadrado da esquerda",
    "o quadrado do meio",
    "o quadrado da direita",
    "o quadrado de baixo à esquerda",
    "o quadrado de baixo",
    "o quadrado de baixo à direita",
  ],
  tr: [
    "sol üst kutu",
    "üst kutu",
    "sağ üst kutu",
    "sol kutu",
    "ortadaki kutu",
    "sağ kutu",
    "sol alt kutu",
    "alt kutu",
    "sağ alt kutu",
  ],
  fr: [
    "le carré en haut à gauche",
    "le carré du haut",
    "le carré en haut à droite",
    "le carré de gauche",
    "le carré du milieu",
    "le carré de droite",
    "le carré en bas à gauche",
    "le carré du bas",
    "le carré en bas à droite",
  ],
  de: [
    "das Feld oben links",
    "das Feld oben",
    "das Feld oben rechts",
    "das Feld links",
    "das mittlere Feld",
    "das Feld rechts",
    "das Feld unten links",
    "das Feld unten",
    "das Feld unten rechts",
  ],
};

export const bpStrings: Record<Locale, BpStrings> = {
  en: {
    help: "Drag a piece onto the board. Fill a row, a column or a 3×3 box to clear it. The game ends when no piece fits.",
    best: "Best",
    target: "Target",
    undo: "Undo",
    undoLeft: "Undos left",
    piece: (n, cells) => `Piece ${n}, ${cells} blocks`,
    board: "Block Puzzle board",
    line: (l) =>
      l.kind === "row"
        ? `row ${l.i + 1}`
        : l.kind === "col"
          ? `column ${l.i + 1}`
          : ordinalBoxes.en[l.i],
    and: "and",
    combo: (n) => `Combo ×${n}`,
    streak: (n) => `Streak ×${n}`,
    overTitle: "No room left",
    overBody: "None of the pieces fit. Have another go?",
    wonTitle: "Target smashed!",
    wonBody: (t) =>
      `You passed ${t.toLocaleString("en")} points before the pond filled up.`,
    stuckTitle: "Stuck!",
    stuckBody:
      "No piece fits. You still have one undo: take back your last move and try another spot.",
    finish: "Finish game",
    lines: "Lines",
    coachTitle: "How to play Block Puzzle",
    coach: [
      "Drag one of the three pieces onto the board. When all three are used, you get three new ones.",
      "Fill a whole row, column or 3×3 box and it clears. Clear several at once, or keep clearing move after move, for big bonuses.",
      "Pieces can't be turned. The game ends when none of your pieces fits, so keep space open for the big ones!",
    ],
    ok: "Let's play!",
    teach: {
      clear: (lines, many) =>
        `This fills ${lines} and clears ${many ? "them all at once for a combo bonus" : "it"}.`,
      almost: (line, gaps) =>
        `Nothing clears yet, but this leaves ${line} only ${gaps} ${gaps === 1 ? "gap" : "gaps"} from clearing.`,
      snug: "Nothing clears yet, so tuck it in snugly against the edge and other blocks, with no lonely holes.",
      bigFirst: "Play the big piece now, while it still has room.",
      middle: "Keep the middle open for big pieces.",
    },
    hop: {
      start: "Drag a piece onto the lily pads!",
      daily: (t) =>
        `Same pieces for everyone today. Can you reach ${t.toLocaleString("en")}?`,
      nice: ["Splash!", "Nice clear!", "Ribbit!"],
      double: ["Double splash!", "Two at once, wow!", "Combo!"],
      big: [
        "MEGA SPLASH!",
        "Whoa, what a clear!",
        "That's a frog-tastic combo!",
      ],
      streak: (n) => `Streak ×${n}! Keep it going!`,
      target: "Target reached! Keep going for a high score!",
      tight: "Careful, the pond is filling up!",
      stuck: "Uh oh, nothing fits…",
      over: "The pond is full!",
      undone: "Okay, one more try!",
      noFit: "That piece doesn't fit there.",
    },
  },
  es: {
    help: "Arrastra una pieza al tablero. Llena una fila, una columna o un cuadro de 3×3 para borrarlo. La partida acaba cuando no cabe ninguna pieza.",
    best: "Récord",
    target: "Meta",
    undo: "Deshacer",
    undoLeft: "Deshacer restantes",
    piece: (n, cells) => `Pieza ${n}, ${cells} bloques`,
    board: "Tablero del rompecabezas de bloques",
    line: (l) =>
      l.kind === "row"
        ? `la fila ${l.i + 1}`
        : l.kind === "col"
          ? `la columna ${l.i + 1}`
          : ordinalBoxes.es[l.i],
    and: "y",
    combo: (n) => `Combo ×${n}`,
    streak: (n) => `Racha ×${n}`,
    overTitle: "No queda sitio",
    overBody: "Ninguna pieza cabe. ¿Otra partida?",
    wonTitle: "¡Meta superada!",
    wonBody: (t) =>
      `Pasaste de ${t.toLocaleString("es")} puntos antes de que se llenara el estanque.`,
    stuckTitle: "¡Atascado!",
    stuckBody:
      "No cabe ninguna pieza. Aún te queda un deshacer: retira tu último movimiento y prueba otro sitio.",
    finish: "Terminar partida",
    lines: "Líneas",
    coachTitle: "Cómo jugar al rompecabezas de bloques",
    coach: [
      "Arrastra una de las tres piezas al tablero. Cuando uses las tres, te llegan tres nuevas.",
      "Llena una fila, una columna o un cuadro de 3×3 entero y se borra. Borra varias a la vez, o sigue borrando jugada tras jugada, para ganar grandes bonus.",
      "Las piezas no se pueden girar. La partida acaba cuando no cabe ninguna, ¡así que deja sitio para las grandes!",
    ],
    ok: "¡A jugar!",
    teach: {
      clear: (lines, many) =>
        `Esta pieza llena ${lines} y ${many ? "se borran a la vez, con bonus de combo" : "se borra"}.`,
      almost: (line, gaps) =>
        `Todavía no se borra nada, pero así ${line} queda a solo ${gaps} ${gaps === 1 ? "hueco" : "huecos"} de borrarse.`,
      snug: "Todavía no se borra nada, así que encájala bien contra el borde y otros bloques, sin dejar huecos sueltos.",
      bigFirst: "Juega ya la pieza grande, mientras aún tiene sitio.",
      middle: "Deja libre el centro para las piezas grandes.",
    },
    hop: {
      start: "¡Arrastra una pieza a los nenúfares!",
      daily: (t) =>
        `Hoy todos tienen las mismas piezas. ¿Llegas a ${t.toLocaleString("es")}?`,
      nice: ["¡Splash!", "¡Buen borrado!", "¡Croac!"],
      double: ["¡Doble splash!", "¡Dos a la vez, uau!", "¡Combo!"],
      big: [
        "¡MEGA SPLASH!",
        "¡Uau, qué borrado!",
        "¡Un combo de rana campeona!",
      ],
      streak: (n) => `¡Racha ×${n}! ¡Sigue así!`,
      target: "¡Meta alcanzada! ¡Sigue para un récord!",
      tight: "¡Cuidado, el estanque se llena!",
      stuck: "Uy, no cabe nada…",
      over: "¡El estanque está lleno!",
      undone: "¡Vale, otro intento!",
      noFit: "Esa pieza no cabe ahí.",
    },
  },
  pt: {
    help: "Arraste uma peça para o tabuleiro. Complete uma linha, uma coluna ou um quadrado 3×3 para limpá-lo. O jogo acaba quando nenhuma peça cabe.",
    best: "Recorde",
    target: "Meta",
    undo: "Desfazer",
    undoLeft: "Desfazer restantes",
    piece: (n, cells) => `Peça ${n}, ${cells} blocos`,
    board: "Tabuleiro do quebra-cabeça de blocos",
    line: (l) =>
      l.kind === "row"
        ? `a linha ${l.i + 1}`
        : l.kind === "col"
          ? `a coluna ${l.i + 1}`
          : ordinalBoxes.pt[l.i],
    and: "e",
    combo: (n) => `Combo ×${n}`,
    streak: (n) => `Sequência ×${n}`,
    overTitle: "Sem espaço",
    overBody: "Nenhuma peça cabe. Mais uma?",
    wonTitle: "Meta batida!",
    wonBody: (t) =>
      `Você passou de ${t.toLocaleString("pt")} pontos antes de a lagoa encher.`,
    stuckTitle: "Travou!",
    stuckBody:
      "Nenhuma peça cabe. Você ainda tem um desfazer: volte a última jogada e tente outro lugar.",
    finish: "Terminar jogo",
    lines: "Linhas",
    coachTitle: "Como jogar o quebra-cabeça de blocos",
    coach: [
      "Arraste uma das três peças para o tabuleiro. Quando usar as três, chegam três novas.",
      "Complete uma linha, uma coluna ou um quadrado 3×3 inteiro e ele some. Limpe vários de uma vez, ou continue limpando jogada após jogada, para ganhar bônus.",
      "As peças não giram. O jogo acaba quando nenhuma cabe, então guarde espaço para as grandes!",
    ],
    ok: "Bora jogar!",
    teach: {
      clear: (lines, many) =>
        `Esta peça completa ${lines} e limpa ${many ? "tudo de uma vez, com bônus de combo" : "na hora"}.`,
      almost: (line, gaps) =>
        `Ainda não limpa nada, mas deixa ${line} a só ${gaps} ${gaps === 1 ? "buraco" : "buracos"} de sumir.`,
      snug: "Ainda não limpa nada, então encaixe bem junto à borda e aos outros blocos, sem deixar buracos soltos.",
      bigFirst: "Jogue a peça grande agora, enquanto ainda tem espaço.",
      middle: "Deixe o meio livre para as peças grandes.",
    },
    hop: {
      start: "Arraste uma peça para as vitórias-régias!",
      daily: (t) =>
        `Hoje todo mundo tem as mesmas peças. Chega a ${t.toLocaleString("pt")}?`,
      nice: ["Splash!", "Boa limpeza!", "Croac!"],
      double: ["Splash duplo!", "Dois de uma vez, uau!", "Combo!"],
      big: ["MEGA SPLASH!", "Uau, que limpeza!", "Combo de sapo campeão!"],
      streak: (n) => `Sequência ×${n}! Continue!`,
      target: "Meta batida! Continue por um recorde!",
      tight: "Cuidado, a lagoa está enchendo!",
      stuck: "Opa, nada cabe…",
      over: "A lagoa encheu!",
      undone: "Beleza, mais uma tentativa!",
      noFit: "Essa peça não cabe aí.",
    },
  },
  tr: {
    help: "Bir parçayı tahtaya sürükle. Bir satırı, sütunu ya da 3×3 kutuyu doldur ve temizle. Hiçbir parça sığmayınca oyun biter.",
    best: "En iyi",
    target: "Hedef",
    undo: "Geri al",
    undoLeft: "Kalan geri alma",
    piece: (n, cells) => `${n}. parça, ${cells} blok`,
    board: "Blok bulmaca tahtası",
    line: (l) =>
      l.kind === "row"
        ? `${l.i + 1}. satırı`
        : l.kind === "col"
          ? `${l.i + 1}. sütunu`
          : ordinalBoxes.tr[l.i] + "yu",
    and: "ve",
    combo: (n) => `Kombo ×${n}`,
    streak: (n) => `Seri ×${n}`,
    overTitle: "Yer kalmadı",
    overBody: "Hiçbir parça sığmıyor. Bir daha?",
    wonTitle: "Hedef aşıldı!",
    wonBody: (t) => `Gölet dolmadan ${t.toLocaleString("tr")} puanı geçtin.`,
    stuckTitle: "Sıkıştın!",
    stuckBody:
      "Hiçbir parça sığmıyor. Hâlâ bir geri alma hakkın var: son hamleni geri al ve başka bir yer dene.",
    finish: "Oyunu bitir",
    lines: "Çizgi",
    coachTitle: "Blok bulmaca nasıl oynanır",
    coach: [
      "Üç parçadan birini tahtaya sürükle. Üçünü de kullanınca üç yeni parça gelir.",
      "Bir satırı, sütunu ya da 3×3 kutuyu tamamen doldur, temizlensin. Aynı anda birkaçını temizle ya da her hamlede temizlemeye devam et, büyük bonus kazan.",
      "Parçalar döndürülemez. Hiçbir parça sığmayınca oyun biter, o yüzden büyük parçalara yer bırak!",
    ],
    ok: "Hadi oynayalım!",
    teach: {
      clear: (lines, many) =>
        `Bu parça ${lines} doldurur ve ${many ? "hepsini birden temizler, kombo bonusu kazanırsın" : "temizler"}.`,
      almost: (line, gaps) =>
        `Henüz bir şey temizlenmiyor ama bu hamle ${line} temizlenmeye sadece ${gaps} boşluk uzakta bırakır.`,
      snug: "Henüz bir şey temizlenmiyor, o yüzden kenara ve diğer bloklara sıkıca yerleştir, tek başına boşluk bırakma.",
      bigFirst: "Büyük parçayı şimdi oyna, hâlâ yeri varken.",
      middle: "Ortayı büyük parçalar için boş tut.",
    },
    hop: {
      start: "Bir parçayı nilüferlerin üstüne sürükle!",
      daily: (t) =>
        `Bugün herkese aynı parçalar geliyor. ${t.toLocaleString("tr")} puana ulaşabilir misin?`,
      nice: ["Şlap!", "Güzel temizlik!", "Vırak!"],
      double: ["Çifte şlap!", "Aynı anda iki, vay!", "Kombo!"],
      big: ["MEGA ŞLAP!", "Vay, ne temizlik!", "Kurbağa gibi kombo!"],
      streak: (n) => `Seri ×${n}! Devam et!`,
      target: "Hedefe ulaştın! Rekor için devam et!",
      tight: "Dikkat, gölet doluyor!",
      stuck: "Eyvah, hiçbir şey sığmıyor…",
      over: "Gölet doldu!",
      undone: "Tamam, bir deneme daha!",
      noFit: "O parça oraya sığmıyor.",
    },
  },
  fr: {
    help: "Faites glisser une pièce sur la grille. Remplissez une ligne, une colonne ou un carré 3×3 pour l'effacer. La partie se termine quand aucune pièce ne rentre.",
    best: "Record",
    target: "Objectif",
    undo: "Annuler",
    undoLeft: "Annulations restantes",
    piece: (n, cells) => `Pièce ${n}, ${cells} blocs`,
    board: "Grille du jeu de blocs",
    line: (l) =>
      l.kind === "row"
        ? `la ligne ${l.i + 1}`
        : l.kind === "col"
          ? `la colonne ${l.i + 1}`
          : ordinalBoxes.fr[l.i],
    and: "et",
    combo: (n) => `Combo ×${n}`,
    streak: (n) => `Série ×${n}`,
    overTitle: "Plus de place",
    overBody: "Aucune pièce ne rentre. Une autre partie ?",
    wonTitle: "Objectif pulvérisé !",
    wonBody: (t) =>
      `Vous avez dépassé ${t.toLocaleString("fr")} points avant que la mare ne déborde.`,
    stuckTitle: "Bloqué !",
    stuckBody:
      "Aucune pièce ne rentre. Il vous reste une annulation : reprenez votre dernier coup et essayez ailleurs.",
    finish: "Terminer la partie",
    lines: "Lignes",
    coachTitle: "Comment jouer au jeu de blocs",
    coach: [
      "Faites glisser une des trois pièces sur la grille. Une fois les trois posées, trois nouvelles arrivent.",
      "Remplissez une ligne, une colonne ou un carré 3×3 en entier et il s'efface. Effacez-en plusieurs d'un coup, ou à chaque coup, pour de gros bonus.",
      "Les pièces ne tournent pas. La partie se termine quand aucune ne rentre : gardez de la place pour les grandes !",
    ],
    ok: "C'est parti !",
    teach: {
      clear: (lines, many) =>
        `Cette pièce complète ${lines} et ${many ? "les efface d'un coup avec un bonus combo" : "l'efface"}.`,
      almost: (line, gaps) =>
        `Rien ne s'efface encore, mais ${line} n'aura plus que ${gaps} ${gaps === 1 ? "trou" : "trous"} avant de s'effacer.`,
      snug: "Rien ne s'efface encore, alors calez-la bien contre le bord et les autres blocs, sans laisser de trou isolé.",
      bigFirst: "Posez la grande pièce maintenant, tant qu'elle a de la place.",
      middle: "Gardez le milieu libre pour les grandes pièces.",
    },
    hop: {
      start: "Faites glisser une pièce sur les nénuphars !",
      daily: (t) =>
        `Les mêmes pièces pour tout le monde aujourd'hui. Atteindrez-vous ${t.toLocaleString("fr")} ?`,
      nice: ["Plouf !", "Joli !", "Croâ !"],
      double: ["Double plouf !", "Deux d'un coup, waouh !", "Combo !"],
      big: [
        "MÉGA PLOUF !",
        "Waouh, quel nettoyage !",
        "Un combo de grenouille championne !",
      ],
      streak: (n) => `Série ×${n} ! Continuez !`,
      target: "Objectif atteint ! Continuez pour le record !",
      tight: "Attention, la mare se remplit !",
      stuck: "Oh oh, plus rien ne rentre…",
      over: "La mare est pleine !",
      undone: "D'accord, on réessaie !",
      noFit: "Cette pièce ne rentre pas là.",
    },
  },
  de: {
    help: "Zieh ein Teil aufs Brett. Füll eine Reihe, eine Spalte oder ein 3×3-Feld, dann verschwindet es. Das Spiel endet, wenn kein Teil mehr passt.",
    best: "Rekord",
    target: "Ziel",
    undo: "Zurück",
    undoLeft: "Übrige Rückzüge",
    piece: (n, cells) => `Teil ${n}, ${cells} Blöcke`,
    board: "Block-Puzzle-Brett",
    line: (l) =>
      l.kind === "row"
        ? `Reihe ${l.i + 1}`
        : l.kind === "col"
          ? `Spalte ${l.i + 1}`
          : ordinalBoxes.de[l.i],
    and: "und",
    combo: (n) => `Kombo ×${n}`,
    streak: (n) => `Serie ×${n}`,
    overTitle: "Kein Platz mehr",
    overBody: "Kein Teil passt mehr. Noch eine Runde?",
    wonTitle: "Ziel geknackt!",
    wonBody: (t) =>
      `Du hast ${t.toLocaleString("de")} Punkte geschafft, bevor der Teich voll war.`,
    stuckTitle: "Festgefahren!",
    stuckBody:
      "Kein Teil passt. Du hast noch ein Zurück: Nimm deinen letzten Zug zurück und probier eine andere Stelle.",
    finish: "Spiel beenden",
    lines: "Linien",
    coachTitle: "So spielst du Block Puzzle",
    coach: [
      "Zieh eins der drei Teile aufs Brett. Sind alle drei gelegt, kommen drei neue.",
      "Füll eine ganze Reihe, Spalte oder ein 3×3-Feld, dann verschwindet es. Räum mehrere auf einmal oder Zug um Zug ab, das gibt dicke Boni.",
      "Teile lassen sich nicht drehen. Das Spiel endet, wenn keins mehr passt, also lass Platz für die großen!",
    ],
    ok: "Los geht's!",
    teach: {
      clear: (lines, many) =>
        `Dieses Teil füllt ${lines}, ${many ? "und alles verschwindet auf einmal, mit Kombo-Bonus" : "und schon wird abgeräumt"}.`,
      almost: (line, gaps) =>
        `Noch verschwindet nichts, aber danach fehlen bei ${line} nur noch ${gaps} ${gaps === 1 ? "Lücke" : "Lücken"}.`,
      snug: "Noch verschwindet nichts, also leg es dicht an den Rand und an andere Blöcke, ohne einzelne Löcher.",
      bigFirst: "Leg das große Teil jetzt, solange es noch Platz hat.",
      middle: "Lass die Mitte frei für große Teile.",
    },
    hop: {
      start: "Zieh ein Teil auf die Seerosenblätter!",
      daily: (t) =>
        `Heute bekommen alle dieselben Teile. Schaffst du ${t.toLocaleString("de")}?`,
      nice: ["Platsch!", "Schön abgeräumt!", "Quak!"],
      double: ["Doppel-Platsch!", "Zwei auf einmal, wow!", "Kombo!"],
      big: [
        "MEGA-PLATSCH!",
        "Wow, was für ein Abräumer!",
        "Eine Frosch-Kombo deluxe!",
      ],
      streak: (n) => `Serie ×${n}! Weiter so!`,
      target: "Ziel erreicht! Mach weiter für den Rekord!",
      tight: "Vorsicht, der Teich wird voll!",
      stuck: "Oh oh, nichts passt mehr…",
      over: "Der Teich ist voll!",
      undone: "Okay, noch ein Versuch!",
      noFit: "Das Teil passt da nicht hin.",
    },
  },
};

/** "row 4, column 6 and the middle box" */
export function describeLines(t: BpStrings, refs: LineRef[]): string {
  const parts = refs.map((r) => t.line(r));
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")} ${t.and} ${parts[parts.length - 1]}`;
}
