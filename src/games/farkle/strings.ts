import type { Locale } from "@/lib/i18n";
import type { Part } from "./engine";

export type FarkleStrings = {
  help: string;
  friends: string;
  setupTitle: string;
  setupBots: string;
  setupFriends: string;
  players: (n: number) => string;
  start: string;
  /** The "get on the board" rule switch. */
  entryRule: string;
  entryHint: string;
  /** You, then Hops' pond friends: Hops, Pip the duck, Shelly the turtle. */
  names: [string, string, string, string];
  player: (n: number) => string;
  turnOf: (name: string) => string;
  tapRoll: string;
  passTo: (name: string) => string;
  rolling: (name: string) => string;
  pick: string;
  picking: (name: string) => string;
  notScoring: string;
  deadDie: string;
  roll: string;
  rollN: (n: number) => string;
  bank: string;
  turn: string;
  hotDice: string;
  hotLabel: string;
  farkle: string;
  youFarkled: (pts: string) => string;
  farkled: (name: string, pts: string) => string;
  youBanked: (pts: string) => string;
  banked: (name: string, pts: string) => string;
  finalRound: (name: string) => string;
  youFinal: string;
  beat: (pts: string) => string;
  entryNeed: (pts: string) => string;
  wins: (name: string) => string;
  tie: string;
  resume: string;
  changePlayers: string;
  fast: string;
  score: string;
  bestTurn: string;
  farkles: string;
  hots: string;
  rules: string;
  close: string;
  sheetTitle: string;
  sheet: { one: string; five: string; three1: string; three: string; four: string; five5: string; six: string; straight: string; pairs: string; fourPair: string; triplets: string };
  sheetNote: string;
  /** "face × 100" in the scoring sheet. */
  faceTimes: string;
  /** Short names for the combinations in a selection ("Three 4s", "Straight"). */
  part: (p: Part) => string;
  /** Online. */
  onlineHopTakes: (name: string) => string;
  teach: {
    start: string;
    bank: (keep: string, n: number, pct: number) => string;
    roll: (keep: string, n: number, pct: number) => string;
    hot: (keep: string) => string;
    win: (keep: string, total: string) => string;
    chase: (keep: string, need: string) => string;
    entry: (keep: string, need: string) => string;
    fewer: string;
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

const NUM_EN = ["", "One", "Two", "Three", "Four", "Five", "Six"];

export const farkleStrings: Record<Locale, FarkleStrings> = {
  en: {
    help: "Roll six dice, set aside scoring dice (1 = 100, 5 = 50, three of a kind = face × 100), then roll the rest or bank. No scoring dice is a Farkle: the turn's points are lost. All six scored? Hot dice: roll all six again. First to 10,000 wins after one last round.",
    friends: "Friends",
    setupTitle: "Who's playing?",
    setupBots: "You against Hops and his pond friends.",
    setupFriends: "Pass the phone: everyone plays on this screen.",
    players: (n) => `${n} players`,
    start: "Start",
    entryRule: "500 to get on the board",
    entryHint: "Your first bank must be at least 500 points.",
    names: ["You", "Hops", "Pip", "Shelly"],
    player: (n) => `Player ${n}`,
    turnOf: (n) => `${n}'s turn`,
    tapRoll: "Your turn: roll the dice!",
    passTo: (n) => `${n}: roll the dice!`,
    rolling: (n) => `${n} is rolling…`,
    pick: "Tap scoring dice to set them aside, then roll or bank.",
    picking: (n) => `${n} is choosing dice…`,
    notScoring: "Not a scoring set",
    deadDie: "That die doesn't score on its own.",
    roll: "Roll",
    rollN: (n) => `Roll ${n}`,
    bank: "Bank",
    turn: "Turn",
    hotDice: "Hot dice! All six scored: roll all six again!",
    hotLabel: "Hot dice!",
    farkle: "Farkle!",
    youFarkled: (p) => `Farkle! Nothing scores. You lose ${p} points.`,
    farkled: (n, p) => `${n} Farkled and lost ${p} points!`,
    youBanked: (p) => `Banked ${p} points. Nice!`,
    banked: (n, p) => `${n} banked ${p} points.`,
    finalRound: (n) => `${n} reached 10,000! Everyone else gets one last turn.`,
    youFinal: "You reached 10,000! Everyone else gets one last turn to beat you.",
    beat: (p) => `Last turn: you need more than ${p} to win!`,
    entryNeed: (p) => `You need ${p} more this turn to get on the board.`,
    wins: (n) => `${n} wins!`,
    tie: "It's a tie!",
    resume: "Welcome back! Your game is right where you left it.",
    changePlayers: "Players",
    fast: "Fast",
    score: "Score",
    bestTurn: "Best turn",
    farkles: "Farkles",
    hots: "Hot dice",
    rules: "Scoring",
    close: "Close",
    sheetTitle: "What scores",
    sheet: { one: "Each 1", five: "Each 5", three1: "Three 1s", three: "Three of a kind", four: "Four of a kind", five5: "Five of a kind", six: "Six of a kind", straight: "Straight 1–6", pairs: "Three pairs", fourPair: "Four of a kind + a pair", triplets: "Two triplets" },
    sheetNote: "Scoring dice must come from the same roll. No scoring dice: Farkle, the turn's points are lost. All six scored: hot dice, roll all six again. First to 10,000 wins, after everyone else has one last turn.",
    faceTimes: "face × 100",
    part: (p) =>
      p.kind === "one" ? "1" : p.kind === "five" ? "5" : p.kind === "kind" ? `${NUM_EN[p.n]} ${p.face}s` : p.kind === "straight" ? "Straight" : p.kind === "pairs" ? "Three pairs" : p.kind === "fourPair" ? "Four + pair" : "Two triplets",
    onlineHopTakes: (n) => `${n} left, so I'll roll for them!`,
    teach: {
      start: "Roll all six dice to start your turn.",
      bank: (k, n, p) => `Keep ${k} and bank: with ${n} ${n === 1 ? "die" : "dice"} left, rolling Farkles about ${p}% of the time.`,
      roll: (k, n, p) => `Keep ${k} and roll ${n} ${n === 1 ? "die" : "dice"}: only about ${p}% of rolls Farkle, so the points are worth the risk.`,
      hot: (k) => `Keep ${k}: every die scores, so you get hot dice and roll all six again!`,
      win: (k, t) => `Keep ${k} and bank: ${t} points takes you to the top!`,
      chase: (k, n) => `Keep ${k} and keep rolling: you still need ${n} more to win, so banking can't help.`,
      entry: (k, n) => `Keep ${k} and keep rolling: you need ${n} more this turn to get on the board.`,
      fewer: "Leave the other scoring dice: more dice to roll means fewer Farkles.",
    },
    daily: {
      intro: (p) => `Today's dice are the same for everyone. Hops banked ${p} in 5 turns: can you beat him?`,
      turnOf: (k, of) => `Turn ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} points: you beat Hops' ${par}!`,
      lose: (p, par) => `${p} points. Hops banked ${par} on the same dice.`,
      again: "Play Hops",
      done: "You played today's dice. New ones tomorrow!",
    },
  },
  es: {
    help: "Tira seis dados, aparta los que puntúan (1 = 100, 5 = 50, trío = cara × 100) y vuelve a tirar el resto o guarda los puntos. Sin dados que puntúen es Farkle: pierdes los puntos del turno. ¿Puntúan los seis? Dados calientes: tira los seis otra vez. Gana el primero en llegar a 10.000, tras una última ronda.",
    friends: "Amigos",
    setupTitle: "¿Quién juega?",
    setupBots: "Tú contra Hops y sus amigos de la charca.",
    setupFriends: "Pasad el móvil: todos juegan en esta pantalla.",
    players: (n) => `${n} jugadores`,
    start: "Empezar",
    entryRule: "500 para entrar en el marcador",
    entryHint: "Lo primero que guardes debe ser al menos 500 puntos.",
    names: ["Tú", "Hops", "Pip", "Shelly"],
    player: (n) => `Jugador ${n}`,
    turnOf: (n) => `Turno de ${n}`,
    tapRoll: "Te toca: ¡tira los dados!",
    passTo: (n) => `${n}: ¡tira los dados!`,
    rolling: (n) => `${n} tira los dados…`,
    pick: "Toca los dados que puntúan para apartarlos y luego tira o guarda.",
    picking: (n) => `${n} elige dados…`,
    notScoring: "Esa combinación no puntúa",
    deadDie: "Ese dado no puntúa por sí solo.",
    roll: "Tirar",
    rollN: (n) => `Tirar ${n}`,
    bank: "Guardar",
    turn: "Turno",
    hotDice: "¡Dados calientes! Puntúan los seis: ¡tira los seis otra vez!",
    hotLabel: "¡Dados calientes!",
    farkle: "¡Farkle!",
    youFarkled: (p) => `¡Farkle! No puntúa nada. Pierdes ${p} puntos.`,
    farkled: (n, p) => `¡${n} hizo Farkle y perdió ${p} puntos!`,
    youBanked: (p) => `Guardaste ${p} puntos. ¡Bien!`,
    banked: (n, p) => `${n} guardó ${p} puntos.`,
    finalRound: (n) => `¡${n} llegó a 10.000! Los demás tienen un último turno.`,
    youFinal: "¡Llegaste a 10.000! Los demás tienen un último turno para superarte.",
    beat: (p) => `Último turno: ¡necesitas más de ${p} para ganar!`,
    entryNeed: (p) => `Te faltan ${p} en este turno para entrar en el marcador.`,
    wins: (n) => (n === "Tú" ? "¡Ganaste!" : `¡Gana ${n}!`),
    tie: "¡Empate!",
    resume: "¡Hola de nuevo! Tu partida sigue donde la dejaste.",
    changePlayers: "Jugadores",
    fast: "Rápido",
    score: "Puntos",
    bestTurn: "Mejor turno",
    farkles: "Farkles",
    hots: "Calientes",
    rules: "Puntos",
    close: "Cerrar",
    sheetTitle: "Qué puntúa",
    sheet: { one: "Cada 1", five: "Cada 5", three1: "Tres 1", three: "Trío", four: "Cuatro iguales", five5: "Cinco iguales", six: "Seis iguales", straight: "Escalera 1–6", pairs: "Tres parejas", fourPair: "Cuatro iguales + pareja", triplets: "Dos tríos" },
    sheetNote: "Los dados que puntúan deben salir en la misma tirada. Sin dados que puntúen: Farkle, pierdes los puntos del turno. Si puntúan los seis: dados calientes, tira los seis otra vez. Gana el primero en llegar a 10.000, después de un último turno para los demás.",
    faceTimes: "cara × 100",
    part: (p) =>
      p.kind === "one" ? "1" : p.kind === "five" ? "5" : p.kind === "kind" ? `${["", "", "", "Tres", "Cuatro", "Cinco", "Seis"][p.n]} ${p.face}` : p.kind === "straight" ? "Escalera" : p.kind === "pairs" ? "Tres parejas" : p.kind === "fourPair" ? "Cuatro + pareja" : "Dos tríos",
    onlineHopTakes: (n) => `${n} se fue, ¡así que tiro yo por él!`,
    teach: {
      start: "Tira los seis dados para empezar tu turno.",
      bank: (k, n, p) => `Aparta ${k} y guarda: con ${n} ${n === 1 ? "dado" : "dados"}, la tirada hace Farkle un ${p}% de las veces.`,
      roll: (k, n, p) => `Aparta ${k} y tira ${n} ${n === 1 ? "dado" : "dados"}: solo un ${p}% de las tiradas hace Farkle, así que vale la pena.`,
      hot: (k) => `Aparta ${k}: puntúan todos, así que tienes dados calientes y tiras los seis otra vez.`,
      win: (k, t) => `Aparta ${k} y guarda: ¡con ${t} puntos te pones primero!`,
      chase: (k, n) => `Aparta ${k} y sigue tirando: aún te faltan ${n} para ganar, guardar no te sirve.`,
      entry: (k, n) => `Aparta ${k} y sigue tirando: te faltan ${n} en este turno para entrar en el marcador.`,
      fewer: "Deja los otros dados que puntúan: con más dados hay menos Farkles.",
    },
    daily: {
      intro: (p) => `Los dados de hoy son iguales para todos. Hops guardó ${p} en 5 turnos: ¿le ganas?`,
      turnOf: (k, of) => `Turno ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} puntos: ¡superaste los ${par} de Hops!`,
      lose: (p, par) => `${p} puntos. Hops guardó ${par} con los mismos dados.`,
      again: "Jugar con Hops",
      done: "Ya jugaste los dados de hoy. ¡Mañana hay nuevos!",
    },
  },
  pt: {
    help: "Jogue seis dados, separe os que pontuam (1 = 100, 5 = 50, trinca = face × 100) e jogue o resto ou guarde os pontos. Sem dados que pontuam é Farkle: você perde os pontos da vez. Os seis pontuaram? Dados quentes: jogue os seis de novo. Vence quem chegar primeiro a 10.000, depois de uma última rodada.",
    friends: "Amigos",
    setupTitle: "Quem vai jogar?",
    setupBots: "Você contra o Hops e os amigos da lagoa.",
    setupFriends: "Passe o celular: todos jogam nesta tela.",
    players: (n) => `${n} jogadores`,
    start: "Começar",
    entryRule: "500 para entrar no placar",
    entryHint: "Os primeiros pontos que você guardar precisam ser pelo menos 500.",
    names: ["Você", "Hops", "Pip", "Shelly"],
    player: (n) => `Jogador ${n}`,
    turnOf: (n) => `Vez de ${n}`,
    tapRoll: "Sua vez: jogue os dados!",
    passTo: (n) => `${n}: jogue os dados!`,
    rolling: (n) => `${n} está jogando os dados…`,
    pick: "Toque nos dados que pontuam para separá-los e depois jogue ou guarde.",
    picking: (n) => `${n} está escolhendo dados…`,
    notScoring: "Essa combinação não pontua",
    deadDie: "Esse dado não pontua sozinho.",
    roll: "Jogar",
    rollN: (n) => `Jogar ${n}`,
    bank: "Guardar",
    turn: "Vez",
    hotDice: "Dados quentes! Os seis pontuaram: jogue os seis de novo!",
    hotLabel: "Dados quentes!",
    farkle: "Farkle!",
    youFarkled: (p) => `Farkle! Nada pontua. Você perde ${p} pontos.`,
    farkled: (n, p) => `${n} fez Farkle e perdeu ${p} pontos!`,
    youBanked: (p) => `Você guardou ${p} pontos. Boa!`,
    banked: (n, p) => `${n} guardou ${p} pontos.`,
    finalRound: (n) => `${n} chegou a 10.000! Os outros têm uma última vez.`,
    youFinal: "Você chegou a 10.000! Os outros têm uma última vez para te passar.",
    beat: (p) => `Última vez: você precisa de mais de ${p} para vencer!`,
    entryNeed: (p) => `Faltam ${p} nesta vez para você entrar no placar.`,
    wins: (n) => (n === "Você" ? "Você venceu!" : `${n} venceu!`),
    tie: "Empate!",
    resume: "Que bom te ver! Sua partida está onde você parou.",
    changePlayers: "Jogadores",
    fast: "Rápido",
    score: "Pontos",
    bestTurn: "Melhor vez",
    farkles: "Farkles",
    hots: "Quentes",
    rules: "Pontos",
    close: "Fechar",
    sheetTitle: "O que pontua",
    sheet: { one: "Cada 1", five: "Cada 5", three1: "Três 1", three: "Trinca", four: "Quatro iguais", five5: "Cinco iguais", six: "Seis iguais", straight: "Sequência 1–6", pairs: "Três pares", fourPair: "Quatro iguais + par", triplets: "Duas trincas" },
    sheetNote: "Os dados que pontuam precisam sair na mesma jogada. Sem dados que pontuam: Farkle, você perde os pontos da vez. Os seis pontuaram: dados quentes, jogue os seis de novo. Vence quem chegar primeiro a 10.000, depois de uma última vez para os outros.",
    faceTimes: "face × 100",
    part: (p) =>
      p.kind === "one" ? "1" : p.kind === "five" ? "5" : p.kind === "kind" ? `${["", "", "", "Três", "Quatro", "Cinco", "Seis"][p.n]} ${p.face}` : p.kind === "straight" ? "Sequência" : p.kind === "pairs" ? "Três pares" : p.kind === "fourPair" ? "Quatro + par" : "Duas trincas",
    onlineHopTakes: (n) => `${n} saiu, então eu jogo os dados por ele!`,
    teach: {
      start: "Jogue os seis dados para começar sua vez.",
      bank: (k, n, p) => `Separe ${k} e guarde: com ${n} ${n === 1 ? "dado" : "dados"}, a jogada dá Farkle cerca de ${p}% das vezes.`,
      roll: (k, n, p) => `Separe ${k} e jogue ${n} ${n === 1 ? "dado" : "dados"}: só cerca de ${p}% das jogadas dão Farkle, vale o risco.`,
      hot: (k) => `Separe ${k}: todos pontuam, então você tem dados quentes e joga os seis de novo!`,
      win: (k, t) => `Separe ${k} e guarde: com ${t} pontos você fica na frente!`,
      chase: (k, n) => `Separe ${k} e continue jogando: ainda faltam ${n} para vencer, guardar não adianta.`,
      entry: (k, n) => `Separe ${k} e continue jogando: faltam ${n} nesta vez para entrar no placar.`,
      fewer: "Deixe os outros dados que pontuam: mais dados para jogar, menos Farkles.",
    },
    daily: {
      intro: (p) => `Os dados de hoje são iguais para todos. O Hops guardou ${p} em 5 vezes: consegue vencer?`,
      turnOf: (k, of) => `Vez ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} pontos: você passou os ${par} do Hops!`,
      lose: (p, par) => `${p} pontos. O Hops guardou ${par} com os mesmos dados.`,
      again: "Jogar com o Hops",
      done: "Você já jogou os dados de hoje. Amanhã tem novos!",
    },
  },
  tr: {
    help: "Altı zar at, puan getiren zarları ayır (1 = 100, 5 = 50, üçlü = yüz × 100), sonra kalanları at ya da puanı kasaya koy. Puan getiren zar yoksa Farkle: o turun puanları gider. Altısı da puan mı getirdi? Sıcak zarlar: altısını yeniden at. Son bir turdan sonra 10.000'e ilk ulaşan kazanır.",
    friends: "Arkadaşlar",
    setupTitle: "Kimler oynuyor?",
    setupBots: "Sen, Hops ve göldeki arkadaşlarına karşı.",
    setupFriends: "Telefonu sırayla verin: herkes bu ekranda oynar.",
    players: (n) => `${n} oyuncu`,
    start: "Başla",
    entryRule: "Tabloya girmek için 500",
    entryHint: "Kasaya koyduğun ilk puan en az 500 olmalı.",
    names: ["Sen", "Hops", "Pip", "Shelly"],
    player: (n) => `${n}. oyuncu`,
    turnOf: (n) => `Sıra: ${n}`,
    tapRoll: "Sıra sende: zarları at!",
    passTo: (n) => `${n}: zarları at!`,
    rolling: (n) => `${n} zar atıyor…`,
    pick: "Puan getiren zarlara dokunup ayır, sonra at ya da kasaya koy.",
    picking: (n) => `${n} zar seçiyor…`,
    notScoring: "Bu seçim puan getirmiyor",
    deadDie: "Bu zar tek başına puan getirmiyor.",
    roll: "At",
    rollN: (n) => `${n} zar at`,
    bank: "Kasaya koy",
    turn: "Tur",
    hotDice: "Sıcak zarlar! Altısı da puan getirdi: altısını yeniden at!",
    hotLabel: "Sıcak zarlar!",
    farkle: "Farkle!",
    youFarkled: (p) => `Farkle! Hiçbiri puan getirmedi. ${p} puan gitti.`,
    farkled: (n, p) => `${n} Farkle yaptı, ${p} puanı gitti!`,
    youBanked: (p) => `${p} puan kasada. Güzel!`,
    banked: (n, p) => `${n} ${p} puanı kasaya koydu.`,
    finalRound: (n) => `${n} 10.000'e ulaştı! Diğerlerinin son bir turu var.`,
    youFinal: "10.000'e ulaştın! Diğerlerinin seni geçmek için son bir turu var.",
    beat: (p) => `Son tur: kazanmak için ${p} puandan fazlası lazım!`,
    entryNeed: (p) => `Tabloya girmek için bu turda ${p} puan daha lazım.`,
    wins: (n) => (n === "Sen" ? "Kazandın!" : `${n} kazandı!`),
    tie: "Berabere!",
    resume: "Tekrar hoş geldin! Oyunun kaldığın yerde.",
    changePlayers: "Oyuncular",
    fast: "Hızlı",
    score: "Puan",
    bestTurn: "En iyi tur",
    farkles: "Farkle",
    hots: "Sıcak zar",
    rules: "Puanlar",
    close: "Kapat",
    sheetTitle: "Neler puan getirir",
    sheet: { one: "Her 1", five: "Her 5", three1: "Üç tane 1", three: "Üçlü", four: "Dörtlü", five5: "Beşli", six: "Altılı", straight: "Kent 1–6", pairs: "Üç çift", fourPair: "Dörtlü + çift", triplets: "İki üçlü" },
    sheetNote: "Puan getiren zarlar aynı atıştan gelmeli. Puan getiren zar yoksa Farkle: turun puanları gider. Altısı da puan getirirse sıcak zarlar: altısını yeniden at. Diğerlerinin son turundan sonra 10.000'e ilk ulaşan kazanır.",
    faceTimes: "yüz × 100",
    part: (p) =>
      p.kind === "one" ? "1" : p.kind === "five" ? "5" : p.kind === "kind" ? `${["", "", "", "Üç", "Dört", "Beş", "Altı"][p.n]} tane ${p.face}` : p.kind === "straight" ? "Kent" : p.kind === "pairs" ? "Üç çift" : p.kind === "fourPair" ? "Dörtlü + çift" : "İki üçlü",
    onlineHopTakes: (n) => `${n} ayrıldı, zarları artık ben atıyorum!`,
    teach: {
      start: "Turuna başlamak için altı zarı da at.",
      bank: (k, n, p) => `Ayır: ${k}, sonra kasaya koy. ${n} zarla her 100 atıştan yaklaşık ${p} tanesi Farkle olur.`,
      roll: (k, n, p) => `Ayır: ${k}, sonra ${n} zar at. Her 100 atıştan yalnızca yaklaşık ${p} tanesi Farkle olur, riske değer.`,
      hot: (k) => `Ayır: ${k}. Hepsi puan getiriyor, yani sıcak zarlar: altısını yeniden atarsın!`,
      win: (k, t) => `Ayır: ${k}, sonra kasaya koy. ${t} puanla öne geçiyorsun!`,
      chase: (k, n) => `Ayır: ${k}, sonra atmaya devam et. Kazanmak için hâlâ ${n} puan lazım, kasaya koymak işe yaramaz.`,
      entry: (k, n) => `Ayır: ${k}, sonra atmaya devam et. Tabloya girmek için bu turda ${n} puan daha lazım.`,
      fewer: "Diğer puanlı zarları bırak: daha çok zar atmak daha az Farkle demek.",
    },
    daily: {
      intro: (p) => `Bugünün zarları herkes için aynı. Hops 5 turda ${p} puan topladı: onu geçebilir misin?`,
      turnOf: (k, of) => `Tur ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} puan: Hops'un ${par} puanını geçtin!`,
      lose: (p, par) => `${p} puan. Hops aynı zarlarla ${par} topladı.`,
      again: "Hops'la oyna",
      done: "Bugünün zarlarını oynadın. Yarın yenileri var!",
    },
  },
  fr: {
    help: "Lancez six dés, mettez de côté ceux qui marquent (1 = 100, 5 = 50, brelan = valeur × 100), puis relancez le reste ou encaissez. Aucun dé qui marque : Farkle, les points du tour sont perdus. Les six marquent ? Dés chauds : relancez les six. Le premier à 10 000 gagne, après un dernier tour.",
    friends: "Entre amis",
    setupTitle: "Qui joue ?",
    setupBots: "Vous contre Hops et ses amis de la mare.",
    setupFriends: "Passez-vous le téléphone : tout le monde joue sur cet écran.",
    players: (n) => `${n} joueurs`,
    start: "Commencer",
    entryRule: "500 pour ouvrir le score",
    entryHint: "Votre premier encaissement doit faire au moins 500 points.",
    names: ["Vous", "Hops", "Pip", "Shelly"],
    player: (n) => `Joueur ${n}`,
    turnOf: (n) => `Au tour de ${n}`,
    tapRoll: "À vous : lancez les dés !",
    passTo: (n) => `${n} : lancez les dés !`,
    rolling: (n) => `${n} lance les dés…`,
    pick: "Touchez les dés qui marquent pour les mettre de côté, puis relancez ou encaissez.",
    picking: (n) => `${n} choisit ses dés…`,
    notScoring: "Cette sélection ne marque pas",
    deadDie: "Ce dé ne marque pas tout seul.",
    roll: "Lancer",
    rollN: (n) => `Lancer ${n}`,
    bank: "Encaisser",
    turn: "Tour",
    hotDice: "Dés chauds ! Les six marquent : relancez les six !",
    hotLabel: "Dés chauds !",
    farkle: "Farkle !",
    youFarkled: (p) => `Farkle ! Rien ne marque. Vous perdez ${p} points.`,
    farkled: (n, p) => `${n} a fait Farkle et perd ${p} points !`,
    youBanked: (p) => `${p} points encaissés. Bien joué !`,
    banked: (n, p) => `${n} encaisse ${p} points.`,
    finalRound: (n) => `${n} atteint 10 000 ! Les autres ont un dernier tour.`,
    youFinal: "Vous atteignez 10 000 ! Les autres ont un dernier tour pour vous battre.",
    beat: (p) => `Dernier tour : il vous faut plus de ${p} pour gagner !`,
    entryNeed: (p) => `Il vous faut encore ${p} ce tour-ci pour ouvrir le score.`,
    wins: (n) => (n === "Vous" ? "Gagné !" : `${n} gagne !`),
    tie: "Égalité !",
    resume: "Re-bonjour ! Votre partie vous attend là où vous l'avez laissée.",
    changePlayers: "Joueurs",
    fast: "Rapide",
    score: "Score",
    bestTurn: "Meilleur tour",
    farkles: "Farkles",
    hots: "Dés chauds",
    rules: "Points",
    close: "Fermer",
    sheetTitle: "Ce qui marque",
    sheet: { one: "Chaque 1", five: "Chaque 5", three1: "Trois 1", three: "Brelan", four: "Carré", five5: "Cinq identiques", six: "Six identiques", straight: "Suite 1–6", pairs: "Trois paires", fourPair: "Carré + paire", triplets: "Deux brelans" },
    sheetNote: "Les dés qui marquent doivent venir du même lancer. Aucun dé qui marque : Farkle, les points du tour sont perdus. Les six marquent : dés chauds, relancez les six. Le premier à 10 000 gagne, après un dernier tour pour les autres.",
    faceTimes: "valeur × 100",
    part: (p) =>
      p.kind === "one" ? "1" : p.kind === "five" ? "5" : p.kind === "kind" ? (p.n === 3 ? `Brelan de ${p.face}` : p.n === 4 ? `Carré de ${p.face}` : `${p.n === 5 ? "Cinq" : "Six"} ${p.face}`) : p.kind === "straight" ? "Suite" : p.kind === "pairs" ? "Trois paires" : p.kind === "fourPair" ? "Carré + paire" : "Deux brelans",
    onlineHopTakes: (n) => `${n} est parti, je lance les dés à sa place !`,
    teach: {
      start: "Lancez les six dés pour commencer votre tour.",
      bank: (k, n, p) => `Gardez ${k} et encaissez : avec ${n} ${n === 1 ? "dé" : "dés"}, un lancer fait Farkle environ ${p} % du temps.`,
      roll: (k, n, p) => `Gardez ${k} et lancez ${n} ${n === 1 ? "dé" : "dés"} : seulement ${p} % des lancers font Farkle, le risque vaut le coup.`,
      hot: (k) => `Gardez ${k} : tous les dés marquent, donc dés chauds, vous relancez les six !`,
      win: (k, t) => `Gardez ${k} et encaissez : avec ${t} points, vous passez en tête !`,
      chase: (k, n) => `Gardez ${k} et continuez : il vous manque ${n} pour gagner, encaisser ne sert à rien.`,
      entry: (k, n) => `Gardez ${k} et continuez : il vous faut encore ${n} ce tour-ci pour ouvrir le score.`,
      fewer: "Laissez les autres dés qui marquent : plus de dés à lancer, moins de Farkles.",
    },
    daily: {
      intro: (p) => `Les dés du jour sont les mêmes pour tous. Hops a encaissé ${p} en 5 tours : ferez-vous mieux ?`,
      turnOf: (k, of) => `Tour ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} points : vous battez les ${par} de Hops !`,
      lose: (p, par) => `${p} points. Hops a encaissé ${par} avec les mêmes dés.`,
      again: "Jouer contre Hops",
      done: "Vous avez joué les dés du jour. De nouveaux demain !",
    },
  },
  de: {
    help: "Wirf sechs Würfel, leg punktende Würfel beiseite (1 = 100, 5 = 50, Drilling = Augenzahl × 100) und wirf den Rest oder sichere die Punkte. Kein punktender Würfel heißt Farkle: die Punkte des Zugs sind weg. Alle sechs gepunktet? Heiße Würfel: wirf alle sechs nochmal. Wer zuerst 10.000 hat, gewinnt nach einer letzten Runde.",
    friends: "Freunde",
    setupTitle: "Wer spielt mit?",
    setupBots: "Du gegen Hops und seine Teichfreunde.",
    setupFriends: "Reicht das Handy weiter: alle spielen auf diesem Bildschirm.",
    players: (n) => `${n} Spieler`,
    start: "Los",
    entryRule: "500 zum Einstieg",
    entryHint: "Deine ersten gesicherten Punkte müssen mindestens 500 sein.",
    names: ["Du", "Hops", "Pip", "Shelly"],
    player: (n) => `Spieler ${n}`,
    turnOf: (n) => `${n} ist dran`,
    tapRoll: "Du bist dran: würfle!",
    passTo: (n) => `${n}: würfle!`,
    rolling: (n) => `${n} würfelt…`,
    pick: "Tippe punktende Würfel an, um sie beiseitezulegen, dann würfle oder sichere.",
    picking: (n) => `${n} wählt Würfel…`,
    notScoring: "Diese Auswahl punktet nicht",
    deadDie: "Dieser Würfel punktet allein nicht.",
    roll: "Würfeln",
    rollN: (n) => `${n} würfeln`,
    bank: "Sichern",
    turn: "Zug",
    hotDice: "Heiße Würfel! Alle sechs punkten: wirf alle sechs nochmal!",
    hotLabel: "Heiße Würfel!",
    farkle: "Farkle!",
    youFarkled: (p) => `Farkle! Nichts punktet. ${p} Punkte sind weg.`,
    farkled: (n, p) => `${n} hat Farkle und verliert ${p} Punkte!`,
    youBanked: (p) => `${p} Punkte gesichert. Stark!`,
    banked: (n, p) => `${n} sichert ${p} Punkte.`,
    finalRound: (n) => `${n} hat 10.000! Alle anderen haben noch einen letzten Zug.`,
    youFinal: "Du hast 10.000! Die anderen haben einen letzten Zug, um dich zu überholen.",
    beat: (p) => `Letzter Zug: du brauchst mehr als ${p}, um zu gewinnen!`,
    entryNeed: (p) => `Dir fehlen in diesem Zug noch ${p} zum Einstieg.`,
    wins: (n) => (n === "Du" ? "Gewonnen!" : `${n} gewinnt!`),
    tie: "Unentschieden!",
    resume: "Willkommen zurück! Dein Spiel wartet, wo du aufgehört hast.",
    changePlayers: "Spieler",
    fast: "Schnell",
    score: "Punkte",
    bestTurn: "Bester Zug",
    farkles: "Farkles",
    hots: "Heiße Würfel",
    rules: "Punkte",
    close: "Schließen",
    sheetTitle: "Was punktet",
    sheet: { one: "Jede 1", five: "Jede 5", three1: "Drei 1er", three: "Drilling", four: "Vierling", five5: "Fünf gleiche", six: "Sechs gleiche", straight: "Straße 1–6", pairs: "Drei Paare", fourPair: "Vierling + Paar", triplets: "Zwei Drillinge" },
    sheetNote: "Punktende Würfel müssen aus demselben Wurf kommen. Kein punktender Würfel: Farkle, die Punkte des Zugs sind weg. Alle sechs punkten: heiße Würfel, wirf alle sechs nochmal. Wer zuerst 10.000 hat, gewinnt, nachdem alle anderen einen letzten Zug hatten.",
    faceTimes: "Augen × 100",
    part: (p) =>
      p.kind === "one" ? "1" : p.kind === "five" ? "5" : p.kind === "kind" ? `${["", "", "", "Drei", "Vier", "Fünf", "Sechs"][p.n]} ${p.face}er` : p.kind === "straight" ? "Straße" : p.kind === "pairs" ? "Drei Paare" : p.kind === "fourPair" ? "Vierling + Paar" : "Zwei Drillinge",
    onlineHopTakes: (n) => `${n} ist weg, ich würfle jetzt für sie weiter!`,
    teach: {
      start: "Wirf alle sechs Würfel, um deinen Zug zu beginnen.",
      bank: (k, n, p) => `Leg ${k} beiseite und sichere: mit ${n} ${n === 1 ? "Würfel" : "Würfeln"} gibt es in etwa ${p} % der Würfe Farkle.`,
      roll: (k, n, p) => `Leg ${k} beiseite und wirf ${n} ${n === 1 ? "Würfel" : "Würfel"}: nur etwa ${p} % der Würfe sind Farkle, das Risiko lohnt sich.`,
      hot: (k) => `Leg ${k} beiseite: alle punkten, also heiße Würfel, du wirfst alle sechs nochmal!`,
      win: (k, t) => `Leg ${k} beiseite und sichere: mit ${t} Punkten liegst du vorn!`,
      chase: (k, n) => `Leg ${k} beiseite und würfle weiter: dir fehlen noch ${n} zum Sieg, Sichern hilft nicht.`,
      entry: (k, n) => `Leg ${k} beiseite und würfle weiter: dir fehlen in diesem Zug noch ${n} zum Einstieg.`,
      fewer: "Lass die anderen punktenden Würfel liegen: mehr Würfel heißt weniger Farkles.",
    },
    daily: {
      intro: (p) => `Die Würfel von heute sind für alle gleich. Hops hat in 5 Zügen ${p} gesichert: schaffst du mehr?`,
      turnOf: (k, of) => `Zug ${k}/${of}`,
      par: "Hops",
      win: (p, par) => `${p} Punkte: du schlägst Hops' ${par}!`,
      lose: (p, par) => `${p} Punkte. Hops hat mit denselben Würfeln ${par} gesichert.`,
      again: "Gegen Hops",
      done: "Du hast die Würfel von heute gespielt. Morgen gibt es neue!",
    },
  },
};
