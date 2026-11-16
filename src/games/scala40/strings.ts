import type { Locale } from "@/lib/i18n";

export type Scala40Strings = {
  /** Seat 0 is you; 1–3 are Hops, Shelly and Pip. */
  names: [string, string, string, string];
  goal: string;
  stock: string;
  discards: string;
  sort: string;
  layBtn: string;
  stageBtn: string;
  openBtn: (pts: number) => string;
  undoBtn: string;
  addBtn: string;
  discardBtn: string;
  takeBtn: string;
  drawBtn: string;
  setupTitle: string;
  setupBody: string;
  players2: string;
  players3: string;
  players4: string;
  deal: string;
  resume: string;
  yourDraw: string;
  yourPlay: string;
  hopsTurn: (name: string) => string;
  onTable: string;
  none: string;
  bad: string;
  mustUse: (c: string) => string;
  needOpen: string;
  openShort: (pts: number) => string;
  noTake: string;
  pickCards: string;
  previewNew: (n: number, pts: number) => string;
  previewAdd: (n: number) => string;
  previewSwap: string;
  stagedLine: (pts: number) => string;
  draws: (name: string) => string;
  takes: (name: string) => string;
  opens: (name: string) => string;
  lays: (name: string) => string;
  swaps: (name: string) => string;
  goesOut: (name: string) => string;
  /** What the player's own opening says (no name: "You open!"). */
  youOpen: string;
  stockOut: string;
  handOver: (n: number) => string;
  wentOut: (who: string) => string;
  thisHand: string;
  total: string;
  neverOpened: string;
  outLabel: string;
  nextHand: string;
  hand: string;
  waitingFor: (n: number) => string;
  youOut: string;
  winsTitle: (name: string) => string;
  lessonTake: string;
  lessonDraw: string;
  lessonOpen: (pts: number) => string;
  lessonAttach: (c: string) => string;
  lessonMeld: string;
  lessonSwap: (c: string) => string;
  lessonDiscard: (c: string) => string;
  help: string;
  joker: string;
};

