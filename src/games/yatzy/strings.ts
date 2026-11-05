import type { Locale } from "@/lib/i18n";
import type { Box, Rules } from "./engine";

type LowerHelp = Partial<Record<Box, string>>;

export type YatzyStrings = {
  /** The game's name (Yams in French). */
  title: string;
  /** The first-time "How to play" card. */
  coach: string[];
  help: string;
  friends: string;
  setupTitle: string;
  setupBots: string;
  setupFriends: string;
  players: (n: number) => string;
  start: string;
  /** The two score sheets. */
  rulesLabel: string;
  classic: string;
  classicHint: string;
  nordic: string;
  nordicHint: string;
  /** You, then Hops' pond friends: Hops, Pip the duck, Shelly the turtle. */
  names: [string, string, string, string];
  player: (n: number) => string;
  turnOf: (name: string) => string;
  tapRoll: string;
  passTo: (name: string) => string;
  rolling: (name: string) => string;
  thinking: (name: string) => string;
  afterRoll: (left: number) => string;
  lastRoll: string;
  roll: string;
  rollsLeft: (n: number) => string;
  /** On a kept die. */
  kept: string;
  box: Record<Box, string>;
  upper: string;
  lower: string;
  bonus: string;
  /** Upper section progress towards 63, e.g. "42/63". */
  bonusOf: (have: number, at: number) => string;
  total: string;
  /** The shout for five of a kind ("Yatzy!", "Yams !"). */
  yatzyShout: string;
  /** `good`: a strong score for that box. */
  youScored: (pts: number, box: string, good: boolean) => string;
  scored: (name: string, pts: number, box: string) => string;
  youZero: (box: string) => string;
  zeroed: (name: string, box: string) => string;
  confirmZero: (box: string) => string;
  bonusGot: (name: string, pts: number) => string;
  extraYatzy: (name: string) => string;
  joker: string;
  /** Hops reacts to a roll. */
  saw: { yatzy: string; large: string; small: string; full: string; four: string };
  wins: (name: string) => string;
  tie: string;
  resume: string;
  changePlayers: string;
  fast: string;
  score: string;
  yatzys: string;
  rules: string;
  close: string;
  sheetTitle: string;
  upperHelp: (bonus: number) => string;
  lowerHelp: Record<Rules, LowerHelp>;
  sheetNote: Record<Rules, string>;
  /** Online. */
  onlineHopTakes: (name: string) => string;
  teach: {
    start: string;
    rerollAll: string;
    keepSame: (dice: string, roll: number) => string;
    keepRun: (dice: string, roll: number) => string;
    keepPairs: (dice: string) => string;
    keepAim: (dice: string, roll: number, box: string) => string;
    scoreFull: (pts: number, box: string) => string;
    scoreBonus: (pts: number, box: string) => string;
    scoreZero: (box: string) => string;
    scoreBest: (pts: number, box: string) => string;
  };
  daily: {
    intro: (par: string) => string;
    turnOf: (k: number, of: number) => string;
    par: string;
    win: (pts: string, par: string) => string;
    lose: (pts: string, par: string) => string;
    again: string;
    done: string;
  };
};

