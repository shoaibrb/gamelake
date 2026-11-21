import type { Locale } from "@/lib/i18n";

export type AirHockeyStrings = {
  help: string;
  helpTouch: string;
  help2p: string;
  help2pTouch: string;
  start: string;
  startTouch: string;
  start2p: string;
  paused: string;
  pause: string;
  resume: string;
  goal: string;
  you: string;
  hop: string;
  p1: string;
  p2: string;
  /** Party mode: its tab, the help line, and what each power-up is called when picked up. */
  party: string;
  /** Under Party on the start card. */
  partySub: string;
  helpParty: string;
  powers: { multi: string; wide: string; shield: string };
  blocked: string;
  /** The slow-motion replay of the winning goal. */
  replay: string;
  skip: string;
  firstTo: (n: number) => string;
  score: string;
  bestShot: string;
  keys: string;
  keys2p: string;
  /** Hops' lines: he plays against you, so he's glum when you score. */
  quips: {
    start: string[];
    youScore: string[];
    hopScores: string[];
    bigShot: string[];
    save: string[];
    matchPoint: string;
    hopMatchPoint: string;
    p1Scores: string[];
    p2Scores: string[];
  };
  teach: {
    hello: string;
    defend: string;
    block: string;
    straight: string;
    bank: string;
    around: string;
    reach: string;
    practice: string;
  };
};

