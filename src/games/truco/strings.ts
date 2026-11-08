import type { Locale } from "@/lib/i18n";
import type { Call, LessonKind } from "./engine";

export type TrucoStrings = {
  /** The calls as said at the table (the Spanish words are used everywhere, as players do). */
  call: Record<Call, string>;
  quiero: string;
  noQuiero: string;
  fold: string;
  /** What a call means, under its button. */
  callHint: Record<Call, string>;
  suits: [string, string, string, string];
  /** "7 of swords" */
  cardName: (n: number, suit: number) => string;
  you: string;
  them: string;
  hops: string;
  to: (n: number) => string;
  worth: (n: number) => string;
  handNo: (n: number) => string;
  trick: (n: number) => string;
  parda: string;
  yourTurn: string;
  yourLead: string;
  theyCalled: (who: string, call: string) => string;
  /** waiting for the other player to answer */
  waitAnswer: (who: string) => string;
  envidoShown: (mine: number, theirs: number) => string;
  envidoWon: (who: string, pts: number) => string;
  refused: (who: string, pts: number) => string;
  accepted: (who: string) => string;
  folded: (who: string, pts: number) => string;
  handWon: (who: string, pts: number) => string;
  nextHand: string;
  handSummary: string;
  yourEnvido: (n: number) => string;
  goal: string;
  short: string;
  long: string;
  hopThinking: string;
  hop: { idle: string[]; happy: string[]; win: string[]; lost: string[] };
  winBody: string;
  loseBody: string;
  lesson: (k: LessonKind, env: number, card: string, call: string) => string;
  help: string;
};

const SUIT_EN: [string, string, string, string] = ["swords", "clubs", "coins", "cups"];

const en: TrucoStrings = {
  call: { envido: "Envido", real: "Real envido", falta: "Falta envido", truco: "Truco", retruco: "Retruco", vale4: "Vale cuatro" },
  quiero: "Quiero",
  noQuiero: "No quiero",
  fold: "Fold",
  callHint: { envido: "+2 on envido", real: "+3 on envido", falta: "envido for the game", truco: "hand worth 2", retruco: "hand worth 3", vale4: "hand worth 4" },
  suits: SUIT_EN,
  cardName: (n, s) => `${n} of ${SUIT_EN[s]}`,
  you: "You",
  them: "Opponent",
  hops: "Hops",
  to: (n) => `to ${n}`,
  worth: (n) => (n === 1 ? "Hand worth 1" : `Hand worth ${n}`),
  handNo: (n) => `Hand ${n}`,
  trick: (n) => `Trick ${n}`,
  parda: "Tie",
  yourTurn: "Your turn: play a card or make a call.",
  yourLead: "You lead: play a card or make a call.",
  theyCalled: (w, c) => `${w}: “${c}!”`,
  waitAnswer: (w) => `Waiting for ${w} to answer…`,
  envidoShown: (a, b) => `Envido: you ${a}, them ${b}`,
  envidoWon: (w, p) => `${w} win${w === "You" ? "" : "s"} the envido: +${p}`,
  refused: (w, p) => `No quiero: ${w} get${w === "You" ? "" : "s"} +${p}`,
  accepted: (w) => `${w}: “Quiero!”`,
  folded: (w, p) => `${w} folded: +${p} for the other side`,
  handWon: (w, p) => `${w} take${w === "You" ? "" : "s"} the hand: +${p}`,
  nextHand: "Next hand",
  handSummary: "Hand over",
  yourEnvido: (n) => `Your envido: ${n}`,
  goal: "Points",
  short: "15",
  long: "30",
  hopThinking: "Hmm…",
  hop: {
    idle: ["Your lead!", "Let's see those cards.", "Play a card or make a call."],
    happy: ["Nice hand!", "Well played!", "Ooh, good call."],
    win: ["I'll take that!", "My hand this time.", "Hehe, got you."],
    lost: ["You beat me! Rematch?", "Good game, you outplayed me.", "Well called, champ."],
  },
  winBody: "You read the hands and won the match.",
  loseBody: "Hops got there first. Try a different call next time.",
  lesson: (k, env, card, call) =>
    ({
      envidoCall: `Your envido is ${env}: that's strong. Call “${call}” before you play your first card.`,
      envidoAccept: `Your envido is ${env}, good enough to say “Quiero”.`,
      envidoRefuse: `Your envido is only ${env}. Say “No quiero”: losing 1 point beats losing more.`,
      trucoCall: `Your cards are strong enough to raise: call “${call}”.`,
      trucoAccept: `Your cards can win two tricks: say “Quiero”.`,
      trucoRefuse: `Your cards are weak for this hand. Say “No quiero” and keep the damage small.`,
      cheapWin: `Win the trick with the ${card}: the cheapest card that beats theirs.`,
      throwLow: `You can't beat their card. Throw your weakest, the ${card}.`,
      leadMiddle: `Lead the ${card}: a middle card tests their hand and saves your best.`,
      leadTop: `Lead your strongest, the ${card}: this trick decides the hand.`,
    })[k],
  help: "Win two of three tricks with three cards each. 1 of swords beats everything, then 1 of clubs, 7 of swords, 7 of coins, the 3s and 2s. Call Envido in the first trick for points on your best two cards of a suit, or Truco to raise the hand's worth. First to the goal wins.",
};

