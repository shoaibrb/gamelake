import type { Locale } from "@/lib/i18n";

/** What Hops' "Teach me" coach points out. */
export type TipKind = "threat" | "saucer" | "aim" | "slow" | "safe";

export type SpaceRocksStrings = {
  help: string;
  helpTouch: string;
  lives: string;
  wave: string;
  waveN: (n: number) => string;
  /** Start button over the sky. */
  start: string;
  startTouch: string;
  paused: string;
  pause: string;
  resume: string;
  /** The two phone control schemes. */
  aim: string;
  pad: string;
  controls: string;
  thrust: string;
  fire: string;
  left: string;
  right: string;
  /** Under the sky in the Aim scheme. */
  aimHint: string;
  overTitle: string;
  overBody: string;
  waves: string;
  race: { intro: string; help: string };
  teach: { hello: string; practice: string; on: Record<TipKind, string> };
  hop: {
    start: string[];
    wave: (n: number) => string;
    clear: string[];
    life: string;
    saucer: string;
    saucerHit: string[];
    oops: string[];
    last: string;
    combo: string[];
  };
};

export const spaceRocksStrings: Record<Locale, SpaceRocksStrings> = {
  en: {
    help: "Arrow keys or WASD to turn and fly, Space to fire, P to pause. Break every rock to clear the wave.",
    helpTouch:
      "Aim: touch the sky where you want to shoot and your ship turns and fires. Pad: turn and fly on the left, fire on the right.",
    lives: "Ships",
    wave: "Wave",
    waveN: (n) => `Wave ${n}`,
    start: "Press Space to start",
    startTouch: "Tap to start",
    paused: "Paused. Tap to go on",
    pause: "Pause",
    resume: "Go on",
    aim: "Aim",
    pad: "Pad",
    controls: "Controls",
    thrust: "Fly",
    fire: "Fire",
    left: "Turn left",
    right: "Turn right",
    aimHint: "Touch the sky to aim and fire",
    overTitle: "Game over",
    overBody: "The rocks won this time. One more flight?",
    waves: "Waves",
    race: {
      intro: "Same rocks for both of you. Best score after 3 minutes wins!",
      help: "You both fly the same Medium game: the same rocks and saucers come for the same play. Best score when the clock stops wins. Lose your last ship and your score stands.",
    },
    teach: {
      hello:
        "I'll ring the rock to watch and draw where to shoot. Coached games are practice: no best score.",
      practice:
        "Coached games are practice, so this score isn't saved as your best.",
      on: {
        threat:
          "That ringed rock is heading for you. Turn and shoot it before it gets close.",
        saucer:
          "A saucer! Shoot it first: it fires back, and it's worth lots of points.",
        aim: "Shoot where the dotted line ends: that's where the rock will be when your shot gets there.",
        slow: "You're flying fast! Let go of Fly and turn around to slow down.",
        safe: "All clear near you. Stay in the middle and pick off the big rocks one at a time.",
      },
    },
    hop: {
      start: [
        "Ready for lift-off!",
        "Let's clear the sky!",
        "Rocks ahead!",
      ],
      wave: (n) => `Wave ${n}! Here they come!`,
      clear: ["Sky cleared!", "Wave done, nice flying!", "Spotless sky!"],
      life: "Extra ship!",
      saucer: "A saucer! Get it!",
      saucerHit: ["Saucer down!", "Bullseye!", "Got it!"],
      oops: ["Oof! Bumped a rock.", "Splash! Next ship!", "Ouch! Again!"],
      last: "Last ship, careful!",
      combo: ["Smash!", "Pow!", "Crunch!"],
    },
  },
  es: {
    help: "Flechas o WASD para girar y volar, Espacio para disparar, P para pausar. Rompe todas las rocas para pasar la oleada.",
    helpTouch:
      "Apuntar: toca el cielo donde quieras disparar y tu nave gira y dispara. Mando: gira y vuela a la izquierda, dispara a la derecha.",
    lives: "Naves",
    wave: "Oleada",
    waveN: (n) => `Oleada ${n}`,
    start: "Pulsa Espacio para empezar",
    startTouch: "Toca para empezar",
    paused: "En pausa. Toca para seguir",
    pause: "Pausa",
    resume: "Seguir",
    aim: "Apuntar",
    pad: "Mando",
    controls: "Controles",
    thrust: "Volar",
    fire: "Disparar",
    left: "Girar a la izquierda",
    right: "Girar a la derecha",
    aimHint: "Toca el cielo para apuntar y disparar",
    overTitle: "Fin de la partida",
    overBody: "Esta vez ganaron las rocas. ¿Otro vuelo?",
    waves: "Oleadas",
    race: {
      intro:
        "Las mismas rocas para los dos. ¡Gana la mejor puntuación en 3 minutos!",
      help: "Los dos juegan la misma partida en Medio: las mismas rocas y platillos salen con el mismo juego. Gana la mejor puntuación al acabar el tiempo. Si pierdes tu última nave, tu puntuación se queda.",
    },
    teach: {
      hello:
        "Rodearé la roca a vigilar y dibujaré dónde disparar. Las partidas con ayuda son de práctica: no cuentan como récord.",
      practice:
        "Las partidas con ayuda son de práctica, así que esta puntuación no se guarda como récord.",
      on: {
        threat:
          "Esa roca marcada va hacia ti. Gira y dispárale antes de que se acerque.",
        saucer:
          "¡Un platillo! Dispárale primero: te dispara y vale muchos puntos.",
        aim: "Dispara donde acaba la línea de puntos: ahí estará la roca cuando llegue tu disparo.",
        slow: "¡Vas muy rápido! Suelta Volar y gira para frenar.",
        safe: "Todo despejado a tu alrededor. Quédate en el centro y rompe las rocas grandes de una en una.",
      },
    },
    hop: {
      start: [
        "¡Listos para despegar!",
        "¡A limpiar el cielo!",
        "¡Rocas a la vista!",
      ],
      wave: (n) => `¡Oleada ${n}! ¡Ahí vienen!`,
      clear: [
        "¡Cielo despejado!",
        "¡Oleada superada, buen vuelo!",
        "¡Ni una roca!",
      ],
      life: "¡Nave extra!",
      saucer: "¡Un platillo! ¡A por él!",
      saucerHit: ["¡Platillo abatido!", "¡En el blanco!", "¡Lo tengo!"],
      oops: [
        "¡Uy! Chocamos con una roca.",
        "¡Plaf! ¡Otra nave!",
        "¡Ay! ¡Otra vez!",
      ],
      last: "¡Última nave, cuidado!",
      combo: ["¡Crac!", "¡Pum!", "¡Zas!"],
    },
  },
  pt: {
    help: "Setas ou WASD para girar e voar, Espaço para atirar, P para pausar. Quebre todas as rochas para passar da onda.",
    helpTouch:
      "Mirar: toque no céu onde quer atirar e a nave vira e atira. Controle: gire e voe à esquerda, atire à direita.",
    lives: "Naves",
    wave: "Onda",
    waveN: (n) => `Onda ${n}`,
    start: "Aperte Espaço para começar",
    startTouch: "Toque para começar",
    paused: "Pausado. Toque para continuar",
    pause: "Pausar",
    resume: "Continuar",
    aim: "Mirar",
    pad: "Controle",
    controls: "Controles",
    thrust: "Voar",
    fire: "Atirar",
    left: "Girar à esquerda",
    right: "Girar à direita",
    aimHint: "Toque no céu para mirar e atirar",
    overTitle: "Fim de jogo",
    overBody: "As rochas venceram desta vez. Mais um voo?",
    waves: "Ondas",
    race: {
      intro:
        "As mesmas rochas para os dois. Vence quem fizer mais pontos em 3 minutos!",
      help: "Vocês jogam a mesma partida no Médio: as mesmas rochas e discos aparecem para a mesma jogada. Vence a maior pontuação quando o tempo acabar. Se perder a última nave, sua pontuação fica valendo.",
    },
    teach: {
      hello:
        "Vou marcar a rocha para vigiar e desenhar onde atirar. Partidas com ajuda são treino: não valem recorde.",
      practice:
        "Partidas com ajuda são treino, então esta pontuação não vira recorde.",
      on: {
        threat:
          "Essa rocha marcada vem na sua direção. Vire e atire nela antes que chegue perto.",
        saucer:
          "Um disco voador! Atire nele primeiro: ele atira de volta e vale muitos pontos.",
        aim: "Atire onde a linha pontilhada termina: é lá que a rocha vai estar quando o tiro chegar.",
        slow: "Você está rápido demais! Solte Voar e vire para frear.",
        safe: "Tudo livre por perto. Fique no meio e quebre as rochas grandes uma de cada vez.",
      },
    },
    hop: {
      start: [
        "Pronto para decolar!",
        "Vamos limpar o céu!",
        "Rochas à vista!",
      ],
      wave: (n) => `Onda ${n}! Lá vêm elas!`,
      clear: ["Céu limpo!", "Onda vencida, belo voo!", "Nenhuma rocha!"],
      life: "Nave extra!",
      saucer: "Um disco voador! Pega ele!",
      saucerHit: ["Disco abatido!", "Na mosca!", "Peguei!"],
      oops: ["Ops! Bateu numa rocha.", "Splash! Próxima nave!", "Ai! De novo!"],
      last: "Última nave, cuidado!",
      combo: ["Crac!", "Pou!", "Bum!"],
    },
  },
  tr: {
    help: "Dönmek ve uçmak için ok tuşları ya da WASD, ateş için Boşluk, durdurmak için P. Dalgayı geçmek için bütün kayaları kır.",
    helpTouch:
      "Nişan: ateş etmek istediğin yere gökyüzünde dokun, geminiz döner ve ateş eder. Kumanda: solda dön ve uç, sağda ateş et.",
    lives: "Gemi",
    wave: "Dalga",
    waveN: (n) => `${n}. dalga`,
    start: "Başlamak için Boşluk'a bas",
    startTouch: "Başlamak için dokun",
    paused: "Durduruldu. Devam için dokun",
    pause: "Durdur",
    resume: "Devam",
    aim: "Nişan",
    pad: "Kumanda",
    controls: "Kontroller",
    thrust: "Uç",
    fire: "Ateş",
    left: "Sola dön",
    right: "Sağa dön",
    aimHint: "Nişan alıp ateş etmek için gökyüzüne dokun",
    overTitle: "Oyun bitti",
    overBody: "Bu sefer kayalar kazandı. Bir uçuş daha?",
    waves: "Dalga",
    race: {
      intro:
        "İkiniz için de aynı kayalar. 3 dakikada en yüksek puanı yapan kazanır!",
      help: "İkiniz de aynı Orta oyunu oynarsınız: aynı oyunda aynı kayalar ve uçan daireler gelir. Süre bittiğinde puanı en yüksek olan kazanır. Son gemini kaybedersen puanın geçerli kalır.",
    },
    teach: {
      hello:
        "İzlemen gereken kayayı halkayla gösterip nereye ateş edeceğini çizeceğim. Yardımlı oyunlar alıştırmadır: rekor sayılmaz.",
      practice:
        "Yardımlı oyunlar alıştırmadır, bu puan rekor olarak kaydedilmez.",
      on: {
        threat: "Halkalı kaya sana doğru geliyor. Yaklaşmadan dön ve vur.",
        saucer: "Uçan daire! Önce onu vur: sana ateş eder ve çok puan getirir.",
        aim: "Noktalı çizginin bittiği yere ateş et: atışın vardığında kaya orada olacak.",
        slow: "Çok hızlısın! Uç'u bırak ve yavaşlamak için arkanı dön.",
        safe: "Etrafın temiz. Ortada kal ve büyük kayaları teker teker kır.",
      },
    },
    hop: {
      start: [
        "Kalkışa hazır!",
        "Gökyüzünü temizleyelim!",
        "Vırak, kayalar geliyor!",
      ],
      wave: (n) => `${n}. dalga! Geliyorlar!`,
      clear: [
        "Gökyüzü temiz!",
        "Dalga bitti, güzel uçuş!",
        "Tek kaya kalmadı!",
      ],
      life: "Fazladan gemi! Vırak!",
      saucer: "Uçan daire! Yakala!",
      saucerHit: ["Daire düştü!", "Tam isabet!", "Vurdum!"],
      oops: ["Ah! Kayaya çarptık.", "Şlap! Sıradaki gemi!", "Of! Bir daha!"],
      last: "Son gemi, dikkat!",
      combo: ["Çat!", "Bam!", "Kırt!"],
    },
  },
  fr: {
    help: "Flèches ou WASD pour tourner et voler, Espace pour tirer, P pour la pause. Cassez tous les rochers pour finir la vague.",
    helpTouch:
      "Viser : touchez le ciel là où tirer, votre vaisseau se tourne et tire. Manette : tourner et voler à gauche, tirer à droite.",
    lives: "Vaisseaux",
    wave: "Vague",
    waveN: (n) => `Vague ${n}`,
    start: "Appuyez sur Espace pour commencer",
    startTouch: "Touchez pour commencer",
    paused: "En pause. Touchez pour reprendre",
    pause: "Pause",
    resume: "Reprendre",
    aim: "Viser",
    pad: "Manette",
    controls: "Commandes",
    thrust: "Voler",
    fire: "Tirer",
    left: "Tourner à gauche",
    right: "Tourner à droite",
    aimHint: "Touchez le ciel pour viser et tirer",
    overTitle: "Partie terminée",
    overBody: "Les rochers ont gagné cette fois. Un autre vol ?",
    waves: "Vagues",
    race: {
      intro:
        "Les mêmes rochers pour vous deux. Le meilleur score en 3 minutes gagne !",
      help: "Vous jouez la même partie en Moyen : les mêmes rochers et soucoupes arrivent pour le même jeu. Le meilleur score à la fin du chrono gagne. Si vous perdez votre dernier vaisseau, votre score reste acquis.",
    },
    teach: {
      hello:
        "J'entoure le rocher à surveiller et je dessine où tirer. Les parties guidées sont de l'entraînement : pas de record.",
      practice:
        "Les parties guidées sont de l'entraînement, ce score n'est donc pas gardé comme record.",
      on: {
        threat:
          "Ce rocher entouré fonce sur vous. Tournez-vous et tirez avant qu'il approche.",
        saucer:
          "Une soucoupe ! Tirez-la d'abord : elle riposte et rapporte beaucoup de points.",
        aim: "Tirez au bout des pointillés : c'est là que sera le rocher quand votre tir arrivera.",
        slow: "Vous allez trop vite ! Lâchez Voler et faites demi-tour pour ralentir.",
        safe: "Rien autour de vous. Restez au centre et cassez les gros rochers un par un.",
      },
    },
    hop: {
      start: [
        "Prêt pour le décollage !",
        "On nettoie le ciel !",
        "Des rochers en vue !",
      ],
      wave: (n) => `Vague ${n} ! Les voilà !`,
      clear: ["Ciel dégagé !", "Vague finie, joli vol !", "Plus un rocher !"],
      life: "Un vaisseau en plus !",
      saucer: "Une soucoupe ! Attrapez-la !",
      saucerHit: ["Soucoupe touchée !", "En plein dans le mille !", "Eue !"],
      oops: [
        "Aïe ! Un rocher.",
        "Plouf ! Vaisseau suivant !",
        "Oups ! On recommence !",
      ],
      last: "Dernier vaisseau, prudence !",
      combo: ["Crac !", "Boum !", "Paf !"],
    },
  },
  de: {
    help: "Pfeiltasten oder WASD zum Drehen und Fliegen, Leertaste zum Schießen, P für Pause. Zerschlage alle Felsen, um die Welle zu schaffen.",
    helpTouch:
      "Zielen: Tippe in den Himmel, wohin du schießen willst, und dein Schiff dreht sich und schießt. Steuerkreuz: links drehen und fliegen, rechts schießen.",
    lives: "Schiffe",
    wave: "Welle",
    waveN: (n) => `Welle ${n}`,
    start: "Leertaste zum Starten",
    startTouch: "Tippen zum Starten",
    paused: "Pause. Tippen zum Weiterspielen",
    pause: "Pause",
    resume: "Weiter",
    aim: "Zielen",
    pad: "Tasten",
    controls: "Steuerung",
    thrust: "Fliegen",
    fire: "Feuer",
    left: "Nach links drehen",
    right: "Nach rechts drehen",
    aimHint: "Tippe in den Himmel zum Zielen und Schießen",
    overTitle: "Spiel vorbei",
    overBody: "Diesmal haben die Felsen gewonnen. Noch ein Flug?",
    waves: "Wellen",
    race: {
      intro:
        "Für euch beide dieselben Felsen. Wer nach 3 Minuten die meisten Punkte hat, gewinnt!",
      help: "Ihr spielt dasselbe Spiel auf Mittel: Bei gleichem Spiel kommen dieselben Felsen und Untertassen. Wer beim Schlusspfiff die meisten Punkte hat, gewinnt. Verlierst du dein letztes Schiff, zählen deine Punkte trotzdem.",
    },
    teach: {
      hello:
        "Ich kreise den Felsen ein, auf den du achten musst, und zeichne, wohin du schießen sollst. Geübte Spiele sind Training: kein Rekord.",
      practice:
        "Spiele mit Hilfe sind Training, deshalb zählt diese Punktzahl nicht als Rekord.",
      on: {
        threat:
          "Der eingekreiste Felsen fliegt auf dich zu. Dreh dich und schieß, bevor er nah ist.",
        saucer:
          "Eine Untertasse! Schieß sie zuerst ab: Sie schießt zurück und bringt viele Punkte.",
        aim: "Schieß dorthin, wo die gepunktete Linie endet: Dort ist der Felsen, wenn dein Schuss ankommt.",
        slow: "Du bist sehr schnell! Lass Fliegen los und dreh dich um, um zu bremsen.",
        safe: "Rund um dich ist alles frei. Bleib in der Mitte und knack die großen Felsen einzeln.",
      },
    },
    hop: {
      start: [
        "Bereit zum Abheben!",
        "Räumen wir den Himmel auf!",
        "Felsen voraus!",
      ],
      wave: (n) => `Welle ${n}! Da kommen sie!`,
      clear: [
        "Himmel frei!",
        "Welle geschafft, schöner Flug!",
        "Kein Felsen mehr!",
      ],
      life: "Extraschiff!",
      saucer: "Eine Untertasse! Hol sie dir!",
      saucerHit: ["Untertasse erwischt!", "Volltreffer!", "Getroffen!"],
      oops: [
        "Autsch! Ein Felsen.",
        "Platsch! Nächstes Schiff!",
        "Huch! Nochmal!",
      ],
      last: "Letztes Schiff, vorsichtig!",
      combo: ["Krach!", "Bumm!", "Knack!"],
    },
  },
  it: {
    help: "Frecce o WASD per girare e volare, Spazio per sparare, P per la pausa. Distruggi tutte le rocce per superare l’ondata.",
    helpTouch:
      "Mira: tocca il cielo dove vuoi sparare e la tua navicella si gira e spara. Pad: gira e vola a sinistra, spara a destra.",
    lives: "Navicelle",
    wave: "Ondata",
    waveN: (n) => `Ondata ${n}`,
    start: "Premi Spazio per iniziare",
    startTouch: "Tocca per iniziare",
    paused: "In pausa. Tocca per continuare",
    pause: "Pausa",
    resume: "Continua",
    aim: "Mira",
    pad: "Pad",
    controls: "Comandi",
    thrust: "Vola",
    fire: "Spara",
    left: "Gira a sinistra",
    right: "Gira a destra",
    aimHint: "Tocca il cielo per mirare e sparare",
    overTitle: "Partita finita",
    overBody: "Stavolta hanno vinto le rocce. Un altro volo?",
    waves: "Ondate",
    race: {
      intro: "Stesse rocce per tutti e due. Vince chi ha il punteggio migliore dopo 3 minuti!",
      help: "Giocate entrambi la stessa partita Media: arrivano le stesse rocce e gli stessi dischi volanti, alle stesse mosse. Vince il punteggio migliore quando scade il tempo. Se perdi l’ultima navicella, il tuo punteggio resta valido.",
    },
    teach: {
      hello:
        "Cerchierò la roccia da tenere d’occhio e disegnerò dove sparare. Le partite con guida sono allenamento: niente record.",
      practice:
        "Le partite con guida sono allenamento, quindi questo punteggio non viene salvato come record.",
      on: {
        threat:
          "Quella roccia cerchiata sta venendo verso di te. Girati e spara prima che si avvicini troppo.",
        saucer:
          "Un disco volante! Colpiscilo per primo: spara a sua volta e vale un sacco di punti.",
        aim: "Spara dove finisce la linea tratteggiata: lì sarà la roccia quando arriverà il tuo colpo.",
        slow: "Stai volando veloce! Lascia Vola e girati per rallentare.",
        safe: "Via libera intorno a te. Resta al centro e fai fuori le rocce grandi una alla volta.",
      },
    },
    hop: {
      start: [
        "Pronti al decollo!",
        "Ripuliamo il cielo!",
        "Rocce in vista!",
      ],
      wave: (n) => `Ondata ${n}! Eccole che arrivano!`,
      clear: ["Cielo libero!", "Ondata finita, bel volo!", "Cielo pulito!"],
      life: "Navicella extra!",
      saucer: "Un disco volante! Prendilo!",
      saucerHit: ["Disco abbattuto!", "Centro!", "Preso!"],
      oops: ["Ahi! Ho urtato una roccia.", "Splash! Prossima navicella!", "Ouch! Di nuovo!"],
      last: "Ultima navicella, attenzione!",
      combo: ["Boom!", "Pow!", "Crash!"],
    },
  },
  pl: {
    help: "Strzałki lub WASD do skrętu i lotu, spacja strzela, P to pauza. Rozbij wszystkie asteroidy, by skończyć falę.",
    helpTouch:
      "Celuj: dotknij nieba tam, gdzie chcesz strzelić, a twój statek obróci się i wystrzeli. Pad: skręcaj i leć po lewej, strzelaj po prawej.",
    lives: "Statki",
    wave: "Fala",
    waveN: (n) => `Fala ${n}`,
    start: "Naciśnij spację, by zacząć",
    startTouch: "Dotknij, by zacząć",
    paused: "Pauza. Dotknij, by wrócić",
    pause: "Pauza",
    resume: "Dalej",
    aim: "Celuj",
    pad: "Pad",
    controls: "Sterowanie",
    thrust: "Leć",
    fire: "Strzał",
    left: "Skręć w lewo",
    right: "Skręć w prawo",
    aimHint: "Dotknij nieba, by wycelować i strzelić",
    overTitle: "Koniec gry",
    overBody: "Tym razem wygrały asteroidy. Jeszcze jeden lot?",
    waves: "Fale",
    race: {
      intro: "Te same asteroidy dla was obojga. Wygrywa lepszy wynik po 3 minutach!",
      help: "Oboje lecicie w tej samej grze na poziomie Średni: te same asteroidy i spodki pojawiają się w tych samych momentach. Wygrywa lepszy wynik, gdy skończy się czas. Jeśli stracisz ostatni statek, twój wynik zostaje.",
    },
    teach: {
      hello:
        "Zakreślę asteroidę, na którą warto uważać, i pokażę, gdzie strzelać. Gry z podpowiedziami to trening: bez rekordu.",
      practice:
        "Gry z podpowiedziami to trening, więc ten wynik nie zapisze się jako rekord.",
      on: {
        threat:
          "Ta zakreślona asteroida leci prosto na ciebie. Obróć się i zestrzel ją, zanim się zbliży.",
        saucer:
          "Spodek! Zestrzel go pierwszy: strzela do ciebie i daje mnóstwo punktów.",
        aim: "Strzelaj tam, gdzie kończy się kropkowana linia: tam będzie asteroida, gdy dotrze twój pocisk.",
        slow: "Lecisz za szybko! Puść Leć i obróć się, żeby zwolnić.",
        safe: "Wokół ciebie czysto. Zostań na środku i zestrzeliwuj duże asteroidy po kolei.",
      },
    },
    hop: {
      start: [
        "Gotowi do startu!",
        "Czyścimy niebo!",
        "Asteroidy przed nami!",
      ],
      wave: (n) => `Fala ${n}! Nadlatują!`,
      clear: ["Niebo czyste!", "Fala za nami, ładny lot!", "Ani jednej asteroidy!"],
      life: "Dodatkowy statek!",
      saucer: "Spodek! Łap go!",
      saucerHit: ["Spodek zestrzelony!", "W dziesiątkę!", "Mam go!"],
      oops: ["Uff! Asteroida trafiła.", "Bum! Kolejny statek!", "Au! Jeszcze raz!"],
      last: "Ostatni statek, ostrożnie!",
      combo: ["Bum!", "Pow!", "Chrup!"],
    },
  },
  nl: {
    help: "Pijltjestoetsen of WASD om te draaien en te vliegen, spatiebalk om te schieten, P voor pauze. Breek alle rotsen om de ronde te halen.",
    helpTouch:
      "Richten: raak de lucht aan waar je wilt schieten en je schip draait en schiet. Pad: draai en vlieg links, schiet rechts.",
    lives: "Schepen",
    wave: "Ronde",
    waveN: (n) => `Ronde ${n}`,
    start: "Druk op spatie om te starten",
    startTouch: "Tik om te starten",
    paused: "Gepauzeerd. Tik om door te gaan",
    pause: "Pauze",
    resume: "Verder",
    aim: "Richten",
    pad: "Pad",
    controls: "Besturing",
    thrust: "Vliegen",
    fire: "Schieten",
    left: "Links draaien",
    right: "Rechts draaien",
    aimHint: "Raak de lucht aan om te richten en te schieten",
    overTitle: "Game over",
    overBody: "De rotsen wonnen deze keer. Nog een vlucht?",
    waves: "Rondes",
    race: {
      intro: "Dezelfde rotsen voor jullie allebei. Hoogste score na 3 minuten wint!",
      help: "Jullie spelen allebei hetzelfde spel op Gemiddeld: dezelfde rotsen en ufo's komen op dezelfde momenten. De hoogste score als de klok stopt wint. Ben je je laatste schip kwijt, dan blijft je score staan.",
    },
    teach: {
      hello:
        "Ik zet een ring om de rots waar je op moet letten en teken waar je moet schieten. Begeleide potjes zijn oefening: geen record.",
      practice:
        "Begeleide potjes zijn oefening, dus deze score wordt niet als je record opgeslagen.",
      on: {
        threat:
          "Die omcirkelde rots komt op je af. Draai en schiet hem neer voordat hij dichtbij is.",
        saucer:
          "Een ufo! Schiet hem als eerste neer: hij schiet terug en levert veel punten op.",
        aim: "Schiet waar de stippellijn eindigt: daar is de rots als je schot aankomt.",
        slow: "Je vliegt hard! Laat Vliegen los en draai om af te remmen.",
        safe: "Alles rustig bij jou. Blijf in het midden en schiet de grote rotsen één voor één weg.",
      },
    },
    hop: {
      start: [
        "Klaar voor de start!",
        "Op naar een schone lucht!",
        "Rotsen vooruit!",
      ],
      wave: (n) => `Ronde ${n}! Daar komen ze!`,
      clear: ["Lucht schoon!", "Ronde klaar, mooi gevlogen!", "Brandschone lucht!"],
      life: "Extra schip!",
      saucer: "Een ufo! Pak hem!",
      saucerHit: ["Ufo neergehaald!", "Raak!", "Gepakt!"],
      oops: ["Oef! Tegen een rots aan.", "Splash! Volgend schip!", "Au! Nog een keer!"],
      last: "Laatste schip, pas op!",
      combo: ["Smash!", "Pow!", "Crunch!"],
    },
  },
  sv: {
    help: "Piltangenter eller WASD för att svänga och flyga, mellanslag för att skjuta, P för paus. Krossa alla asteroider för att klara vågen.",
    helpTouch:
      "Sikta: tryck på himlen där du vill skjuta så svänger skeppet och skjuter. Platta: sväng och flyg till vänster, skjut till höger.",
    lives: "Skepp",
    wave: "Våg",
    waveN: (n) => `Våg ${n}`,
    start: "Tryck på mellanslag för att starta",
    startTouch: "Tryck för att starta",
    paused: "Pausat. Tryck för att fortsätta",
    pause: "Paus",
    resume: "Fortsätt",
    aim: "Sikta",
    pad: "Platta",
    controls: "Kontroller",
    thrust: "Flyg",
    fire: "Skjut",
    left: "Sväng vänster",
    right: "Sväng höger",
    aimHint: "Tryck på himlen för att sikta och skjuta",
    overTitle: "Spelet är slut",
    overBody: "Asteroiderna vann den här gången. En flygning till?",
    waves: "Vågor",
    race: {
      intro: "Samma asteroider för er båda. Mest poäng efter 3 minuter vinner!",
      help: "Ni flyger båda samma spel på Medel: samma asteroider och flygande tefat dyker upp vid samma tillfällen. Mest poäng när klockan stannar vinner. Förlorar du ditt sista skepp står din poäng kvar.",
    },
    teach: {
      hello:
        "Jag ringar in asteroiden du ska hålla koll på och ritar var du ska skjuta. Coachade spel är övning: ingen rekordpoäng.",
      practice:
        "Coachade spel är övning, så den här poängen sparas inte som ditt rekord.",
      on: {
        threat:
          "Den inringade asteroiden är på väg mot dig. Sväng och skjut den innan den kommer nära.",
        saucer:
          "Ett flygande tefat! Skjut det först: det skjuter tillbaka, och det ger massor av poäng.",
        aim: "Skjut dit den prickade linjen slutar: dit asteroiden kommer när ditt skott når fram.",
        slow: "Du flyger snabbt! Släpp Flyg och sväng runt för att bromsa.",
        safe: "Fritt fram nära dig. Stanna i mitten och plocka de stora asteroiderna en i taget.",
      },
    },
    hop: {
      start: [
        "Redo för start!",
        "Nu rensar vi himlen!",
        "Asteroider framåt!",
      ],
      wave: (n) => `Våg ${n}! Nu kommer de!`,
      clear: ["Himlen är rensad!", "Vågen klar, fin flygning!", "Skinande ren himmel!"],
      life: "Extra skepp!",
      saucer: "Ett tefat! Ta det!",
      saucerHit: ["Tefatet är nere!", "Mitt i prick!", "Tog det!"],
      oops: ["Aj! Krockade med en asteroid.", "Plask! Nästa skepp!", "Aj! Igen!"],
      last: "Sista skeppet, var försiktig!",
      combo: ["Bom!", "Pang!", "Krasch!"],
    },
  },
  ja: {
    help: "矢印キーまたはWASDで回転・前進、スペースキーで発射、Pで一時停止。岩をすべて壊すとウェーブクリアです。",
    helpTouch:
      "エイム：撃ちたい場所の空をタッチすると、自機が向きを変えて撃ちます。パッド：左で回転・前進、右で発射。",
    lives: "機体",
    wave: "ウェーブ",
    waveN: (n) => `ウェーブ${n}`,
    start: "スペースキーでスタート",
    startTouch: "タップでスタート",
    paused: "一時停止中。タップで再開",
    pause: "一時停止",
    resume: "再開",
    aim: "エイム",
    pad: "パッド",
    controls: "操作",
    thrust: "前進",
    fire: "発射",
    left: "左回転",
    right: "右回転",
    aimHint: "空をタッチして狙って発射",
    overTitle: "ゲームオーバー",
    overBody: "今回は岩の勝ちです。もう一度飛びますか？",
    waves: "ウェーブ数",
    race: {
      intro: "ふたりとも同じ岩が出ます。3分後のスコアが高いほうの勝ち！",
      help: "ふたりとも同じ「ふつう」のゲームを飛びます。同じ岩とUFOが同じタイミングで現れます。時間切れのときにスコアが高いほうの勝ちです。最後の機体を失った場合は、そのときのスコアで確定します。",
    },
    teach: {
      hello:
        "注目する岩に輪をつけて、撃つ方向を線で描きます。コーチ付きは練習なので、ベストスコアは記録されません。",
      practice:
        "コーチ付きは練習なので、このスコアはベストに保存されません。",
      on: {
        threat:
          "輪のついた岩がこちらに向かっています。近づく前に向きを変えて撃ちましょう。",
        saucer:
          "UFOです！反撃してくるうえに高得点なので、先に撃ちましょう。",
        aim: "点線の先を狙いましょう。弾が届くころ、岩はそこにいます。",
        slow: "スピードが出すぎです！「前進」を離して、反対向きに回ると減速できます。",
        safe: "近くは安全です。真ん中にとどまって、大きな岩から1つずつ撃ちましょう。",
      },
    },
    hop: {
      start: [
        "発進準備OK！",
        "空をきれいにしよう！",
        "前方に岩だ！",
      ],
      wave: (n) => `ウェーブ${n}！来たぞ！`,
      clear: ["空がきれいになった！", "ウェーブクリア、ナイスフライト！", "ピカピカの空だ！"],
      life: "機体が1つ増えたよ！",
      saucer: "UFOだ！やっつけよう！",
      saucerHit: ["UFO撃墜！", "ど真ん中！", "やった！"],
      oops: ["うわっ！岩にぶつかった。", "ドボン！次の機体だ！", "いてて！もう一回！"],
      last: "最後の1機、慎重に！",
      combo: ["粉々！", "ドカーン！", "バリバリ！"],
    },
  },
  ko: {
    help: "방향키나 WASD로 회전하고 날아요. 스페이스로 발사, P로 일시정지해요. 바위를 모두 부수면 웨이브 클리어예요.",
    helpTouch:
      "조준: 쏘고 싶은 하늘을 터치하면 우주선이 돌아서 발사해요. 패드: 왼쪽은 회전과 비행, 오른쪽은 발사예요.",
    lives: "우주선",
    wave: "웨이브",
    waveN: (n) => `웨이브 ${n}`,
    start: "스페이스를 눌러 시작",
    startTouch: "탭해서 시작",
    paused: "일시정지. 탭하면 계속해요",
    pause: "일시정지",
    resume: "계속",
    aim: "조준",
    pad: "패드",
    controls: "조작",
    thrust: "비행",
    fire: "발사",
    left: "왼쪽으로 회전",
    right: "오른쪽으로 회전",
    aimHint: "하늘을 터치해서 조준하고 발사하세요",
    overTitle: "게임 오버",
    overBody: "이번엔 바위가 이겼어요. 한 번 더 날아볼까요?",
    waves: "웨이브",
    race: {
      intro: "둘 다 같은 바위가 나와요. 3분 뒤 점수가 높은 사람이 이겨요!",
      help: "둘 다 똑같은 보통 난이도 게임을 해요. 같은 플레이에 같은 바위와 비행접시가 나와요. 시간이 끝났을 때 점수가 높은 사람이 이겨요. 마지막 우주선을 잃으면 그 점수로 끝나요.",
    },
    teach: {
      hello:
        "조심할 바위에 동그라미를 치고 어디를 쏠지 그려 줄게. 코치를 받는 게임은 연습이라 최고 점수에 안 남아.",
      practice:
        "코치를 받는 게임은 연습이라 이 점수는 최고 점수로 저장되지 않아.",
      on: {
        threat:
          "동그라미 친 바위가 너한테 오고 있어. 가까이 오기 전에 돌아서 쏴!",
        saucer:
          "비행접시다! 먼저 쏴: 반격도 하고 점수도 많이 줘.",
        aim: "점선이 끝나는 곳을 쏴. 총알이 도착할 때 바위가 거기 있을 거야.",
        slow: "너무 빨라! 비행을 놓고 뒤로 돌아서 속도를 줄여.",
        safe: "주변은 안전해. 가운데에 머물면서 큰 바위를 하나씩 맞혀.",
      },
    },
    hop: {
      start: [
        "발사 준비 완료!",
        "하늘을 깨끗하게 치우자!",
        "앞에 바위다!",
      ],
      wave: (n) => `웨이브 ${n}! 몰려온다!`,
      clear: ["하늘 클리어!", "웨이브 끝, 멋진 비행이야!", "하늘이 반짝반짝해!"],
      life: "우주선 추가!",
      saucer: "비행접시다! 잡아!",
      saucerHit: ["비행접시 격추!", "명중!", "잡았다!"],
      oops: ["앗! 바위에 부딪혔어.", "펑! 다음 우주선!", "아야! 다시 가자!"],
      last: "마지막 우주선이야, 조심해!",
      combo: ["쾅!", "팡!", "와장창!"],
    },
  },
};