export const airHockeyStrings: Record<Locale, AirHockeyStrings> = {
  en: {
    help: "Move the mouse to slide your mallet. Hit the pearl into Hops' goal. First to 7 wins.",
    helpTouch:
      "Drag your mallet on your half of the table. Hit the pearl into Hops' goal. First to 7 wins.",
    help2p:
      "Player 1: mouse or W A S D. Player 2: arrow keys. First to 7 wins.",
    help2pTouch:
      "Each player drags a mallet on their own half. First to 7 wins.",
    start: "Click to start",
    startTouch: "Tap to start",
    start2p: "Tap to face off",
    paused: "Paused: tap to play",
    pause: "Pause",
    resume: "Resume",
    goal: "Goal!",
    you: "You",
    hop: "Hops",
    p1: "P1",
    p2: "P2",
    party: "Party",
    partySub: "Power-ups on the table",
    helpParty: "Party: send the pearl through the glowing tokens for power-ups: a second pearl, a bigger goal for your opponent, or a shield for yours. First to 7 wins.",
    powers: { multi: "Two pearls!", wide: "Big goal!", shield: "Shield!" },
    blocked: "Blocked!",
    replay: "REPLAY",
    skip: "Tap to skip",
    firstTo: (n) => `First to ${n}`,
    score: "Score",
    bestShot: "Hardest shot",
    keys: "Mouse · W A S D · P",
    keys2p: "P1: mouse / W A S D · P2: arrows",
    quips: {
      start: [
        "Ready? Puck's on your side!",
        "Let's play some air hockey!",
        "Watch my mallet go!",
      ],
      youScore: [
        "Swish! Nice shot!",
        "Hey, that one was quick!",
        "You got me!",
      ],
      hopScores: ["Goal for Hops!", "Hehe, right past you!", "Got one!"],
      bigShot: ["Whoa, what a smash!", "That pearl is flying!"],
      save: ["Saved it!", "Not this time!"],
      matchPoint: "Match point for you!",
      hopMatchPoint: "Match point for me!",
      p1Scores: ["Player 1 scores!", "Point to Player 1!"],
      p2Scores: ["Player 2 scores!", "Point to Player 2!"],
    },
    teach: {
      hello:
        "I'll show you where to stand and where to shoot. The pearl moves a little slower while I teach.",
      defend:
        "Stand on the line between the pearl and your goal: then a straight shot hits your mallet.",
      block:
        "It's coming at you! Slide to the glowing spot in front of your goal to block it.",
      straight:
        "There's a gap past my mallet: hit the pearl straight through the dotted line.",
      bank: "I'm blocking the middle, so bank it: bounce the pearl off the rail along the dotted line.",
      around:
        "The pearl is behind you: go around it, so you don't knock it into your own goal.",
      reach:
        "Swing through the pearl, don't just touch it: your mallet's speed becomes its speed.",
      practice:
        "Coached match: it's practice, so it doesn't count for your record.",
    },
  },
  es: {
    help: "Mueve el ratón para deslizar tu mazo. Mete la perla en la portería de Hops. Gana quien llegue a 7.",
    helpTouch:
      "Arrastra tu mazo por tu mitad de la mesa. Mete la perla en la portería de Hops. Gana quien llegue a 7.",
    help2p:
      "Jugador 1: ratón o W A S D. Jugador 2: flechas. Gana quien llegue a 7.",
    help2pTouch:
      "Cada jugador arrastra un mazo en su mitad. Gana quien llegue a 7.",
    start: "Haz clic para empezar",
    startTouch: "Toca para empezar",
    start2p: "Toca para empezar el duelo",
    paused: "En pausa: toca para jugar",
    pause: "Pausa",
    resume: "Seguir",
    goal: "¡Gol!",
    you: "Tú",
    hop: "Hops",
    p1: "J1",
    p2: "J2",
    party: "Fiesta",
    partySub: "Poderes en la mesa",
    helpParty: "Fiesta: haz pasar la perla por las fichas brillantes para ganar poderes: una segunda perla, una portería más grande para tu rival o un escudo para la tuya. Gana quien llegue a 7.",
    powers: { multi: "¡Dos perlas!", wide: "¡Portería grande!", shield: "¡Escudo!" },
    blocked: "¡Bloqueado!",
    replay: "REPETICIÓN",
    skip: "Toca para saltar",
    firstTo: (n) => `Gana quien llegue a ${n}`,
    score: "Marcador",
    bestShot: "Tiro más fuerte",
    keys: "Ratón · W A S D · P",
    keys2p: "J1: ratón / W A S D · J2: flechas",
    quips: {
      start: [
        "¿Listo? ¡La perla está en tu lado!",
        "¡A jugar al air hockey!",
        "¡Mira cómo se mueve mi mazo!",
      ],
      youScore: [
        "¡Zas! ¡Buen tiro!",
        "¡Oye, qué rápido!",
        "¡Me pillaste!",
      ],
      hopScores: [
        "¡Gol de Hops!",
        "¡Jeje, te pasó por al lado!",
        "¡Uno para mí!",
      ],
      bigShot: ["¡Uau, qué cañonazo!", "¡Esa perla vuela!"],
      save: ["¡Parada!", "¡Esta vez no!"],
      matchPoint: "¡Punto de partido para ti!",
      hopMatchPoint: "¡Punto de partido para mí!",
      p1Scores: ["¡Marca el jugador 1!", "¡Punto para el jugador 1!"],
      p2Scores: ["¡Marca el jugador 2!", "¡Punto para el jugador 2!"],
    },
    teach: {
      hello:
        "Te enseño dónde ponerte y dónde tirar. Mientras te enseño, la perla va un poco más lenta.",
      defend:
        "Ponte en la línea entre la perla y tu portería: así un tiro recto choca con tu mazo.",
      block:
        "¡Viene hacia ti! Desliza el mazo al punto brillante delante de tu portería para pararla.",
      straight:
        "Hay un hueco junto a mi mazo: golpea la perla recta por la línea de puntos.",
      bank: "Estoy tapando el centro: haz una carambola y que la perla rebote en la banda por la línea de puntos.",
      around:
        "La perla está detrás de ti: rodéala para no meterla en tu propia portería.",
      reach:
        "Golpea a través de la perla, no solo la toques: la velocidad de tu mazo pasa a la perla.",
      practice:
        "Partido con ayuda: es práctica, así que no cuenta en tu historial.",
    },
  },
  pt: {
    help: "Mova o mouse para deslizar seu rebatedor. Acerte a pérola no gol do Hops. Quem fizer 7 primeiro vence.",
    helpTouch:
      "Arraste seu rebatedor na sua metade da mesa. Acerte a pérola no gol do Hops. Quem fizer 7 primeiro vence.",
    help2p:
      "Jogador 1: mouse ou W A S D. Jogador 2: setas. Quem fizer 7 primeiro vence.",
    help2pTouch:
      "Cada jogador arrasta um rebatedor na sua metade. Quem fizer 7 primeiro vence.",
    start: "Clique para começar",
    startTouch: "Toque para começar",
    start2p: "Toque para o duelo",
    paused: "Pausado: toque para jogar",
    pause: "Pausar",
    resume: "Continuar",
    goal: "Gol!",
    you: "Você",
    hop: "Hops",
    p1: "J1",
    p2: "J2",
    party: "Festa",
    partySub: "Poderes na mesa",
    helpParty: "Festa: passe a pérola pelas fichas brilhantes para ganhar poderes: uma segunda pérola, um gol maior para o adversário ou um escudo no seu. Quem fizer 7 primeiro vence.",
    powers: { multi: "Duas pérolas!", wide: "Gol gigante!", shield: "Escudo!" },
    blocked: "Bloqueado!",
    replay: "REPLAY",
    skip: "Toque para pular",
    firstTo: (n) => `Quem fizer ${n} vence`,
    score: "Placar",
    bestShot: "Chute mais forte",
    keys: "Mouse · W A S D · P",
    keys2p: "J1: mouse / W A S D · J2: setas",
    quips: {
      start: [
        "Pronto? A pérola está do seu lado!",
        "Bora jogar air hockey!",
        "Olha meu rebatedor voando!",
      ],
      youScore: [
        "Tchum! Belo chute!",
        "Ei, essa foi rápida!",
        "Você me pegou!",
      ],
      hopScores: ["Gol do Hops!", "Hehe, passou direto!", "Marquei!"],
      bigShot: ["Uau, que pancada!", "Essa pérola está voando!"],
      save: ["Defendi!", "Dessa vez não!"],
      matchPoint: "Match point para você!",
      hopMatchPoint: "Match point para mim!",
      p1Scores: ["Gol do jogador 1!", "Ponto do jogador 1!"],
      p2Scores: ["Gol do jogador 2!", "Ponto do jogador 2!"],
    },
    teach: {
      hello:
        "Vou mostrar onde ficar e onde chutar. Enquanto ensino, a pérola anda um pouco mais devagar.",
      defend:
        "Fique na linha entre a pérola e o seu gol: assim um chute reto bate no seu rebatedor.",
      block:
        "Está vindo! Deslize até o ponto brilhante na frente do seu gol para defender.",
      straight:
        "Tem um espaço do lado do meu rebatedor: chute a pérola reto pela linha pontilhada.",
      bank: "Estou tapando o meio: faça uma tabela, a pérola bate na borda e segue a linha pontilhada.",
      around:
        "A pérola está atrás de você: dê a volta nela para não fazer gol contra.",
      reach:
        "Bata atravessando a pérola, não só encoste: a velocidade do seu rebatedor vira a dela.",
      practice:
        "Partida com ajuda: é treino, então não conta no seu histórico.",
    },
  },
  tr: {
    help: "Raketini kaydırmak için fareyi oynat. İnciyi Hops'un kalesine at. 7'ye ilk ulaşan kazanır.",
    helpTouch:
      "Raketini masanın kendi yarında sürükle. İnciyi Hops'un kalesine at. 7'ye ilk ulaşan kazanır.",
    help2p:
      "1. oyuncu: fare ya da W A S D. 2. oyuncu: ok tuşları. 7'ye ilk ulaşan kazanır.",
    help2pTouch:
      "Her oyuncu kendi yarısında bir raket sürükler. 7'ye ilk ulaşan kazanır.",
    start: "Başlamak için tıkla",
    startTouch: "Başlamak için dokun",
    start2p: "Maç için dokun",
    paused: "Duraklatıldı: oynamak için dokun",
    pause: "Duraklat",
    resume: "Devam",
    goal: "Gol!",
    you: "Sen",
    hop: "Hops",
    p1: "O1",
    p2: "O2",
    party: "Parti",
    partySub: "Masada güçlendiriciler",
    helpParty: "Parti: güç kazanmak için inciyi parlayan jetonlardan geçir: ikinci bir inci, rakibin için daha büyük bir kale ya da kendi kalen için bir kalkan. 7'ye ilk ulaşan kazanır.",
    powers: { multi: "İki inci!", wide: "Dev kale!", shield: "Kalkan!" },
    blocked: "Engellendi!",
    replay: "TEKRAR",
    skip: "Geçmek için dokun",
    firstTo: (n) => `${n}'ye ilk ulaşan kazanır`,
    score: "Skor",
    bestShot: "En sert vuruş",
    keys: "Fare · W A S D · P",
    keys2p: "O1: fare / W A S D · O2: oklar",
    quips: {
      start: [
        "Hazır mısın? İnci sende!",
        "Hadi hava hokeyi oynayalım!",
        "Raketimi izle!",
      ],
      youScore: [
        "Şap! Güzel vuruş!",
        "Hey, çok hızlıydı!",
        "Yakaladın beni!",
      ],
      hopScores: [
        "Hops'tan gol!",
        "Hehe, yanından geçti!",
        "Bir tane benden!",
      ],
      bigShot: ["Vay, ne vuruş!", "O inci uçuyor!"],
      save: ["Kurtardım!", "Bu sefer olmaz!"],
      matchPoint: "Maç sayısı senin!",
      hopMatchPoint: "Maç sayısı benim!",
      p1Scores: ["1. oyuncu gol attı!", "Sayı 1. oyuncuya!"],
      p2Scores: ["2. oyuncu gol attı!", "Sayı 2. oyuncuya!"],
    },
    teach: {
      hello:
        "Nerede durman ve nereye vurman gerektiğini göstereceğim. Ben öğretirken inci biraz daha yavaş gider.",
      defend:
        "İnciyle kalen arasındaki çizgide dur: düz bir şut o zaman raketine çarpar.",
      block:
        "Sana geliyor! Durdurmak için kalenin önündeki parlayan noktaya kay.",
      straight:
        "Raketimin yanında boşluk var: inciyi noktalı çizgi boyunca düz vur.",
      bank: "Ortayı kapatıyorum: bant vuruşu yap, inci noktalı çizgi boyunca kenardan seksin.",
      around: "İnci arkanda: kendi kalene atmamak için etrafından dolaş.",
      reach:
        "İnciye sadece dokunma, içinden geçerek vur: raketinin hızı incinin hızı olur.",
      practice: "Yardımlı maç: bu bir antrenman, kayıtlarına sayılmaz.",
    },
  },
  fr: {
    help: "Bougez la souris pour faire glisser votre maillet. Envoyez la perle dans le but de Hops. Le premier à 7 gagne.",
    helpTouch:
      "Faites glisser votre maillet sur votre moitié de table. Envoyez la perle dans le but de Hops. Le premier à 7 gagne.",
    help2p:
      "Joueur 1 : souris ou Z Q S D / W A S D. Joueur 2 : flèches. Le premier à 7 gagne.",
    help2pTouch:
      "Chaque joueur fait glisser un maillet sur sa moitié. Le premier à 7 gagne.",
    start: "Cliquez pour commencer",
    startTouch: "Touchez pour commencer",
    start2p: "Touchez pour le duel",
    paused: "Pause : touchez pour jouer",
    pause: "Pause",
    resume: "Reprendre",
    goal: "But !",
    you: "Vous",
    hop: "Hops",
    p1: "J1",
    p2: "J2",
    party: "Fête",
    partySub: "Des bonus sur la table",
    helpParty: "Fête : faites passer la perle sur les jetons lumineux pour gagner des bonus : une deuxième perle, un but plus grand pour l'adversaire ou un bouclier devant le vôtre. Le premier à 7 gagne.",
    powers: { multi: "Deux perles !", wide: "But géant !", shield: "Bouclier !" },
    blocked: "Bloqué !",
    replay: "RALENTI",
    skip: "Touchez pour passer",
    firstTo: (n) => `Le premier à ${n}`,
    score: "Score",
    bestShot: "Tir le plus fort",
    keys: "Souris · Z Q S D · P",
    keys2p: "J1 : souris / Z Q S D · J2 : flèches",
    quips: {
      start: [
        "Prêt ? La perle est de votre côté !",
        "On joue au air hockey !",
        "Regardez filer mon maillet !",
      ],
      youScore: [
        "Paf ! Joli tir !",
        "Eh, celui-là était rapide !",
        "Vous m'avez eu !",
      ],
      hopScores: [
        "But pour Hops !",
        "Hihi, juste à côté de vous !",
        "Un pour moi !",
      ],
      bigShot: ["Waouh, quelle frappe !", "Cette perle vole !"],
      save: ["Arrêté !", "Pas cette fois !"],
      matchPoint: "Balle de match pour vous !",
      hopMatchPoint: "Balle de match pour moi !",
      p1Scores: ["Le joueur 1 marque !", "Point pour le joueur 1 !"],
      p2Scores: ["Le joueur 2 marque !", "Point pour le joueur 2 !"],
    },
    teach: {
      hello:
        "Je vous montre où vous placer et où tirer. Pendant la leçon, la perle va un peu moins vite.",
      defend:
        "Placez-vous sur la ligne entre la perle et votre but : un tir droit tapera votre maillet.",
      block:
        "Elle arrive ! Glissez jusqu'au point lumineux devant votre but pour l'arrêter.",
      straight:
        "Il y a un trou à côté de mon maillet : tirez la perle tout droit le long des pointillés.",
      bank: "Je bloque le milieu : jouez la bande, la perle rebondit sur le bord le long des pointillés.",
      around:
        "La perle est derrière vous : contournez-la pour ne pas marquer contre votre camp.",
      reach:
        "Frappez à travers la perle, ne la touchez pas juste : la vitesse du maillet devient la sienne.",
      practice:
        "Match coaché : c'est de l'entraînement, il ne compte pas dans votre bilan.",
    },
  },
  de: {
    help: "Beweg die Maus, um deinen Schläger zu schieben. Schieß die Perle in Hops' Tor. Wer zuerst 7 hat, gewinnt.",
    helpTouch:
      "Zieh deinen Schläger auf deiner Tischhälfte. Schieß die Perle in Hops' Tor. Wer zuerst 7 hat, gewinnt.",
    help2p:
      "Spieler 1: Maus oder W A S D. Spieler 2: Pfeiltasten. Wer zuerst 7 hat, gewinnt.",
    help2pTouch:
      "Jeder zieht einen Schläger auf seiner Hälfte. Wer zuerst 7 hat, gewinnt.",
    start: "Klicken zum Starten",
    startTouch: "Tippen zum Starten",
    start2p: "Tippen zum Anpfiff",
    paused: "Pause: tippen zum Spielen",
    pause: "Pause",
    resume: "Weiter",
    goal: "Tor!",
    you: "Du",
    hop: "Hops",
    p1: "S1",
    p2: "S2",
    party: "Party",
    partySub: "Extras auf dem Tisch",
    helpParty: "Party: Schieß die Perle über die leuchtenden Marken, um Extras zu bekommen: eine zweite Perle, ein größeres Tor für den Gegner oder einen Schild vor deinem. Wer zuerst 7 hat, gewinnt.",
    powers: { multi: "Zwei Perlen!", wide: "Riesentor!", shield: "Schild!" },
    blocked: "Geblockt!",
    replay: "WIEDERHOLUNG",
    skip: "Tippen zum Überspringen",
    firstTo: (n) => `Wer zuerst ${n} hat`,
    score: "Stand",
    bestShot: "Härtester Schuss",
    keys: "Maus · W A S D · P",
    keys2p: "S1: Maus / W A S D · S2: Pfeile",
    quips: {
      start: [
        "Bereit? Die Perle liegt bei dir!",
        "Auf geht's zum Airhockey!",
        "Schau, wie mein Schläger flitzt!",
      ],
      youScore: [
        "Zack! Schöner Schuss!",
        "Hey, der war schnell!",
        "Erwischt!",
      ],
      hopScores: [
        "Tor für Hops!",
        "Hehe, knapp vorbei an dir!",
        "Einer für mich!",
      ],
      bigShot: ["Wow, was für ein Schuss!", "Die Perle fliegt ja!"],
      save: ["Gehalten!", "Diesmal nicht!"],
      matchPoint: "Matchball für dich!",
      hopMatchPoint: "Matchball für mich!",
      p1Scores: ["Spieler 1 trifft!", "Punkt für Spieler 1!"],
      p2Scores: ["Spieler 2 trifft!", "Punkt für Spieler 2!"],
    },
    teach: {
      hello:
        "Ich zeige dir, wo du stehen und wohin du schießen sollst. Solange ich erkläre, ist die Perle etwas langsamer.",
      defend:
        "Stell dich auf die Linie zwischen Perle und deinem Tor: Dann trifft ein gerader Schuss deinen Schläger.",
      block:
        "Sie kommt auf dich zu! Rutsch zum leuchtenden Punkt vor deinem Tor, um sie abzuwehren.",
      straight:
        "Neben meinem Schläger ist eine Lücke: Schieß die Perle gerade die gepunktete Linie entlang.",
      bank: "Ich decke die Mitte: Spiel über Bande, die Perle prallt entlang der gepunkteten Linie ab.",
      around:
        "Die Perle ist hinter dir: Geh um sie herum, damit du kein Eigentor schießt.",
      reach:
        "Schlag durch die Perle hindurch, nicht nur antippen: Das Tempo deines Schlägers wird ihr Tempo.",
      practice:
        "Spiel mit Hilfe: Das ist Training und zählt nicht für deine Bilanz.",
    },
  },
  it: {
    help: "Muovi il mouse per spostare il tuo spingidisco. Colpisci la perla verso la porta di Hops. Vince chi arriva per primo a 7.",
    helpTouch:
      "Trascina il tuo spingidisco sulla tua metà del tavolo. Colpisci la perla verso la porta di Hops. Vince chi arriva per primo a 7.",
    help2p:
      "Giocatore 1: mouse o W A S D. Giocatore 2: frecce. Vince chi arriva per primo a 7.",
    help2pTouch:
      "Ognuno trascina uno spingidisco sulla propria metà. Vince chi arriva per primo a 7.",
    start: "Clicca per iniziare",
    startTouch: "Tocca per iniziare",
    start2p: "Tocca per sfidarvi",
    paused: "In pausa: tocca per giocare",
    pause: "Pausa",
    resume: "Riprendi",
    goal: "Gol!",
    you: "Tu",
    hop: "Hops",
    p1: "G1",
    p2: "G2",
    party: "Festa",
    partySub: "Bonus sul tavolo",
    helpParty: "Festa: fai passare la perla sui gettoni luminosi per ottenere i bonus: una seconda perla, una porta più grande per l'avversario o uno scudo per la tua. Vince chi arriva per primo a 7.",
    powers: { multi: "Due perle!", wide: "Porta gigante!", shield: "Scudo!" },
    blocked: "Bloccato!",
    replay: "REPLAY",
    skip: "Tocca per saltare",
    firstTo: (n) => `Primo a ${n}`,
    score: "Punteggio",
    bestShot: "Tiro più forte",
    keys: "Mouse · W A S D · P",
    keys2p: "G1: mouse / W A S D · G2: frecce",
    quips: {
      start: [
        "Pronto? Il disco è dalla tua parte!",
        "Facciamo una partita a air hockey!",
        "Guarda come vola il mio spingidisco!",
      ],
      youScore: [
        "Bam! Bel tiro!",
        "Ehi, questo era veloce!",
        "Mi hai battuto!",
      ],
      hopScores: ["Gol per Hops!", "Eheh, dritto oltre di te!", "Fatto!"],
      bigShot: ["Wow, che schiacciata!", "Quella perla vola!"],
      save: ["Parato!", "Non stavolta!"],
      matchPoint: "Match point per te!",
      hopMatchPoint: "Match point per me!",
      p1Scores: ["Segna il Giocatore 1!", "Punto al Giocatore 1!"],
      p2Scores: ["Segna il Giocatore 2!", "Punto al Giocatore 2!"],
    },
    teach: {
      hello:
        "Ti mostro dove stare e dove tirare. Mentre insegno, la perla va un po’ più piano.",
      defend:
        "Mettiti sulla linea tra la perla e la tua porta: così un tiro dritto colpisce il tuo spingidisco.",
      block:
        "Sta arrivando verso di te! Scorri fino al punto illuminato davanti alla tua porta per pararla.",
      straight:
        "C’è un varco oltre il mio spingidisco: colpisci la perla dritta attraverso la linea tratteggiata.",
      bank: "Sto bloccando il centro, quindi usa la sponda: fai rimbalzare la perla sul bordo lungo la linea tratteggiata.",
      around:
        "La perla è dietro di te: aggirala, così non la spingi nella tua stessa porta.",
      reach:
        "Colpisci la perla con un movimento ampio, non solo sfiorarla: la velocità del tuo spingidisco diventa la sua.",
      practice:
        "Partita guidata: è un allenamento, quindi non conta per il tuo record.",
    },
  },
  pl: {
    help: "Rusz myszką, by przesuwać odbijak. Wbij perłę do bramki Hopsa. Pierwszy do 7 wygrywa.",
    helpTouch:
      "Przeciągaj odbijak po swojej połowie stołu. Wbij perłę do bramki Hopsa. Pierwszy do 7 wygrywa.",
    help2p:
      "Gracz 1: mysz lub W A S D. Gracz 2: strzałki. Pierwszy do 7 wygrywa.",
    help2pTouch:
      "Każdy gracz przeciąga odbijak po swojej połowie. Pierwszy do 7 wygrywa.",
    start: "Kliknij, by zacząć",
    startTouch: "Dotknij, by zacząć",
    start2p: "Dotknij, by zagrać",
    paused: "Pauza: dotknij, by grać",
    pause: "Pauza",
    resume: "Wznów",
    goal: "Gol!",
    you: "Ty",
    hop: "Hops",
    p1: "G1",
    p2: "G2",
    party: "Impreza",
    partySub: "Bonusy na stole",
    helpParty: "Impreza: przeprowadź perłę przez świecące żetony, by zdobyć bonusy: drugą perłę, większą bramkę dla rywala albo tarczę dla swojej. Pierwszy do 7 wygrywa.",
    powers: { multi: "Dwie perły!", wide: "Wielka bramka!", shield: "Tarcza!" },
    blocked: "Zablokowane!",
    replay: "POWTÓRKA",
    skip: "Dotknij, by pominąć",
    firstTo: (n) => `Pierwszy do ${n}`,
    score: "Wynik",
    bestShot: "Najmocniejszy strzał",
    keys: "Mysz · W A S D · P",
    keys2p: "G1: mysz / W A S D · G2: strzałki",
    quips: {
      start: [
        "Start! Perła jest po twojej stronie!",
        "Jedziemy z cymbergajem!",
        "Patrz, jak mknie mój odbijak!",
      ],
      youScore: [
        "Bum! Piękny strzał!",
        "Ej, ten był szybki!",
        "Masz mnie!",
      ],
      hopScores: ["Gol dla Hopsa!", "Hehe, tuż obok ciebie!", "Jest jeden!"],
      bigShot: ["Wow, ale smash!", "Ta perła leci!"],
      save: ["Obroniłem!", "Nie tym razem!"],
      matchPoint: "Piłka meczowa dla ciebie!",
      hopMatchPoint: "Piłka meczowa dla mnie!",
      p1Scores: ["Gracz 1 zdobywa gola!", "Punkt dla Gracza 1!"],
      p2Scores: ["Gracz 2 zdobywa gola!", "Punkt dla Gracza 2!"],
    },
    teach: {
      hello:
        "Pokażę ci, gdzie stać i gdzie strzelać. Perła porusza się trochę wolniej, gdy uczę.",
      defend:
        "Stań na linii między perłą a swoją bramką: wtedy prosty strzał uderzy w twój odbijak.",
      block:
        "Leci na ciebie! Przesuń się na świecące miejsce przed bramką, by ją zablokować.",
      straight:
        "Za moim odbijakiem jest luka: uderz perłę prosto wzdłuż kropkowanej linii.",
      bank: "Blokuję środek, więc odbij: puść perłę od bandy wzdłuż kropkowanej linii.",
      around:
        "Perła jest za tobą: obejdź ją, żeby nie wbić jej do własnej bramki.",
      reach:
        "Przeciągnij odbijak przez perłę, nie tylko jej dotykaj: prędkość odbijaka staje się jej prędkością.",
      practice:
        "Mecz z trenerem: to trening, więc nie liczy się do twojego rekordu.",
    },
  },
  nl: {
    help: "Beweeg de muis om je paddle te laten glijden. Schiet de parel in het doel van Hops. Wie als eerste 7 punten haalt, wint.",
    helpTouch:
      "Sleep je paddle over jouw helft van de tafel. Schiet de parel in het doel van Hops. Wie als eerste 7 punten haalt, wint.",
    help2p:
      "Speler 1: muis of W A S D. Speler 2: pijltjestoetsen. Wie als eerste 7 punten haalt, wint.",
    help2pTouch:
      "Elke speler sleept een paddle over de eigen helft. Wie als eerste 7 punten haalt, wint.",
    start: "Klik om te starten",
    startTouch: "Tik om te starten",
    start2p: "Tik om te beginnen",
    paused: "Pauze: tik om verder te spelen",
    pause: "Pauze",
    resume: "Hervatten",
    goal: "Goal!",
    you: "Jij",
    hop: "Hops",
    p1: "P1",
    p2: "P2",
    party: "Party",
    partySub: "Power-ups op tafel",
    helpParty: "Party: schiet de parel door de gloeiende tokens voor power-ups: een tweede parel, een groter doel voor je tegenstander of een schild voor jouw doel. Wie als eerste 7 punten haalt, wint.",
    powers: { multi: "Twee parels!", wide: "Groot doel!", shield: "Schild!" },
    blocked: "Geblokkeerd!",
    replay: "HERHALING",
    skip: "Tik om over te slaan",
    firstTo: (n) => `Eerste tot ${n}`,
    score: "Score",
    bestShot: "Hardste schot",
    keys: "Muis · W A S D · P",
    keys2p: "P1: muis / W A S D · P2: pijltjes",
    quips: {
      start: [
        "Klaar? De parel ligt aan jouw kant!",
        "Op naar een potje airhockey!",
        "Kijk maar hoe mijn paddle gaat!",
      ],
      youScore: [
        "Knal! Mooi schot!",
        "Hé, die ging snel!",
        "Je hebt me te pakken!",
      ],
      hopScores: ["Goal voor Hops!", "Hehe, lekker langs je heen!", "Raak!"],
      bigShot: ["Wow, wat een smash!", "Die parel vliegt!"],
      save: ["Gered!", "Deze keer niet!"],
      matchPoint: "Matchpoint voor jou!",
      hopMatchPoint: "Matchpoint voor mij!",
      p1Scores: ["Speler 1 scoort!", "Punt voor speler 1!"],
      p2Scores: ["Speler 2 scoort!", "Punt voor speler 2!"],
    },
    teach: {
      hello:
        "Ik laat je zien waar je moet staan en waar je op moet mikken. Terwijl ik uitleg, beweegt de parel wat langzamer.",
      defend:
        "Ga op de lijn staan tussen de parel en jouw doel: dan raakt een recht schot je paddle.",
      block:
        "Hij komt op je af! Schuif naar de gloeiende plek voor je doel om hem te blokkeren.",
      straight:
        "Naast mijn paddle zit een gat: schiet de parel recht door de stippellijn.",
      bank: "Ik blokkeer het midden, dus speel via de band: laat de parel van de rand kaatsen langs de stippellijn.",
      around:
        "De parel ligt achter je: ga er omheen, zodat je hem niet in je eigen doel stoot.",
      reach:
        "Zwaai door de parel heen, tik hem niet alleen aan: de snelheid van je paddle wordt zijn snelheid.",
      practice:
        "Wedstrijd met coach: dit is oefenen, dus het telt niet mee voor je record.",
    },
  },
  sv: {
    help: "Flytta musen för att styra din klubba. Slå in pärlan i Hops mål. Först till 7 vinner.",
    helpTouch:
      "Dra din klubba på din halva av bordet. Slå in pärlan i Hops mål. Först till 7 vinner.",
    help2p:
      "Spelare 1: mus eller W A S D. Spelare 2: piltangenter. Först till 7 vinner.",
    help2pTouch:
      "Var och en drar en klubba på sin egen halva. Först till 7 vinner.",
    start: "Klicka för att starta",
    startTouch: "Tryck för att starta",
    start2p: "Tryck för match",
    paused: "Pausad: tryck för att spela",
    pause: "Paus",
    resume: "Fortsätt",
    goal: "Mål!",
    you: "Du",
    hop: "Hops",
    p1: "S1",
    p2: "S2",
    party: "Party",
    partySub: "Power-ups på bordet",
    helpParty: "Party: skicka pärlan genom de lysande symbolerna för att få power-ups: en andra pärla, ett större mål för motståndaren eller en sköld för ditt eget. Först till 7 vinner.",
    powers: { multi: "Två pärlor!", wide: "Stort mål!", shield: "Sköld!" },
    blocked: "Blockerat!",
    replay: "REPRIS",
    skip: "Tryck för att hoppa över",
    firstTo: (n) => `Först till ${n}`,
    score: "Poäng",
    bestShot: "Hårdaste skottet",
    keys: "Mus · W A S D · P",
    keys2p: "S1: mus / W A S D · S2: pilar",
    quips: {
      start: [
        "Redo? Pärlan är på din sida!",
        "Nu spelar vi airhockey!",
        "Kolla in min klubba!",
      ],
      youScore: [
        "Pang! Fint skott!",
        "Oj, den var snabb!",
        "Du fick mig!",
      ],
      hopScores: ["Mål för Hops!", "Hehe, rakt förbi dig!", "Där satt den!"],
      bigShot: ["Oj, vilken smash!", "Pärlan flyger!"],
      save: ["Räddad!", "Inte den här gången!"],
      matchPoint: "Matchboll för dig!",
      hopMatchPoint: "Matchboll för mig!",
      p1Scores: ["Spelare 1 gör mål!", "Poäng till spelare 1!"],
      p2Scores: ["Spelare 2 gör mål!", "Poäng till spelare 2!"],
    },
    teach: {
      hello:
        "Jag visar dig var du ska stå och vart du ska skjuta. Pärlan rör sig lite långsammare medan jag lär ut.",
      defend:
        "Ställ dig på linjen mellan pärlan och ditt mål: då träffar ett rakt skott din klubba.",
      block:
        "Den kommer mot dig! Glid till den lysande platsen framför ditt mål för att blockera.",
      straight:
        "Det finns en lucka förbi min klubba: slå pärlan rakt igenom den prickade linjen.",
      bank: "Jag blockerar mitten, så slå via banden: låt pärlan studsa mot kanten längs den prickade linjen.",
      around:
        "Pärlan ligger bakom dig: gå runt den så att du inte knuffar in den i ditt eget mål.",
      reach:
        "Svinga igenom pärlan, nudda den inte bara: klubbans fart blir pärlans fart.",
      practice:
        "Coachad match: det är träning, så den räknas inte till ditt rekord.",
    },
  },
  ja: {
    help: "マウスを動かしてマレットを滑らせます。パールをHopsのゴールに打ち込もう。先に7点取った人の勝ちです。",
    helpTouch:
      "自分の側でマレットをドラッグします。パールをHopsのゴールに打ち込もう。先に7点取った人の勝ちです。",
    help2p:
      "プレイヤー1：マウスまたは W A S D。プレイヤー2：矢印キー。先に7点取った人の勝ちです。",
    help2pTouch:
      "それぞれ自分の側でマレットをドラッグします。先に7点取った人の勝ちです。",
    start: "クリックでスタート",
    startTouch: "タップでスタート",
    start2p: "タップで対戦",
    paused: "一時停止中：タップで再開",
    pause: "一時停止",
    resume: "再開",
    goal: "ゴール！",
    you: "あなた",
    hop: "Hops",
    p1: "P1",
    p2: "P2",
    party: "パーティー",
    partySub: "テーブルにパワーアップ",
    helpParty: "パーティー：光るトークンにパールを通すとパワーアップ！パールが2個に増えたり、相手のゴールが大きくなったり、自分のゴールにシールドがついたりします。先に7点取った人の勝ちです。",
    powers: { multi: "パール2個！", wide: "ゴール拡大！", shield: "シールド！" },
    blocked: "ブロック！",
    replay: "リプレイ",
    skip: "タップでスキップ",
    firstTo: (n) => `先に${n}点`,
    score: "スコア",
    bestShot: "最強ショット",
    keys: "マウス · W A S D · P",
    keys2p: "P1：マウス / W A S D · P2：矢印キー",
    quips: {
      start: [
        "準備はいい？パールはそっちからだよ！",
        "エアホッケーで遊ぼう！",
        "ぼくのマレットさばきを見てて！",
      ],
      youScore: [
        "スパーン！ナイスショット！",
        "わっ、今のは速かった！",
        "やられた！",
      ],
      hopScores: ["Hopsのゴール！", "えへへ、横を抜けたよ！", "1点いただき！"],
      bigShot: ["わあ、すごいスマッシュ！", "パールが飛んでる！"],
      save: ["止めたよ！", "今回はだめ！"],
      matchPoint: "あと1点で勝ちだよ！",
      hopMatchPoint: "ぼくはあと1点で勝ち！",
      p1Scores: ["プレイヤー1の得点！", "プレイヤー1に1点！"],
      p2Scores: ["プレイヤー2の得点！", "プレイヤー2に1点！"],
    },
    teach: {
      hello:
        "立つ場所と打つ場所を教えるね。教えている間は、パールを少しゆっくり動かすよ。",
      defend:
        "パールと自分のゴールを結ぶ線の上に立とう。まっすぐ飛んできても、マレットに当たるよ。",
      block:
        "こっちに来たよ！ゴールの前で光っている場所へ動いて、ブロックしよう。",
      straight:
        "ぼくのマレットの横にすきまがあるよ。点線の方向へ、パールをまっすぐ打ち抜こう。",
      bank: "真ん中はぼくが守っているから、バンクショットだ。点線のとおりに、パールを壁に当てて跳ね返そう。",
      around:
        "パールが後ろにあるよ。自分のゴールに入れないよう、回り込んで打とう。",
      reach:
        "パールにちょんと触れるだけじゃなく、振り抜こう。マレットの速さがそのままパールの速さになるよ。",
      practice:
        "コーチ付きの対戦だよ。練習なので、記録には残らないよ。",
    },
  },
  ko: {
    help: "마우스를 움직여 말렛을 미세요. 퍽을 홉스의 골대에 넣으세요. 7점 먼저면 승리.",
    helpTouch:
      "내 쪽 테이블에서 말렛을 끌어 움직이세요. 퍽을 홉스의 골대에 넣으세요. 7점 먼저면 승리.",
    help2p:
      "1P: 마우스 또는 W A S D. 2P: 방향키. 7점 먼저면 승리.",
    help2pTouch:
      "각자 자기 쪽에서 말렛을 끌어 움직여요. 7점 먼저면 승리.",
    start: "클릭해서 시작",
    startTouch: "눌러서 시작",
    start2p: "눌러서 대결 시작",
    paused: "일시 정지: 눌러서 계속",
    pause: "일시 정지",
    resume: "계속",
    goal: "골!",
    you: "나",
    hop: "홉스",
    p1: "1P",
    p2: "2P",
    party: "파티",
    partySub: "테이블 위 파워업",
    helpParty: "파티: 빛나는 토큰으로 퍽을 보내 파워업을 받으세요. 퍽 두 개, 상대 골대 크게, 내 골대 방패. 7점 먼저면 승리.",
    powers: { multi: "퍽 두 개!", wide: "골대 확대!", shield: "방패!" },
    blocked: "막았다!",
    replay: "리플레이",
    skip: "눌러서 건너뛰기",
    firstTo: (n) => `${n}점 먼저`,
    score: "점수",
    bestShot: "가장 강한 샷",
    keys: "마우스 · W A S D · P",
    keys2p: "1P: 마우스 / W A S D · 2P: 방향키",
    quips: {
      start: [
        "준비됐어? 퍽은 네 쪽이야!",
        "에어하키 한판 하자!",
        "내 말렛 실력 좀 봐!",
      ],
      youScore: [
        "쾅! 멋진 샷!",
        "와, 진짜 빨랐어!",
        "당했다!",
      ],
      hopScores: ["홉스 골!", "헤헤, 바로 옆으로 지나갔지!", "하나 넣었다!"],
      bigShot: ["와, 엄청난 스매시!", "퍽이 날아간다!"],
      save: ["막았다!", "이번엔 안 돼!"],
      matchPoint: "네 매치 포인트야!",
      hopMatchPoint: "내 매치 포인트야!",
      p1Scores: ["1P 득점!", "1P 점수!"],
      p2Scores: ["2P 득점!", "2P 점수!"],
    },
    teach: {
      hello:
        "어디에 서고 어디로 쏠지 알려 줄게. 가르치는 동안 퍽이 조금 느려져.",
      defend:
        "퍽과 내 골대 사이 선 위에 서. 그러면 직선 슛이 말렛에 맞아.",
      block:
        "너한테 온다! 골대 앞 빛나는 곳으로 미끄러져서 막아.",
      straight:
        "내 말렛 옆에 틈이 있어. 점선을 따라 퍽을 곧장 쳐.",
      bank: "내가 가운데를 막고 있으니 쿠션을 써. 점선을 따라 벽에 튕겨.",
      around:
        "퍽이 네 뒤에 있어. 돌아서 가야 네 골대에 넣지 않아.",
      reach:
        "퍽을 살짝 대지 말고 끝까지 휘둘러. 말렛 속도가 퍽 속도가 돼.",
      practice:
        "코치 받는 경기라 연습이야. 기록에는 들어가지 않아.",
    },
  },
};