const SUIT_ES: [string, string, string, string] = ["espadas", "bastos", "oros", "copas"];
const es: TrucoStrings = {
  call: { envido: "Envido", real: "Real envido", falta: "Falta envido", truco: "Truco", retruco: "Retruco", vale4: "Vale cuatro" },
  quiero: "Quiero",
  noQuiero: "No quiero",
  fold: "Al mazo",
  callHint: { envido: "+2 al envido", real: "+3 al envido", falta: "envido por el partido", truco: "la mano vale 2", retruco: "la mano vale 3", vale4: "la mano vale 4" },
  suits: SUIT_ES,
  cardName: (n, s) => `${n} de ${SUIT_ES[s]}`,
  you: "Tú",
  them: "Ellos",
  hops: "Hops",
  to: (n) => `a ${n}`,
  worth: (n) => `La mano vale ${n}`,
  handNo: (n) => `Mano ${n}`,
  trick: (n) => `Baza ${n}`,
  parda: "Parda",
  yourTurn: "Te toca: juega una carta o canta.",
  yourLead: "Eres mano: juega una carta o canta.",
  theyCalled: (w, c) => `${w}: «¡${c}!»`,
  waitAnswer: (w) => `Esperando la respuesta de ${w}…`,
  envidoShown: (a, b) => `Envido: tú ${a}, ellos ${b}`,
  envidoWon: (w, p) => `${w} gana${w === "Tú" ? "s" : ""} el envido: +${p}`,
  refused: (w, p) => `No quiero: ${w} suma${w === "Tú" ? "s" : ""} +${p}`,
  accepted: (w) => `${w}: «¡Quiero!»`,
  folded: (w, p) => `${w === "Tú" ? "Te fuiste" : `${w} se fue`} al mazo: +${p} para el rival`,
  handWon: (w, p) => `${w} gana${w === "Tú" ? "s" : ""} la mano: +${p}`,
  nextHand: "Siguiente mano",
  handSummary: "Fin de la mano",
  yourEnvido: (n) => `Tu envido: ${n}`,
  goal: "Puntos",
  short: "15",
  long: "30",
  hopThinking: "Mmm…",
  hop: {
    idle: ["¡Eres mano!", "A ver esas cartas.", "Juega una carta o canta."],
    happy: ["¡Buena mano!", "¡Bien jugado!", "¡Qué buen canto!"],
    win: ["¡Esa es mía!", "Esta mano me la llevo.", "Jeje, te pillé."],
    lost: ["¡Me ganaste! ¿Revancha?", "Buen partido, me superaste.", "Bien cantado, campeón."],
  },
  winBody: "Leíste las manos y ganaste el partido.",
  loseBody: "Hops llegó primero. Prueba otro canto la próxima.",
  lesson: (k, env, card, call) =>
    ({
      envidoCall: `Tienes ${env} de envido: es fuerte. Canta «${call}» antes de jugar tu primera carta.`,
      envidoAccept: `Tienes ${env} de envido, suficiente para decir «Quiero».`,
      envidoRefuse: `Solo tienes ${env} de envido. Di «No quiero»: perder 1 punto es mejor que perder más.`,
      trucoCall: `Tus cartas dan para subir: canta «${call}».`,
      trucoAccept: `Tus cartas pueden ganar dos bazas: di «Quiero».`,
      trucoRefuse: `Tus cartas son flojas para esta mano. Di «No quiero» y pierde poco.`,
      cheapWin: `Gana la baza con el ${card}: la carta más baja que supera la suya.`,
      throwLow: `No puedes superar su carta. Tira tu carta más débil: el ${card}.`,
      leadMiddle: `Sal con el ${card}: una carta media prueba su mano y guarda la mejor.`,
      leadTop: `Juega tu mejor carta, el ${card}: esta baza decide la mano.`,
    })[k],
  help: "Gana dos de tres bazas con tres cartas cada uno. El ancho de espadas gana a todo, luego el de bastos, el 7 de espadas, el 7 de oros, los 3 y los 2. Canta envido en la primera baza por tus dos mejores cartas de un palo, o truco para subir lo que vale la mano. Gana quien llegue primero a los puntos.",
};

