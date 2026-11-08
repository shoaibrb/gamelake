import type { Locale } from "@/lib/i18n";
import type { LessonKind, Reason, Side } from "./engine";

type Phase = "place" | "move" | "fly";
/** The other side in Teach me: Hops, or "your opponent" on one device. `who` as a subject, `of` as an owner. */
export type Opp = { who: string; of: string };
type Quips = { idle: string[]; think: string[]; nervous: string[]; happy: string[]; win: string[]; lost: string[] };

export type MorrisStrings = {
  board: string;
  help: string;
  white: string;
  black: string;
  whiteTurn: string;
  blackTurn: string;
  whiteWins: string;
  blackWins: string;
  you: string;
  /** Screen readers: a free point. */
  empty: string;
  /** Player bars: pieces still to place, pieces on the board. */
  toPlace: (n: number) => string;
  onBoard: (n: number) => string;
  flyingTag: string;
  /** What to do now, against Hops. */
  yourPlace: string;
  yourMove: string;
  yourFly: string;
  /** You closed a mill: pick one of the other side's glowing pieces. */
  yourTake: (o: Opp) => string;
  /** On one device: whose turn and what to do. */
  sidePrompt: (side: Side, what: Phase | "take") => string;
  /** Hops closed a mill and is about to remove one of yours. */
  hopMill: string;
  /** Online: the other player closed a mill. */
  millBy: (name: string) => string;
  /** Hops is down to three pieces and may fly now. */
  hopFlies: string;
  /** A tap on a piece that can't move. */
  stuck: string;
  /** A tap on a piece in a mill while others are free to take. */
  safeInMill: string;
  /** The "no flying" rule switch. */
  noFly: string;
  noFlyNext: (on: boolean) => string;
  noFlyNow: (on: boolean) => string;
  /** Online: which colour you have this round. */
  onlineWhite: string;
  onlineBlack: string;
  reason: Record<Reason, string>;
  winBody: string;
  loseBody: string;
  drawBody: string;
  opp: { hop: Opp; friend: Opp };
  teach: Record<LessonKind, (o: Opp) => string>;
  hop: Quips;
};

