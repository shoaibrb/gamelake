import type { Locale } from "@/lib/i18n";

type Teach = {
  only: (tile: string) => string;
  out: (tile: string) => string;
  block: (tile: string, n: number, a?: number, b?: number) => string;
  double: (tile: string, n: number) => string;
  heavy: (tile: string, pips: number) => string;
  keep: (tile: string, n: number, count: number) => string;
  safe: (tile: string) => string;
  start: (tile: string) => string;
  draw: (a: number, b: number) => string;
  pass: (a: number, b: number) => string;
};

export type DominoStrings = {
  help: string;
  table: string;
  hand: string;
  hopHand: (n: number) => string;
  boneyard: string;
  boneLeft: (n: number) => string;
  /** The plate's count: "6 in hand". */
  inHand: (n: number) => string;
  /** The online ticket on the start screen: its button. */
  getCode: string;
  rules: string;
  drawRules: string;
  blockRules: string;
  target: (n: number) => string;
  you: string;
  hop: string;
  round: (n: number) => string;
  /** Prompt when nothing in your hand fits. */
  mustDraw: string;
  youPass: string;
  chooseEnd: string;
  noFit: string;
  left: string;
  right: string;
  youStart: (tile: string) => string;
  hopStart: (tile: string) => string;
  hopDrew: (n: number) => string;
  hopPass: string;
  hopLast: string;
  youDouble: string;
  roundWon: string;
  roundLost: string;
  roundTie: string;
  domino: string;
  blocked: string;
  /** "Hops was left holding 23 pips." */
  leftWith: (hopLeft: boolean, n: number) => string;
  pipsCompare: (you: number, hop: number) => string;
  gain: (who: string, n: number) => string;
  nextRound: string;
  matchWon: string;
  matchLost: string;
  rounds: string;
  points: string;
  teach: Teach;
  /* online: the other seat is a person, named */
  theirHand: (name: string, n: number) => string;
  youLead: (tile: string) => string;
  theyLead: (name: string) => string;
  theyDrew: (name: string, n: number) => string;
  theyPass: (name: string) => string;
  theyLast: (name: string) => string;
  theyWinRound: (name: string) => string;
  /** "Sam was left holding 23 pips." */
  theyLeftWith: (name: string, n: number) => string;
  pipsVs: (name: string, you: number, them: number) => string;
  waitNext: (name: string) => string;
};