const SUIT_PL: [string, string, string, string] = ["mieczy", "buław", "monet", "pucharów"];
const SUIT_PT: [string, string, string, string] = ["espadas", "paus", "ouros", "copas"];
const pt: TrucoStrings = {
  call: { envido: "Envido", real: "Real envido", falta: "Falta envido", truco: "Truco", retruco: "Retruco", vale4: "Vale quatro" },
  quiero: "Quero",
  noQuiero: "Não quero",
  fold: "Correr",
  callHint: { envido: "+2 no envido", real: "+3 no envido", falta: "envido pela partida", truco: "a mão vale 2", retruco: "a mão vale 3", vale4: "a mão vale 4" },
  suits: SUIT_PT,
  cardName: (n, s) => `${n} de ${SUIT_PT[s]}`,
  you: "Você",
  them: "Eles",
  hops: "Hops",
  to: (n) => `até ${n}`,
  worth: (n) => `A mão vale ${n}`,
  handNo: (n) => `Mão ${n}`,
  trick: (n) => `Rodada ${n}`,
  parda: "Empate",
  yourTurn: "Sua vez: jogue uma carta ou faça um pedido.",
  yourLead: "Você começa: jogue uma carta ou faça um pedido.",
  theyCalled: (w, c) => `${w}: “${c}!”`,
  waitAnswer: (w) => `Esperando ${w} responder…`,
  envidoShown: (a, b) => `Envido: você ${a}, eles ${b}`,
  envidoWon: (w, p) => `${w} ganha o envido: +${p}`,
  refused: (w, p) => `Não quero: ${w} ganha +${p}`,
  accepted: (w) => `${w}: “Quero!”`,
  folded: (w, p) => `${w} correu: +${p} para o outro lado`,
  handWon: (w, p) => `${w} leva a mão: +${p}`,
  nextHand: "Próxima mão",
  handSummary: "Fim da mão",
  yourEnvido: (n) => `Seu envido: ${n}`,
  goal: "Pontos",
  short: "15",
  long: "30",
  hopThinking: "Hmm…",
  hop: {
    idle: ["Você começa!", "Vamos ver essas cartas.", "Jogue uma carta ou peça."],
    happy: ["Bela mão!", "Muito bem jogado!", "Que pedido bom."],
    win: ["Essa é minha!", "Essa mão é minha.", "Hehe, te peguei."],
    lost: ["Você me venceu! Revanche?", "Boa partida, você foi melhor.", "Bem pedido, campeão."],
  },
  winBody: "Você leu as mãos e venceu a partida.",
  loseBody: "O Hops chegou primeiro. Tente outro pedido da próxima vez.",
  lesson: (k, env, card, call) =>
    ({
      envidoCall: `Seu envido é ${env}: é forte. Peça “${call}” antes de jogar a primeira carta.`,
      envidoAccept: `Seu envido é ${env}, o bastante para dizer “Quero”.`,
      envidoRefuse: `Seu envido é só ${env}. Diga “Não quero”: perder 1 ponto é melhor que perder mais.`,
      trucoCall: `Suas cartas são fortes o bastante para subir: peça “${call}”.`,
      trucoAccept: `Suas cartas podem ganhar duas rodadas: diga “Quero”.`,
      trucoRefuse: `Suas cartas estão fracas para esta mão. Diga “Não quero” e perca pouco.`,
      cheapWin: `Ganhe a rodada com o ${card}: a carta mais baixa que vence a deles.`,
      throwLow: `Você não vence a carta deles. Jogue a mais fraca, o ${card}.`,
      leadMiddle: `Comece com o ${card}: uma carta média testa a mão deles e guarda a melhor.`,
      leadTop: `Jogue a mais forte, o ${card}: esta rodada decide a mão.`,
    })[k],
  help: "Ganhe duas de três rodadas com três cartas cada. O ás de espadas vence tudo, depois o ás de paus, o 7 de espadas, o 7 de ouros, os 3 e os 2. Peça envido na primeira rodada pelos pontos das duas melhores cartas de um naipe, ou truco para subir o valor da mão. Vence quem chegar primeiro aos pontos.",
};

