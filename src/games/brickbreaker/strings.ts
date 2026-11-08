import type { Locale } from "@/lib/i18n";
import type { Power } from "./engine";

export type BrickStrings = {
  help: string;
  start: string;
  startDesk: string;
  paused: string;
  resume: string;
  pause: string;
  lives: string;
  level: string;
  /** "Level 2 of 5" */
  levelOf: (n: number, of: number) => string;
  cleared: (n: number) => string;
  winTitle: string;
  winBody: string;
  loseTitle: string;
  loseBody: string;
  dailyWin: string;
  dailyLose: string;
  /** "Continue from level 3" */
  continueFrom: (n: number) => string;
  bestCombo: string;
  power: Record<Power, string>;
  combo: (n: number) => string;
  race: { intro: string; help: string; out: string };
  hop: {
    start: string[];
    combo: string[];
    catch: (p: string) => string;
    splash: string[];
    lost: string[];
    lastLife: string;
    few: (n: number) => string;
    clear: string[];
    win: string;
    lose: string;
    nudge: string;
  };
};

export const brickStrings: Record<Locale, BrickStrings> = {
  en: {
    help: "Drag anywhere (or use the mouse or arrow keys) to move the log. Lift your finger, click or press Space to launch the pearl.",
    start: "Drag to aim, lift to launch",
    startDesk: "Click or press Space to launch",
    paused: "Paused: tap to carry on",
    resume: "Resume",
    pause: "Pause",
    lives: "Lives",
    level: "Level",
    levelOf: (n, of) => `Level ${n} of ${of}`,
    cleared: (n) => `Level ${n} cleared!`,
    winTitle: "Every shell broken!",
    winBody: "You cleared the whole lake. Try a harder one?",
    loseTitle: "Splash!",
    loseBody: "The last pearl sank into the lake.",
    dailyWin: "Daily level cleared!",
    dailyLose: "Today's level wins this time.",
    continueFrom: (n) => `Continue from level ${n}`,
    bestCombo: "Best combo",
    power: {
      wide: "Long log",
      multi: "Three pearls",
      slow: "Slow pearl",
      sticky: "Sticky log",
      laser: "Laser turtle",
    },
    combo: (n) => `Combo ×${n}`,
    race: {
      intro:
        "Race a friend on the same levels. Best score when the clock stops wins.",
      help: "Same levels and the same power-ups for both of you. Clear a level to move on; best score when the clock stops wins.",
      out: "Out of pearls! Your score stands. Let's see if it holds…",
    },
    hop: {
      start: [
        "Ready? Let's break some shells!",
        "Aim for the gaps!",
        "Catch the bubbles that fall!",
      ],
      combo: ["What a run!", "Keep it going!", "Shell storm!", "Wheee!"],
      catch: (p) => `${p}!`,
      splash: ["Plop! That one sank.", "Oops, missed a bubble."],
      lost: [
        "Splash! Here's another pearl.",
        "Don't worry, try again!",
        "Close one!",
      ],
      lastLife: "Last pearl! Careful now…",
      few: (n) => (n === 1 ? "Just one left!" : `Only ${n} left!`),
      clear: ["Level cleared!", "Squeaky clean!", "On to the next one!"],
      win: "You did it! Every single shell!",
      lose: "Good try! Have another go?",
      nudge: "That pearl was going round in circles!",
    },
  },
  es: {
    help: "Arrastra en cualquier parte (o usa el ratón o las flechas) para mover el tronco. Suelta, haz clic o pulsa Espacio para lanzar la perla.",
    start: "Arrastra y suelta para lanzar",
    startDesk: "Haz clic o pulsa Espacio para lanzar",
    paused: "En pausa: toca para seguir",
    resume: "Seguir",
    pause: "Pausa",
    lives: "Vidas",
    level: "Nivel",
    levelOf: (n, of) => `Nivel ${n} de ${of}`,
    cleared: (n) => `¡Nivel ${n} superado!`,
    winTitle: "¡Ni una concha en pie!",
    winBody: "Has limpiado todo el lago. ¿Pruebas uno más difícil?",
    loseTitle: "¡Chof!",
    loseBody: "La última perla se hundió en el lago.",
    dailyWin: "¡Nivel diario superado!",
    dailyLose: "Hoy gana el nivel.",
    continueFrom: (n) => `Seguir desde el nivel ${n}`,
    bestCombo: "Mejor combo",
    power: {
      wide: "Tronco largo",
      multi: "Tres perlas",
      slow: "Perla lenta",
      sticky: "Tronco pegajoso",
      laser: "Tortuga láser",
    },
    combo: (n) => `Combo ×${n}`,
    race: {
      intro:
        "Compite con un amigo en los mismos niveles. Gana la mejor puntuación al acabar el tiempo.",
      help: "Mismos niveles y mismos potenciadores para los dos. Supera un nivel para pasar al siguiente; gana la mejor puntuación al acabar el tiempo.",
      out: "¡Sin perlas! Tu puntuación se queda. A ver si aguanta…",
    },
    hop: {
      start: [
        "¿Listo? ¡A romper conchas!",
        "¡Apunta a los huecos!",
        "¡Atrapa las burbujas que caen!",
      ],
      combo: ["¡Qué racha!", "¡Sigue así!", "¡Lluvia de conchas!", "¡Yuju!"],
      catch: (p) => `¡${p}!`,
      splash: ["¡Plof! Esa se hundió.", "Uy, se escapó una burbuja."],
      lost: [
        "¡Chof! Aquí tienes otra perla.",
        "¡Tranquilo, otra vez!",
        "¡Por poco!",
      ],
      lastLife: "¡Última perla! Con cuidado…",
      few: (n) => (n === 1 ? "¡Solo queda una!" : `¡Solo quedan ${n}!`),
      clear: ["¡Nivel superado!", "¡Limpito!", "¡Al siguiente!"],
      win: "¡Lo lograste! ¡Todas las conchas!",
      lose: "¡Buen intento! ¿Otra vez?",
      nudge: "¡Esa perla daba vueltas sin parar!",
    },
  },
  pt: {
    help: "Arraste em qualquer lugar (ou use o mouse ou as setas) para mover o tronco. Solte, clique ou aperte Espaço para lançar a pérola.",
    start: "Arraste e solte para lançar",
    startDesk: "Clique ou aperte Espaço para lançar",
    paused: "Pausado: toque para continuar",
    resume: "Continuar",
    pause: "Pausar",
    lives: "Vidas",
    level: "Fase",
    levelOf: (n, of) => `Fase ${n} de ${of}`,
    cleared: (n) => `Fase ${n} concluída!`,
    winTitle: "Nenhuma concha de pé!",
    winBody: "Você limpou o lago inteiro. Que tal um mais difícil?",
    loseTitle: "Tchibum!",
    loseBody: "A última pérola afundou no lago.",
    dailyWin: "Fase diária concluída!",
    dailyLose: "Hoje a fase venceu.",
    continueFrom: (n) => `Continuar da fase ${n}`,
    bestCombo: "Melhor combo",
    power: {
      wide: "Tronco longo",
      multi: "Três pérolas",
      slow: "Pérola lenta",
      sticky: "Tronco grudento",
      laser: "Tartaruga laser",
    },
    combo: (n) => `Combo ×${n}`,
    race: {
      intro:
        "Dispute com um amigo nas mesmas fases. Vence a maior pontuação quando o tempo acabar.",
      help: "Mesmas fases e mesmos poderes para os dois. Conclua uma fase para seguir; vence a maior pontuação quando o tempo acabar.",
      out: "Sem pérolas! Sua pontuação fica. Vamos ver se aguenta…",
    },
    hop: {
      start: [
        "Pronto? Vamos quebrar conchas!",
        "Mire nos buracos!",
        "Pegue as bolhas que caem!",
      ],
      combo: [
        "Que sequência!",
        "Continue assim!",
        "Chuva de conchas!",
        "Uhuu!",
      ],
      catch: (p) => `${p}!`,
      splash: ["Ploft! Essa afundou.", "Ops, perdeu uma bolha."],
      lost: [
        "Tchibum! Tome outra pérola.",
        "Calma, tente de novo!",
        "Foi por pouco!",
      ],
      lastLife: "Última pérola! Cuidado…",
      few: (n) => (n === 1 ? "Só falta uma!" : `Só faltam ${n}!`),
      clear: ["Fase concluída!", "Limpinho!", "Vamos para a próxima!"],
      win: "Conseguiu! Todas as conchas!",
      lose: "Boa tentativa! Mais uma?",
      nudge: "Essa pérola estava andando em círculos!",
    },
  },
  tr: {
    help: "Kütüğü kaydırmak için herhangi bir yere sürükle (ya da fareyi veya ok tuşlarını kullan). İnciyi atmak için parmağını kaldır, tıkla ya da Boşluk'a bas.",
    start: "Sürükle, bırakınca atılır",
    startDesk: "Atmak için tıkla ya da Boşluk'a bas",
    paused: "Duraklatıldı: devam için dokun",
    resume: "Devam",
    pause: "Duraklat",
    lives: "Can",
    level: "Bölüm",
    levelOf: (n, of) => `Bölüm ${n} / ${of}`,
    cleared: (n) => `Bölüm ${n} tamam!`,
    winTitle: "Tek kabuk kalmadı!",
    winBody: "Bütün gölü temizledin. Daha zorunu dener misin?",
    loseTitle: "Şap!",
    loseBody: "Son inci de göle düştü.",
    dailyWin: "Günün bölümü tamam!",
    dailyLose: "Bugün bölüm kazandı.",
    continueFrom: (n) => `${n}. bölümden devam et`,
    bestCombo: "En iyi kombo",
    power: {
      wide: "Uzun kütük",
      multi: "Üç inci",
      slow: "Yavaş inci",
      sticky: "Yapışkan kütük",
      laser: "Lazer kaplumbağa",
    },
    combo: (n) => `Kombo ×${n}`,
    race: {
      intro:
        "Aynı bölümlerde bir arkadaşınla yarış. Süre bitince en yüksek puan kazanır.",
      help: "İkiniz için de aynı bölümler, aynı güçler. Bölümü temizleyince sonrakine geç; süre bitince en yüksek puan kazanır.",
      out: "İnci kalmadı! Puanın sabit. Bakalım yetecek mi…",
    },
    hop: {
      start: [
        "Hazır mısın? Haydi kabuk kıralım!",
        "Boşluklara nişan al!",
        "Düşen baloncukları yakala!",
      ],
      combo: ["Ne seri ama!", "Böyle devam!", "Kabuk yağmuru!", "Yihuu!"],
      catch: (p) => `${p}!`,
      splash: ["Cup! O battı.", "Eyvah, bir baloncuk kaçtı."],
      lost: [
        "Şap! Al sana yeni bir inci.",
        "Üzülme, tekrar dene!",
        "Kıl payı!",
      ],
      lastLife: "Son inci! Dikkat…",
      few: (n) =>
        n === 1 ? "Sadece bir tane kaldı!" : `Sadece ${n} tane kaldı!`,
      clear: ["Bölüm tamam!", "Tertemiz!", "Sıradakine!"],
      win: "Başardın! Bütün kabuklar gitti!",
      lose: "İyi denemeydi! Bir daha?",
      nudge: "O inci dönüp duruyordu!",
    },
  },
  fr: {
    help: "Glissez n'importe où (ou utilisez la souris ou les flèches) pour bouger la bûche. Relâchez, cliquez ou appuyez sur Espace pour lancer la perle.",
    start: "Glissez, relâchez pour lancer",
    startDesk: "Cliquez ou appuyez sur Espace pour lancer",
    paused: "Pause : touchez pour reprendre",
    resume: "Reprendre",
    pause: "Pause",
    lives: "Vies",
    level: "Niveau",
    levelOf: (n, of) => `Niveau ${n} sur ${of}`,
    cleared: (n) => `Niveau ${n} terminé !`,
    winTitle: "Plus un seul coquillage !",
    winBody: "Vous avez nettoyé tout le lac. Un niveau plus dur ?",
    loseTitle: "Plouf !",
    loseBody: "La dernière perle a coulé dans le lac.",
    dailyWin: "Niveau du jour terminé !",
    dailyLose: "Le niveau gagne cette fois.",
    continueFrom: (n) => `Reprendre au niveau ${n}`,
    bestCombo: "Meilleur combo",
    power: {
      wide: "Longue bûche",
      multi: "Trois perles",
      slow: "Perle lente",
      sticky: "Bûche collante",
      laser: "Tortue laser",
    },
    combo: (n) => `Combo ×${n}`,
    race: {
      intro:
        "Affrontez un ami sur les mêmes niveaux. Le meilleur score à la fin du temps gagne.",
      help: "Mêmes niveaux et mêmes bonus pour vous deux. Terminez un niveau pour passer au suivant ; le meilleur score à la fin du temps gagne.",
      out: "Plus de perles ! Votre score reste. Voyons s'il tient…",
    },
    hop: {
      start: [
        "Prêt ? On casse des coquillages !",
        "Visez les trous !",
        "Attrapez les bulles qui tombent !",
      ],
      combo: [
        "Quelle série !",
        "Continuez !",
        "Pluie de coquillages !",
        "Youpi !",
      ],
      catch: (p) => `${p} !`,
      splash: ["Ploc ! Celle-là a coulé.", "Oups, une bulle ratée."],
      lost: [
        "Plouf ! Voici une autre perle.",
        "Pas grave, on recommence !",
        "C'était juste !",
      ],
      lastLife: "Dernière perle ! Doucement…",
      few: (n) => (n === 1 ? "Plus qu'un !" : `Plus que ${n} !`),
      clear: ["Niveau terminé !", "Tout propre !", "Au suivant !"],
      win: "Bravo ! Tous les coquillages !",
      lose: "Bien essayé ! On rejoue ?",
      nudge: "Cette perle tournait en rond !",
    },
  },
  de: {
    help: "Zieh irgendwo (oder nimm Maus oder Pfeiltasten), um den Baumstamm zu bewegen. Loslassen, klicken oder Leertaste startet die Perle.",
    start: "Ziehen, loslassen zum Starten",
    startDesk: "Klicken oder Leertaste zum Starten",
    paused: "Pause: tippen zum Weiterspielen",
    resume: "Weiter",
    pause: "Pause",
    lives: "Leben",
    level: "Level",
    levelOf: (n, of) => `Level ${n} von ${of}`,
    cleared: (n) => `Level ${n} geschafft!`,
    winTitle: "Keine Muschel mehr übrig!",
    winBody: "Du hast den ganzen See geräumt. Lust auf schwerer?",
    loseTitle: "Platsch!",
    loseBody: "Die letzte Perle ist im See versunken.",
    dailyWin: "Tageslevel geschafft!",
    dailyLose: "Heute hat das Level gewonnen.",
    continueFrom: (n) => `Weiter ab Level ${n}`,
    bestCombo: "Beste Combo",
    power: {
      wide: "Langer Stamm",
      multi: "Drei Perlen",
      slow: "Langsame Perle",
      sticky: "Klebestamm",
      laser: "Laserschildkröte",
    },
    combo: (n) => `Combo ×${n}`,
    race: {
      intro:
        "Tritt auf denselben Levels gegen Freunde an. Wer beim Schlusspfiff die meisten Punkte hat, gewinnt.",
      help: "Gleiche Level und gleiche Extras für beide. Räum ein Level, um weiterzukommen; die meisten Punkte bei Zeitende gewinnen.",
      out: "Keine Perlen mehr! Deine Punkte zählen. Mal sehen, ob sie reichen…",
    },
    hop: {
      start: [
        "Bereit? Ab geht's, Muscheln knacken!",
        "Ziel auf die Lücken!",
        "Fang die Blasen, die runterfallen!",
      ],
      combo: ["Was für eine Serie!", "Weiter so!", "Muschelregen!", "Juhuu!"],
      catch: (p) => `${p}!`,
      splash: ["Plopp! Die ist versunken.", "Hoppla, Blase verpasst."],
      lost: [
        "Platsch! Hier ist eine neue Perle.",
        "Keine Sorge, nochmal!",
        "Knapp!",
      ],
      lastLife: "Letzte Perle! Vorsicht…",
      few: (n) => (n === 1 ? "Nur noch einer!" : `Nur noch ${n}!`),
      clear: ["Level geschafft!", "Blitzblank!", "Auf zum nächsten!"],
      win: "Geschafft! Jede einzelne Muschel!",
      lose: "Gut versucht! Nochmal?",
      nudge: "Die Perle drehte sich im Kreis!",
    },
  },
  it: {
    help: "Trascina ovunque (o usa il mouse o le frecce) per spostare il tronco. Alza il dito, clicca o premi Spazio per lanciare la perla.",
    start: "Trascina per mirare, alza il dito per lanciare",
    startDesk: "Clicca o premi Spazio per lanciare",
    paused: "In pausa: tocca per continuare",
    resume: "Riprendi",
    pause: "Pausa",
    lives: "Vite",
    level: "Livello",
    levelOf: (n, of) => `Livello ${n} di ${of}`,
    cleared: (n) => `Livello ${n} superato!`,
    winTitle: "Tutti i gusci rotti!",
    winBody: "Hai ripulito tutto il lago. Ne provi uno più difficile?",
    loseTitle: "Splash!",
    loseBody: "L’ultima perla è finita nel lago.",
    dailyWin: "Livello del giorno superato!",
    dailyLose: "Stavolta vince il livello di oggi.",
    continueFrom: (n) => `Continua dal livello ${n}`,
    bestCombo: "Combo migliore",
    power: {
      wide: "Tronco lungo",
      multi: "Tre perle",
      slow: "Perla lenta",
      sticky: "Tronco appiccicoso",
      laser: "Tartaruga laser",
    },
    combo: (n) => `Combo ×${n}`,
    race: {
      intro:
        "Sfida un amico sugli stessi livelli. Vince chi ha il punteggio migliore quando scade il tempo.",
      help: "Stessi livelli e stessi potenziamenti per entrambi. Supera un livello per andare avanti; vince il punteggio migliore quando scade il tempo.",
      out: "Perle finite! Il tuo punteggio resta. Vediamo se regge…",
    },
    hop: {
      start: [
        "Pronto? Rompiamo qualche guscio!",
        "Punta agli spazi vuoti!",
        "Prendi le bolle che cadono!",
      ],
      combo: ["Che serie!", "Continua così!", "Tempesta di gusci!", "Evvai!"],
      catch: (p) => `${p}!`,
      splash: ["Plop! Questa è affondata.", "Ops, una bolla è sfuggita."],
      lost: [
        "Splash! Ecco un’altra perla.",
        "Non preoccuparti, riprova!",
        "Ci sei andato vicino!",
      ],
      lastLife: "Ultima perla! Attento ora…",
      few: (n) => (n === 1 ? "Ne manca solo una!" : `Ne mancano solo ${n}!`),
      clear: ["Livello superato!", "Pulito alla perfezione!", "Passiamo al prossimo!"],
      win: "Ce l’hai fatta! Tutti i gusci!",
      lose: "Bel tentativo! Riprovi?",
      nudge: "Quella perla girava in tondo!",
    },
  },
  pl: {
    help: "Przeciągnij w dowolnym miejscu (albo użyj myszki lub strzałek), żeby przesunąć kłodę. Puść palec, kliknij albo naciśnij spację, żeby wystrzelić perłę.",
    start: "Przeciągnij, by wycelować, puść, by wystrzelić",
    startDesk: "Kliknij lub naciśnij spację, by wystrzelić",
    paused: "Pauza: dotknij, by grać dalej",
    resume: "Wznów",
    pause: "Pauza",
    lives: "Życia",
    level: "Poziom",
    levelOf: (n, of) => `Poziom ${n} z ${of}`,
    cleared: (n) => `Poziom ${n} ukończony!`,
    winTitle: "Wszystkie muszle rozbite!",
    winBody: "Całe jezioro oczyszczone. Spróbujesz trudniejszego?",
    loseTitle: "Plusk!",
    loseBody: "Ostatnia perła poszła na dno jeziora.",
    dailyWin: "Poziom dnia ukończony!",
    dailyLose: "Dzisiejszy poziom tym razem wygrywa.",
    continueFrom: (n) => `Kontynuuj od poziomu ${n}`,
    bestCombo: "Najlepsze combo",
    power: {
      wide: "Długa kłoda",
      multi: "Trzy perły",
      slow: "Wolna perła",
      sticky: "Lepka kłoda",
      laser: "Żółw z laserem",
    },
    combo: (n) => `Combo ×${n}`,
    race: {
      intro:
        "Ścigaj się ze znajomym na tych samych poziomach. Wygrywa lepszy wynik, gdy czas się skończy.",
      help: "Te same poziomy i te same bonusy dla was obu. Ukończ poziom, by przejść dalej. Wygrywa lepszy wynik, gdy czas się skończy.",
      out: "Koniec pereł! Twój wynik zostaje. Zobaczymy, czy się utrzyma…",
    },
    hop: {
      start: [
        "Gotowi? Rozbijmy trochę muszli!",
        "Celuj w luki!",
        "Łap bąbelki, które spadają!",
      ],
      combo: ["Ale seria!", "Tak trzymaj!", "Burza muszli!", "Jupi!"],
      catch: (p) => `${p}!`,
      splash: ["Plum! Ta poszła na dno.", "Ups, bąbelek przepadł."],
      lost: [
        "Plusk! Masz kolejną perłę.",
        "Spokojnie, spróbuj jeszcze raz!",
        "Było blisko!",
      ],
      lastLife: "Ostatnia perła! Uważaj…",
      few: (n) => (n === 1 ? "Została tylko jedna!" : `Zostało tylko: ${n}!`),
      clear: ["Poziom ukończony!", "Czyściutko!", "Czas na następny!"],
      win: "Udało ci się! Wszystkie muszle!",
      lose: "Niezła próba! Jeszcze raz?",
      nudge: "Ta perła kręciła się w kółko!",
    },
  },
};

