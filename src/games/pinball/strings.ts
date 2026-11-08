import type { Locale } from "@/lib/i18n";
import type { Goal } from "./teach";

export type PinballStrings = {
  ball: string;
  balls: string;
  /** The game's name, used as the table's label. */
  coachTitle: string;
  help: string;
  helpTouch: string;
  launchKeys: string;
  launchTouch: string;
  /** On the right thumb pad while a ball waits (phones in full screen). */
  padPull: string;
  pause: string;
  paused: string;
  resume: string;
  over: string;
  overBody: string;
  stars: string;
  jackpots: string;
  bestCombo: string;
  daily: string;
  dailyDone: string;
  race: { intro: string; help: string; waiting: string };
  /** Short lines Hops shouts during play. */
  hop: {
    start: string[];
    launch: string[];
    skill: string;
    lane: string;
    mult: (n: number) => string;
    lock: (n: number) => string;
    whirlOpen: string;
    multiball: string;
    jackpot: string;
    jpLit: string;
    rampBay: string;
    rampLight: string;
    moonAll: string;
    kickback: string;
    saved: string;
    drain: string[];
    lastBall: string;
    combo: (n: number) => string;
    bumper: string[];
    orbit: string;
    newBall: (n: number, of: number) => string;
    mission: (name: string) => string;
    next: (name: string) => string;
    final: string;
    finalAgain: string;
    /** Hops' advice after a lost ball. */
    tips: string[];
  };
  /** The six missions' short names, in order. */
  missions: [string, string, string, string, string, string];
  missionLabel: string;
  /** "Teach me": coached practice. `goal(goal, side)` is one sentence naming the shot and the flipper. */
  teach: {
    hello: string;
    practice: string;
    flip: string;
    goal: (goal: Goal, side: 0 | 1) => string;
  };
  /** Words lit on the classic score display. */
  dmd: {
    ball: string;
    skill: string;
    jackpot: string;
    multiball: string;
    save: string;
    combo: string;
    gameOver: string;
    launch: string;
  };
};