const SUIT_TR: [string, string, string, string] = ["kılıç", "sopa", "para", "kupa"];
const tr: TrucoStrings = {
  call: { envido: "Envido", real: "Real envido", falta: "Falta envido", truco: "Truco", retruco: "Retruco", vale4: "Vale cuatro" },
  quiero: "Quiero",
  noQuiero: "No quiero",
  fold: "Çekil",
  callHint: { envido: "envidoya +2", real: "envidoya +3", falta: "oyun için envido", truco: "el 2 puan", retruco: "el 3 puan", vale4: "el 4 puan" },
  suits: SUIT_TR,
  cardName: (n, s) => (n === 1 ? `${SUIT_TR[s]} ası` : `${SUIT_TR[s]} ${n}`),
  you: "Sen",
  them: "Rakip",
  hops: "Hops",
  to: (n) => `${n} puana`,
  worth: (n) => `El ${n} puan`,
  handNo: (n) => `${n}. el`,
  trick: (n) => `${n}. el`,
  parda: "Berabere",
  yourTurn: "Sıra sende: bir kart oyna ya da çağrı yap.",
  yourLead: "Sen başlıyorsun: bir kart oyna ya da çağrı yap.",
  theyCalled: (w, c) => `${w}: “${c}!”`,
  waitAnswer: (w) => `${w} yanıtlıyor…`,
  envidoShown: (a, b) => `Envido: sen ${a}, rakip ${b}`,
  envidoWon: (w, p) => (w === "Sen" ? `Envidoyu sen aldın: +${p}` : `Envidoyu ${w} aldı: +${p}`),
  refused: (w, p) => (w === "Sen" ? `No quiero: sen +${p} aldın` : `No quiero: ${w} +${p} aldı`),
  accepted: (w) => `${w}: “Quiero!”`,
  folded: (w, p) => (w === "Sen" ? `Çekildin: karşı tarafa +${p}` : `${w} çekildi: karşı tarafa +${p}`),
  handWon: (w, p) => (w === "Sen" ? `Eli sen aldın: +${p}` : `Eli ${w} aldı: +${p}`),
  nextHand: "Sonraki el",
  handSummary: "El bitti",
  yourEnvido: (n) => `Envidon: ${n}`,
  goal: "Puan",
  short: "15",
  long: "30",
  hopThinking: "Hımm…",
  hop: {
    idle: ["Sen başlıyorsun!", "Bakalım kartlar ne diyor.", "Kart oyna ya da çağrı yap."],
    happy: ["Güzel el!", "Çok iyi oynadın!", "Ne güzel çağrı."],
    win: ["Bu benim!", "Bu el bende.", "Hehe, yakaladım."],
    lost: ["Beni yendin! Rövanş?", "İyi oyundu, benden iyiydin.", "Güzel çağırdın, şampiyon."],
  },
  winBody: "Elleri iyi okudun ve maçı kazandın.",
  loseBody: "Hops önce ulaştı. Bir dahakine başka bir çağrı dene.",
  lesson: (k, env, card, call) =>
    ({
      envidoCall: `Envidon ${env}: bu güçlü. İlk kartını oynamadan “${call}” çağır.`,
      envidoAccept: `Envidon ${env}, “Quiero” demek için yeterli.`,
      envidoRefuse: `Envidon sadece ${env}. “No quiero” de: 1 puan kaybetmek daha fazlasından iyidir.`,
      trucoCall: `Kartların yükseltmeye yeter: “${call}” çağır.`,
      trucoAccept: `Kartların iki el alabilir: “Quiero” de.`,
      trucoRefuse: `Kartların bu el için zayıf. “No quiero” de, az kaybet.`,
      cheapWin: `Eli ${card} ile al: onunkini geçen en düşük kart.`,
      throwLow: `Onun kartını geçemezsin. En zayıfını at: ${card}.`,
      leadMiddle: `${card} ile başla: orta bir kart elini yoklar, en iyini saklarsın.`,
      leadTop: `En güçlü kartını oyna, ${card}: bu el her şeyi belirler.`,
    })[k],
  help: "Üçer kartla üç elden ikisini al. Kılıç ası her şeyi yener, sonra sopa ası, kılıç 7, para 7, 3'ler ve 2'ler. İlk elde aynı renkten en iyi iki kartın için envido, elin değerini artırmak için truco çağır. Hedefe ilk ulaşan kazanır.",
};

