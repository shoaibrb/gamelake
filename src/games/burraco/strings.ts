import type { Locale } from "@/lib/i18n";

export type BurracoStrings = {
  us: string;
  them: string;
  goal: string;
  stock: string;
  discards: string;
  pozzetto: string;
  taken: string;
  sort: string;
  meldBtn: string;
  addBtn: string;
  discardBtn: string;
  takeBtn: string;
  drawBtn: string;
  quick: string;
  full: string;
  setupTitle: string;
  players2: string;
  players4: string;
  partnersBody: string;
  /** Seats 0–3: you, Pip (right), Hops (your partner), Shelly (left). */
  names: [string, string, string, string];
  ourMelds: string;
  theirMelds: string;
  teamPoz: (name: string) => string;
  waitingFor: (n: number) => string;
  we: string;
  they: string;
  setupBody: string;
  resume: string;
  yourDraw: string;
  yourPlay: string;
  hopsTurn: string;
  wild: string;
  clean: string;
  dirty: string;
  cleanFlag: string;
  dirtyFlag: string;
  yourMelds: string;
  hopsMelds: string;
  none: string;
  bad: string;
  mustUse: (c: string) => string;
  needBurraco: string;
  noTake: string;
  pickCards: string;
  previewNew: (n: number, pts: number) => string;
  previewAdd: (n: number, pts: number) => string;
  previewBurraco: (clean: boolean, bonus: number) => string;
  hopsDraws: string;
  hopsTakes: (n: number) => string;
  hopsMelds2: (n: number) => string;
  hopsBurraco: string;
  hopsPozzetto: string;
  hopsCloses: string;
  youPozzetto: string;
  handOver: (n: number) => string;
  closedBy: (who: string) => string;
  stockOut: string;
  rowMelds: string;
  rowBurraco: string;
  rowClose: string;
  rowHand: string;
  rowPozzetto: string;
  rowTotal: string;
  nextHand: string;
  hand: string;
  wins: string;
  theyWin: string;
  lessonTake: string;
  lessonDraw: string;
  lessonAttach: (c: string) => string;
  lessonMeld: string;
  lessonDiscard: (c: string) => string;
  help: string;
  cardAlt: (c: string) => string;
  joker: string;
};