export const dominoStrings: Record<Locale, DominoStrings> = {
  en: {
    help: "Tap a lifted tile to play it (or drag it to an end). Match the number on an open end. First to empty their hand wins the round and scores the pips left in the other hand.",
    table: "Dominoes table",
    hand: "Your tiles",
    hopHand: (n) => `Hops has ${n} tile${n === 1 ? "" : "s"}`,
    boneyard: "Boneyard",
    boneLeft: (n) => `${n} left in the boneyard`,
    inHand: (n) => `${n} in hand`,
    getCode: "Get a code",
    rules: "Rules",
    drawRules: "Draw",
    blockRules: "Block",
    target: (n) => `First to ${n}`,
    you: "You",
    hop: "Hops",
    round: (n) => `Round ${n}`,
    mustDraw: "No tile fits. Tap the boneyard to draw one.",
    youPass: "Nothing fits, so you pass.",
    chooseEnd: "It fits both ends. Tap the end you want.",
    noFit: "That tile doesn't match an open end.",
    left: "Left end",
    right: "Right end",
    youStart: (t) => `You hold the ${t}, so you start! Tap it.`,
    hopStart: (t) => `I have the ${t}, so I start!`,
    hopDrew: (n) =>
      n === 1
        ? "Hmm, I had to draw a tile."
        : `I had to draw ${n} tiles!`,
    hopPass: "I can't play anything. Pass!",
    hopLast: "One tile left… watch out!",
    youDouble: "A double! Nice one.",
    roundWon: "You win the round!",
    roundLost: "Hops wins the round",
    roundTie: "A tied round",
    domino: "Domino! Every tile played.",
    blocked: "Blocked! Nobody can play, so the lighter hand wins.",
    leftWith: (h, n) =>
      h
        ? `Hops was left holding ${n} pips.`
        : `You were left holding ${n} pips.`,
    pipsCompare: (y, h) => `Pips left: you ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Next round",
    matchWon: "You won the match!",
    matchLost: "Hops won the match",
    rounds: "Rounds",
    points: "Points",
    teach: {
      only: (t) => `Only your ${t} fits, so play it.`,
      out: (t) => `Play your last tile, the ${t}, and win the round!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `Hops drew when the ends were ${a} and ${b}, so he probably has no ${n}s. Play the ${t} to make an end ${n}.`
          : `All the other ${n}s are already out, so Hops can't have one. Play the ${t} to make an end ${n}.`,
      double: (t, n) =>
        `Get rid of the double ${n} now: doubles only match one number, so they easily get stuck in your hand.`,
      heavy: (t, p) =>
        `Play your heavy ${t} early (${p} pips) so you don't get caught with lots of points.`,
      keep: (t, n, c) =>
        `Play the ${t} and keep an end ${n}: you have ${c} tiles with a ${n}, so you can always answer.`,
      safe: (t) =>
        `The ${t} is a good choice: it leaves you tiles that fit next turn.`,
      start: (t) =>
        `You hold the ${t}, the highest tile, so you have to start with it.`,
      draw: (a, b) =>
        `None of your tiles has a ${a} or a ${b}. Tap the boneyard and draw until one fits.`,
      pass: (a, b) =>
        `None of your tiles has a ${a} or a ${b}, and there's nothing left to draw, so you pass.`,
    },
    theirHand: (who, n) => `${who} has ${n} tile${n === 1 ? "" : "s"}`,
    youLead: (t) => `Your lead! Start with your ${t}.`,
    theyLead: (who) => `${who} leads this round…`,
    theyDrew: (who, n) => (n === 1 ? `${who} had to draw a tile.` : `${who} had to draw ${n} tiles!`),
    theyPass: (who) => `${who} can't play and passes. Your turn!`,
    theyLast: (who) => `${who} has one tile left… watch out!`,
    theyWinRound: (who) => `${who} wins the round`,
    theyLeftWith: (who, n) => `${who} was left holding ${n} pips.`,
    pipsVs: (who, y, t) => `Pips left: you ${y}, ${who} ${t}.`,
    waitNext: (who) => `Waiting for ${who}…`,
  },
  es: {
    help: "Toca una ficha levantada para jugarla (o arrástrala a un extremo). Debe coincidir con el número de un extremo abierto. Quien se queda sin fichas gana la ronda y suma los puntos que le quedan al rival.",
    table: "Mesa de dominó",
    hand: "Tus fichas",
    hopHand: (n) => `Hops tiene ${n} ficha${n === 1 ? "" : "s"}`,
    boneyard: "Pozo",
    boneLeft: (n) => `Quedan ${n} en el pozo`,
    inHand: (n) => `${n} en mano`,
    getCode: "Obtener un código",
    rules: "Reglas",
    drawRules: "Robar",
    blockRules: "Bloqueo",
    target: (n) => `A ${n} puntos`,
    you: "Tú",
    hop: "Hops",
    round: (n) => `Ronda ${n}`,
    mustDraw: "No te cabe ninguna ficha. Toca el pozo para robar.",
    youPass: "No te cabe nada: pasas.",
    chooseEnd: "Cabe en los dos extremos. Toca el que quieras.",
    noFit: "Esa ficha no casa con ningún extremo.",
    left: "Extremo izquierdo",
    right: "Extremo derecho",
    youStart: (t) => `Tienes el ${t}, así que sales tú. ¡Tócalo!`,
    hopStart: (t) => `Tengo el ${t}, así que salgo yo.`,
    hopDrew: (n) =>
      n === 1
        ? "Mmm, tuve que robar una ficha."
        : `¡Tuve que robar ${n} fichas!`,
    hopPass: "No puedo jugar nada. ¡Paso!",
    hopLast: "Me queda una ficha… ¡cuidado!",
    youDouble: "¡Un doble! Muy bien.",
    roundWon: "¡Ganas la ronda!",
    roundLost: "Hops gana la ronda",
    roundTie: "Ronda empatada",
    domino: "¡Dominó! Todas las fichas jugadas.",
    blocked: "¡Tranque! Nadie puede jugar y gana la mano con menos puntos.",
    leftWith: (h, n) =>
      h
        ? `A Hops le quedaron ${n} puntos.`
        : `Te quedaron ${n} puntos en la mano.`,
    pipsCompare: (y, h) => `Puntos en mano: tú ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Siguiente ronda",
    matchWon: "¡Ganaste la partida!",
    matchLost: "Hops ganó la partida",
    rounds: "Rondas",
    points: "Puntos",
    teach: {
      only: (t) => `Solo te cabe el ${t}, así que juégalo.`,
      out: (t) => `Juega tu última ficha, el ${t}, ¡y gana la ronda!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `Hops robó cuando los extremos eran ${a} y ${b}, así que seguramente no tiene ningún ${n}. Juega el ${t} para dejar un ${n} en la punta.`
          : `Ya salieron todos los demás ${n}, así que Hops no puede tener ninguno. Juega el ${t} para dejar un ${n} en la punta.`,
      double: (t, n) =>
        `Quítate el doble ${n} ahora: los dobles solo casan con un número y se quedan atascados en la mano.`,
      heavy: (t, p) =>
        `Juega pronto tu ${t}, que pesa ${p} puntos, para que no te pillen con muchos puntos.`,
      keep: (t, n, c) =>
        `Juega el ${t} y deja un ${n} en la punta: tienes ${c} fichas con ${n}, así que siempre podrás responder.`,
      safe: (t) =>
        `El ${t} es buena opción: te deja fichas que caben en el próximo turno.`,
      start: (t) =>
        `Tienes el ${t}, la ficha más alta, así que sales con ella.`,
      draw: (a, b) =>
        `Ninguna de tus fichas tiene ${a} ni ${b}. Toca el pozo y roba hasta que te quepa una.`,
      pass: (a, b) =>
        `Ninguna de tus fichas tiene ${a} ni ${b} y el pozo está vacío, así que pasas.`,
    },
    theirHand: (who, n) => `${who} tiene ${n} ficha${n === 1 ? "" : "s"}`,
    youLead: (t) => `¡Sales tú! Empieza con tu ${t}.`,
    theyLead: (who) => `En esta ronda sale ${who}…`,
    theyDrew: (who, n) => (n === 1 ? `${who} tuvo que robar una ficha.` : `¡${who} tuvo que robar ${n} fichas!`),
    theyPass: (who) => `${who} no puede jugar y pasa. ¡Te toca!`,
    theyLast: (who) => `A ${who} le queda una ficha… ¡ojo!`,
    theyWinRound: (who) => `${who} gana la ronda`,
    theyLeftWith: (who, n) => `A ${who} le quedaron ${n} puntos.`,
    pipsVs: (who, y, t) => `Puntos en mano: tú ${y}, ${who} ${t}.`,
    waitNext: (who) => `Esperando a ${who}…`,
  },
  pt: {
    help: "Toque numa peça levantada para jogá-la (ou arraste até uma ponta). Ela precisa combinar com o número de uma ponta. Quem bater primeiro ganha a rodada e marca os pontos que sobraram na mão do outro.",
    table: "Mesa de dominó",
    hand: "Suas peças",
    hopHand: (n) => `Hops tem ${n} peça${n === 1 ? "" : "s"}`,
    boneyard: "Monte",
    boneLeft: (n) => `${n} no monte`,
    inHand: (n) => `${n} na mão`,
    getCode: "Pegar um código",
    rules: "Regras",
    drawRules: "Comprar",
    blockRules: "Bloqueio",
    target: (n) => `Até ${n} pontos`,
    you: "Você",
    hop: "Hops",
    round: (n) => `Rodada ${n}`,
    mustDraw: "Nenhuma peça encaixa. Toque no monte para comprar.",
    youPass: "Nada encaixa, então você passa.",
    chooseEnd: "Encaixa nas duas pontas. Toque na que quiser.",
    noFit: "Essa peça não combina com nenhuma ponta.",
    left: "Ponta esquerda",
    right: "Ponta direita",
    youStart: (t) => `Você tem a ${t}, então começa! Toque nela.`,
    hopStart: (t) => `Eu tenho a ${t}, então eu começo!`,
    hopDrew: (n) =>
      n === 1
        ? "Hmm, tive que comprar uma peça."
        : `Tive que comprar ${n} peças!`,
    hopPass: "Não consigo jogar nada. Passo!",
    hopLast: "Só me resta uma peça… cuidado!",
    youDouble: "Uma carroça! Boa.",
    roundWon: "Você ganhou a rodada!",
    roundLost: "Hops ganhou a rodada",
    roundTie: "Rodada empatada",
    domino: "Bateu! Todas as peças jogadas.",
    blocked: "Trancou! Ninguém pode jogar, e ganha a mão com menos pontos.",
    leftWith: (h, n) =>
      h
        ? `O Hops ficou com ${n} pontos na mão.`
        : `Você ficou com ${n} pontos na mão.`,
    pipsCompare: (y, h) => `Pontos na mão: você ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Próxima rodada",
    matchWon: "Você ganhou a partida!",
    matchLost: "Hops ganhou a partida",
    rounds: "Rodadas",
    points: "Pontos",
    teach: {
      only: (t) => `Só a sua ${t} encaixa, então jogue ela.`,
      out: (t) => `Jogue sua última peça, a ${t}, e ganhe a rodada!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `O Hops comprou quando as pontas eram ${a} e ${b}, então ele provavelmente não tem nenhum ${n}. Jogue a ${t} para deixar uma ponta ${n}.`
          : `Todos os outros ${n} já saíram, então o Hops não pode ter nenhum. Jogue a ${t} para deixar uma ponta ${n}.`,
      double: (t, n) =>
        `Livre-se da carroça de ${n} agora: ela só combina com um número e costuma encalhar na mão.`,
      heavy: (t, p) =>
        `Jogue logo a sua ${t}, que vale ${p} pontos, para não ser pego com muitos pontos.`,
      keep: (t, n, c) =>
        `Jogue a ${t} e deixe uma ponta ${n}: você tem ${c} peças com ${n}, então sempre terá resposta.`,
      safe: (t) =>
        `A ${t} é uma boa escolha: deixa você com peças que encaixam na próxima vez.`,
      start: (t) => `Você tem a ${t}, a peça mais alta, então começa com ela.`,
      draw: (a, b) =>
        `Nenhuma peça sua tem ${a} ou ${b}. Toque no monte e compre até uma encaixar.`,
      pass: (a, b) =>
        `Nenhuma peça sua tem ${a} ou ${b} e o monte acabou, então você passa.`,
    },
    theirHand: (who, n) => `${who} tem ${n} peça${n === 1 ? "" : "s"}`,
    youLead: (t) => `Você abre! Comece com a sua ${t}.`,
    theyLead: (who) => `Nesta rodada quem abre é ${who}…`,
    theyDrew: (who, n) => (n === 1 ? `${who} teve que comprar uma peça.` : `${who} teve que comprar ${n} peças!`),
    theyPass: (who) => `${who} não tem jogo e passa. Sua vez!`,
    theyLast: (who) => `${who} só tem uma peça… cuidado!`,
    theyWinRound: (who) => `${who} vence a rodada`,
    theyLeftWith: (who, n) => `${who} ficou com ${n} pontos na mão.`,
    pipsVs: (who, y, t) => `Pontos na mão: você ${y}, ${who} ${t}.`,
    waitNext: (who) => `Esperando ${who}…`,
  },
  tr: {
    help: "Oynamak için yükselen bir taşa dokun (ya da bir uca sürükle). Taş, açık uçlardan birindeki sayıya uymalı. Elini ilk bitiren eli kazanır ve rakibin elinde kalan puanları alır.",
    table: "Domino masası",
    hand: "Taşların",
    hopHand: (n) => `Hops'un ${n} taşı var`,
    boneyard: "Pazar",
    boneLeft: (n) => `Pazarda ${n} taş kaldı`,
    inHand: (n) => `Elde ${n}`,
    getCode: "Kod al",
    rules: "Kurallar",
    drawRules: "Çekmeli",
    blockRules: "Bloklu",
    target: (n) => `${n} puana kadar`,
    you: "Sen",
    hop: "Hops",
    round: (n) => `${n}. el`,
    mustDraw: "Hiçbir taş uymuyor. Taş çekmek için pazara dokun.",
    youPass: "Hiçbir taş uymuyor, pas geçiyorsun.",
    chooseEnd: "İki uca da uyuyor. İstediğin uca dokun.",
    noFit: "Bu taş hiçbir açık uca uymuyor.",
    left: "Sol uç",
    right: "Sağ uç",
    youStart: (t) => `${t} sende, o yüzden sen başlıyorsun! Ona dokun.`,
    hopStart: (t) => `${t} bende, o yüzden ben başlıyorum!`,
    hopDrew: (n) =>
      n === 1
        ? "Hmm, bir taş çekmem gerekti."
        : `${n} taş çekmem gerekti!`,
    hopPass: "Hiçbir şey oynayamıyorum. Pas!",
    hopLast: "Tek taşım kaldı… dikkat et!",
    youDouble: "Bir çift! Güzel.",
    roundWon: "Eli kazandın!",
    roundLost: "Eli Hops kazandı",
    roundTie: "El berabere",
    domino: "Domino! Bütün taşlar oynandı.",
    blocked: "Oyun kilitlendi! Kimse oynayamıyor, eli hafif olan kazanır.",
    leftWith: (h, n) =>
      h ? `Hops elinde ${n} puanla kaldı.` : `Elinde ${n} puanla kaldın.`,
    pipsCompare: (y, h) => `Eldeki puan: sen ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Sonraki el",
    matchWon: "Maçı kazandın!",
    matchLost: "Maçı Hops kazandı",
    rounds: "El",
    points: "Puan",
    teach: {
      only: (t) => `Sadece ${t} uyuyor, onu oyna.`,
      out: (t) => `Son taşın ${t} taşını oyna ve eli kazan!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `Uçlar ${a} ve ${b} iken Hops taş çekti, yani muhtemelen hiç ${n}'i yok. ${t} taşını oynayıp ucu ${n} yap.`
          : `Diğer bütün ${n}'ler çıktı, yani Hops'ta hiç ${n} olamaz. ${t} taşını oynayıp ucu ${n} yap.`,
      double: (t, n) =>
        `Çift ${n}'i şimdi elden çıkar: çiftler tek bir sayıya uyar, kolayca elde kalır.`,
      heavy: (t, p) =>
        `Ağır ${t} taşını (${p} puan) erken oyna ki elinde çok puanla yakalanma.`,
      keep: (t, n, c) =>
        `${t} taşını oyna ve ucu ${n} bırak: elinde ${n} olan ${c} taş var, her zaman cevap verebilirsin.`,
      safe: (t) => `${t} iyi bir seçim: sonraki turda uyacak taşların kalıyor.`,
      start: (t) =>
        `En yüksek taş olan ${t} sende, o yüzden onunla başlamalısın.`,
      draw: (a, b) =>
        `Hiçbir taşında ${a} ya da ${b} yok. Pazara dokun ve uyan bir taş gelene kadar çek.`,
      pass: (a, b) =>
        `Hiçbir taşında ${a} ya da ${b} yok ve pazar boş, o yüzden pas geçiyorsun.`,
    },
    theirHand: (who, n) => `${who} elinde ${n} taş var`,
    youLead: (t) => `Bu el sen açıyorsun! ${t} ile başla.`,
    theyLead: (who) => `Bu eli ${who} açıyor…`,
    theyDrew: (who, n) => (n === 1 ? `${who} bir taş çekmek zorunda kaldı.` : `${who} ${n} taş çekmek zorunda kaldı!`),
    theyPass: (who) => `${who} oynayamıyor, pas geçti. Sıra sende!`,
    theyLast: (who) => `${who} elinde tek taş kaldı… dikkat!`,
    theyWinRound: (who) => `Eli ${who} kazandı`,
    theyLeftWith: (who, n) => `${who} elinde ${n} puan kaldı.`,
    pipsVs: (who, y, t) => `Eldeki puanlar: sen ${y}, ${who} ${t}.`,
    waitNext: (who) => `${who} bekleniyor…`,
  },
  fr: {
    help: "Touchez un domino surélevé pour le jouer (ou faites-le glisser vers un bout). Il doit correspondre au chiffre d'un bout libre. Le premier à vider sa main gagne la manche et marque les points restés chez l'autre.",
    table: "Table de dominos",
    hand: "Vos dominos",
    hopHand: (n) => `Hops a ${n} domino${n === 1 ? "" : "s"}`,
    boneyard: "Pioche",
    boneLeft: (n) => `${n} dans la pioche`,
    inHand: (n) => `${n} en main`,
    getCode: "Obtenir un code",
    rules: "Règles",
    drawRules: "Pioche",
    blockRules: "Bloqué",
    target: (n) => `En ${n} points`,
    you: "Vous",
    hop: "Hops",
    round: (n) => `Manche ${n}`,
    mustDraw: "Aucun domino ne va. Touchez la pioche pour piocher.",
    youPass: "Rien ne va : vous passez.",
    chooseEnd: "Il va aux deux bouts. Touchez celui que vous voulez.",
    noFit: "Ce domino ne va à aucun bout.",
    left: "Bout gauche",
    right: "Bout droit",
    youStart: (t) => `Vous avez le ${t}, vous commencez ! Touchez-le.`,
    hopStart: (t) => `J'ai le ${t}, c'est moi qui commence !`,
    hopDrew: (n) =>
      n === 1
        ? "Hmm, j'ai dû piocher un domino."
        : `J'ai dû piocher ${n} dominos !`,
    hopPass: "Je ne peux rien jouer. Je passe !",
    hopLast: "Plus qu'un domino… attention !",
    youDouble: "Un double ! Bien joué.",
    roundWon: "Vous gagnez la manche !",
    roundLost: "Hops gagne la manche",
    roundTie: "Manche nulle",
    domino: "Domino ! Tout est posé.",
    blocked:
      "Partie bloquée ! Personne ne peut jouer, la main la plus légère gagne.",
    leftWith: (h, n) =>
      h
        ? `Hops reste avec ${n} points en main.`
        : `Vous restez avec ${n} points en main.`,
    pipsCompare: (y, h) => `Points en main : vous ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Manche suivante",
    matchWon: "Vous gagnez la partie !",
    matchLost: "Hops gagne la partie",
    rounds: "Manches",
    points: "Points",
    teach: {
      only: (t) => `Seul votre ${t} va, alors jouez-le.`,
      out: (t) => `Posez votre dernier domino, le ${t}, et gagnez la manche !`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `Hops a pioché quand les bouts étaient ${a} et ${b}, donc il n'a sûrement pas de ${n}. Jouez le ${t} pour laisser un ${n} au bout.`
          : `Tous les autres ${n} sont déjà sortis, Hops ne peut pas en avoir. Jouez le ${t} pour laisser un ${n} au bout.`,
      double: (t, n) =>
        `Débarrassez-vous du double ${n} maintenant : un double ne va qu'avec un seul chiffre, il reste vite coincé.`,
      heavy: (t, p) =>
        `Jouez tôt votre gros ${t} (${p} points) pour ne pas être pris avec beaucoup de points.`,
      keep: (t, n, c) =>
        `Jouez le ${t} et gardez un ${n} au bout : vous avez ${c} dominos avec un ${n}, vous pourrez toujours répondre.`,
      safe: (t) =>
        `Le ${t} est un bon choix : il vous laisse des dominos qui iront au prochain tour.`,
      start: (t) =>
        `Vous avez le ${t}, le plus fort domino, vous devez commencer avec.`,
      draw: (a, b) =>
        `Aucun de vos dominos n'a de ${a} ni de ${b}. Touchez la pioche jusqu'à en trouver un qui va.`,
      pass: (a, b) =>
        `Aucun de vos dominos n'a de ${a} ni de ${b} et la pioche est vide : vous passez.`,
    },
    theirHand: (who, n) => `${who} a ${n} domino${n === 1 ? "" : "s"}`,
    youLead: (t) => `À vous d'ouvrir ! Commencez avec votre ${t}.`,
    theyLead: (who) => `${who} ouvre cette manche…`,
    theyDrew: (who, n) => (n === 1 ? `${who} a dû piocher un domino.` : `${who} a dû piocher ${n} dominos !`),
    theyPass: (who) => `${who} ne peut pas jouer et passe. À vous !`,
    theyLast: (who) => `Il ne reste qu'un domino à ${who}… attention !`,
    theyWinRound: (who) => `${who} gagne la manche`,
    theyLeftWith: (who, n) => `Il restait ${n} points à ${who}.`,
    pipsVs: (who, y, t) => `Points en main : vous ${y}, ${who} ${t}.`,
    waitNext: (who) => `On attend ${who}…`,
  },
  de: {
    help: "Tippe einen angehobenen Stein an, um ihn zu legen (oder zieh ihn an ein Ende). Er muss zur Zahl an einem offenen Ende passen. Wer zuerst alle Steine los ist, gewinnt die Runde und bekommt die Augen, die der andere noch hält.",
    table: "Domino-Tisch",
    hand: "Deine Steine",
    hopHand: (n) => `Hops hat ${n} Stein${n === 1 ? "" : "e"}`,
    boneyard: "Talon",
    boneLeft: (n) => `${n} im Talon`,
    inHand: (n) => `${n} auf der Hand`,
    getCode: "Code holen",
    rules: "Regeln",
    drawRules: "Ziehen",
    blockRules: "Block",
    target: (n) => `Bis ${n} Punkte`,
    you: "Du",
    hop: "Hops",
    round: (n) => `Runde ${n}`,
    mustDraw: "Kein Stein passt. Tippe auf den Talon, um zu ziehen.",
    youPass: "Nichts passt, du musst passen.",
    chooseEnd: "Er passt an beide Enden. Tippe auf das gewünschte Ende.",
    noFit: "Dieser Stein passt an kein offenes Ende.",
    left: "Linkes Ende",
    right: "Rechtes Ende",
    youStart: (t) => `Du hast die ${t}, also fängst du an! Tippe sie an.`,
    hopStart: (t) => `Ich habe die ${t}, also fange ich an!`,
    hopDrew: (n) =>
      n === 1
        ? "Hmm, ich musste einen Stein ziehen."
        : `Ich musste ${n} Steine ziehen!`,
    hopPass: "Ich kann nichts legen. Passe!",
    hopLast: "Nur noch ein Stein… pass auf!",
    youDouble: "Ein Pasch! Gut gemacht.",
    roundWon: "Du gewinnst die Runde!",
    roundLost: "Hops gewinnt die Runde",
    roundTie: "Unentschiedene Runde",
    domino: "Domino! Alle Steine gelegt.",
    blocked: "Blockiert! Keiner kann legen, die leichtere Hand gewinnt.",
    leftWith: (h, n) =>
      h
        ? `Hops blieb auf ${n} Augen sitzen.`
        : `Du bliebst auf ${n} Augen sitzen.`,
    pipsCompare: (y, h) => `Augen auf der Hand: du ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Nächste Runde",
    matchWon: "Du hast das Match gewonnen!",
    matchLost: "Hops hat das Match gewonnen",
    rounds: "Runden",
    points: "Punkte",
    teach: {
      only: (t) => `Nur deine ${t} passt, also leg sie.`,
      out: (t) => `Leg deinen letzten Stein, die ${t}, und gewinn die Runde!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `Hops musste ziehen, als die Enden ${a} und ${b} waren, also hat er wohl keine ${n}. Leg die ${t}, damit ein Ende ${n} zeigt.`
          : `Alle anderen ${n}er sind schon gelegt, Hops kann keine haben. Leg die ${t}, damit ein Ende ${n} zeigt.`,
      double: (t, n) =>
        `Werd den ${n}er-Pasch jetzt los: ein Pasch passt nur zu einer Zahl und bleibt leicht auf der Hand liegen.`,
      heavy: (t, p) =>
        `Leg deine schwere ${t} (${p} Augen) früh, damit du nicht auf vielen Punkten sitzen bleibst.`,
      keep: (t, n, c) =>
        `Leg die ${t} und lass ein Ende ${n}: du hast ${c} Steine mit einer ${n} und kannst immer antworten.`,
      safe: (t) =>
        `Die ${t} ist eine gute Wahl: dir bleiben Steine, die nächste Runde passen.`,
      start: (t) =>
        `Du hast die ${t}, den höchsten Stein, also musst du damit anfangen.`,
      draw: (a, b) =>
        `Keiner deiner Steine hat eine ${a} oder ${b}. Tippe auf den Talon und zieh, bis einer passt.`,
      pass: (a, b) =>
        `Keiner deiner Steine hat eine ${a} oder ${b}, und der Talon ist leer: du passt.`,
    },
    theirHand: (who, n) => `${who} hat ${n} Stein${n === 1 ? "" : "e"}`,
    youLead: (t) => `Du fängst an! Leg deinen ${t}.`,
    theyLead: (who) => `Diese Runde fängt ${who} an…`,
    theyDrew: (who, n) => (n === 1 ? `${who} musste einen Stein ziehen.` : `${who} musste ${n} Steine ziehen!`),
    theyPass: (who) => `${who} kann nicht legen und passt. Du bist dran!`,
    theyLast: (who) => `${who} hat nur noch einen Stein… Achtung!`,
    theyWinRound: (who) => `${who} gewinnt die Runde`,
    theyLeftWith: (who, n) => `${who} blieb auf ${n} Augen sitzen.`,
    pipsVs: (who, y, t) => `Augen übrig: du ${y}, ${who} ${t}.`,
    waitNext: (who) => `Warte auf ${who}…`,
  },
  it: {
    help: "Tocca una tessera sollevata per giocarla (o trascinala su un’estremità). Abbina il numero a un’estremità libera. Chi finisce per primo le tessere vince la mano e segna i punti rimasti nella mano dell’altro.",
    table: "Tavolo del domino",
    hand: "Le tue tessere",
    hopHand: (n) => `Hops ha ${n} tessere`,
    boneyard: "Pozzo",
    boneLeft: (n) => `${n} nel pozzo`,
    inHand: (n) => `${n} in mano`,
    getCode: "Ottieni un codice",
    rules: "Regole",
    drawRules: "Pesca",
    blockRules: "Blocco",
    target: (n) => `Vince chi arriva a ${n}`,
    you: "Tu",
    hop: "Hops",
    round: (n) => `Mano ${n}`,
    mustDraw: "Nessuna tessera va bene. Tocca il pozzo per pescarne una.",
    youPass: "Non hai tessere giocabili: passi.",
    chooseEnd: "Va bene su entrambe le estremità. Tocca quella che vuoi.",
    noFit: "Questa tessera non combacia con un’estremità libera.",
    left: "Estremità sinistra",
    right: "Estremità destra",
    youStart: (t) => `Hai il ${t}, quindi inizi tu! Toccalo.`,
    hopStart: (t) => `Ho io il ${t}, quindi inizio io!`,
    hopDrew: (n) =>
      n === 1
        ? "Uhm, ho dovuto pescare una tessera."
        : `Ho dovuto pescare ${n} tessere!`,
    hopPass: "Non posso giocare niente. Passo!",
    hopLast: "Una tessera sola… attento!",
    youDouble: "Un doppio! Bella mossa.",
    roundWon: "Hai vinto la mano!",
    roundLost: "Hops vince la mano",
    roundTie: "Mano in pareggio",
    domino: "Domino! Hai giocato tutte le tessere.",
    blocked: "Bloccato! Nessuno può giocare, quindi vince chi ha meno punti in mano.",
    leftWith: (h, n) =>
      h
        ? `A Hops sono rimasti ${n} punti in mano.`
        : `A te sono rimasti ${n} punti in mano.`,
    pipsCompare: (y, h) => `Punti rimasti: tu ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Mano successiva",
    matchWon: "Hai vinto la partita!",
    matchLost: "Hops ha vinto la partita",
    rounds: "Mani",
    points: "Punti",
    teach: {
      only: (t) => `Solo il tuo ${t} va bene, quindi giocalo.`,
      out: (t) => `Gioca la tua ultima tessera, il ${t}, e vinci la mano!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `Hops ha pescato quando le estremità erano ${a} e ${b}, quindi probabilmente non ha ${n}. Gioca il ${t} per avere un’estremità con ${n}.`
          : `Tutti gli altri ${n} sono già usciti, quindi Hops non può averne. Gioca il ${t} per avere un’estremità con ${n}.`,
      double: (t, n) =>
        `Liberati subito del doppio ${n}: i doppi combaciano con un solo numero, quindi restano facilmente bloccati in mano.`,
      heavy: (t, p) =>
        `Gioca presto il ${t}, che pesa tanto (${p} punti), così non resti con troppi punti in mano.`,
      keep: (t, n, c) =>
        `Gioca il ${t} e tieni un’estremità con ${n}: hai ${c} tessere con un ${n}, quindi puoi sempre rispondere.`,
      safe: (t) =>
        `Il ${t} è una buona scelta: ti lascia tessere che vanno bene anche al prossimo turno.`,
      start: (t) =>
        `Hai il ${t}, la tessera più alta, quindi devi iniziare con quella.`,
      draw: (a, b) =>
        `Nessuna delle tue tessere ha un ${a} o un ${b}. Tocca il pozzo e pesca finché ne trovi una giusta.`,
      pass: (a, b) =>
        `Nessuna delle tue tessere ha un ${a} o un ${b} e nel pozzo non c’è più niente: passi.`,
    },
    theirHand: (who, n) => `${who} ha ${n} tessere`,
    youLead: (t) => `Tocca a te iniziare! Parti con il ${t}.`,
    theyLead: (who) => `${who} inizia questa mano…`,
    theyDrew: (who, n) => (n === 1 ? `${who} ha dovuto pescare una tessera.` : `${who} ha dovuto pescare ${n} tessere!`),
    theyPass: (who) => `${who} non può giocare e passa. Tocca a te!`,
    theyLast: (who) => `${who} ha una tessera sola… attento!`,
    theyWinRound: (who) => `${who} vince la mano`,
    theyLeftWith: (who, n) => `A ${who} sono rimasti ${n} punti in mano.`,
    pipsVs: (who, y, t) => `Punti rimasti: tu ${y}, ${who} ${t}.`,
    waitNext: (who) => `In attesa di ${who}…`,
  },
  pl: {
    help: "Dotknij podniesionej kostki, żeby ją zagrać (albo przeciągnij ją na koniec). Dopasuj liczbę na otwartym końcu. Kto pierwszy pozbędzie się kostek, wygrywa rundę i zdobywa oczka z ręki rywala.",
    table: "Stół do domina",
    hand: "Twoje kostki",
    hopHand: (n) => `Hops – kostki: ${n}`,
    boneyard: "Stos",
    boneLeft: (n) => `Na stosie zostało: ${n}`,
    inHand: (n) => `${n} w ręce`,
    getCode: "Pobierz kod",
    rules: "Zasady",
    drawRules: "Z dobieraniem",
    blockRules: "Blokada",
    target: (n) => `Gra do ${n}`,
    you: "Ty",
    hop: "Hops",
    round: (n) => `Runda ${n}`,
    mustDraw: "Żadna kostka nie pasuje. Dotknij stosu, żeby dobrać.",
    youPass: "Nic nie pasuje, więc pasujesz.",
    chooseEnd: "Pasuje do obu końców. Dotknij tego, który chcesz.",
    noFit: "Ta kostka nie pasuje do żadnego otwartego końca.",
    left: "Lewy koniec",
    right: "Prawy koniec",
    youStart: (t) => `Masz ${t}, więc zaczynasz! Dotknij tej kostki.`,
    hopStart: (t) => `Ja mam ${t}, więc zaczynam!`,
    hopDrew: (n) =>
      n === 1
        ? "Hmm, muszę dobrać kostkę."
        : `Dobieram kostki: ${n}!`,
    hopPass: "Nie mam ruchu. Pas!",
    hopLast: "Została jedna kostka… uważaj!",
    youDouble: "Dublet! Ładnie.",
    roundWon: "Wygrywasz rundę!",
    roundLost: "Hops wygrywa rundę",
    roundTie: "Remis w rundzie",
    domino: "Domino! Wszystkie kostki zagrane.",
    blocked: "Blokada! Nikt nie może zagrać, więc wygrywa lżejsza ręka.",
    leftWith: (h, n) =>
      h
        ? `Hops zostaje z oczkami: ${n}.`
        : `Zostajesz z oczkami: ${n}.`,
    pipsCompare: (y, h) => `Oczka: ty ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Następna runda",
    matchWon: "Wygrywasz mecz!",
    matchLost: "Hops wygrywa mecz",
    rounds: "Rundy",
    points: "Punkty",
    teach: {
      only: (t) => `Pasuje tylko ${t}, więc ją zagraj.`,
      out: (t) => `Zagraj ostatnią kostkę, ${t}, i wygraj rundę!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `Przy końcach ${a} i ${b} Hops dobierał kostki, więc pewnie nie ma żadnej z ${n}. Zagraj ${t}, żeby jeden koniec miał ${n}.`
          : `Wszystkie pozostałe kostki z ${n} są już zagrane, więc Hops żadnej nie ma. Zagraj ${t}, żeby jeden koniec miał ${n}.`,
      double: (t, n) =>
        `Pozbądź się teraz dubletu ${n}: pasuje tylko do jednej liczby, więc łatwo utknie w ręce.`,
      heavy: (t, p) =>
        `Zagraj ciężką kostkę ${t} wcześnie (oczek: ${p}), żeby nie zostać z mnóstwem punktów.`,
      keep: (t, n, c) =>
        `Zagraj ${t} i zostaw koniec ${n}: masz kostki z ${n} (${c}), więc zawsze odpowiesz.`,
      safe: (t) =>
        `${t} to dobry wybór: zostawia ci kostki, które pasują w następnej turze.`,
      start: (t) =>
        `Masz ${t}, najwyższą kostkę, więc musisz od niej zacząć.`,
      draw: (a, b) =>
        `Żadna twoja kostka nie ma ${a} ani ${b}. Dotknij stosu i dobieraj, aż coś pasuje.`,
      pass: (a, b) =>
        `Żadna twoja kostka nie ma ${a} ani ${b}, a na stosie nic nie zostało, więc pasujesz.`,
    },
    theirHand: (who, n) => `${who} – kostki: ${n}`,
    youLead: (t) => `Zaczynasz! Zagraj ${t}.`,
    theyLead: (who) => `${who} zaczyna rundę…`,
    theyDrew: (who, n) => (n === 1 ? `${who} musi dobrać kostkę.` : `${who} dobiera kostki: ${n}!`),
    theyPass: (who) => `${who} nie ma ruchu i pasuje. Twoja kolej!`,
    theyLast: (who) => `${who} ma już tylko jedną kostkę… uważaj!`,
    theyWinRound: (who) => `${who} wygrywa rundę`,
    theyLeftWith: (who, n) => `${who} zostaje z oczkami: ${n}.`,
    pipsVs: (who, y, t) => `Oczka: ty ${y}, ${who} ${t}.`,
    waitNext: (who) => `Czekam na: ${who}…`,
  },
  nl: {
    help: "Tik op een opgelichte steen om hem te spelen (of sleep hem naar een uiteinde). Leg een steen met hetzelfde aantal ogen aan een open uiteinde. Wie als eerste zijn hand leeg heeft, wint de ronde en krijgt de ogen die de ander nog in handen heeft.",
    table: "Dominotafel",
    hand: "Jouw stenen",
    hopHand: (n) => `Hops heeft ${n} ${n === 1 ? "steen" : "stenen"}`,
    boneyard: "Voorraad",
    boneLeft: (n) => `Nog ${n} in de voorraad`,
    inHand: (n) => `${n} in de hand`,
    getCode: "Code krijgen",
    rules: "Regels",
    drawRules: "Pakken",
    blockRules: "Blokkeren",
    target: (n) => `Eerste tot ${n}`,
    you: "Jij",
    hop: "Hops",
    round: (n) => `Ronde ${n}`,
    mustDraw: "Geen enkele steen past. Tik op de voorraad om er een te pakken.",
    youPass: "Niets past, dus je moet passen.",
    chooseEnd: "Past aan beide kanten. Tik op het uiteinde dat je wilt.",
    noFit: "Die steen past niet aan een open uiteinde.",
    left: "Linkerkant",
    right: "Rechterkant",
    youStart: (t) => `Jij hebt de ${t}, dus jij begint! Tik erop.`,
    hopStart: (t) => `Ik heb de ${t}, dus ik begin!`,
    hopDrew: (n) =>
      n === 1
        ? "Hm, ik moest een steen pakken."
        : `Ik moest ${n} stenen pakken!`,
    hopPass: "Ik kan niets spelen. Pas!",
    hopLast: "Nog één steen… pas op!",
    youDouble: "Een dubbele! Mooi.",
    roundWon: "Je wint de ronde!",
    roundLost: "Hops wint de ronde",
    roundTie: "Een gelijkspel in deze ronde",
    domino: "Domino! Alle stenen zijn gelegd.",
    blocked: "Geblokkeerd! Niemand kan spelen, dus de lichtste hand wint.",
    leftWith: (h, n) =>
      h
        ? `Hops had nog ${n} ogen in handen.`
        : `Jij had nog ${n} ogen in handen.`,
    pipsCompare: (y, h) => `Ogen over: jij ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Volgende ronde",
    matchWon: "Je hebt de partij gewonnen!",
    matchLost: "Hops heeft de partij gewonnen",
    rounds: "Rondes",
    points: "Punten",
    teach: {
      only: (t) => `Alleen je ${t} past, dus speel die.`,
      out: (t) => `Speel je laatste steen, de ${t}, en win de ronde!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `Hops moest pakken toen de uiteinden ${a} en ${b} waren, dus hij heeft waarschijnlijk geen steen met een ${n}. Speel de ${t} zodat een uiteinde ${n} wordt.`
          : `Alle andere stenen met een ${n} zijn al gespeeld, dus Hops kan er geen hebben. Speel de ${t} zodat een uiteinde ${n} wordt.`,
      double: (t, n) =>
        `Speel de dubbele ${n} nu kwijt: een dubbele past maar op één getal, dus hij blijft makkelijk in je hand zitten.`,
      heavy: (t, p) =>
        `Speel je zware ${t} vroeg (${p} ogen), zodat je niet met veel punten blijft zitten.`,
      keep: (t, n, c) =>
        `Speel de ${t} en houd een uiteinde ${n}: je hebt ${c} stenen met een ${n}, dus je kunt altijd antwoorden.`,
      safe: (t) =>
        `De ${t} is een goede keuze: je houdt stenen over die je volgende beurt kunt spelen.`,
      start: (t) =>
        `Jij hebt de ${t}, de zwaarste steen, dus je moet daarmee beginnen.`,
      draw: (a, b) =>
        `Geen van je stenen heeft een ${a} of een ${b}. Tik op de voorraad en pak tot er een past.`,
      pass: (a, b) =>
        `Geen van je stenen heeft een ${a} of een ${b}, en er valt niets meer te pakken, dus je past.`,
    },
    theirHand: (who, n) => `${who} heeft ${n} ${n === 1 ? "steen" : "stenen"}`,
    youLead: (t) => `Jij begint! Start met je ${t}.`,
    theyLead: (who) => `${who} begint deze ronde…`,
    theyDrew: (who, n) => (n === 1 ? `${who} moest een steen pakken.` : `${who} moest ${n} stenen pakken!`),
    theyPass: (who) => `${who} kan niet spelen en past. Jouw beurt!`,
    theyLast: (who) => `${who} heeft nog één steen… pas op!`,
    theyWinRound: (who) => `${who} wint de ronde`,
    theyLeftWith: (who, n) => `${who} had nog ${n} ogen in handen.`,
    pipsVs: (who, y, t) => `Ogen over: jij ${y}, ${who} ${t}.`,
    waitNext: (who) => `Wachten op ${who}…`,
  },
  sv: {
    help: "Tryck på en upplyft bricka för att spela den (eller dra den till en ände). Matcha siffran på en öppen ände. Den som först tömmer handen vinner rundan och får poäng för prickarna som är kvar i den andras hand.",
    table: "Dominobord",
    hand: "Dina brickor",
    hopHand: (n) => `Hops har ${n} ${n === 1 ? "bricka" : "brickor"}`,
    boneyard: "Dragbunke",
    boneLeft: (n) => `${n} kvar i dragbunken`,
    inHand: (n) => `${n} på hand`,
    getCode: "Hämta en kod",
    rules: "Regler",
    drawRules: "Dra",
    blockRules: "Block",
    target: (n) => `Först till ${n}`,
    you: "Du",
    hop: "Hops",
    round: (n) => `Runda ${n}`,
    mustDraw: "Ingen bricka passar. Tryck på dragbunken för att dra en.",
    youPass: "Inget passar, så du passar.",
    chooseEnd: "Den passar i båda ändarna. Tryck på den ände du vill ha.",
    noFit: "Brickan matchar ingen öppen ände.",
    left: "Vänster ände",
    right: "Höger ände",
    youStart: (t) => `Du har ${t}, så du börjar! Tryck på den.`,
    hopStart: (t) => `Jag har ${t}, så jag börjar!`,
    hopDrew: (n) =>
      n === 1
        ? "Hmm, jag fick dra en bricka."
        : `Jag fick dra ${n} brickor!`,
    hopPass: "Jag kan inte spela något. Passar!",
    hopLast: "En bricka kvar… se upp!",
    youDouble: "En dubbel! Snyggt.",
    roundWon: "Du vann rundan!",
    roundLost: "Hops vinner rundan",
    roundTie: "Oavgjord runda",
    domino: "Domino! Alla brickor är spelade.",
    blocked: "Blockerat! Ingen kan spela, så den lättaste handen vinner.",
    leftWith: (h, n) =>
      h
        ? `Hops satt med ${n} prickar kvar.`
        : `Du satt med ${n} prickar kvar.`,
    pipsCompare: (y, h) => `Prickar kvar: du ${y}, Hops ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "Nästa runda",
    matchWon: "Du vann matchen!",
    matchLost: "Hops vann matchen",
    rounds: "Rundor",
    points: "Poäng",
    teach: {
      only: (t) => `Bara din ${t} passar, så spela den.`,
      out: (t) => `Spela din sista bricka, ${t}, och vinn rundan!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `Hops drog när ändarna var ${a} och ${b}, så Hops har nog inga brickor med ${n}. Spela ${t} så att en ände blir ${n}.`
          : `Alla andra brickor med ${n} är redan ute, så Hops kan inte ha någon. Spela ${t} så att en ände blir ${n}.`,
      double: (t, n) =>
        `Bli av med dubbeln ${n} nu: dubblar matchar bara ett tal, så de fastnar lätt på handen.`,
      heavy: (t, p) =>
        `Spela din tunga ${t} tidigt (${p} prickar) så att du inte blir sittande med massor av poäng.`,
      keep: (t, n, c) =>
        `Spela ${t} och behåll en ände med ${n}: du har ${c} brickor med ${n}, så du kan alltid svara.`,
      safe: (t) =>
        `${t} är ett bra val: den lämnar dig brickor som passar nästa tur.`,
      start: (t) =>
        `Du har ${t}, den högsta brickan, så du måste börja med den.`,
      draw: (a, b) =>
        `Ingen av dina brickor har en ${a} eller en ${b}. Tryck på dragbunken och dra tills en passar.`,
      pass: (a, b) =>
        `Ingen av dina brickor har en ${a} eller en ${b}, och det finns inget kvar att dra, så du passar.`,
    },
    theirHand: (who, n) => `${who} har ${n} ${n === 1 ? "bricka" : "brickor"}`,
    youLead: (t) => `Du börjar! Spela ${t}.`,
    theyLead: (who) => `${who} börjar den här rundan…`,
    theyDrew: (who, n) => (n === 1 ? `${who} fick dra en bricka.` : `${who} fick dra ${n} brickor!`),
    theyPass: (who) => `${who} kan inte spela och passar. Din tur!`,
    theyLast: (who) => `${who} har en bricka kvar… se upp!`,
    theyWinRound: (who) => `${who} vinner rundan`,
    theyLeftWith: (who, n) => `${who} satt med ${n} prickar kvar.`,
    pipsVs: (who, y, t) => `Prickar kvar: du ${y}, ${who} ${t}.`,
    waitNext: (who) => `Väntar på ${who}…`,
  },
  ja: {
    help: "浮き上がったタイルをタップして出します（端にドラッグでもOK）。場の端と同じ数字のタイルを出しましょう。先に手札をなくした人がそのラウンドの勝ちで、相手の手札に残った点数がスコアになります。",
    table: "ドミノのテーブル",
    hand: "あなたのタイル",
    hopHand: (n) => `Hopsのタイル：${n}枚`,
    boneyard: "山札",
    boneLeft: (n) => `山札の残り：${n}枚`,
    inHand: (n) => `手札 ${n}`,
    getCode: "コードを受け取る",
    rules: "ルール",
    drawRules: "ドロー",
    blockRules: "ブロック",
    target: (n) => `${n}点先取`,
    you: "あなた",
    hop: "Hops",
    round: (n) => `ラウンド${n}`,
    mustDraw: "出せるタイルがありません。山札をタップして引きましょう。",
    youPass: "出せるタイルがないのでパスです。",
    chooseEnd: "どちらの端にも出せます。出したい端をタップしてください。",
    noFit: "そのタイルは場の端と合いません。",
    left: "左端",
    right: "右端",
    youStart: (t) => `${t}を持っているので、あなたが先攻です！タップしてください。`,
    hopStart: (t) => `${t}を持っているので、先攻は私です！`,
    hopDrew: (n) =>
      n === 1
        ? "うーん、1枚引くしかなかった。"
        : `${n}枚も引くはめに！`,
    hopPass: "出せるタイルがない。パス！",
    hopLast: "残り1枚…気をつけて！",
    youDouble: "ダブルです！ナイス。",
    roundWon: "このラウンドはあなたの勝ち！",
    roundLost: "このラウンドはHopsの勝ち",
    roundTie: "このラウンドは引き分け",
    domino: "ドミノ！全部出し切りました。",
    blocked: "ブロック！だれも出せないので、点数の少ない方の勝ちです。",
    leftWith: (h, n) =>
      h
        ? `Hopsの手札に${n}点残りました。`
        : `あなたの手札に${n}点残りました。`,
    pipsCompare: (y, h) => `残り点数：あなた${y}、Hops${h}`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "次のラウンド",
    matchWon: "対戦に勝ちました！",
    matchLost: "対戦はHopsの勝ち",
    rounds: "ラウンド",
    points: "ポイント",
    teach: {
      only: (t) => `出せるのは${t}だけです。出しましょう。`,
      out: (t) => `最後のタイル${t}を出して、ラウンドに勝ちましょう！`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `端が${a}と${b}のときHopsは引いたので、${n}は持っていなさそうです。${t}を出して端を${n}にしましょう。`
          : `${n}は他にすべて場に出ているので、Hopsは持っていません。${t}を出して端を${n}にしましょう。`,
      double: (t, n) =>
        `ダブルの${n}は今のうちに出しましょう。ダブルは1つの数字にしか合わないので、手札に残りがちです。`,
      heavy: (t, p) =>
        `重い${t}（${p}点）は早めに出して、高得点を抱えたままにならないようにしましょう。`,
      keep: (t, n, c) =>
        `${t}を出して、端を${n}に保ちましょう。${n}のタイルが${c}枚あるので、いつでも返せます。`,
      safe: (t) =>
        `${t}はいい選択です。次のターンに出せるタイルが手札に残ります。`,
      start: (t) =>
        `最大のタイル${t}を持っているので、これから始める必要があります。`,
      draw: (a, b) =>
        `${a}も${b}も手札にありません。出せるタイルが出るまで山札をタップして引きましょう。`,
      pass: (a, b) =>
        `${a}も${b}も手札になく、引けるタイルも残っていないので、パスです。`,
    },
    theirHand: (who, n) => `${who}のタイル：${n}枚`,
    youLead: (t) => `あなたが先攻です！${t}から始めましょう。`,
    theyLead: (who) => `このラウンドは${who}が先攻です…`,
    theyDrew: (who, n) => (n === 1 ? `${who}は1枚引きました。` : `${who}は${n}枚引きました！`),
    theyPass: (who) => `${who}は出せないのでパスです。あなたの番です！`,
    theyLast: (who) => `${who}は残り1枚です…気をつけて！`,
    theyWinRound: (who) => `${who}がラウンドに勝ちました`,
    theyLeftWith: (who, n) => `${who}の手札に${n}点残りました。`,
    pipsVs: (who, y, t) => `残り点数：あなた${y}、${who}${t}`,
    waitNext: (who) => `${who}を待っています…`,
  },
  ko: {
    help: "올라온 패를 누르면 내요(끝으로 끌어도 돼요). 열린 끝의 숫자와 맞추세요. 손패를 먼저 비우면 그 판을 이기고 상대 손에 남은 점수를 가져가요.",
    table: "도미노 테이블",
    hand: "내 패",
    hopHand: (n) => `홉스의 패 ${n}개`,
    boneyard: "더미",
    boneLeft: (n) => `더미에 ${n}개 남음`,
    inHand: (n) => `손패 ${n}`,
    getCode: "코드 받기",
    rules: "규칙",
    drawRules: "뽑기",
    blockRules: "블록",
    target: (n) => `${n}점 먼저`,
    you: "나",
    hop: "홉스",
    round: (n) => `${n}라운드`,
    mustDraw: "맞는 패가 없어요. 더미를 눌러 하나 뽑으세요.",
    youPass: "맞는 게 없어서 넘겨요.",
    chooseEnd: "양쪽 끝에 다 맞아요. 원하는 끝을 누르세요.",
    noFit: "그 패는 열린 끝과 맞지 않아요.",
    left: "왼쪽 끝",
    right: "오른쪽 끝",
    youStart: (t) => `${t}을(를) 가지고 있으니 먼저 해요! 누르세요.`,
    hopStart: (t) => `내가 ${t}을(를) 가지고 있으니 내가 먼저!`,
    hopDrew: (n) =>
      n === 1
        ? "음, 하나 뽑아야 했어."
        : `${n}개나 뽑아야 했어!`,
    hopPass: "낼 게 없어. 패스!",
    hopLast: "하나 남았다… 조심해!",
    youDouble: "더블! 좋아.",
    roundWon: "이번 판 승리!",
    roundLost: "홉스가 이번 판 승리",
    roundTie: "무승부 판",
    domino: "도미노! 패를 다 냈어요.",
    blocked: "막혔어요! 아무도 못 내니 점수가 적은 쪽이 이겨요.",
    leftWith: (h, n) =>
      h
        ? `홉스 손에 ${n}점이 남았어요.`
        : `내 손에 ${n}점이 남았어요.`,
    pipsCompare: (y, h) => `남은 점수: 나 ${y}, 홉스 ${h}.`,
    gain: (who, n) => `${who} +${n}`,
    nextRound: "다음 판",
    matchWon: "매치에서 이겼어요!",
    matchLost: "홉스가 매치에서 이겼어요",
    rounds: "판",
    points: "점수",
    teach: {
      only: (t) => `${t}만 맞으니 그걸 내세요.`,
      out: (t) => `마지막 패 ${t}을(를) 내고 이번 판을 이기세요!`,
      block: (t, n, a, b) =>
        a !== undefined
          ? `끝이 ${a}와(과) ${b}일 때 홉스가 뽑았으니 ${n}이(가) 없을 거예요. ${t}을(를) 내서 끝을 ${n}(으)로 만드세요.`
          : `다른 ${n}은(는) 이미 다 나와서 홉스에게 없어요. ${t}을(를) 내서 끝을 ${n}(으)로 만드세요.`,
      double: (t, n) =>
        `${n} 더블은 지금 털어 내세요. 더블은 한 숫자에만 맞아서 손에 남기 쉬워요.`,
      heavy: (t, p) =>
        `무거운 ${t}(${p}점)을(를) 일찍 내서 점수를 잔뜩 안고 끝나지 않게 하세요.`,
      keep: (t, n, c) =>
        `${t}을(를) 내고 끝을 ${n}(으)로 두세요. ${n}이(가) 있는 패가 ${c}개라 언제든 받아칠 수 있어요.`,
      safe: (t) =>
        `${t}이(가) 좋은 선택이에요. 다음 차례에 맞는 패가 남아요.`,
      start: (t) =>
        `가장 높은 패인 ${t}을(를) 가지고 있으니 그걸로 시작해야 해요.`,
      draw: (a, b) =>
        `${a}이나 ${b}이(가) 있는 패가 없어요. 더미를 눌러 맞는 게 나올 때까지 뽑으세요.`,
      pass: (a, b) =>
        `${a}이나 ${b}이(가) 있는 패가 없고 더미도 비었으니 넘겨요.`,
    },
    theirHand: (who, n) => `${who}의 패 ${n}개`,
    youLead: (t) => `내가 먼저! ${t}(으)로 시작하세요.`,
    theyLead: (who) => `이번 판은 ${who}이(가) 먼저 해요…`,
    theyDrew: (who, n) => (n === 1 ? `${who}이(가) 하나 뽑았어요.` : `${who}이(가) ${n}개를 뽑았어요!`),
    theyPass: (who) => `${who}이(가) 낼 게 없어 넘겼어요. 내 차례!`,
    theyLast: (who) => `${who}에게 하나 남았어요… 조심!`,
    theyWinRound: (who) => `${who}이(가) 이번 판 승리`,
    theyLeftWith: (who, n) => `${who} 손에 ${n}점이 남았어요.`,
    pipsVs: (who, y, t) => `남은 점수: 나 ${y}, ${who} ${t}.`,
    waitNext: (who) => `${who} 기다리는 중…`,
  },
};