const SUIT_FR: [string, string, string, string] = ["épées", "bâtons", "deniers", "coupes"];
const fr: TrucoStrings = {
  call: { envido: "Envido", real: "Real envido", falta: "Falta envido", truco: "Truco", retruco: "Retruco", vale4: "Vale cuatro" },
  quiero: "Quiero",
  noQuiero: "No quiero",
  fold: "Al mazo",
  callHint: { envido: "+2 à l'envido", real: "+3 à l'envido", falta: "envido pour la partie", truco: "la main vaut 2", retruco: "la main vaut 3", vale4: "la main vaut 4" },
  suits: SUIT_FR,
  cardName: (n, s) => `${n} ${s === 0 ? "d'" : "de "}${SUIT_FR[s]}`,
  you: "Vous",
  them: "Eux",
  hops: "Hops",
  to: (n) => `en ${n}`,
  worth: (n) => `La main vaut ${n}`,
  handNo: (n) => `Main ${n}`,
  trick: (n) => `Pli ${n}`,
  parda: "Égalité",
  yourTurn: "À vous : jouez une carte ou annoncez.",
  yourLead: "Vous commencez : jouez une carte ou annoncez.",
  theyCalled: (w, c) => `${w} : « ${c} ! »`,
  waitAnswer: (w) => `${w} réfléchit à sa réponse…`,
  envidoShown: (a, b) => `Envido : vous ${a}, eux ${b}`,
  envidoWon: (w, p) => `${w === "Vous" ? "Vous remportez" : `${w} remporte`} l'envido : +${p}`,
  refused: (w, p) => `No quiero : +${p} pour ${w === "Vous" ? "vous" : w}`,
  accepted: (w) => `${w} : « Quiero ! »`,
  folded: (w, p) => `${w === "Vous" ? "Vous allez" : `${w} va`} al mazo : +${p} pour l'autre camp`,
  handWon: (w, p) => `${w === "Vous" ? "Vous remportez" : `${w} remporte`} la main : +${p}`,
  nextHand: "Main suivante",
  handSummary: "Fin de la main",
  yourEnvido: (n) => `Votre envido : ${n}`,
  goal: "Points",
  short: "15",
  long: "30",
  hopThinking: "Hmm…",
  hop: {
    idle: ["Vous commencez !", "Voyons ces cartes.", "Jouez une carte ou annoncez."],
    happy: ["Belle main !", "Bien joué !", "Jolie annonce."],
    win: ["Celle-là est pour moi !", "Cette main est à moi.", "Hihi, je vous ai eu."],
    lost: ["Vous m'avez battu ! Revanche ?", "Belle partie, vous avez été meilleur.", "Bien annoncé, champion."],
  },
  winBody: "Vous avez bien lu les mains et gagné la partie.",
  loseBody: "Hops est arrivé en premier. Essayez une autre annonce la prochaine fois.",
  lesson: (k, env, card, call) =>
    ({
      envidoCall: `Votre envido fait ${env} : c'est fort. Annoncez « ${call} » avant de jouer votre première carte.`,
      envidoAccept: `Votre envido fait ${env}, assez pour dire « Quiero ».`,
      envidoRefuse: `Votre envido ne fait que ${env}. Dites « No quiero » : mieux vaut perdre 1 point que davantage.`,
      trucoCall: `Vos cartes sont assez fortes pour monter : annoncez « ${call} ».`,
      trucoAccept: `Vos cartes peuvent gagner deux plis : dites « Quiero ».`,
      trucoRefuse: `Vos cartes sont faibles pour cette main. Dites « No quiero » et limitez la casse.`,
      cheapWin: `Prenez le pli avec le ${card} : la plus petite carte qui bat la sienne.`,
      throwLow: `Vous ne pouvez pas battre sa carte. Jouez votre plus faible, le ${card}.`,
      leadMiddle: `Commencez par le ${card} : une carte moyenne teste sa main et garde votre meilleure.`,
      leadTop: `Jouez votre plus forte, le ${card} : ce pli décide de la main.`,
    })[k],
  help: "Gagnez deux plis sur trois avec trois cartes chacun. L'as d'épées bat tout, puis l'as de bâtons, le 7 d'épées, le 7 de deniers, les 3 et les 2. Annoncez l'envido au premier pli pour marquer avec vos deux meilleures cartes d'une même couleur, ou le truco pour faire monter la valeur de la main. Le premier à atteindre l'objectif gagne.",
};

