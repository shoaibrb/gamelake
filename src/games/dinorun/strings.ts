import type { Locale } from "@/lib/i18n";
import type { TipKind } from "./teach";

export type DinoRunStrings = {
  help: string;
  helpTouch: string;
  /** One short line under the trail on phones. */
  hint: string;
  /** Start button over the trail. */
  start: string;
  startTouch: string;
  paused: string;
  pause: string;
  resume: string;
  /** The on-screen duck button (phones). */
  duck: string;
  jump: string;
  distance: string;
  berries: string;
  lives: string;
  m: (n: number) => string;
  overTitle: string;
  overBody: string;
  /** Short words drawn over the obstacle Hops marks in Teach me. */
  tags: { jump: string; hold: string; duck: string };
  race: {
    intro: string;
    help: string;
    /** Under the opponent's ghost once they've crashed. */
    ghostOut: (m: number) => string;
  };
  teach: {
    hello: string;
    practice: string;
    ready: string;
    on: Record<TipKind, string>;
  };
  hop: {
    start: string[];
    milestone: (m: number) => string;
    berry: string[];
    close: string[];
    oops: string[];
    last: string;
    night: string;
    newBest: string;
  };
};

export const dinoRunStrings: Record<Locale, DinoRunStrings> = {
  en: {
    help: "Space or ↑ to jump (hold it to jump higher), ↓ to duck, P to pause. Jump the reeds, rocks and logs, duck under dragonflies.",
    helpTouch:
      "Tap to jump, hold for a higher jump. Swipe down (or press the duck button) to duck under dragonflies.",
    start: "Press Space to run",
    startTouch: "Tap to run",
    paused: "Paused. Tap to go on",
    pause: "Pause",
    resume: "Go on",
    duck: "Duck",
    jump: "Jump",
    distance: "Distance",
    berries: "Berries",
    hint: "Tap: jump · Hold: higher · Swipe ↓: duck",
    lives: "Hearts",
    m: (n) => `${n} m`,
    overTitle: "Bonk!",
    overBody: "Your dino tripped. Run again?",
    tags: { jump: "JUMP!", hold: "HOLD!", duck: "DUCK!" },
    race: {
      intro: "Same trail for both of you. Go furthest to win!",
      help: "You both run the same course at the same speed. The ghost dino is your opponent. Whoever runs furthest wins (3 minutes at most).",
      ghostOut: (m) => `out at ${m} m`,
    },
    teach: {
      hello:
        "I'll mark the next obstacle and shout when to jump or duck. Coached runs are practice: no best score.",
      practice:
        "Coached runs are practice, so this distance isn't saved as your best.",
      ready: "Get ready… wait for the marker to turn green.",
      on: {
        reed: "Jump now! Reeds are too tall to run through.",
        rock: "Jump now! Hops over the rock before you trip on it.",
        logTap: "Jump now! A quick hop clears this short log.",
        logHold: "Jump and hold! This log is long, so you need a big jump.",
        pair: "Jump and hold! Two in a row: one big jump clears both.",
        flyLow: "Jump now! This dragonfly flies low, so go over it.",
        flyMid: "Duck now! This dragonfly is at head height: go under it.",
        flyHigh: "Keep running: that dragonfly is high above your head.",
        drop: "Swipe down! Drop fast and land before the next one.",
        berries: "All clear. Jump to grab the berries up high!",
        clear: "All clear. Keep running and watch the right side.",
        bigJump:
          "Jump and hold! At this speed a big jump clears it more safely.",
      },
    },
    hop: {
      start: ["Ready, set, run!", "Go, dino, go!", "Off we go!"],
      milestone: (m) => `${m} metres! Keep going!`,
      berry: ["Yum, berries!", "Tasty!", "Berry nice!"],
      close: ["Phew, close one!", "Just made it!", "Whoa, nice jump!"],
      oops: ["Ouch! Shake it off!", "Bonk! Keep running!"],
      last: "Last heart, careful!",
      night: "Night run! Watch closely.",
      newBest: "New best run!",
    },
  },
  es: {
    help: "Espacio o ↑ para saltar (mantén para saltar más alto), ↓ para agacharte, P para pausar. Salta juncos, rocas y troncos, agáchate bajo las libélulas.",
    helpTouch:
      "Toca para saltar, mantén para saltar más alto. Desliza hacia abajo (o pulsa el botón de agacharse) para pasar bajo las libélulas.",
    start: "Pulsa Espacio para correr",
    startTouch: "Toca para correr",
    paused: "En pausa. Toca para seguir",
    pause: "Pausa",
    resume: "Seguir",
    duck: "Agacharse",
    jump: "Saltar",
    distance: "Distancia",
    berries: "Bayas",
    hint: "Toca: saltar · Mantén: más alto · Desliza ↓: agacharse",
    lives: "Corazones",
    m: (n) => `${n} m`,
    overTitle: "¡Pum!",
    overBody: "Tu dino se tropezó. ¿Otra carrera?",
    tags: { jump: "¡SALTA!", hold: "¡MANTÉN!", duck: "¡ABAJO!" },
    race: {
      intro: "El mismo sendero para los dos. ¡Gana quien llegue más lejos!",
      help: "Los dos corren el mismo recorrido a la misma velocidad. El dino fantasma es tu rival. Gana quien llegue más lejos (3 minutos como máximo).",
      ghostOut: (m) => `fuera a los ${m} m`,
    },
    teach: {
      hello:
        "Marcaré el siguiente obstáculo y te diré cuándo saltar o agacharte. Las carreras con ayuda son de práctica: no cuentan como récord.",
      practice:
        "Las carreras con ayuda son de práctica, así que esta distancia no se guarda como récord.",
      ready: "Prepárate… espera a que la marca se ponga verde.",
      on: {
        reed: "¡Salta ya! Los juncos son demasiado altos para pasar corriendo.",
        rock: "¡Salta ya! Pasa por encima de la roca antes de tropezar.",
        logTap: "¡Salta ya! Un saltito basta para este tronco corto.",
        logHold:
          "¡Salta y mantén! Este tronco es largo: necesitas un salto grande.",
        pair: "¡Salta y mantén! Hay dos seguidos: un salto grande pasa los dos.",
        flyLow: "¡Salta ya! Esta libélula vuela bajo, pasa por encima.",
        flyMid:
          "¡Agáchate ya! Esta libélula va a la altura de la cabeza: pasa por debajo.",
        flyHigh: "Sigue corriendo: esa libélula vuela muy por encima de ti.",
        drop: "¡Desliza hacia abajo! Baja rápido y aterriza antes del siguiente.",
        berries: "Camino libre. ¡Salta para coger las bayas de arriba!",
        clear: "Camino libre. Sigue corriendo y mira a la derecha.",
        bigJump:
          "¡Salta y mantén! A esta velocidad, un salto grande lo pasa con más margen.",
      },
    },
    hop: {
      start: [
        "Preparados, listos, ¡a correr!",
        "¡Vamos, dino!",
        "¡Allá vamos!",
      ],
      milestone: (m) => `¡${m} metros! ¡Sigue así!`,
      berry: ["¡Ñam, bayas!", "¡Qué ricas!", "¡Bayas!"],
      close: ["¡Uf, por poco!", "¡Justo a tiempo!", "¡Buen salto!"],
      oops: ["¡Ay! ¡Sigue!", "¡Pum! ¡A correr!"],
      last: "¡Último corazón, cuidado!",
      night: "¡Carrera nocturna! Mira bien.",
      newBest: "¡Nuevo récord!",
    },
  },
  pt: {
    help: "Espaço ou ↑ para pular (segure para pular mais alto), ↓ para abaixar, P para pausar. Pule juncos, pedras e troncos, abaixe sob as libélulas.",
    helpTouch:
      "Toque para pular, segure para pular mais alto. Deslize para baixo (ou use o botão de abaixar) para passar sob as libélulas.",
    start: "Aperte Espaço para correr",
    startTouch: "Toque para correr",
    paused: "Pausado. Toque para continuar",
    pause: "Pausar",
    resume: "Continuar",
    duck: "Abaixar",
    jump: "Pular",
    distance: "Distância",
    berries: "Frutinhas",
    hint: "Toque: pular · Segure: mais alto · Deslize ↓: abaixar",
    lives: "Corações",
    m: (n) => `${n} m`,
    overTitle: "Tombo!",
    overBody: "Seu dino tropeçou. Correr de novo?",
    tags: { jump: "PULE!", hold: "SEGURE!", duck: "ABAIXE!" },
    race: {
      intro: "A mesma trilha para os dois. Quem for mais longe vence!",
      help: "Vocês correm o mesmo percurso na mesma velocidade. O dino fantasma é o seu rival. Vence quem for mais longe (no máximo 3 minutos).",
      ghostOut: (m) => `caiu em ${m} m`,
    },
    teach: {
      hello:
        "Vou marcar o próximo obstáculo e avisar quando pular ou abaixar. Corridas com ajuda são treino: não contam como recorde.",
      practice:
        "Corridas com ajuda são treino, então esta distância não vira seu recorde.",
      ready: "Prepare-se… espere a marca ficar verde.",
      on: {
        reed: "Pule agora! Os juncos são altos demais para passar correndo.",
        rock: "Pule agora! Passe por cima da pedra antes de tropeçar.",
        logTap: "Pule agora! Um pulinho passa este tronco curto.",
        logHold:
          "Pule e segure! Este tronco é comprido: precisa de um pulo grande.",
        pair: "Pule e segure! São dois seguidos: um pulo grande passa os dois.",
        flyLow: "Pule agora! Esta libélula voa baixo, passe por cima.",
        flyMid:
          "Abaixe agora! Esta libélula está na altura da cabeça: passe por baixo.",
        flyHigh: "Continue correndo: essa libélula voa bem acima de você.",
        drop: "Deslize para baixo! Desça rápido e pouse antes do próximo.",
        berries: "Caminho livre. Pule para pegar as frutinhas lá em cima!",
        clear: "Caminho livre. Continue correndo e olhe para a direita.",
        bigJump:
          "Pule e segure! Nesta velocidade, um pulo grande passa com mais folga.",
      },
    },
    hop: {
      start: [
        "Preparar, apontar, correr!",
        "Vai, dino, vai!",
        "Lá vamos nós!",
      ],
      milestone: (m) => `${m} metros! Continue!`,
      berry: ["Hum, frutinhas!", "Que delícia!", "Frutinha!"],
      close: ["Ufa, essa foi por pouco!", "Foi na hora!", "Belo pulo!"],
      oops: ["Ai! Continua!", "Tombo! Bora correr!"],
      last: "Último coração, cuidado!",
      night: "Corrida noturna! Olhe com atenção.",
      newBest: "Novo recorde!",
    },
  },
  tr: {
    help: "Zıplamak için Boşluk ya da ↑ (daha yüksek için basılı tut), eğilmek için ↓, durdurmak için P. Sazların, kayaların ve kütüklerin üstünden atla, yusufçukların altından geç.",
    helpTouch:
      "Zıplamak için dokun, daha yüksek zıplamak için basılı tut. Yusufçukların altından geçmek için aşağı kaydır (ya da eğil düğmesine bas).",
    start: "Koşmak için Boşluk'a bas",
    startTouch: "Koşmak için dokun",
    paused: "Durdu. Devam için dokun",
    pause: "Durdur",
    resume: "Devam",
    duck: "Eğil",
    jump: "Zıpla",
    distance: "Mesafe",
    berries: "Böğürtlen",
    hint: "Dokun: zıpla · Basılı tut: yüksek · Aşağı kaydır: eğil",
    lives: "Kalp",
    m: (n) => `${n} m`,
    overTitle: "Güm!",
    overBody: "Dinozorun tökezledi. Yeniden koşalım mı?",
    tags: { jump: "ZIPLA!", hold: "BASILI TUT!", duck: "EĞİL!" },
    race: {
      intro: "İkiniz için aynı patika. En uzağa giden kazanır!",
      help: "İkiniz aynı parkurda aynı hızla koşuyorsunuz. Hayalet dinozor rakibin. En uzağa koşan kazanır (en fazla 3 dakika).",
      ghostOut: (m) => `${m} m'de elendi`,
    },
    teach: {
      hello:
        "Sıradaki engeli işaretleyip ne zaman zıplayacağını ya da eğileceğini söyleyeceğim. Yardımlı koşular antrenmandır: rekor sayılmaz.",
      practice:
        "Yardımlı koşular antrenmandır, bu mesafe rekorun olarak kaydedilmez.",
      ready: "Hazır ol… işaret yeşile dönünce bas.",
      on: {
        reed: "Şimdi zıpla! Sazlar koşarak geçilemeyecek kadar uzun.",
        rock: "Şimdi zıpla! Takılmadan kayanın üstünden atla.",
        logTap: "Şimdi zıpla! Bu kısa kütük için küçük bir zıplama yeter.",
        logHold: "Zıpla ve basılı tut! Bu kütük uzun, büyük bir zıplama lazım.",
        pair: "Zıpla ve basılı tut! Arka arkaya iki engel var, büyük bir zıplama ikisini de geçer.",
        flyLow: "Şimdi zıpla! Bu yusufçuk alçaktan uçuyor, üstünden geç.",
        flyMid: "Şimdi eğil! Bu yusufçuk baş hizasında, altından geç.",
        flyHigh: "Koşmaya devam: o yusufçuk başının çok üstünde.",
        drop: "Aşağı kaydır! Hızla in ve sıradakinden önce yere bas.",
        berries: "Yol açık. Yukarıdaki böğürtlenler için zıpla!",
        clear: "Yol açık. Koşmaya devam et ve sağa bak.",
        bigJump:
          "Zıpla ve basılı tut! Bu hızda büyük bir zıplama onu daha rahat geçer.",
      },
    },
    hop: {
      start: ["Hazır, işte, koş!", "Hadi dinozor, koş!", "Vırak! Başlıyoruz!"],
      milestone: (m) => `${m} metre! Devam!`,
      berry: ["Mmm, böğürtlen!", "Çok lezzetli!", "Böğürtlen!"],
      close: ["Oh, kıl payı!", "Tam zamanında!", "Harika zıplama!"],
      oops: ["Ah! Devam et!", "Güm! Koşmaya devam!"],
      last: "Son kalp, dikkat!",
      night: "Gece koşusu! Dikkatli bak.",
      newBest: "Yeni rekor!",
    },
  },
  fr: {
    help: "Espace ou ↑ pour sauter (maintenez pour sauter plus haut), ↓ pour se baisser, P pour la pause. Sautez les roseaux, rochers et rondins, baissez-vous sous les libellules.",
    helpTouch:
      "Touchez pour sauter, maintenez pour sauter plus haut. Glissez vers le bas (ou appuyez sur le bouton) pour passer sous les libellules.",
    start: "Appuyez sur Espace pour courir",
    startTouch: "Touchez pour courir",
    paused: "Pause. Touchez pour continuer",
    pause: "Pause",
    resume: "Continuer",
    duck: "Se baisser",
    jump: "Sauter",
    distance: "Distance",
    berries: "Baies",
    hint: "Touchez : sauter · Maintenez : plus haut · Glissez ↓ : se baisser",
    lives: "Cœurs",
    m: (n) => `${n} m`,
    overTitle: "Boum !",
    overBody: "Votre dino a trébuché. On recourt ?",
    tags: { jump: "SAUTEZ !", hold: "TENEZ !", duck: "BAISSEZ-VOUS !" },
    race: {
      intro: "Le même sentier pour vous deux. Le plus loin gagne !",
      help: "Vous courez tous les deux le même parcours à la même vitesse. Le dino fantôme est votre adversaire. Celui qui va le plus loin gagne (3 minutes au maximum).",
      ghostOut: (m) => `tombé à ${m} m`,
    },
    teach: {
      hello:
        "Je marque le prochain obstacle et je dis quand sauter ou se baisser. Les courses guidées sont de l'entraînement : pas de record.",
      practice:
        "Les courses guidées sont de l'entraînement, cette distance n'est donc pas gardée comme record.",
      ready: "Préparez-vous… attendez que la marque devienne verte.",
      on: {
        reed: "Sautez ! Les roseaux sont trop hauts pour passer en courant.",
        rock: "Sautez ! Passez par-dessus le rocher avant de trébucher.",
        logTap: "Sautez ! Un petit saut suffit pour ce rondin court.",
        logHold: "Sautez et tenez ! Ce rondin est long, il faut un grand saut.",
        pair: "Sautez et tenez ! Deux à la suite : un grand saut passe les deux.",
        flyLow: "Sautez ! Cette libellule vole bas, passez par-dessus.",
        flyMid:
          "Baissez-vous ! Cette libellule est à hauteur de tête : passez dessous.",
        flyHigh:
          "Continuez de courir : cette libellule vole bien au-dessus de vous.",
        drop: "Glissez vers le bas ! Redescendez vite et atterrissez avant le suivant.",
        berries:
          "La voie est libre. Sautez pour attraper les baies en hauteur !",
        clear: "La voie est libre. Continuez et surveillez la droite.",
        bigJump:
          "Sautez et tenez ! À cette vitesse, un grand saut passe plus facilement.",
      },
    },
    hop: {
      start: [
        "À vos marques, prêts, courez !",
        "Allez, dino !",
        "C'est parti !",
      ],
      milestone: (m) => `${m} mètres ! Continue !`,
      berry: ["Miam, des baies !", "Délicieux !", "Des baies !"],
      close: ["Ouf, c'était juste !", "Pile à temps !", "Joli saut !"],
      oops: ["Aïe ! On continue !", "Boum ! Cours encore !"],
      last: "Dernier cœur, prudence !",
      night: "Course de nuit ! Regarde bien.",
      newBest: "Nouveau record !",
    },
  },
  de: {
    help: "Leertaste oder ↑ zum Springen (gedrückt halten für höhere Sprünge), ↓ zum Ducken, P für Pause. Spring über Schilf, Steine und Baumstämme, duck dich unter Libellen.",
    helpTouch:
      "Tippen zum Springen, halten für einen höheren Sprung. Nach unten wischen (oder die Duck-Taste) und unter Libellen durchducken.",
    start: "Leertaste zum Loslaufen",
    startTouch: "Tippen zum Loslaufen",
    paused: "Pause. Tippen zum Weiterlaufen",
    pause: "Pause",
    resume: "Weiter",
    duck: "Ducken",
    jump: "Springen",
    distance: "Strecke",
    berries: "Beeren",
    hint: "Tippen: springen · Halten: höher · Nach unten wischen: ducken",
    lives: "Herzen",
    m: (n) => `${n} m`,
    overTitle: "Bumm!",
    overBody: "Dein Dino ist gestolpert. Noch ein Lauf?",
    tags: { jump: "SPRING!", hold: "HALTEN!", duck: "DUCKEN!" },
    race: {
      intro: "Derselbe Pfad für euch beide. Wer am weitesten kommt, gewinnt!",
      help: "Ihr lauft dieselbe Strecke mit demselben Tempo. Der Geister-Dino ist dein Gegner. Wer am weitesten läuft, gewinnt (höchstens 3 Minuten).",
      ghostOut: (m) => `raus bei ${m} m`,
    },
    teach: {
      hello:
        "Ich markiere das nächste Hindernis und rufe, wann du springen oder dich ducken sollst. Läufe mit Hilfe sind Training: kein Rekord.",
      practice:
        "Läufe mit Hilfe sind Training, deshalb zählt diese Strecke nicht als Rekord.",
      ready: "Mach dich bereit… warte, bis die Markierung grün wird.",
      on: {
        reed: "Jetzt springen! Schilf ist zu hoch zum Durchlaufen.",
        rock: "Jetzt springen! Über den Stein, bevor du stolperst.",
        logTap:
          "Jetzt springen! Ein kleiner Hüpfer reicht für diesen kurzen Stamm.",
        logHold:
          "Springen und halten! Dieser Stamm ist lang, du brauchst einen großen Sprung.",
        pair: "Springen und halten! Zwei hintereinander: Ein großer Sprung schafft beide.",
        flyLow: "Jetzt springen! Diese Libelle fliegt tief, also drüber.",
        flyMid: "Jetzt ducken! Diese Libelle fliegt auf Kopfhöhe: unten durch.",
        flyHigh: "Lauf weiter: Diese Libelle fliegt hoch über deinem Kopf.",
        drop: "Nach unten wischen! Schnell runter und vor dem nächsten landen.",
        berries: "Alles frei. Spring nach den Beeren da oben!",
        clear: "Alles frei. Lauf weiter und behalte die rechte Seite im Blick.",
        bigJump:
          "Springen und halten! Bei diesem Tempo schafft ein großer Sprung es sicherer.",
      },
    },
    hop: {
      start: [
        "Auf die Plätze, fertig, los!",
        "Lauf, Dino, lauf!",
        "Los geht's!",
      ],
      milestone: (m) => `${m} Meter! Weiter so!`,
      berry: ["Mmh, Beeren!", "Lecker!", "Beeren!"],
      close: ["Puh, knapp!", "Gerade noch!", "Toller Sprung!"],
      oops: ["Autsch! Weiter!", "Bumm! Lauf weiter!"],
      last: "Letztes Herz, vorsichtig!",
      night: "Nachtlauf! Gut hinschauen.",
      newBest: "Neuer Rekord!",
    },
  },
  it: {
    help: "Spazio o ↑ per saltare (tienilo premuto per saltare più in alto), ↓ per abbassarti, P per la pausa. Salta canne, sassi e tronchi, abbassati sotto le libellule.",
    helpTouch:
      "Tocca per saltare, tieni premuto per un salto più alto. Scorri verso il basso (o premi il pulsante per abbassarti) per passare sotto le libellule.",
    start: "Premi Spazio per correre",
    startTouch: "Tocca per correre",
    paused: "In pausa. Tocca per continuare",
    pause: "Pausa",
    resume: "Continua",
    duck: "Abbassati",
    jump: "Salta",
    distance: "Distanza",
    berries: "Bacche",
    hint: "Tocca: salta · Tieni premuto: più in alto · Scorri ↓: abbassati",
    lives: "Cuori",
    m: (n) => `${n} m`,
    overTitle: "Bonk!",
    overBody: "Il tuo dino è inciampato. Corri ancora?",
    tags: { jump: "SALTA!", hold: "TIENI!", duck: "ABBASSATI!" },
    race: {
      intro: "Stesso sentiero per tutti e due. Chi arriva più lontano vince!",
      help: "Correte entrambi sullo stesso percorso alla stessa velocità. Il dino fantasma è il tuo avversario. Vince chi corre più lontano (massimo 3 minuti).",
      ghostOut: (m) => `fuori a ${m} m`,
    },
    teach: {
      hello:
        "Ti segno il prossimo ostacolo e ti dico quando saltare o abbassarti. Le corse guidate sono allenamento: niente record.",
      practice:
        "Le corse guidate sono allenamento, quindi questa distanza non viene salvata come record.",
      ready: "Preparati… aspetta che il segnale diventi verde.",
      on: {
        reed: "Salta adesso! Le canne sono troppo alte per passarci in mezzo.",
        rock: "Salta adesso! Superalo con un balzo prima di inciampare nel sasso.",
        logTap: "Salta adesso! Un saltino veloce supera questo tronco corto.",
        logHold: "Salta e tieni premuto! Questo tronco è lungo, ti serve un salto grande.",
        pair: "Salta e tieni premuto! Sono due di fila: un salto grande li supera entrambi.",
        flyLow: "Salta adesso! Questa libellula vola bassa, quindi passaci sopra.",
        flyMid: "Abbassati adesso! Questa libellula è all’altezza della testa: passa sotto.",
        flyHigh: "Continua a correre: quella libellula è molto più in alto della tua testa.",
        drop: "Scorri verso il basso! Abbassati in fretta e atterra prima del prossimo.",
        berries: "Via libera. Salta per prendere le bacche in alto!",
        clear: "Via libera. Continua a correre e tieni d’occhio il lato destro.",
        bigJump:
          "Salta e tieni premuto! A questa velocità un salto grande lo supera con più sicurezza.",
      },
    },
    hop: {
      start: ["Pronti, partenza, via!", "Vai, dino, vai!", "Si parte!"],
      milestone: (m) => `${m} metri! Non mollare!`,
      berry: ["Gnam, bacche!", "Che bontà!", "Bacche top!"],
      close: ["Uff, per un pelo!", "Ce l’hai fatta per un soffio!", "Wow, bel salto!"],
      oops: ["Ahi! Scrollatela di dosso!", "Bonk! Continua a correre!"],
      last: "Ultimo cuore, attento!",
      night: "Corsa notturna! Occhi aperti.",
      newBest: "Nuovo record!",
    },
  },
  pl: {
    help: "Spacja lub ↑ – skok (przytrzymaj, by skoczyć wyżej), ↓ – schylenie się, P – pauza. Przeskakuj trzciny, kamienie i kłody, a przed ważkami się schylaj.",
    helpTouch:
      "Stuknij, by skoczyć, przytrzymaj, by skoczyć wyżej. Przesuń palcem w dół (albo użyj przycisku), by schylić się przed ważkami.",
    start: "Naciśnij spację, by biec",
    startTouch: "Stuknij, by biec",
    paused: "Pauza. Stuknij, by grać dalej",
    pause: "Pauza",
    resume: "Dalej",
    duck: "Schyl się",
    jump: "Skok",
    distance: "Dystans",
    berries: "Jagody",
    hint: "Stuknij: skok · Przytrzymaj: wyżej · Przesuń ↓: schyl się",
    lives: "Serca",
    m: (n) => `${n} m`,
    overTitle: "Bum!",
    overBody: "Twój dino się potknął. Biegniesz jeszcze raz?",
    tags: { jump: "SKOK!", hold: "TRZYMAJ!", duck: "SCHYL SIĘ!" },
    race: {
      intro: "Ta sama ścieżka dla was obojga. Kto dobiegnie dalej, wygrywa!",
      help: "Oboje biegniecie po tej samej trasie w tym samym tempie. Dino-duch to twój rywal. Wygrywa ten, kto dobiegnie dalej (maksymalnie 3 minuty).",
      ghostOut: (m) => `odpada na ${m} m`,
    },
    teach: {
      hello:
        "Zaznaczę następną przeszkodę i krzyknę, kiedy skoczyć albo się schylić. Biegi z trenerem to trening: bez rekordu.",
      practice:
        "Biegi z trenerem to trening, więc ten dystans nie zapisze się jako twój rekord.",
      ready: "Przygotuj się… poczekaj, aż znacznik zrobi się zielony.",
      on: {
        reed: "Skacz teraz! Trzciny są za wysokie, żeby przez nie przebiec.",
        rock: "Skacz teraz! Przeskocz kamień, zanim się o niego potkniesz.",
        logTap: "Skacz teraz! Krótki skok wystarczy, żeby pokonać tę niską kłodę.",
        logHold: "Skocz i przytrzymaj! Ta kłoda jest długa, więc potrzebny ci duży skok.",
        pair: "Skocz i przytrzymaj! Dwie z rzędu: jeden duży skok przeniesie cię nad obiema.",
        flyLow: "Skacz teraz! Ta ważka leci nisko, więc przeskocz nad nią.",
        flyMid: "Schyl się teraz! Ta ważka leci na wysokości głowy: przejdź pod nią.",
        flyHigh: "Biegnij dalej: ta ważka jest wysoko nad twoją głową.",
        drop: "Przesuń palcem w dół! Opadnij szybko i wyląduj przed następną przeszkodą.",
        berries: "Czysto. Skocz po jagody wysoko w górze!",
        clear: "Czysto. Biegnij dalej i patrz na prawą stronę.",
        bigJump:
          "Skocz i przytrzymaj! Przy takiej prędkości duży skok jest bezpieczniejszy.",
      },
    },
    hop: {
      start: ["Do biegu, gotowi, start!", "Dalej, dino, dalej!", "Ruszamy!"],
      milestone: (m) => `${m} m! Biegnij dalej!`,
      berry: ["Mniam, jagody!", "Pyszne!", "Jagódka w sam raz!"],
      close: ["Uff, było blisko!", "Udało się w ostatniej chwili!", "Wow, super skok!"],
      oops: ["Au! Otrząśnij się!", "Bum! Biegnij dalej!"],
      last: "Ostatnie serce, uważaj!",
      night: "Nocny bieg! Uważaj.",
      newBest: "Nowy rekord!",
    },
  },
  nl: {
    help: "Spatie of ↑ om te springen (houd ingedrukt voor een hogere sprong), ↓ om te bukken, P voor pauze. Spring over riet, stenen en boomstammen en buk onder libellen door.",
    helpTouch:
      "Tik om te springen, houd vast voor een hogere sprong. Veeg omlaag (of druk op de bukknop) om onder libellen door te bukken.",
    start: "Druk op spatie om te rennen",
    startTouch: "Tik om te rennen",
    paused: "Gepauzeerd. Tik om door te gaan",
    pause: "Pauze",
    resume: "Verder",
    duck: "Bukken",
    jump: "Springen",
    distance: "Afstand",
    berries: "Bessen",
    hint: "Tik: springen · Vasthouden: hoger · Veeg ↓: bukken",
    lives: "Hartjes",
    m: (n) => `${n} m`,
    overTitle: "Bonk!",
    overBody: "Je dino struikelde. Nog een keer rennen?",
    tags: { jump: "SPRING!", hold: "HOUD VAST!", duck: "BUK!" },
    race: {
      intro: "Jullie rennen over hetzelfde pad. Wie het verst komt, wint!",
      help: "Jullie rennen allebei hetzelfde parcours met dezelfde snelheid. De spookdino is je tegenstander. Wie het verst rent, wint (maximaal 3 minuten).",
      ghostOut: (m) => `uit op ${m} m`,
    },
    teach: {
      hello:
        "Ik markeer het volgende obstakel en roep wanneer je moet springen of bukken. Begeleide runs zijn oefening: geen record.",
      practice:
        "Begeleide runs zijn oefening, dus deze afstand wordt niet als je record opgeslagen.",
      ready: "Maak je klaar… wacht tot de markering groen wordt.",
      on: {
        reed: "Spring nu! Riet is te hoog om doorheen te rennen.",
        rock: "Spring nu! Ga over de steen heen voordat je erover struikelt.",
        logTap: "Spring nu! Een kleine hop is genoeg voor deze korte boomstam.",
        logHold: "Spring en houd vast! Deze stam is lang, dus je hebt een grote sprong nodig.",
        pair: "Spring en houd vast! Twee achter elkaar: met één grote sprong ben je erover.",
        flyLow: "Spring nu! Deze libel vliegt laag, dus spring eroverheen.",
        flyMid: "Buk nu! Deze libel vliegt op hoofdhoogte: ga eronderdoor.",
        flyHigh: "Blijf rennen: die libel vliegt ver boven je hoofd.",
        drop: "Veeg omlaag! Zak snel en land voordat de volgende komt.",
        berries: "Vrij pad. Spring om de bessen hoog boven je te pakken!",
        clear: "Vrij pad. Blijf rennen en let op de rechterkant.",
        bigJump:
          "Spring en houd vast! Bij deze snelheid kom je met een grote sprong veiliger over.",
      },
    },
    hop: {
      start: ["Klaar, af, rennen!", "Hup, dino, hup!", "Daar gaan we!"],
      milestone: (m) => `${m} meter! Ga door!`,
      berry: ["Lekker, bessen!", "Smullen!", "Bes-lekker!"],
      close: ["Pfff, dat scheelde weinig!", "Nét gehaald!", "Wow, mooie sprong!"],
      oops: ["Au! Schud het van je af!", "Bonk! Blijf rennen!"],
      last: "Laatste hartje, pas op!",
      night: "Nachtrun! Kijk goed uit.",
      newBest: "Nieuw record!",
    },
  },
  sv: {
    help: "Mellanslag eller ↑ för att hoppa (håll inne för ett högre hopp), ↓ för att ducka, P för paus. Hoppa över vass, stenar och stockar, ducka under trollsländor.",
    helpTouch:
      "Tryck för att hoppa, håll inne för ett högre hopp. Svep nedåt (eller tryck på duckknappen) för att ducka under trollsländor.",
    start: "Tryck på mellanslag för att springa",
    startTouch: "Tryck för att springa",
    paused: "Pausat. Tryck för att fortsätta",
    pause: "Paus",
    resume: "Fortsätt",
    duck: "Ducka",
    jump: "Hoppa",
    distance: "Distans",
    berries: "Bär",
    hint: "Tryck: hoppa · Håll: högre · Svep ↓: ducka",
    lives: "Hjärtan",
    m: (n) => `${n} m`,
    overTitle: "Bonk!",
    overBody: "Din dino snubblade. Vill du springa igen?",
    tags: { jump: "HOPPA!", hold: "HÅLL!", duck: "DUCKA!" },
    race: {
      intro: "Samma stig för er båda. Kom längst för att vinna!",
      help: "Ni springer samma bana i samma fart. Spökdinon är din motståndare. Den som springer längst vinner (max 3 minuter).",
      ghostOut: (m) => `ute vid ${m} m`,
    },
    teach: {
      hello:
        "Jag markerar nästa hinder och ropar när du ska hoppa eller ducka. Coachade lopp är träning: ingen rekordpoäng.",
      practice:
        "Coachade lopp är träning, så den här sträckan sparas inte som ditt rekord.",
      ready: "Gör dig redo… vänta tills markören blir grön.",
      on: {
        reed: "Hoppa nu! Vassen är för hög för att springa igenom.",
        rock: "Hoppa nu! Hoppa över stenen innan du snubblar på den.",
        logTap: "Hoppa nu! Ett snabbt hopp tar dig över den korta stocken.",
        logHold: "Hoppa och håll inne! Stocken är lång, så du behöver ett stort hopp.",
        pair: "Hoppa och håll inne! Två på rad: ett stort hopp tar dig över båda.",
        flyLow: "Hoppa nu! Trollsländan flyger lågt, så hoppa över den.",
        flyMid: "Ducka nu! Trollsländan är på huvudhöjd: ta dig under den.",
        flyHigh: "Spring på: trollsländan är högt över ditt huvud.",
        drop: "Svep nedåt! Släpp dig snabbt och landa före nästa.",
        berries: "Fri bana. Hoppa och ta bären där uppe!",
        clear: "Fri bana. Spring på och håll koll åt höger.",
        bigJump:
          "Hoppa och håll inne! I den här farten är ett stort hopp säkrare.",
      },
    },
    hop: {
      start: ["På era platser, färdiga, spring!", "Kör, dino, kör!", "Nu sticker vi!"],
      milestone: (m) => `${m} meter! Fortsätt så!`,
      berry: ["Mums, bär!", "Gott!", "Bärigt bra!"],
      close: ["Puh, det var nära!", "Det gick precis!", "Oj, snyggt hopp!"],
      oops: ["Aj! Skaka av dig det!", "Bonk! Spring vidare!"],
      last: "Sista hjärtat, försiktigt!",
      night: "Nattlopp! Titta noga.",
      newBest: "Nytt rekordlopp!",
    },
  },
  ja: {
    help: "スペースキーまたは↑でジャンプ（長押しで高くジャンプ）、↓でしゃがみ、Pで一時停止。アシ・岩・丸太はジャンプでよけて、トンボの下はしゃがんでくぐろう。",
    helpTouch:
      "タップでジャンプ、長押しで高くジャンプします。下にスワイプ（またはしゃがむボタン）でトンボの下をくぐれます。",
    start: "スペースキーでスタート",
    startTouch: "タップでスタート",
    paused: "一時停止中。タップで再開",
    pause: "一時停止",
    resume: "再開",
    duck: "しゃがむ",
    jump: "ジャンプ",
    distance: "きょり",
    berries: "きのみ",
    hint: "タップ：ジャンプ · 長押し：高く · ↓スワイプ：しゃがむ",
    lives: "ハート",
    m: (n) => `${n}m`,
    overTitle: "ゴツン！",
    overBody: "恐竜がつまずいてしまいました。もう一度走りますか？",
    tags: { jump: "ジャンプ！", hold: "長押し！", duck: "しゃがめ！" },
    race: {
      intro: "ふたりとも同じ水辺を走ります。いちばん遠くまで走れば勝ち！",
      help: "ふたりとも同じコースを同じ速さで走ります。ゴーストの恐竜が対戦相手です。いちばん遠くまで走った人の勝ちです（最大3分）。",
      ghostOut: (m) => `${m}mでリタイア`,
    },
    teach: {
      hello:
        "次の障害物にマークをつけて、ジャンプやしゃがむタイミングをお知らせします。コーチ付きの走りは練習なので、ベストスコアは記録されません。",
      practice:
        "コーチ付きの走りは練習のため、このきょりはベストに保存されません。",
      ready: "準備して…マーカーが緑になるまで待ってね。",
      on: {
        reed: "今ジャンプ！アシは高すぎて走り抜けられません。",
        rock: "今ジャンプ！つまずく前に岩をひょいっと越えよう。",
        logTap: "今ジャンプ！ちょんと跳べばこの短い丸太は越えられます。",
        logHold: "ジャンプして長押し！この丸太は長いので、大きくジャンプしよう。",
        pair: "ジャンプして長押し！2つ続きなので、大ジャンプでまとめて越えよう。",
        flyLow: "今ジャンプ！このトンボは低く飛んでいるので、上を越えよう。",
        flyMid: "今しゃがんで！このトンボは頭の高さ。下をくぐろう。",
        flyHigh: "そのまま走って！このトンボは頭よりずっと上です。",
        drop: "下にスワイプ！すばやく下りて、次が来る前に着地しよう。",
        berries: "安全です。ジャンプして高いところのきのみをゲット！",
        clear: "安全です。そのまま走って、右側に注意しよう。",
        bigJump:
          "ジャンプして長押し！このスピードなら、大ジャンプのほうが安全に越えられます。",
      },
    },
    hop: {
      start: ["よーい、スタート！", "いけいけ、恐竜！", "出発だ！"],
      milestone: (m) => `${m}m突破！その調子！`,
      berry: ["おいしい、きのみ！", "おいしい！", "ナイスゲット！"],
      close: ["ふう、ギリギリ！", "セーフ！", "わっ、ナイスジャンプ！"],
      oops: ["いたっ！気にしない！", "ゴツン！走り続けよう！"],
      last: "最後のハート、気をつけて！",
      night: "夜のランです！よく見てね。",
      newBest: "ベスト記録更新！",
    },
  },
  ko: {
    help: "스페이스나 ↑로 점프(길게 누르면 더 높이), ↓로 숙이기, P로 일시 정지. 갈대, 바위, 통나무는 뛰어넘고 잠자리 밑으로는 숙여요.",
    helpTouch:
      "누르면 점프, 길게 누르면 더 높이 점프. 아래로 밀거나 숙이기 버튼을 누르면 잠자리 밑으로 숙여요.",
    start: "스페이스를 눌러 달리기",
    startTouch: "눌러서 달리기",
    paused: "일시 정지. 눌러서 계속",
    pause: "일시 정지",
    resume: "계속",
    duck: "숙이기",
    jump: "점프",
    distance: "거리",
    berries: "열매",
    hint: "누르기: 점프 · 길게: 더 높이 · ↓ 밀기: 숙이기",
    lives: "하트",
    m: (n) => `${n}m`,
    overTitle: "쿵!",
    overBody: "공룡이 넘어졌어요. 다시 달릴까요?",
    tags: { jump: "점프!", hold: "꾹!", duck: "숙여!" },
    race: {
      intro: "둘 다 같은 코스예요. 가장 멀리 가면 이겨요!",
      help: "둘 다 같은 코스를 같은 속도로 달려요. 유령 공룡이 상대예요. 가장 멀리 간 사람이 이겨요(최대 3분).",
      ghostOut: (m) => `${m}m에서 탈락`,
    },
    teach: {
      hello:
        "다음 장애물을 표시하고 점프나 숙일 때를 외쳐 줄게. 코치 받는 달리기는 연습이라 최고 기록에 안 들어가.",
      practice:
        "코치 받는 달리기는 연습이라 이 거리는 최고 기록으로 저장되지 않아.",
      ready: "준비… 표시가 초록이 될 때까지 기다려.",
      on: {
        reed: "지금 점프! 갈대는 너무 높아서 못 지나가.",
        rock: "지금 점프! 걸려 넘어지기 전에 바위를 넘어.",
        logTap: "지금 점프! 짧은 통나무는 가볍게 뛰면 넘어.",
        logHold: "점프하고 꾹! 긴 통나무라 크게 뛰어야 해.",
        pair: "점프하고 꾹! 두 개 연속이야. 크게 한 번 뛰면 둘 다 넘어.",
        flyLow: "지금 점프! 낮게 나는 잠자리라 위로 넘어가.",
        flyMid: "지금 숙여! 머리 높이의 잠자리야. 밑으로 지나가.",
        flyHigh: "계속 달려. 저 잠자리는 머리 위 높이 있어.",
        drop: "아래로 밀어! 빨리 내려와서 다음 거 전에 착지해.",
        berries: "안전해. 점프해서 높이 있는 열매를 잡아!",
        clear: "안전해. 계속 달리면서 오른쪽을 봐.",
        bigJump:
          "점프하고 꾹! 이 속도에선 크게 뛰어야 더 안전해.",
      },
    },
    hop: {
      start: ["준비, 땅!", "달려, 공룡아!", "출발!"],
      milestone: (m) => `${m}미터! 계속 가!`,
      berry: ["냠, 열매다!", "맛있어!", "꿀맛!"],
      close: ["휴, 아슬아슬!", "겨우 넘었다!", "와, 멋진 점프!"],
      oops: ["아야! 털고 일어나!", "쿵! 계속 달려!"],
      last: "마지막 하트야, 조심해!",
      night: "밤 달리기! 잘 봐.",
      newBest: "최고 기록 경신!",
    },
  },
};
