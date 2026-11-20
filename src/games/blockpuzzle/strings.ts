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
  it: [
    "il riquadro in alto a sinistra",
    "il riquadro in alto",
    "il riquadro in alto a destra",
    "il riquadro a sinistra",
    "il riquadro al centro",
    "il riquadro a destra",
    "il riquadro in basso a sinistra",
    "il riquadro in basso",
    "il riquadro in basso a destra",
  ],
  pl: [
    "lewy górny kwadrat",
    "górny środkowy kwadrat",
    "prawy górny kwadrat",
    "lewy środkowy kwadrat",
    "środkowy kwadrat",
    "prawy środkowy kwadrat",
    "lewy dolny kwadrat",
    "dolny środkowy kwadrat",
    "prawy dolny kwadrat",
  ],
  nl: [
    "het vak linksboven",
    "het vak boven",
    "het vak rechtsboven",
    "het vak links",
    "het vak in het midden",
    "het vak rechts",
    "het vak linksonder",
    "het vak onder",
    "het vak rechtsonder",
  ],
  sv: [
    "rutan uppe till vänster",
    "rutan uppe i mitten",
    "rutan uppe till höger",
    "rutan till vänster",
    "rutan i mitten",
    "rutan till höger",
    "rutan nere till vänster",
    "rutan nere i mitten",
    "rutan nere till höger",
  ],
  ja: [
    "左上のボックス",
    "上のボックス",
    "右上のボックス",
    "左のボックス",
    "中央のボックス",
    "右のボックス",
    "左下のボックス",
    "下のボックス",
    "右下のボックス",
  ],
  ko: [
    "왼쪽 위 상자",
    "위쪽 상자",
    "오른쪽 위 상자",
    "왼쪽 상자",
    "가운데 상자",
    "오른쪽 상자",
    "왼쪽 아래 상자",
    "아래쪽 상자",
    "오른쪽 아래 상자",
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
      nice: ["Splash!", "Nice clear!", "Nice!"],
      double: ["Double splash!", "Two at once, wow!", "Combo!"],
      big: [
        "MEGA SPLASH!",
        "Whoa, what a clear!",
        "That's a shell-shocking combo!",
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
      nice: ["¡Splash!", "¡Buen borrado!", "¡Bien!"],
      double: ["¡Doble splash!", "¡Dos a la vez, uau!", "¡Combo!"],
      big: [
        "¡MEGA SPLASH!",
        "¡Uau, qué borrado!",
        "¡Un combo de campeonato!",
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
      nice: ["Splash!", "Boa limpeza!", "Boa!"],
      double: ["Splash duplo!", "Dois de uma vez, uau!", "Combo!"],
      big: ["MEGA SPLASH!", "Uau, que limpeza!", "Combo de campeão!"],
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
      big: ["MEGA ŞLAP!", "Vay, ne temizlik!", "Şampiyon kombosu!"],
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
      nice: ["Plouf !", "Joli !", "Joli !"],
      double: ["Double plouf !", "Deux d'un coup, waouh !", "Combo !"],
      big: [
        "MÉGA PLOUF !",
        "Waouh, quel nettoyage !",
        "Un combo de champion !",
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
      nice: ["Platsch!", "Schön abgeräumt!", "Stark!"],
      double: ["Doppel-Platsch!", "Zwei auf einmal, wow!", "Kombo!"],
      big: [
        "MEGA-PLATSCH!",
        "Wow, was für ein Abräumer!",
        "Eine Kombo deluxe!",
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
  it: {
    help: "Trascina un pezzo sulla griglia. Completa una riga, una colonna o un riquadro 3×3 per eliminarli. La partita finisce quando nessun pezzo entra più.",
    best: "Record",
    target: "Obiettivo",
    undo: "Annulla",
    undoLeft: "Annulla rimasti",
    piece: (n, cells) => `Pezzo ${n}, ${cells} blocchi`,
    board: "Griglia di Blocchi",
    line: (l) =>
      l.kind === "row"
        ? `riga ${l.i + 1}`
        : l.kind === "col"
          ? `colonna ${l.i + 1}`
          : ordinalBoxes.it[l.i],
    and: "e",
    combo: (n) => `Combo ×${n}`,
    streak: (n) => `Serie ×${n}`,
    overTitle: "Non c’è più spazio",
    overBody: "Nessun pezzo entra. Vuoi riprovare?",
    wonTitle: "Obiettivo superato!",
    wonBody: (t) =>
      `Hai superato i ${t.toLocaleString("it")} punti prima che lo stagno si riempisse.`,
    stuckTitle: "Sei bloccato!",
    stuckBody:
      "Nessun pezzo entra. Hai ancora un annulla: riprendi l’ultima mossa e prova un altro punto.",
    finish: "Termina partita",
    lines: "Linee",
    teach: {
      clear: (lines, many) =>
        `Così completi ${lines} ed elimini ${many ? "tutto in un colpo, con un bonus combo" : "la linea"}.`,
      almost: (line, gaps) =>
        `Per ora non elimini nulla, ma così a ${line} manca ${gaps === 1 ? "solo 1 casella" : `solo ${gaps} caselle`} per essere completata.`,
      snug: "Per ora non elimini nulla, quindi incastralo bene contro il bordo e gli altri blocchi, senza lasciare buchi isolati.",
      bigFirst: "Gioca ora il pezzo grande, finché c’è ancora spazio.",
      middle: "Lascia libero il centro per i pezzi grandi.",
    },
    hop: {
      start: "Trascina un pezzo sulle ninfee!",
      daily: (t) =>
        `Oggi i pezzi sono gli stessi per tutti. Riesci ad arrivare a ${t.toLocaleString("it")}?`,
      nice: ["Splash!", "Bella pulita!", "Bene!"],
      double: ["Doppio splash!", "Due in un colpo, wow!", "Combo!"],
      big: [
        "SUPER SPLASH!",
        "Wow, che pulizia!",
        "Che combo da guscio spaccato!",
      ],
      streak: (n) => `Serie ×${n}! Continua così!`,
      target: "Obiettivo raggiunto! Vai avanti per il record!",
      tight: "Attento, lo stagno si sta riempiendo!",
      stuck: "Ops, non entra niente…",
      over: "Lo stagno è pieno!",
      undone: "Ok, un altro tentativo!",
      noFit: "Quel pezzo lì non entra.",
    },
  },
  pl: {
    help: "Przeciągnij element na planszę. Wypełnij wiersz, kolumnę albo kwadrat 3×3, żeby go wyczyścić. Gra kończy się, gdy żaden element się nie mieści.",
    best: "Rekord",
    target: "Cel",
    undo: "Cofnij",
    undoLeft: "Cofnięcia",
    piece: (n, cells) => `Element ${n}, bloki: ${cells}`,
    board: "Plansza gry Klocki",
    line: (l) =>
      l.kind === "row"
        ? `wiersz ${l.i + 1}`
        : l.kind === "col"
          ? `kolumna ${l.i + 1}`
          : ordinalBoxes.pl[l.i],
    and: "i",
    combo: (n) => `Kombo ×${n}`,
    streak: (n) => `Seria ×${n}`,
    overTitle: "Brak miejsca",
    overBody: "Żaden element się nie mieści. Jeszcze raz?",
    wonTitle: "Cel rozbity!",
    wonBody: (t) =>
      `Masz ponad ${t.toLocaleString("pl")} punktów, zanim staw się zapełnił.`,
    stuckTitle: "Zablokowane!",
    stuckBody:
      "Żaden element się nie mieści. Został ci jeden ruch do cofnięcia: cofnij ostatni ruch i spróbuj w innym miejscu.",
    finish: "Zakończ grę",
    lines: "Linie",
    teach: {
      clear: (lines, many) =>
        `Zapełnia i czyści: ${lines}${many ? ", wszystko naraz, więc dostajesz bonus za kombo" : ""}.`,
      almost: (line, gaps) =>
        `Nic jeszcze nie znika, ale blisko: ${line}. Brakujące pola: ${gaps}.`,
      snug: "Nic jeszcze nie znika, więc dosuń element ciasno do krawędzi i innych klocków, bez samotnych dziur.",
      bigFirst: "Połóż duży element teraz, póki jest dla niego miejsce.",
      middle: "Zostaw środek wolny dla dużych elementów.",
    },
    hop: {
      start: "Przeciągnij element na liście lilii wodnych!",
      daily: (t) =>
        `Dziś wszyscy mają te same elementy. Dobijesz do ${t.toLocaleString("pl")}?`,
      nice: ["Plusk!", "Ładne czyszczenie!", "Ładnie!"],
      double: ["Podwójny plusk!", "Dwie naraz, wow!", "Kombo!"],
      big: [
        "MEGA PLUSK!",
        "Wow, co za czyszczenie!",
        "Takie kombo zwala z pancerza!",
      ],
      streak: (n) => `Seria ×${n}! Tak trzymaj!`,
      target: "Cel osiągnięty! Graj dalej po rekord!",
      tight: "Uważaj, staw się zapełnia!",
      stuck: "Oj, nic się nie mieści…",
      over: "Staw jest pełny!",
      undone: "Dobra, jeszcze raz!",
      noFit: "Ten element tu nie pasuje.",
    },
  },
  nl: {
    help: "Sleep een stuk naar het bord. Vul een rij, een kolom of een vak van 3×3 om het te wissen. Het spel is afgelopen als er geen stuk meer past.",
    best: "Record",
    target: "Doel",
    undo: "Ongedaan maken",
    undoLeft: "Nog ongedaan maken",
    piece: (n, cells) => `Stuk ${n}, ${cells} ${cells === 1 ? "blokje" : "blokjes"}`,
    board: "Blokpuzzel-bord",
    line: (l) =>
      l.kind === "row"
        ? `rij ${l.i + 1}`
        : l.kind === "col"
          ? `kolom ${l.i + 1}`
          : ordinalBoxes.nl[l.i],
    and: "en",
    combo: (n) => `Combo ×${n}`,
    streak: (n) => `Reeks ×${n}`,
    overTitle: "Geen ruimte meer",
    overBody: "Er past geen enkel stuk meer. Nog een keer proberen?",
    wonTitle: "Doel gehaald!",
    wonBody: (t) =>
      `Je kwam boven de ${t.toLocaleString("nl")} punten uit voordat de vijver vol was.`,
    stuckTitle: "Vast!",
    stuckBody:
      "Er past geen stuk. Je hebt nog één keer ongedaan maken: neem je laatste zet terug en probeer een andere plek.",
    finish: "Spel afronden",
    lines: "Lijnen",
    teach: {
      clear: (lines, many) =>
        `Hiermee vul je ${lines} en ruim je ${many ? "alles in één keer op voor een combobonus" : "dat op"}.`,
      almost: (line, gaps) =>
        `Er verdwijnt nog niets, maar hierdoor ontbreken bij ${line} nog maar ${gaps} ${gaps === 1 ? "vakje" : "vakjes"}.`,
      snug: "Er verdwijnt nog niets, dus leg het strak tegen de rand en andere blokken aan, zonder losse gaten.",
      bigFirst: "Speel nu het grote stuk, zolang er nog ruimte is.",
      middle: "Houd het midden vrij voor grote stukken.",
    },
    hop: {
      start: "Sleep een stuk naar de waterlelies!",
      daily: (t) =>
        `Vandaag dezelfde stukken voor iedereen. Haal jij ${t.toLocaleString("nl")}?`,
      nice: ["Plons!", "Mooi gewist!", "Mooi!"],
      double: ["Dubbele plons!", "Twee tegelijk, wauw!", "Combo!"],
      big: [
        "MEGAPLONS!",
        "Wow, wat een veegpartij!",
        "Wat een combo, ik zit perplex in mijn schild!",
      ],
      streak: (n) => `Reeks ×${n}! Ga zo door!`,
      target: "Doel gehaald! Ga door voor een topscore!",
      tight: "Pas op, de vijver loopt vol!",
      stuck: "Oei, er past niets…",
      over: "De vijver is vol!",
      undone: "Oké, nog een poging!",
      noFit: "Dat stuk past daar niet.",
    },
  },
  sv: {
    help: "Dra en bit till brädet. Fyll en rad, en kolumn eller en ruta på 3×3 för att tömma den. Spelet är slut när ingen bit får plats.",
    best: "Rekord",
    target: "Mål",
    undo: "Ångra",
    undoLeft: "Ångra kvar",
    piece: (n, cells) => `Bit ${n}, ${cells} block`,
    board: "Blockpusselbräde",
    line: (l) =>
      l.kind === "row"
        ? `rad ${l.i + 1}`
        : l.kind === "col"
          ? `kolumn ${l.i + 1}`
          : ordinalBoxes.sv[l.i],
    and: "och",
    combo: (n) => `Kombo ×${n}`,
    streak: (n) => `Svit ×${n}`,
    overTitle: "Ingen plats kvar",
    overBody: "Ingen bit får plats. Försök igen?",
    wonTitle: "Målet är krossat!",
    wonBody: (t) =>
      `Du passerade ${t.toLocaleString("sv")} poäng innan dammen fylldes.`,
    stuckTitle: "Kört fast!",
    stuckBody:
      "Ingen bit får plats. Du har fortfarande en ångra kvar: ta tillbaka ditt senaste drag och prova en annan plats.",
    finish: "Avsluta spelet",
    lines: "Rader",
    teach: {
      clear: (lines, many) =>
        `Det här fyller ${lines} och tömmer ${many ? "alla på en gång för en kombobonus" : "den"}.`,
      almost: (line, gaps) =>
        `Inget töms än, men efter det här är det bara ${gaps} ${gaps === 1 ? "lucka" : "luckor"} kvar innan ${line} töms.`,
      snug: "Inget töms än, så placera biten tätt intill kanten och andra block, utan ensamma hål.",
      bigFirst: "Lägg den stora biten nu, medan det fortfarande finns plats.",
      middle: "Lämna mitten fri för stora bitar.",
    },
    hop: {
      start: "Dra en bit till näckrosbladen!",
      daily: (t) =>
        `Samma bitar för alla i dag. Klarar du ${t.toLocaleString("sv")}?`,
      nice: ["Plask!", "Fin tömning!", "Snyggt!"],
      double: ["Dubbelplask!", "Två på en gång, wow!", "Kombo!"],
      big: [
        "MEGAPLASK!",
        "Oj, vilken tömning!",
        "Vilken skalskakande kombo!",
      ],
      streak: (n) => `Svit ×${n}! Fortsätt så!`,
      target: "Målet är nått! Fortsätt för nytt rekord!",
      tight: "Se upp, dammen fylls på!",
      stuck: "Oj då, inget får plats…",
      over: "Dammen är full!",
      undone: "Okej, ett försök till!",
      noFit: "Den biten får inte plats där.",
    },
  },
  ja: {
    help: "ピースをボードにドラッグして置きます。横1行、縦1列、または3×3のボックスを埋めると消えます。置けるピースがなくなるとゲームオーバーです。",
    best: "ベスト",
    target: "目標",
    undo: "元に戻す",
    undoLeft: "戻せる回数",
    piece: (n, cells) => `ピース${n}、${cells}ブロック`,
    board: "ブロックパズルのボード",
    line: (l) =>
      l.kind === "row"
        ? `${l.i + 1}行目`
        : l.kind === "col"
          ? `${l.i + 1}列目`
          : ordinalBoxes.ja[l.i],
    and: "と",
    combo: (n) => `コンボ ×${n}`,
    streak: (n) => `連続 ×${n}`,
    overTitle: "置く場所がありません",
    overBody: "置けるピースがありません。もう一度挑戦しますか？",
    wonTitle: "目標達成！",
    wonBody: (t) =>
      `池がいっぱいになる前に${t.toLocaleString("ja")}点を超えました。`,
    stuckTitle: "行き詰まり！",
    stuckBody:
      "置けるピースがありません。「元に戻す」があと1回使えます。最後の一手を戻して、別の場所に置いてみましょう。",
    finish: "ゲーム終了",
    lines: "ライン",
    teach: {
      clear: (lines, many) =>
        `${lines}が埋まって、${many ? "まとめて消えてコンボボーナスがもらえます" : "消えます"}。`,
      almost: (line, gaps) =>
        `まだ消えませんが、${line}があと${gaps}マスで消せる状態になります。`,
      snug: "まだ消えないので、すき間をあけず、端や他のブロックにぴったり寄せて置きましょう。",
      bigFirst: "場所が空いているうちに、大きいピースを先に置きましょう。",
      middle: "大きいピースのために、真ん中は空けておきましょう。",
    },
    hop: {
      start: "ピースをはすの葉にドラッグしてね！",
      daily: (t) =>
        `今日はみんな同じピースです。${t.toLocaleString("ja")}点に届くかな？`,
      nice: ["ぴちゃん！", "ナイスクリア！", "いいね！"],
      double: ["ダブルぴちゃん！", "いっぺんに2つ、すごい！", "コンボ！"],
      big: [
        "メガぴちゃん！",
        "わあ、すごいクリア！",
        "甲羅もびっくりのコンボ！",
      ],
      streak: (n) => `${n}連続！この調子！`,
      target: "目標達成！ハイスコアを目指そう！",
      tight: "気をつけて、池がいっぱいになってきたよ！",
      stuck: "あれれ、置けるところがない…",
      over: "池がいっぱいになっちゃった！",
      undone: "よし、もう一回やってみよう！",
      noFit: "そこには置けないよ。",
    },
  },
  ko: {
    help: "블록을 판 위로 끌어 놓으세요. 가로줄, 세로줄, 3×3 상자를 채우면 지워져요. 놓을 곳이 없으면 끝나요.",
    best: "최고",
    target: "목표",
    undo: "되돌리기",
    undoLeft: "남은 되돌리기",
    piece: (n, cells) => `${n}번 블록, ${cells}칸`,
    board: "블록 퍼즐 판",
    line: (l) =>
      l.kind === "row"
        ? `${l.i + 1}번째 가로줄`
        : l.kind === "col"
          ? `${l.i + 1}번째 세로줄`
          : ordinalBoxes.ko[l.i],
    and: "그리고",
    combo: (n) => `콤보 ×${n}`,
    streak: (n) => `연속 ×${n}`,
    overTitle: "자리가 없어요",
    overBody: "들어갈 블록이 없어요. 한 번 더 할까요?",
    wonTitle: "목표 달성!",
    wonBody: (t) =>
      `판이 가득 차기 전에 ${t.toLocaleString("ko")}점을 넘었어요.`,
    stuckTitle: "막혔어요!",
    stuckBody:
      "들어갈 블록이 없어요. 되돌리기가 한 번 남았어요. 마지막 수를 되돌리고 다른 자리에 놓아 보세요.",
    finish: "게임 끝내기",
    lines: "줄",
    teach: {
      clear: (lines, many) =>
        `이렇게 놓으면 ${lines}이(가) 채워져 ${many ? "한꺼번에 지워지고 콤보 보너스를 받아요" : "지워져요"}.`,
      almost: (line, gaps) =>
        `아직 지워지진 않지만 ${line}이(가) ${gaps}칸만 남아요.`,
      snug: "아직 지워지는 줄이 없으니 가장자리나 다른 블록에 딱 붙여서 외딴 구멍이 없게 놓으세요.",
      bigFirst: "큰 블록은 자리가 있을 때 지금 놓으세요.",
      middle: "큰 블록을 위해 가운데를 비워 두세요.",
    },
    hop: {
      start: "블록을 판 위로 끌어 놓아 봐!",
      daily: (t) =>
        `오늘은 모두 같은 블록이야. ${t.toLocaleString("ko")}점까지 갈 수 있을까?`,
      nice: ["펑!", "잘 지웠어!", "좋아!"],
      double: ["두 줄 펑!", "한 번에 둘이라니!", "콤보!"],
      big: [
        "메가 펑!",
        "와, 엄청나게 지웠다!",
        "등껍질이 들썩이는 콤보야!",
      ],
      streak: (n) => `연속 ×${n}! 계속 가자!`,
      target: "목표 달성! 최고 점수에 도전해!",
      tight: "조심해, 판이 차고 있어!",
      stuck: "어라, 들어갈 데가 없네…",
      over: "판이 가득 찼어!",
      undone: "좋아, 한 번 더!",
      noFit: "그 블록은 거기 안 들어가.",
    },
  },
};

/** "row 4, column 6 and the middle box" */
export function describeLines(t: BpStrings, refs: LineRef[]): string {
  const parts = refs.map((r) => t.line(r));
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")} ${t.and} ${parts[parts.length - 1]}`;
}
