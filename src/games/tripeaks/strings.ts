import type { Locale } from "@/lib/i18n";

export type TpStrings = {
  help: string;
  /** The level's wrap rule, in one line. */
  rule: (wrap: boolean) => string;
  moves: string;
  undo: string;
  deck: string;
  /** The current run of cards in a row. */
  run: string;
  bestRun: string;
  cleared: string;
  clearedBody: string;
  outTitle: string;
  outBody: (n: number) => string;
  retry: string;
  cardsLeft: string;
  /** Small flying label on a peak bonus. */
  peakBonus: string;
  hop: {
    start: string;
    nice: string[];
    streak: (n: number) => string;
    peak: string;
    lastPeak: string;
    out: string;
    lost: string;
    thinking: string;
    covered: string;
    noFit: (card: string, on: string) => string;
    noStock: string;
  };
  /** "Teach me": why Hops' move is a good one. */
  teach: {
    flips: (card: string, on: string, n: number) => string;
    chain: (card: string, on: string, n: number) => string;
    choose: (card: string, other: string, on: string) => string;
    peak: (card: string, on: string) => string;
    lastPeak: (card: string) => string;
    wrap: (card: string, on: string) => string;
    plain: (card: string, on: string) => string;
    draw: (on: string) => string;
    drawSave: (card: string) => string;
  };
};

