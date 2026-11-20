import type { Locale } from "@/lib/i18n";
import type { PassDir, PassWhy, PlayWhy } from "./engine";

export type HeartsStrings = {
  help: string;
  /** By position: you (bottom), Hops (left), Pip the duck (top), Shelly the snail (right). */
  names: [string, string, string, string];
  passPick: (dir: PassDir) => string;
  passBtn: string;
  dir: Record<PassDir, string>;
  hold: string;
  got: (name: string) => string;
  waitPass: string;
  lead2c: string;
  yourTurn: string;
  thinking: (name: string) => string;
  follow: string;
  notBroken: string;
  firstClean: string;
  broken: string;
  tookQueen: (name: string) => string;
  youQueen: string;
  youTook: (pts: number) => string;
  moonYou: string;
  moonOther: (name: string) => string;
  handOver: (n: number) => string;
  thisHand: string;
  total: string;
  nextHand: string;
  results: string;
  points: string;
  par: string;
  dailyIntro: (par: number) => string;
  dailyWin: (pts: number, par: number) => string;
  dailyLose: (pts: number, par: number) => string;
  dailyAgain: string;
  wins: (name: string) => string;
  fast: string;
  moons: string;
  hands: string;
  score: string;
  resume: string;
  hopTakes: (name: string) => string;
  ready: string;
  newHand: (n: number, dir: PassDir) => string;
  teachPass: Record<PassWhy, string>;
  teachPlay: Record<PlayWhy, string>;
};

