import type { Locale } from "@/lib/i18n";

export type GolfStrings = {
  help: string;
  /** The level's King rule, in one line. */
  rule: (wrap: boolean, kingStop: boolean) => string;
  /** The same, in a few words beside the pile. */
  ruleShort: (wrap: boolean, kingStop: boolean) => string;
  moves: string;
  undo: string;
  deck: string;
  hole: string;
  /** "Hole 3/9" */
  holeOf: (n: number, total: number) => string;
  par: string;
  /** Score against par: 0 = even. */
  vsPar: (d: number) => string;
  /** The name of a hole's result against par (Birdie, Bogey…). */
  result: (d: number) => string;
  /** Hole over: what's left. */
  clearedBody: (spare: number) => string;
  leftBody: (n: number) => string;
  /** The hole's own par, under the result. */
  holePar: (par: number, score: number) => string;
  nextHole: string;
  seeRound: string;
  scorecard: string;
  total: string;
  roundTitle: (d: number) => string;
  roundBody: (strokes: number, par: number) => string;
  newRound: string;
  dailyTitle: string;
  dailyCleared: string;
  dailyOut: string;
  retry: string;
  cardsLeft: string;
  hop: {
    start: string;
    nice: string[];
    king: string;
    last: string;
    out: string;
    cleared: string;
    thinking: string;
    covered: string;
    noFit: (card: string, on: string) => string;
    newHole: (n: number, par: number) => string;
  };
  /** "Teach me": why Hops' move is a good one. */
  teach: {
    run: (card: string, on: string, n: number) => string;
    frees: (card: string, on: string, next: string) => string;
    plain: (card: string, on: string) => string;
    choose: (card: string, other: string, on: string, n: number) => string;
    wrap: (card: string, on: string) => string;
    king: (card: string, on: string) => string;
    last: (card: string) => string;
    draw: (on: string) => string;
    drawSave: string;
    drawKing: string;
    /** Prefix when every card can't be cleared any more. */
    fewest: string;
  };
};

const sign = (d: number) => (d > 0 ? `+${d}` : d < 0 ? `−${-d}` : "");