const SUIT_DE: [string, string, string, string] = ["Schwerter", "Stäbe", "Münzen", "Kelche"];
const de: TrucoStrings = {
  call: { envido: "Envido", real: "Real envido", falta: "Falta envido", truco: "Truco", retruco: "Retruco", vale4: "Vale cuatro" },
  quiero: "Quiero",
  noQuiero: "No quiero",
  fold: "Aufgeben",
  callHint: { envido: "+2 beim Envido", real: "+3 beim Envido", falta: "Envido um die Partie", truco: "Hand zählt 2", retruco: "Hand zählt 3", vale4: "Hand zählt 4" },
  suits: SUIT_DE,
  cardName: (n, s) => `${SUIT_DE[s]}-${n}`,
  you: "Du",
  them: "Gegner",
  hops: "Hops",
  to: (n) => `bis ${n}`,
  worth: (n) => `Die Hand zählt ${n}`,
  handNo: (n) => `Hand ${n}`,
  trick: (n) => `Stich ${n}`,
  parda: "Gleichstand",
  yourTurn: "Du bist dran: spiel eine Karte oder sag etwas an.",
  yourLead: "Du spielst aus: Karte legen oder ansagen.",
  theyCalled: (w, c) => `${w}: „${c}!“`,
  waitAnswer: (w) => `${w} überlegt die Antwort…`,
  envidoShown: (a, b) => `Envido: du ${a}, Gegner ${b}`,
  envidoWon: (w, p) => `${w} ${w === "Du" ? "gewinnst" : "gewinnt"} das Envido: +${p}`,
  refused: (w, p) => `No quiero: +${p} für ${w === "Du" ? "dich" : w}`,
  accepted: (w) => `${w}: „Quiero!“`,
  folded: (w, p) => `${w} ${w === "Du" ? "gibst" : "gibt"} auf: +${p} für die andere Seite`,
  handWon: (w, p) => `${w} ${w === "Du" ? "gewinnst" : "gewinnt"} die Hand: +${p}`,
  nextHand: "Nächste Hand",
  handSummary: "Hand vorbei",
  yourEnvido: (n) => `Dein Envido: ${n}`,
  goal: "Punkte",
  short: "15",
  long: "30",
  hopThinking: "Hmm…",
  hop: {
    idle: ["Du spielst aus!", "Mal sehen, was die Karten sagen.", "Karte legen oder ansagen."],
    happy: ["Starke Hand!", "Gut gespielt!", "Schöne Ansage."],
    win: ["Die gehört mir!", "Diese Hand nehme ich.", "Hehe, erwischt."],
    lost: ["Du hast mich geschlagen! Revanche?", "Gutes Spiel, du warst besser.", "Gut angesagt, Champion."],
  },
  winBody: "Du hast die Hände gut gelesen und die Partie gewonnen.",
  loseBody: "Hops war zuerst am Ziel. Versuch es nächstes Mal mit einer anderen Ansage.",
  lesson: (k, env, card, call) =>
    ({
      envidoCall: `Dein Envido ist ${env}: das ist stark. Sag „${call}“ an, bevor du deine erste Karte spielst.`,
      envidoAccept: `Dein Envido ist ${env}, genug für „Quiero“.`,
      envidoRefuse: `Dein Envido ist nur ${env}. Sag „No quiero“: 1 Punkt verlieren ist besser als mehr.`,
      trucoCall: `Deine Karten sind stark genug zum Erhöhen: sag „${call}“ an.`,
      trucoAccept: `Deine Karten können zwei Stiche holen: sag „Quiero“.`,
      trucoRefuse: `Deine Karten sind für diese Hand schwach. Sag „No quiero“ und verlier wenig.`,
      cheapWin: `Hol den Stich mit ${card}: die niedrigste Karte, die seine schlägt.`,
      throwLow: `Du schlägst seine Karte nicht. Wirf die schwächste ab: ${card}.`,
      leadMiddle: `Spiel ${card} aus: eine mittlere Karte testet seine Hand und schont deine beste.`,
      leadTop: `Spiel deine stärkste aus, ${card}: dieser Stich entscheidet die Hand.`,
    })[k],
  help: "Hol mit je drei Karten zwei von drei Stichen. Das Schwerter-Ass schlägt alles, dann das Stäbe-Ass, die Schwerter-7, die Münzen-7, die 3er und 2er. Sag im ersten Stich Envido an für die Punkte deiner zwei besten Karten einer Farbe, oder Truco, um den Wert der Hand zu erhöhen. Wer zuerst das Ziel erreicht, gewinnt.",
};