export const tpStrings: Record<Locale, TpStrings> = {
  en: {
    help: "Move any face-up card that nothing covers onto the pile when it's one higher or lower than the pile's top card. Suits don't matter. Cards turn over when they're uncovered. Clear all three peaks to win.",
    rule: (w) => (w ? "Kings and Aces are neighbours" : "Kings and Aces aren't neighbours"),
    moves: "Moves",
    undo: "Undo",
    deck: "Draw a card",
    run: "Run",
    bestRun: "Best run",
    cleared: "All three peaks cleared!",
    clearedBody: "Every card is gone. Deal again?",
    outTitle: "Out of moves",
    outBody: (n) => `${n} ${n === 1 ? "card is" : "cards are"} left in the peaks. This deal can be won: try it again, or undo a few moves.`,
    retry: "Try this deal again",
    cardsLeft: "Cards left",
    peakBonus: "Peak!",
    hop: {
      start: "One higher or one lower, any suit. Climb all three peaks!",
      nice: ["Hop, hop, hop!", "Nice run!", "Up the mountain!", "Nice!"],
      streak: (n) => `${n} in a row! Keep going!`,
      peak: "A peak top! The view is great from here.",
      lastPeak: "Only one peak left!",
      out: "Oh no, no more moves.",
      lost: "Hmm, the peaks can't be cleared from here any more. Undo a few moves and try another way.",
      thinking: "Let me look…",
      covered: "That card is covered. Clear the two cards on top of it first.",
      noFit: (c, on) => `${c} isn't one higher or lower than ${on}.`,
      noStock: "The stock is empty.",
    },
    teach: {
      flips: (c, on, n) => `${c} fits on ${on}, and taking it turns over ${n === 1 ? "a face-down card" : `${n} face-down cards`}. New cards mean new chances.`,
      chain: (c, on, n) => `${c} fits on ${on}, and ${n} more face-up ${n === 1 ? "card follows" : "cards follow"} in a row. Every card in a run scores more than the last.`,
      choose: (c, o, on) => `${c} and ${o} both fit on ${on}. Take ${c}: that's the order that still clears all three peaks.`,
      peak: (c, on) => `${c} fits on ${on}, and it's a peak top: a bonus, and one peak down.`,
      lastPeak: (c) => `${c} is the last peak top. Take it to win!`,
      wrap: (c, on) => `${c} goes on ${on}: Kings and Aces are neighbours.`,
      plain: (c, on) => `${c} is one away from ${on}, so it can go. Play every card you can before you draw.`,
      draw: (on) => `Nothing fits on ${on}. Draw a new card from the stock (your run starts again).`,
      drawSave: (c) => `${c} fits, but playing it now leads to a dead end. Draw instead and keep it for later.`,
    },
  },
  es: {
    help: "Pasa al montón cualquier carta boca arriba que no tenga nada encima si es una más alta o una más baja que la carta de arriba del montón. El palo no importa. Las cartas se dan la vuelta al quedar libres. Despeja los tres picos para ganar.",
    rule: (w) => (w ? "El rey y el as son vecinos" : "El rey y el as no son vecinos"),
    moves: "Movimientos",
    undo: "Deshacer",
    deck: "Sacar una carta",
    run: "Racha",
    bestRun: "Mejor racha",
    cleared: "¡Los tres picos despejados!",
    clearedBody: "No queda ni una carta. ¿Otra partida?",
    outTitle: "Sin movimientos",
    outBody: (n) => `${n === 1 ? "Queda 1 carta" : `Quedan ${n} cartas`} en los picos. Esta mano tiene solución: vuelve a intentarlo o deshaz unos movimientos.`,
    retry: "Repetir esta mano",
    cardsLeft: "Cartas restantes",
    peakBonus: "¡Pico!",
    hop: {
      start: "Una más o una menos, de cualquier palo. ¡Sube los tres picos!",
      nice: ["¡Salta, salta!", "¡Buena racha!", "¡Monte arriba!", "¡Bien!"],
      streak: (n) => `¡${n} seguidas! ¡Sigue!`,
      peak: "¡Una cima! Qué vistas desde aquí.",
      lastPeak: "¡Solo queda un pico!",
      out: "Vaya, no quedan movimientos.",
      lost: "Mmm, los picos ya no se pueden despejar desde aquí. Deshaz unos movimientos y prueba otro camino.",
      thinking: "Déjame ver…",
      covered: "Esa carta está tapada. Quita primero las dos cartas de encima.",
      noFit: (c, on) => `${c} no es una más ni una menos que ${on}.`,
      noStock: "El mazo está vacío.",
    },
    teach: {
      flips: (c, on, n) => `${c} va sobre ${on}, y al quitarla das la vuelta a ${n === 1 ? "una carta tapada" : `${n} cartas tapadas`}. Cartas nuevas, nuevas opciones.`,
      chain: (c, on, n) => `${c} va sobre ${on}, y ${n === 1 ? "detrás va 1 carta más" : `detrás van ${n} cartas más`} de las que ves. Cada carta de la racha suma más que la anterior.`,
      choose: (c, o, on) => `${c} y ${o} van sobre ${on}. Juega ${c}: en ese orden aún se despejan los tres picos.`,
      peak: (c, on) => `${c} va sobre ${on}, y es la cima de un pico: bonificación y un pico menos.`,
      lastPeak: (c) => `${c} es la última cima. ¡Juégala para ganar!`,
      wrap: (c, on) => `${c} va sobre ${on}: el rey y el as son vecinos.`,
      plain: (c, on) => `${c} está a uno de ${on}, así que puede ir. Juega todo lo que puedas antes de sacar.`,
      draw: (on) => `Nada va sobre ${on}. Saca una carta nueva del mazo (la racha vuelve a empezar).`,
      drawSave: (c) => `${c} encaja, pero jugarla ahora lleva a un callejón sin salida. Saca y guárdala para después.`,
    },
  },
  pt: {
    help: "Passe para o monte qualquer carta virada para cima que não tenha nada por cima, se ela for uma acima ou uma abaixo da carta do topo do monte. O naipe não importa. As cartas viram quando ficam livres. Limpe os três picos para ganhar.",
    rule: (w) => (w ? "O rei e o ás são vizinhos" : "O rei e o ás não são vizinhos"),
    moves: "Jogadas",
    undo: "Desfazer",
    deck: "Comprar uma carta",
    run: "Sequência",
    bestRun: "Melhor sequência",
    cleared: "Os três picos limpos!",
    clearedBody: "Não sobrou nenhuma carta. Outra mão?",
    outTitle: "Sem jogadas",
    outBody: (n) => `${n === 1 ? "Sobrou 1 carta" : `Sobraram ${n} cartas`} nos picos. Esta mão tem solução: tente de novo ou desfaça algumas jogadas.`,
    retry: "Jogar esta mão de novo",
    cardsLeft: "Cartas restantes",
    peakBonus: "Pico!",
    hop: {
      start: "Uma acima ou uma abaixo, qualquer naipe. Suba os três picos!",
      nice: ["Pula, pula!", "Bela sequência!", "Morro acima!", "Boa!"],
      streak: (n) => `${n} seguidas! Continua!`,
      peak: "Um cume! Que vista daqui.",
      lastPeak: "Só falta um pico!",
      out: "Ah não, acabaram as jogadas.",
      lost: "Hmm, daqui os picos não podem mais ser limpos. Desfaça algumas jogadas e tente outro caminho.",
      thinking: "Deixa eu ver…",
      covered: "Essa carta está coberta. Tire primeiro as duas cartas de cima.",
      noFit: (c, on) => `${c} não é uma acima nem uma abaixo de ${on}.`,
      noStock: "O monte de compra acabou.",
    },
    teach: {
      flips: (c, on, n) => `${c} vai sobre ${on}, e tirá-la vira ${n === 1 ? "uma carta fechada" : `${n} cartas fechadas`}. Cartas novas, novas chances.`,
      chain: (c, on, n) => `${c} vai sobre ${on}, e ${n === 1 ? "mais 1 carta aberta vem" : `mais ${n} cartas abertas vêm`} em seguida. Cada carta da sequência vale mais que a anterior.`,
      choose: (c, o, on) => `${c} e ${o} vão sobre ${on}. Jogue ${c}: nessa ordem ainda dá para limpar os três picos.`,
      peak: (c, on) => `${c} vai sobre ${on}, e é o cume de um pico: bônus e um pico a menos.`,
      lastPeak: (c) => `${c} é o último cume. Jogue para ganhar!`,
      wrap: (c, on) => `${c} vai sobre ${on}: o rei e o ás são vizinhos.`,
      plain: (c, on) => `${c} está a um de ${on}, então pode ir. Jogue tudo o que der antes de comprar.`,
      draw: (on) => `Nada vai sobre ${on}. Compre uma carta nova do monte (a sequência recomeça).`,
      drawSave: (c) => `${c} encaixa, mas jogá-la agora leva a um beco sem saída. Compre e guarde-a para depois.`,
    },
  },
  tr: {
    help: "Üstü açık ve üstünde kart olmayan herhangi bir kartı, açık destenin üstündeki karttan bir büyük ya da bir küçükse desteye at. Kart türü önemli değil. Kartlar üstleri açılınca döner. Kazanmak için üç tepeyi de temizle.",
    rule: (w) => (w ? "Papaz ile as komşudur" : "Papaz ile as komşu değildir"),
    moves: "Hamle",
    undo: "Geri al",
    deck: "Kart çek",
    run: "Seri",
    bestRun: "En iyi seri",
    cleared: "Üç tepe de temizlendi!",
    clearedBody: "Hiç kart kalmadı. Yeniden dağıtalım mı?",
    outTitle: "Hamle kalmadı",
    outBody: (n) => `Tepelerde ${n} kart kaldı. Bu dağıtım kazanılabilir: tekrar dene ya da birkaç hamle geri al.`,
    retry: "Bu dağıtımı tekrar oyna",
    cardsLeft: "Kalan kart",
    peakBonus: "Tepe!",
    hop: {
      start: "Bir büyük ya da bir küçük, tür fark etmez. Üç tepeye de tırman!",
      nice: ["Hop, hop, hop!", "Güzel seri!", "Yukarı!", "Güzel!"],
      streak: (n) => `Art arda ${n}! Devam!`,
      peak: "Bir zirve! Manzara harika.",
      lastPeak: "Tek tepe kaldı!",
      out: "Eyvah, hamle kalmadı.",
      lost: "Hmm, buradan tepeler artık temizlenemez. Birkaç hamle geri al ve başka yol dene.",
      thinking: "Bir bakayım…",
      covered: "O kartın üstü kapalı. Önce üstündeki iki kartı temizle.",
      noFit: (c, on) => `${c}, ${on} kartından bir büyük ya da bir küçük değil.`,
      noStock: "Deste bitti.",
    },
    teach: {
      flips: (c, on, n) => `${c}, ${on} üstüne gider ve onu alınca ${n === 1 ? "kapalı bir kart" : `kapalı ${n} kart`} açılır. Yeni kartlar, yeni şanslar.`,
      chain: (c, on, n) => `${c}, ${on} üstüne gider ve ardından açık ${n} kart daha gelir. Serideki her kart bir öncekinden fazla puan getirir.`,
      choose: (c, o, on) => `${c} da ${o} da ${on} üstüne gider. ${c} kartını oyna: bu sırayla üç tepe hâlâ temizlenebilir.`,
      peak: (c, on) => `${c}, ${on} üstüne gider ve bir tepenin zirvesi: bonus puan ve bir tepe eksik.`,
      lastPeak: (c) => `${c} son zirve. Kazanmak için oyna!`,
      wrap: (c, on) => `${c}, ${on} üstüne gider: papaz ile as komşudur.`,
      plain: (c, on) => `${c}, ${on} kartına bir uzakta, o yüzden gidebilir. Kart çekmeden önce oynayabildiğin her kartı oyna.`,
      draw: (on) => `${on} üstüne giden kart yok. Desteden yeni kart çek (serin yeniden başlar).`,
      drawSave: (c) => `${c} uyuyor ama şimdi oynarsan çıkmaza girersin. Kart çek, onu sonraya sakla.`,
    },
  },
  fr: {
    help: "Posez sur la défausse toute carte visible que rien ne recouvre si elle est d'un rang au-dessus ou en dessous de la carte du dessus. La couleur ne compte pas. Les cartes se retournent quand elles sont dégagées. Videz les trois pics pour gagner.",
    rule: (w) => (w ? "Le roi et l'as se suivent" : "Le roi et l'as ne se suivent pas"),
    moves: "Coups",
    undo: "Annuler",
    deck: "Tirer une carte",
    run: "Série",
    bestRun: "Meilleure série",
    cleared: "Les trois pics vidés !",
    clearedBody: "Plus une seule carte. On redonne ?",
    outTitle: "Plus de coups",
    outBody: (n) => `${n === 1 ? "Il reste 1 carte" : `Il reste ${n} cartes`} dans les pics. Cette donne est gagnable : réessayez, ou annulez quelques coups.`,
    retry: "Rejouer cette donne",
    cardsLeft: "Cartes restantes",
    peakBonus: "Pic !",
    hop: {
      start: "Un au-dessus ou un en dessous, toutes couleurs. Grimpez les trois pics !",
      nice: ["Hop, hop, hop !", "Belle série !", "Vers le sommet !", "Joli !"],
      streak: (n) => `${n} d'affilée ! Continuez !`,
      peak: "Un sommet ! Quelle vue d'ici.",
      lastPeak: "Plus qu'un pic !",
      out: "Oh non, plus de coups.",
      lost: "Hmm, les pics ne peuvent plus être vidés d'ici. Annulez quelques coups et essayez autrement.",
      thinking: "Je regarde…",
      covered: "Cette carte est recouverte. Dégagez d'abord les deux cartes au-dessus.",
      noFit: (c, on) => `${c} n'est ni juste au-dessus ni juste en dessous de ${on}.`,
      noStock: "La pioche est vide.",
    },
    teach: {
      flips: (c, on, n) => `${c} va sur ${on}, et la prendre retourne ${n === 1 ? "une carte cachée" : `${n} cartes cachées`}. De nouvelles cartes, de nouvelles chances.`,
      chain: (c, on, n) => `${c} va sur ${on}, et ${n === 1 ? "1 autre carte visible suit" : `${n} autres cartes visibles suivent`} d'affilée. Chaque carte d'une série rapporte plus que la précédente.`,
      choose: (c, o, on) => `${c} et ${o} vont toutes deux sur ${on}. Prenez ${c} : dans cet ordre, les trois pics restent gagnables.`,
      peak: (c, on) => `${c} va sur ${on}, et c'est un sommet : un bonus et un pic de moins.`,
      lastPeak: (c) => `${c} est le dernier sommet. Prenez-le pour gagner !`,
      wrap: (c, on) => `${c} va sur ${on} : le roi et l'as se suivent.`,
      plain: (c, on) => `${c} est à un rang de ${on}, donc elle peut partir. Jouez tout ce que vous pouvez avant de tirer.`,
      draw: (on) => `Rien ne va sur ${on}. Tirez une nouvelle carte de la pioche (la série repart de zéro).`,
      drawSave: (c) => `${c} convient, mais la jouer maintenant mène à une impasse. Tirez plutôt et gardez-la pour plus tard.`,
    },
  },
  de: {
    help: "Lege jede offene Karte, auf der nichts liegt, auf den Ablagestapel, wenn sie genau einen Rang höher oder niedriger ist als dessen oberste Karte. Die Farbe ist egal. Karten drehen sich um, sobald sie frei liegen. Räum alle drei Gipfel ab, um zu gewinnen.",
    rule: (w) => (w ? "König und Ass sind Nachbarn" : "König und Ass sind keine Nachbarn"),
    moves: "Züge",
    undo: "Zurück",
    deck: "Karte ziehen",
    run: "Serie",
    bestRun: "Beste Serie",
    cleared: "Alle drei Gipfel abgeräumt!",
    clearedBody: "Keine Karte mehr da. Neu geben?",
    outTitle: "Keine Züge mehr",
    outBody: (n) => `${n === 1 ? "1 Karte liegt" : `${n} Karten liegen`} noch auf den Gipfeln. Dieses Spiel ist lösbar: Versuch es nochmal oder nimm ein paar Züge zurück.`,
    retry: "Dieses Spiel nochmal",
    cardsLeft: "Karten übrig",
    peakBonus: "Gipfel!",
    hop: {
      start: "Einen höher oder einen niedriger, jede Farbe. Erklimm alle drei Gipfel!",
      nice: ["Hopp, hopp, hopp!", "Schöne Serie!", "Bergauf!", "Stark!"],
      streak: (n) => `${n} am Stück! Weiter!`,
      peak: "Ein Gipfel! Tolle Aussicht von hier.",
      lastPeak: "Nur noch ein Gipfel!",
      out: "Oh nein, keine Züge mehr.",
      lost: "Hmm, von hier aus lassen sich die Gipfel nicht mehr abräumen. Nimm ein paar Züge zurück und versuch einen anderen Weg.",
      thinking: "Ich schau mal…",
      covered: "Diese Karte ist verdeckt. Räum zuerst die zwei Karten darauf ab.",
      noFit: (c, on) => `${c} ist nicht einen Rang höher oder niedriger als ${on}.`,
      noStock: "Der Talon ist leer.",
    },
    teach: {
      flips: (c, on, n) => `${c} passt auf ${on}, und damit drehst du ${n === 1 ? "eine verdeckte Karte" : `${n} verdeckte Karten`} um. Neue Karten, neue Chancen.`,
      chain: (c, on, n) => `${c} passt auf ${on}, und danach ${n === 1 ? "folgt 1 weitere offene Karte" : `folgen ${n} weitere offene Karten`} am Stück. Jede Karte einer Serie bringt mehr als die vorige.`,
      choose: (c, o, on) => `${c} und ${o} passen beide auf ${on}. Nimm ${c}: In dieser Reihenfolge bleiben alle drei Gipfel lösbar.`,
      peak: (c, on) => `${c} passt auf ${on}, und es ist eine Gipfelkarte: Bonus und ein Gipfel weniger.`,
      lastPeak: (c) => `${c} ist die letzte Gipfelkarte. Spiel sie und du gewinnst!`,
      wrap: (c, on) => `${c} passt auf ${on}: König und Ass sind Nachbarn.`,
      plain: (c, on) => `${c} liegt einen Rang neben ${on}, also darf sie weg. Spiel alles, was geht, bevor du ziehst.`,
      draw: (on) => `Auf ${on} passt nichts. Zieh eine neue Karte vom Talon (die Serie beginnt neu).`,
      drawSave: (c) => `${c} passt, aber jetzt gespielt führt sie in eine Sackgasse. Zieh lieber und heb sie für später auf.`,
    },
  },
  it: {
    help: "Sposta sul mazzo di scarto qualsiasi carta scoperta che non ha altre carte sopra, se è di un valore più alta o più bassa della carta in cima. I semi non contano. Le carte si girano quando vengono liberate. Libera tutte e tre le cime per vincere.",
    rule: (w) => (w ? "Re e Assi sono vicini" : "Re e Assi non sono vicini"),
    moves: "Mosse",
    undo: "Annulla",
    deck: "Pesca una carta",
    run: "Serie",
    bestRun: "Serie migliore",
    cleared: "Tutte e tre le cime liberate!",
    clearedBody: "Non è rimasta nessuna carta. Rimescoli?",
    outTitle: "Mosse finite",
    outBody: (n) => `${n === 1 ? "Resta" : "Restano"} ${n} ${n === 1 ? "carta" : "carte"} nelle cime. Questa mano si può vincere: riprova, oppure annulla qualche mossa.`,
    retry: "Riprova questa mano",
    cardsLeft: "Carte rimaste",
    peakBonus: "Cima!",
    hop: {
      start: "Una in più o una in meno, qualsiasi seme. Scala tutte e tre le cime!",
      nice: ["Hop, hop, hop!", "Bella serie!", "Su per la montagna!", "Bene!"],
      streak: (n) => `${n} di fila! Continua così!`,
      peak: "Una cima! Da qui la vista è splendida.",
      lastPeak: "Manca solo una cima!",
      out: "Oh no, non ci sono più mosse.",
      lost: "Hmm, da qui le cime non si possono più liberare. Annulla qualche mossa e prova un’altra strada.",
      thinking: "Fammi guardare…",
      covered: "Quella carta è coperta. Libera prima le due carte che ha sopra.",
      noFit: (c, on) => `${c} non è di un valore più alta o più bassa di ${on}.`,
      noStock: "Il mazzo è vuoto.",
    },
    teach: {
      flips: (c, on, n) => `${c} va su ${on}, e prenderla ${n === 1 ? "gira una carta coperta" : `gira ${n} carte coperte`}. Carte nuove, nuove occasioni.`,
      chain: (c, on, n) => `${c} va su ${on}, e ${n === 1 ? "segue in fila un’altra carta scoperta" : `seguono in fila altre ${n} carte scoperte`}. Ogni carta di una serie vale più della precedente.`,
      choose: (c, o, on) => `${c} e ${o} vanno entrambe su ${on}. Prendi ${c}: è l’ordine che ti permette ancora di liberare tutte e tre le cime.`,
      peak: (c, on) => `${c} va su ${on}, ed è la cima di un picco: un bonus e un picco in meno.`,
      lastPeak: (c) => `${c} è l’ultima cima. Prendila e vinci!`,
      wrap: (c, on) => `${c} va su ${on}: Re e Assi sono vicini.`,
      plain: (c, on) => `${c} è a un passo da ${on}, quindi si può giocare. Gioca tutte le carte che puoi prima di pescare.`,
      draw: (on) => `Niente va su ${on}. Pesca una carta nuova dal mazzo (la tua serie riparte da capo).`,
      drawSave: (c) => `${c} va bene, ma giocarla adesso porta a un vicolo cieco. Pesca invece e tienila per dopo.`,
    },
  },
  pl: {
    help: "Przenieś na stos dowolną odkrytą kartę, której nic nie zakrywa, jeśli jest o jeden wyższa lub niższa od wierzchniej karty stosu. Kolory nie mają znaczenia. Karty odwracają się, gdy zostaną odsłonięte. Zdejmij wszystkie trzy szczyty, aby wygrać.",
    rule: (w) => (w ? "Król i as są sąsiadami" : "Król i as nie są sąsiadami"),
    moves: "Ruchy",
    undo: "Cofnij",
    deck: "Dobierz kartę",
    run: "Seria",
    bestRun: "Najlepsza seria",
    cleared: "Wszystkie trzy szczyty zdjęte!",
    clearedBody: "Nie ma już kart. Rozdać jeszcze raz?",
    outTitle: "Brak ruchów",
    outBody: (n) => `Kart w szczytach: ${n}. To rozdanie da się wygrać: spróbuj jeszcze raz albo cofnij kilka ruchów.`,
    retry: "Spróbuj to rozdanie jeszcze raz",
    cardsLeft: "Zostało kart",
    peakBonus: "Szczyt!",
    hop: {
      start: "O jeden wyżej albo niżej, dowolny kolor. Zdobądź wszystkie trzy szczyty!",
      nice: ["Hop, hop, hop!", "Niezła seria!", "Pod górę!", "Ładnie!"],
      streak: (n) => `${n} pod rząd! Tak trzymaj!`,
      peak: "Szczyt! Widok stąd jest świetny.",
      lastPeak: "Został tylko jeden szczyt!",
      out: "Ojej, koniec ruchów.",
      lost: "Hmm, stąd nie da się już zdjąć szczytów. Cofnij kilka ruchów i spróbuj inaczej.",
      thinking: "Zerknę…",
      covered: "Ta karta jest zakryta. Najpierw zdejmij dwie karty, które na niej leżą.",
      noFit: (c, on) => `${c} nie jest o jeden wyżej ani niżej niż ${on}.`,
      noStock: "Stos jest pusty.",
    },
    teach: {
      flips: (c, on, n) => `${c} pasuje do ${on}, a po jej zabraniu odkryjesz ${n === 1 ? "zakrytą kartę" : `zakryte karty (${n})`}. Nowe karty to nowe szanse.`,
      chain: (c, on, n) => `${c} pasuje do ${on}, a po niej pasują kolejne odkryte karty: ${n}. Każda karta w serii daje więcej punktów niż poprzednia.`,
      choose: (c, o, on) => `${c} i ${o} pasują do ${on}. Weź ${c}: tylko w tej kolejności da się jeszcze zdjąć wszystkie trzy szczyty.`,
      peak: (c, on) => `${c} pasuje do ${on} i jest szczytem: dostajesz bonus i jeden szczyt mniej.`,
      lastPeak: (c) => `${c} to ostatni szczyt. Weź ją i wygrywasz!`,
      wrap: (c, on) => `${c} pasuje do ${on}: król i as są sąsiadami.`,
      plain: (c, on) => `${c} różni się od ${on} o jeden, więc możesz ją zagrać. Zagraj każdą kartę, którą się da, zanim dobierzesz.`,
      draw: (on) => `Nic nie pasuje do ${on}. Dobierz nową kartę ze stosu (seria zacznie się od nowa).`,
      drawSave: (c) => `${c} pasuje, ale zagranie jej teraz prowadzi do ślepej uliczki. Lepiej dobierz i zachowaj ją na później.`,
    },
  },
};