export const golfStrings: Record<Locale, GolfStrings> = {
  en: {
    help: "Move the bottom card of any column onto the pile when it's one higher or lower than the pile's top card. Suits don't matter. Clear all 35 cards: the fewer you leave, the better your score.",
    rule: (wrap, kingStop) => (wrap ? "Kings and Aces are neighbours" : kingStop ? "Nothing goes on a King" : "A Queen may go on a King, Kings and Aces aren't neighbours"),
    ruleShort: (w, k) => (w ? "K and A wrap round" : k ? "Nothing on a K" : "No K–A wrap"),
    moves: "Moves",
    undo: "Undo",
    deck: "Draw a card",
    hole: "Hole",
    holeOf: (n, t) => `Hole ${n}/${t}`,
    par: "Par",
    vsPar: (d) => (d === 0 ? "E" : sign(d)),
    result: (d) =>
      d <= -3 ? `${-d} under par!` : d === -2 ? "Eagle!" : d === -1 ? "Birdie!" : d === 0 ? "Par" : d === 1 ? "Bogey" : d === 2 ? "Double bogey" : `${d} over par`,
    clearedBody: (n) => (n ? `Every card cleared with ${n} stock ${n === 1 ? "card" : "cards"} to spare: that scores −${n}.` : "Every card cleared, with the last stock card: that scores 0."),
    leftBody: (n) => `${n} ${n === 1 ? "card is" : "cards are"} left in the columns: that scores ${n}.`,
    holePar: (p, s) => `Par ${p}, you scored ${s > 0 ? s : s < 0 ? `−${-s}` : 0}`,
    nextHole: "Next hole",
    seeRound: "See your round",
    scorecard: "Scorecard",
    total: "Total",
    roundTitle: (d) => (d < 0 ? `${-d} under par!` : d === 0 ? "Level par!" : `${d} over par`),
    roundBody: (s, p) => `You went round in ${s} on a par-${p} course.`,
    newRound: "New round",
    dailyTitle: "Daily hole",
    dailyCleared: "Daily hole cleared!",
    dailyOut: "Out of moves",
    retry: "Try this hole again",
    cardsLeft: "Cards left",
    hop: {
      start: "One higher or one lower, any suit. Clear the columns!",
      nice: ["Fore!", "Nice run!", "On the green!", "Keep it rolling!"],
      king: "Nothing goes on a King. Draw a new card!",
      last: "Last card on the table!",
      out: "That's the hole. Let's count the cards.",
      cleared: "Clean sheet! Every card gone!",
      thinking: "Let me line up the shot…",
      covered: "Only the bottom card of a column can move.",
      noFit: (c, on) => `${c} isn't one higher or lower than ${on}.`,
      newHole: (n, p) => `Hole ${n}, par ${p}. Tee off!`,
    },
    teach: {
      run: (c, on, n) => `${c} fits on ${on}, and from it you can play ${n} cards in a row. Long runs are how you clear the table.`,
      frees: (c, on, nx) => `${c} fits on ${on}. Taking it uncovers the ${nx} above it.`,
      plain: (c, on) => `${c} is one away from ${on}, so it can go. Play every card you can before you draw.`,
      choose: (c, o, on, n) => `${c} and ${o} both fit on ${on}. Take ${c}: it starts the longer run (${n} cards) and keeps the deal clearable.`,
      wrap: (c, on) => `${c} goes on ${on}: on Easy, Kings and Aces are neighbours.`,
      king: (c, on) => `${c} fits on ${on}. Nothing can follow a King, so you'll draw next, but it's one card fewer in that column.`,
      last: (c) => `${c} is the last card. Play it to finish the hole!`,
      draw: (on) => `Nothing fits on ${on}. Draw a new card from the stock.`,
      drawSave: "A card fits, but playing it now leaves you stuck later. Draw instead and keep it for the next card.",
      drawKing: "Nothing goes on a King. Draw a new card from the stock.",
      fewest: "Every card can't be cleared from here any more, but this leaves the fewest. ",
    },
  },
  es: {
    help: "Pasa la carta de abajo de cualquier columna al montón si es una más alta o una más baja que la carta de arriba del montón. El palo no importa. Despeja las 35 cartas: cuantas menos dejes, mejor puntuación.",
    rule: (wrap, kingStop) => (wrap ? "El rey y el as son vecinos" : kingStop ? "Sobre un rey no va nada" : "Una reina puede ir sobre un rey; el rey y el as no son vecinos"),
    ruleShort: (w, k) => (w ? "K y A van seguidas" : k ? "Nada sobre una K" : "K y A no van seguidas"),
    moves: "Movimientos",
    undo: "Deshacer",
    deck: "Sacar una carta",
    hole: "Hoyo",
    holeOf: (n, t) => `Hoyo ${n}/${t}`,
    par: "Par",
    vsPar: (d) => (d === 0 ? "E" : sign(d)),
    result: (d) =>
      d <= -3 ? `¡${-d} bajo par!` : d === -2 ? "¡Eagle!" : d === -1 ? "¡Birdie!" : d === 0 ? "Par" : d === 1 ? "Bogey" : d === 2 ? "Doble bogey" : `${d} sobre par`,
    clearedBody: (n) => (n ? `Todas las cartas fuera con ${n} ${n === 1 ? "carta" : "cartas"} de sobra en el mazo: eso puntúa −${n}.` : "Todas las cartas fuera, con la última del mazo: eso puntúa 0."),
    leftBody: (n) => `${n === 1 ? "Queda 1 carta" : `Quedan ${n} cartas`} en las columnas: eso puntúa ${n}.`,
    holePar: (p, s) => `Par ${p}, has hecho ${s > 0 ? s : s < 0 ? `−${-s}` : 0}`,
    nextHole: "Siguiente hoyo",
    seeRound: "Ver tu vuelta",
    scorecard: "Tarjeta",
    total: "Total",
    roundTitle: (d) => (d < 0 ? `¡${-d} bajo par!` : d === 0 ? "¡Al par!" : `${d} sobre par`),
    roundBody: (s, p) => `Has hecho la vuelta en ${s} en un campo de par ${p}.`,
    newRound: "Nueva vuelta",
    dailyTitle: "Hoyo del día",
    dailyCleared: "¡Hoyo del día despejado!",
    dailyOut: "Sin movimientos",
    retry: "Repetir este hoyo",
    cardsLeft: "Cartas restantes",
    hop: {
      start: "Una más o una menos, de cualquier palo. ¡Despeja las columnas!",
      nice: ["¡Bola va!", "¡Buena racha!", "¡Al green!", "¡Sigue así!"],
      king: "Sobre un rey no va nada. ¡Saca otra carta!",
      last: "¡Última carta en la mesa!",
      out: "Se acabó el hoyo. Vamos a contar las cartas.",
      cleared: "¡Mesa limpia! ¡No queda ni una!",
      thinking: "Déjame preparar el golpe…",
      covered: "Solo se mueve la carta de abajo de cada columna.",
      noFit: (c, on) => `${c} no es una más ni una menos que ${on}.`,
      newHole: (n, p) => `Hoyo ${n}, par ${p}. ¡A salir!`,
    },
    teach: {
      run: (c, on, n) => `${c} va sobre ${on}, y desde ahí puedes jugar ${n} cartas seguidas. Las rachas largas despejan la mesa.`,
      frees: (c, on, nx) => `${c} va sobre ${on}. Al quitarla destapas el ${nx} de encima.`,
      plain: (c, on) => `${c} está a uno de ${on}, así que puede ir. Juega todo lo que puedas antes de sacar.`,
      choose: (c, o, on, n) => `${c} y ${o} van sobre ${on}. Juega ${c}: empieza la racha más larga (${n} cartas) y la mano sigue teniendo solución.`,
      wrap: (c, on) => `${c} va sobre ${on}: en Fácil, el rey y el as son vecinos.`,
      king: (c, on) => `${c} va sobre ${on}. Tras un rey no va nada, así que luego sacarás, pero es una carta menos en esa columna.`,
      last: (c) => `${c} es la última carta. ¡Juégala para acabar el hoyo!`,
      draw: (on) => `Nada encaja sobre ${on}. Saca una carta nueva del mazo.`,
      drawSave: "Hay una carta que encaja, pero jugarla ahora te deja atascado después. Saca y guárdala para la próxima carta.",
      drawKing: "Sobre un rey no va nada. Saca una carta nueva del mazo.",
      fewest: "Desde aquí ya no se pueden quitar todas las cartas, pero así te quedan las menos posibles. ",
    },
  },
  pt: {
    help: "Passe a carta de baixo de qualquer coluna para o monte se ela for uma acima ou uma abaixo da carta do topo do monte. O naipe não importa. Limpe as 35 cartas: quanto menos sobrar, melhor a pontuação.",
    rule: (wrap, kingStop) => (wrap ? "O rei e o ás são vizinhos" : kingStop ? "Nada vai sobre um rei" : "Uma dama pode ir sobre um rei; o rei e o ás não são vizinhos"),
    ruleShort: (w, k) => (w ? "K e A são vizinhos" : k ? "Nada sobre um K" : "K e A não são vizinhos"),
    moves: "Jogadas",
    undo: "Desfazer",
    deck: "Comprar uma carta",
    hole: "Buraco",
    holeOf: (n, t) => `Buraco ${n}/${t}`,
    par: "Par",
    vsPar: (d) => (d === 0 ? "E" : sign(d)),
    result: (d) =>
      d <= -3 ? `${-d} abaixo do par!` : d === -2 ? "Eagle!" : d === -1 ? "Birdie!" : d === 0 ? "Par" : d === 1 ? "Bogey" : d === 2 ? "Duplo bogey" : `${d} acima do par`,
    clearedBody: (n) => (n ? `Todas as cartas fora com ${n} ${n === 1 ? "carta sobrando" : "cartas sobrando"} no monte de compra: isso vale −${n}.` : "Todas as cartas fora, com a última do monte: isso vale 0."),
    leftBody: (n) => `${n === 1 ? "Sobrou 1 carta" : `Sobraram ${n} cartas`} nas colunas: isso vale ${n}.`,
    holePar: (p, s) => `Par ${p}, você fez ${s > 0 ? s : s < 0 ? `−${-s}` : 0}`,
    nextHole: "Próximo buraco",
    seeRound: "Ver sua volta",
    scorecard: "Cartão",
    total: "Total",
    roundTitle: (d) => (d < 0 ? `${-d} abaixo do par!` : d === 0 ? "No par!" : `${d} acima do par`),
    roundBody: (s, p) => `Você fez a volta em ${s} num campo de par ${p}.`,
    newRound: "Nova volta",
    dailyTitle: "Buraco do dia",
    dailyCleared: "Buraco do dia limpo!",
    dailyOut: "Sem jogadas",
    retry: "Jogar este buraco de novo",
    cardsLeft: "Cartas restantes",
    hop: {
      start: "Uma acima ou uma abaixo, qualquer naipe. Limpe as colunas!",
      nice: ["Olha a bola!", "Bela sequência!", "No green!", "Continua assim!"],
      king: "Nada vai sobre um rei. Compre outra carta!",
      last: "Última carta na mesa!",
      out: "Fim do buraco. Vamos contar as cartas.",
      cleared: "Mesa limpa! Nenhuma carta sobrou!",
      thinking: "Deixa eu mirar a tacada…",
      covered: "Só a carta de baixo de cada coluna pode sair.",
      noFit: (c, on) => `${c} não é uma acima nem uma abaixo de ${on}.`,
      newHole: (n, p) => `Buraco ${n}, par ${p}. Primeira tacada!`,
    },
    teach: {
      run: (c, on, n) => `${c} vai sobre ${on}, e daí você joga ${n} cartas seguidas. Sequências longas limpam a mesa.`,
      frees: (c, on, nx) => `${c} vai sobre ${on}. Tirando ela, você libera o ${nx} de cima.`,
      plain: (c, on) => `${c} está a um de ${on}, então pode ir. Jogue tudo o que der antes de comprar.`,
      choose: (c, o, on, n) => `${c} e ${o} vão sobre ${on}. Jogue ${c}: começa a sequência mais longa (${n} cartas) e a mão continua com solução.`,
      wrap: (c, on) => `${c} vai sobre ${on}: no Fácil, o rei e o ás são vizinhos.`,
      king: (c, on) => `${c} vai sobre ${on}. Depois de um rei nada vai, então você compra em seguida, mas é uma carta a menos nessa coluna.`,
      last: (c) => `${c} é a última carta. Jogue-a para terminar o buraco!`,
      draw: (on) => `Nada encaixa sobre ${on}. Compre uma carta nova do monte.`,
      drawSave: "Uma carta encaixa, mas jogá-la agora te deixa preso depois. Compre e guarde-a para a próxima carta.",
      drawKing: "Nada vai sobre um rei. Compre uma carta nova do monte.",
      fewest: "Daqui não dá mais para tirar todas as cartas, mas assim sobram as menos possíveis. ",
    },
  },
  tr: {
    help: "Herhangi bir sütunun en alttaki kartını, açık destenin üstündeki karttan bir büyük ya da bir küçükse desteye at. Kart türü önemli değil. 35 kartın hepsini temizle: ne kadar az kart kalırsa skorun o kadar iyi.",
    rule: (wrap, kingStop) => (wrap ? "Papaz ile as komşudur" : kingStop ? "Papazın üstüne hiçbir şey gelmez" : "Papazın üstüne kız gelebilir; papaz ile as komşu değildir"),
    ruleShort: (w, k) => (w ? "K ile A komşu" : k ? "K üstüne kart yok" : "K ile A komşu değil"),
    moves: "Hamle",
    undo: "Geri al",
    deck: "Kart çek",
    hole: "Delik",
    holeOf: (n, t) => `Delik ${n}/${t}`,
    par: "Par",
    vsPar: (d) => (d === 0 ? "E" : sign(d)),
    result: (d) =>
      d <= -3 ? `Parın ${-d} altında!` : d === -2 ? "Eagle!" : d === -1 ? "Birdie!" : d === 0 ? "Par" : d === 1 ? "Bogey" : d === 2 ? "Çift bogey" : `Parın ${d} üstünde`,
    clearedBody: (n) => (n ? `Bütün kartlar gitti, destede ${n} kart arttı: bu −${n} puan.` : "Bütün kartlar gitti, destenin son kartıyla: bu 0 puan."),
    leftBody: (n) => `Sütunlarda ${n} kart kaldı: bu ${n} puan.`,
    holePar: (p, s) => `Par ${p}, senin skorun ${s > 0 ? s : s < 0 ? `−${-s}` : 0}`,
    nextHole: "Sonraki delik",
    seeRound: "Turunu gör",
    scorecard: "Skor kartı",
    total: "Toplam",
    roundTitle: (d) => (d < 0 ? `Parın ${-d} altında!` : d === 0 ? "Tam par!" : `Parın ${d} üstünde`),
    roundBody: (s, p) => `Par ${p} sahayı ${s} vuruşta bitirdin.`,
    newRound: "Yeni tur",
    dailyTitle: "Günün deliği",
    dailyCleared: "Günün deliği temizlendi!",
    dailyOut: "Hamle kalmadı",
    retry: "Bu deliği tekrar oyna",
    cardsLeft: "Kalan kart",
    hop: {
      start: "Bir büyük ya da bir küçük, tür fark etmez. Sütunları temizle!",
      nice: ["Fore!", "Güzel seri!", "Yeşilde!", "Devam!"],
      king: "Papazın üstüne bir şey gelmez. Yeni kart çek!",
      last: "Masada son kart!",
      out: "Delik bitti. Kartları sayalım.",
      cleared: "Tertemiz! Hiç kart kalmadı!",
      thinking: "Vuruşu hesaplayayım…",
      covered: "Sütundan yalnızca en alttaki kart oynanır.",
      noFit: (c, on) => `${c}, ${on} kartından bir büyük ya da bir küçük değil.`,
      newHole: (n, p) => `Delik ${n}, par ${p}. Başla!`,
    },
    teach: {
      run: (c, on, n) => `${c}, ${on} üstüne gider ve oradan art arda ${n} kart oynayabilirsin. Masayı uzun seriler temizler.`,
      frees: (c, on, nx) => `${c}, ${on} üstüne gider. Onu alınca üstündeki ${nx} açılır.`,
      plain: (c, on) => `${c}, ${on} kartına bir uzakta, o yüzden gidebilir. Kart çekmeden önce oynayabildiğin her kartı oyna.`,
      choose: (c, o, on, n) => `${c} da ${o} da ${on} üstüne gider. ${c} kartını oyna: daha uzun seriyi başlatır (${n} kart) ve dağıtım çözülebilir kalır.`,
      wrap: (c, on) => `${c}, ${on} üstüne gider: Kolay'da papaz ile as komşudur.`,
      king: (c, on) => `${c}, ${on} üstüne gider. Papazdan sonra bir şey gelmez, sonra kart çekeceksin ama o sütunda bir kart azalır.`,
      last: (c) => `${c} son kart. Deliği bitirmek için oyna!`,
      draw: (on) => `${on} üstüne uyan kart yok. Desteden yeni kart çek.`,
      drawSave: "Uyan bir kart var ama şimdi oynarsan sonra sıkışırsın. Kart çek, onu sonraki karta sakla.",
      drawKing: "Papazın üstüne bir şey gelmez. Desteden yeni kart çek.",
      fewest: "Buradan artık bütün kartlar temizlenemez ama böylece en az kart kalır. ",
    },
  },
  fr: {
    help: "Posez la carte du bas de n'importe quelle colonne sur la défausse si elle est d'un rang au-dessus ou en dessous de la carte du dessus. La couleur ne compte pas. Videz les 35 cartes : moins il en reste, meilleur est le score.",
    rule: (wrap, kingStop) => (wrap ? "Le roi et l'as se suivent" : kingStop ? "Rien ne va sur un roi" : "Une dame peut aller sur un roi ; le roi et l'as ne se suivent pas"),
    ruleShort: (w, k) => (w ? "K et A se suivent" : k ? "Rien sur un K" : "K et A ne se suivent pas"),
    moves: "Coups",
    undo: "Annuler",
    deck: "Tirer une carte",
    hole: "Trou",
    holeOf: (n, t) => `Trou ${n}/${t}`,
    par: "Par",
    vsPar: (d) => (d === 0 ? "E" : sign(d)),
    result: (d) =>
      d <= -3 ? `${-d} sous le par !` : d === -2 ? "Eagle !" : d === -1 ? "Birdie !" : d === 0 ? "Par" : d === 1 ? "Bogey" : d === 2 ? "Double bogey" : `${d} au-dessus du par`,
    clearedBody: (n) => (n ? `Toutes les cartes parties avec ${n} ${n === 1 ? "carte" : "cartes"} de pioche en réserve : ça fait −${n}.` : "Toutes les cartes parties, avec la dernière de la pioche : ça fait 0."),
    leftBody: (n) => `${n === 1 ? "Il reste 1 carte" : `Il reste ${n} cartes`} dans les colonnes : ça fait ${n}.`,
    holePar: (p, s) => `Par ${p}, votre score : ${s > 0 ? s : s < 0 ? `−${-s}` : 0}`,
    nextHole: "Trou suivant",
    seeRound: "Voir votre parcours",
    scorecard: "Carte de score",
    total: "Total",
    roundTitle: (d) => (d < 0 ? `${-d} sous le par !` : d === 0 ? "Dans le par !" : `${d} au-dessus du par`),
    roundBody: (s, p) => `Parcours bouclé en ${s} sur un par ${p}.`,
    newRound: "Nouveau parcours",
    dailyTitle: "Trou du jour",
    dailyCleared: "Trou du jour réussi !",
    dailyOut: "Plus de coups",
    retry: "Rejouer ce trou",
    cardsLeft: "Cartes restantes",
    hop: {
      start: "Un au-dessus ou un en dessous, toutes couleurs. Videz les colonnes !",
      nice: ["Fore !", "Belle série !", "Sur le green !", "Continuez !"],
      king: "Rien ne va sur un roi. Tirez une nouvelle carte !",
      last: "Dernière carte sur la table !",
      out: "Le trou est fini. Comptons les cartes.",
      cleared: "Table nette ! Plus une carte !",
      thinking: "Je prépare le coup…",
      covered: "Seule la carte du bas d'une colonne peut partir.",
      noFit: (c, on) => `${c} n'est ni juste au-dessus ni juste en dessous de ${on}.`,
      newHole: (n, p) => `Trou ${n}, par ${p}. Au départ !`,
    },
    teach: {
      run: (c, on, n) => `${c} va sur ${on}, et de là vous enchaînez ${n} cartes. Les longues séries vident la table.`,
      frees: (c, on, nx) => `${c} va sur ${on}. En la prenant, vous dégagez le ${nx} juste au-dessus.`,
      plain: (c, on) => `${c} est à un rang de ${on}, donc elle peut partir. Jouez tout ce que vous pouvez avant de tirer.`,
      choose: (c, o, on, n) => `${c} et ${o} vont toutes deux sur ${on}. Prenez ${c} : elle lance la plus longue série (${n} cartes) et la donne reste gagnable.`,
      wrap: (c, on) => `${c} va sur ${on} : en Facile, le roi et l'as se suivent.`,
      king: (c, on) => `${c} va sur ${on}. Rien ne suit un roi, vous tirerez ensuite, mais c'est une carte de moins dans cette colonne.`,
      last: (c) => `${c} est la dernière carte. Jouez-la pour finir le trou !`,
      draw: (on) => `Rien ne va sur ${on}. Tirez une nouvelle carte de la pioche.`,
      drawSave: "Une carte convient, mais la jouer maintenant vous bloque plus tard. Tirez plutôt et gardez-la pour la carte suivante.",
      drawKing: "Rien ne va sur un roi. Tirez une nouvelle carte de la pioche.",
      fewest: "Toutes les cartes ne peuvent plus partir d'ici, mais ce coup en laisse le moins possible. ",
    },
  },
  de: {
    help: "Lege die unterste Karte einer Spalte auf den Ablagestapel, wenn sie genau einen Rang höher oder niedriger ist als dessen oberste Karte. Die Farbe ist egal. Räum alle 35 Karten ab: Je weniger übrig bleiben, desto besser die Wertung.",
    rule: (wrap, kingStop) => (wrap ? "König und Ass sind Nachbarn" : kingStop ? "Auf einen König kommt nichts" : "Eine Dame darf auf einen König; König und Ass sind keine Nachbarn"),
    ruleShort: (w, k) => (w ? "K und A sind Nachbarn" : k ? "Nichts auf einen K" : "K und A keine Nachbarn"),
    moves: "Züge",
    undo: "Zurück",
    deck: "Karte ziehen",
    hole: "Loch",
    holeOf: (n, t) => `Loch ${n}/${t}`,
    par: "Par",
    vsPar: (d) => (d === 0 ? "E" : sign(d)),
    result: (d) =>
      d <= -3 ? `${-d} unter Par!` : d === -2 ? "Eagle!" : d === -1 ? "Birdie!" : d === 0 ? "Par" : d === 1 ? "Bogey" : d === 2 ? "Doppelbogey" : `${d} über Par`,
    clearedBody: (n) => (n ? `Alle Karten abgeräumt, ${n} ${n === 1 ? "Karte" : "Karten"} im Talon übrig: das zählt −${n}.` : "Alle Karten abgeräumt, mit der letzten Talonkarte: das zählt 0."),
    leftBody: (n) => `${n === 1 ? "1 Karte liegt" : `${n} Karten liegen`} noch in den Spalten: das zählt ${n}.`,
    holePar: (p, s) => `Par ${p}, dein Ergebnis: ${s > 0 ? s : s < 0 ? `−${-s}` : 0}`,
    nextHole: "Nächstes Loch",
    seeRound: "Deine Runde ansehen",
    scorecard: "Scorekarte",
    total: "Gesamt",
    roundTitle: (d) => (d < 0 ? `${-d} unter Par!` : d === 0 ? "Genau Par!" : `${d} über Par`),
    roundBody: (s, p) => `Du hast die Runde auf einem Par-${p}-Platz mit ${s} beendet.`,
    newRound: "Neue Runde",
    dailyTitle: "Loch des Tages",
    dailyCleared: "Loch des Tages geschafft!",
    dailyOut: "Keine Züge mehr",
    retry: "Dieses Loch nochmal",
    cardsLeft: "Karten übrig",
    hop: {
      start: "Einen höher oder einen niedriger, jede Farbe. Räum die Spalten ab!",
      nice: ["Fore!", "Schöne Serie!", "Aufs Grün!", "Weiter so!"],
      king: "Auf einen König kommt nichts. Zieh eine neue Karte!",
      last: "Letzte Karte auf dem Tisch!",
      out: "Das Loch ist vorbei. Zählen wir die Karten.",
      cleared: "Alles weg! Keine Karte mehr da!",
      thinking: "Ich ziele kurz…",
      covered: "Nur die unterste Karte einer Spalte darf weg.",
      noFit: (c, on) => `${c} ist nicht einen Rang höher oder niedriger als ${on}.`,
      newHole: (n, p) => `Loch ${n}, Par ${p}. Abschlag!`,
    },
    teach: {
      run: (c, on, n) => `${c} passt auf ${on}, und von dort spielst du ${n} Karten am Stück. Lange Serien räumen den Tisch ab.`,
      frees: (c, on, nx) => `${c} passt auf ${on}. Damit legst du die ${nx} darüber frei.`,
      plain: (c, on) => `${c} liegt einen Rang neben ${on}, also darf sie weg. Spiel alles, was geht, bevor du ziehst.`,
      choose: (c, o, on, n) => `${c} und ${o} passen beide auf ${on}. Nimm ${c}: Damit beginnt die längere Serie (${n} Karten), und das Spiel bleibt lösbar.`,
      wrap: (c, on) => `${c} passt auf ${on}: Auf Leicht sind König und Ass Nachbarn.`,
      king: (c, on) => `${c} passt auf ${on}. Auf einen König kommt nichts, du ziehst danach, aber die Spalte ist eine Karte kürzer.`,
      last: (c) => `${c} ist die letzte Karte. Spiel sie und das Loch ist geschafft!`,
      draw: (on) => `Auf ${on} passt nichts. Zieh eine neue Karte vom Talon.`,
      drawSave: "Eine Karte passt, aber jetzt gespielt sitzt du später fest. Zieh lieber und heb sie für die nächste Karte auf.",
      drawKing: "Auf einen König kommt nichts. Zieh eine neue Karte vom Talon.",
      fewest: "Alle Karten gehen von hier aus nicht mehr weg, aber so bleiben die wenigsten übrig. ",
    },
  },
  it: {
    help: "Sposta l’ultima carta di una colonna sul mazzetto quando è di un valore più alta o più bassa della carta in cima. I semi non contano. Elimina tutte le 35 carte: meno ne lasci, meglio è il tuo punteggio.",
    rule: (wrap, kingStop) => (wrap ? "Re e Assi sono vicini" : kingStop ? "Sul Re non si può mettere nulla" : "Una Donna può andare sul Re, Re e Assi non sono vicini"),
    ruleShort: (w, k) => (w ? "K e A si collegano" : k ? "Niente sul K" : "Niente K–A"),
    moves: "Mosse",
    undo: "Annulla",
    deck: "Pesca una carta",
    hole: "Buca",
    holeOf: (n, t) => `Buca ${n}/${t}`,
    par: "Par",
    vsPar: (d) => (d === 0 ? "E" : sign(d)),
    result: (d) =>
      d <= -3 ? `${-d} sotto il par!` : d === -2 ? "Eagle!" : d === -1 ? "Birdie!" : d === 0 ? "Par" : d === 1 ? "Bogey" : d === 2 ? "Doppio bogey" : `${d} sopra il par`,
    clearedBody: (n) => (n ? `Tutte le carte eliminate con ${n} ${n === 1 ? "carta" : "carte"} del mazzo avanzate: fa −${n}.` : "Tutte le carte eliminate, usando l’ultima carta del mazzo: fa 0."),
    leftBody: (n) => `${n === 1 ? "Resta 1 carta" : `Restano ${n} carte`} nelle colonne: fa ${n}.`,
    holePar: (p, s) => `Par ${p}, hai fatto ${s > 0 ? s : s < 0 ? `−${-s}` : 0}`,
    nextHole: "Prossima buca",
    seeRound: "Vedi il tuo giro",
    scorecard: "Scheda punteggi",
    total: "Totale",
    roundTitle: (d) => (d < 0 ? `${-d} sotto il par!` : d === 0 ? "Par esatto!" : `${d} sopra il par`),
    roundBody: (s, p) => `Hai chiuso il giro in ${s} su un percorso par ${p}.`,
    newRound: "Nuovo giro",
    dailyTitle: "Buca del giorno",
    dailyCleared: "Buca del giorno completata!",
    dailyOut: "Mosse finite",
    retry: "Riprova questa buca",
    cardsLeft: "Carte rimaste",
    hop: {
      start: "Una più alta o una più bassa, di qualsiasi seme. Svuota le colonne!",
      nice: ["Fore!", "Bella serie!", "Sul green!", "Continua così!"],
      king: "Sul Re non va nulla. Pesca una nuova carta!",
      last: "Ultima carta sul tavolo!",
      out: "Buca finita. Contiamo le carte.",
      cleared: "Tavolo pulito! Tutte le carte sono sparite!",
      thinking: "Fammi preparare il tiro…",
      covered: "Si può spostare solo l’ultima carta di una colonna.",
      noFit: (c, on) => `${c} non è di un valore più alta o più bassa di ${on}.`,
      newHole: (n, p) => `Buca ${n}, par ${p}. Via al tee!`,
    },
    teach: {
      run: (c, on, n) => `${c} va su ${on}, e da lì puoi giocare ${n} carte di fila. Le serie lunghe sono il modo per liberare il tavolo.`,
      frees: (c, on, nx) => `${c} va su ${on}. Prendendola scopri ${nx} sopra di essa.`,
      plain: (c, on) => `${c} è a un passo da ${on}, quindi può andare. Gioca tutte le carte che puoi prima di pescare.`,
      choose: (c, o, on, n) => `${c} e ${o} vanno entrambe su ${on}. Prendi ${c}: avvia la serie più lunga (${n} carte) e tiene la distribuzione risolvibile.`,
      wrap: (c, on) => `${c} va su ${on}: in modalità Facile, Re e Assi sono vicini.`,
      king: (c, on) => `${c} va su ${on}. Dopo un Re non può seguire nulla, quindi dovrai pescare, ma in quella colonna hai una carta in meno.`,
      last: (c) => `${c} è l’ultima carta. Giocala per finire la buca!`,
      draw: (on) => `Nulla va su ${on}. Pesca una nuova carta dal mazzo.`,
      drawSave: "Una carta va bene, ma giocarla adesso ti blocca più avanti. Pesca invece e tienila per la prossima carta.",
      drawKing: "Sul Re non va nulla. Pesca una nuova carta dal mazzo.",
      fewest: "Da qui non si possono più eliminare tutte le carte, ma così ne restano il meno possibile. ",
    },
  },
  pl: {
    help: "Przenieś dolną kartę z dowolnej kolumny na stos, gdy jest o jeden wyższa lub niższa od wierzchniej karty stosu. Kolory nie mają znaczenia. Zbierz wszystkie 35 kart: im mniej ich zostawisz, tym lepszy wynik.",
    rule: (wrap, kingStop) => (wrap ? "Król i As sąsiadują ze sobą" : kingStop ? "Na Króla nic nie położysz" : "Dama może iść na Króla, Król i As nie sąsiadują"),
    ruleShort: (w, k) => (w ? "K i A sąsiadują" : k ? "Nic na K" : "Bez K–A"),
    moves: "Ruchy",
    undo: "Cofnij",
    deck: "Dobierz kartę",
    hole: "Dołek",
    holeOf: (n, t) => `Dołek ${n}/${t}`,
    par: "Par",
    vsPar: (d) => (d === 0 ? "E" : sign(d)),
    result: (d) =>
      d <= -3 ? `Pod parem: ${-d}!` : d === -2 ? "Eagle!" : d === -1 ? "Birdie!" : d === 0 ? "Par" : d === 1 ? "Bogey" : d === 2 ? "Double bogey" : `Nad parem: ${d}`,
    clearedBody: (n) => (n ? `Wszystkie karty zebrane, a w talii zostało jeszcze: ${n}. Wynik: −${n}.` : "Wszystkie karty zebrane, razem z ostatnią z talii. Wynik: 0."),
    leftBody: (n) => `Kart w kolumnach: ${n}. Wynik: ${n}.`,
    holePar: (p, s) => `Par ${p}, twój wynik: ${s > 0 ? s : s < 0 ? `−${-s}` : 0}`,
    nextHole: "Następny dołek",
    seeRound: "Zobacz swoją rundę",
    scorecard: "Karta wyników",
    total: "Razem",
    roundTitle: (d) => (d < 0 ? `Pod parem: ${-d}!` : d === 0 ? "Równo z parem!" : `Nad parem: ${d}`),
    roundBody: (s, p) => `Twój wynik rundy: ${s}, par pola: ${p}.`,
    newRound: "Nowa runda",
    dailyTitle: "Dołek dnia",
    dailyCleared: "Dołek dnia zaliczony!",
    dailyOut: "Brak ruchów",
    retry: "Spróbuj ten dołek jeszcze raz",
    cardsLeft: "Pozostałe karty",
    hop: {
      start: "O jeden wyżej albo niżej, dowolny kolor. Wyczyść kolumny!",
      nice: ["Fore!", "Ładna seria!", "Na greenie!", "Tak trzymaj!"],
      king: "Na Króla nic nie pójdzie. Dobierz nową kartę!",
      last: "Ostatnia karta na stole!",
      out: "To koniec dołka. Liczymy karty.",
      cleared: "Czysto! Wszystkie karty zniknęły!",
      thinking: "Chwila, ustawiam uderzenie…",
      covered: "Ruszyć można tylko dolną kartę kolumny.",
      noFit: (c, on) => `${c} nie pasuje do ${on}: różnica musi wynosić jeden.`,
      newHole: (n, p) => `Dołek ${n}, par ${p}. Uderzamy!`,
    },
    teach: {
      run: (c, on, n) => `${c} pasuje do ${on}, a potem zagrasz pod rząd kolejne karty: ${n}. Długie serie to sposób na wyczyszczenie stołu.`,
      frees: (c, on, nx) => `${c} pasuje do ${on}. Po jej zabraniu odkryjesz kartę ${nx}.`,
      plain: (c, on) => `${c} różni się od ${on} o jeden, więc możesz ją zagrać. Zagraj wszystko, co się da, zanim dobierzesz.`,
      choose: (c, o, on, n) => `${c} i ${o} pasują do ${on}. Weź ${c}: zaczyna dłuższą serię (kart: ${n}) i zostawia układ do wyczyszczenia.`,
      wrap: (c, on) => `${c} pasuje do ${on}: na poziomie Łatwym Król i As sąsiadują.`,
      king: (c, on) => `${c} pasuje do ${on}. Na Króla nic już nie położysz, więc potem dobierzesz, ale w tej kolumnie będzie o jedną kartę mniej.`,
      last: (c) => `${c} to ostatnia karta. Zagraj ją i kończysz dołek!`,
      draw: (on) => `Nic nie pasuje do ${on}. Dobierz nową kartę z talii.`,
      drawSave: "Jedna karta pasuje, ale zagranie jej teraz zablokuje cię później. Lepiej dobierz i zachowaj ją na następny ruch.",
      drawKing: "Na Króla nic nie pójdzie. Dobierz nową kartę z talii.",
      fewest: "Stąd nie da się już zebrać wszystkich kart, ale ten ruch zostawia ich najmniej. ",
    },
  },
};
