import type { Locale } from "@/lib/i18n";
import type { Goal } from "./teach";

export type PinballStrings = {
  ball: string;
  balls: string;
  /** The first-time card, desktop and phone. */
  coachTitle: string;
  coach: string[];
  help: string;
  helpTouch: string;
  launchKeys: string;
  launchTouch: string;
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
    hopAll: string;
    mbLit: string;
    multiball: string;
    jackpot: string;
    jpLit: string;
    drops: string;
    kickback: string;
    saved: string;
    drain: string[];
    lastBall: string;
    combo: (n: number) => string;
    bumper: string[];
    orbit: string;
    newBall: (n: number, of: number) => string;
    /** Hops' advice after a lost ball. */
    tips: string[];
  };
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
    coach: [
      "Pull the plunger to launch: drag down and let go, or hold Space and release.",
      "Tap the left or right half of the table to flip (or ← → / Z M on a keyboard).",
      "Hit the lotus bumpers, roll through the three lily lanes and knock down the lily pads.",
      "Light H-O-P, then sink the ball in Hops' log for multiball. Don't let it drain!",
    ],
    help: "← → or Z / M flip · hold Space to pull the plunger · P pauses",
    helpTouch: "Tap left or right to flip · drag down to launch",
    launchKeys: "Hold Space, let go to launch",
    launchTouch: "Drag down, let go to launch",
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
        "Ribbit! Pull back and let it fly!",
        "Ready? Launch the ball!",
        "Let's light up the lake!",
      ],
      launch: ["Wheee!", "There it goes!", "Up and around!"],
      skill: "Skill shot! Right in the lit lane!",
      lane: "Lily lane!",
      mult: (n) => `All three lanes! Scores ×${n}!`,
      hopAll: "H-O-P! That's my name!",
      mbLit: "Multiball is lit! Shoot my log!",
      multiball: "MULTIBALL! Keep them all up!",
      jackpot: "JACKPOT!",
      jpLit: "Jackpot's lit in my log again!",
      drops: "All the lily pads down!",
      kickback: "Kickback! Back you go!",
      saved: "Saved it! Have that one back.",
      drain: ["Oh no, down the drain!", "Splash… it got away.", "So close!"],
      lastBall: "Last ball. You can do it!",
      combo: (n) => `Combo ×${n}!`,
      bumper: ["Boing!", "Bonk!", "Pop pop!"],
      orbit: "Round the lake!",
      newBall: (n, of) => `Ball ${n} of ${of}. Here we go!`,
      tips: [
        "Tip: hold a flipper up to catch the ball, then aim.",
        "Tip: light all three top lanes to raise the multiplier.",
        "Tip: hit H, O and P, then shoot my log for multiball!",
        "Tip: knock down all four lily pads to light the kickbacks.",
      ],
    },
    teach: {
      hello:
        "Teach me is on: I'll show you what to shoot for and when to flip. Coached games don't count for best scores.",
      practice:
        "Coached game: it doesn't count for best scores or the leaderboard.",
      flip: "FLIP!",
      goal: (goal, side) =>
        ({
          drops:
            "Knock down the lily pads to light the kickbacks: flip the {s} flipper when the ball reaches the lime dot.",
          lanes:
            "Go for the top lanes to raise your multiplier: flip the {s} flipper when the ball reaches the lime dot.",
          hop: "Hit the H-O-P targets to light multiball: flip the {s} flipper when the ball reaches the lime dot.",
          mb: "Multiball is lit, so shoot my log: flip the {s} flipper when the ball reaches the lime dot.",
          jackpot:
            "The jackpot is lit in my log: flip the {s} flipper when the ball reaches the lime dot.",
          orbit:
            "Shoot an orbit to relight the jackpot: flip the {s} flipper when the ball reaches the lime dot.",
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
    coach: [
      "Tira del lanzador: arrastra hacia abajo y suelta, o mantén Espacio y suelta.",
      "Toca la mitad izquierda o derecha de la mesa para mover los flippers (o ← → / Z M).",
      "Golpea los bumpers de loto, pasa por los tres carriles de nenúfar y tumba los nenúfares.",
      "Enciende H-O-P y mete la bola en el tronco de Hops para el multibola. ¡Que no se escape!",
    ],
    help: "← → o Z / M: flippers · mantén Espacio para el lanzador · P pausa",
    helpTouch:
      "Toca izquierda o derecha para los flippers · arrastra abajo para lanzar",
    launchKeys: "Mantén Espacio y suelta para lanzar",
    launchTouch: "Arrastra abajo y suelta para lanzar",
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
        "¡Croac! ¡Tira y suelta!",
        "¿Listo? ¡Lanza la bola!",
        "¡Vamos a iluminar el lago!",
      ],
      launch: ["¡Yuju!", "¡Allá va!", "¡Arriba y a dar la vuelta!"],
      skill: "¡Tiro de habilidad! ¡Justo en el carril encendido!",
      lane: "¡Carril de nenúfar!",
      mult: (n) => `¡Los tres carriles! ¡Puntos ×${n}!`,
      hopAll: "¡H-O-P! ¡Ese soy yo!",
      mbLit: "¡Multibola encendido! ¡Apunta a mi tronco!",
      multiball: "¡MULTIBOLA! ¡Mantenlas todas arriba!",
      jackpot: "¡JACKPOT!",
      jpLit: "¡El jackpot vuelve a estar en mi tronco!",
      drops: "¡Todos los nenúfares abajo!",
      kickback: "¡Rebote! ¡De vuelta arriba!",
      saved: "¡Salvada! Aquí la tienes otra vez.",
      drain: ["¡Oh no, se coló!", "Splash… se escapó.", "¡Por poco!"],
      lastBall: "Última bola. ¡Tú puedes!",
      combo: (n) => `¡Combo ×${n}!`,
      bumper: ["¡Boing!", "¡Bonk!", "¡Pop pop!"],
      orbit: "¡Vuelta al lago!",
      newBall: (n, of) => `Bola ${n} de ${of}. ¡Vamos!`,
      tips: [
        "Consejo: mantén un flipper arriba para atrapar la bola y apuntar.",
        "Consejo: enciende los tres carriles de arriba para subir el multiplicador.",
        "Consejo: golpea H, O y P y mete la bola en mi tronco para el multibola.",
        "Consejo: tumba los cuatro nenúfares para encender los rebotes.",
      ],
    },
    teach: {
      hello:
        "Enséñame está activado: te mostraré a qué apuntar y cuándo golpear. Las partidas con ayuda no cuentan para el récord.",
      practice:
        "Partida con ayuda: no cuenta para el récord ni la clasificación.",
      flip: "¡YA!",
      goal: (goal, side) =>
        ({
          drops:
            "Tumba los nenúfares para encender los rebotes: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          lanes:
            "Ve a por los carriles de arriba para subir el multiplicador: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          hop: "Golpea los blancos H-O-P para encender el multibola: usa el flipper {s} cuando la bola llegue al punto verde.",
          mb: "El multibola está encendido, apunta a mi tronco: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          jackpot:
            "El jackpot está en mi tronco: golpea con el flipper {s} cuando la bola llegue al punto verde.",
          orbit:
            "Haz una órbita para volver a encender el jackpot: golpea con el flipper {s} cuando la bola llegue al punto verde.",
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
    coach: [
      "Puxe o lançador: arraste para baixo e solte, ou segure Espaço e solte.",
      "Toque na metade esquerda ou direita da mesa para bater (ou ← → / Z M no teclado).",
      "Acerte os bumpers de lótus, passe pelas três pistas de vitória-régia e derrube as folhas.",
      "Acenda H-O-P e acerte o tronco do Hops para o multibola. Não deixe a bola cair!",
    ],
    help: "← → ou Z / M: flippers · segure Espaço para puxar o lançador · P pausa",
    helpTouch:
      "Toque à esquerda ou à direita para bater · arraste para baixo para lançar",
    launchKeys: "Segure Espaço e solte para lançar",
    launchTouch: "Arraste para baixo e solte para lançar",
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
        "Ribbit! Puxa e solta!",
        "Pronto? Lance a bola!",
        "Vamos iluminar o lago!",
      ],
      launch: ["Uhuuu!", "Lá vai ela!", "Sobe e dá a volta!"],
      skill: "Tiro de habilidade! Bem na pista acesa!",
      lane: "Pista da vitória-régia!",
      mult: (n) => `As três pistas! Pontos ×${n}!`,
      hopAll: "H-O-P! Esse sou eu!",
      mbLit: "Multibola aceso! Mire no meu tronco!",
      multiball: "MULTIBOLA! Segure todas em jogo!",
      jackpot: "JACKPOT!",
      jpLit: "O jackpot voltou para o meu tronco!",
      drops: "Todas as folhas no chão!",
      kickback: "Rebote! Volta pra cima!",
      saved: "Salvei! Toma a bola de volta.",
      drain: ["Ah não, caiu!", "Splash… escapou.", "Quase!"],
      lastBall: "Última bola. Você consegue!",
      combo: (n) => `Combo ×${n}!`,
      bumper: ["Boing!", "Bonk!", "Pop pop!"],
      orbit: "Volta no lago!",
      newBall: (n, of) => `Bola ${n} de ${of}. Lá vamos nós!`,
      tips: [
        "Dica: segure um flipper erguido para prender a bola e mirar.",
        "Dica: acenda as três pistas do topo para subir o multiplicador.",
        "Dica: acerte H, O e P e mire no meu tronco para o multibola!",
        "Dica: derrube as quatro vitórias-régias para acender os rebotes.",
      ],
    },
    teach: {
      hello:
        "Me ensina está ligado: vou mostrar onde mirar e quando bater. Jogos com ajuda não contam para o recorde.",
      practice: "Jogo com ajuda: não conta para o recorde nem para o ranking.",
      flip: "JÁ!",
      goal: (goal, side) =>
        ({
          drops:
            "Derrube as vitórias-régias para acender os rebotes: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          lanes:
            "Mire nas pistas do topo para subir o multiplicador: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          hop: "Acerte os alvos H-O-P para acender o multibola: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          mb: "O multibola está aceso, mire no meu tronco: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          jackpot:
            "O jackpot está aceso no meu tronco: bata com o flipper {s} quando a bola chegar ao ponto verde.",
          orbit:
            "Faça uma órbita para reacender o jackpot: bata com o flipper {s} quando a bola chegar ao ponto verde.",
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
    coach: [
      "Fırlatıcıyı çek: aşağı sürükleyip bırak ya da Boşluk'a basılı tutup bırak.",
      "Paletler için masanın sol ya da sağ yarısına dokun (klavyede ← → ya da Z M).",
      "Lotus tamponlarına vur, üç nilüfer şeridinden geç ve nilüfer yapraklarını devir.",
      "H-O-P'u yak, sonra çoklu top için topu Hops'un kütüğüne sok. Topu kaçırma!",
    ],
    help: "← → ya da Z / M: paletler · fırlatıcı için Boşluk'u basılı tut · P duraklatır",
    helpTouch:
      "Palet için sola ya da sağa dokun · fırlatmak için aşağı sürükle",
    launchKeys: "Boşluk'u basılı tut, bırakınca fırlar",
    launchTouch: "Aşağı sürükle, bırakınca fırlar",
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
        "Vırak! Çek ve bırak!",
        "Hazır mısın? Topu fırlat!",
        "Gölü ışıl ışıl yapalım!",
      ],
      launch: ["Yuhuu!", "İşte gidiyor!", "Yukarı ve etrafından!"],
      skill: "Ustalık atışı! Tam yanan şeritte!",
      lane: "Nilüfer şeridi!",
      mult: (n) => `Üç şerit birden! Puanlar ×${n}!`,
      hopAll: "H-O-P! Bu benim adım!",
      mbLit: "Çoklu top hazır! Kütüğüme nişan al!",
      multiball: "ÇOKLU TOP! Hepsini oyunda tut!",
      jackpot: "JACKPOT!",
      jpLit: "Jackpot yine kütüğümde!",
      drops: "Bütün nilüferler devrildi!",
      kickback: "Geri tepme! Yukarı dön!",
      saved: "Kurtardım! Al bakalım tekrar.",
      drain: ["Eyvah, kaçtı!", "Şap… gitti.", "Az kalsın!"],
      lastBall: "Son top. Yapabilirsin!",
      combo: (n) => `Kombo ×${n}!`,
      bumper: ["Boing!", "Bonk!", "Pıt pıt!"],
      orbit: "Gölün etrafında!",
      newBall: (n, of) => `Top ${n}/${of}. Hadi bakalım!`,
      tips: [
        "İpucu: topu yakalamak için paleti yukarıda tut, sonra nişan al.",
        "İpucu: çarpanı artırmak için üstteki üç şeridi de yak.",
        "İpucu: H, O ve P'ye vur, sonra çoklu top için kütüğüme gönder!",
        "İpucu: geri tepmeleri yakmak için dört nilüferi de devir.",
      ],
    },
    teach: {
      hello:
        "Öğret açık: neye nişan alacağını ve ne zaman vuracağını göstereceğim. Yardımlı oyunlar rekora sayılmaz.",
      practice: "Yardımlı oyun: rekora ve sıralamaya sayılmaz.",
      flip: "VUR!",
      goal: (goal, side) =>
        ({
          drops:
            "Geri tepmeleri yakmak için nilüferleri devir: top yeşil noktaya gelince {s} paletle vur.",
          lanes:
            "Çarpanı artırmak için üst şeritlere git: top yeşil noktaya gelince {s} paletle vur.",
          hop: "Çoklu topu yakmak için H-O-P hedeflerine vur: top yeşil noktaya gelince {s} paletle vur.",
          mb: "Çoklu top hazır, kütüğüme nişan al: top yeşil noktaya gelince {s} paletle vur.",
          jackpot:
            "Jackpot kütüğümde yanıyor: top yeşil noktaya gelince {s} paletle vur.",
          orbit:
            "Jackpot'u yeniden yakmak için yörüngeye at: top yeşil noktaya gelince {s} paletle vur.",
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
    coach: [
      "Tirez le lanceur : glissez vers le bas puis lâchez, ou maintenez Espace et relâchez.",
      "Touchez la moitié gauche ou droite de la table pour les flips (ou ← → / Z M au clavier).",
      "Touchez les bumpers lotus, passez dans les trois couloirs nénuphar et faites tomber les nénuphars.",
      "Allumez H-O-P, puis rentrez la bille dans la souche de Hops pour le multibille. Ne la perdez pas !",
    ],
    help: "← → ou Z / M : flips · maintenez Espace pour le lanceur · P pour la pause",
    helpTouch:
      "Touchez à gauche ou à droite pour les flips · glissez vers le bas pour lancer",
    launchKeys: "Maintenez Espace, relâchez pour lancer",
    launchTouch: "Glissez vers le bas, lâchez pour lancer",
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
        "Croâ ! Tirez et lâchez !",
        "Prêt ? Lancez la bille !",
        "Illuminons le lac !",
      ],
      launch: ["Youpi !", "La voilà partie !", "En haut et tout autour !"],
      skill: "Tir d'adresse ! Pile dans le couloir allumé !",
      lane: "Couloir nénuphar !",
      mult: (n) => `Les trois couloirs ! Points ×${n} !`,
      hopAll: "H-O-P ! C'est mon nom !",
      mbLit: "Multibille allumé ! Visez ma souche !",
      multiball: "MULTIBILLE ! Gardez-les toutes en jeu !",
      jackpot: "JACKPOT !",
      jpLit: "Le jackpot est rallumé dans ma souche !",
      drops: "Tous les nénuphars sont tombés !",
      kickback: "Kickback ! On remonte !",
      saved: "Sauvée ! Je vous la rends.",
      drain: ["Oh non, perdue !", "Plouf… elle s'est échappée.", "Presque !"],
      lastBall: "Dernière bille. Vous pouvez le faire !",
      combo: (n) => `Combo ×${n} !`,
      bumper: ["Boing !", "Bonk !", "Pop pop !"],
      orbit: "Le tour du lac !",
      newBall: (n, of) => `Bille ${n} sur ${of}. C'est parti !`,
      tips: [
        "Astuce : gardez un flip levé pour attraper la bille, puis visez.",
        "Astuce : allumez les trois couloirs du haut pour monter le multiplicateur.",
        "Astuce : touchez H, O et P, puis visez ma souche pour le multibille !",
        "Astuce : faites tomber les quatre nénuphars pour allumer les kickbacks.",
      ],
    },
    teach: {
      hello:
        "Apprends-moi est activé : je vous montre quoi viser et quand flipper. Les parties aidées ne comptent pas pour le record.",
      practice:
        "Partie aidée : elle ne compte ni pour le record ni pour le classement.",
      flip: "FLIP !",
      goal: (goal, side) =>
        ({
          drops:
            "Faites tomber les nénuphars pour allumer les kickbacks : flippez à {s} quand la bille arrive sur le point vert.",
          lanes:
            "Visez les couloirs du haut pour monter le multiplicateur : flippez à {s} quand la bille arrive sur le point vert.",
          hop: "Touchez les cibles H-O-P pour allumer le multibille : flippez à {s} quand la bille arrive sur le point vert.",
          mb: "Le multibille est allumé, visez ma souche : flippez à {s} quand la bille arrive sur le point vert.",
          jackpot:
            "Le jackpot est allumé dans ma souche : flippez à {s} quand la bille arrive sur le point vert.",
          orbit:
            "Faites une orbite pour rallumer le jackpot : flippez à {s} quand la bille arrive sur le point vert.",
        })[goal].replace("{s}", ["gauche", "droite"][side]),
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
    coach: [
      "Zieh den Abzug: nach unten ziehen und loslassen, oder Leertaste halten und loslassen.",
      "Tippe auf die linke oder rechte Tischhälfte zum Flippen (oder ← → / Z M auf der Tastatur).",
      "Triff die Lotus-Bumper, roll durch die drei Seerosen-Bahnen und wirf die Seerosen um.",
      "Leuchte H-O-P auf und versenk die Kugel in Hops' Baumstamm für Multiball. Lass sie nicht durch!",
    ],
    help: "← → oder Z / M: Flipper · Leertaste halten für den Abzug · P pausiert",
    helpTouch:
      "Links oder rechts tippen zum Flippen · nach unten ziehen zum Abschießen",
    launchKeys: "Leertaste halten, loslassen zum Abschießen",
    launchTouch: "Nach unten ziehen, loslassen zum Abschießen",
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
        "Quak! Zieh und lass los!",
        "Bereit? Schieß die Kugel ab!",
        "Lass uns den See zum Leuchten bringen!",
      ],
      launch: ["Juhu!", "Da fliegt sie!", "Hoch und rundherum!"],
      skill: "Skill Shot! Genau in die leuchtende Bahn!",
      lane: "Seerosen-Bahn!",
      mult: (n) => `Alle drei Bahnen! Punkte ×${n}!`,
      hopAll: "H-O-P! So heiße ich!",
      mbLit: "Multiball bereit! Ziel auf meinen Stamm!",
      multiball: "MULTIBALL! Halte alle im Spiel!",
      jackpot: "JACKPOT!",
      jpLit: "Der Jackpot leuchtet wieder in meinem Stamm!",
      drops: "Alle Seerosen umgeworfen!",
      kickback: "Kickback! Wieder hoch mit dir!",
      saved: "Gerettet! Hier hast du sie zurück.",
      drain: ["Oh nein, durchgefallen!", "Platsch… weg ist sie.", "So knapp!"],
      lastBall: "Letzte Kugel. Du schaffst das!",
      combo: (n) => `Combo ×${n}!`,
      bumper: ["Boing!", "Bonk!", "Plopp plopp!"],
      orbit: "Einmal um den See!",
      newBall: (n, of) => `Kugel ${n} von ${of}. Los geht's!`,
      tips: [
        "Tipp: Halte einen Flipper oben, um die Kugel zu fangen, dann ziel.",
        "Tipp: Leuchte alle drei Bahnen oben auf, um den Multiplikator zu erhöhen.",
        "Tipp: Triff H, O und P, dann ziel auf meinen Stamm für Multiball!",
        "Tipp: Wirf alle vier Seerosen um, damit die Kickbacks leuchten.",
      ],
    },
    teach: {
      hello:
        "Zeig's mir ist an: Ich zeige dir, worauf du zielst und wann du flipperst. Angeleitete Spiele zählen nicht für den Rekord.",
      practice:
        "Angeleitetes Spiel: zählt nicht für den Rekord oder die Bestenliste.",
      flip: "JETZT!",
      goal: (goal, side) =>
        ({
          drops:
            "Wirf die Seerosen um, damit die Kickbacks leuchten: flipper mit dem {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          lanes:
            "Ziel auf die Bahnen oben, um den Multiplikator zu erhöhen: flipper mit dem {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          hop: "Triff die H-O-P-Ziele für Multiball: flipper mit dem {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          mb: "Multiball leuchtet, also ziel auf meinen Stamm: flipper mit dem {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          jackpot:
            "Der Jackpot leuchtet in meinem Stamm: flipper mit dem {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
          orbit:
            "Schieß einen Orbit, um den Jackpot wieder aufzuleuchten: flipper mit dem {s} Flipper, wenn die Kugel den grünen Punkt erreicht.",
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
};