export const pinballStrings: Record<Locale, PinballStrings> = {
  en: {
    ball: "Ball",
    balls: "Balls",
    coachTitle: "Pinball",
    help: "← → or Z / M flip · hold Space to pull the plunger · P pauses",
    helpTouch: "Tap left or right to flip · drag down to launch",
    launchKeys: "Hold Space, let go to launch",
    launchTouch: "Drag down, let go to launch",
    padPull: "pull to launch",
    pause: "Pause",
    paused: "Paused",
    resume: "Tap to play",
    over: "Game over",
    overBody: "Nice flipping! One more ball?",
    stars: "Stars",
    jackpots: "Jackpots",
    bestCombo: "Best combo",
    daily: "Daily table",
    dailyDone:
      "You've played today's table. Your score stands. Try Medium for practice.",
    race: {
      intro: "Same table, same luck, 3 minutes. Highest score wins!",
      help: "Flip with ← → or by tapping. Your score counts until the clock stops or your last ball drains.",
      waiting: "Your last ball drained. Let's see if your score holds!",
    },
    hop: {
      start: [
        "Pull back and let it fly!",
        "Ready? Launch the ball!",
        "Let's light up the lake!",
      ],
      launch: ["Wheee!", "There it goes!", "Up and around!"],
      skill: "Skill shot! Right in the lit lane!",
      lane: "Top lane!",
      mult: (n) => `L-A-K-E! Scores ×${n}!`,
      lock: (n) => `Ball locked! ${n} of 3.`,
      whirlOpen: "The Whirlpool is open: lock a ball in it!",
      multiball: "MULTIBALL! Keep them all up!",
      jackpot: "JACKPOT!",
      jpLit: "The jackpot is lit in the Whirlpool again!",
      rampBay: "Into Reed Bay!",
      rampLight: "Up to the lighthouse!",
      moonAll: "M-O-O-N! The kickback is lit!",
      kickback: "Kickback! Back you go!",
      saved: "Saved it! Have that one back.",
      drain: ["Oh no, down the drain!", "Splash… it got away.", "So close!"],
      lastBall: "Last ball. You can do it!",
      combo: (n) => `Combo ×${n}!`,
      bumper: ["Boing!", "Bonk!", "Pop pop!"],
      orbit: "All the way round!",
      newBall: (n, of) => `Ball ${n} of ${of}. Here we go!`,
      mission: (name) => `Mission complete: ${name}!`,
      next: (name) => `Next mission: ${name}.`,
      final: "Midnight Lake! The orbits, Reed Bay and the Whirlpool all score big. Make three!",
      finalAgain: "Midnight Lake starts again. Three big shots!",
      tips: [
        "Tip: hold a flipper up to catch the ball, then aim.",
        "Tip: light all four top lanes to raise the multiplier.",
        "Tip: knock down the three drop targets, then lock balls in the Whirlpool for multiball.",
        "Tip: spell M-O-O-N on the right to light the kickback.",
      ],
    },
    missions: [
      "Light L-A-K-E",
      "25 bounces in Reed Bay",
      "Lock 3 in the Whirlpool",
      "5 Lighthouse lanes",
      "Spell M-O-O-N",
      "Midnight Lake: 3 big shots",
    ],
    missionLabel: "Mission",
    teach: {
      hello:
        "Teach me is on: I'll show you what to shoot for and when to flip. Coached games don't count for best scores.",
      practice:
        "Coached game: it doesn't count for best scores or the leaderboard.",
      flip: "FLIP!",
      goal: (goal, side) =>
        ({
          jackpot: "The jackpot is lit in the Whirlpool: flip the {s} flipper when the ball reaches the lime dot.",
          relight: "Shoot an orbit or Reed Bay to relight the jackpot: flip the {s} flipper when the ball reaches the lime dot.",
          lock: "The Whirlpool is open, so lock a ball in it: flip the {s} flipper when the ball reaches the lime dot.",
          drops: "Knock down the drop targets to open the Whirlpool: flip the {s} flipper when the ball reaches the lime dot.",
          bay: "Shoot into Reed Bay: flip the {s} flipper when the ball reaches the lime dot.",
          light: "Shoot up the Lighthouse lane on the right: flip the {s} flipper when the ball reaches the lime dot.",
          moon: "Hit the M-O-O-N targets: flip the {s} flipper when the ball reaches the lime dot.",
          orbit: "Shoot up the left orbit, round the top: flip the {s} flipper when the ball reaches the lime dot.",
          lanes: "Go for the top lanes to light L-A-K-E: flip the {s} flipper when the ball reaches the lime dot.",
          final: "Midnight Lake: every orbit, Reed Bay and Whirlpool shot scores big. Flip the {s} flipper when the ball reaches the lime dot.",
        })[goal].replace("{s}", ["left", "right"][side]),
    },
    dmd: {
      ball: "BALL",
      skill: "SKILL SHOT",
      jackpot: "JACKPOT",
      multiball: "MULTIBALL",
      save: "BALL SAVED",
      combo: "COMBO",
      gameOver: "GAME OVER",
      launch: "PULL TO LAUNCH",
    },
  },
  es: {
    ball: "Bola",
    balls: "Bolas",
    coachTitle: "Pinball",
    help: "← → o Z / M: flippers · mantén Espacio para el lanzador · P pausa",
    helpTouch:
      "Toca izquierda o derecha para los flippers · arrastra abajo para lanzar",
    launchKeys: "Mantén Espacio y suelta para lanzar",
    launchTouch: "Arrastra abajo y suelta para lanzar",
    padPull: "tira para lanzar",
    pause: "Pausa",
    paused: "En pausa",
    resume: "Toca para jugar",
    over: "Fin de la partida",
    overBody: "¡Buenos golpes! ¿Otra bola?",
    stars: "Estrellas",
    jackpots: "Jackpots",
    bestCombo: "Mejor combo",
    daily: "Mesa del día",
    dailyDone:
      "Ya jugaste la mesa de hoy. Tu puntuación queda guardada. Practica en Medio.",
    race: {
      intro:
        "La misma mesa, la misma suerte, 3 minutos. ¡Gana la puntuación más alta!",
      help: "Flippers con ← → o tocando. Tu puntuación cuenta hasta que acabe el tiempo o caiga tu última bola.",
      waiting: "Cayó tu última bola. ¡A ver si tu puntuación aguanta!",
    },
    hop: {
      start: [
        "¡Tira y suelta!",
        "¿Listo? ¡Lanza la bola!",
        "¡Vamos a iluminar el lago!",
      ],
      launch: ["¡Yuju!", "¡Allá va!", "¡Arriba y a dar la vuelta!"],
      skill: "¡Tiro de habilidad! ¡Justo en el carril encendido!",
      lane: "¡Carril de arriba!",
      mult: (n) => `¡L-A-K-E! ¡Puntos ×${n}!`,
      lock: (n) => `¡Bola retenida! ${n} de 3.`,
      whirlOpen: "¡El Remolino está abierto: retén una bola dentro!",
      multiball: "¡MULTIBOLA! ¡Mantenlas todas en juego!",
      jackpot: "¡JACKPOT!",
      jpLit: "¡El jackpot vuelve a estar en el Remolino!",
      rampBay: "¡A la Bahía de Juncos!",
      rampLight: "¡Hasta el faro!",
      moonAll: "¡M-O-O-N! ¡Rebote encendido!",
      kickback: "¡Rebote! ¡De vuelta arriba!",
      saved: "¡Salvada! Aquí la tienes otra vez.",
      drain: ["¡Oh no, se coló!", "Splash… se escapó.", "¡Por poco!"],
      lastBall: "Última bola. ¡Tú puedes!",
      combo: (n) => `¡Combo ×${n}!`,
      bumper: ["¡Boing!", "¡Bonk!", "¡Pop pop!"],
      orbit: "¡La vuelta completa!",
      newBall: (n, of) => `Bola ${n} de ${of}. ¡Vamos!`,
      mission: (name) => `¡Misión cumplida: ${name}!`,
      next: (name) => `Siguiente misión: ${name}.`,
      final: "¡Lago de medianoche! Las órbitas, la Bahía de Juncos y el Remolino dan muchos puntos. ¡Consigue tres!",
      finalAgain: "El Lago de medianoche empieza de nuevo. ¡Tres tiros grandes!",
      tips: [
        "Consejo: mantén un flipper arriba para atrapar la bola y apuntar.",
        "Consejo: enciende los cuatro carriles de arriba para subir el multiplicador.",
        "Consejo: tumba las tres dianas abatibles y retén bolas en el Remolino para el multibola.",
        "Consejo: completa M-O-O-N a la derecha para encender el rebote.",
      ],
    },
    missions: [
      "Enciende L-A-K-E",
      "25 rebotes en la Bahía de Juncos",
      "Retén 3 en el Remolino",
      "5 carriles del faro",
      "Completa M-O-O-N",
      "Lago de medianoche: 3 tiros grandes",
    ],
    missionLabel: "Misión",
    teach: {
      hello:
        "Enséñame está activado: te mostraré a qué apuntar y cuándo golpear. Las partidas con ayuda no cuentan para el récord.",
      practice:
        "Partida con ayuda: no cuenta para el récord ni la clasificación.",
      flip: "¡YA!",
      goal: (goal, side) =>
        ({
          jackpot: "El jackpot está en el Remolino: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          relight: "Lanza a una órbita o a la Bahía de Juncos para volver a encender el jackpot: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          lock: "El Remolino está abierto, retén una bola dentro: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          drops: "Tumba las dianas abatibles para abrir el Remolino: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          bay: "Lanza a la Bahía de Juncos: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          light: "Lanza por el carril del faro, a la derecha: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          moon: "Golpea las dianas M-O-O-N: usa el flipper {s} cuando la bola llegue al punto verde.",
          orbit: "Haz que la bola dé la vuelta por arriba: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          lanes: "Ve a por los carriles de arriba para encender L-A-K-E: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          final: "Lago de medianoche: cada órbita, tiro a la Bahía de Juncos o al Remolino da muchos puntos. Golpea con el flipper {s} cuando la bola llegue al punto verde.",
        })[goal].replace("{s}", ["izquierdo", "derecho"][side]),
    },
    dmd: {
      ball: "BOLA",
      skill: "HABILIDAD",
      jackpot: "JACKPOT",
      multiball: "MULTIBOLA",
      save: "SALVADA",
      combo: "COMBO",
      gameOver: "FIN",
      launch: "TIRA PARA LANZAR",
    },
  },
  pt: {
    ball: "Bola",
    balls: "Bolas",
    coachTitle: "Pinball",
    help: "← → ou Z / M: flippers · segure Espaço para puxar o lançador · P pausa",
    helpTouch:
      "Toque à esquerda ou à direita para bater · arraste para baixo para lançar",
    launchKeys: "Segure Espaço e solte para lançar",
    launchTouch: "Arraste para baixo e solte para lançar",
    padPull: "puxe para lançar",
    pause: "Pausar",
    paused: "Pausado",
    resume: "Toque para jogar",
    over: "Fim de jogo",
    overBody: "Belas rebatidas! Mais uma bola?",
    stars: "Estrelas",
    jackpots: "Jackpots",
    bestCombo: "Melhor combo",
    daily: "Mesa do dia",
    dailyDone:
      "Você já jogou a mesa de hoje. Sua pontuação está guardada. Treine no Médio.",
    race: {
      intro: "Mesma mesa, mesma sorte, 3 minutos. Vence a maior pontuação!",
      help: "Bata com ← → ou tocando. A pontuação conta até o tempo acabar ou sua última bola cair.",
      waiting: "Sua última bola caiu. Vamos ver se a pontuação segura!",
    },
    hop: {
      start: [
        "Puxa e solta!",
        "Pronto? Lance a bola!",
        "Vamos iluminar o lago!",
      ],
      launch: ["Uhuuu!", "Lá vai ela!", "Sobe e dá a volta!"],
      skill: "Tiro de habilidade! Bem na pista acesa!",
      lane: "Pista de cima!",
      mult: (n) => `L-A-K-E! Pontos ×${n}!`,
      lock: (n) => `Bola presa! ${n} de 3.`,
      whirlOpen: "O Redemoinho está aberto: prenda uma bola nele!",
      multiball: "MULTIBOLA! Segure todas em jogo!",
      jackpot: "JACKPOT!",
      jpLit: "O jackpot voltou para o Redemoinho!",
      rampBay: "Para a Baía dos Juncos!",
      rampLight: "Até o farol!",
      moonAll: "M-O-O-N! Rebote aceso!",
      kickback: "Rebote! Volta pra cima!",
      saved: "Salvei! Toma a bola de volta.",
      drain: ["Ah não, caiu!", "Splash… escapou.", "Quase!"],
      lastBall: "Última bola. Você consegue!",
      combo: (n) => `Combo ×${n}!`,
      bumper: ["Boing!", "Bonk!", "Pop pop!"],
      orbit: "A volta completa!",
      newBall: (n, of) => `Bola ${n} de ${of}. Lá vamos nós!`,
      mission: (name) => `Missão cumprida: ${name}!`,
      next: (name) => `Próxima missão: ${name}.`,
      final: "Lago da meia-noite! As órbitas, a Baía dos Juncos e o Redemoinho valem muitos pontos. Acerte três!",
      finalAgain: "O Lago da meia-noite começa de novo. Três tiros grandes!",
      tips: [
        "Dica: segure um flipper erguido para prender a bola e mirar.",
        "Dica: acenda as quatro pistas do topo para subir o multiplicador.",
        "Dica: derrube os três alvos e prenda bolas no Redemoinho para o multibola.",
        "Dica: complete M-O-O-N à direita para acender o rebote.",
      ],
    },
    missions: [
      "Acenda L-A-K-E",
      "25 batidas na Baía dos Juncos",
      "Prenda 3 no Redemoinho",
      "5 pistas do farol",
      "Complete M-O-O-N",
      "Lago da meia-noite: 3 tiros grandes",
    ],
    missionLabel: "Missão",
    teach: {
      hello:
        "Me ensina está ligado: vou mostrar onde mirar e quando bater. Jogos com ajuda não contam para o recorde.",
      practice: "Jogo com ajuda: não conta para o recorde nem para o ranking.",
      flip: "JÁ!",
      goal: (goal, side) =>
        ({
          jackpot: "O jackpot está no Redemoinho: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          relight: "Acerte uma órbita ou a Baía dos Juncos para reacender o jackpot: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          lock: "O Redemoinho está aberto, prenda uma bola nele: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          drops: "Derrube os alvos para abrir o Redemoinho: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          bay: "Acerte a Baía dos Juncos: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          light: "Acerte a pista do farol, à direita: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          moon: "Acerte os alvos M-O-O-N: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          orbit: "Faça a bola dar a volta por cima: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          lanes: "Mire nas pistas do topo para acender L-A-K-E: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          final: "Lago da meia-noite: cada órbita, tiro na Baía dos Juncos ou no Redemoinho vale muito. Bata com o flipper {s} quando a bola chegar ao ponto verde.",
        })[goal].replace("{s}", ["esquerdo", "direito"][side]),
    },
    dmd: {
      ball: "BOLA",
      skill: "HABILIDADE",
      jackpot: "JACKPOT",
      multiball: "MULTIBOLA",
      save: "SALVA",
      combo: "COMBO",
      gameOver: "FIM",
      launch: "PUXE PARA LANCAR",
    },
  },
  tr: {
    ball: "Top",
    balls: "Toplar",
    coachTitle: "Pinball",
    help: "← → ya da Z / M: paletler · fırlatıcı için Boşluk'u basılı tut · P duraklatır",
    helpTouch:
      "Palet için sola ya da sağa dokun · fırlatmak için aşağı sürükle",
    launchKeys: "Boşluk'u basılı tut, bırakınca fırlar",
    launchTouch: "Aşağı sürükle, bırakınca fırlar",
    padPull: "çek ve bırak",
    pause: "Duraklat",
    paused: "Duraklatıldı",
    resume: "Oynamak için dokun",
    over: "Oyun bitti",
    overBody: "Güzel vuruşlar! Bir top daha?",
    stars: "Yıldız",
    jackpots: "Jackpot",
    bestCombo: "En iyi kombo",
    daily: "Günün masası",
    dailyDone:
      "Bugünün masasını oynadın. Puanın kayıtlı. Pratik için Orta'yı dene.",
    race: {
      intro: "Aynı masa, aynı şans, 3 dakika. En yüksek puan kazanır!",
      help: "← → ile ya da dokunarak vur. Puanın süre bitene ya da son topun düşene kadar sayılır.",
      waiting: "Son topun düştü. Bakalım puanın yeterli mi!",
    },
    hop: {
      start: [
        "Geri çek ve bırak!",
        "Hazır mısın? Topu fırlat!",
        "Hadi gölü aydınlatalım!",
      ],
      launch: ["Vuhuu!", "İşte gidiyor!", "Yukarı ve etrafından!"],
      skill: "Beceri atışı! Tam yanan şeritte!",
      lane: "Üst şerit!",
      mult: (n) => `L-A-K-E! Puanlar ×${n}!`,
      lock: (n) => `Top kilitlendi! 3'te ${n}.`,
      whirlOpen: "Girdap açık: içine bir top kilitle!",
      multiball: "ÇOKLU TOP! Hepsini oyunda tut!",
      jackpot: "JACKPOT!",
      jpLit: "Jackpot yine Girdap'ta yanıyor!",
      rampBay: "Sazlık Koyu'na!",
      rampLight: "Deniz fenerine kadar!",
      moonAll: "M-O-O-N! Geri tepme yandı!",
      kickback: "Geri tepme! Yukarı dön!",
      saved: "Kurtardım! Al bakalım tekrar.",
      drain: ["Eyvah, kaçtı!", "Şap… gitti.", "Az kalsın!"],
      lastBall: "Son top. Yapabilirsin!",
      combo: (n) => `Kombo ×${n}!`,
      bumper: ["Boing!", "Bonk!", "Pıt pıt!"],
      orbit: "Tam tur!",
      newBall: (n, of) => `${of} toptan ${n}. top. Hadi bakalım!`,
      mission: (name) => `Görev tamam: ${name}!`,
      next: (name) => `Sıradaki görev: ${name}.`,
      final: "Gece Yarısı Gölü! Yörüngeler, Sazlık Koyu ve Girdap çok puan veriyor. Üç tane yap!",
      finalAgain: "Gece Yarısı Gölü yeniden başlıyor. Üç büyük atış!",
      tips: [
        "İpucu: topu yakalamak için bir flipper'ı yukarıda tut, sonra nişan al.",
        "İpucu: çarpanı artırmak için üstteki dört şeridi de yak.",
        "İpucu: üç düşen hedefi devir, sonra çoklu top için Girdap'a top kilitle.",
        "İpucu: geri tepmeyi yakmak için sağdaki M-O-O-N hedeflerini tamamla.",
      ],
    },
    missions: [
      "L-A-K-E'yi yak",
      "Sazlık Koyu'nda 25 sekme",
      "Girdap'a 3 top kilitle",
      "5 kez fener şeridi",
      "M-O-O-N'u tamamla",
      "Gece Yarısı Gölü: 3 büyük atış",
    ],
    missionLabel: "Görev",
    teach: {
      hello:
        "Öğret açık: neye nişan alacağını ve ne zaman vuracağını göstereceğim. Yardımlı oyunlar rekora sayılmaz.",
      practice: "Yardımlı oyun: rekora ve sıralamaya sayılmaz.",
      flip: "VUR!",
      goal: (goal, side) =>
        ({
          jackpot: "Jackpot Girdap'ta yanıyor: top yeşil noktaya gelince {s} flipper'a bas.",
          relight: "Jackpot'u yeniden yakmak için bir yörüngeye ya da Sazlık Koyu'na at: top yeşil noktaya gelince {s} flipper'a bas.",
          lock: "Girdap açık, içine bir top kilitle: top yeşil noktaya gelince {s} flipper'a bas.",
          drops: "Girdap'ı açmak için düşen hedefleri devir: top yeşil noktaya gelince {s} flipper'a bas.",
          bay: "Sazlık Koyu'na at: top yeşil noktaya gelince {s} flipper'a bas.",
          light: "Sağdaki fener şeridine at: top yeşil noktaya gelince {s} flipper'a bas.",
          moon: "M-O-O-N hedeflerini vur: top yeşil noktaya gelince {s} flipper'a bas.",
          orbit: "Topu yukarıdan tam tur attır: top yeşil noktaya gelince {s} flipper'a bas.",
          lanes: "L-A-K-E'yi yakmak için üst şeritlere git: top yeşil noktaya gelince {s} flipper'a bas.",
          final: "Gece Yarısı Gölü: her yörünge, Sazlık Koyu ve Girdap atışı çok puan veriyor. Top yeşil noktaya gelince {s} flipper'a bas.",
        })[goal].replace("{s}", ["sol", "sağ"][side]),
    },
    dmd: {
      ball: "TOP",
      skill: "USTALIK",
      jackpot: "JACKPOT",
      multiball: "COKLU TOP",
      save: "KURTARILDI",
      combo: "KOMBO",
      gameOver: "OYUN BITTI",
      launch: "CEK VE BIRAK",
    },
  },
  fr: {
    ball: "Bille",
    balls: "Billes",
    coachTitle: "Flipper",
    help: "← → ou Z / M : flips · maintenez Espace pour le lanceur · P pour la pause",
    helpTouch:
      "Touchez à gauche ou à droite pour les flips · glissez vers le bas pour lancer",
    launchKeys: "Maintenez Espace, relâchez pour lancer",
    launchTouch: "Glissez vers le bas, lâchez pour lancer",
    padPull: "tirez pour lancer",
    pause: "Pause",
    paused: "Pause",
    resume: "Touchez pour jouer",
    over: "Partie terminée",
    overBody: "Beaux coups de flip ! Une autre bille ?",
    stars: "Étoiles",
    jackpots: "Jackpots",
    bestCombo: "Meilleur combo",
    daily: "Table du jour",
    dailyDone:
      "Vous avez joué la table du jour. Votre score est enregistré. Entraînez-vous en Moyen.",
    race: {
      intro: "Même table, même chance, 3 minutes. Le meilleur score gagne !",
      help: "Flips avec ← → ou en touchant. Le score compte jusqu'à la fin du temps ou de votre dernière bille.",
      waiting: "Votre dernière bille est tombée. Votre score va-t-il tenir ?",
    },
    hop: {
      start: [
        "Tirez et lâchez !",
        "Prêt ? Lancez la bille !",
        "On illumine le lac !",
      ],
      launch: ["Youpi !", "Et c'est parti !", "Ça monte et ça tourne !"],
      skill: "Tir d'adresse ! Pile dans le couloir allumé !",
      lane: "Couloir du haut !",
      mult: (n) => `L-A-K-E ! Points ×${n} !`,
      lock: (n) => `Bille bloquée ! ${n} sur 3.`,
      whirlOpen: "Le Tourbillon est ouvert : bloquez-y une bille !",
      multiball: "MULTIBILLE ! Gardez-les toutes en jeu !",
      jackpot: "JACKPOT !",
      jpLit: "Le jackpot est de nouveau allumé dans le Tourbillon !",
      rampBay: "Direction la Baie des Roseaux !",
      rampLight: "Jusqu'au phare !",
      moonAll: "M-O-O-N ! Le kickback est allumé !",
      kickback: "Kickback ! On remonte !",
      saved: "Sauvée ! Je vous la rends.",
      drain: ["Oh non, perdue !", "Plouf… elle s'est échappée.", "Presque !"],
      lastBall: "Dernière bille. Vous pouvez le faire !",
      combo: (n) => `Combo ×${n} !`,
      bumper: ["Boing !", "Bonk !", "Pop pop !"],
      orbit: "Le grand tour !",
      newBall: (n, of) => `Bille ${n} sur ${of}. C'est parti !`,
      mission: (name) => `Mission accomplie : ${name} !`,
      next: (name) => `Mission suivante : ${name}.`,
      final: "Lac de minuit ! Les orbites, la Baie des Roseaux et le Tourbillon rapportent gros. Réussissez-en trois !",
      finalAgain: "Le Lac de minuit recommence. Trois gros tirs !",
      tips: [
        "Astuce : gardez un flipper levé pour bloquer la bille, puis visez.",
        "Astuce : allumez les quatre couloirs du haut pour augmenter le multiplicateur.",
        "Astuce : faites tomber les trois cibles, puis bloquez des billes dans le Tourbillon pour la multibille.",
        "Astuce : complétez M-O-O-N à droite pour allumer le kickback.",
      ],
    },
    missions: [
      "Allumer L-A-K-E",
      "25 rebonds dans la Baie des Roseaux",
      "Bloquer 3 billes dans le Tourbillon",
      "5 couloirs du phare",
      "Compléter M-O-O-N",
      "Lac de minuit : 3 gros tirs",
    ],
    missionLabel: "Mission",
    teach: {
      hello:
        "Apprends-moi est activé : je vous montre quoi viser et quand flipper. Les parties aidées ne comptent pas pour le record.",
      practice:
        "Partie aidée : elle ne compte ni pour le record ni pour le classement.",
      flip: "FLIP !",
      goal: (goal, side) =>
        ({
          jackpot: "Le jackpot est dans le Tourbillon : actionnez le flipper {s} quand la bille arrive sur le point vert.",
          relight: "Visez une orbite ou la Baie des Roseaux pour rallumer le jackpot : actionnez le flipper {s} quand la bille arrive sur le point vert.",
          lock: "Le Tourbillon est ouvert, bloquez-y une bille : actionnez le flipper {s} quand la bille arrive sur le point vert.",
          drops: "Faites tomber les cibles pour ouvrir le Tourbillon : actionnez le flipper {s} quand la bille arrive sur le point vert.",
          bay: "Visez la Baie des Roseaux : actionnez le flipper {s} quand la bille arrive sur le point vert.",
          light: "Visez le couloir du phare, à droite : actionnez le flipper {s} quand la bille arrive sur le point vert.",
          moon: "Touchez les cibles M-O-O-N : actionnez le flipper {s} quand la bille arrive sur le point vert.",
          orbit: "Faites faire le tour du haut à la bille : actionnez le flipper {s} quand la bille arrive sur le point vert.",
          lanes: "Visez les couloirs du haut pour allumer L-A-K-E : actionnez le flipper {s} quand la bille arrive sur le point vert.",
          final: "Lac de minuit : chaque orbite, tir dans la Baie des Roseaux ou dans le Tourbillon rapporte gros. Actionnez le flipper {s} quand la bille arrive sur le point vert.",
        })[goal].replace("{s}", ["gauche", "droit"][side]),
    },
    dmd: {
      ball: "BILLE",
      skill: "TIR D ADRESSE",
      jackpot: "JACKPOT",
      multiball: "MULTIBILLE",
      save: "SAUVEE",
      combo: "COMBO",
      gameOver: "FIN",
      launch: "TIREZ POUR LANCER",
    },
  },
  de: {
    ball: "Kugel",
    balls: "Kugeln",
    coachTitle: "Flipper",
    help: "← → oder Z / M: Flipper · Leertaste halten für den Abzug · P pausiert",
    helpTouch:
      "Links oder rechts tippen zum Flippen · nach unten ziehen zum Abschießen",
    launchKeys: "Leertaste halten, loslassen zum Abschießen",
    launchTouch: "Nach unten ziehen, loslassen zum Abschießen",
    padPull: "ziehen zum Abschießen",
    pause: "Pause",
    paused: "Pause",
    resume: "Tippen zum Spielen",
    over: "Spiel vorbei",
    overBody: "Schön geflippert! Noch eine Kugel?",
    stars: "Sterne",
    jackpots: "Jackpots",
    bestCombo: "Bester Combo",
    daily: "Tisch des Tages",
    dailyDone:
      "Du hast den Tisch von heute gespielt. Dein Punktestand zählt. Übe auf Mittel.",
    race: {
      intro:
        "Gleicher Tisch, gleiches Glück, 3 Minuten. Die meisten Punkte gewinnen!",
      help: "Flippen mit ← → oder per Tippen. Punkte zählen, bis die Zeit um ist oder deine letzte Kugel durchfällt.",
      waiting:
        "Deine letzte Kugel ist durch. Mal sehen, ob deine Punkte reichen!",
    },
    hop: {
      start: [
        "Zurückziehen und loslassen!",
        "Bereit? Schieß die Kugel ab!",
        "Lass uns den See zum Leuchten bringen!",
      ],
      launch: ["Juhu!", "Und los!", "Hoch und einmal rum!"],
      skill: "Skill Shot! Genau in die leuchtende Bahn!",
      lane: "Obere Bahn!",
      mult: (n) => `L-A-K-E! Punkte ×${n}!`,
      lock: (n) => `Kugel gefangen! ${n} von 3.`,
      whirlOpen: "Der Strudel ist offen: Fang dort eine Kugel!",
      multiball: "MULTIBALL! Halt sie alle im Spiel!",
      jackpot: "JACKPOT!",
      jpLit: "Der Jackpot leuchtet wieder im Strudel!",
      rampBay: "Ab in die Schilfbucht!",
      rampLight: "Hoch zum Leuchtturm!",
      moonAll: "M-O-O-N! Der Kickback leuchtet!",
      kickback: "Kickback! Wieder hoch mit dir!",
      saved: "Gerettet! Hier hast du sie zurück.",
      drain: ["Oh nein, weg ist sie!", "Platsch… entwischt.", "Knapp daneben!"],
      lastBall: "Letzte Kugel. Du schaffst das!",
      combo: (n) => `Combo ×${n}!`,
      bumper: ["Boing!", "Bonk!", "Plopp plopp!"],
      orbit: "Einmal ganz rum!",
      newBall: (n, of) => `Kugel ${n} von ${of}. Los geht's!`,
      mission: (name) => `Mission geschafft: ${name}!`,
      next: (name) => `Nächste Mission: ${name}.`,
      final: "Mitternachtssee! Die Orbits, die Schilfbucht und der Strudel bringen viele Punkte. Schaff drei!",
      finalAgain: "Der Mitternachtssee beginnt von vorn. Drei große Treffer!",
      tips: [
        "Tipp: Halt einen Flipper oben, um die Kugel zu fangen, und ziel dann.",
        "Tipp: Lass alle vier oberen Bahnen leuchten, um den Multiplikator zu erhöhen.",
        "Tipp: Wirf die drei Fallziele um und fang dann Kugeln im Strudel für den Multiball.",
        "Tipp: Mach M-O-O-N rechts komplett, damit der Kickback leuchtet.",
      ],
    },
    missions: [
      "L-A-K-E leuchten lassen",
      "25 Treffer in der Schilfbucht",
      "3 Kugeln im Strudel fangen",
      "5-mal Leuchtturm-Bahn",
      "M-O-O-N komplett",
      "Mitternachtssee: 3 große Treffer",
    ],
    missionLabel: "Mission",
    teach: {
      hello:
        "Zeig's mir ist an: Ich zeige dir, worauf du zielst und wann du flipperst. Angeleitete Spiele zählen nicht für den Rekord.",
      practice:
        "Angeleitetes Spiel: zählt nicht für den Rekord oder die Bestenliste.",
      flip: "JETZT!",
      goal: (goal, side) =>
        ({
          jackpot: "Der Jackpot leuchtet im Strudel: Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          relight: "Triff einen Orbit oder die Schilfbucht, damit der Jackpot wieder leuchtet: Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          lock: "Der Strudel ist offen, fang dort eine Kugel: Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          drops: "Wirf die Fallziele um, damit der Strudel aufgeht: Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          bay: "Triff die Schilfbucht: Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          light: "Triff die Leuchtturm-Bahn rechts: Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          moon: "Triff die M-O-O-N-Ziele: Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          orbit: "Schick die Kugel oben einmal rum: Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          lanes: "Ziel auf die oberen Bahnen, damit L-A-K-E leuchtet: Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          final: "Mitternachtssee: Jeder Orbit, Schilfbucht- oder Strudel-Treffer bringt viele Punkte. Drück den {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
        })[goal].replace("{s}", ["linken", "rechten"][side]),
    },
    dmd: {
      ball: "KUGEL",
      skill: "SKILL SHOT",
      jackpot: "JACKPOT",
      multiball: "MULTIBALL",
      save: "GERETTET",
      combo: "COMBO",
      gameOver: "SPIEL AUS",
      launch: "ZIEHEN ZUM START",
    },
  },
  it: {
    ball: "Pallina",
    balls: "Palline",
    coachTitle: "Flipper",
    help: "← → oppure Z / M per i flipper · tieni premuto Spazio per tirare la molla · P per la pausa",
    helpTouch: "Tocca a sinistra o a destra per i flipper · trascina in basso per lanciare",
    launchKeys: "Tieni premuto Spazio, rilascia per lanciare",
    launchTouch: "Trascina in basso, rilascia per lanciare",
    padPull: "tira per lanciare",
    pause: "Pausa",
    paused: "In pausa",
    resume: "Tocca per giocare",
    over: "Partita finita",
    overBody: "Che flipper! Ancora una pallina?",
    stars: "Stelle",
    jackpots: "Jackpot",
    bestCombo: "Combo migliore",
    daily: "Tavolo del giorno",
    dailyDone:
      "Hai già giocato il tavolo di oggi. Il tuo punteggio resta. Prova Medio per allenarti.",
    race: {
      intro: "Stesso tavolo, stessa fortuna, 3 minuti. Vince chi fa più punti!",
      help: "Usa i flipper con ← → o toccando lo schermo. Il tuo punteggio conta finché il tempo non scade o la tua ultima pallina non cade.",
      waiting: "La tua ultima pallina è caduta. Vediamo se il tuo punteggio regge!",
    },
    hop: {
      start: [
        "Tira indietro e lascia andare!",
        "Pronto? Lancia la pallina!",
        "Accendiamo il lago!",
      ],
      launch: ["Wheee!", "Eccola che parte!", "Su e giù per il tavolo!"],
      skill: "Colpo d’abilità! Dritto nella corsia illuminata!",
      lane: "Corsia in alto!",
      mult: (n) => `L-A-K-E! Punti ×${n}!`,
      lock: (n) => `Pallina bloccata! ${n} su 3.`,
      whirlOpen: "Il Vortice è aperto: bloccaci dentro una pallina!",
      multiball: "MULTIBALL! Tienile tutte in gioco!",
      jackpot: "JACKPOT!",
      jpLit: "Il jackpot è di nuovo acceso nel Vortice!",
      rampBay: "Dentro la Baia delle Canne!",
      rampLight: "Su fino al faro!",
      moonAll: "M-O-O-N! Il kickback è acceso!",
      kickback: "Kickback! Si riparte!",
      saved: "Salvata! Eccola di nuovo.",
      drain: ["Oh no, è caduta!", "Splash… è sfuggita.", "Quasi!"],
      lastBall: "Ultima pallina. Ce la puoi fare!",
      combo: (n) => `Combo ×${n}!`,
      bumper: ["Boing!", "Bonk!", "Pop pop!"],
      orbit: "Giro completo!",
      newBall: (n, of) => `Pallina ${n} di ${of}. Si parte!`,
      mission: (name) => `Missione compiuta: ${name}!`,
      next: (name) => `Prossima missione: ${name}.`,
      final: "Lago di Mezzanotte! Le orbite, la Baia delle Canne e il Vortice fanno punti a palate. Mettine a segno tre!",
      finalAgain: "Il Lago di Mezzanotte ricomincia. Tre colpi grossi!",
      tips: [
        "Consiglio: tieni alzato un flipper per fermare la pallina, poi prendi la mira.",
        "Consiglio: accendi tutte e quattro le corsie in alto per far salire il moltiplicatore.",
        "Consiglio: abbatti i tre bersagli, poi blocca le palline nel Vortice per il multiball.",
        "Consiglio: forma M-O-O-N sulla destra per accendere il kickback.",
      ],
    },
    missions: [
      "Accendi L-A-K-E",
      "25 rimbalzi nella Baia delle Canne",
      "Blocca 3 palline nel Vortice",
      "5 corsie del Faro",
      "Forma M-O-O-N",
      "Lago di Mezzanotte: 3 colpi grossi",
    ],
    missionLabel: "Missione",
    teach: {
      hello:
        "Insegnami è attivo: ti mostro dove tirare e quando usare i flipper. Le partite con guida non contano per i record.",
      practice:
        "Partita con guida: non conta per i record né per la classifica.",
      flip: "FLIPPER!",
      goal: (goal, side) =>
        ({
          jackpot: "Il jackpot è acceso nel Vortice: premi il flipper {s} quando la pallina arriva al punto verde lime.",
          relight: "Tira in un’orbita o nella Baia delle Canne per riaccendere il jackpot: premi il flipper {s} quando la pallina arriva al punto verde lime.",
          lock: "Il Vortice è aperto, quindi bloccaci dentro una pallina: premi il flipper {s} quando la pallina arriva al punto verde lime.",
          drops: "Abbatti i bersagli per aprire il Vortice: premi il flipper {s} quando la pallina arriva al punto verde lime.",
          bay: "Tira dentro la Baia delle Canne: premi il flipper {s} quando la pallina arriva al punto verde lime.",
          light: "Tira nella corsia del Faro a destra: premi il flipper {s} quando la pallina arriva al punto verde lime.",
          moon: "Colpisci i bersagli M-O-O-N: premi il flipper {s} quando la pallina arriva al punto verde lime.",
          orbit: "Tira nell’orbita di sinistra, su per il giro in alto: premi il flipper {s} quando la pallina arriva al punto verde lime.",
          lanes: "Punta alle corsie in alto per accendere L-A-K-E: premi il flipper {s} quando la pallina arriva al punto verde lime.",
          final: "Lago di Mezzanotte: ogni tiro in orbita, nella Baia delle Canne e nel Vortice fa punti a palate. Premi il flipper {s} quando la pallina arriva al punto verde lime.",
        })[goal].replace("{s}", ["sinistro", "destro"][side]),
    },
    dmd: {
      ball: "PALLINA",
      skill: "COLPO D’ABILITÀ",
      jackpot: "JACKPOT",
      multiball: "MULTIBALL",
      save: "PALLINA SALVATA",
      combo: "COMBO",
      gameOver: "PARTITA FINITA",
      launch: "TIRA PER LANCIARE",
    },
  },
  pl: {
    ball: "Kulka",
    balls: "Kulki",
    coachTitle: "Flipper",
    help: "← → lub Z / M – łapki · przytrzymaj spację, by naciągnąć sprężynę · P – pauza",
    helpTouch: "Dotknij lewej lub prawej strony, by odbić · przeciągnij w dół, by wystrzelić",
    launchKeys: "Przytrzymaj spację i puść, by wystrzelić",
    launchTouch: "Przeciągnij w dół i puść, by wystrzelić",
    padPull: "pociągnij, by wystrzelić",
    pause: "Pauza",
    paused: "Pauza",
    resume: "Dotknij, by grać",
    over: "Koniec gry",
    overBody: "Świetnie odbijasz! Jeszcze jedna kulka?",
    stars: "Gwiazdki",
    jackpots: "Jackpoty",
    bestCombo: "Najlepsze combo",
    daily: "Stół dnia",
    dailyDone:
      "Dzisiejszy stół już zagrany. Twój wynik zostaje. Na trening wypróbuj poziom Średni.",
    race: {
      intro: "Ten sam stół, to samo szczęście, 3 minuty. Wygrywa najwyższy wynik!",
      help: "Odbijaj strzałkami ← → albo dotykiem. Wynik liczy się, aż skończy się czas albo spadnie ostatnia kulka.",
      waiting: "Twoja ostatnia kulka spadła. Zobaczmy, czy wynik się utrzyma!",
    },
    hop: {
      start: [
        "Naciągnij i niech leci!",
        "Wszystko gotowe? Wystrzel kulkę!",
        "Rozświetlmy jezioro!",
      ],
      launch: ["Hurra!", "Poleciała!", "W górę i dookoła!"],
      skill: "Skill shot! Prosto w podświetlony tor!",
      lane: "Górny tor!",
      mult: (n) => `L-A-K-E! Punkty ×${n}!`,
      lock: (n) => `Kulka zablokowana! ${n} z 3.`,
      whirlOpen: "Wir jest otwarty: zablokuj w nim kulkę!",
      multiball: "MULTIBALL! Utrzymaj wszystkie w grze!",
      jackpot: "JACKPOT!",
      jpLit: "Jackpot znów świeci w Wirze!",
      rampBay: "Do Zatoki Trzcin!",
      rampLight: "W górę do latarni!",
      moonAll: "M-O-O-N! Kickback podświetlony!",
      kickback: "Kickback! Wracasz do gry!",
      saved: "Uratowana! Oddajemy ci ją.",
      drain: ["O nie, wpadła w ściek!", "Plusk… uciekła.", "Tak blisko!"],
      lastBall: "Ostatnia kulka. Dasz radę!",
      combo: (n) => `Combo ×${n}!`,
      bumper: ["Bum!", "Bonk!", "Pyk pyk!"],
      orbit: "Całe okrążenie!",
      newBall: (n, of) => `Kulka ${n} z ${of}. Jedziemy!`,
      mission: (name) => `Misja zaliczona: ${name}!`,
      next: (name) => `Następna misja: ${name}.`,
      final: "Północne Jezioro! Orbity, Zatoka Trzcin i Wir dają mnóstwo punktów. Trafij trzy razy!",
      finalAgain: "Północne Jezioro zaczyna się od nowa. Trzy mocne strzały!",
      tips: [
        "Wskazówka: przytrzymaj łapkę w górze, by złapać kulkę, a potem celuj.",
        "Wskazówka: podświetl wszystkie cztery górne tory, by zwiększyć mnożnik.",
        "Wskazówka: zbij trzy tarcze, potem blokuj kulki w Wirze, by uruchomić multiball.",
        "Wskazówka: ułóż M-O-O-N po prawej, by podświetlić kickback.",
      ],
    },
    missions: [
      "Podświetl L-A-K-E",
      "25 odbić w Zatoce Trzcin",
      "Zablokuj 3 w Wirze",
      "5 torów latarni",
      "Ułóż M-O-O-N",
      "Północne Jezioro: 3 mocne strzały",
    ],
    missionLabel: "Misja",
    teach: {
      hello:
        "Tryb nauki włączony: pokażę ci, w co celować i kiedy odbijać. Gry z trenerem nie liczą się do rekordów.",
      practice:
        "Gra z trenerem: nie liczy się do rekordów ani rankingu.",
      flip: "ODBIJ!",
      goal: (goal, side) =>
        ({
          jackpot: "Jackpot świeci w Wirze: odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
          relight: "Trafij w orbitę albo Zatokę Trzcin, by znów podświetlić jackpot: odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
          lock: "Wir jest otwarty, więc zablokuj w nim kulkę: odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
          drops: "Zbij tarcze, by otworzyć Wir: odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
          bay: "Strzel do Zatoki Trzcin: odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
          light: "Strzel w tor latarni po prawej: odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
          moon: "Trafiaj w tarcze M-O-O-N: odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
          orbit: "Strzel w lewą orbitę, dookoła góry: odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
          lanes: "Celuj w górne tory, by podświetlić L-A-K-E: odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
          final: "Północne Jezioro: każdy strzał w orbitę, Zatokę Trzcin i Wir daje mnóstwo punktów. Odbij {s} łapką, gdy kulka dotrze do limonkowej kropki.",
        })[goal].replace("{s}", ["lewą", "prawą"][side]),
    },
    dmd: {
      ball: "KULKA",
      skill: "SKILL SHOT",
      jackpot: "JACKPOT",
      multiball: "MULTIBALL",
      save: "KULKA URATOWANA",
      combo: "COMBO",
      gameOver: "KONIEC GRY",
      launch: "POCIĄGNIJ, BY WYSTRZELIĆ",
    },
  },
};