export const burracoStrings: Record<Locale, BurracoStrings> = {
  en: {
    us: "You", them: "Hops", goal: "Goal", stock: "Deck", discards: "Discards", pozzetto: "Pozzetto", taken: "taken",
    sort: "Sort", meldBtn: "Lay down", addBtn: "Add to meld", discardBtn: "Discard", takeBtn: "Take pile", drawBtn: "Draw",
    quick: "Quick game (1005)", full: "Full game (2005)",
    setupTitle: "Burraco against Hops", setupBody: "Pick a length and deal in!",
    players2: "You vs Hops", players4: "Partners (2 vs 2)", partnersBody: "You and Hops play together against Shelly and Pip. Your team shares its melds and its pozzetto.",
    names: ["You", "Pip", "Hops", "Shelly"], ourMelds: "Your team's melds", theirMelds: "Their melds", teamPoz: (n) => `${n} takes the team's pozzetto.`, we: "We", they: "They", waitingFor: (n) => `Waiting for ${n} more…`,
    resume: "Welcome back. Your game is where you left it.",
    yourDraw: "Your turn: draw or take the pile", yourPlay: "Meld, then discard", hopsTurn: "Hops is playing…",
    wild: "Wild", clean: "clean", dirty: "dirty", cleanFlag: "Clean burraco +200", dirtyFlag: "Dirty burraco +100",
    yourMelds: "Your melds", hopsMelds: "Hops' melds", none: "No melds yet",
    bad: "That isn't a meld. Use 3+ cards: the same rank, or the same suit in a row (one wild at most).",
    mustUse: (c) => `Use the ${c} you picked up in a meld first.`,
    needBurraco: "You can only go out with a burraco on the table.",
    noTake: "You can't use the top discard, so you can't take the pile.",
    pickCards: "Tap cards in your hand to build a meld.",
    previewNew: (n, p) => `New meld of ${n} cards (+${p})`,
    previewAdd: (n, p) => `Adds ${n} to your meld (+${p})`,
    previewBurraco: (clean, b) => `${clean ? "Clean" : "Dirty"} burraco! +${b}`,
    hopsDraws: "Hops draws.", hopsTakes: (n) => `Hops takes the pile (${n} cards)!`, hopsMelds2: (n) => `Hops lays down ${n} card${n === 1 ? "" : "s"}.`,
    hopsBurraco: "Hops made a burraco!", hopsPozzetto: "Hops takes his pozzetto.", hopsCloses: "Hops goes out!",
    youPozzetto: "You take your pozzetto: 11 new cards.",
    handOver: (n) => `Hand ${n} is over`, closedBy: (w) => `${w} went out`, stockOut: "The deck ran out",
    rowMelds: "Cards in melds", rowBurraco: "Burracos", rowClose: "Going out", rowHand: "Cards left", rowPozzetto: "No pozzetto", rowTotal: "Hand total",
    nextHand: "Next hand", hand: "Hand",
    wins: "Hops wins!", theyWin: "They win!",
    lessonTake: "Take the pile: the top card fits a meld, and you get all those cards.",
    lessonDraw: "Draw from the deck: the pile doesn't help you yet.",
    lessonAttach: (c) => `Add the ${c} to the meld it extends: free points, no cards wasted.`,
    lessonMeld: "These cards make a meld. Lay them down!",
    lessonDiscard: (c) => `Throw the ${c}: it fits nothing in your hand and helps Hops the least.`,
    help: "Make melds (3+ cards of one rank, or one suit in a row), build a burraco of 7+ cards, take your pozzetto, then go out. First to the goal wins.",
    cardAlt: (c) => c, joker: "Joker",
  },
  es: {
    us: "Tú", them: "Hops", goal: "Meta", stock: "Mazo", discards: "Descartes", pozzetto: "Pozzetto", taken: "cogido",
    sort: "Ordenar", meldBtn: "Bajar", addBtn: "Añadir", discardBtn: "Descartar", takeBtn: "Coger pila", drawBtn: "Robar",
    quick: "Partida rápida (1005)", full: "Partida completa (2005)",
    setupTitle: "Burraco contra Hops", setupBody: "¡Elige la duración y a repartir!",
    players2: "Tú contra Hops", players4: "Parejas (2 contra 2)", partnersBody: "Tú y Hops jugáis juntos contra Shelly y Pip. Vuestro equipo comparte combinaciones y pozzetto.",
    names: ["Tú", "Pip", "Hops", "Shelly"], ourMelds: "Combinaciones de tu equipo", theirMelds: "Sus combinaciones", teamPoz: (n) => `${n} coge el pozzetto del equipo.`, we: "Nosotros", they: "Ellos", waitingFor: (n) => `Esperando a ${n} más…`,
    resume: "Bienvenido de nuevo. Tu partida sigue donde la dejaste.",
    yourDraw: "Tu turno: roba o coge la pila", yourPlay: "Baja combinaciones y descarta", hopsTurn: "Hops está jugando…",
    wild: "Comodín", clean: "limpio", dirty: "sucio", cleanFlag: "Burraco limpio +200", dirtyFlag: "Burraco sucio +100",
    yourMelds: "Tus combinaciones", hopsMelds: "Combinaciones de Hops", none: "Aún no hay combinaciones",
    bad: "Eso no es una combinación. Usa 3 o más cartas: mismo número, o mismo palo en escalera (un comodín como máximo).",
    mustUse: (c) => `Primero usa en una combinación la carta ${c} que cogiste.`,
    needBurraco: "Solo puedes cerrar con un burraco en la mesa.",
    noTake: "No puedes usar la carta de arriba, así que no puedes coger la pila.",
    pickCards: "Toca cartas de tu mano para formar una combinación.",
    previewNew: (n, p) => `Nueva combinación de ${n} cartas (+${p})`,
    previewAdd: (n, p) => `Añade ${n} a tu combinación (+${p})`,
    previewBurraco: (clean, b) => `¡Burraco ${clean ? "limpio" : "sucio"}! +${b}`,
    hopsDraws: "Hops roba.", hopsTakes: (n) => `¡Hops coge la pila (${n} cartas)!`, hopsMelds2: (n) => `Hops baja ${n} carta${n === 1 ? "" : "s"}.`,
    hopsBurraco: "¡Hops hizo un burraco!", hopsPozzetto: "Hops coge su pozzetto.", hopsCloses: "¡Hops cierra!",
    youPozzetto: "Coges tu pozzetto: 11 cartas nuevas.",
    handOver: (n) => `Termina la mano ${n}`, closedBy: (w) => (w === "Tú" ? "Cerraste" : w === "Nosotros" ? "Cerramos" : w === "Ellos" ? "Cerraron" : `${w} cerró`), stockOut: "Se acabó el mazo",
    rowMelds: "Cartas bajadas", rowBurraco: "Burracos", rowClose: "Cierre", rowHand: "Cartas en mano", rowPozzetto: "Sin pozzetto", rowTotal: "Total de la mano",
    nextHand: "Siguiente mano", hand: "Mano",
    wins: "¡Gana Hops!", theyWin: "¡Ganan ellos!",
    lessonTake: "Coge la pila: la carta de arriba encaja en una combinación y te llevas todas esas cartas.",
    lessonDraw: "Roba del mazo: la pila aún no te sirve.",
    lessonAttach: (c) => `Añade la carta ${c} a la combinación que alarga: puntos gratis sin gastar cartas.`,
    lessonMeld: "Estas cartas forman una combinación. ¡Bájalas!",
    lessonDiscard: (c) => `Tira la carta ${c}: no encaja con nada de tu mano y ayuda lo menos posible a Hops.`,
    help: "Forma combinaciones (3 o más cartas del mismo número, o del mismo palo en escalera), haz un burraco de 7 o más cartas, coge tu pozzetto y cierra. Gana quien llegue primero a la meta.",
    cardAlt: (c) => c, joker: "Comodín",
  },
  pt: {
    us: "Você", them: "Hops", goal: "Meta", stock: "Monte", discards: "Descartes", pozzetto: "Morto", taken: "pego",
    sort: "Ordenar", meldBtn: "Baixar", addBtn: "Juntar", discardBtn: "Descartar", takeBtn: "Pegar pilha", drawBtn: "Comprar",
    quick: "Partida rápida (1005)", full: "Partida completa (2005)",
    setupTitle: "Buraco contra o Hops", setupBody: "Escolha a duração e vamos dar as cartas!",
    players2: "Você contra o Hops", players4: "Duplas (2 contra 2)", partnersBody: "Você e o Hops jogam juntos contra a Shelly e o Pip. A dupla divide os jogos e o morto.",
    names: ["Você", "Pip", "Hops", "Shelly"], ourMelds: "Jogos da sua dupla", theirMelds: "Jogos deles", teamPoz: (n) => `${n} pega o morto da dupla.`, we: "Nós", they: "Eles", waitingFor: (n) => `Esperando mais ${n}…`,
    resume: "Bem-vindo de volta. Seu jogo está onde você parou.",
    yourDraw: "Sua vez: compre ou pegue a pilha", yourPlay: "Baixe jogos e descarte", hopsTurn: "Hops está jogando…",
    wild: "Coringa", clean: "limpa", dirty: "suja", cleanFlag: "Canastra limpa +200", dirtyFlag: "Canastra suja +100",
    yourMelds: "Seus jogos", hopsMelds: "Jogos do Hops", none: "Nenhum jogo ainda",
    bad: "Isso não é um jogo. Use 3 ou mais cartas: mesmo número, ou mesmo naipe em sequência (no máximo um coringa).",
    mustUse: (c) => `Primeiro use em um jogo a carta ${c} que você pegou.`,
    needBurraco: "Você só pode bater com uma canastra na mesa.",
    noTake: "Você não consegue usar a carta de cima, então não pode pegar a pilha.",
    pickCards: "Toque nas cartas da mão para montar um jogo.",
    previewNew: (n, p) => `Novo jogo de ${n} cartas (+${p})`,
    previewAdd: (n, p) => `Junta ${n} ao seu jogo (+${p})`,
    previewBurraco: (clean, b) => `Canastra ${clean ? "limpa" : "suja"}! +${b}`,
    hopsDraws: "Hops compra.", hopsTakes: (n) => `Hops pega a pilha (${n} cartas)!`, hopsMelds2: (n) => `Hops baixa ${n} carta${n === 1 ? "" : "s"}.`,
    hopsBurraco: "Hops fez uma canastra!", hopsPozzetto: "Hops pega o morto.", hopsCloses: "Hops bateu!",
    youPozzetto: "Você pega seu morto: 11 cartas novas.",
    handOver: (n) => `A mão ${n} acabou`, closedBy: (w) => `${w} bateu`, stockOut: "O monte acabou",
    rowMelds: "Cartas baixadas", rowBurraco: "Canastras", rowClose: "Batida", rowHand: "Cartas na mão", rowPozzetto: "Sem morto", rowTotal: "Total da mão",
    nextHand: "Próxima mão", hand: "Mão",
    wins: "O Hops venceu!", theyWin: "Eles venceram!",
    lessonTake: "Pegue a pilha: a carta de cima encaixa em um jogo e você leva todas aquelas cartas.",
    lessonDraw: "Compre do monte: a pilha ainda não ajuda.",
    lessonAttach: (c) => `Junte a carta ${c} ao jogo que ela aumenta: pontos de graça sem gastar cartas.`,
    lessonMeld: "Estas cartas formam um jogo. Baixe!",
    lessonDiscard: (c) => `Descarte a carta ${c}: não combina com nada da sua mão e é a que menos ajuda o Hops.`,
    help: "Monte jogos (3+ cartas do mesmo número, ou do mesmo naipe em sequência), faça uma canastra de 7+ cartas, pegue o morto e bata. Vence quem chegar primeiro à meta.",
    cardAlt: (c) => c, joker: "Coringa",
  },
  tr: {
    us: "Sen", them: "Hops", goal: "Hedef", stock: "Deste", discards: "Atılanlar", pozzetto: "Pozzetto", taken: "alındı",
    sort: "Sırala", meldBtn: "Aç", addBtn: "Ekle", discardBtn: "At", takeBtn: "Yığını al", drawBtn: "Çek",
    quick: "Hızlı oyun (1005)", full: "Tam oyun (2005)",
    setupTitle: "Hops'a karşı Burraco", setupBody: "Süreyi seç, kartlar dağıtılsın!",
    players2: "Hops'a karşı", players4: "Eşli (2'ye 2)", partnersBody: "Sen ve Hops birlikte Shelly ve Pip'e karşı oynarsınız. Takımınız açılan perleri ve pozzetto'yu paylaşır.",
    names: ["Sen", "Pip", "Hops", "Shelly"], ourMelds: "Takımının perleri", theirMelds: "Onların perleri", teamPoz: (n) => `${n} takımın pozzetto'sunu alıyor.`, we: "Biz", they: "Onlar", waitingFor: (n) => `${n} kişi daha bekleniyor…`,
    resume: "Tekrar hoş geldin. Oyunun kaldığın yerde.",
    yourDraw: "Sıra sende: çek ya da yığını al", yourPlay: "Per aç, sonra at", hopsTurn: "Hops oynuyor…",
    wild: "Joker", clean: "temiz", dirty: "kirli", cleanFlag: "Temiz burraco +200", dirtyFlag: "Kirli burraco +100",
    yourMelds: "Senin perlerin", hopsMelds: "Hops'un perleri", none: "Henüz per yok",
    bad: "Bu bir per değil. 3 veya daha çok kart kullan: aynı sayı ya da aynı renkten ardışık kartlar (en fazla bir joker).",
    mustUse: (c) => `Önce aldığın ${c} kartını bir perde kullan.`,
    needBurraco: "Sadece masada bir burraco varsa bitirebilirsin.",
    noTake: "Üstteki kartı kullanamıyorsun, bu yüzden yığını alamazsın.",
    pickCards: "Per yapmak için elindeki kartlara dokun.",
    previewNew: (n, p) => `${n} kartlık yeni per (+${p})`,
    previewAdd: (n, p) => `Perine ${n} kart ekler (+${p})`,
    previewBurraco: (clean, b) => `${clean ? "Temiz" : "Kirli"} burraco! +${b}`,
    hopsDraws: "Hops çekiyor.", hopsTakes: (n) => `Hops yığını aldı (${n} kart)!`, hopsMelds2: (n) => `Hops ${n} kart açtı.`,
    hopsBurraco: "Hops burraco yaptı!", hopsPozzetto: "Hops pozzettosunu alıyor.", hopsCloses: "Hops bitirdi!",
    youPozzetto: "Pozzettonu aldın: 11 yeni kart.",
    handOver: (n) => `${n}. el bitti`, closedBy: (w) => (w === "Sen" ? "Sen bitirdin" : w === "Biz" ? "Biz bitirdik" : `${w} bitirdi`), stockOut: "Deste bitti",
    rowMelds: "Perlerdeki kartlar", rowBurraco: "Burracolar", rowClose: "Bitirme", rowHand: "Elde kalan", rowPozzetto: "Pozzetto yok", rowTotal: "El toplamı",
    nextHand: "Sonraki el", hand: "El",
    wins: "Hops kazandı!", theyWin: "Onlar kazandı!",
    lessonTake: "Yığını al: üstteki kart bir pere uyuyor ve o kartların hepsini alıyorsun.",
    lessonDraw: "Desteden çek: yığın şimdilik işine yaramıyor.",
    lessonAttach: (c) => `${c} kartını uzattığı pere ekle: kart harcamadan bedava puan.`,
    lessonMeld: "Bu kartlar bir per oluşturuyor. Aç!",
    lessonDiscard: (c) => `${c} kartını at: elindeki hiçbir şeye uymuyor ve Hops'a en az yardım ediyor.`,
    help: "Per aç (aynı sayıdan 3+ kart ya da aynı renkten ardışık kartlar), 7+ kartlık burraco yap, pozzettonu al ve bitir. Hedefe ilk ulaşan kazanır.",
    cardAlt: (c) => c, joker: "Joker",
  },
  fr: {
    us: "Vous", them: "Hops", goal: "Objectif", stock: "Pioche", discards: "Défausse", pozzetto: "Pozzetto", taken: "pris",
    sort: "Trier", meldBtn: "Poser", addBtn: "Ajouter", discardBtn: "Défausser", takeBtn: "Prendre la pile", drawBtn: "Piocher",
    quick: "Partie rapide (1005)", full: "Partie complète (2005)",
    setupTitle: "Burraco contre Hops", setupBody: "Choisissez la durée et on distribue !",
    players2: "Vous contre Hops", players4: "Par équipes (2 contre 2)", partnersBody: "Hops et vous, vous jouez ensemble contre Shelly et Pip. Votre équipe partage ses combinaisons et son pozzetto.",
    names: ["Vous", "Pip", "Hops", "Shelly"], ourMelds: "Combinaisons de votre équipe", theirMelds: "Leurs combinaisons", teamPoz: (n) => `${n} prend le pozzetto de l'équipe.`, we: "Nous", they: "Eux", waitingFor: (n) => `Encore ${n} à attendre…`,
    resume: "Content de vous revoir. Votre partie est là où vous l'avez laissée.",
    yourDraw: "À vous : piochez ou prenez la pile", yourPlay: "Posez des combinaisons puis défaussez", hopsTurn: "Hops joue…",
    wild: "Joker", clean: "propre", dirty: "sale", cleanFlag: "Burraco propre +200", dirtyFlag: "Burraco sale +100",
    yourMelds: "Vos combinaisons", hopsMelds: "Combinaisons de Hops", none: "Pas encore de combinaison",
    bad: "Ce n'est pas une combinaison. Utilisez 3 cartes ou plus : même valeur, ou même couleur à la suite (un joker au maximum).",
    mustUse: (c) => `Utilisez d'abord dans une combinaison la carte ${c} que vous avez prise.`,
    needBurraco: "Vous ne pouvez fermer qu'avec un burraco sur la table.",
    noTake: "Vous ne pouvez pas utiliser la carte du dessus, donc vous ne pouvez pas prendre la pile.",
    pickCards: "Touchez des cartes de votre main pour former une combinaison.",
    previewNew: (n, p) => `Nouvelle combinaison de ${n} cartes (+${p})`,
    previewAdd: (n, p) => `Ajoute ${n} à votre combinaison (+${p})`,
    previewBurraco: (clean, b) => `Burraco ${clean ? "propre" : "sale"} ! +${b}`,
    hopsDraws: "Hops pioche.", hopsTakes: (n) => `Hops prend la pile (${n} cartes) !`, hopsMelds2: (n) => `Hops pose ${n} carte${n === 1 ? "" : "s"}.`,
    hopsBurraco: "Hops a fait un burraco !", hopsPozzetto: "Hops prend son pozzetto.", hopsCloses: "Hops ferme !",
    youPozzetto: "Vous prenez votre pozzetto : 11 nouvelles cartes.",
    handOver: (n) => `La manche ${n} est finie`, closedBy: (w) => (w === "Vous" ? "Vous avez fermé" : w === "Nous" ? "Nous avons fermé" : w === "Eux" ? "Ils ont fermé" : `${w} a fermé`), stockOut: "La pioche est vide",
    rowMelds: "Cartes posées", rowBurraco: "Burracos", rowClose: "Fermeture", rowHand: "Cartes restantes", rowPozzetto: "Pas de pozzetto", rowTotal: "Total de la manche",
    nextHand: "Manche suivante", hand: "Manche",
    wins: "Hops gagne !", theyWin: "Ils gagnent !",
    lessonTake: "Prenez la pile : la carte du dessus va dans une combinaison et vous gagnez toutes ces cartes.",
    lessonDraw: "Piochez : la pile ne vous aide pas encore.",
    lessonAttach: (c) => `Ajoutez la carte ${c} à la combinaison qu'elle prolonge : des points gratuits sans gaspiller de carte.`,
    lessonMeld: "Ces cartes forment une combinaison. Posez-les !",
    lessonDiscard: (c) => `Défaussez la carte ${c} : elle ne va avec rien dans votre main et c'est elle qui aide le moins Hops.`,
    help: "Formez des combinaisons (3 cartes ou plus de même valeur, ou de même couleur à la suite), faites un burraco de 7 cartes ou plus, prenez votre pozzetto puis fermez. Le premier à l'objectif gagne.",
    cardAlt: (c) => c, joker: "Joker",
  },
  de: {
    us: "Du", them: "Hops", goal: "Ziel", stock: "Stapel", discards: "Ablage", pozzetto: "Pozzetto", taken: "genommen",
    sort: "Sortieren", meldBtn: "Auslegen", addBtn: "Anlegen", discardBtn: "Abwerfen", takeBtn: "Ablage nehmen", drawBtn: "Ziehen",
    quick: "Kurzes Spiel (1005)", full: "Volles Spiel (2005)",
    setupTitle: "Burraco gegen Hops", setupBody: "Wähle die Länge und los geht's!",
    players2: "Du gegen Hops", players4: "Als Paar (2 gegen 2)", partnersBody: "Du und Hops spielt zusammen gegen Shelly und Pip. Euer Team teilt Kombinationen und Pozzetto.",
    names: ["Du", "Pip", "Hops", "Shelly"], ourMelds: "Kombinationen deines Teams", theirMelds: "Ihre Kombinationen", teamPoz: (n) => `${n} nimmt das Pozzetto des Teams.`, we: "Wir", they: "Sie", waitingFor: (n) => `Warte auf ${n} weitere…`,
    resume: "Willkommen zurück. Dein Spiel steht, wo du es verlassen hast.",
    yourDraw: "Du bist dran: ziehen oder Ablage nehmen", yourPlay: "Auslegen, dann abwerfen", hopsTurn: "Hops spielt…",
    wild: "Joker", clean: "sauber", dirty: "unsauber", cleanFlag: "Sauberer Burraco +200", dirtyFlag: "Unsauberer Burraco +100",
    yourMelds: "Deine Kombinationen", hopsMelds: "Hops' Kombinationen", none: "Noch keine Kombinationen",
    bad: "Das ist keine gültige Kombination. Nimm 3 oder mehr Karten: gleicher Wert oder gleiche Farbe in Folge (höchstens ein Joker).",
    mustUse: (c) => `Lege zuerst die aufgenommene Karte ${c} in einer Kombination aus.`,
    needBurraco: "Du kannst nur mit einem Burraco auf dem Tisch beenden.",
    noTake: "Die oberste Karte passt nirgends, du kannst die Ablage nicht nehmen.",
    pickCards: "Tippe Karten deiner Hand an, um eine Kombination zu bilden.",
    previewNew: (n, p) => `Neue Kombination mit ${n} Karten (+${p})`,
    previewAdd: (n, p) => `Legt ${n} an deine Kombination an (+${p})`,
    previewBurraco: (clean, b) => `${clean ? "Sauberer" : "Unsauberer"} Burraco! +${b}`,
    hopsDraws: "Hops zieht.", hopsTakes: (n) => `Hops nimmt die Ablage (${n} Karten)!`, hopsMelds2: (n) => `Hops legt ${n} Karte${n === 1 ? "" : "n"} aus.`,
    hopsBurraco: "Hops hat einen Burraco!", hopsPozzetto: "Hops nimmt sein Pozzetto.", hopsCloses: "Hops geht raus!",
    youPozzetto: "Du nimmst dein Pozzetto: 11 neue Karten.",
    handOver: (n) => `Runde ${n} ist vorbei`, closedBy: (w) => `${w} ${w === "Du" ? "bist" : w === "Wir" || w === "Sie" ? "sind" : "ist"} rausgegangen`, stockOut: "Der Stapel ist leer",
    rowMelds: "Ausgelegte Karten", rowBurraco: "Burracos", rowClose: "Rausgehen", rowHand: "Restkarten", rowPozzetto: "Kein Pozzetto", rowTotal: "Rundensumme",
    nextHand: "Nächste Runde", hand: "Runde",
    wins: "Hops gewinnt!", theyWin: "Sie gewinnen!",
    lessonTake: "Nimm die Ablage: die oberste Karte passt in eine Kombination und du bekommst alle Karten.",
    lessonDraw: "Zieh vom Stapel: die Ablage hilft dir noch nicht.",
    lessonAttach: (c) => `Leg die Karte ${c} an die Kombination an, die sie verlängert: freie Punkte ohne Kartenverlust.`,
    lessonMeld: "Diese Karten bilden eine Kombination. Leg sie aus!",
    lessonDiscard: (c) => `Wirf die Karte ${c} ab: sie passt zu nichts in deiner Hand und hilft Hops am wenigsten.`,
    help: "Bilde Kombinationen (3+ Karten gleichen Werts oder gleicher Farbe in Folge), baue einen Burraco aus 7+ Karten, nimm dein Pozzetto und geh raus. Wer zuerst das Ziel erreicht, gewinnt.",
    cardAlt: (c) => c, joker: "Joker",
  },
  pl: {
    us: "Ty", them: "Hops", goal: "Cel", stock: "Talia", discards: "Odrzucone", pozzetto: "Pozzetto", taken: "wzięte",
    sort: "Sortuj", meldBtn: "Wyłóż", addBtn: "Dołóż", discardBtn: "Odrzuć", takeBtn: "Weź stos", drawBtn: "Dobierz",
    quick: "Szybka gra (1005)", full: "Pełna gra (2005)",
    setupTitle: "Burraco z Hopsem", setupBody: "Wybierz długość i rozdajemy!",
    players2: "Ty przeciw Hopsowi", players4: "W parach (2 na 2)", partnersBody: "Ty i Hops gracie razem przeciwko Shelly i Pipowi. Wasza drużyna dzieli układy i pozzetto.",
    names: ["Ty", "Pip", "Hops", "Shelly"], ourMelds: "Układy twojej drużyny", theirMelds: "Ich układy", teamPoz: (n) => `${n} bierze pozzetto drużyny.`, we: "My", they: "Oni", waitingFor: (n) => `Czekamy jeszcze na: ${n}…`,
    resume: "Witaj z powrotem. Twoja gra czeka tam, gdzie stanęła.",
    yourDraw: "Twój ruch: dobierz albo weź stos", yourPlay: "Wyłóż układy, potem odrzuć", hopsTurn: "Hops gra…",
    wild: "Dzika", clean: "czysty", dirty: "brudny", cleanFlag: "Czysty burraco +200", dirtyFlag: "Brudny burraco +100",
    yourMelds: "Twoje układy", hopsMelds: "Układy Hopsa", none: "Brak układów",
    bad: "To nie jest układ. Użyj 3 lub więcej kart: ta sama wartość albo ten sam kolor po kolei (najwyżej jedna dzika).",
    mustUse: (c) => `Najpierw użyj w układzie wziętej karty ${c}.`,
    needBurraco: "Możesz skończyć tylko z burraco na stole.",
    noTake: "Nie możesz użyć wierzchniej karty, więc nie weźmiesz stosu.",
    pickCards: "Dotknij kart w ręce, aby ułożyć układ.",
    previewNew: (n, p) => `Nowy układ z ${n} kart (+${p})`,
    previewAdd: (n, p) => `Dokłada ${n} do układu (+${p})`,
    previewBurraco: (clean, b) => `${clean ? "Czysty" : "Brudny"} burraco! +${b}`,
    hopsDraws: "Hops dobiera.", hopsTakes: (n) => `Hops bierze stos (kart: ${n})!`, hopsMelds2: (n) => `Hops wykłada kart: ${n}.`,
    hopsBurraco: "Hops zrobił burraco!", hopsPozzetto: "Hops bierze pozzetto.", hopsCloses: "Hops kończy!",
    youPozzetto: "Bierzesz pozzetto: 11 nowych kart.",
    handOver: (n) => `Rozdanie ${n} skończone`, closedBy: (w) => (w === "Ty" ? "Kończysz rozdanie" : w === "My" ? "Kończymy rozdanie" : w === "Oni" ? "Kończą rozdanie" : `${w} kończy rozdanie`), stockOut: "Talia się skończyła",
    rowMelds: "Karty w układach", rowBurraco: "Burraco", rowClose: "Zamknięcie", rowHand: "Karty w ręce", rowPozzetto: "Brak pozzetto", rowTotal: "Suma rozdania",
    nextHand: "Następne rozdanie", hand: "Rozdanie",
    wins: "Hops wygrywa!", theyWin: "Wygrywają oni!",
    lessonTake: "Weź stos: wierzchnia karta pasuje do układu, a dostajesz wszystkie te karty.",
    lessonDraw: "Dobierz z talii: stos jeszcze ci nie pomoże.",
    lessonAttach: (c) => `Dołóż kartę ${c} do układu, który wydłuża: darmowe punkty bez tracenia kart.`,
    lessonMeld: "Te karty tworzą układ. Wyłóż je!",
    lessonDiscard: (c) => `Odrzuć kartę ${c}: nie pasuje do niczego w ręce i najmniej pomaga Hopsowi.`,
    help: "Wykładaj układy (3+ karty tej samej wartości albo jednego koloru po kolei), zrób burraco z 7+ kart, weź pozzetto i skończ. Wygrywa pierwszy, kto osiągnie cel.",
    cardAlt: (c) => c, joker: "Joker",
  },
  it: {
    us: "Tu", them: "Hops", goal: "Obiettivo", stock: "Mazzo", discards: "Scarti", pozzetto: "Pozzetto", taken: "preso",
    sort: "Ordina", meldBtn: "Cala", addBtn: "Attacca", discardBtn: "Scarta", takeBtn: "Prendi gli scarti", drawBtn: "Pesca",
    quick: "Partita veloce (1005)", full: "Partita completa (2005)",
    setupTitle: "Burraco contro Hops", setupBody: "Scegli la durata e si distribuisce!",
    players2: "Tu contro Hops", players4: "A coppie (2 contro 2)", partnersBody: "Tu e Hops giocate insieme contro Shelly e Pip. La vostra coppia condivide le combinazioni e il pozzetto.",
    names: ["Tu", "Pip", "Hops", "Shelly"], ourMelds: "Le combinazioni della coppia", theirMelds: "Le loro combinazioni", teamPoz: (n) => `${n} prende il pozzetto della coppia.`, we: "Noi", they: "Loro", waitingFor: (n) => `In attesa di altri ${n}…`,
    resume: "Bentornato. La tua partita è dove l'avevi lasciata.",
    yourDraw: "Tocca a te: pesca o prendi gli scarti", yourPlay: "Cala le combinazioni, poi scarta", hopsTurn: "Hops sta giocando…",
    wild: "Jolly", clean: "pulito", dirty: "sporco", cleanFlag: "Burraco pulito +200", dirtyFlag: "Burraco sporco +100",
    yourMelds: "Le tue combinazioni", hopsMelds: "Combinazioni di Hops", none: "Ancora nessuna combinazione",
    bad: "Questa non è una combinazione. Usa 3 o più carte: stesso valore, oppure stesso seme in scala (al massimo una matta).",
    mustUse: (c) => `Prima usa in una combinazione la carta ${c} che hai preso.`,
    needBurraco: "Puoi chiudere solo con un burraco sul tavolo.",
    noTake: "Non puoi usare la carta in cima, quindi non puoi prendere gli scarti.",
    pickCards: "Tocca le carte della tua mano per formare una combinazione.",
    previewNew: (n, p) => `Nuova combinazione di ${n} carte (+${p})`,
    previewAdd: (n, p) => `Attacca ${n} alla tua combinazione (+${p})`,
    previewBurraco: (clean, b) => `Burraco ${clean ? "pulito" : "sporco"}! +${b}`,
    hopsDraws: "Hops pesca.", hopsTakes: (n) => `Hops prende gli scarti (${n} carte)!`, hopsMelds2: (n) => `Hops cala ${n} cart${n === 1 ? "a" : "e"}.`,
    hopsBurraco: "Hops ha fatto un burraco!", hopsPozzetto: "Hops prende il pozzetto.", hopsCloses: "Hops chiude!",
    youPozzetto: "Prendi il tuo pozzetto: 11 carte nuove.",
    handOver: (n) => `La mano ${n} è finita`, closedBy: (w) => `${w} ha chiuso`, stockOut: "Il mazzo è finito",
    rowMelds: "Carte calate", rowBurraco: "Burraco", rowClose: "Chiusura", rowHand: "Carte rimaste", rowPozzetto: "Senza pozzetto", rowTotal: "Totale della mano",
    nextHand: "Mano successiva", hand: "Mano",
    wins: "Vince Hops!", theyWin: "Vincono loro!",
    lessonTake: "Prendi gli scarti: la carta in cima entra in una combinazione e ti porti via tutte quelle carte.",
    lessonDraw: "Pesca dal mazzo: gli scarti per ora non ti servono.",
    lessonAttach: (c) => `Attacca la carta ${c} alla combinazione che allunga: punti gratis senza sprecare carte.`,
    lessonMeld: "Queste carte formano una combinazione. Calale!",
    lessonDiscard: (c) => `Scarta la carta ${c}: non si lega a niente nella tua mano e aiuta il meno possibile Hops.`,
    help: "Forma combinazioni (3 o più carte dello stesso valore, oppure dello stesso seme in scala), fai un burraco di 7 o più carte, prendi il pozzetto e chiudi. Vince chi arriva per primo all'obiettivo.",
    cardAlt: (c) => c, joker: "Jolly",
  },
  nl: {
    us: "Jij", them: "Hops", goal: "Doel", stock: "Stapel", discards: "Aflegstapel", pozzetto: "Pozzetto", taken: "gepakt",
    sort: "Sorteer", meldBtn: "Leg neer", addBtn: "Bijleggen", discardBtn: "Afleggen", takeBtn: "Pak stapel", drawBtn: "Trek",
    quick: "Snel spel (1005)", full: "Volledig spel (2005)",
    setupTitle: "Burraco tegen Hops", setupBody: "Kies een lengte en deel de kaarten uit!",
    players2: "Jij tegen Hops", players4: "Partners (2 tegen 2)", partnersBody: "Jij en Hops spelen samen tegen Shelly en Pip. Jullie team deelt de combinaties en de pozzetto.",
    names: ["Jij", "Pip", "Hops", "Shelly"], ourMelds: "Combinaties van jullie team", theirMelds: "Hun combinaties", teamPoz: (n) => `${n} pakt de pozzetto van het team.`, we: "Wij", they: "Zij", waitingFor: (n) => `Wachten op nog ${n}…`,
    resume: "Welkom terug. Je spel staat nog precies zoals je het liet.",
    yourDraw: "Jouw beurt: trek een kaart of pak de stapel", yourPlay: "Leg combinaties neer en leg dan af", hopsTurn: "Hops speelt…",
    wild: "Wild", clean: "zuiver", dirty: "onzuiver", cleanFlag: "Zuivere burraco +200", dirtyFlag: "Onzuivere burraco +100",
    yourMelds: "Jouw combinaties", hopsMelds: "Combinaties van Hops", none: "Nog geen combinaties",
    bad: "Dat is geen combinatie. Gebruik 3+ kaarten: dezelfde waarde, of dezelfde soort op volgorde (maximaal één wild).",
    mustUse: (c) => `Gebruik eerst de ${c} die je hebt opgepakt in een combinatie.`,
    needBurraco: "Je kunt alleen uitgaan met een burraco op tafel.",
    noTake: "Je kunt de bovenste kaart niet gebruiken, dus je mag de stapel niet pakken.",
    pickCards: "Tik op kaarten in je hand om een combinatie te maken.",
    previewNew: (n, p) => `Nieuwe combinatie van ${n} kaarten (+${p})`,
    previewAdd: (n, p) => `Voegt ${n} toe aan je combinatie (+${p})`,
    previewBurraco: (clean, b) => `${clean ? "Zuivere" : "Onzuivere"} burraco! +${b}`,
    hopsDraws: "Hops trekt een kaart.", hopsTakes: (n) => `Hops pakt de stapel (${n} kaarten)!`, hopsMelds2: (n) => `Hops legt ${n} ${n === 1 ? "kaart" : "kaarten"} neer.`,
    hopsBurraco: "Hops heeft een burraco gemaakt!", hopsPozzetto: "Hops pakt de pozzetto.", hopsCloses: "Hops gaat uit!",
    youPozzetto: "Je pakt je pozzetto: 11 nieuwe kaarten.",
    handOver: (n) => `Ronde ${n} is voorbij`, closedBy: (w) => `${w} ging uit`, stockOut: "De stapel is op",
    rowMelds: "Kaarten in combinaties", rowBurraco: "Burraco's", rowClose: "Uitgaan", rowHand: "Kaarten over", rowPozzetto: "Geen pozzetto", rowTotal: "Totaal ronde",
    nextHand: "Volgende ronde", hand: "Ronde",
    wins: "Hops wint!", theyWin: "Zij winnen!",
    lessonTake: "Pak de stapel: de bovenste kaart past in een combinatie en je krijgt al die kaarten erbij.",
    lessonDraw: "Trek van de stapel: de aflegstapel helpt je nog niet.",
    lessonAttach: (c) => `Leg de ${c} bij de combinatie die hij verlengt: gratis punten, geen kaart verspild.`,
    lessonMeld: "Deze kaarten vormen een combinatie. Leg ze neer!",
    lessonDiscard: (c) => `Leg de ${c} af: hij past nergens in je hand en helpt Hops het minst.`,
    help: "Maak combinaties (3+ kaarten van dezelfde waarde, of één soort op volgorde), bouw een burraco van 7+ kaarten, pak je pozzetto en ga dan uit. Wie als eerste het doel haalt, wint.",
    cardAlt: (c) => c, joker: "Joker",
  },
  sv: {
    us: "Du", them: "Hops", goal: "Mål", stock: "Talong", discards: "Slänghög", pozzetto: "Pozzetto", taken: "tagen",
    sort: "Sortera", meldBtn: "Lägg ut", addBtn: "Lägg till", discardBtn: "Kasta", takeBtn: "Ta högen", drawBtn: "Dra",
    quick: "Snabbspel (1005)", full: "Helt spel (2005)",
    setupTitle: "Burraco mot Hops", setupBody: "Välj längd och dela ut!",
    players2: "Du mot Hops", players4: "Lag (2 mot 2)", partnersBody: "Du och Hops spelar tillsammans mot Shelly och Pip. Ert lag delar på kombinationer och pozzetto.",
    names: ["Du", "Pip", "Hops", "Shelly"], ourMelds: "Lagets kombinationer", theirMelds: "Deras kombinationer", teamPoz: (n) => `${n} tar lagets pozzetto.`, we: "Vi", they: "De", waitingFor: (n) => `Väntar på ${n} till…`,
    resume: "Välkommen tillbaka. Ditt spel är kvar där du lämnade det.",
    yourDraw: "Din tur: dra eller ta högen", yourPlay: "Lägg ut och kasta", hopsTurn: "Hops spelar…",
    wild: "Joker", clean: "ren", dirty: "oren", cleanFlag: "Ren burraco +200", dirtyFlag: "Oren burraco +100",
    yourMelds: "Dina kombinationer", hopsMelds: "Hops kombinationer", none: "Inga kombinationer än",
    bad: "Det där är ingen kombination. Använd 3+ kort: samma valör, eller samma färg i följd (högst en joker).",
    mustUse: (c) => `Använd kortet ${c} som du plockade upp i en kombination först.`,
    needBurraco: "Du kan bara gå ut med en burraco på bordet.",
    noTake: "Du kan inte använda översta kortet i högen, så du kan inte ta den.",
    pickCards: "Tryck på kort i handen för att bygga en kombination.",
    previewNew: (n, p) => `Ny kombination med ${n} kort (+${p})`,
    previewAdd: (n, p) => `Lägger till ${n} i din kombination (+${p})`,
    previewBurraco: (clean, b) => `${clean ? "Ren" : "Oren"} burraco! +${b}`,
    hopsDraws: "Hops drar.", hopsTakes: (n) => `Hops tar högen (${n} kort)!`, hopsMelds2: (n) => `Hops lägger ut ${n} kort.`,
    hopsBurraco: "Hops gjorde en burraco!", hopsPozzetto: "Hops tar sin pozzetto.", hopsCloses: "Hops går ut!",
    youPozzetto: "Du tar din pozzetto: 11 nya kort.",
    handOver: (n) => `Giv ${n} är slut`, closedBy: (w) => `${w} gick ut`, stockOut: "Talongen tog slut",
    rowMelds: "Kort i kombinationer", rowBurraco: "Burraco", rowClose: "Gå ut", rowHand: "Kort kvar", rowPozzetto: "Ingen pozzetto", rowTotal: "Givens summa",
    nextHand: "Nästa giv", hand: "Giv",
    wins: "Hops vinner!", theyWin: "De vinner!",
    lessonTake: "Ta högen: översta kortet passar i en kombination, och du får alla korten.",
    lessonDraw: "Dra från talongen: högen hjälper dig inte än.",
    lessonAttach: (c) => `Lägg ${c} till kombinationen den passar i: gratispoäng utan att slösa kort.`,
    lessonMeld: "De här korten bildar en kombination. Lägg ut dem!",
    lessonDiscard: (c) => `Kasta ${c}: det passar inget i din hand och hjälper Hops minst.`,
    help: "Gör kombinationer (3+ kort av samma valör, eller samma färg i följd), bygg en burraco med 7+ kort, ta din pozzetto och gå sedan ut. Först till målet vinner.",
    cardAlt: (c) => c, joker: "Joker",
  },
  ja: {
    us: "あなた", them: "Hops", goal: "目標", stock: "山札", discards: "捨て札", pozzetto: "ポゼット", taken: "取得済み",
    sort: "並べ替え", meldBtn: "出す", addBtn: "メルドに追加", discardBtn: "捨てる", takeBtn: "捨て札を取る", drawBtn: "引く",
    quick: "クイックゲーム（1005点）", full: "フルゲーム（2005点）",
    setupTitle: "Hopsとブラッコ対戦", setupBody: "ゲームの長さを選んで、配りましょう！",
    players2: "あなた vs Hops", players4: "ペア戦（2 vs 2）", partnersBody: "あなたとHopsがペアになって、ShellyとPipと対戦します。メルドもポゼットもチームで共有します。",
    names: ["あなた", "Pip", "Hops", "Shelly"], ourMelds: "自チームのメルド", theirMelds: "相手のメルド", teamPoz: (n) => `${n}がチームのポゼットを取ります。`, we: "自チーム", they: "相手", waitingFor: (n) => `あと${n}人を待っています…`,
    resume: "おかえりなさい。ゲームは中断したところから再開できます。",
    yourDraw: "あなたの番：引くか、捨て札を取る", yourPlay: "メルドを出して、捨てる", hopsTurn: "Hopsの番です…",
    wild: "ワイルド", clean: "クリーン", dirty: "ダーティ", cleanFlag: "クリーンブラッコ +200", dirtyFlag: "ダーティブラッコ +100",
    yourMelds: "あなたのメルド", hopsMelds: "Hopsのメルド", none: "メルドはまだありません",
    bad: "メルドになりません。3枚以上で、同じ数字か、同じマークの連番にしてください（ワイルドは1枚まで）。",
    mustUse: (c) => `拾った${c}を、先にメルドに使ってください。`,
    needBurraco: "あがるには、場にブラッコが必要です。",
    noTake: "いちばん上の捨て札が使えないので、捨て札の山は取れません。",
    pickCards: "手札をタップしてメルドを作りましょう。",
    previewNew: (n, p) => `${n}枚の新しいメルド（+${p}）`,
    previewAdd: (n, p) => `メルドに${n}枚追加（+${p}）`,
    previewBurraco: (clean, b) => `${clean ? "クリーン" : "ダーティ"}ブラッコ！ +${b}`,
    hopsDraws: "Hopsが引きました。", hopsTakes: (n) => `Hopsが捨て札を取りました（${n}枚）！`, hopsMelds2: (n) => `Hopsが${n}枚出しました。`,
    hopsBurraco: "Hopsがブラッコを作りました！", hopsPozzetto: "Hopsがポゼットを取りました。", hopsCloses: "Hopsがあがりました！",
    youPozzetto: "ポゼットを取りました。新しい手札は11枚です。",
    handOver: (n) => `第${n}ラウンド終了`, closedBy: (w) => `${w}があがりました`, stockOut: "山札がなくなりました",
    rowMelds: "メルドの札", rowBurraco: "ブラッコ", rowClose: "あがり", rowHand: "手札の残り", rowPozzetto: "ポゼットなし", rowTotal: "ラウンド合計",
    nextHand: "次のラウンド", hand: "ラウンド",
    wins: "Hopsの勝ち！", theyWin: "相手の勝ち！",
    lessonTake: "捨て札を取りましょう。いちばん上の札がメルドに合うので、その山を全部もらえます。",
    lessonDraw: "山札から引きましょう。今は捨て札を取っても役に立ちません。",
    lessonAttach: (c) => `${c}を、つながるメルドに追加しましょう。手間なく得点でき、札も無駄になりません。`,
    lessonMeld: "この札でメルドができます。出しましょう！",
    lessonDiscard: (c) => `${c}を捨てましょう。手札のどれにも合わず、Hopsにもいちばん役立ちません。`,
    help: "メルド（同じ数字3枚以上、または同じマークの連番）を作り、7枚以上のブラッコを完成させ、ポゼットを取ってあがりましょう。先に目標に届いた人の勝ちです。",
    cardAlt: (c) => c, joker: "ジョーカー",
  },
};