const pl: TrucoStrings = {
  call: { envido: "Envido", real: "Real envido", falta: "Falta envido", truco: "Truco", retruco: "Retruco", vale4: "Vale cuatro" },
  quiero: "Quiero",
  noQuiero: "No quiero",
  fold: "Al mazo",
  callHint: { envido: "+2 do envido", real: "+3 do envido", falta: "envido o całą grę", truco: "rozdanie warte 2", retruco: "rozdanie warte 3", vale4: "rozdanie warte 4" },
  suits: SUIT_PL,
  cardName: (n, s) => `${n} ${SUIT_PL[s]}`,
  you: "Ty",
  them: "Oni",
  hops: "Hops",
  to: (n) => `do ${n}`,
  worth: (n) => (n === 1 ? "Rozdanie warte 1" : `Rozdanie warte ${n}`),
  handNo: (n) => `Rozdanie ${n}`,
  trick: (n) => `Lewa ${n}`,
  parda: "Remis",
  yourTurn: "Twoja kolej: zagraj kartę albo zawołaj.",
  yourLead: "Ty zaczynasz: zagraj kartę albo zawołaj.",
  theyCalled: (w, c) => `${w}: „${c}!”`,
  waitAnswer: (w) => `Czekasz na odpowiedź: ${w}…`,
  envidoShown: (a, b) => `Envido: ty ${a}, oni ${b}`,
  envidoWon: (w, p) => `Envido wygrywa: ${w}, +${p}`,
  refused: (w, p) => `No quiero. Punkty (+${p}): ${w}`,
  accepted: (w) => `${w}: „Quiero!”`,
  folded: (w, p) => `${w}: „Me voy al mazo”. +${p} dla rywala`,
  handWon: (w, p) => `Rozdanie wygrywa: ${w}, +${p}`,
  nextHand: "Kolejne rozdanie",
  handSummary: "Koniec rozdania",
  yourEnvido: (n) => `Twoje envido: ${n}`,
  goal: "Punkty",
  short: "15",
  long: "30",
  hopThinking: "Hmm…",
  hop: {
    idle: ["Zaczynasz!", "Pokaż karty.", "Zagraj kartę albo zawołaj."],
    happy: ["Fajne rozdanie!", "Dobrze zagrane!", "Ooo, dobre wołanie."],
    win: ["Biorę to!", "Tym razem moje.", "Hehe, mam cię."],
    lost: ["Udało ci się mnie ograć! Rewanż?", "Dobra gra, tym razem ty górą.", "Dobrze zawołane, mistrzu!"],
  },
  winBody: "Czytasz rozdania jak z nut i wygrywasz mecz.",
  loseBody: "Hops był pierwszy. Następnym razem zawołaj coś innego.",
  lesson: (k, env, card, call) =>
    ({
      envidoCall: `Twoje envido to ${env}: mocne. Zawołaj „${call}” przed pierwszą kartą.`,
      envidoAccept: `Twoje envido to ${env}, wystarczy na „Quiero”.`,
      envidoRefuse: `Twoje envido to tylko ${env}. Powiedz „No quiero”: lepiej stracić 1 punkt niż więcej.`,
      trucoCall: `Masz mocne karty, możesz podbić: zawołaj „${call}”.`,
      trucoAccept: `Z tymi kartami wygrasz dwie lewy: powiedz „Quiero”.`,
      trucoRefuse: `Masz słabe karty na to rozdanie. Powiedz „No quiero” i ogranicz straty.`,
      cheapWin: `Weź lewę: ${card} to najtańsza karta, która bije kartę rywala.`,
      throwLow: `Nie pobijesz karty rywala. Wyrzuć najsłabszą: ${card}.`,
      leadMiddle: `Zacznij od średniej karty: ${card}. Sprawdzisz rękę rywala i oszczędzisz najlepszą.`,
      leadTop: `Zacznij od najmocniejszej: ${card}. Ta lewa przesądza o rozdaniu.`,
    })[k],
  help: "Wygraj dwie z trzech lew, mając po trzy karty. Jedynka mieczy bije wszystko, potem jedynka buław, siódemka mieczy, siódemka monet, trójki i dwójki. Zawołaj Envido w pierwszej lewie, żeby zdobyć punkty za dwie najlepsze karty w jednym kolorze, albo Truco, żeby podbić wartość rozdania. Wygrywa ten, kto pierwszy dojdzie do celu.",
};