export const yatzyStrings: Record<Locale, YatzyStrings> = {
  en: {
    title: "Yatzy",
    coach: ["Roll five dice up to three times a turn. Tap dice to keep them between rolls.", "Your sheet shows what the roll would score in each open box: tap one to score it.", "Every box is used once. 63 or more in Ones to Sixes earns a bonus.", "Five of a kind is a Yatzy: 50 points! When the sheets are full, the highest total wins."],
    help: "Roll five dice up to three times a turn, keeping any dice you like, then score the roll in one empty box. 63 or more in the top boxes earns a bonus. Every box is used once; the highest total wins.",
    friends: "Friends",
    setupTitle: "Who's playing?",
    setupBots: "You against Hops and his pond friends.",
    setupFriends: "Pass the phone: everyone plays on this screen.",
    players: (n) => `${n} players`,
    start: "Start",
    rulesLabel: "Score sheet",
    classic: "Classic",
    classicHint: "13 boxes · Full house 25 · straights 30 and 40 · bonus 35",
    nordic: "Scandinavian",
    nordicHint: "15 boxes · pairs · straights 15 and 20 · bonus 50",
    names: ["You", "Hops", "Pip", "Shelly"],
    player: (n) => `Player ${n}`,
    turnOf: (n) => `${n}'s turn`,
    tapRoll: "Your turn: roll the dice!",
    passTo: (n) => `${n}: roll the dice!`,
    rolling: (n) => `${n} is rolling…`,
    thinking: (n) => `${n} is thinking…`,
    afterRoll: (l) => `Tap dice to keep them and roll again (${l} left), or tap a box to score.`,
    lastRoll: "Last roll: tap a box to score it.",
    roll: "Roll",
    rollsLeft: (n) => `${n} left`,
    kept: "Keep",
    box: { ones: "Ones", twos: "Twos", threes: "Threes", fours: "Fours", fives: "Fives", sixes: "Sixes", pair: "One pair", twoPairs: "Two pairs", three: "Three of a kind", four: "Four of a kind", full: "Full house", small: "Small straight", large: "Large straight", chance: "Chance", yatzy: "Yatzy" },
    upper: "Upper",
    lower: "Lower",
    bonus: "Bonus",
    bonusOf: (h, a) => `${h}/${a}`,
    total: "Total",
    yatzyShout: "Yatzy!",
    youScored: (p, b, g) => `${p} in ${b}.${g ? " Nice!" : ""}`,
    scored: (n, p, b) => `${n} scored ${p} in ${b}.`,
    youZero: (b) => `You crossed out ${b}.`,
    zeroed: (n, b) => `${n} crossed out ${b}.`,
    confirmZero: (b) => `That's 0 in ${b}. Tap it again to cross it out.`,
    bonusGot: (n, p) => (n === "You" ? `63 up top: +${p} bonus!` : `${n} made 63 up top: +${p} bonus!`),
    extraYatzy: (n) => (n === "You" ? "Another Yatzy: +100!" : `${n} rolled another Yatzy: +100!`),
    joker: "Joker! Your Yatzy box is used, so this one goes where the sheet allows.",
    saw: { yatzy: "Yatzy! Five of a kind!", large: "A large straight!", small: "A small straight!", full: "Full house!", four: "Four of a kind!" },
    wins: (n) => `${n} wins!`,
    tie: "It's a tie!",
    resume: "Welcome back! Your game is right where you left it.",
    changePlayers: "Players",
    fast: "Fast",
    score: "Score",
    yatzys: "Yatzys",
    rules: "How boxes score",
    close: "Close",
    sheetTitle: "How each box scores",
    upperHelp: (b) => `Ones to Sixes: add up the dice of that number. 63 or more in all six earns +${b}.`,
    lowerHelp: {
      classic: { three: "Three dice the same: all five dice added up", four: "Four dice the same: all five dice added up", full: "Three of one number and two of another: 25", small: "Four in a row: 30", large: "Five in a row: 40", yatzy: "Five of a kind: 50", chance: "Anything: all five dice added up" },
      nordic: { pair: "Two dice the same: those two", twoPairs: "Two different pairs: those four", three: "Three the same: those three", four: "Four the same: those four", small: "1-2-3-4-5: 15", large: "2-3-4-5-6: 20", full: "Three of one and two of another: all five", chance: "Anything: all five dice added up", yatzy: "Five of a kind: 50" },
    },
    sheetNote: {
      classic: "Each extra Yatzy after a 50 is worth +100 and is a joker: it goes in its own top box if that's empty, otherwise in any bottom box at full value.",
      nordic: "Scandinavian Yatzy: only the matching dice count in the pair and kind boxes, and the straights are exact.",
    },
    onlineHopTakes: (n) => `${n} left, so I'll roll for them!`,
    teach: {
      start: "Roll all five dice to start your turn.",
      rerollAll: "Roll all five again: nothing here is worth keeping.",
      keepSame: (d, r) => `Keep ${d} and roll ${r}: more of the same are worth the most.`,
      keepRun: (d, r) => `Keep ${d} and roll ${r}: you're building a straight.`,
      keepPairs: (d) => `Keep ${d} and roll 1: one more of either pair makes a Full house.`,
      keepAim: (d, r, b) => `Keep ${d} and roll ${r}: aim for ${b}.`,
      scoreFull: (p, b) => `Score ${p} in ${b}: that's the most it can ever give.`,
      scoreBonus: (p, b) => `Score ${p} in ${b}: it keeps you on track for the top bonus.`,
      scoreZero: (b) => `Nothing good fits: cross out ${b}, the box worth least to you now.`,
      scoreBest: (p, b) => `Score ${p} in ${b}: it's the best use of this roll.`,
    },
    daily: {
      intro: (p) => `Today's dice are the same for everyone. Hops scored ${p} with them: can you beat him?`,
      turnOf: (k, of) => `Turn ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} points: you beat Hops' ${par}!`,
      lose: (p, par) => `${p} points. Hops scored ${par} with the same dice.`,
      again: "Play Hops",
      done: "You played today's dice. New ones tomorrow!",
    },
  },
  es: {
    title: "Yatzy",
    coach: ["Tira cinco dados hasta tres veces por turno. Toca dados para guardarlos entre tiradas.", "Tu hoja muestra lo que valdría la tirada en cada casilla libre: toca una para apuntarla.", "Cada casilla se usa una vez. Con 63 o más de Unos a Seises ganas un bono.", "Cinco iguales es un Yatzy: ¡50 puntos! Con las hojas llenas, gana el total más alto."],
    help: "Tira cinco dados hasta tres veces por turno, guarda los que quieras y apunta la tirada en una casilla libre. Con 63 o más arriba ganas un bono. Cada casilla se usa una vez; gana el total más alto.",
    friends: "Amigos",
    setupTitle: "¿Quién juega?",
    setupBots: "Tú contra Hops y sus amigos de la charca.",
    setupFriends: "Pasad el móvil: todos juegan en esta pantalla.",
    players: (n) => `${n} jugadores`,
    start: "Empezar",
    rulesLabel: "Hoja de puntos",
    classic: "Clásica",
    classicHint: "13 casillas · Full 25 · escaleras 30 y 40 · bono 35",
    nordic: "Escandinava",
    nordicHint: "15 casillas · parejas · escaleras 15 y 20 · bono 50",
    names: ["Tú", "Hops", "Pip", "Shelly"],
    player: (n) => `Jugador ${n}`,
    turnOf: (n) => `Turno de ${n}`,
    tapRoll: "Te toca: ¡tira los dados!",
    passTo: (n) => `${n}: ¡tira los dados!`,
    rolling: (n) => `${n} tira los dados…`,
    thinking: (n) => `${n} está pensando…`,
    afterRoll: (l) => `Toca dados para guardarlos y vuelve a tirar (quedan ${l}), o toca una casilla para apuntar.`,
    lastRoll: "Última tirada: toca una casilla para apuntarla.",
    roll: "Tirar",
    rollsLeft: (n) => `quedan ${n}`,
    kept: "Guardado",
    box: { ones: "Unos", twos: "Doses", threes: "Treses", fours: "Cuatros", fives: "Cincos", sixes: "Seises", pair: "Pareja", twoPairs: "Doble pareja", three: "Trío", four: "Póker", full: "Full", small: "Escalera corta", large: "Escalera larga", chance: "Suerte", yatzy: "Yatzy" },
    upper: "Arriba",
    lower: "Abajo",
    bonus: "Bono",
    bonusOf: (h, a) => `${h}/${a}`,
    total: "Total",
    yatzyShout: "¡Yatzy!",
    youScored: (p, b, g) => `${p} en ${b}.${g ? " ¡Bien!" : ""}`,
    scored: (n, p, b) => `${n} apunta ${p} en ${b}.`,
    youZero: (b) => `Tachaste ${b}.`,
    zeroed: (n, b) => `${n} tacha ${b}.`,
    confirmZero: (b) => `Eso es 0 en ${b}. Tócala otra vez para tacharla.`,
    bonusGot: (n, p) => (n === "Tú" ? `63 arriba: ¡+${p} de bono!` : `${n} llega a 63 arriba: ¡+${p} de bono!`),
    extraYatzy: (n) => (n === "Tú" ? "¡Otro Yatzy: +100!" : `¡${n} saca otro Yatzy: +100!`),
    joker: "¡Comodín! Tu casilla de Yatzy ya está usada, así que va donde la hoja permite.",
    saw: { yatzy: "¡Yatzy! ¡Cinco iguales!", large: "¡Escalera larga!", small: "¡Escalera corta!", full: "¡Full!", four: "¡Póker!" },
    wins: (n) => (n === "Tú" ? "¡Ganaste!" : `¡Gana ${n}!`),
    tie: "¡Empate!",
    resume: "¡Hola de nuevo! Tu partida sigue donde la dejaste.",
    changePlayers: "Jugadores",
    fast: "Rápido",
    score: "Puntos",
    yatzys: "Yatzys",
    rules: "Cómo puntúa cada casilla",
    close: "Cerrar",
    sheetTitle: "Cómo puntúa cada casilla",
    upperHelp: (b) => `De Unos a Seises: suma los dados de ese número. Con 63 o más entre las seis, +${b}.`,
    lowerHelp: {
      classic: { three: "Tres dados iguales: suma de los cinco", four: "Cuatro dados iguales: suma de los cinco", full: "Tres de un número y dos de otro: 25", small: "Cuatro seguidos: 30", large: "Cinco seguidos: 40", yatzy: "Cinco iguales: 50", chance: "Cualquier tirada: suma de los cinco" },
      nordic: { pair: "Dos iguales: esos dos", twoPairs: "Dos parejas distintas: esos cuatro", three: "Tres iguales: esos tres", four: "Cuatro iguales: esos cuatro", small: "1-2-3-4-5: 15", large: "2-3-4-5-6: 20", full: "Tres de uno y dos de otro: los cinco", chance: "Cualquier tirada: suma de los cinco", yatzy: "Cinco iguales: 50" },
    },
    sheetNote: {
      classic: "Cada Yatzy extra después de un 50 vale +100 y es comodín: va en su casilla de arriba si está libre; si no, en cualquier casilla de abajo con su valor completo.",
      nordic: "Yatzy escandinavo: en parejas, trío y póker solo cuentan los dados iguales, y las escaleras son exactas.",
    },
    onlineHopTakes: (n) => `${n} se fue, ¡así que tiro yo por él!`,
    teach: {
      start: "Tira los cinco dados para empezar tu turno.",
      rerollAll: "Vuelve a tirar los cinco: aquí no hay nada que valga la pena guardar.",
      keepSame: (d, r) => `Guarda ${d} y tira ${r}: más iguales es lo que más vale.`,
      keepRun: (d, r) => `Guarda ${d} y tira ${r}: estás formando una escalera.`,
      keepPairs: (d) => `Guarda ${d} y tira 1: uno más de cualquier pareja hace Full.`,
      keepAim: (d, r, b) => `Guarda ${d} y tira ${r}: ve a por ${b}.`,
      scoreFull: (p, b) => `Apunta ${p} en ${b}: es lo máximo que puede dar.`,
      scoreBonus: (p, b) => `Apunta ${p} en ${b}: te mantiene en camino del bono.`,
      scoreZero: (b) => `No encaja nada bueno: tacha ${b}, la casilla que menos te vale ahora.`,
      scoreBest: (p, b) => `Apunta ${p} en ${b}: es el mejor uso de esta tirada.`,
    },
    daily: {
      intro: (p) => `Los dados de hoy son iguales para todos. Hops hizo ${p} con ellos: ¿le ganas?`,
      turnOf: (k, of) => `Turno ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} puntos: ¡ganaste a los ${par} de Hops!`,
      lose: (p, par) => `${p} puntos. Hops hizo ${par} con los mismos dados.`,
      again: "Jugar con Hops",
      done: "Ya jugaste los dados de hoy. ¡Mañana hay nuevos!",
    },
  },
  pt: {
    title: "Yatzy",
    coach: ["Jogue cinco dados até três vezes por vez. Toque nos dados para guardá-los entre as jogadas.", "Sua cartela mostra quanto a jogada valeria em cada casa livre: toque numa para marcar.", "Cada casa é usada uma vez. Com 63 ou mais de Uns a Seis você ganha um bônus.", "Cinco iguais é um Yatzy: 50 pontos! Com as cartelas cheias, vence o maior total."],
    help: "Jogue cinco dados até três vezes por vez, guarde os que quiser e marque a jogada numa casa vazia. Com 63 ou mais em cima você ganha um bônus. Cada casa é usada uma vez; vence o maior total.",
    friends: "Amigos",
    setupTitle: "Quem vai jogar?",
    setupBots: "Você contra o Hops e os amigos da lagoa.",
    setupFriends: "Passe o celular: todos jogam nesta tela.",
    players: (n) => `${n} jogadores`,
    start: "Começar",
    rulesLabel: "Cartela",
    classic: "Clássica",
    classicHint: "13 casas · Full house 25 · sequências 30 e 40 · bônus 35",
    nordic: "Escandinava",
    nordicHint: "15 casas · pares · sequências 15 e 20 · bônus 50",
    names: ["Você", "Hops", "Pip", "Shelly"],
    player: (n) => `Jogador ${n}`,
    turnOf: (n) => `Vez de ${n}`,
    tapRoll: "Sua vez: jogue os dados!",
    passTo: (n) => `${n}: jogue os dados!`,
    rolling: (n) => `${n} está jogando os dados…`,
    thinking: (n) => `${n} está pensando…`,
    afterRoll: (l) => `Toque nos dados para guardar e jogue de novo (faltam ${l}), ou toque numa casa para marcar.`,
    lastRoll: "Última jogada: toque numa casa para marcar.",
    roll: "Jogar",
    rollsLeft: (n) => `faltam ${n}`,
    kept: "Guardado",
    box: { ones: "Uns", twos: "Dois", threes: "Três", fours: "Quatros", fives: "Cincos", sixes: "Seis", pair: "Um par", twoPairs: "Dois pares", three: "Trinca", four: "Quadra", full: "Full house", small: "Sequência baixa", large: "Sequência alta", chance: "Chance", yatzy: "Yatzy" },
    upper: "Em cima",
    lower: "Embaixo",
    bonus: "Bônus",
    bonusOf: (h, a) => `${h}/${a}`,
    total: "Total",
    yatzyShout: "Yatzy!",
    youScored: (p, b, g) => `${p} em ${b}.${g ? " Boa!" : ""}`,
    scored: (n, p, b) => `${n} marcou ${p} em ${b}.`,
    youZero: (b) => `Você riscou ${b}.`,
    zeroed: (n, b) => `${n} riscou ${b}.`,
    confirmZero: (b) => `Isso dá 0 em ${b}. Toque de novo para riscar.`,
    bonusGot: (n, p) => (n === "Você" ? `63 em cima: +${p} de bônus!` : `${n} fez 63 em cima: +${p} de bônus!`),
    extraYatzy: (n) => (n === "Você" ? "Outro Yatzy: +100!" : `${n} tirou outro Yatzy: +100!`),
    joker: "Coringa! Sua casa de Yatzy já foi usada, então este vai onde a cartela permite.",
    saw: { yatzy: "Yatzy! Cinco iguais!", large: "Sequência alta!", small: "Sequência baixa!", full: "Full house!", four: "Quadra!" },
    wins: (n) => (n === "Você" ? "Você venceu!" : `${n} venceu!`),
    tie: "Empate!",
    resume: "Que bom te ver! Sua partida está onde você parou.",
    changePlayers: "Jogadores",
    fast: "Rápido",
    score: "Pontos",
    yatzys: "Yatzys",
    rules: "Como cada casa pontua",
    close: "Fechar",
    sheetTitle: "Como cada casa pontua",
    upperHelp: (b) => `De Uns a Seis: some os dados desse número. Com 63 ou mais nas seis, +${b}.`,
    lowerHelp: {
      classic: { three: "Três dados iguais: soma dos cinco", four: "Quatro dados iguais: soma dos cinco", full: "Três de um número e dois de outro: 25", small: "Quatro em sequência: 30", large: "Cinco em sequência: 40", yatzy: "Cinco iguais: 50", chance: "Qualquer jogada: soma dos cinco" },
      nordic: { pair: "Dois iguais: esses dois", twoPairs: "Dois pares diferentes: esses quatro", three: "Três iguais: esses três", four: "Quatro iguais: esses quatro", small: "1-2-3-4-5: 15", large: "2-3-4-5-6: 20", full: "Três de um e dois de outro: os cinco", chance: "Qualquer jogada: soma dos cinco", yatzy: "Cinco iguais: 50" },
    },
    sheetNote: {
      classic: "Cada Yatzy extra depois de um 50 vale +100 e é coringa: vai na sua casa de cima se estiver livre; se não, em qualquer casa de baixo com o valor cheio.",
      nordic: "Yatzy escandinavo: no par, na trinca e na quadra só contam os dados iguais, e as sequências são exatas.",
    },
    onlineHopTakes: (n) => `${n} saiu, então eu jogo os dados por ele!`,
    teach: {
      start: "Jogue os cinco dados para começar sua vez.",
      rerollAll: "Jogue os cinco de novo: não há nada que valha a pena guardar.",
      keepSame: (d, r) => `Guarde ${d} e jogue ${r}: mais dados iguais valem mais.`,
      keepRun: (d, r) => `Guarde ${d} e jogue ${r}: você está montando uma sequência.`,
      keepPairs: (d) => `Guarde ${d} e jogue 1: mais um de qualquer par faz Full house.`,
      keepAim: (d, r, b) => `Guarde ${d} e jogue ${r}: mire em ${b}.`,
      scoreFull: (p, b) => `Marque ${p} em ${b}: é o máximo que essa casa dá.`,
      scoreBonus: (p, b) => `Marque ${p} em ${b}: mantém você no caminho do bônus.`,
      scoreZero: (b) => `Nada bom encaixa: risque ${b}, a casa que menos vale para você agora.`,
      scoreBest: (p, b) => `Marque ${p} em ${b}: é o melhor uso desta jogada.`,
    },
    daily: {
      intro: (p) => `Os dados de hoje são iguais para todos. O Hops fez ${p} com eles: consegue vencer?`,
      turnOf: (k, of) => `Vez ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} pontos: você venceu os ${par} do Hops!`,
      lose: (p, par) => `${p} pontos. O Hops fez ${par} com os mesmos dados.`,
      again: "Jogar com o Hops",
      done: "Você já jogou os dados de hoje. Amanhã tem novos!",
    },
  },
  tr: {
    title: "Yatzy",
    coach: ["Her turda beş zarı en fazla üç kez at. Atışlar arasında tutmak istediğin zarlara dokun.", "Tablon, atışın her boş kutuda kaç puan edeceğini gösterir: yazmak için birine dokun.", "Her kutu bir kez kullanılır. Birlerden Altılara 63 ve üstü bonus kazandırır.", "Beşi aynı zar Yatzy'dir: 50 puan! Tablolar dolunca en yüksek toplam kazanır."],
    help: "Her turda beş zarı en fazla üç kez at, istediğin zarları tut, sonra atışı boş bir kutuya yaz. Üst bölümde 63 ve üstü bonus kazandırır. Her kutu bir kez kullanılır; en yüksek toplam kazanır.",
    friends: "Arkadaşlar",
    setupTitle: "Kimler oynuyor?",
    setupBots: "Sen, Hops ve göldeki arkadaşlarına karşı.",
    setupFriends: "Telefonu sırayla verin: herkes bu ekranda oynar.",
    players: (n) => `${n} oyuncu`,
    start: "Başla",
    rulesLabel: "Puan tablosu",
    classic: "Klasik",
    classicHint: "13 kutu · Full house 25 · kentler 30 ve 40 · bonus 35",
    nordic: "İskandinav",
    nordicHint: "15 kutu · çiftler · kentler 15 ve 20 · bonus 50",
    names: ["Sen", "Hops", "Pip", "Shelly"],
    player: (n) => `${n}. oyuncu`,
    turnOf: (n) => `Sıra: ${n}`,
    tapRoll: "Sıra sende: zarları at!",
    passTo: (n) => `${n}: zarları at!`,
    rolling: (n) => `${n} zar atıyor…`,
    thinking: (n) => `${n} düşünüyor…`,
    afterRoll: (l) => `Tutmak istediğin zarlara dokun ve yeniden at (${l} hak kaldı) ya da yazmak için bir kutuya dokun.`,
    lastRoll: "Son atış: yazmak için bir kutuya dokun.",
    roll: "At",
    rollsLeft: (n) => `${n} hak`,
    kept: "Tut",
    box: { ones: "Birler", twos: "İkiler", threes: "Üçler", fours: "Dörtler", fives: "Beşler", sixes: "Altılar", pair: "Bir çift", twoPairs: "İki çift", three: "Üçlü", four: "Dörtlü", full: "Full house", small: "Küçük kent", large: "Büyük kent", chance: "Şans", yatzy: "Yatzy" },
    upper: "Üst",
    lower: "Alt",
    bonus: "Bonus",
    bonusOf: (h, a) => `${h}/${a}`,
    total: "Toplam",
    yatzyShout: "Yatzy!",
    youScored: (p, b, g) => `${b} kutusuna ${p}.${g ? " Güzel!" : ""}`,
    scored: (n, p, b) => `${n}, ${b} kutusuna ${p} yazdı.`,
    youZero: (b) => `${b} kutusunu çizdin.`,
    zeroed: (n, b) => `${n}, ${b} kutusunu çizdi.`,
    confirmZero: (b) => `Bu, ${b} kutusuna 0 eder. Çizmek için bir kez daha dokun.`,
    bonusGot: (n, p) => (n === "Sen" ? `Üstte 63: +${p} bonus!` : `${n} üstte 63 yaptı: +${p} bonus!`),
    extraYatzy: (n) => (n === "Sen" ? "Bir Yatzy daha: +100!" : `${n} bir Yatzy daha attı: +100!`),
    joker: "Joker! Yatzy kutun dolu, bu atış tablonun izin verdiği yere gider.",
    saw: { yatzy: "Yatzy! Beşi de aynı!", large: "Büyük kent!", small: "Küçük kent!", full: "Full house!", four: "Dörtlü!" },
    wins: (n) => (n === "Sen" ? "Kazandın!" : `${n} kazandı!`),
    tie: "Berabere!",
    resume: "Tekrar hoş geldin! Oyunun kaldığın yerde.",
    changePlayers: "Oyuncular",
    fast: "Hızlı",
    score: "Puan",
    yatzys: "Yatzy",
    rules: "Kutular nasıl puan alır",
    close: "Kapat",
    sheetTitle: "Kutular nasıl puan alır",
    upperHelp: (b) => `Birlerden Altılara: o sayıdaki zarları topla. Altısında toplam 63 ve üstü +${b} getirir.`,
    lowerHelp: {
      classic: { three: "Üç zar aynı: beş zarın toplamı", four: "Dört zar aynı: beş zarın toplamı", full: "Bir sayıdan üç, başka sayıdan iki: 25", small: "Art arda dört sayı: 30", large: "Art arda beş sayı: 40", yatzy: "Beşi de aynı: 50", chance: "Her atış: beş zarın toplamı" },
      nordic: { pair: "İki aynı zar: o ikisi", twoPairs: "İki farklı çift: o dördü", three: "Üç aynı: o üçü", four: "Dört aynı: o dördü", small: "1-2-3-4-5: 15", large: "2-3-4-5-6: 20", full: "Birinden üç, ötekinden iki: beşi", chance: "Her atış: beş zarın toplamı", yatzy: "Beşi de aynı: 50" },
    },
    sheetNote: {
      classic: "50'den sonra gelen her Yatzy +100 değerindedir ve jokerdir: boşsa kendi üst kutusuna, değilse herhangi bir alt kutuya tam değeriyle yazılır.",
      nordic: "İskandinav Yatzy: çift, üçlü ve dörtlüde yalnızca aynı zarlar sayılır, kentler tamdır.",
    },
    onlineHopTakes: (n) => `${n} ayrıldı, zarları artık ben atıyorum!`,
    teach: {
      start: "Turuna başlamak için beş zarı da at.",
      rerollAll: "Beşini de yeniden at: burada tutmaya değer bir şey yok.",
      keepSame: (d, r) => `${d} tut ve ${r} zar at: aynılardan daha fazlası en çok puanı getirir.`,
      keepRun: (d, r) => `${d} tut ve ${r} zar at: kent kuruyorsun.`,
      keepPairs: (d) => `${d} tut ve 1 zar at: çiftlerden birine bir tane daha gelirse Full house olur.`,
      keepAim: (d, r, b) => `${d} tut ve ${r} zar at: hedef ${b}.`,
      scoreFull: (p, b) => `${b} kutusuna ${p} yaz: bu kutunun verebileceği en yüksek puan.`,
      scoreBonus: (p, b) => `${b} kutusuna ${p} yaz: üst bonus yolunda kalırsın.`,
      scoreZero: (b) => `İyi bir şey uymuyor: şu an en az değerli kutu olan ${b} kutusunu çiz.`,
      scoreBest: (p, b) => `${b} kutusuna ${p} yaz: bu atışın en iyi kullanımı bu.`,
    },
    daily: {
      intro: (p) => `Bugünün zarları herkes için aynı. Hops bu zarlarla ${p} yaptı: onu geçebilir misin?`,
      turnOf: (k, of) => `Tur ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} puan: Hops'un ${par} puanını geçtin!`,
      lose: (p, par) => `${p} puan. Hops aynı zarlarla ${par} yaptı.`,
      again: "Hops'la oyna",
      done: "Bugünün zarlarını oynadın. Yarın yenileri var!",
    },
  },
  fr: {
    title: "Yams",
    coach: ["Lancez cinq dés jusqu'à trois fois par tour. Touchez les dés à garder entre deux lancers.", "Votre feuille montre ce que vaut le lancer dans chaque case libre : touchez-en une pour marquer.", "Chaque case sert une fois. 63 ou plus des As aux Six donne une prime.", "Cinq dés pareils, c'est un Yams : 50 points ! Quand les feuilles sont pleines, le meilleur total gagne."],
    help: "Lancez cinq dés jusqu'à trois fois par tour, gardez ceux que vous voulez, puis inscrivez le lancer dans une case libre. 63 ou plus en haut donne une prime. Chaque case sert une fois ; le meilleur total gagne.",
    friends: "Entre amis",
    setupTitle: "Qui joue ?",
    setupBots: "Vous contre Hops et ses amis de la mare.",
    setupFriends: "Passez-vous le téléphone : tout le monde joue sur cet écran.",
    players: (n) => `${n} joueurs`,
    start: "Commencer",
    rulesLabel: "Feuille de marque",
    classic: "Classique",
    classicHint: "13 cases · Full 25 · suites 30 et 40 · prime 35",
    nordic: "Scandinave",
    nordicHint: "15 cases · paires · suites 15 et 20 · prime 50",
    names: ["Vous", "Hops", "Pip", "Shelly"],
    player: (n) => `Joueur ${n}`,
    turnOf: (n) => `Au tour de ${n}`,
    tapRoll: "À vous : lancez les dés !",
    passTo: (n) => `${n} : lancez les dés !`,
    rolling: (n) => `${n} lance les dés…`,
    thinking: (n) => `${n} réfléchit…`,
    afterRoll: (l) => `Touchez les dés à garder et relancez (encore ${l}), ou touchez une case pour marquer.`,
    lastRoll: "Dernier lancer : touchez une case pour marquer.",
    roll: "Lancer",
    rollsLeft: (n) => `encore ${n}`,
    kept: "Gardé",
    box: { ones: "As", twos: "Deux", threes: "Trois", fours: "Quatre", fives: "Cinq", sixes: "Six", pair: "Paire", twoPairs: "Double paire", three: "Brelan", four: "Carré", full: "Full", small: "Petite suite", large: "Grande suite", chance: "Chance", yatzy: "Yams" },
    upper: "Haut",
    lower: "Bas",
    bonus: "Prime",
    bonusOf: (h, a) => `${h}/${a}`,
    total: "Total",
    yatzyShout: "Yams !",
    youScored: (p, b, g) => `${p} en ${b}.${g ? " Bien joué !" : ""}`,
    scored: (n, p, b) => `${n} marque ${p} en ${b}.`,
    youZero: (b) => `Vous barrez ${b}.`,
    zeroed: (n, b) => `${n} barre ${b}.`,
    confirmZero: (b) => `Ça fait 0 en ${b}. Touchez encore pour la barrer.`,
    bonusGot: (n, p) => (n === "Vous" ? `63 en haut : +${p} de prime !` : `${n} atteint 63 en haut : +${p} de prime !`),
    extraYatzy: (n) => (n === "Vous" ? "Encore un Yams : +100 !" : `${n} fait encore un Yams : +100 !`),
    joker: "Joker ! Votre case Yams est prise, ce Yams va où la feuille le permet.",
    saw: { yatzy: "Yams ! Cinq dés pareils !", large: "Grande suite !", small: "Petite suite !", full: "Full !", four: "Carré !" },
    wins: (n) => (n === "Vous" ? "Gagné !" : `${n} gagne !`),
    tie: "Égalité !",
    resume: "Re-bonjour ! Votre partie vous attend là où vous l'avez laissée.",
    changePlayers: "Joueurs",
    fast: "Rapide",
    score: "Score",
    yatzys: "Yams",
    rules: "Ce que vaut chaque case",
    close: "Fermer",
    sheetTitle: "Ce que vaut chaque case",
    upperHelp: (b) => `Des As aux Six : additionnez les dés de ce chiffre. 63 ou plus sur les six cases donne +${b}.`,
    lowerHelp: {
      classic: { three: "Trois dés pareils : total des cinq dés", four: "Quatre dés pareils : total des cinq dés", full: "Trois d'un chiffre et deux d'un autre : 25", small: "Quatre qui se suivent : 30", large: "Cinq qui se suivent : 40", yatzy: "Cinq dés pareils : 50", chance: "N'importe quoi : total des cinq dés" },
      nordic: { pair: "Deux dés pareils : ces deux-là", twoPairs: "Deux paires différentes : ces quatre-là", three: "Trois pareils : ces trois-là", four: "Quatre pareils : ces quatre-là", small: "1-2-3-4-5 : 15", large: "2-3-4-5-6 : 20", full: "Trois d'un et deux d'un autre : les cinq", chance: "N'importe quoi : total des cinq dés", yatzy: "Cinq dés pareils : 50" },
    },
    sheetNote: {
      classic: "Chaque Yams de plus après un 50 vaut +100 et sert de joker : il va dans sa case du haut si elle est libre, sinon dans n'importe quelle case du bas à pleine valeur.",
      nordic: "Yams scandinave : dans la paire, le brelan et le carré seuls les dés pareils comptent, et les suites sont exactes.",
    },
    onlineHopTakes: (n) => `${n} est parti, je lance les dés à sa place !`,
    teach: {
      start: "Lancez les cinq dés pour commencer votre tour.",
      rerollAll: "Relancez les cinq : rien ici ne vaut la peine d'être gardé.",
      keepSame: (d, r) => `Gardez ${d} et relancez ${r} : plus de dés pareils, c'est ce qui rapporte le plus.`,
      keepRun: (d, r) => `Gardez ${d} et relancez ${r} : vous construisez une suite.`,
      keepPairs: (d) => `Gardez ${d} et relancez 1 : un dé de plus pour l'une des paires fait un Full.`,
      keepAim: (d, r, b) => `Gardez ${d} et relancez ${r} : visez ${b}.`,
      scoreFull: (p, b) => `Marquez ${p} en ${b} : cette case ne peut pas rapporter plus.`,
      scoreBonus: (p, b) => `Marquez ${p} en ${b} : vous restez en route pour la prime.`,
      scoreZero: (b) => `Rien de bon ne rentre : barrez ${b}, la case qui vous vaut le moins maintenant.`,
      scoreBest: (p, b) => `Marquez ${p} en ${b} : c'est le meilleur usage de ce lancer.`,
    },
    daily: {
      intro: (p) => `Les dés du jour sont les mêmes pour tous. Hops a fait ${p} avec : ferez-vous mieux ?`,
      turnOf: (k, of) => `Tour ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} points : vous battez les ${par} de Hops !`,
      lose: (p, par) => `${p} points. Hops a fait ${par} avec les mêmes dés.`,
      again: "Jouer contre Hops",
      done: "Vous avez joué les dés du jour. De nouveaux demain !",
    },
  },
  de: {
    title: "Yatzy",
    coach: ["Würfle pro Zug bis zu dreimal mit fünf Würfeln. Tippe Würfel an, um sie zu behalten.", "Dein Block zeigt, was der Wurf in jedem freien Feld bringt: tippe eins zum Eintragen.", "Jedes Feld zählt einmal. 63 oder mehr bei Einsern bis Sechsern bringt einen Bonus.", "Fünf gleiche sind ein Yatzy: 50 Punkte! Sind die Blöcke voll, gewinnt die höchste Summe."],
    help: "Würfle pro Zug bis zu dreimal mit fünf Würfeln, behalte beliebige Würfel und trag den Wurf in ein freies Feld ein. 63 oder mehr oben bringt einen Bonus. Jedes Feld zählt einmal; die höchste Summe gewinnt.",
    friends: "Freunde",
    setupTitle: "Wer spielt mit?",
    setupBots: "Du gegen Hops und seine Teichfreunde.",
    setupFriends: "Reicht das Handy weiter: alle spielen auf diesem Bildschirm.",
    players: (n) => `${n} Spieler`,
    start: "Los",
    rulesLabel: "Spielblock",
    classic: "Klassisch",
    classicHint: "13 Felder · Full House 25 · Straßen 30 und 40 · Bonus 35",
    nordic: "Skandinavisch",
    nordicHint: "15 Felder · Paare · Straßen 15 und 20 · Bonus 50",
    names: ["Du", "Hops", "Pip", "Shelly"],
    player: (n) => `Spieler ${n}`,
    turnOf: (n) => `${n} ist dran`,
    tapRoll: "Du bist dran: würfle!",
    passTo: (n) => `${n}: würfle!`,
    rolling: (n) => `${n} würfelt…`,
    thinking: (n) => `${n} überlegt…`,
    afterRoll: (l) => `Tippe Würfel an, um sie zu behalten, und würfle neu (noch ${l}), oder tippe ein Feld zum Eintragen.`,
    lastRoll: "Letzter Wurf: tippe ein Feld zum Eintragen.",
    roll: "Würfeln",
    rollsLeft: (n) => `noch ${n}`,
    kept: "Halten",
    box: { ones: "Einser", twos: "Zweier", threes: "Dreier", fours: "Vierer", fives: "Fünfer", sixes: "Sechser", pair: "Ein Paar", twoPairs: "Zwei Paare", three: "Dreierpasch", four: "Viererpasch", full: "Full House", small: "Kleine Straße", large: "Große Straße", chance: "Chance", yatzy: "Yatzy" },
    upper: "Oben",
    lower: "Unten",
    bonus: "Bonus",
    bonusOf: (h, a) => `${h}/${a}`,
    total: "Summe",
    yatzyShout: "Yatzy!",
    youScored: (p, b, g) => `${p} bei ${b}.${g ? " Gut!" : ""}`,
    scored: (n, p, b) => `${n} trägt ${p} bei ${b} ein.`,
    youZero: (b) => `Du streichst ${b}.`,
    zeroed: (n, b) => `${n} streicht ${b}.`,
    confirmZero: (b) => `Das sind 0 bei ${b}. Tippe noch mal, um es zu streichen.`,
    bonusGot: (n, p) => (n === "Du" ? `63 oben: +${p} Bonus!` : `${n} hat 63 oben: +${p} Bonus!`),
    extraYatzy: (n) => (n === "Du" ? "Noch ein Yatzy: +100!" : `${n} würfelt noch ein Yatzy: +100!`),
    joker: "Joker! Dein Yatzy-Feld ist schon belegt, also kommt dieser Wurf dahin, wo der Block es erlaubt.",
    saw: { yatzy: "Yatzy! Fünf gleiche!", large: "Große Straße!", small: "Kleine Straße!", full: "Full House!", four: "Viererpasch!" },
    wins: (n) => (n === "Du" ? "Gewonnen!" : `${n} gewinnt!`),
    tie: "Unentschieden!",
    resume: "Willkommen zurück! Dein Spiel wartet, wo du aufgehört hast.",
    changePlayers: "Spieler",
    fast: "Schnell",
    score: "Punkte",
    yatzys: "Yatzys",
    rules: "So zählen die Felder",
    close: "Schließen",
    sheetTitle: "So zählen die Felder",
    upperHelp: (b) => `Einser bis Sechser: zähl die Würfel dieser Zahl zusammen. 63 oder mehr in allen sechs bringt +${b}.`,
    lowerHelp: {
      classic: { three: "Drei gleiche: alle fünf Würfel zusammen", four: "Vier gleiche: alle fünf Würfel zusammen", full: "Drei von einer Zahl und zwei von einer anderen: 25", small: "Vier in Folge: 30", large: "Fünf in Folge: 40", yatzy: "Fünf gleiche: 50", chance: "Alles: alle fünf Würfel zusammen" },
      nordic: { pair: "Zwei gleiche: diese zwei", twoPairs: "Zwei verschiedene Paare: diese vier", three: "Drei gleiche: diese drei", four: "Vier gleiche: diese vier", small: "1-2-3-4-5: 15", large: "2-3-4-5-6: 20", full: "Drei von einer und zwei von einer anderen: alle fünf", chance: "Alles: alle fünf Würfel zusammen", yatzy: "Fünf gleiche: 50" },
    },
    sheetNote: {
      classic: "Jedes weitere Yatzy nach einer 50 zählt +100 und ist ein Joker: Es kommt in sein eigenes oberes Feld, wenn das frei ist, sonst in ein beliebiges unteres Feld zum vollen Wert.",
      nordic: "Skandinavisches Yatzy: Bei Paar, Dreier- und Viererpasch zählen nur die gleichen Würfel, und die Straßen sind genau festgelegt.",
    },
    onlineHopTakes: (n) => `${n} ist weg, ich würfle jetzt für sie weiter!`,
    teach: {
      start: "Würfle mit allen fünf Würfeln, um deinen Zug zu beginnen.",
      rerollAll: "Würfle alle fünf neu: hier lohnt sich nichts zum Behalten.",
      keepSame: (d, r) => `Behalte ${d} und würfle ${r} neu: mehr gleiche bringen am meisten.`,
      keepRun: (d, r) => `Behalte ${d} und würfle ${r} neu: du baust eine Straße.`,
      keepPairs: (d) => `Behalte ${d} und würfle 1 neu: noch einer zu einem der Paare ergibt ein Full House.`,
      keepAim: (d, r, b) => `Behalte ${d} und würfle ${r} neu: Ziel ist ${b}.`,
      scoreFull: (p, b) => `Trag ${p} bei ${b} ein: mehr gibt dieses Feld nie.`,
      scoreBonus: (p, b) => `Trag ${p} bei ${b} ein: so bleibst du auf Kurs für den Bonus.`,
      scoreZero: (b) => `Nichts Gutes passt: streich ${b}, das Feld, das dir jetzt am wenigsten wert ist.`,
      scoreBest: (p, b) => `Trag ${p} bei ${b} ein: das ist der beste Platz für diesen Wurf.`,
    },
    daily: {
      intro: (p) => `Die Würfel von heute sind für alle gleich. Hops hat damit ${p} geschafft: schaffst du mehr?`,
      turnOf: (k, of) => `Zug ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} Punkte: du schlägst Hops' ${par}!`,
      lose: (p, par) => `${p} Punkte. Hops hat mit denselben Würfeln ${par} geschafft.`,
      again: "Gegen Hops",
      done: "Du hast die Würfel von heute gespielt. Morgen gibt es neue!",
    },
  },
};