export const morrisStrings: Record<Locale, MorrisStrings> = {
  en: {
    board: "Nine Men's Morris board",
    help: "Place your 9 pieces, then slide them along the lines. Three in a row is a mill: remove one of the other side's pieces. Down to 3, you may fly.",
    white: "White",
    black: "Black",
    whiteTurn: "White's turn",
    blackTurn: "Black's turn",
    whiteWins: "White wins!",
    blackWins: "Black wins!",
    you: "You",
    empty: "free",
    toPlace: (n) => `${n} to place`,
    onBoard: (n) => `${n} on board`,
    flyingTag: "flying",
    yourPlace: "Your turn: place a piece on any free point.",
    yourMove: "Your turn: slide a piece to a free point next to it.",
    yourFly: "Three pieces left: you can fly one to any free point.",
    yourTake: (o) => `A mill! Tap one of ${o.of} glowing pieces to remove it.`,
    sidePrompt: (side, what) => {
      const w = side === 1 ? "White" : "Black";
      if (what === "take") return `${w} closed a mill: remove a ${side === 1 ? "black" : "white"} piece.`;
      return what === "place" ? `${w}: place a piece.` : what === "move" ? `${w}: slide a piece.` : `${w}: three left, fly a piece.`;
    },
    hopMill: "A mill. I'll take one of yours.",
    millBy: (n) => `${n} closed a mill.`,
    hopFlies: "I'm down to three pieces, so now I can fly.",
    stuck: "That piece has no free point next to it.",
    safeInMill: "That one sits in a mill, so it's safe. Pick a glowing piece.",
    noFly: "No flying",
    noFlyNext: (on) => (on ? "No flying from the next game on." : "Flying is back from the next game on."),
    noFlyNow: (on) => (on ? "No flying: with three pieces you still move one step." : "Flying is on: with three pieces left you may fly."),
    onlineWhite: "You're White this round, so you go first.",
    onlineBlack: "You're Black this round. White goes first, then you.",
    reason: {
      stones: "Down to two pieces",
      blocked: "No moves left",
      repeat: "The same position came up three times",
      quiet: "50 moves without a mill",
    },
    winBody: "Well played. Another game?",
    loseBody: "Hops got there first. Try again?",
    drawBody: "Nobody could break through. Another?",
    opp: { hop: { who: "Hops", of: "Hops'" }, friend: { who: "your opponent", of: "your opponent's" } },
    teach: {
      placeMill: (o) => `Place here to close a mill, then remove one of ${o.of} pieces.`,
      placeBlock: (o) => `Block this point: ${o.who} has two in a row here and would close a mill.`,
      placeFork: (o) => `Place here to make two lines of two at once. ${cap(o.who)} can only block one.`,
      placeTwo: () => "Place here for two in a row with the third point free: a mill threat.",
      placeCross: () => "Take this crossing point: it joins four lines, so your piece stays free to move later.",
      place: () => "Place here: it keeps your pieces spread out and hard to block.",
      moveMill: (o) => `Move here to close a mill and remove one of ${o.of} pieces.`,
      moveDouble: () => "Close a mill here. Next turn, step back and close the first one again: a double mill.",
      moveBlock: (o) => `Move here to block: ${o.who} could close a mill on this point next turn.`,
      moveOpen: (o) => `Open your mill. ${cap(o.who)} can't reach the gap, so you close it again next turn.`,
      moveTrap: (o) => `Move here to box in ${o.of} pieces. A side with no moves left loses.`,
      move: () => "This move keeps your pieces safe and free to move.",
      flyMill: (o) => `Fly here to close a mill and remove one of ${o.of} pieces.`,
      flyBlock: (o) => `Fly here to block the mill ${o.who} is about to close.`,
      fly: () => "Fly here: it keeps your three pieces out of trouble.",
      takeThreat: () => "Remove this one: it was about to help close a mill.",
      takeBlock: () => "Remove this one: it's blocking your line of two.",
      takeMill: (o) => `All of ${o.of} pieces are in mills, so you may take one from a mill. This one hurts most.`,
      take: () => "Remove this one: it's the most useful piece on the other side.",
    },
    hop: {
      idle: ["Your move.", "Ready when you are."],
      think: ["Let me think…", "Which point now…"],
      nervous: ["Nice mill.", "I didn't see that one."],
      happy: ["That worked out.", "Got one."],
      win: ["Good game. That one's mine.", "I got there first this time."],
      lost: ["Well played. You got me.", "Good game. Another?"],
    },
  },
  es: {
    board: "Tablero del juego del molino",
    help: "Coloca tus 9 fichas y luego muévelas por las líneas. Tres en línea es un molino: quitas una ficha rival. Con 3 fichas puedes volar.",
    white: "Blancas",
    black: "Negras",
    whiteTurn: "Turno de las blancas",
    blackTurn: "Turno de las negras",
    whiteWins: "¡Ganan las blancas!",
    blackWins: "¡Ganan las negras!",
    you: "Tú",
    empty: "libre",
    toPlace: (n) => `${n} por colocar`,
    onBoard: (n) => `${n} en juego`,
    flyingTag: "vuelan",
    yourPlace: "Tu turno: coloca una ficha en un punto libre.",
    yourMove: "Tu turno: mueve una ficha a un punto libre vecino.",
    yourFly: "Te quedan tres fichas: vuela con una a cualquier punto libre.",
    yourTake: (o) => `¡Molino! Toca una ficha brillante ${o.of} para quitarla.`,
    sidePrompt: (side, what) => {
      const w = side === 1 ? "Blancas" : "Negras";
      if (what === "take") return `¡Molino de las ${side === 1 ? "blancas" : "negras"}! Quita una ficha ${side === 1 ? "negra" : "blanca"}.`;
      return what === "place" ? `${w}: coloca una ficha.` : what === "move" ? `${w}: mueve una ficha.` : `${w}: quedan tres, vuela con una.`;
    },
    hopMill: "Molino. Me llevo una de las tuyas.",
    millBy: (n) => `${n} cerró un molino.`,
    hopFlies: "Me quedan tres fichas, así que ya puedo volar.",
    stuck: "Esa ficha no tiene ningún punto libre al lado.",
    safeInMill: "Esa está en un molino y no se puede quitar. Elige una ficha brillante.",
    noFly: "Sin volar",
    noFlyNext: (on) => (on ? "Sin volar a partir de la próxima partida." : "Se vuelve a volar a partir de la próxima partida."),
    noFlyNow: (on) => (on ? "Sin volar: con tres fichas sigues moviendo un paso." : "Se puede volar: con tres fichas vuelas a cualquier punto."),
    onlineWhite: "Esta ronda llevas las blancas: empiezas tú.",
    onlineBlack: "Esta ronda llevas las negras: empiezan las blancas.",
    reason: {
      stones: "Solo quedan dos fichas",
      blocked: "No quedan movimientos",
      repeat: "La misma posición se repitió tres veces",
      quiet: "50 jugadas sin molino",
    },
    winBody: "Bien jugado. ¿Otra partida?",
    loseBody: "Esta vez ganó Hops. ¿Lo intentas otra vez?",
    drawBody: "Nadie logró abrirse paso. ¿Otra?",
    opp: { hop: { who: "Hops", of: "de Hops" }, friend: { who: "tu rival", of: "de tu rival" } },
    teach: {
      placeMill: (o) => `Coloca aquí para cerrar un molino y luego quita una ficha ${o.of}.`,
      placeBlock: (o) => `Bloquea este punto: ${o.who} tiene dos en línea y cerraría un molino aquí.`,
      placeFork: (o) => `Coloca aquí y tendrás dos líneas de dos a la vez. ${cap(o.who)} solo puede bloquear una.`,
      placeTwo: () => "Coloca aquí: dos en línea con el tercer punto libre son una amenaza de molino.",
      placeCross: () => "Toma este cruce: une cuatro líneas, así tu ficha podrá moverse más tarde.",
      place: () => "Coloca aquí: tus fichas quedan repartidas y son difíciles de bloquear.",
      moveMill: (o) => `Mueve aquí para cerrar un molino y quitar una ficha ${o.of}.`,
      moveDouble: () => "Cierra un molino aquí. En el siguiente turno vuelves atrás y cierras el otro: un molino doble.",
      moveBlock: (o) => `Mueve aquí para bloquear: ${o.who} podría cerrar un molino en este punto.`,
      moveOpen: (o) => `Abre tu molino. ${cap(o.who)} no llega al hueco, así que lo vuelves a cerrar en el siguiente turno.`,
      moveTrap: (o) => `Mueve aquí para encerrar las fichas ${o.of}. Quien no puede mover, pierde.`,
      move: () => "Esta jugada mantiene tus fichas seguras y con sitio para moverse.",
      flyMill: (o) => `Vuela aquí para cerrar un molino y quitar una ficha ${o.of}.`,
      flyBlock: (o) => `Vuela aquí para tapar el molino que ${o.who} está a punto de cerrar.`,
      fly: () => "Vuela aquí: tus tres fichas quedan fuera de peligro.",
      takeThreat: () => "Quita esta: estaba a punto de ayudar a cerrar un molino.",
      takeBlock: () => "Quita esta: te está bloqueando una línea de dos.",
      takeMill: (o) => `Todas las fichas ${o.of} están en molinos, así que puedes quitar una de un molino. Esta es la que más duele.`,
      take: () => "Quita esta: es la ficha más útil del otro lado.",
    },
    hop: {
      idle: ["Te toca.", "Cuando quieras."],
      think: ["Déjame pensar…", "¿Qué punto elijo…?"],
      nervous: ["Buen molino.", "Eso no lo vi venir."],
      happy: ["Me salió bien.", "Una menos."],
      win: ["Buena partida. Esta es mía.", "Esta vez llegué yo primero."],
      lost: ["Bien jugado. Me ganaste.", "Buena partida. ¿Otra?"],
    },
  },
  pt: {
    board: "Tabuleiro da trilha",
    help: "Coloque suas 9 peças e depois mova-as pelas linhas. Três em linha formam uma trilha: você tira uma peça do adversário. Com 3 peças, pode voar.",
    white: "Brancas",
    black: "Pretas",
    whiteTurn: "Vez das brancas",
    blackTurn: "Vez das pretas",
    whiteWins: "As brancas venceram!",
    blackWins: "As pretas venceram!",
    you: "Você",
    empty: "livre",
    toPlace: (n) => `${n} para colocar`,
    onBoard: (n) => `${n} no tabuleiro`,
    flyingTag: "voando",
    yourPlace: "Sua vez: coloque uma peça em qualquer ponto livre.",
    yourMove: "Sua vez: mova uma peça para um ponto livre vizinho.",
    yourFly: "Restam três peças: você pode voar para qualquer ponto livre.",
    yourTake: (o) => `Trilha! Toque numa peça brilhante ${o.of} para tirá-la.`,
    sidePrompt: (side, what) => {
      const w = side === 1 ? "Brancas" : "Pretas";
      if (what === "take") return `Trilha das ${side === 1 ? "brancas" : "pretas"}! Tirem uma peça ${side === 1 ? "preta" : "branca"}.`;
      return what === "place" ? `${w}: coloquem uma peça.` : what === "move" ? `${w}: movam uma peça.` : `${w}: restam três, voem com uma.`;
    },
    hopMill: "Trilha. Vou tirar uma das suas.",
    millBy: (n) => `${n} fechou uma trilha.`,
    hopFlies: "Fiquei com três peças, então agora posso voar.",
    stuck: "Essa peça não tem nenhum ponto livre do lado.",
    safeInMill: "Essa está numa trilha e não pode sair. Escolha uma peça brilhante.",
    noFly: "Sem voar",
    noFlyNext: (on) => (on ? "Sem voar a partir da próxima partida." : "Voar volta a valer a partir da próxima partida."),
    noFlyNow: (on) => (on ? "Sem voar: com três peças você continua andando um passo." : "Voar vale: com três peças você voa para qualquer ponto."),
    onlineWhite: "Nesta rodada você está com as brancas e começa.",
    onlineBlack: "Nesta rodada você está com as pretas. As brancas começam.",
    reason: {
      stones: "Restaram só duas peças",
      blocked: "Sem jogadas possíveis",
      repeat: "A mesma posição apareceu três vezes",
      quiet: "50 jogadas sem trilha",
    },
    winBody: "Mandou bem. Outra partida?",
    loseBody: "Desta vez o Hops venceu. Tenta de novo?",
    drawBody: "Ninguém conseguiu passar. Mais uma?",
    opp: { hop: { who: "o Hops", of: "do Hops" }, friend: { who: "seu adversário", of: "do seu adversário" } },
    teach: {
      placeMill: (o) => `Coloque aqui para fechar uma trilha e depois tire uma peça ${o.of}.`,
      placeBlock: (o) => `Bloqueie este ponto: ${o.who} tem duas em linha e fecharia uma trilha aqui.`,
      placeFork: (o) => `Coloque aqui e você terá duas linhas de duas ao mesmo tempo. ${cap(o.who)} só consegue bloquear uma.`,
      placeTwo: () => "Coloque aqui: duas em linha com o terceiro ponto livre são uma ameaça de trilha.",
      placeCross: () => "Pegue este cruzamento: ele liga quatro linhas, e sua peça fica livre para andar depois.",
      place: () => "Coloque aqui: suas peças ficam espalhadas e difíceis de bloquear.",
      moveMill: (o) => `Mova para cá para fechar uma trilha e tirar uma peça ${o.of}.`,
      moveDouble: () => "Feche uma trilha aqui. Na próxima vez, volte e feche a outra: uma trilha dupla.",
      moveBlock: (o) => `Mova para cá para bloquear: ${o.who} poderia fechar uma trilha neste ponto.`,
      moveOpen: (o) => `Abra sua trilha. ${cap(o.who)} não alcança o buraco, e você a fecha de novo na próxima vez.`,
      moveTrap: (o) => `Mova para cá para cercar as peças ${o.of}. Quem não tem jogada perde.`,
      move: () => "Esta jogada deixa suas peças seguras e livres para andar.",
      flyMill: (o) => `Voe para cá para fechar uma trilha e tirar uma peça ${o.of}.`,
      flyBlock: (o) => `Voe para cá para bloquear a trilha que ${o.who} está para fechar.`,
      fly: () => "Voe para cá: suas três peças ficam longe do perigo.",
      takeThreat: () => "Tire esta: ela estava para ajudar a fechar uma trilha.",
      takeBlock: () => "Tire esta: ela está bloqueando sua linha de duas.",
      takeMill: (o) => `Todas as peças ${o.of} estão em trilhas, então você pode tirar uma de uma trilha. Esta é a que mais faz falta.`,
      take: () => "Tire esta: é a peça mais útil do outro lado.",
    },
    hop: {
      idle: ["Sua vez.", "Quando quiser."],
      think: ["Deixa eu pensar…", "Qual ponto agora…"],
      nervous: ["Boa trilha.", "Essa eu não vi."],
      happy: ["Deu certo.", "Uma a menos."],
      win: ["Boa partida. Essa foi minha.", "Desta vez cheguei primeiro."],
      lost: ["Boa jogada. Você me pegou.", "Boa partida. Outra?"],
    },
  },
  tr: {
    board: "Dokuz Taş tahtası",
    help: "9 taşını yerleştir, sonra çizgiler boyunca kaydır. Bir çizgide üç taş üçleme yapar: rakibin bir taşını alırsın. 3 taşın kalınca uçabilirsin.",
    white: "Beyaz",
    black: "Siyah",
    whiteTurn: "Sıra Beyaz'da",
    blackTurn: "Sıra Siyah'ta",
    whiteWins: "Beyaz kazandı!",
    blackWins: "Siyah kazandı!",
    you: "Sen",
    empty: "boş",
    toPlace: (n) => `${n} taş elde`,
    onBoard: (n) => `${n} taş tahtada`,
    flyingTag: "uçuyor",
    yourPlace: "Sıra sende: boş bir noktaya taş koy.",
    yourMove: "Sıra sende: bir taşı yanındaki boş noktaya kaydır.",
    yourFly: "Üç taşın kaldı: birini istediğin boş noktaya uçurabilirsin.",
    yourTake: (o) => `Üçleme! ${o.of} parlayan taşlarından birine dokunup al.`,
    sidePrompt: (side, what) => {
      const w = side === 1 ? "Beyaz" : "Siyah";
      if (what === "take") return `${w} üçleme yaptı: bir ${side === 1 ? "siyah" : "beyaz"} taş al.`;
      return what === "place" ? `${w}: bir taş koy.` : what === "move" ? `${w}: bir taş kaydır.` : `${w}: üç taş kaldı, birini uçur.`;
    },
    hopMill: "Üçleme. Taşlarından birini alıyorum.",
    millBy: (n) => `${n} üçleme yaptı.`,
    hopFlies: "Üç taşım kaldı, artık uçabilirim.",
    stuck: "O taşın yanında boş nokta yok.",
    safeInMill: "O taş üçlemede, alınamaz. Parlayan bir taş seç.",
    noFly: "Uçmak yok",
    noFlyNext: (on) => (on ? "Bir sonraki oyundan itibaren uçmak yok." : "Bir sonraki oyundan itibaren uçmak serbest."),
    noFlyNow: (on) => (on ? "Uçmak yok: üç taşla da bir adım ilerlersin." : "Uçmak serbest: üç taş kalınca istediğin noktaya uçarsın."),
    onlineWhite: "Bu turda Beyaz sensin, ilk hamle senin.",
    onlineBlack: "Bu turda Siyah sensin. Önce Beyaz oynar, sonra sen.",
    reason: {
      stones: "İki taş kaldı",
      blocked: "Hamle kalmadı",
      repeat: "Aynı konum üç kez tekrarlandı",
      quiet: "Üçlemesiz 50 hamle",
    },
    winBody: "İyi oynadın. Bir oyun daha?",
    loseBody: "Bu sefer Hops kazandı. Tekrar dener misin?",
    drawBody: "Kimse geçit bulamadı. Bir tane daha?",
    opp: { hop: { who: "Hops", of: "Hops'un" }, friend: { who: "rakibin", of: "rakibinin" } },
    teach: {
      placeMill: (o) => `Buraya koy, üçleme yap ve ardından ${o.of} bir taşını al.`,
      placeBlock: (o) => `Bu noktayı kapat: ${o.who} burada üçleme yapmak üzere.`,
      placeFork: (o) => `Buraya koyarsan aynı anda iki ikili dizin olur. ${cap(o.who)} yalnızca birini kapatabilir.`,
      placeTwo: () => "Buraya koy: üçüncü noktası boş bir ikili, üçleme tehdidi demek.",
      placeCross: () => "Bu kavşağı al: dört çizgiye bağlı, taşın sonra rahat hareket eder.",
      place: () => "Buraya koy: taşların dağınık kalır ve sıkıştırılması zorlaşır.",
      moveMill: (o) => `Taşı buraya götür, üçleme yap ve ${o.of} bir taşını al.`,
      moveDouble: () => "Burada üçleme yap. Sonraki hamlede geri dönüp diğerini kapatırsın: çifte üçleme.",
      moveBlock: (o) => `Buraya git ve kapat: ${o.who} bu noktada üçleme yapabilirdi.`,
      moveOpen: (o) => `Üçlemeni aç. ${cap(o.who)} boşluğa ulaşamaz, sonraki hamlede yeniden kapatırsın.`,
      moveTrap: (o) => `Buraya git ve ${o.of} taşlarını sıkıştır. Hamlesi kalmayan kaybeder.`,
      move: () => "Bu hamle taşlarını güvende ve hareketli tutar.",
      flyMill: (o) => `Buraya uç, üçleme yap ve ${o.of} bir taşını al.`,
      flyBlock: (o) => `Buraya uç ve ${o.of} yapmak üzere olduğu üçlemeyi kapat.`,
      fly: () => "Buraya uç: üç taşın tehlikeden uzak kalır.",
      takeThreat: () => "Bunu al: bir üçlemeyi tamamlamaya yardım etmek üzereydi.",
      takeBlock: () => "Bunu al: senin ikili dizini kapatıyor.",
      takeMill: (o) => `${cap(o.of)} bütün taşları üçlemede, bu yüzden üçlemeden de taş alabilirsin. En çok bu taş acıtır.`,
      take: () => "Bunu al: karşı tarafın en işe yarar taşı bu.",
    },
    hop: {
      idle: ["Sıra sende.", "Hazır olduğunda."],
      think: ["Bir düşüneyim…", "Hangi nokta…"],
      nervous: ["Güzel üçleme.", "Bunu görmemiştim."],
      happy: ["İşe yaradı.", "Bir taş aldım."],
      win: ["İyi oyundu. Bu sefer ben kazandım.", "Bu sefer önce ben vardım."],
      lost: ["İyi oynadın, beni yendin.", "İyi oyundu. Bir daha?"],
    },
  },
  fr: {
    board: "Plateau du jeu du moulin",
    help: "Posez vos 9 pions, puis faites-les glisser le long des lignes. Trois alignés font un moulin : vous retirez un pion adverse. À 3 pions, vous pouvez voler.",
    white: "Blancs",
    black: "Noirs",
    whiteTurn: "Aux Blancs",
    blackTurn: "Aux Noirs",
    whiteWins: "Les Blancs gagnent !",
    blackWins: "Les Noirs gagnent !",
    you: "Vous",
    empty: "libre",
    toPlace: (n) => `${n} à poser`,
    onBoard: (n) => `${n} en jeu`,
    flyingTag: "en vol",
    yourPlace: "À vous : posez un pion sur un point libre.",
    yourMove: "À vous : glissez un pion vers un point libre voisin.",
    yourFly: "Plus que trois pions : vous pouvez voler vers n'importe quel point libre.",
    yourTake: (o) => `Moulin ! Touchez un pion lumineux ${o.of} pour le retirer.`,
    sidePrompt: (side, what) => {
      const w = side === 1 ? "Blancs" : "Noirs";
      if (what === "take") return `Moulin des ${side === 1 ? "Blancs" : "Noirs"} ! Retirez un pion ${side === 1 ? "noir" : "blanc"}.`;
      return what === "place" ? `${w} : posez un pion.` : what === "move" ? `${w} : glissez un pion.` : `${w} : plus que trois, faites voler un pion.`;
    },
    hopMill: "Moulin. Je vous prends un pion.",
    millBy: (n) => `${n} a fermé un moulin.`,
    hopFlies: "Il me reste trois pions, je peux donc voler.",
    stuck: "Ce pion n'a aucun point libre à côté.",
    safeInMill: "Celui-là est dans un moulin, il est protégé. Choisissez un pion lumineux.",
    noFly: "Sans vol",
    noFlyNext: (on) => (on ? "Sans vol à partir de la prochaine partie." : "Le vol revient à partir de la prochaine partie."),
    noFlyNow: (on) => (on ? "Sans vol : à trois pions, vous avancez toujours d'un pas." : "Vol autorisé : à trois pions, vous volez où vous voulez."),
    onlineWhite: "Vous avez les Blancs cette manche : vous commencez.",
    onlineBlack: "Vous avez les Noirs cette manche. Les Blancs commencent.",
    reason: {
      stones: "Plus que deux pions",
      blocked: "Plus aucun coup possible",
      repeat: "La même position est revenue trois fois",
      quiet: "50 coups sans moulin",
    },
    winBody: "Bien joué. Une autre partie ?",
    loseBody: "Hops l'emporte cette fois. On réessaie ?",
    drawBody: "Personne n'a pu percer. Une autre ?",
    opp: { hop: { who: "Hops", of: "de Hops" }, friend: { who: "votre adversaire", of: "de votre adversaire" } },
    teach: {
      placeMill: (o) => `Posez ici pour fermer un moulin, puis retirez un pion ${o.of}.`,
      placeBlock: (o) => `Bloquez ce point : ${o.who} a deux pions alignés et fermerait un moulin ici.`,
      placeFork: (o) => `Posez ici pour avoir deux lignes de deux d'un coup. ${cap(o.who)} ne peut en bloquer qu'une.`,
      placeTwo: () => "Posez ici : deux pions alignés avec le troisième point libre, c'est une menace de moulin.",
      placeCross: () => "Prenez ce carrefour : il relie quatre lignes, votre pion pourra bouger plus tard.",
      place: () => "Posez ici : vos pions restent bien répartis et difficiles à bloquer.",
      moveMill: (o) => `Allez ici pour fermer un moulin et retirer un pion ${o.of}.`,
      moveDouble: () => "Fermez un moulin ici. Au tour suivant, revenez en arrière et fermez l'autre : un double moulin.",
      moveBlock: (o) => `Allez ici pour bloquer : ${o.who} pourrait fermer un moulin sur ce point.`,
      moveOpen: (o) => `Ouvrez votre moulin. ${cap(o.who)} ne peut pas atteindre le trou, vous le refermez au tour suivant.`,
      moveTrap: (o) => `Allez ici pour enfermer les pions ${o.of}. Celui qui ne peut plus bouger perd.`,
      move: () => "Ce coup garde vos pions à l'abri et libres de bouger.",
      flyMill: (o) => `Volez ici pour fermer un moulin et retirer un pion ${o.of}.`,
      flyBlock: (o) => `Volez ici pour bloquer le moulin que ${o.who} allait fermer.`,
      fly: () => "Volez ici : vos trois pions restent hors de danger.",
      takeThreat: () => "Retirez celui-ci : il allait aider à fermer un moulin.",
      takeBlock: () => "Retirez celui-ci : il bloque votre ligne de deux.",
      takeMill: (o) => `Tous les pions ${o.of} sont dans des moulins, vous pouvez donc en prendre un dans un moulin. Celui-ci fait le plus mal.`,
      take: () => "Retirez celui-ci : c'est le pion le plus utile d'en face.",
    },
    hop: {
      idle: ["À vous.", "Quand vous voulez."],
      think: ["Voyons voir…", "Quel point choisir…"],
      nervous: ["Joli moulin.", "Je ne l'avais pas vu."],
      happy: ["Ça a marché.", "Et un de moins."],
      win: ["Belle partie. Celle-ci est pour moi.", "Cette fois, je suis arrivé le premier."],
      lost: ["Bien joué, vous m'avez eu.", "Belle partie. Une autre ?"],
    },
  },
  de: {
    board: "Mühle-Spielbrett",
    help: "Setz deine 9 Steine, dann zieh sie entlang der Linien. Drei in einer Reihe sind eine Mühle: Du nimmst einen gegnerischen Stein. Mit 3 Steinen darfst du springen.",
    white: "Weiß",
    black: "Schwarz",
    whiteTurn: "Weiß ist dran",
    blackTurn: "Schwarz ist dran",
    whiteWins: "Weiß gewinnt!",
    blackWins: "Schwarz gewinnt!",
    you: "Du",
    empty: "frei",
    toPlace: (n) => `${n} zu setzen`,
    onBoard: (n) => `${n} auf dem Brett`,
    flyingTag: "springt",
    yourPlace: "Du bist dran: Setz einen Stein auf einen freien Punkt.",
    yourMove: "Du bist dran: Zieh einen Stein auf einen freien Nachbarpunkt.",
    yourFly: "Nur noch drei Steine: Du darfst auf jeden freien Punkt springen.",
    yourTake: (o) => `Mühle! Tippe einen leuchtenden Stein ${o.of} an, um ihn zu nehmen.`,
    sidePrompt: (side, what) => {
      const w = side === 1 ? "Weiß" : "Schwarz";
      if (what === "take") return `${w} hat eine Mühle: Nimm einen ${side === 1 ? "schwarzen" : "weißen"} Stein.`;
      return what === "place" ? `${w}: Setz einen Stein.` : what === "move" ? `${w}: Zieh einen Stein.` : `${w}: Nur noch drei, spring mit einem Stein.`;
    },
    hopMill: "Mühle. Ich nehme mir einen von deinen.",
    millBy: (n) => `${n} hat eine Mühle geschlossen.`,
    hopFlies: "Ich habe nur noch drei Steine, jetzt darf ich springen.",
    stuck: "Dieser Stein hat keinen freien Punkt neben sich.",
    safeInMill: "Der steht in einer Mühle und ist geschützt. Nimm einen leuchtenden Stein.",
    noFly: "Ohne Springen",
    noFlyNext: (on) => (on ? "Ab dem nächsten Spiel ohne Springen." : "Ab dem nächsten Spiel wird wieder gesprungen."),
    noFlyNow: (on) => (on ? "Ohne Springen: Auch mit drei Steinen ziehst du nur einen Schritt." : "Springen erlaubt: Mit drei Steinen springst du auf jeden freien Punkt."),
    onlineWhite: "Du spielst diese Runde Weiß und fängst an.",
    onlineBlack: "Du spielst diese Runde Schwarz. Weiß fängt an.",
    reason: {
      stones: "Nur noch zwei Steine",
      blocked: "Kein Zug mehr möglich",
      repeat: "Dieselbe Stellung kam dreimal vor",
      quiet: "50 Züge ohne Mühle",
    },
    winBody: "Gut gespielt. Noch ein Spiel?",
    loseBody: "Diesmal war Hops vorn. Noch mal?",
    drawBody: "Keiner kam durch. Noch eins?",
    opp: { hop: { who: "Hops", of: "von Hops" }, friend: { who: "dein Gegner", of: "von deinem Gegner" } },
    teach: {
      placeMill: (o) => `Setz hierhin, schließ eine Mühle und nimm dann einen Stein ${o.of}.`,
      placeBlock: (o) => `Blockier diesen Punkt: ${cap(o.who)} hat hier zwei in einer Reihe und würde eine Mühle schließen.`,
      placeFork: (o) => `Setz hierhin, dann hast du zwei offene Zweierreihen auf einmal. ${cap(o.who)} kann nur eine blockieren.`,
      placeTwo: () => "Setz hierhin: zwei in einer Reihe mit freiem drittem Punkt sind eine Mühlendrohung.",
      placeCross: () => "Nimm diese Kreuzung: Sie verbindet vier Linien, dein Stein bleibt später beweglich.",
      place: () => "Setz hierhin: Deine Steine bleiben verteilt und schwer zu blockieren.",
      moveMill: (o) => `Zieh hierhin, schließ eine Mühle und nimm einen Stein ${o.of}.`,
      moveDouble: () => "Schließ hier eine Mühle. Im nächsten Zug ziehst du zurück und schließt die andere: eine Zwickmühle.",
      moveBlock: (o) => `Zieh hierhin und blockier: ${cap(o.who)} könnte auf diesem Punkt eine Mühle schließen.`,
      moveOpen: (o) => `Öffne deine Mühle. ${cap(o.who)} kommt nicht an die Lücke, also schließt du sie im nächsten Zug wieder.`,
      moveTrap: (o) => `Zieh hierhin und schließ die Steine ${o.of} ein. Wer nicht mehr ziehen kann, verliert.`,
      move: () => "Dieser Zug hält deine Steine sicher und beweglich.",
      flyMill: (o) => `Spring hierhin, schließ eine Mühle und nimm einen Stein ${o.of}.`,
      flyBlock: (o) => `Spring hierhin und blockier die Mühle, die ${o.who} gleich schließen würde.`,
      fly: () => "Spring hierhin: Deine drei Steine bleiben aus der Gefahr.",
      takeThreat: () => "Nimm diesen: Er hätte gleich eine Mühle geschlossen.",
      takeBlock: () => "Nimm diesen: Er blockiert deine Zweierreihe.",
      takeMill: (o) => `Alle Steine ${o.of} stehen in Mühlen, also darfst du einen aus einer Mühle nehmen. Dieser tut am meisten weh.`,
      take: () => "Nimm diesen: Es ist der nützlichste Stein der anderen Seite.",
    },
    hop: {
      idle: ["Du bist dran.", "Wann immer du bereit bist."],
      think: ["Mal überlegen…", "Welcher Punkt jetzt…"],
      nervous: ["Schöne Mühle.", "Das hab ich nicht kommen sehen."],
      happy: ["Hat geklappt.", "Einer weniger."],
      win: ["Gutes Spiel. Das geht an mich.", "Diesmal war ich schneller."],
      lost: ["Gut gespielt, du hast mich.", "Gutes Spiel. Noch eins?"],
    },
  },
  pl: {
    board: "Plansza do młynka",
    help: "Ustaw 9 pionków, potem przesuwaj je po liniach. Trzy w jednej linii to młynek: zdejmij jeden pionek przeciwnika. Gdy zostaną ci 3, możesz latać.",
    white: "Białe",
    black: "Czarne",
    whiteTurn: "Ruch białych",
    blackTurn: "Ruch czarnych",
    whiteWins: "Białe wygrywają!",
    blackWins: "Czarne wygrywają!",
    you: "Ty",
    empty: "wolne",
    toPlace: (n) => `Do ustawienia: ${n}`,
    onBoard: (n) => `Na planszy: ${n}`,
    flyingTag: "latanie",
    yourPlace: "Twój ruch: postaw pionek na dowolnym wolnym polu.",
    yourMove: "Twój ruch: przesuń pionek na wolne sąsiednie pole.",
    yourFly: "Zostały ci trzy pionki: możesz przelecieć jednym na dowolne wolne pole.",
    yourTake: (o) => `Młynek! Stuknij jeden ze świecących pionków ${o.of}, żeby go zdjąć.`,
    sidePrompt: (side, what) => {
      const w = side === 1 ? "Białe" : "Czarne";
      if (what === "take") return `${w} zamknęły młynek: zdejmij ${side === 1 ? "czarny" : "biały"} pionek.`;
      return what === "place" ? `${w}: ustaw pionek.` : what === "move" ? `${w}: przesuń pionek.` : `${w}: zostały trzy, leć pionkiem.`;
    },
    hopMill: "Młynek. Zdejmuję jeden z twoich pionków.",
    millBy: (n) => `${n} zamyka młynek.`,
    hopFlies: "Zostały mi trzy pionki, więc teraz mogę latać.",
    stuck: "Ten pionek nie ma obok wolnego pola.",
    safeInMill: "Ten stoi w młynku, więc jest bezpieczny. Wybierz świecący pionek.",
    noFly: "Bez latania",
    noFlyNext: (on) => (on ? "Od następnej gry bez latania." : "Od następnej gry latanie wraca."),
    noFlyNow: (on) => (on ? "Bez latania: z trzema pionkami nadal ruszasz się o jedno pole." : "Latanie włączone: gdy zostaną ci trzy pionki, możesz latać."),
    onlineWhite: "W tej rundzie grasz białymi, więc zaczynasz.",
    onlineBlack: "W tej rundzie grasz czarnymi. Najpierw ruch białych, potem twój.",
    reason: {
      stones: "Zostały dwa pionki",
      blocked: "Brak ruchów",
      repeat: "Ta sama pozycja po raz trzeci",
      quiet: "50 ruchów bez młynka",
    },
    winBody: "Dobra gra. Jeszcze raz?",
    loseBody: "Hops był szybszy. Spróbujesz jeszcze raz?",
    drawBody: "Nikt nie przebił obrony. Jeszcze raz?",
    opp: { hop: { who: "Hops", of: "Hopsa" }, friend: { who: "przeciwnik", of: "przeciwnika" } },
    teach: {
      placeMill: (o) => `Postaw tu, żeby zamknąć młynek i zdjąć jeden z pionków ${o.of}.`,
      placeBlock: (o) => `Zablokuj to pole: ${o.who} ma tu dwa w linii i zamknie młynek.`,
      placeFork: (o) => `Postaw tu, żeby zrobić dwie pary naraz. ${cap(o.who)} zablokuje tylko jedną.`,
      placeTwo: () => "Postaw tu: dwa w linii i wolne trzecie pole to groźba młynka.",
      placeCross: () => "Zajmij to skrzyżowanie: łączy cztery linie, więc pionek później łatwo się ruszy.",
      place: () => "Postaw tu: pionki będą rozproszone i trudne do zablokowania.",
      moveMill: (o) => `Przesuń tu, żeby zamknąć młynek i zdjąć jeden z pionków ${o.of}.`,
      moveDouble: () => "Zamknij tu młynek. W następnej turze cofnij się i zamknij pierwszy ponownie: podwójny młynek.",
      moveBlock: (o) => `Przesuń tu, żeby zablokować: ${o.who} mógłby w następnej turze zamknąć na tym polu młynek.`,
      moveOpen: (o) => `Otwórz swój młynek. ${cap(o.who)} nie sięgnie do luki, więc w następnej turze zamkniesz go znowu.`,
      moveTrap: (o) => `Przesuń tu, żeby unieruchomić pionki ${o.of}. Strona bez ruchów przegrywa.`,
      move: () => "Ten ruch chroni twoje pionki i zostawia im swobodę.",
      flyMill: (o) => `Przeleć tu, żeby zamknąć młynek i zdjąć jeden z pionków ${o.of}.`,
      flyBlock: (o) => `Przeleć tu, żeby zablokować młynek, który zaraz zamknie ${o.who}.`,
      fly: () => "Przeleć tu: twoje trzy pionki będą bezpieczne.",
      takeThreat: () => "Zdejmij ten pionek: zaraz pomógłby zamknąć młynek.",
      takeBlock: () => "Zdejmij ten pionek: blokuje twoje dwa w linii.",
      takeMill: (o) => `Wszystkie pionki ${o.of} stoją w młynkach, więc możesz zdjąć jeden z młynka. Ten zaboli najbardziej.`,
      take: () => "Zdejmij ten pionek: to najprzydatniejszy pionek przeciwnika.",
    },
    hop: {
      idle: ["Twój ruch.", "Czekam na ciebie."],
      think: ["Niech pomyślę…", "Które pole teraz…"],
      nervous: ["Ładny młynek.", "To mnie zaskoczyło."],
      happy: ["Udało się.", "Mam jednego."],
      win: ["Dobra gra. Ta jest moja.", "Tym razem wygrywam ja."],
      lost: ["Dobrze zagrane. Jesteś górą.", "Dobra gra. Jeszcze raz?"],
    },
  },
};

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