export const scala40Strings: Record<Locale, Scala40Strings> = {
  en: {
    names: ["You", "Hops", "Shelly", "Pip"], goal: "Out at 101", stock: "Deck", discards: "Discards", sort: "Sort",
    layBtn: "Lay down", stageBtn: "Add to opening", openBtn: (n) => `Open with ${n}`, undoBtn: "Undo", addBtn: "Add to meld", discardBtn: "Discard", takeBtn: "Take discard", drawBtn: "Draw",
    setupTitle: "Scala 40", setupBody: "Pick how many play and deal in. Open with 40 points, go out first, stay under 101.",
    players2: "You vs Hops", players3: "3 players", players4: "4 players", deal: "Deal",
    resume: "Welcome back. Your game is where you left it.",
    yourDraw: "Your turn: draw or take the discard", yourPlay: "Meld, then discard", hopsTurn: (n) => `${n} is playing…`,
    onTable: "Melds on the table", none: "No melds yet",
    bad: "That isn't a meld. Use 3+ cards: the same rank in different suits (max 4), or one suit in a row. One joker at most.",
    mustUse: (c) => `Use the ${c} you picked up first.`,
    needOpen: "Open first: your first lay-down must reach 40 points.",
    openShort: (n) => `${n} points so far. You need 40 to open.`,
    noTake: "You can't use the top discard, so you can't take it.",
    pickCards: "Tap cards in your hand to build a meld.",
    previewNew: (n, p) => `New meld of ${n} cards (${p} points)`,
    previewAdd: (n) => `Adds ${n} card${n === 1 ? "" : "s"} to that meld`,
    previewSwap: "Swap in the real card and take the joker",
    stagedLine: (p) => `Opening: ${p} points laid out`,
    draws: (n) => `${n} draws.`, takes: (n) => `${n} takes the discard!`, opens: (n) => `${n} opens!`, lays: (n) => `${n} adds to the table.`, swaps: (n) => `${n} swaps a joker!`, goesOut: (n) => `${n} goes out!`, youOpen: "You open!",
    stockOut: "Nobody could finish: the deck ran out.",
    handOver: (n) => `Hand ${n} is over`, wentOut: (w) => `${w} went out`,
    thisHand: "This hand", total: "Total", neverOpened: "never opened: 100", outLabel: "Out",
    nextHand: "Next hand", hand: "Hand", waitingFor: (n) => `Waiting for ${n} more…`,
    youOut: "You reached 101: you're out.", winsTitle: (n) => `${n} wins!`,
    lessonTake: "Take the discard: you can use it right away.",
    lessonDraw: "Draw from the deck: the discard doesn't help you yet.",
    lessonOpen: (p) => `Open now: these melds add up to ${p} points.`,
    lessonAttach: (c) => `Add the ${c} to a meld on the table: one card less in hand.`,
    lessonMeld: "These cards make a meld. Lay them down!",
    lessonSwap: (c) => `Swap in the ${c} and take the joker: a wild card for you.`,
    lessonDiscard: (c) => `Throw the ${c}: it fits nothing in your hand and helps the others least.`,
    help: "Open with 40 points in one lay-down, then add to any meld. Swap a joker for the real card. Go out first; at 101 you're out.",
    joker: "Joker",
  },
  es: {
    names: ["Tú", "Hops", "Shelly", "Pip"], goal: "Fuera a 101", stock: "Mazo", discards: "Descartes", sort: "Ordenar",
    layBtn: "Bajar", stageBtn: "Añadir a la apertura", openBtn: (n) => `Abrir con ${n}`, undoBtn: "Deshacer", addBtn: "Añadir", discardBtn: "Descartar", takeBtn: "Coger descarte", drawBtn: "Robar",
    setupTitle: "Scala 40", setupBody: "Elige cuántos jugáis y reparte. Abre con 40 puntos, cierra primero y no llegues a 101.",
    players2: "Tú contra Hops", players3: "3 jugadores", players4: "4 jugadores", deal: "Repartir",
    resume: "Bienvenido de nuevo. Tu partida sigue donde la dejaste.",
    yourDraw: "Tu turno: roba o coge el descarte", yourPlay: "Baja y descarta", hopsTurn: (n) => `${n} está jugando…`,
    onTable: "Combinaciones en la mesa", none: "Aún no hay combinaciones",
    bad: "Eso no es una combinación. Usa 3+ cartas: el mismo valor en palos distintos (máx. 4), o una escalera del mismo palo. Un comodín como máximo.",
    mustUse: (c) => `Usa primero la carta ${c} que cogiste.`,
    needOpen: "Abre primero: tu primera bajada debe sumar 40 puntos.",
    openShort: (n) => `${n} puntos por ahora. Necesitas 40 para abrir.`,
    noTake: "No puedes usar el descarte de arriba, así que no puedes cogerlo.",
    pickCards: "Toca cartas de tu mano para formar una combinación.",
    previewNew: (n, p) => `Nueva combinación de ${n} cartas (${p} puntos)`,
    previewAdd: (n) => `Añade ${n} carta${n === 1 ? "" : "s"} a esa combinación`,
    previewSwap: "Pon la carta real en lugar del comodín y llévatelo",
    stagedLine: (p) => `Apertura: ${p} puntos preparados`,
    draws: (n) => `${n} roba.`, takes: (n) => `¡${n} coge el descarte!`, opens: (n) => `¡${n} abre!`, lays: (n) => `${n} añade a la mesa.`, swaps: (n) => `¡${n} cambia un comodín!`, goesOut: (n) => `¡${n} cierra!`, youOpen: "¡Abres!",
    stockOut: "Nadie pudo cerrar: se acabó el mazo.",
    handOver: (n) => `Fin de la mano ${n}`, wentOut: (w) => (w === "Tú" ? "Cerraste" : `${w} cerró`),
    thisHand: "Esta mano", total: "Total", neverOpened: "sin abrir: 100", outLabel: "Fuera",
    nextHand: "Siguiente mano", hand: "Mano", waitingFor: (n) => `Esperando a ${n} más…`,
    youOut: "Llegaste a 101: estás fuera.", winsTitle: (n) => `¡Gana ${n}!`,
    lessonTake: "Coge el descarte: puedes usarlo ya.",
    lessonDraw: "Roba del mazo: el descarte aún no te sirve.",
    lessonOpen: (p) => `Abre ya: estas combinaciones suman ${p} puntos.`,
    lessonAttach: (c) => `Añade la carta ${c} a una combinación de la mesa: una carta menos en la mano.`,
    lessonMeld: "Estas cartas forman una combinación. ¡Bájalas!",
    lessonSwap: (c) => `Pon la carta ${c} en lugar del comodín y llévatelo: un comodín para ti.`,
    lessonDiscard: (c) => `Tira la carta ${c}: no encaja en tu mano y ayuda lo menos posible a los demás.`,
    help: "Abre con 40 puntos de una vez, luego añade a cualquier combinación. Cambia un comodín por la carta real. Cierra primero; a 101 estás fuera.",
    joker: "Comodín",
  },
  pt: {
    names: ["Você", "Hops", "Shelly", "Pip"], goal: "Fora com 101", stock: "Monte", discards: "Descarte", sort: "Ordenar",
    layBtn: "Baixar", stageBtn: "Juntar à abertura", openBtn: (n) => `Abrir com ${n}`, undoBtn: "Desfazer", addBtn: "Juntar", discardBtn: "Descartar", takeBtn: "Pegar descarte", drawBtn: "Comprar",
    setupTitle: "Scala 40", setupBody: "Escolha quantos jogam e distribua. Abra com 40 pontos, bata primeiro e fique abaixo de 101.",
    players2: "Você contra Hops", players3: "3 jogadores", players4: "4 jogadores", deal: "Distribuir",
    resume: "Bem-vindo de volta. Seu jogo está onde você parou.",
    yourDraw: "Sua vez: compre ou pegue o descarte", yourPlay: "Baixe jogos e descarte", hopsTurn: (n) => `${n} está jogando…`,
    onTable: "Jogos na mesa", none: "Ainda sem jogos",
    bad: "Isso não é um jogo. Use 3+ cartas: o mesmo valor em naipes diferentes (máx. 4), ou um naipe em sequência. No máximo um coringa.",
    mustUse: (c) => `Use primeiro a carta ${c} que você pegou.`,
    needOpen: "Abra primeiro: sua primeira baixada deve somar 40 pontos.",
    openShort: (n) => `${n} pontos até agora. Você precisa de 40 para abrir.`,
    noTake: "Você não pode usar o descarte do topo, então não pode pegá-lo.",
    pickCards: "Toque nas cartas da mão para montar um jogo.",
    previewNew: (n, p) => `Novo jogo de ${n} cartas (${p} pontos)`,
    previewAdd: (n) => `Junta ${n} carta${n === 1 ? "" : "s"} a esse jogo`,
    previewSwap: "Coloque a carta real no lugar do coringa e pegue-o",
    stagedLine: (p) => `Abertura: ${p} pontos preparados`,
    draws: (n) => `${n} compra.`, takes: (n) => `${n} pega o descarte!`, opens: (n) => `${n} abre!`, lays: (n) => `${n} junta à mesa.`, swaps: (n) => `${n} troca um curinga!`, goesOut: (n) => `${n} bate!`, youOpen: "Você abriu!",
    stockOut: "Ninguém conseguiu bater: o monte acabou.",
    handOver: (n) => `Fim da mão ${n}`, wentOut: (w) => `${w} bateu`,
    thisHand: "Esta mão", total: "Total", neverOpened: "sem abrir: 100", outLabel: "Fora",
    nextHand: "Próxima mão", hand: "Mão", waitingFor: (n) => `Esperando mais ${n}…`,
    youOut: "Você chegou a 101: está fora.", winsTitle: (n) => `${n} vence!`,
    lessonTake: "Pegue o descarte: você já pode usá-lo.",
    lessonDraw: "Compre do monte: o descarte ainda não ajuda.",
    lessonOpen: (p) => `Abra agora: estes jogos somam ${p} pontos.`,
    lessonAttach: (c) => `Junte a carta ${c} a um jogo da mesa: uma carta a menos na mão.`,
    lessonMeld: "Estas cartas formam um jogo. Baixe!",
    lessonSwap: (c) => `Coloque a carta ${c} no lugar do coringa e pegue-o: um coringa para você.`,
    lessonDiscard: (c) => `Descarte a carta ${c}: não encaixa na sua mão e é a que menos ajuda os outros.`,
    help: "Abra com 40 pontos de uma vez, depois junte a qualquer jogo. Troque um coringa pela carta real. Bata primeiro; com 101 você está fora.",
    joker: "Coringa",
  },
  tr: {
    names: ["Sen", "Hops", "Shelly", "Pip"], goal: "101'de elenirsin", stock: "Deste", discards: "Atılanlar", sort: "Sırala",
    layBtn: "Aç", stageBtn: "Açılışa ekle", openBtn: (n) => `${n} ile aç`, undoBtn: "Geri al", addBtn: "Ekle", discardBtn: "At", takeBtn: "Atılanı al", drawBtn: "Çek",
    setupTitle: "Scala 40", setupBody: "Kaç kişi oynayacağını seç ve dağıt. 40 puanla aç, ilk sen bitir, 101'in altında kal.",
    players2: "Sen Hops'a karşı", players3: "3 oyuncu", players4: "4 oyuncu", deal: "Dağıt",
    resume: "Tekrar hoş geldin. Oyunun kaldığın yerde.",
    yourDraw: "Sıra sende: kart çek ya da atılanı al", yourPlay: "Per aç, sonra at", hopsTurn: (n) => `${n} oynuyor…`,
    onTable: "Masadaki perler", none: "Henüz per yok",
    bad: "Bu bir per değil. 3+ kart kullan: farklı renklerden aynı sayı (en fazla 4) ya da aynı renkten ardışık. En fazla bir joker.",
    mustUse: (c) => `Önce aldığın ${c} kartını kullan.`,
    needOpen: "Önce aç: ilk indirişin 40 puana ulaşmalı.",
    openShort: (n) => `Şimdilik ${n} puan. Açmak için 40 gerek.`,
    noTake: "Üstteki atılan kartı kullanamazsın, bu yüzden alamazsın.",
    pickCards: "Per yapmak için elindeki kartlara dokun.",
    previewNew: (n, p) => `${n} kartlık yeni per (${p} puan)`,
    previewAdd: (n) => `Bu pere ${n} kart ekler`,
    previewSwap: "Gerçek kartı koy ve jokeri al",
    stagedLine: (p) => `Açılış: ${p} puan hazır`,
    draws: (n) => `${n} kart çekti.`, takes: (n) => `${n} atılanı aldı!`, opens: (n) => `${n} açtı!`, lays: (n) => `${n} masaya ekledi.`, swaps: (n) => `${n} bir joker değiştirdi!`, goesOut: (n) => `${n} bitirdi!`, youOpen: "Açtın!",
    stockOut: "Kimse bitiremedi: deste bitti.",
    handOver: (n) => `${n}. el bitti`, wentOut: (w) => (w === "Sen" ? "Sen bitirdin" : `${w} bitirdi`),
    thisHand: "Bu el", total: "Toplam", neverOpened: "açmadı: 100", outLabel: "Elendi",
    nextHand: "Sonraki el", hand: "El", waitingFor: (n) => `${n} kişi daha bekleniyor…`,
    youOut: "101'e ulaştın: elendin.", winsTitle: (n) => `${n} kazandı!`,
    lessonTake: "Atılanı al: hemen kullanabilirsin.",
    lessonDraw: "Desteden çek: atılan kart henüz işine yaramıyor.",
    lessonOpen: (p) => `Şimdi aç: bu perler ${p} puan ediyor.`,
    lessonAttach: (c) => `${c} kartını masadaki bir pere ekle: elinde bir kart eksilir.`,
    lessonMeld: "Bu kartlar bir per yapıyor. İndir!",
    lessonSwap: (c) => `Jokerin yerine ${c} kartını koy ve jokeri al: sana bir joker.`,
    lessonDiscard: (c) => `${c} kartını at: elinle uyuşmuyor ve diğerlerine en az yardım ediyor.`,
    help: "40 puanı tek seferde indirerek aç, sonra istediğin pere ekle. Jokeri gerçek kartla değiştir. İlk sen bitir; 101'de elenirsin.",
    joker: "Joker",
  },
  fr: {
    names: ["Vous", "Hops", "Shelly", "Pip"], goal: "Éliminé à 101", stock: "Pioche", discards: "Défausse", sort: "Trier",
    layBtn: "Poser", stageBtn: "Ajouter à l'ouverture", openBtn: (n) => `Ouvrir avec ${n}`, undoBtn: "Annuler", addBtn: "Ajouter", discardBtn: "Défausser", takeBtn: "Prendre la défausse", drawBtn: "Piocher",
    setupTitle: "Scala 40", setupBody: "Choisissez le nombre de joueurs et distribuez. Ouvrez avec 40 points, fermez le premier, restez sous 101.",
    players2: "Vous contre Hops", players3: "3 joueurs", players4: "4 joueurs", deal: "Distribuer",
    resume: "Bon retour. Votre partie est là où vous l'avez laissée.",
    yourDraw: "À vous : piochez ou prenez la défausse", yourPlay: "Posez, puis défaussez", hopsTurn: (n) => `${n} joue…`,
    onTable: "Combinaisons sur la table", none: "Pas encore de combinaison",
    bad: "Ce n'est pas une combinaison. Utilisez 3+ cartes : même valeur de couleurs différentes (4 max), ou une couleur à la suite. Un joker au plus.",
    mustUse: (c) => `Utilisez d'abord la carte ${c} que vous avez prise.`,
    needOpen: "Ouvrez d'abord : votre première pose doit faire 40 points.",
    openShort: (n) => `${n} points pour l'instant. Il en faut 40 pour ouvrir.`,
    noTake: "Vous ne pouvez pas utiliser la carte du dessus, donc vous ne pouvez pas la prendre.",
    pickCards: "Touchez des cartes de votre main pour former une combinaison.",
    previewNew: (n, p) => `Nouvelle combinaison de ${n} cartes (${p} points)`,
    previewAdd: (n) => `Ajoute ${n} carte${n === 1 ? "" : "s"} à cette combinaison`,
    previewSwap: "Mettez la vraie carte et prenez le joker",
    stagedLine: (p) => `Ouverture : ${p} points prêts`,
    draws: (n) => `${n} pioche.`, takes: (n) => `${n} prend la défausse !`, opens: (n) => `${n} ouvre !`, lays: (n) => `${n} ajoute à la table.`, swaps: (n) => `${n} échange un joker !`, goesOut: (n) => `${n} ferme !`, youOpen: "Vous ouvrez !",
    stockOut: "Personne n'a pu fermer : la pioche est vide.",
    handOver: (n) => `Fin de la manche ${n}`, wentOut: (w) => (w === "Vous" ? "Vous avez fermé" : `${w} a fermé`),
    thisHand: "Cette manche", total: "Total", neverOpened: "jamais ouvert : 100", outLabel: "Éliminé",
    nextHand: "Manche suivante", hand: "Manche", waitingFor: (n) => `Encore ${n} à attendre…`,
    youOut: "Vous avez atteint 101 : vous êtes éliminé.", winsTitle: (n) => `${n} gagne !`,
    lessonTake: "Prenez la défausse : vous pouvez l'utiliser tout de suite.",
    lessonDraw: "Piochez : la défausse ne vous aide pas encore.",
    lessonOpen: (p) => `Ouvrez maintenant : ces combinaisons font ${p} points.`,
    lessonAttach: (c) => `Ajoutez la carte ${c} à une combinaison de la table : une carte de moins en main.`,
    lessonMeld: "Ces cartes forment une combinaison. Posez-les !",
    lessonSwap: (c) => `Mettez la carte ${c} à la place du joker et récupérez-le : un joker pour vous.`,
    lessonDiscard: (c) => `Défaussez la carte ${c} : elle ne va avec rien dans votre main et c'est elle qui aide le moins les autres.`,
    help: "Ouvrez avec 40 points en une pose, puis ajoutez à n'importe quelle combinaison. Échangez un joker contre la vraie carte. Fermez le premier ; à 101, vous êtes éliminé.",
    joker: "Joker",
  },
  de: {
    names: ["Du", "Hops", "Shelly", "Pip"], goal: "Raus ab 101", stock: "Stapel", discards: "Ablage", sort: "Sortieren",
    layBtn: "Auslegen", stageBtn: "Zur Eröffnung", openBtn: (n) => `Mit ${n} eröffnen`, undoBtn: "Zurück", addBtn: "Anlegen", discardBtn: "Abwerfen", takeBtn: "Ablage nehmen", drawBtn: "Ziehen",
    setupTitle: "Scala 40", setupBody: "Wähle die Spielerzahl und gib aus. Eröffne mit 40 Punkten, geh zuerst raus, bleib unter 101.",
    players2: "Du gegen Hops", players3: "3 Spieler", players4: "4 Spieler", deal: "Geben",
    resume: "Willkommen zurück. Dein Spiel steht, wo du es verlassen hast.",
    yourDraw: "Du bist dran: ziehen oder Ablage nehmen", yourPlay: "Auslegen, dann abwerfen", hopsTurn: (n) => `${n} spielt…`,
    onTable: "Kombinationen auf dem Tisch", none: "Noch keine Kombinationen",
    bad: "Das ist keine gültige Kombination. Nimm 3+ Karten: gleicher Wert in verschiedenen Farben (max. 4) oder eine Farbe in Folge. Höchstens ein Joker.",
    mustUse: (c) => `Benutze zuerst die Karte ${c}, die du genommen hast.`,
    needOpen: "Eröffne zuerst: dein erstes Auslegen muss 40 Punkte erreichen.",
    openShort: (n) => `Bisher ${n} Punkte. Zum Eröffnen brauchst du 40.`,
    noTake: "Du kannst die oberste Karte nicht verwenden, also nicht nehmen.",
    pickCards: "Tippe Karten in deiner Hand an, um eine Kombination zu bilden.",
    previewNew: (n, p) => `Neue Kombination aus ${n} Karten (${p} Punkte)`,
    previewAdd: (n) => `Legt ${n} Karte${n === 1 ? "" : "n"} an diese Kombination an`,
    previewSwap: "Echte Karte einsetzen und den Joker nehmen",
    stagedLine: (p) => `Eröffnung: ${p} Punkte bereit`,
    draws: (n) => `${n} zieht.`, takes: (n) => `${n} nimmt die Ablage!`, opens: (n) => `${n} eröffnet!`, lays: (n) => `${n} legt an.`, swaps: (n) => `${n} tauscht einen Joker!`, goesOut: (n) => `${n} geht raus!`, youOpen: "Du eröffnest!",
    stockOut: "Niemand konnte beenden: der Stapel ist leer.",
    handOver: (n) => `Runde ${n} ist vorbei`, wentOut: (w) => `${w} ${w === "Du" ? "bist" : "ist"} rausgegangen`,
    thisHand: "Diese Runde", total: "Gesamt", neverOpened: "nie eröffnet: 100", outLabel: "Raus",
    nextHand: "Nächste Runde", hand: "Runde", waitingFor: (n) => `Warte auf ${n} weitere…`,
    youOut: "Du hast 101 erreicht: du bist raus.", winsTitle: (n) => `${n} gewinnt!`,
    lessonTake: "Nimm die Ablage: du kannst sie sofort verwenden.",
    lessonDraw: "Zieh vom Stapel: die Ablage hilft dir noch nicht.",
    lessonOpen: (p) => `Eröffne jetzt: diese Kombinationen ergeben ${p} Punkte.`,
    lessonAttach: (c) => `Leg die Karte ${c} an eine Kombination auf dem Tisch an: eine Karte weniger auf der Hand.`,
    lessonMeld: "Diese Karten bilden eine Kombination. Leg sie aus!",
    lessonSwap: (c) => `Leg die Karte ${c} an die Stelle des Jokers und nimm den Joker: ein Joker für dich.`,
    lessonDiscard: (c) => `Wirf die Karte ${c} ab: sie passt zu nichts in deiner Hand und hilft den anderen am wenigsten.`,
    help: "Eröffne mit 40 Punkten auf einmal, dann leg an jede Kombination an. Tausche einen Joker gegen die echte Karte. Geh zuerst raus; ab 101 bist du raus.",
    joker: "Joker",
  },
  pl: {
    names: ["Ty", "Hops", "Shelly", "Pip"], goal: "Odpadasz od 101", stock: "Talia", discards: "Odrzucone", sort: "Sortuj",
    layBtn: "Wyłóż", stageBtn: "Dodaj do otwarcia", openBtn: (n) => `Otwórz z ${n}`, undoBtn: "Cofnij", addBtn: "Dołóż", discardBtn: "Odrzuć", takeBtn: "Weź odrzuconą", drawBtn: "Dobierz",
    setupTitle: "Scala 40", setupBody: "Wybierz liczbę graczy i rozdaj. Otwórz za 40 punktów, skończ pierwszy, zostań poniżej 101.",
    players2: "Ty kontra Hops", players3: "3 graczy", players4: "4 graczy", deal: "Rozdaj",
    resume: "Witaj z powrotem. Twoja gra czeka tam, gdzie stanęła.",
    yourDraw: "Twój ruch: dobierz lub weź odrzuconą", yourPlay: "Wyłóż, potem odrzuć", hopsTurn: (n) => `${n} gra…`,
    onTable: "Układy na stole", none: "Jeszcze nie ma układów",
    bad: "To nie jest układ. Użyj 3+ kart: ta sama wartość w różnych kolorach (maks. 4) albo jeden kolor po kolei. Najwyżej jeden joker.",
    mustUse: (c) => `Najpierw użyj wziętej karty ${c}.`,
    needOpen: "Najpierw otwórz: pierwsze wyłożenie musi mieć 40 punktów.",
    openShort: (n) => `Na razie ${n} pkt. Do otwarcia potrzeba 40.`,
    noTake: "Nie możesz użyć wierzchniej karty, więc jej nie weźmiesz.",
    pickCards: "Dotykaj kart w ręce, żeby zrobić układ.",
    previewNew: (n, p) => `Nowy układ z ${n} kart (${p} pkt)`,
    previewAdd: (n) => `Dokłada ${n} ${n === 1 ? "kartę" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "karty" : "kart"} do tego układu`,
    previewSwap: "Wstaw prawdziwą kartę i weź jokera",
    stagedLine: (p) => `Otwarcie: ${p} pkt gotowe`,
    draws: (n) => `${n} dobiera.`, takes: (n) => `${n} bierze odrzuconą!`, opens: (n) => `${n} otwiera!`, lays: (n) => `${n} dokłada do stołu.`, swaps: (n) => `${n} podmienia jokera!`, goesOut: (n) => `${n} kończy!`, youOpen: "Otwierasz!",
    stockOut: "Nikt nie skończył: talia się skończyła.",
    handOver: (n) => `Rozdanie ${n} skończone`, wentOut: (w) => (w === "Ty" ? "Kończysz rozdanie" : `${w} kończy rozdanie`),
    thisHand: "To rozdanie", total: "Razem", neverOpened: "bez otwarcia: 100", outLabel: "Odpada",
    nextHand: "Następne rozdanie", hand: "Rozdanie", waitingFor: (n) => `Czekamy jeszcze na: ${n}…`,
    youOut: "Masz 101: odpadasz.", winsTitle: (n) => `${n} wygrywa!`,
    lessonTake: "Weź odrzuconą: możesz jej od razu użyć.",
    lessonDraw: "Dobierz z talii: odrzucona jeszcze ci nie pomaga.",
    lessonOpen: (p) => `Otwórz teraz: te układy dają ${p} pkt.`,
    lessonAttach: (c) => `Dołóż kartę ${c} do układu na stole: jedna karta mniej w ręce.`,
    lessonMeld: "Te karty tworzą układ. Wyłóż je!",
    lessonSwap: (c) => `Połóż kartę ${c} w miejsce jokera i weź jokera: joker dla ciebie.`,
    lessonDiscard: (c) => `Odrzuć kartę ${c}: nic ci z nią nie pasuje, a innym pomaga najmniej.`,
    help: "Otwórz za 40 punktów za jednym razem, potem dokładaj do każdego układu. Podmień jokera na prawdziwą kartę. Skończ pierwszy; od 101 odpadasz.",
    joker: "Joker",
  },
  it: {
    names: ["Tu", "Hops", "Shelly", "Pip"], goal: "Fuori a 101", stock: "Mazzo", discards: "Scarti", sort: "Ordina",
    layBtn: "Cala", stageBtn: "Aggiungi all'apertura", openBtn: (n) => `Apri con ${n}`, undoBtn: "Annulla", addBtn: "Attacca", discardBtn: "Scarta", takeBtn: "Prendi lo scarto", drawBtn: "Pesca",
    setupTitle: "Scala 40", setupBody: "Scegli quanti giocano e dai le carte. Apri con 40 punti, chiudi per primo, resta sotto 101.",
    players2: "Tu contro Hops", players3: "3 giocatori", players4: "4 giocatori", deal: "Dai le carte",
    resume: "Bentornato. La tua partita è dove l'avevi lasciata.",
    yourDraw: "Tocca a te: pesca o prendi lo scarto", yourPlay: "Cala, poi scarta", hopsTurn: (n) => `${n} sta giocando…`,
    onTable: "Combinazioni sul tavolo", none: "Ancora nessuna combinazione",
    bad: "Non è una combinazione. Usa 3+ carte: lo stesso valore in semi diversi (max 4), oppure un seme in scala. Al massimo un jolly.",
    mustUse: (c) => `Usa prima la carta ${c} che hai preso.`,
    needOpen: "Apri prima: la tua prima calata deve valere 40 punti.",
    openShort: (n) => `Finora ${n} punti. Per aprire ne servono 40.`,
    noTake: "Non puoi usare lo scarto in cima, quindi non puoi prenderlo.",
    pickCards: "Tocca le carte della mano per formare una combinazione.",
    previewNew: (n, p) => `Nuova combinazione di ${n} carte (${p} punti)`,
    previewAdd: (n) => `Attacca ${n} cart${n === 1 ? "a" : "e"} a quella combinazione`,
    previewSwap: "Metti la carta vera e prendi il jolly",
    stagedLine: (p) => `Apertura: ${p} punti pronti`,
    draws: (n) => `${n} pesca.`, takes: (n) => `${n} prende lo scarto!`, opens: (n) => `${n} apre!`, lays: (n) => `${n} attacca sul tavolo.`, swaps: (n) => `${n} cambia un jolly!`, goesOut: (n) => `${n} chiude!`, youOpen: "Hai aperto!",
    stockOut: "Nessuno è riuscito a chiudere: il mazzo è finito.",
    handOver: (n) => `Mano ${n} finita`, wentOut: (w) => `${w} ha chiuso`,
    thisHand: "Questa mano", total: "Totale", neverOpened: "mai aperto: 100", outLabel: "Fuori",
    nextHand: "Mano successiva", hand: "Mano", waitingFor: (n) => `In attesa di altri ${n}…`,
    youOut: "Hai raggiunto 101: sei fuori.", winsTitle: (n) => `Vince ${n}!`,
    lessonTake: "Prendi lo scarto: puoi usarlo subito.",
    lessonDraw: "Pesca dal mazzo: lo scarto non ti serve ancora.",
    lessonOpen: (p) => `Apri adesso: queste combinazioni valgono ${p} punti.`,
    lessonAttach: (c) => `Attacca la carta ${c} a una combinazione sul tavolo: una carta in meno in mano.`,
    lessonMeld: "Queste carte formano una combinazione. Calale!",
    lessonSwap: (c) => `Metti la carta ${c} al posto del jolly e prendi il jolly: un jolly per te.`,
    lessonDiscard: (c) => `Scarta la carta ${c}: non si abbina a nulla nella tua mano e aiuta meno gli altri.`,
    help: "Apri con 40 punti in una sola calata, poi attacca a qualsiasi combinazione. Cambia un jolly con la carta vera. Chiudi per primo; a 101 sei fuori.",
    joker: "Jolly",
  },
  nl: {
    names: ["Jij", "Hops", "Shelly", "Pip"], goal: "Eruit bij 101", stock: "Stapel", discards: "Aflegstapel", sort: "Sorteer",
    layBtn: "Leg neer", stageBtn: "Bij opening", openBtn: (n) => `Kom uit met ${n}`, undoBtn: "Ongedaan maken", addBtn: "Aan combinatie", discardBtn: "Afleggen", takeBtn: "Neem aflegkaart", drawBtn: "Pak kaart",
    setupTitle: "Scala 40", setupBody: "Kies met hoeveel spelers je speelt en deel de kaarten. Kom uit met 40 punten, ga als eerste uit en blijf onder de 101.",
    players2: "Jij tegen Hops", players3: "3 spelers", players4: "4 spelers", deal: "Delen",
    resume: "Welkom terug. Je spel staat nog precies zoals je het achterliet.",
    yourDraw: "Jouw beurt: pak een kaart of neem de aflegkaart", yourPlay: "Leg combinaties neer en leg af", hopsTurn: (n) => `${n} is aan het spelen…`,
    onTable: "Combinaties op tafel", none: "Nog geen combinaties",
    bad: "Dat is geen combinatie. Gebruik 3+ kaarten: dezelfde waarde in verschillende kleuren (max. 4), of één kleur op volgorde. Maximaal één joker.",
    mustUse: (c) => `Gebruik eerst de ${c} die je hebt opgepakt.`,
    needOpen: "Eerst uitkomen: je eerste keer neerleggen moet minstens 40 punten zijn.",
    openShort: (n) => `${n} punten tot nu toe. Je hebt er 40 nodig om uit te komen.`,
    noTake: "Je kunt de bovenste aflegkaart niet gebruiken, dus je mag hem niet nemen.",
    pickCards: "Tik op kaarten in je hand om een combinatie te maken.",
    previewNew: (n, p) => `Nieuwe combinatie van ${n} kaarten (${p} punten)`,
    previewAdd: (n) => `Voegt ${n} ${n === 1 ? "kaart" : "kaarten"} toe aan die combinatie`,
    previewSwap: "Wissel de echte kaart in en pak de joker",
    stagedLine: (p) => `Uitkomen: ${p} punten neergelegd`,
    draws: (n) => `${n} pakt een kaart.`, takes: (n) => `${n} neemt de aflegkaart!`, opens: (n) => `${n} komt uit!`, lays: (n) => `${n} legt iets aan op tafel.`, swaps: (n) => `${n} wisselt een joker in!`, goesOut: (n) => `${n} is uit!`, youOpen: "Je komt uit!",
    stockOut: "Niemand kon uitgaan: de stapel is op.",
    handOver: (n) => `Ronde ${n} is voorbij`, wentOut: (w) => `${w} ging uit`,
    thisHand: "Deze ronde", total: "Totaal", neverOpened: "nooit uitgekomen: 100", outLabel: "Eruit",
    nextHand: "Volgende ronde", hand: "Ronde", waitingFor: (n) => `Wachten op nog ${n}…`,
    youOut: "Je hebt 101 bereikt: je ligt eruit.", winsTitle: (n) => `${n} wint!`,
    lessonTake: "Neem de aflegkaart: je kunt hem meteen gebruiken.",
    lessonDraw: "Pak een kaart van de stapel: de aflegkaart helpt je nog niet.",
    lessonOpen: (p) => `Kom nu uit: deze combinaties zijn samen ${p} punten.`,
    lessonAttach: (c) => `Leg de ${c} aan bij een combinatie op tafel: weer een kaart minder in je hand.`,
    lessonMeld: "Deze kaarten vormen een combinatie. Leg ze neer!",
    lessonSwap: (c) => `Wissel de ${c} in en pak de joker: een wildcard voor jou.`,
    lessonDiscard: (c) => `Leg de ${c} af: hij past nergens bij in je hand en helpt de anderen het minst.`,
    help: "Kom uit met 40 punten in één keer, daarna kun je aan elke combinatie leggen. Wissel een joker in voor de echte kaart. Ga als eerste uit; bij 101 lig je eruit.",
    joker: "Joker",
  },
  sv: {
    names: ["Du", "Hops", "Shelly", "Pip"], goal: "Ute vid 101", stock: "Talong", discards: "Kasthög", sort: "Sortera",
    layBtn: "Lägg ut", stageBtn: "Lägg till öppningen", openBtn: (n) => `Öppna med ${n}`, undoBtn: "Ångra", addBtn: "Lägg till", discardBtn: "Kasta", takeBtn: "Ta kasthögen", drawBtn: "Dra",
    setupTitle: "Scala 40", setupBody: "Välj hur många som spelar och dela ut. Öppna med 40 poäng, gå ut först och håll dig under 101.",
    players2: "Du mot Hops", players3: "3 spelare", players4: "4 spelare", deal: "Dela ut",
    resume: "Välkommen tillbaka. Ditt spel är precis som du lämnade det.",
    yourDraw: "Din tur: dra eller ta kasthögen", yourPlay: "Lägg ut och kasta ett kort", hopsTurn: (n) => `${n} spelar…`,
    onTable: "Kombinationer på bordet", none: "Inga kombinationer än",
    bad: "Det där är ingen kombination. Använd minst 3 kort: samma valör i olika färger (max 4), eller en färg i följd. Max en joker.",
    mustUse: (c) => `Använd först kortet ${c} som du tog upp.`,
    needOpen: "Öppna först: din första utläggning måste nå 40 poäng.",
    openShort: (n) => `${n} poäng hittills. Du behöver 40 för att öppna.`,
    noTake: "Du kan inte använda översta kortet i kasthögen, så du kan inte ta det.",
    pickCards: "Tryck på kort i handen för att bygga en kombination.",
    previewNew: (n, p) => `Ny kombination med ${n} kort (${p} poäng)`,
    previewAdd: (n) => `Lägger till ${n} kort i kombinationen`,
    previewSwap: "Byt in det riktiga kortet och ta jokern",
    stagedLine: (p) => `Öppning: ${p} poäng utlagda`,
    draws: (n) => `${n} drar.`, takes: (n) => `${n} tar kasthögen!`, opens: (n) => `${n} öppnar!`, lays: (n) => `${n} lägger till på bordet.`, swaps: (n) => `${n} byter ut en joker!`, goesOut: (n) => `${n} går ut!`, youOpen: "Du öppnar!",
    stockOut: "Ingen hann bli klar: talongen tog slut.",
    handOver: (n) => `Giv ${n} är slut`, wentOut: (w) => `${w} gick ut`,
    thisHand: "Den här given", total: "Totalt", neverOpened: "öppnade aldrig: 100", outLabel: "Ute",
    nextHand: "Nästa giv", hand: "Giv", waitingFor: (n) => `Väntar på ${n} till…`,
    youOut: "Du nådde 101: du är ute.", winsTitle: (n) => `${n} vann!`,
    lessonTake: "Ta kasthögen: du kan använda kortet direkt.",
    lessonDraw: "Dra från talongen: kortet i kasthögen hjälper dig inte än.",
    lessonOpen: (p) => `Öppna nu: de här kombinationerna blir ${p} poäng.`,
    lessonAttach: (c) => `Lägg ${c} på en kombination på bordet: ett kort mindre på hand.`,
    lessonMeld: "De här korten bildar en kombination. Lägg ut dem!",
    lessonSwap: (c) => `Byt in ${c} och ta jokern: ett jokerkort åt dig.`,
    lessonDiscard: (c) => `Kasta ${c}: det passar inget på din hand och hjälper de andra minst.`,
    help: "Öppna med 40 poäng i en utläggning och bygg sedan vidare på valfri kombination. Byt ut en joker mot det riktiga kortet. Gå ut först; vid 101 är du ute.",
    joker: "Joker",
  },
};