const it: TrucoStrings = {
  call: { envido: "Envido", real: "Real envido", falta: "Falta envido", truco: "Truco", retruco: "Retruco", vale4: "Vale cuatro" },
  quiero: "Quiero",
  noQuiero: "No quiero",
  fold: "Al mazo",
  callHint: { envido: "+2 all'envido", real: "+3 all'envido", falta: "envido per la partita", truco: "mano da 2", retruco: "mano da 3", vale4: "mano da 4" },
  suits: ["spade", "bastoni", "denari", "coppe"],
  cardName: (n, s) => `${n === 1 ? "asso" : n} di ${["spade", "bastoni", "denari", "coppe"][s]}`,
  you: "Tu",
  them: "Rivale",
  hops: "Hops",
  to: (n) => `a ${n}`,
  worth: (n) => (n === 1 ? "Mano da 1" : `Mano da ${n}`),
  handNo: (n) => `Mano ${n}`,
  trick: (n) => `Presa ${n}`,
  parda: "Pari",
  yourTurn: "Tocca a te: gioca una carta o fai una chiamata.",
  yourLead: "Esci tu: gioca una carta o fai una chiamata.",
  theyCalled: (w, c) => `${w}: «${c}!»`,
  waitAnswer: (w) => `Aspetto la risposta di ${w}…`,
  envidoShown: (a, b) => `Envido: tu ${a}, loro ${b}`,
  envidoWon: (w, p) => `${w} ${w === "Tu" ? "vinci" : "vince"} l’envido: +${p}`,
  refused: (w, p) => `No quiero: ${w} ${w === "Tu" ? "prendi" : "prende"} +${p}`,
  accepted: (w) => `${w}: «Quiero!»`,
  folded: (w, p) => `${w} ${w === "Tu" ? "vai" : "va"} al mazo: +${p} per l’avversario`,
  handWon: (w, p) => `${w} ${w === "Tu" ? "vinci" : "vince"} la mano: +${p}`,
  nextHand: "Prossima mano",
  handSummary: "Mano finita",
  yourEnvido: (n) => `Il tuo envido: ${n}`,
  goal: "Punti",
  short: "15",
  long: "30",
  hopThinking: "Mmm…",
  hop: {
    idle: ["Esci tu!", "Vediamo che carte hai.", "Gioca una carta o fai una chiamata."],
    happy: ["Bella mano!", "Giocata alla grande!", "Ooh, bella chiamata."],
    win: ["Questa è mia!", "Stavolta la mano è mia.", "Ehehe, preso!"],
    lost: ["Mi hai battuto! Rivincita?", "Bella partita, sei stato più bravo.", "Ben chiamato, campione."],
  },
  winBody: "Hai letto bene le mani e hai vinto la partita.",
  loseBody: "Hops è arrivato prima. La prossima volta prova una chiamata diversa.",
  lesson: (k, env, c, call) => {
    const card = (/^(asso|11)/.test(c) ? "l’" : "il ") + c;
    return {
      envidoCall: `Il tuo envido è ${env}: è forte. Chiama «${call}» prima di giocare la prima carta.`,
      envidoAccept: `Il tuo envido è ${env}, abbastanza per dire «Quiero».`,
      envidoRefuse: `Il tuo envido è solo ${env}. Di’ «No quiero»: perdere 1 punto è meglio che perderne di più.`,
      trucoCall: `Le tue carte sono abbastanza forti per rilanciare: chiama «${call}».`,
      trucoAccept: `Le tue carte possono vincere due prese: di’ «Quiero».`,
      trucoRefuse: `Le tue carte sono deboli per questa mano. Di’ «No quiero» e limita i danni.`,
      cheapWin: `Vinci la presa con ${card}: è la carta più bassa che batte la sua.`,
      throwLow: `Non puoi battere la sua carta. Butta la più debole, ${card}.`,
      leadMiddle: `Esci con ${card}: una carta media mette alla prova la sua mano e ti fa conservare la migliore.`,
      leadTop: `Esci con la tua carta più forte, ${card}: questa presa decide la mano.`,
    }[k];
  },
  help: "Vinci due prese su tre con tre carte a testa. L’asso di spade batte tutto, poi l’asso di bastoni, il 7 di spade, il 7 di denari, i 3 e i 2. Chiama Envido nella prima presa per fare punti con le tue due carte migliori dello stesso seme, oppure Truco per alzare il valore della mano. Vince chi arriva per primo all’obiettivo.",
};

export const trucoStrings: Record<Locale, TrucoStrings> = { en, es, pt, tr, fr, de, pl, it };