/** "Teach me": Hops shows where to catch the pearl on the log to hit a chosen brick. */
export type BrickTeach = {
  hello: string;
  /** Parts of the log, as used inside `aim`: left end, left side, middle, right side, right end. */
  spots: [string, string, string, string, string];
  bricks: { shell: string; stone: string; ice: string; gold: string };
  aim: (spot: string, brick: string) => string;
  practice: string;
};

export const brickTeach: Record<Locale, BrickTeach> = {
  en: {
    hello:
      "I'll show you where to catch the pearl. Slide the log onto the faint log and watch the dotted line!",
    spots: ["left end", "left side", "middle", "right side", "right end"],
    bricks: {
      shell: "that shell",
      stone: "that stone",
      ice: "that ice block",
      gold: "the golden shell",
    },
    aim: (spot, brick) =>
      `Catch it with the ${spot} of the log and it flies straight to ${brick}.`,
    practice: "Coached runs are practice: they don't go on the leaderboard.",
  },
  es: {
    hello:
      "Te enseño dónde atrapar la perla. ¡Lleva el tronco al tronco transparente y mira la línea de puntos!",
    spots: [
      "la punta izquierda",
      "el lado izquierdo",
      "el centro",
      "el lado derecho",
      "la punta derecha",
    ],
    bricks: {
      shell: "esa concha",
      stone: "esa piedra",
      ice: "ese bloque de hielo",
      gold: "la concha dorada",
    },
    aim: (spot, brick) =>
      `Atrápala con ${spot} del tronco y irá directa a ${brick}.`,
    practice:
      "Las partidas con ayuda son de práctica: no cuentan para la clasificación.",
  },
  pt: {
    hello:
      "Eu mostro onde pegar a pérola. Leve o tronco até o tronco transparente e olhe a linha pontilhada!",
    spots: [
      "a ponta esquerda",
      "o lado esquerdo",
      "o meio",
      "o lado direito",
      "a ponta direita",
    ],
    bricks: {
      shell: "aquela concha",
      stone: "aquela pedra",
      ice: "aquele bloco de gelo",
      gold: "a concha dourada",
    },
    aim: (spot, brick) =>
      `Pegue com ${spot} do tronco e ela vai direto para ${brick}.`,
    practice: "Partidas com ajuda são treino: não entram no ranking.",
  },
  tr: {
    hello:
      "İnciyi nerede yakalayacağını göstereceğim. Kütüğü soluk kütüğün üstüne kaydır ve noktalı çizgiye bak!",
    spots: [
      "sol ucuyla",
      "sol tarafıyla",
      "ortasıyla",
      "sağ tarafıyla",
      "sağ ucuyla",
    ],
    bricks: {
      shell: "o kabuğa",
      stone: "o taşa",
      ice: "o buz bloğuna",
      gold: "altın kabuğa",
    },
    aim: (spot, brick) =>
      `İnciyi kütüğün ${spot} yakala, dosdoğru ${brick} gider.`,
    practice: "Yardımlı oyunlar alıştırmadır: sıralamaya girmez.",
  },
  fr: {
    hello:
      "Je vous montre où rattraper la perle. Glissez la bûche sur la bûche transparente et suivez les pointillés !",
    spots: [
      "le bout gauche",
      "le côté gauche",
      "le milieu",
      "le côté droit",
      "le bout droit",
    ],
    bricks: {
      shell: "ce coquillage",
      stone: "cette pierre",
      ice: "ce bloc de glace",
      gold: "le coquillage doré",
    },
    aim: (spot, brick) =>
      `Rattrape-la avec ${spot} de la bûche et elle file droit vers ${brick}.`,
    practice:
      "Les parties guidées sont de l'entraînement : elles ne vont pas au classement.",
  },
  de: {
    hello:
      "Ich zeig dir, wo du die Perle fängst. Schieb den Stamm auf den blassen Stamm und folg der gepunkteten Linie!",
    spots: [
      "dem linken Ende",
      "der linken Seite",
      "der Mitte",
      "der rechten Seite",
      "dem rechten Ende",
    ],
    bricks: {
      shell: "dieser Muschel",
      stone: "diesem Stein",
      ice: "diesem Eisblock",
      gold: "der goldenen Muschel",
    },
    aim: (spot, brick) =>
      `Fang sie mit ${spot} des Stamms, dann fliegt sie direkt zu ${brick}.`,
    practice:
      "Gecoachte Runden sind Training: Sie kommen nicht in die Bestenliste.",
  },
  it: {
    hello:
      "Ti mostro dove prendere la perla. Porta il tronco sul tronco sbiadito e guarda la linea tratteggiata!",
    spots: ["estremità sinistra", "lato sinistro", "centro", "lato destro", "estremità destra"],
    bricks: {
      shell: "quel guscio",
      stone: "quella pietra",
      ice: "quel blocco di ghiaccio",
      gold: "il guscio dorato",
    },
    aim: (spot, brick) =>
      `Prendila con ${spot === "centro" ? "il" : "l’"}${spot} del tronco e vola dritta verso ${brick}.`,
    practice: "Le partite con aiuto sono allenamento: non finiscono in classifica.",
  },
  pl: {
    hello:
      "Pokażę ci, gdzie złapać perłę. Przesuń kłodę na jasny zarys kłody i patrz na linię przerywaną!",
    spots: ["lewym brzegiem", "lewą stroną", "środkiem", "prawą stroną", "prawym brzegiem"],
    bricks: {
      shell: "tę muszlę",
      stone: "ten kamień",
      ice: "ten blok lodu",
      gold: "złotą muszlę",
    },
    aim: (spot, brick) =>
      `Złap ją ${spot} kłody, a poleci prosto w ${brick}.`,
    practice: "Gra z podpowiedziami to trening: wynik nie trafia do rankingu.",
  },
};