export const heartsStrings: Record<Locale, HeartsStrings> = {
  en: {
    help: "Pass 3 cards, then follow suit. Each heart is 1 point, the Queen of spades is 13. Take all 26 to shoot the moon. At 100 the lowest score wins.",
    names: ["You", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      d === "across"
        ? "Pick 3 cards to pass across."
        : `Pick 3 cards to pass ${d}.`,
    passBtn: "Pass",
    dir: { left: "Left", right: "Right", across: "Across", hold: "Keep" },
    hold: "No passing this hand. The 2♣ leads!",
    got: (n) => `${n} passed you these 3 cards.`,
    waitPass: "Waiting for the others to pass…",
    lead2c: "You have the 2♣: lead it to start!",
    yourTurn: "Your turn: tap a card to play it.",
    thinking: (n) => `${n} is thinking…`,
    follow: "Follow suit: play a card of the suit that was led.",
    notBroken: "Hearts aren't broken yet: lead another suit.",
    firstClean: "No points on the first trick: play something else.",
    broken: "Hearts are broken!",
    tookQueen: (n) => `${n} took the Queen of spades: 13 points!`,
    youQueen: "Ouch! You took the Queen of spades.",
    youTook: (p) => (p === 1 ? "You took 1 point." : `You took ${p} points.`),
    moonYou: "You shot the moon! Everyone else gets 26.",
    moonOther: (n) => `${n} shot the moon! Everyone else gets 26.`,
    handOver: (n) => `Hand ${n} over`,
    thisHand: "This hand",
    total: "Total",
    nextHand: "Next hand",
    results: "Final scores",
    points: "Points",
    par: "Par",
    dailyIntro: (p) => `Today's deal: take ${p} points or fewer to beat par.`,
    dailyWin: (pts, par) => `${pts} points, par ${par}: you beat it!`,
    dailyLose: (pts, par) => `${pts} points, par ${par}. So close!`,
    dailyAgain: "Play a full game",
    wins: (n) => `${n} wins!`,
    fast: "Fast",
    moons: "Moons",
    hands: "Hands",
    score: "Score",
    resume: "Welcome back! Your game is just as you left it.",
    hopTakes: (n) => `${n} left, so Hops plays their cards.`,
    ready: "Waiting for the others…",
    newHand: (n, d) =>
      d === "hold"
        ? `Hand ${n}: no passing!`
        : `Hand ${n}: pass ${d === "across" ? "across" : d}.`,
    teachPass: {
      queen:
        "Pass the Queen of spades: she's 13 points, and you don't have enough small spades to hide her.",
      bigSpade:
        "Pass your big spade: the Ace or King of spades can end up catching the Queen.",
      void: "Pass your short suit: with none of it left, you can throw away bad cards when it's led.",
      bigHeart:
        "Pass high hearts: they win tricks, and tricks with hearts cost points.",
      high: "Pass high cards: they win tricks, and tricks can carry points.",
      moon: "Wow, what a hand! Keep your hearts and pass your smallest cards: you could shoot the moon.",
    },
    teachPlay: {
      twoClubs: "Whoever has the 2 of clubs always starts the hand.",
      only: "This is the only card you're allowed to play.",
      duck: "Play your highest card that's still lower than the winning one: you lose the trick and lose a big card.",
      firstTrick:
        "Nobody may throw points on the first trick, so it's a safe time to dump a high card.",
      lastClean:
        "You're last and this trick has no points: win it with your highest card, for free.",
      mustWin:
        "All your cards are higher, so play the lowest: someone after you might still beat it.",
      dumpQueen:
        "You can't follow suit: throw away the Queen of spades and give her 13 points away!",
      dumpBigSpade:
        "You can't follow suit: drop your big spade so it can't catch the Queen later.",
      dumpHeart:
        "You can't follow suit: throw away a high heart while you can.",
      dumpHigh:
        "You can't follow suit: throw away your most dangerous high card.",
      leadLow:
        "Lead a low card: someone else will most likely have to win this trick.",
      leadSpades:
        "Lead a small spade: it helps force the Queen of spades out while you're safe.",
      leadVoid:
        "Lead your last card of this suit: next time it's led, you can throw away a bad card.",
      stopMoon:
        "Someone is taking every point! Take a point now to stop their moon shot.",
      moon: "You're going for the moon: win every trick with your strongest cards!",
    },
  },
  es: {
    help: "Pasa 3 cartas y luego sigue el palo. Cada corazón vale 1 punto y la reina de picas 13. Llévate los 26 para disparar a la luna. A los 100 gana quien tenga menos.",
    names: ["Tú", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      `Elige 3 cartas para pasar ${d === "left" ? "a la izquierda" : d === "right" ? "a la derecha" : "al frente"}.`,
    passBtn: "Pasar",
    dir: {
      left: "Izquierda",
      right: "Derecha",
      across: "Al frente",
      hold: "Sin pase",
    },
    hold: "En esta mano no se pasa. ¡Sale el 2♣!",
    got: (n) => `${n} te pasó estas 3 cartas.`,
    waitPass: "Esperando a que pasen los demás…",
    lead2c: "Tienes el 2♣: ¡sal con él!",
    yourTurn: "Tu turno: toca una carta para jugarla.",
    thinking: (n) => `${n} está pensando…`,
    follow: "Sigue el palo: juega una carta del palo que salió.",
    notBroken: "Los corazones aún no están rotos: sal con otro palo.",
    firstClean: "No se pueden dar puntos en la primera baza: juega otra carta.",
    broken: "¡Corazones rotos!",
    tookQueen: (n) => `${n} se llevó la reina de picas: ¡13 puntos!`,
    youQueen: "¡Ay! Te llevaste la reina de picas.",
    youTook: (p) =>
      p === 1 ? "Te llevaste 1 punto." : `Te llevaste ${p} puntos.`,
    moonYou: "¡Disparaste a la luna! Los demás suman 26.",
    moonOther: (n) => `¡${n} disparó a la luna! Los demás suman 26.`,
    handOver: (n) => `Fin de la mano ${n}`,
    thisHand: "Esta mano",
    total: "Total",
    nextHand: "Siguiente mano",
    results: "Resultado final",
    points: "Puntos",
    par: "Par",
    dailyIntro: (p) =>
      `Reparto del día: llévate ${p} puntos o menos para batir el par.`,
    dailyWin: (pts, par) => `${pts} puntos, par ${par}: ¡lo batiste!`,
    dailyLose: (pts, par) => `${pts} puntos, par ${par}. ¡Casi!`,
    dailyAgain: "Jugar una partida",
    wins: (n) => `¡Gana ${n}!`,
    fast: "Rápido",
    moons: "Lunas",
    hands: "Manos",
    score: "Puntos",
    resume: "¡Hola de nuevo! Tu partida sigue como la dejaste.",
    hopTakes: (n) => `${n} se fue: Hops juega sus cartas.`,
    ready: "Esperando a los demás…",
    newHand: (n, d) =>
      d === "hold"
        ? `Mano ${n}: ¡sin pase!`
        : `Mano ${n}: pasa ${d === "left" ? "a la izquierda" : d === "right" ? "a la derecha" : "al frente"}.`,
    teachPass: {
      queen:
        "Pasa la reina de picas: vale 13 puntos y no tienes suficientes picas bajas para esconderla.",
      bigSpade:
        "Pasa tu pica alta: el as o el rey de picas pueden acabar cazando a la reina.",
      void: "Pasa tu palo corto: sin cartas de ese palo, podrás tirar cartas malas cuando salga.",
      bigHeart:
        "Pasa corazones altos: ganan bazas, y las bazas con corazones dan puntos.",
      high: "Pasa cartas altas: ganan bazas, y las bazas pueden traer puntos.",
      moon: "¡Qué mano! Quédate los corazones y pasa tus cartas más bajas: podrías disparar a la luna.",
    },
    teachPlay: {
      twoClubs: "Quien tiene el 2 de tréboles siempre empieza la mano.",
      only: "Es la única carta que puedes jugar.",
      duck: "Juega tu carta más alta que siga por debajo de la ganadora: pierdes la baza y te quitas una carta alta.",
      firstTrick:
        "En la primera baza nadie puede dar puntos: buen momento para soltar una carta alta.",
      lastClean:
        "Juegas el último y la baza no tiene puntos: gánala con tu carta más alta, gratis.",
      mustWin:
        "Todas tus cartas son más altas: juega la más baja, alguien detrás aún puede superarla.",
      dumpQueen:
        "No puedes seguir el palo: ¡tira la reina de picas y regala sus 13 puntos!",
      dumpBigSpade:
        "No puedes seguir el palo: suelta tu pica alta para que no cace a la reina después.",
      dumpHeart:
        "No puedes seguir el palo: tira un corazón alto ahora que puedes.",
      dumpHigh: "No puedes seguir el palo: tira tu carta alta más peligrosa.",
      leadLow:
        "Sal con una carta baja: lo más probable es que otro tenga que ganar la baza.",
      leadSpades:
        "Sal con una pica baja: ayuda a sacar la reina de picas mientras tú estás a salvo.",
      leadVoid:
        "Sal con tu última carta de este palo: la próxima vez podrás tirar una carta mala.",
      stopMoon:
        "¡Alguien se está llevando todos los puntos! Llévate uno ahora para frenar su luna.",
      moon: "Vas a por la luna: ¡gana cada baza con tus cartas más fuertes!",
    },
  },
  pt: {
    help: "Passe 3 cartas e depois siga o naipe. Cada copas vale 1 ponto e a dama de espadas 13. Leve os 26 para atirar na lua. Aos 100, vence quem tiver menos.",
    names: ["Você", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      `Escolha 3 cartas para passar ${d === "left" ? "à esquerda" : d === "right" ? "à direita" : "para a frente"}.`,
    passBtn: "Passar",
    dir: {
      left: "Esquerda",
      right: "Direita",
      across: "Frente",
      hold: "Sem passe",
    },
    hold: "Nesta mão ninguém passa. O 2♣ começa!",
    got: (n) => `${n} passou estas 3 cartas para você.`,
    waitPass: "Esperando os outros passarem…",
    lead2c: "Você tem o 2♣: comece com ele!",
    yourTurn: "Sua vez: toque numa carta para jogar.",
    thinking: (n) => `${n} está pensando…`,
    follow: "Siga o naipe: jogue uma carta do naipe que saiu.",
    notBroken: "As copas ainda não foram quebradas: comece com outro naipe.",
    firstClean: "Na primeira vaza não vale dar pontos: jogue outra carta.",
    broken: "Copas quebradas!",
    tookQueen: (n) => `${n} levou a dama de espadas: 13 pontos!`,
    youQueen: "Ai! Você levou a dama de espadas.",
    youTook: (p) =>
      p === 1 ? "Você levou 1 ponto." : `Você levou ${p} pontos.`,
    moonYou: "Você atirou na lua! Todos os outros levam 26.",
    moonOther: (n) => `${n} atirou na lua! Todos os outros levam 26.`,
    handOver: (n) => `Fim da mão ${n}`,
    thisHand: "Esta mão",
    total: "Total",
    nextHand: "Próxima mão",
    results: "Resultado final",
    points: "Pontos",
    par: "Par",
    dailyIntro: (p) =>
      `Mão do dia: leve ${p} pontos ou menos para bater o par.`,
    dailyWin: (pts, par) => `${pts} pontos, par ${par}: você bateu!`,
    dailyLose: (pts, par) => `${pts} pontos, par ${par}. Quase!`,
    dailyAgain: "Jogar uma partida",
    wins: (n) => `${n} vence!`,
    fast: "Rápido",
    moons: "Luas",
    hands: "Mãos",
    score: "Pontos",
    resume: "Bem-vindo de volta! Sua partida está como você deixou.",
    hopTakes: (n) => `${n} saiu, então o Hops joga as cartas.`,
    ready: "Esperando os outros…",
    newHand: (n, d) =>
      d === "hold"
        ? `Mão ${n}: sem passe!`
        : `Mão ${n}: passe ${d === "left" ? "à esquerda" : d === "right" ? "à direita" : "para a frente"}.`,
    teachPass: {
      queen:
        "Passe a dama de espadas: ela vale 13 pontos e você não tem espadas baixas suficientes para escondê-la.",
      bigSpade:
        "Passe sua espada alta: o ás ou o rei de espadas podem acabar pegando a dama.",
      void: "Passe seu naipe curto: sem cartas dele, você descarta cartas ruins quando ele sair.",
      bigHeart:
        "Passe copas altas: elas ganham vazas, e vazas com copas custam pontos.",
      high: "Passe cartas altas: elas ganham vazas, e vazas podem trazer pontos.",
      moon: "Que mão! Fique com as copas e passe suas cartas mais baixas: dá para atirar na lua.",
    },
    teachPlay: {
      twoClubs: "Quem tem o 2 de paus sempre começa a mão.",
      only: "Esta é a única carta que você pode jogar.",
      duck: "Jogue sua carta mais alta que ainda perde para a vencedora: você perde a vaza e se livra de uma carta alta.",
      firstTrick:
        "Ninguém pode dar pontos na primeira vaza: boa hora para soltar uma carta alta.",
      lastClean:
        "Você é o último e a vaza não tem pontos: ganhe com sua carta mais alta, de graça.",
      mustWin:
        "Todas as suas cartas são mais altas: jogue a mais baixa, alguém depois pode cobri-la.",
      dumpQueen:
        "Você não tem o naipe: descarte a dama de espadas e dê os 13 pontos a outro!",
      dumpBigSpade:
        "Você não tem o naipe: solte sua espada alta para ela não pegar a dama depois.",
      dumpHeart: "Você não tem o naipe: descarte uma copas alta enquanto pode.",
      dumpHigh: "Você não tem o naipe: descarte sua carta alta mais perigosa.",
      leadLow:
        "Comece com uma carta baixa: provavelmente outro jogador terá de ganhar a vaza.",
      leadSpades:
        "Comece com uma espada baixa: isso ajuda a tirar a dama de espadas enquanto você está seguro.",
      leadVoid:
        "Jogue sua última carta deste naipe: na próxima vez, você poderá descartar uma carta ruim.",
      stopMoon:
        "Alguém está levando todos os pontos! Leve um agora para impedir a lua.",
      moon: "Você vai atirar na lua: ganhe todas as vazas com suas cartas mais fortes!",
    },
  },
  tr: {
    help: "3 kart ver, sonra renge uy. Her kupa 1 puan, maça kızı 13 puan. 26 puanın hepsini alırsan aya ateş edersin. 100'e ulaşılınca en az puanı olan kazanır.",
    names: ["Sen", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      `${d === "left" ? "Soldakine" : d === "right" ? "Sağdakine" : "Karşıdakine"} vermek için 3 kart seç.`,
    passBtn: "Ver",
    dir: { left: "Sola", right: "Sağa", across: "Karşıya", hold: "Yok" },
    hold: "Bu elde kart verilmiyor. 2♣ başlar!",
    got: (n) => `${n} sana bu 3 kartı verdi.`,
    waitPass: "Diğerlerinin kart vermesi bekleniyor…",
    lead2c: "2♣ sende: onunla başla!",
    yourTurn: "Sıra sende: oynamak için bir karta dokun.",
    thinking: (n) => `${n} düşünüyor…`,
    follow: "Renge uy: açılan renkten bir kart oyna.",
    notBroken: "Kupalar henüz kırılmadı: başka bir renkle aç.",
    firstClean: "İlk elde puan verilmez: başka bir kart oyna.",
    broken: "Kupalar kırıldı!",
    tookQueen: (n) => `${n} maça kızını aldı: 13 puan!`,
    youQueen: "Eyvah! Maça kızını sen aldın.",
    youTook: (p) => `${p} puan aldın.`,
    moonYou: "Aya ateş ettin! Diğer herkes 26 puan alır.",
    moonOther: (n) => `${n} aya ateş etti! Diğer herkes 26 puan alır.`,
    handOver: (n) => `${n}. el bitti`,
    thisHand: "Bu el",
    total: "Toplam",
    nextHand: "Sonraki el",
    results: "Sonuçlar",
    points: "Puan",
    par: "Par",
    dailyIntro: (p) =>
      `Günün dağıtımı: parı geçmek için en fazla ${p} puan al.`,
    dailyWin: (pts, par) => `${pts} puan, par ${par}: geçtin!`,
    dailyLose: (pts, par) => `${pts} puan, par ${par}. Az kaldı!`,
    dailyAgain: "Tam oyun oyna",
    wins: (n) => `${n} kazandı!`,
    fast: "Hızlı",
    moons: "Ay",
    hands: "El",
    score: "Puan",
    resume: "Tekrar hoş geldin! Oyunun bıraktığın gibi duruyor.",
    hopTakes: (n) => `${n} ayrıldı, kartlarını Hops oynuyor.`,
    ready: "Diğerleri bekleniyor…",
    newHand: (n, d) =>
      d === "hold"
        ? `${n}. el: kart verilmiyor!`
        : `${n}. el: ${d === "left" ? "sola" : d === "right" ? "sağa" : "karşıya"} ver.`,
    teachPass: {
      queen:
        "Maça kızını ver: 13 puan ediyor ve onu saklayacak kadar küçük maçan yok.",
      bigSpade:
        "Büyük maçanı ver: maça ası ya da papazı sonunda kızı yakalayabilir.",
      void: "Kısa rengini ver: o renkten kartın kalmazsa, açıldığında kötü kartlarını atabilirsin.",
      bigHeart: "Büyük kupaları ver: el alırlar, kupalı eller de puan getirir.",
      high: "Büyük kartları ver: el alırlar, eller de puan taşıyabilir.",
      moon: "Ne el ama! Kupalarını tut, en küçük kartlarını ver: aya ateş edebilirsin.",
    },
    teachPlay: {
      twoClubs: "Sinek ikilisi kimdeyse eli o başlatır.",
      only: "Oynayabileceğin tek kart bu.",
      duck: "Kazanan karttan küçük olan en büyük kartını oyna: eli kaybedersin ve büyük bir karttan kurtulursun.",
      firstTrick:
        "İlk elde kimse puan atamaz: büyük bir kartı atmak için güvenli an.",
      lastClean:
        "Sonuncusun ve bu elde puan yok: en büyük kartınla al, bedavaya.",
      mustWin:
        "Tüm kartların daha büyük: en küçüğünü oyna, senden sonraki biri geçebilir.",
      dumpQueen: "Renge uyamıyorsun: maça kızını at ve 13 puanı başkasına ver!",
      dumpBigSpade:
        "Renge uyamıyorsun: büyük maçanı at ki sonra kızı yakalamasın.",
      dumpHeart: "Renge uyamıyorsun: fırsat varken büyük bir kupa at.",
      dumpHigh: "Renge uyamıyorsun: en tehlikeli büyük kartını at.",
      leadLow:
        "Küçük bir kartla aç: büyük ihtimalle eli başkası almak zorunda kalır.",
      leadSpades:
        "Küçük bir maçayla aç: sen güvendeyken maça kızını dışarı çıkarmaya yardım eder.",
      leadVoid:
        "Bu renkteki son kartınla aç: bir dahaki sefere kötü bir kart atabilirsin.",
      stopMoon:
        "Biri bütün puanları topluyor! Aya ateşini durdurmak için şimdi bir puan al.",
      moon: "Aya ateş ediyorsun: en güçlü kartlarınla her eli al!",
    },
  },
  fr: {
    help: "Passez 3 cartes, puis fournissez la couleur. Chaque cœur vaut 1 point, la dame de pique 13. Prenez les 26 pour faire un grand chelem. À 100, le plus petit score gagne.",
    names: ["Vous", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      `Choisissez 3 cartes à passer ${d === "left" ? "à gauche" : d === "right" ? "à droite" : "en face"}.`,
    passBtn: "Passer",
    dir: { left: "Gauche", right: "Droite", across: "En face", hold: "Aucun" },
    hold: "Pas d'échange pour cette donne. Le 2♣ commence !",
    got: (n) => `${n} vous a passé ces 3 cartes.`,
    waitPass: "On attend que les autres passent…",
    lead2c: "Vous avez le 2♣ : entamez avec !",
    yourTurn: "À vous : touchez une carte pour la jouer.",
    thinking: (n) => `${n} réfléchit…`,
    follow: "Fournissez : jouez une carte de la couleur demandée.",
    notBroken:
      "Les cœurs ne sont pas encore ouverts : entamez une autre couleur.",
    firstClean: "Pas de points au premier pli : jouez autre chose.",
    broken: "Les cœurs sont ouverts !",
    tookQueen: (n) => `${n} a pris la dame de pique : 13 points !`,
    youQueen: "Aïe ! Vous avez pris la dame de pique.",
    youTook: (p) =>
      p === 1 ? "Vous prenez 1 point." : `Vous prenez ${p} points.`,
    moonYou: "Grand chelem ! Tous les autres prennent 26 points.",
    moonOther: (n) =>
      `${n} fait le grand chelem ! Tous les autres prennent 26.`,
    handOver: (n) => `Fin de la donne ${n}`,
    thisHand: "Cette donne",
    total: "Total",
    nextHand: "Donne suivante",
    results: "Résultats",
    points: "Points",
    par: "Par",
    dailyIntro: (p) =>
      `Donne du jour : prenez ${p} points ou moins pour battre le par.`,
    dailyWin: (pts, par) => `${pts} points, par ${par} : battu !`,
    dailyLose: (pts, par) => `${pts} points, par ${par}. Presque !`,
    dailyAgain: "Jouer une partie",
    wins: (n) => `${n} gagne !`,
    fast: "Rapide",
    moons: "Chelems",
    hands: "Donnes",
    score: "Score",
    resume: "Re-bonjour ! Votre partie vous attendait.",
    hopTakes: (n) => `${n} est parti : Hops joue ses cartes.`,
    ready: "On attend les autres…",
    newHand: (n, d) =>
      d === "hold"
        ? `Donne ${n} : pas d'échange !`
        : `Donne ${n} : passez ${d === "left" ? "à gauche" : d === "right" ? "à droite" : "en face"}.`,
    teachPass: {
      queen:
        "Passez la dame de pique : elle vaut 13 points et vous n'avez pas assez de petits piques pour la cacher.",
      bigSpade:
        "Passez votre gros pique : l'as ou le roi de pique peut finir par attraper la dame.",
      void: "Passez votre couleur courte : sans elle, vous pourrez vous défausser de mauvaises cartes.",
      bigHeart:
        "Passez les gros cœurs : ils gagnent des plis, et les plis avec des cœurs coûtent des points.",
      high: "Passez les cartes hautes : elles gagnent des plis, et les plis peuvent porter des points.",
      moon: "Quelle main ! Gardez vos cœurs et passez vos plus petites cartes : le grand chelem est possible.",
    },
    teachPlay: {
      twoClubs: "Celui qui a le 2 de trèfle commence toujours la donne.",
      only: "C'est la seule carte que vous pouvez jouer.",
      duck: "Jouez votre plus haute carte qui reste sous la gagnante : vous perdez le pli et vous débarrassez d'une grosse carte.",
      firstTrick:
        "Personne ne peut donner de points au premier pli : c'est le moment de lâcher une carte haute.",
      lastClean:
        "Vous jouez en dernier et le pli n'a pas de points : prenez-le avec votre plus haute carte, gratuitement.",
      mustWin:
        "Toutes vos cartes sont plus hautes : jouez la plus basse, quelqu'un après vous peut encore monter.",
      dumpQueen:
        "Vous ne pouvez pas fournir : défaussez la dame de pique et offrez ses 13 points !",
      dumpBigSpade:
        "Vous ne pouvez pas fournir : lâchez votre gros pique pour qu'il n'attrape pas la dame.",
      dumpHeart:
        "Vous ne pouvez pas fournir : défaussez un gros cœur tant que vous pouvez.",
      dumpHigh:
        "Vous ne pouvez pas fournir : défaussez votre carte haute la plus dangereuse.",
      leadLow:
        "Entamez petit : quelqu'un d'autre devra sans doute prendre ce pli.",
      leadSpades:
        "Entamez un petit pique : ça aide à faire tomber la dame de pique pendant que vous êtes à l'abri.",
      leadVoid:
        "Jouez votre dernière carte de cette couleur : la prochaine fois, vous pourrez vous défausser.",
      stopMoon:
        "Quelqu'un prend tous les points ! Prenez-en un pour stopper son grand chelem.",
      moon: "Vous visez le grand chelem : gagnez chaque pli avec vos cartes les plus fortes !",
    },
  },
  de: {
    help: "Gib 3 Karten weiter, dann bediene die Farbe. Jedes Herz zählt 1 Punkt, die Pik-Dame 13. Holst du alle 26, schießt du den Mond. Bei 100 gewinnt der niedrigste Stand.",
    names: ["Du", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      `Wähle 3 Karten, die du ${d === "left" ? "nach links" : d === "right" ? "nach rechts" : "nach gegenüber"} gibst.`,
    passBtn: "Geben",
    dir: { left: "Links", right: "Rechts", across: "Gegenüber", hold: "Keine" },
    hold: "In dieser Runde wird nicht getauscht. Die Kreuz-2 spielt aus!",
    got: (n) => `${n} hat dir diese 3 Karten gegeben.`,
    waitPass: "Warte, bis die anderen getauscht haben…",
    lead2c: "Du hast die Kreuz-2: spiel sie aus!",
    yourTurn: "Du bist dran: tippe auf eine Karte.",
    thinking: (n) => `${n} überlegt…`,
    follow: "Farbe bedienen: spiel eine Karte der ausgespielten Farbe.",
    notBroken: "Herz ist noch nicht gebrochen: spiel eine andere Farbe aus.",
    firstClean: "Im ersten Stich keine Punkte: spiel etwas anderes.",
    broken: "Herz ist gebrochen!",
    tookQueen: (n) => `${n} hat die Pik-Dame: 13 Punkte!`,
    youQueen: "Autsch! Du hast die Pik-Dame bekommen.",
    youTook: (p) =>
      p === 1 ? "Du hast 1 Punkt bekommen." : `Du hast ${p} Punkte bekommen.`,
    moonYou: "Du hast den Mond geschossen! Alle anderen bekommen 26.",
    moonOther: (n) => `${n} hat den Mond geschossen! Alle anderen bekommen 26.`,
    handOver: (n) => `Runde ${n} vorbei`,
    thisHand: "Diese Runde",
    total: "Gesamt",
    nextHand: "Nächste Runde",
    results: "Endstand",
    points: "Punkte",
    par: "Par",
    dailyIntro: (p) =>
      `Heutiges Blatt: hol ${p} Punkte oder weniger, um Par zu schlagen.`,
    dailyWin: (pts, par) => `${pts} Punkte, Par ${par}: geschafft!`,
    dailyLose: (pts, par) => `${pts} Punkte, Par ${par}. Knapp!`,
    dailyAgain: "Ganzes Spiel spielen",
    wins: (n) => `${n} gewinnt!`,
    fast: "Schnell",
    moons: "Monde",
    hands: "Runden",
    score: "Stand",
    resume: "Willkommen zurück! Dein Spiel wartet auf dich.",
    hopTakes: (n) => `${n} ist gegangen, Hops spielt die Karten.`,
    ready: "Warte auf die anderen…",
    newHand: (n, d) =>
      d === "hold"
        ? `Runde ${n}: kein Tausch!`
        : `Runde ${n}: ${d === "left" ? "nach links" : d === "right" ? "nach rechts" : "nach gegenüber"} geben.`,
    teachPass: {
      queen:
        "Gib die Pik-Dame weiter: Sie zählt 13 Punkte, und du hast zu wenig kleine Pik, um sie zu verstecken.",
      bigSpade:
        "Gib dein hohes Pik weiter: Pik-Ass oder Pik-König können am Ende die Dame fangen.",
      void: "Gib deine kurze Farbe weiter: Ohne sie kannst du schlechte Karten abwerfen, wenn sie kommt.",
      bigHeart:
        "Gib hohe Herzen weiter: Sie gewinnen Stiche, und Stiche mit Herz kosten Punkte.",
      high: "Gib hohe Karten weiter: Sie gewinnen Stiche, und Stiche können Punkte tragen.",
      moon: "Was für ein Blatt! Behalte deine Herzen und gib die kleinsten Karten ab: Du könntest den Mond schießen.",
    },
    teachPlay: {
      twoClubs: "Wer die Kreuz-2 hat, beginnt immer die Runde.",
      only: "Das ist die einzige Karte, die du spielen darfst.",
      duck: "Spiel deine höchste Karte, die noch unter der Gewinnerkarte liegt: Du verlierst den Stich und eine hohe Karte.",
      firstTrick:
        "Im ersten Stich darf niemand Punkte abwerfen: ein sicherer Moment für eine hohe Karte.",
      lastClean:
        "Du bist Letzter und der Stich hat keine Punkte: nimm ihn mit deiner höchsten Karte, gratis.",
      mustWin:
        "Alle deine Karten sind höher: spiel die niedrigste, jemand nach dir kann noch drüber.",
      dumpQueen:
        "Du kannst nicht bedienen: wirf die Pik-Dame ab und verschenk ihre 13 Punkte!",
      dumpBigSpade:
        "Du kannst nicht bedienen: wirf dein hohes Pik ab, damit es später nicht die Dame fängt.",
      dumpHeart:
        "Du kannst nicht bedienen: wirf ein hohes Herz ab, solange es geht.",
      dumpHigh:
        "Du kannst nicht bedienen: wirf deine gefährlichste hohe Karte ab.",
      leadLow:
        "Spiel eine niedrige Karte aus: Wahrscheinlich muss jemand anderes den Stich nehmen.",
      leadSpades:
        "Spiel ein kleines Pik aus: Das lockt die Pik-Dame heraus, während du sicher bist.",
      leadVoid:
        "Spiel deine letzte Karte dieser Farbe: Beim nächsten Mal kannst du eine schlechte Karte abwerfen.",
      stopMoon:
        "Jemand holt alle Punkte! Nimm jetzt einen Punkt, um den Mond zu stoppen.",
      moon: "Du willst den Mond schießen: gewinn jeden Stich mit deinen stärksten Karten!",
    },
  },
  it: {
    help: "Passa 3 carte, poi rispondi al seme. Ogni cuore vale 1 punto, la Regina di picche 13. Prendile tutte e 26 per «sparare alla luna». A 100 punti vince chi ne ha meno.",
    names: ["Tu", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      d === "across"
        ? "Scegli 3 carte da passare di fronte."
        : `Scegli 3 carte da passare a ${d}.`,
    passBtn: "Passa",
    dir: { left: "Sinistra", right: "Destra", across: "Di fronte", hold: "Tieni" },
    hold: "Niente passaggio in questa mano. Parte il 2♣!",
    got: (n) => `${n} ti ha passato queste 3 carte.`,
    waitPass: "Aspettiamo che gli altri passino…",
    lead2c: "Hai il 2♣: giocalo per iniziare!",
    yourTurn: "Tocca a te: tocca una carta per giocarla.",
    thinking: (n) => `${n} sta pensando…`,
    follow: "Rispondi al seme: gioca una carta del seme di mano.",
    notBroken: "I cuori non sono ancora aperti: apri con un altro seme.",
    firstClean: "Niente punti alla prima presa: gioca altro.",
    broken: "I cuori sono aperti!",
    tookQueen: (n) => `${n} ha preso la Regina di picche: 13 punti!`,
    youQueen: "Ahi! Hai preso la Regina di picche.",
    youTook: (p) => (p === 1 ? "Hai preso 1 punto." : `Hai preso ${p} punti.`),
    moonYou: "Hai sparato alla luna! Gli altri prendono 26 punti.",
    moonOther: (n) => `${n} ha sparato alla luna! Gli altri prendono 26 punti.`,
    handOver: (n) => `Mano ${n} finita`,
    thisHand: "Questa mano",
    total: "Totale",
    nextHand: "Prossima mano",
    results: "Punteggi finali",
    points: "Punti",
    par: "Obiettivo",
    dailyIntro: (p) => `Mano di oggi: prendi al massimo ${p} punti per battere l’obiettivo.`,
    dailyWin: (pts, par) => `${pts} punti, obiettivo ${par}: l’hai battuto!`,
    dailyLose: (pts, par) => `${pts} punti, obiettivo ${par}. Ci sei quasi!`,
    dailyAgain: "Gioca una partita completa",
    wins: (n) => `${n} vince!`,
    fast: "Veloce",
    moons: "Lune",
    hands: "Mani",
    score: "Punteggio",
    resume: "Bentornato! La partita è esattamente come l’hai lasciata.",
    hopTakes: (n) => `${n} è uscito, quindi Hops gioca le sue carte.`,
    ready: "Aspettiamo gli altri…",
    newHand: (n, d) =>
      d === "hold"
        ? `Mano ${n}: niente passaggio!`
        : `Mano ${n}: passa ${d === "across" ? "di fronte" : d}.`,
    teachPass: {
      queen:
        "Passa la Regina di picche: vale 13 punti e non hai abbastanza picche basse per nasconderla.",
      bigSpade:
        "Passa la tua picche alta: l’Asso o il Re di picche possono finire per prendere la Regina.",
      void: "Passa il seme corto: senza più carte di quel seme, potrai scartare carte pericolose quando viene giocato.",
      bigHeart:
        "Passa i cuori alti: vincono le prese, e le prese con i cuori costano punti.",
      high: "Passa le carte alte: vincono le prese, e le prese possono portare punti.",
      moon: "Wow, che mano! Tieni i cuori e passa le carte più basse: potresti sparare alla luna.",
    },
    teachPlay: {
      twoClubs: "Chi ha il 2 di fiori apre sempre la mano.",
      only: "Questa è l’unica carta che puoi giocare.",
      duck: "Gioca la tua carta più alta che sia comunque più bassa di quella vincente: perdi la presa, ma ti liberi di una carta alta.",
      firstTrick:
        "Alla prima presa nessuno può scartare punti, quindi è il momento sicuro per liberarti di una carta alta.",
      lastClean:
        "Sei l’ultimo e questa presa non ha punti: vincila con la tua carta più alta, gratis.",
      mustWin:
        "Hai solo carte più alte, quindi gioca la più bassa: qualcuno dopo di te potrebbe ancora batterla.",
      dumpQueen:
        "Non puoi rispondere al seme: scarta la Regina di picche e regala a qualcun altro 13 punti!",
      dumpBigSpade:
        "Non puoi rispondere al seme: scarta la tua picche alta così non potrà prendere la Regina più tardi.",
      dumpHeart:
        "Non puoi rispondere al seme: scarta un cuore alto finché puoi.",
      dumpHigh:
        "Non puoi rispondere al seme: scarta la tua carta alta più pericolosa.",
      leadLow:
        "Apri con una carta bassa: con ogni probabilità qualcun altro dovrà vincere questa presa.",
      leadSpades:
        "Apri con una picche bassa: aiuta a far uscire la Regina di picche mentre sei al sicuro.",
      leadVoid:
        "Apri con la tua ultima carta di questo seme: la prossima volta che verrà giocato, potrai scartare una carta pericolosa.",
      stopMoon:
        "Qualcuno sta prendendo tutti i punti! Prendine uno adesso per fermare la sua corsa alla luna.",
      moon: "Stai puntando alla luna: vinci ogni presa con le tue carte più forti!",
    },
  },
  pl: {
    help: "Podaj 3 karty, potem dokładaj do koloru. Każda kier to 1 punkt, dama pik to 13. Weź wszystkie 26, żeby zdobyć księżyc. Gra trwa do 100 punktów, wygrywa najmniejszy wynik.",
    names: ["Ty", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      d === "across"
        ? "Wybierz 3 karty do podania naprzeciw."
        : d === "left"
          ? "Wybierz 3 karty do podania w lewo."
          : "Wybierz 3 karty do podania w prawo.",
    passBtn: "Podaj",
    dir: { left: "W lewo", right: "W prawo", across: "Naprzeciw", hold: "Zatrzymaj" },
    hold: "W tym rozdaniu bez podawania. Zaczyna 2♣!",
    got: (n) => `Od ${n} dostajesz te 3 karty.`,
    waitPass: "Czekamy, aż inni podadzą karty…",
    lead2c: "Masz 2♣: zagraj ją na start!",
    yourTurn: "Twój ruch: dotknij karty, żeby ją zagrać.",
    thinking: (n) => `${n} myśli…`,
    follow: "Dokładaj do koloru: zagraj kartę w kolorze, w który wyszedł pierwszy gracz.",
    notBroken: "Kiery jeszcze nie padły: wyjdź w innym kolorze.",
    firstClean: "W pierwszej lewie nie wolno dawać punktów: zagraj coś innego.",
    broken: "Kiery padły!",
    tookQueen: (n) => `${n} bierze damę pik: 13 punktów!`,
    youQueen: "Ała! Bierzesz damę pik.",
    youTook: (p) => `Punkty dla ciebie: ${p}.`,
    moonYou: "Zdobywasz księżyc! Wszyscy inni dostają po 26.",
    moonOther: (n) => `${n} zdobywa księżyc! Wszyscy inni dostają po 26.`,
    handOver: (n) => `Rozdanie ${n} zakończone`,
    thisHand: "To rozdanie",
    total: "Razem",
    nextHand: "Następne rozdanie",
    results: "Wyniki końcowe",
    points: "Punkty",
    par: "Par",
    dailyIntro: (p) => `Dzisiejsze rozdanie: weź najwyżej ${p} pkt, żeby pobić par.`,
    dailyWin: (pts, par) => `${pts} pkt, par ${par}: udało się!`,
    dailyLose: (pts, par) => `${pts} pkt, par ${par}. Prawie!`,
    dailyAgain: "Zagraj pełną grę",
    wins: (n) => `Wygrywa: ${n}!`,
    fast: "Szybka",
    moons: "Księżyce",
    hands: "Rozdania",
    score: "Wynik",
    resume: "Witaj ponownie! Twoja gra wygląda tak samo jak przed wyjściem.",
    hopTakes: (n) => `${n} opuszcza grę, więc Hops przejmuje karty.`,
    ready: "Czekamy na pozostałych…",
    newHand: (n, d) =>
      d === "hold"
        ? `Rozdanie ${n}: bez podawania!`
        : `Rozdanie ${n}: podajesz ${d === "across" ? "naprzeciw" : d === "left" ? "w lewo" : "w prawo"}.`,
    teachPass: {
      queen:
        "Podaj damę pik: to 13 punktów, a masz za mało małych pików, żeby ją ukryć.",
      bigSpade:
        "Podaj wysokiego pika: as albo król pik może w końcu złapać damę.",
      void: "Podaj krótki kolor: gdy go nie masz, możesz zrzucić złe karty, kiedy ktoś w niego wyjdzie.",
      bigHeart:
        "Podaj wysokie kiery: biorą lewy, a lewy z kierami kosztują punkty.",
      high: "Podaj wysokie karty: biorą lewy, a w lewach mogą być punkty.",
      moon: "Wow, co za rozdanie! Zatrzymaj kiery i podaj najmniejsze karty: możesz zdobyć księżyc.",
    },
    teachPlay: {
      twoClubs: "Kto ma dwójkę trefl, zawsze zaczyna rozdanie.",
      only: "Tylko tę kartę możesz zagrać.",
      duck: "Zagraj najwyższą kartę, która wciąż jest niższa od zwycięskiej: przegrywasz lewę, ale pozbywasz się dużej karty.",
      firstTrick:
        "W pierwszej lewie nikt nie może rzucać punktów, więc to bezpieczny moment na pozbycie się wysokiej karty.",
      lastClean:
        "Grasz ostatni, a w tej lewie nie ma punktów: weź ją swoją najwyższą kartą, za darmo.",
      mustWin:
        "Wszystkie twoje karty są wyższe, więc zagraj najniższą: ktoś po tobie może ją jeszcze przebić.",
      dumpQueen:
        "Nie masz koloru: zrzuć damę pik i oddaj komuś 13 punktów!",
      dumpBigSpade:
        "Nie masz koloru: zrzuć wysokiego pika, żeby nie złapał damy później.",
      dumpHeart:
        "Nie masz koloru: zrzuć wysokiego kiera, póki możesz.",
      dumpHigh:
        "Nie masz koloru: zrzuć najgroźniejszą wysoką kartę.",
      leadLow:
        "Wyjdź niską kartą: tę lewę najpewniej będzie musiał wziąć ktoś inny.",
      leadSpades:
        "Wyjdź małym pikiem: to pomaga wypchnąć damę pik, póki nic ci nie grozi.",
      leadVoid:
        "Wyjdź ostatnią kartą tego koloru: gdy ktoś w niego wyjdzie, zrzucisz złą kartę.",
      stopMoon:
        "Ktoś zbiera wszystkie punkty! Weź teraz punkt, żeby zatrzymać jego księżyc.",
      moon: "Idziesz po księżyc: bierz każdą lewę swoimi najmocniejszymi kartami!",
    },
  },
  nl: {
    help: "Geef 3 kaarten door en bekijk daarna kleur. Elke hartenkaart is 1 punt, de schoppenvrouw is 13. Pak alle 26 om de maan te schieten. Bij 100 punten wint de laagste score.",
    names: ["Jij", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      d === "across"
        ? "Kies 3 kaarten om aan de overkant door te geven."
        : d === "left"
          ? "Kies 3 kaarten om naar links door te geven."
          : "Kies 3 kaarten om naar rechts door te geven.",
    passBtn: "Doorgeven",
    dir: { left: "Links", right: "Rechts", across: "Overkant", hold: "Houden" },
    hold: "Deze ronde geef je niet door. De 2♣ komt uit!",
    got: (n) => `${n} gaf je deze 3 kaarten.`,
    waitPass: "Wachten tot de anderen doorgeven…",
    lead2c: "Jij hebt de 2♣: speel hem uit om te beginnen!",
    yourTurn: "Jouw beurt: tik op een kaart om te spelen.",
    thinking: (n) => `${n} denkt na…`,
    follow: "Kleur bekennen: speel een kaart van de kleur die is uitgespeeld.",
    notBroken: "Harten mogen nog niet: speel een andere kleur uit.",
    firstClean: "Geen punten in de eerste slag: speel iets anders.",
    broken: "Harten zijn open!",
    tookQueen: (n) => `${n} pakte de schoppenvrouw: 13 punten!`,
    youQueen: "Au! Jij pakte de schoppenvrouw.",
    youTook: (p) => (p === 1 ? "Je pakte 1 punt." : `Je pakte ${p} punten.`),
    moonYou: "Je hebt de maan geschoten! Alle anderen krijgen 26.",
    moonOther: (n) => `${n} schoot de maan! Alle anderen krijgen 26.`,
    handOver: (n) => `Ronde ${n} voorbij`,
    thisHand: "Deze ronde",
    total: "Totaal",
    nextHand: "Volgende ronde",
    results: "Eindstand",
    points: "Punten",
    par: "Par",
    dailyIntro: (p) => `De deal van vandaag: pak maximaal ${p} punten om de par te verslaan.`,
    dailyWin: (pts, par) => `Score ${pts}, par ${par}: je hebt hem verslagen!`,
    dailyLose: (pts, par) => `Score ${pts}, par ${par}. Net niet!`,
    dailyAgain: "Speel een volledig spel",
    wins: (n) => `${n} wint!`,
    fast: "Snel",
    moons: "Manen",
    hands: "Rondes",
    score: "Score",
    resume: "Welkom terug! Je spel staat nog precies zoals je het achterliet.",
    hopTakes: (n) => `${n} is weg, dus Hops speelt de kaarten over.`,
    ready: "Wachten op de anderen…",
    newHand: (n, d) =>
      d === "hold"
        ? `Ronde ${n}: niet doorgeven!`
        : `Ronde ${n}: ${d === "left" ? "geef naar links door" : d === "right" ? "geef naar rechts door" : "geef naar de overkant door"}.`,
    teachPass: {
      queen:
        "Geef de schoppenvrouw door: ze is 13 punten waard en je hebt niet genoeg lage schoppen om haar te verstoppen.",
      bigSpade:
        "Geef je hoge schoppen door: met schoppenaas of schoppenheer kun je de schoppenvrouw uiteindelijk zelf pakken.",
      void: "Geef je korte kleur door: zonder die kleur kun je slechte kaarten kwijt als ze wordt uitgespeeld.",
      bigHeart:
        "Geef hoge harten door: ze winnen slagen, en slagen met harten kosten punten.",
      high: "Geef hoge kaarten door: ze winnen slagen, en slagen kunnen punten bevatten.",
      moon: "Wauw, wat een hand! Hou je harten en geef je laagste kaarten door: misschien schiet je wel de maan.",
    },
    teachPlay: {
      twoClubs: "Wie klaveren 2 heeft, begint altijd de ronde.",
      only: "Dit is de enige kaart die je mag spelen.",
      duck: "Speel je hoogste kaart die nog lager is dan de winnende: je verliest de slag en bent een hoge kaart kwijt.",
      firstTrick:
        "Niemand mag punten weggooien in de eerste slag, dus het is een veilig moment om een hoge kaart kwijt te raken.",
      lastClean:
        "Je bent als laatste aan de beurt en deze slag bevat geen punten: pak hem met je hoogste kaart, helemaal gratis.",
      mustWin:
        "Al je kaarten zijn hoger, dus speel de laagste: iemand na jou kan hem nog steeds hoger spelen.",
      dumpQueen:
        "Je kunt niet bekennen: gooi de schoppenvrouw weg en geef haar 13 punten cadeau!",
      dumpBigSpade:
        "Je kunt niet bekennen: gooi je hoge schoppen weg, zodat je later de schoppenvrouw niet kunt pakken.",
      dumpHeart:
        "Je kunt niet bekennen: gooi een hoge hartenkaart weg zolang het kan.",
      dumpHigh:
        "Je kunt niet bekennen: gooi je gevaarlijkste hoge kaart weg.",
      leadLow:
        "Speel een lage kaart uit: iemand anders moet deze slag hoogstwaarschijnlijk winnen.",
      leadSpades:
        "Speel een lage schoppen uit: zo dwing je de schoppenvrouw eruit terwijl jij veilig zit.",
      leadVoid:
        "Speel je laatste kaart van deze kleur uit: de volgende keer dat die kleur wordt uitgespeeld, kun je een slechte kaart weggooien.",
      stopMoon:
        "Iemand pakt alle punten! Pak nu zelf een punt om te voorkomen dat ze de maan schieten.",
      moon: "Je gaat voor de maan: win elke slag met je sterkste kaarten!",
    },
  },
  sv: {
    help: "Skicka vidare 3 kort och bekänn sedan färg. Varje hjärter är värt 1 poäng, spader dam 13. Ta alla 26 för att skjuta månen. Vid 100 vinner den med lägst poäng.",
    names: ["Du", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      d === "across"
        ? "Välj 3 kort att skicka över bordet."
        : d === "left"
          ? "Välj 3 kort att skicka åt vänster."
          : "Välj 3 kort att skicka åt höger.",
    passBtn: "Skicka",
    dir: { left: "Vänster", right: "Höger", across: "Över", hold: "Behåll" },
    hold: "Ingen passning i den här given. 2♣ spelar ut!",
    got: (n) => `${n} skickade de här 3 korten till dig.`,
    waitPass: "Väntar på att de andra ska skicka…",
    lead2c: "Du har 2♣: spela ut den för att börja!",
    yourTurn: "Din tur: tryck på ett kort för att spela det.",
    thinking: (n) => `${n} funderar…`,
    follow: "Bekänn färg: spela ett kort i samma färg som utspelet.",
    notBroken: "Hjärter är inte brutet än: spela ut en annan färg.",
    firstClean: "Inga poäng i första sticket: spela något annat.",
    broken: "Hjärter är brutet!",
    tookQueen: (n) => `${n} tog spader dam: 13 poäng!`,
    youQueen: "Aj! Du tog spader dam.",
    youTook: (p) => (p === 1 ? "Du tog 1 poäng." : `Du tog ${p} poäng.`),
    moonYou: "Du sköt månen! Alla andra får 26.",
    moonOther: (n) => `${n} sköt månen! Alla andra får 26.`,
    handOver: (n) => `Giv ${n} är slut`,
    thisHand: "Den här given",
    total: "Totalt",
    nextHand: "Nästa giv",
    results: "Slutresultat",
    points: "Poäng",
    par: "Par",
    dailyIntro: (p) => `Dagens giv: ta ${p} poäng eller färre för att slå par.`,
    dailyWin: (pts, par) => `${pts} poäng, par ${par}: du slog det!`,
    dailyLose: (pts, par) => `${pts} poäng, par ${par}. Så nära!`,
    dailyAgain: "Spela ett helt spel",
    wins: (n) => `${n} vinner!`,
    fast: "Snabb",
    moons: "Månskott",
    hands: "Givar",
    score: "Poäng",
    resume: "Välkommen tillbaka! Ditt spel är precis som du lämnade det.",
    hopTakes: (n) => `${n} har lämnat spelet, så Hops spelar deras kort.`,
    ready: "Väntar på de andra…",
    newHand: (n, d) =>
      d === "hold"
        ? `Giv ${n}: ingen passning!`
        : d === "across"
          ? `Giv ${n}: skicka över bordet.`
          : d === "left"
            ? `Giv ${n}: skicka åt vänster.`
            : `Giv ${n}: skicka åt höger.`,
    teachPass: {
      queen:
        "Skicka vidare spader dam: hon är värd 13 poäng, och du har inte tillräckligt många små spader för att gömma henne.",
      bigSpade:
        "Skicka vidare din höga spader: spader ess eller kung kan sluta med att fånga damen.",
      void: "Skicka vidare din korta färg: när du inte har några kort kvar i den kan du kasta dåliga kort när den spelas ut.",
      bigHeart:
        "Skicka vidare höga hjärter: de vinner stick, och stick med hjärter kostar poäng.",
      high: "Skicka vidare höga kort: de vinner stick, och stick kan innehålla poäng.",
      moon: "Wow, vilken giv! Behåll dina hjärter och skicka dina minsta kort: du kan skjuta månen.",
    },
    teachPlay: {
      twoClubs: "Den som har klöver 2 börjar alltid given.",
      only: "Det här är det enda kort du får spela.",
      duck: "Spela ditt högsta kort som ändå är lägre än det vinnande: du förlorar sticket men blir av med ett stort kort.",
      firstTrick:
        "Ingen får kasta poäng i första sticket, så det är ett tryggt tillfälle att bli av med ett högt kort.",
      lastClean:
        "Du spelar sist och sticket har inga poäng: ta hem det med ditt högsta kort, helt gratis.",
      mustWin:
        "Alla dina kort är högre, så spela det lägsta: någon efter dig kan fortfarande ta över.",
      dumpQueen:
        "Du kan inte bekänna färg: kasta spader dam och ge bort hennes 13 poäng!",
      dumpBigSpade:
        "Du kan inte bekänna färg: släng din höga spader så att den inte kan fånga damen senare.",
      dumpHeart:
        "Du kan inte bekänna färg: kasta ett högt hjärter medan du kan.",
      dumpHigh:
        "Du kan inte bekänna färg: kasta ditt farligaste höga kort.",
      leadLow:
        "Spela ut ett lågt kort: någon annan måste troligen ta det här sticket.",
      leadSpades:
        "Spela ut en liten spader: det hjälper till att tvinga fram spader dam medan du är trygg.",
      leadVoid:
        "Spela ut ditt sista kort i färgen: nästa gång den spelas ut kan du kasta ett dåligt kort.",
      stopMoon:
        "Någon tar alla poäng! Ta en poäng nu för att stoppa månskottet.",
      moon: "Du går för månen: vinn varje stick med dina starkaste kort!",
    },
  },
  ja: {
    help: "カードを3枚渡したら、同じマークのカードを出していきます。ハートは1枚1点、スペードのクイーンは13点です。26点分を全部取るとムーンシュート成功。100点に達した時点で、いちばん点数が低い人の勝ちです。",
    names: ["あなた", "Hops", "Pip", "Shelly"],
    passPick: (d) =>
      d === "across"
        ? "向かいの人に渡すカードを3枚選んでください。"
        : `${d === "left" ? "左" : "右"}の人に渡すカードを3枚選んでください。`,
    passBtn: "渡す",
    dir: { left: "左", right: "右", across: "向かい", hold: "なし" },
    hold: "今回はカードを渡しません。2♣からスタートです！",
    got: (n) => `${n}から3枚のカードを受け取りました。`,
    waitPass: "ほかの人がカードを渡すのを待っています…",
    lead2c: "2♣を持っています。最初に出しましょう！",
    yourTurn: "あなたの番です。出すカードをタップしてください。",
    thinking: (n) => `${n}が考え中…`,
    follow: "最初に出されたマークと同じマークのカードを出しましょう。",
    notBroken: "まだハートからは始められません。ほかのマークで始めましょう。",
    firstClean: "最初のトリックでは得点カードは出せません。別のカードを選んでください。",
    broken: "ハートが解禁されました！",
    tookQueen: (n) => `${n}がスペードのクイーンを取りました。13点です！`,
    youQueen: "うわっ！スペードのクイーンを取ってしまいました。",
    youTook: (p) => (p === 1 ? `${p}点を取りました。` : `${p}点を取りました。`),
    moonYou: "ムーンシュート成功！ほかの全員に26点が入ります。",
    moonOther: (n) => `${n}がムーンシュート成功！ほかの全員に26点が入ります。`,
    handOver: (n) => `第${n}ラウンド終了`,
    thisHand: "このラウンド",
    total: "合計",
    nextHand: "次のラウンド",
    results: "最終スコア",
    points: "得点",
    par: "目標",
    dailyIntro: (p) => `今日の配札です。${p}点以下に抑えれば目標達成！`,
    dailyWin: (pts, par) => `${pts}点（目標${par}点）：達成です！`,
    dailyLose: (pts, par) => `${pts}点（目標${par}点）。おしい！`,
    dailyAgain: "フルゲームを遊ぶ",
    wins: (n) => `${n}の勝ち！`,
    fast: "高速",
    moons: "ムーンシュート",
    hands: "ラウンド",
    score: "スコア",
    resume: "おかえりなさい！ゲームは中断したところから続けられます。",
    hopTakes: (n) => `${n}が退出したので、Hopsが代わりにカードを出します。`,
    ready: "ほかの人を待っています…",
    newHand: (n, d) =>
      d === "hold"
        ? `第${n}ラウンド：カードの受け渡しはありません！`
        : `第${n}ラウンド：${d === "across" ? "向かい" : d === "left" ? "左" : "右"}の人に渡します。`,
    teachPass: {
      queen:
        "スペードのクイーンを渡しましょう。13点もあるうえ、隠せるだけの小さいスペードがありません。",
      bigSpade:
        "大きいスペードを渡しましょう。スペードのAやKを持っていると、クイーンを取らされることがあります。",
      void: "枚数の少ないマークを渡しましょう。1枚も無くなれば、そのマークが出たときに悪いカードを捨てられます。",
      bigHeart:
        "強いハートを渡しましょう。トリックに勝ちやすく、ハートの入ったトリックは点数になります。",
      high: "強いカードを渡しましょう。トリックに勝ちやすく、トリックには点数が入っていることがあります。",
      moon: "すごい手札です！ハートは持ったまま、いちばん小さいカードを渡しましょう。ムーンシュートが狙えます。",
    },
    teachPlay: {
      twoClubs: "クラブの2を持っている人が、必ず最初に出します。",
      only: "出せるのはこのカードだけです。",
      duck: "勝っているカードより小さい中で、いちばん強いカードを出しましょう。トリックには負けますが、大きなカードを手放せます。",
      firstTrick:
        "最初のトリックでは誰も得点カードを出せないので、強いカードを捨てるチャンスです。",
      lastClean:
        "あなたは最後の番で、このトリックには点数がありません。いちばん強いカードで、ノーリスクで勝ちましょう。",
      mustWin:
        "手札がすべて場より強いので、いちばん小さいカードを出しましょう。あとの人に抜かれるかもしれません。",
      dumpQueen:
        "同じマークが出せません。スペードのクイーンを捨てて、13点をほかの人に押しつけましょう！",
      dumpBigSpade:
        "同じマークが出せません。大きいスペードを捨てておけば、あとでクイーンを取らされずにすみます。",
      dumpHeart:
        "同じマークが出せません。今のうちに強いハートを捨てましょう。",
      dumpHigh:
        "同じマークが出せません。いちばん危ない強いカードを捨てましょう。",
      leadLow:
        "小さいカードから始めましょう。たぶんほかの誰かがこのトリックを取ることになります。",
      leadSpades:
        "小さいスペードから始めましょう。安全なうちに、スペードのクイーンを引き出しやすくなります。",
      leadVoid:
        "このマークの最後の1枚から始めましょう。次にこのマークが出たとき、悪いカードを捨てられます。",
      stopMoon:
        "誰かが全部の点数を取ろうとしています！今のうちに1点取って、ムーンシュートを止めましょう。",
      moon: "ムーンシュートを狙っています。いちばん強いカードで全部のトリックに勝ちましょう！",
    },
  },
  ko: {
    help: "카드 3장을 넘긴 다음, 같은 무늬를 따라 내세요. 하트는 1장에 1점, 스페이드 퀸은 13점이에요. 26점을 모두 가져가면 문 슈팅이에요. 누군가 100점이 되면 점수가 가장 낮은 사람이 이겨요.",
    names: ["나", "홉스", "핍", "셸리"],
    passPick: (d) =>
      d === "across"
        ? "맞은편에 넘길 카드 3장을 고르세요."
        : `${d === "left" ? "왼쪽" : d === "right" ? "오른쪽" : d}에 넘길 카드 3장을 고르세요.`,
    passBtn: "넘기기",
    dir: { left: "왼쪽", right: "오른쪽", across: "맞은편", hold: "그대로" },
    hold: "이번 판은 카드를 넘기지 않아요. 2♣로 시작해요!",
    got: (n) => `${n}이(가) 이 카드 3장을 넘겨줬어요.`,
    waitPass: "다른 사람들이 카드를 넘기길 기다리는 중…",
    lead2c: "2♣를 가지고 있어요. 내서 시작하세요!",
    yourTurn: "내 차례: 낼 카드를 탭하세요.",
    thinking: (n) => `${n}이(가) 생각 중…`,
    follow: "같은 무늬를 내세요: 처음 나온 무늬의 카드를 내야 해요.",
    notBroken: "아직 하트가 깨지지 않았어요: 다른 무늬로 시작하세요.",
    firstClean: "첫 트릭에는 점수 카드를 낼 수 없어요: 다른 카드를 내세요.",
    broken: "하트가 깨졌어요!",
    tookQueen: (n) => `${n}이(가) 스페이드 퀸을 가져갔어요: 13점!`,
    youQueen: "아야! 스페이드 퀸을 가져갔어요.",
    youTook: (p) => `${p}점을 가져갔어요.`,
    moonYou: "문 슈팅 성공! 다른 사람들이 모두 26점을 받아요.",
    moonOther: (n) => `${n}이(가) 문 슈팅에 성공했어요! 다른 사람들이 모두 26점을 받아요.`,
    handOver: (n) => `${n}번째 판 끝`,
    thisHand: "이번 판",
    total: "합계",
    nextHand: "다음 판",
    results: "최종 점수",
    points: "점수",
    par: "기준",
    dailyIntro: (p) => `오늘의 딜: ${p}점 이하로 가져가면 기준 점수를 넘어요.`,
    dailyWin: (pts, par) => `${pts}점, 기준 ${par}점: 성공했어요!`,
    dailyLose: (pts, par) => `${pts}점, 기준 ${par}점. 아깝네요!`,
    dailyAgain: "한 게임 전체 하기",
    wins: (n) => `${n} 승리!`,
    fast: "빠르게",
    moons: "문 슈팅",
    hands: "판",
    score: "점수",
    resume: "다시 오셨네요! 게임이 그대로 남아 있어요.",
    hopTakes: (n) => `${n}이(가) 나가서 홉스가 대신 카드를 내요.`,
    ready: "다른 사람들을 기다리는 중…",
    newHand: (n, d) =>
      d === "hold"
        ? `${n}번째 판: 넘기기 없음!`
        : `${n}번째 판: ${d === "across" ? "맞은편" : d === "left" ? "왼쪽" : d === "right" ? "오른쪽" : d}(으)로 넘기기.`,
    teachPass: {
      queen:
        "스페이드 퀸을 넘기세요: 13점짜리인데, 숨겨 줄 작은 스페이드가 부족해요.",
      bigSpade:
        "큰 스페이드를 넘기세요: 스페이드 에이스나 킹은 나중에 퀸을 받아 버릴 수 있어요.",
      void: "적은 무늬를 넘기세요: 그 무늬가 다 떨어지면, 그 무늬가 나올 때 나쁜 카드를 버릴 수 있어요.",
      bigHeart:
        "높은 하트를 넘기세요: 트릭을 이기게 되는데, 하트가 든 트릭은 점수가 돼요.",
      high: "높은 카드를 넘기세요: 트릭을 이기게 되고, 트릭에는 점수가 들어 있을 수 있어요.",
      moon: "와, 대단한 패예요! 하트는 지키고 가장 작은 카드를 넘기세요: 문 슈팅을 노릴 수 있어요.",
    },
    teachPlay: {
      twoClubs: "클로버 2를 가진 사람이 항상 판을 시작해요.",
      only: "지금 낼 수 있는 카드는 이것뿐이에요.",
      duck: "이기고 있는 카드보다 낮은 카드 중 가장 높은 걸 내세요: 트릭을 지면서 큰 카드도 정리할 수 있어요.",
      firstTrick:
        "첫 트릭에는 아무도 점수 카드를 낼 수 없으니, 높은 카드를 버리기 안전한 때예요.",
      lastClean:
        "마지막 차례이고 이 트릭에는 점수가 없어요: 가장 높은 카드로 공짜로 이기세요.",
      mustWin:
        "가진 카드가 모두 더 높으니 가장 낮은 걸 내세요: 뒤에 낼 사람이 이길 수도 있어요.",
      dumpQueen:
        "같은 무늬가 없어요: 스페이드 퀸을 버려서 13점을 다른 사람에게 넘기세요!",
      dumpBigSpade:
        "같은 무늬가 없어요: 큰 스페이드를 버려서 나중에 퀸을 받지 않게 하세요.",
      dumpHeart:
        "같은 무늬가 없어요: 지금 높은 하트를 버리세요.",
      dumpHigh:
        "같은 무늬가 없어요: 가장 위험한 높은 카드를 버리세요.",
      leadLow:
        "낮은 카드로 시작하세요: 이 트릭은 다른 사람이 가져갈 가능성이 높아요.",
      leadSpades:
        "작은 스페이드로 시작하세요: 안전할 때 스페이드 퀸을 끌어내는 데 도움이 돼요.",
      leadVoid:
        "이 무늬의 마지막 카드로 시작하세요: 다음에 이 무늬가 나오면 나쁜 카드를 버릴 수 있어요.",
      stopMoon:
        "누군가 점수를 전부 가져가고 있어요! 지금 1점을 가져가서 문 슈팅을 막으세요.",
      moon: "문 슈팅을 노리고 있어요: 가장 강한 카드로 모든 트릭을 이기세요!",
    },
  },
};
