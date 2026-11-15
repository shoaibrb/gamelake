import type { Locale } from "@/lib/i18n";

export type FwStrings = {
  help: string;
  helpTouch: string;
  /** Mode chip. */
  midnight: string;
  /** Stat labels. */
  time: string;
  combo: string;
  /** Start button over the sky. */
  start: string;
  startTouch: string;
  /** The Big one button and its meter. */
  bigOne: string;
  bigCharging: string;
  /** Drawn on the sky. */
  chain: (n: number) => string;
  happy: string;
  showOver: string;
  /** End card. */
  overTitle: string;
  overBody: string;
  nyTitle: string;
  nyBody: string;
  bursts: string;
  bestChain: string;
  practiceMidnight: string;
  teach: { hello: string; practice: string; aim: string; none: string };
  hop: {
    start: string[];
    chain: (n: number) => string;
    bigReady: string;
    finale: string;
    great: string[];
    ok: string[];
  };
};

export const fwStrings: Record<Locale, FwStrings> = {
  en: {
    help: "Click the sky to launch a rocket. Burst it on the glowing edge of a ring to chain: every link is worth more. Chains fill the Big one (Space). The last 10 seconds are the finale: double points.",
    helpTouch: "Tap the sky to launch. Burst on a ring's glowing edge to chain. Chains fill the Big one.",
    midnight: "Midnight",
    time: "Time",
    combo: "Chain",
    start: "Click the sky to start",
    startTouch: "Tap the sky to start",
    bigOne: "Big one",
    bigCharging: "Chain to fill the Big one",
    chain: (n) => `CHAIN ×${n}`,
    happy: "Happy New Year!",
    showOver: "What a show!",
    overTitle: "What a show!",
    overBody: "The sky's still glowing. One more?",
    nyTitle: "Happy New Year!",
    nyBody: "You counted down to midnight with fireworks. Here's to a great year.",
    bursts: "Fireworks",
    bestChain: "Best chain",
    practiceMidnight: "It's not New Year's Eve yet, so this is a practice midnight: a one-minute countdown.",
    teach: {
      hello: "I'll ring the best target in lime. Coached shows are practice: no best score.",
      practice: "Coached shows are practice, so this score isn't saved as your best.",
      aim: "Aim at the lime ring: rockets take half a second to get there, and the ring keeps widening.",
      none: "Nothing to chain yet. Launch one anywhere to start a ring.",
    },
    hop: {
      start: ["Light up the sky!", "First rocket's yours.", "Ready, aim, sparkle."],
      chain: (n) => `Chain of ${n}! Keep it going!`,
      bigReady: "The Big one's ready! Press it when the sky is full of rings.",
      finale: "Ten seconds! Every rocket is gold now: double points!",
      great: ["Now that's a show!", "The whole town saw that one.", "Spectacular!"],
      ok: ["Pretty! Chains score more next time.", "Nice glow. Try landing on the ring's edge."],
    },
  },
  es: {
    help: "Haz clic en el cielo para lanzar un cohete. Haz que explote en el borde brillante de un anillo para encadenar: cada eslabón vale más. Las cadenas llenan el Gran cohete (Espacio). Los últimos 10 segundos son el final: puntos dobles.",
    helpTouch: "Toca el cielo para lanzar. Explota en el borde de un anillo para encadenar. Las cadenas llenan el Gran cohete.",
    midnight: "Medianoche",
    time: "Tiempo",
    combo: "Cadena",
    start: "Haz clic en el cielo para empezar",
    startTouch: "Toca el cielo para empezar",
    bigOne: "Gran cohete",
    bigCharging: "Encadena para llenar el Gran cohete",
    chain: (n) => `CADENA ×${n}`,
    happy: "¡Feliz Año Nuevo!",
    showOver: "¡Qué espectáculo!",
    overTitle: "¡Qué espectáculo!",
    overBody: "El cielo aún brilla. ¿Otra?",
    nyTitle: "¡Feliz Año Nuevo!",
    nyBody: "Has contado los segundos hasta medianoche con fuegos artificiales. ¡Por un gran año!",
    bursts: "Fuegos",
    bestChain: "Mejor cadena",
    practiceMidnight: "Aún no es Nochevieja, así que esta es una medianoche de práctica: una cuenta regresiva de un minuto.",
    teach: {
      hello: "Marco en lima el mejor objetivo. Las partidas con ayuda son de práctica: sin récord.",
      practice: "Las partidas con ayuda son de práctica, así que esta puntuación no cuenta como récord.",
      aim: "Apunta al anillo lima: el cohete tarda medio segundo en llegar y el anillo sigue creciendo.",
      none: "Aún no hay nada que encadenar. Lanza uno donde quieras para crear un anillo.",
    },
    hop: {
      start: ["¡Ilumina el cielo!", "El primer cohete es tuyo.", "Preparados, apunten, ¡a brillar!"],
      chain: (n) => `¡Cadena de ${n}! ¡Sigue así!`,
      bigReady: "¡El Gran cohete está listo! Lánzalo cuando el cielo esté lleno de anillos.",
      finale: "¡Diez segundos! Ahora todos los cohetes son dorados: ¡puntos dobles!",
      great: ["¡Eso sí es un espectáculo!", "Lo ha visto toda la ciudad.", "¡Espectacular!"],
      ok: ["¡Bonito! Las cadenas dan más puntos.", "Buen brillo. Intenta explotar en el borde del anillo."],
    },
  },
  pt: {
    help: "Clique no céu para lançar um foguete. Faça ele estourar na borda brilhante de um anel para encadear: cada elo vale mais. As correntes enchem o Foguetão (Espaço). Os últimos 10 segundos são o grand finale: pontos em dobro.",
    helpTouch: "Toque no céu para lançar. Estoure na borda de um anel para encadear. As correntes enchem o Foguetão.",
    midnight: "Meia-noite",
    time: "Tempo",
    combo: "Corrente",
    start: "Clique no céu para começar",
    startTouch: "Toque no céu para começar",
    bigOne: "Foguetão",
    bigCharging: "Encadeie para encher o Foguetão",
    chain: (n) => `CORRENTE ×${n}`,
    happy: "Feliz Ano-Novo!",
    showOver: "Que show!",
    overTitle: "Que show!",
    overBody: "O céu ainda está brilhando. Mais uma?",
    nyTitle: "Feliz Ano-Novo!",
    nyBody: "Você contou os segundos até a meia-noite com fogos de artifício. Que venha um ótimo ano!",
    bursts: "Fogos",
    bestChain: "Melhor corrente",
    practiceMidnight: "Ainda não é véspera de Ano-Novo, então esta é uma meia-noite de treino: uma contagem regressiva de um minuto.",
    teach: {
      hello: "Marco o melhor alvo em verde-limão. Partidas com ajuda são treino: sem recorde.",
      practice: "Partidas com ajuda são treino, então esta pontuação não vale como recorde.",
      aim: "Mire no anel verde-limão: o foguete leva meio segundo para chegar e o anel continua crescendo.",
      none: "Ainda não há nada para encadear. Lance um em qualquer lugar para criar um anel.",
    },
    hop: {
      start: ["Ilumine o céu!", "O primeiro foguete é seu.", "Preparar, apontar, brilhar!"],
      chain: (n) => `Corrente de ${n}! Continue!`,
      bigReady: "O Foguetão está pronto! Solte quando o céu estiver cheio de anéis.",
      finale: "Dez segundos! Agora todo foguete é dourado: pontos em dobro!",
      great: ["Isso é que é show!", "A cidade inteira viu essa.", "Espetacular!"],
      ok: ["Bonito! Correntes valem mais.", "Belo brilho. Tente estourar na borda do anel."],
    },
  },
  tr: {
    help: "Roket atmak için gökyüzüne tıkla. Zincir yapmak için roketi bir halkanın parlayan kenarında patlat: her halka daha çok puan getirir. Zincirler Büyük Roket'i doldurur (Boşluk). Son 10 saniye final: çift puan.",
    helpTouch: "Roket atmak için gökyüzüne dokun. Zincir için halkanın kenarında patlat. Zincirler Büyük Roket'i doldurur.",
    midnight: "Gece yarısı",
    time: "Süre",
    combo: "Zincir",
    start: "Başlamak için gökyüzüne tıkla",
    startTouch: "Başlamak için gökyüzüne dokun",
    bigOne: "Büyük Roket",
    bigCharging: "Büyük Roket'i doldurmak için zincir yap",
    chain: (n) => `ZİNCİR ×${n}`,
    happy: "Mutlu yıllar!",
    showOver: "Ne gösteriydi!",
    overTitle: "Ne gösteriydi!",
    overBody: "Gökyüzü hâlâ parlıyor. Bir tane daha?",
    nyTitle: "Mutlu yıllar!",
    nyBody: "Gece yarısına havai fişeklerle geri saydın. Yeni yılın harika geçsin!",
    bursts: "Havai fişek",
    bestChain: "En iyi zincir",
    practiceMidnight: "Daha yılbaşı gecesi değil, bu yüzden bu bir prova gece yarısı: bir dakikalık geri sayım.",
    teach: {
      hello: "En iyi hedefi yeşil halkayla gösteririm. Yardımlı oyunlar alıştırmadır: rekor sayılmaz.",
      practice: "Yardımlı oyunlar alıştırmadır, bu puan rekor olarak kaydedilmez.",
      aim: "Yeşil halkaya nişan al: roket yarım saniyede varır ve halka büyümeye devam eder.",
      none: "Henüz zincir yapacak bir şey yok. Bir halka için herhangi bir yere roket at.",
    },
    hop: {
      start: ["Gökyüzünü aydınlat!", "İlk roket senden.", "Hazır, nişan, ışılda!"],
      chain: (n) => `${n}'li zincir! Devam!`,
      bigReady: "Büyük Roket hazır! Gökyüzü halkalarla dolunca at.",
      finale: "On saniye! Artık her roket altın: çift puan!",
      great: ["İşte gösteri buna denir!", "Bütün şehir bunu gördü.", "Muhteşem!"],
      ok: ["Güzel! Zincirler daha çok puan getirir.", "Hoş ışıltı. Halkanın kenarında patlatmayı dene."],
    },
  },
  fr: {
    help: "Cliquez dans le ciel pour lancer une fusée. Faites-la éclater sur le bord lumineux d'un anneau pour enchaîner : chaque maillon rapporte plus. Les chaînes remplissent la Grosse fusée (Espace). Les 10 dernières secondes sont le bouquet final : points doublés.",
    helpTouch: "Touchez le ciel pour lancer. Éclatez sur le bord d'un anneau pour enchaîner. Les chaînes remplissent la Grosse fusée.",
    midnight: "Minuit",
    time: "Temps",
    combo: "Chaîne",
    start: "Cliquez dans le ciel pour commencer",
    startTouch: "Touchez le ciel pour commencer",
    bigOne: "Grosse fusée",
    bigCharging: "Enchaînez pour remplir la Grosse fusée",
    chain: (n) => `CHAÎNE ×${n}`,
    happy: "Bonne année !",
    showOver: "Quel spectacle !",
    overTitle: "Quel spectacle !",
    overBody: "Le ciel brille encore. On remet ça ?",
    nyTitle: "Bonne année !",
    nyBody: "Vous avez compté jusqu'à minuit en feux d'artifice. Que l'année soit belle !",
    bursts: "Fusées",
    bestChain: "Meilleure chaîne",
    practiceMidnight: "Ce n'est pas encore le réveillon, alors voici un minuit d'entraînement : un compte à rebours d'une minute.",
    teach: {
      hello: "J'entoure la meilleure cible en vert. Les parties guidées sont de l'entraînement : pas de record.",
      practice: "Les parties guidées sont de l'entraînement : ce score ne compte pas comme record.",
      aim: "Visez l'anneau vert : la fusée met une demi-seconde à monter et l'anneau continue de s'élargir.",
      none: "Rien à enchaîner pour l'instant. Lancez une fusée n'importe où pour créer un anneau.",
    },
    hop: {
      start: ["Illuminez le ciel !", "La première fusée est pour vous.", "Prêts, visez, brillez !"],
      chain: (n) => `Chaîne de ${n} ! Continuez !`,
      bigReady: "La Grosse fusée est prête ! Lancez-la quand le ciel est plein d'anneaux.",
      finale: "Dix secondes ! Toutes les fusées sont dorées : points doublés !",
      great: ["Ça, c'est un spectacle !", "Toute la ville l'a vu.", "Spectaculaire !"],
      ok: ["Joli ! Les chaînes rapportent plus.", "Belle lueur. Visez le bord de l'anneau."],
    },
  },
  de: {
    help: "Klick in den Himmel, um eine Rakete zu starten. Lass sie auf dem leuchtenden Rand eines Rings platzen, um eine Kette zu bilden: Jedes Glied bringt mehr. Ketten füllen den Kracher (Leertaste). Die letzten 10 Sekunden sind das Finale: doppelte Punkte.",
    helpTouch: "Tipp in den Himmel, um zu starten. Platz auf dem Rand eines Rings für eine Kette. Ketten füllen den Kracher.",
    midnight: "Mitternacht",
    time: "Zeit",
    combo: "Kette",
    start: "Klick in den Himmel, um zu starten",
    startTouch: "Tipp in den Himmel, um zu starten",
    bigOne: "Kracher",
    bigCharging: "Bilde Ketten, um den Kracher zu füllen",
    chain: (n) => `KETTE ×${n}`,
    happy: "Frohes neues Jahr!",
    showOver: "Was für eine Show!",
    overTitle: "Was für eine Show!",
    overBody: "Der Himmel leuchtet noch. Noch eine Runde?",
    nyTitle: "Frohes neues Jahr!",
    nyBody: "Du hast mit Feuerwerk bis Mitternacht heruntergezählt. Auf ein großartiges Jahr!",
    bursts: "Raketen",
    bestChain: "Beste Kette",
    practiceMidnight: "Es ist noch nicht Silvester, also ist das eine Probe-Mitternacht: ein Countdown von einer Minute.",
    teach: {
      hello: "Ich markiere das beste Ziel in Hellgrün. Runden mit Hilfe sind Übung: kein Rekord.",
      practice: "Runden mit Hilfe sind Übung, darum zählt diese Punktzahl nicht als Rekord.",
      aim: "Ziel auf den hellgrünen Ring: Die Rakete braucht eine halbe Sekunde, und der Ring wird weiter größer.",
      none: "Noch nichts zum Verketten. Starte irgendwo eine Rakete für den ersten Ring.",
    },
    hop: {
      start: ["Bring den Himmel zum Leuchten!", "Die erste Rakete gehört dir.", "Achtung, fertig, funkeln!"],
      chain: (n) => `Kette von ${n}! Weiter so!`,
      bigReady: "Der Kracher ist bereit! Zünde ihn, wenn der Himmel voller Ringe ist.",
      finale: "Zehn Sekunden! Jetzt ist jede Rakete golden: doppelte Punkte!",
      great: ["Das ist eine Show!", "Das hat die ganze Stadt gesehen.", "Spektakulär!"],
      ok: ["Schön! Ketten bringen mehr Punkte.", "Hübsch. Versuch, auf dem Rand des Rings zu zünden."],
    },
  },
  it: {
    help: "Clicca nel cielo per lanciare un razzo. Fallo esplodere sul bordo luminoso di un anello per fare catena: ogni anello vale di più. Le catene riempiono il Botto (Spazio). Gli ultimi 10 secondi sono il gran finale: punti doppi.",
    helpTouch: "Tocca il cielo per lanciare. Esplodi sul bordo di un anello per fare catena. Le catene riempiono il Botto.",
    midnight: "Mezzanotte",
    time: "Tempo",
    combo: "Catena",
    start: "Clicca nel cielo per iniziare",
    startTouch: "Tocca il cielo per iniziare",
    bigOne: "Botto",
    bigCharging: "Fai catene per riempire il Botto",
    chain: (n) => `CATENA ×${n}`,
    happy: "Buon anno!",
    showOver: "Che spettacolo!",
    overTitle: "Che spettacolo!",
    overBody: "Il cielo brilla ancora. Un'altra?",
    nyTitle: "Buon anno!",
    nyBody: "Hai fatto il conto alla rovescia fino a mezzanotte con i fuochi d'artificio. Che sia un anno fantastico!",
    bursts: "Fuochi",
    bestChain: "Catena migliore",
    practiceMidnight: "Non è ancora Capodanno, quindi questa è una mezzanotte di prova: un conto alla rovescia di un minuto.",
    teach: {
      hello: "Cerchio di verde il bersaglio migliore. Le partite con aiuto sono allenamento: niente record.",
      practice: "Le partite con aiuto sono allenamento, quindi questo punteggio non vale come record.",
      aim: "Mira all'anello verde: il razzo ci mette mezzo secondo ad arrivare e l'anello continua ad allargarsi.",
      none: "Ancora niente da concatenare. Lancia un razzo dove vuoi per creare un anello.",
    },
    hop: {
      start: ["Illumina il cielo!", "Il primo razzo è tuo.", "Pronti, mira, brilla!"],
      chain: (n) => `Catena da ${n}! Continua così!`,
      bigReady: "Il Botto è pronto! Lancialo quando il cielo è pieno di anelli.",
      finale: "Dieci secondi! Ora ogni razzo è dorato: punti doppi!",
      great: ["Questo sì che è uno spettacolo!", "L'ha visto tutta la città.", "Spettacolare!"],
      ok: ["Bello! Le catene valgono di più.", "Bella luce. Prova a esplodere sul bordo dell'anello."],
    },
  },
  pl: {
    help: "Kliknij w niebo, żeby wystrzelić rakietę. Niech wybuchnie na świecącym brzegu kręgu, a zrobisz łańcuch: każde ogniwo daje więcej. Łańcuchy ładują Petardę (Spacja). Ostatnie 10 sekund to finał: podwójne punkty.",
    helpTouch: "Dotknij nieba, żeby wystrzelić. Wybuch na brzegu kręgu robi łańcuch. Łańcuchy ładują Petardę.",
    midnight: "Północ",
    time: "Czas",
    combo: "Łańcuch",
    start: "Kliknij w niebo, żeby zacząć",
    startTouch: "Dotknij nieba, żeby zacząć",
    bigOne: "Petarda",
    bigCharging: "Rób łańcuchy, żeby naładować Petardę",
    chain: (n) => `ŁAŃCUCH ×${n}`,
    happy: "Szczęśliwego Nowego Roku!",
    showOver: "Co za pokaz!",
    overTitle: "Co za pokaz!",
    overBody: "Niebo wciąż świeci. Jeszcze raz?",
    nyTitle: "Szczęśliwego Nowego Roku!",
    nyBody: "Odliczyłeś do północy z fajerwerkami. Niech to będzie świetny rok!",
    bursts: "Fajerwerki",
    bestChain: "Najdłuższy łańcuch",
    practiceMidnight: "To jeszcze nie sylwester, więc to próbna północ: minutowe odliczanie.",
    teach: {
      hello: "Najlepszy cel zaznaczę na zielono. Gry z pomocą to trening: bez rekordu.",
      practice: "Gry z pomocą to trening, więc ten wynik nie liczy się jako rekord.",
      aim: "Celuj w zielony krąg: rakieta leci pół sekundy, a krąg wciąż rośnie.",
      none: "Na razie nie ma czego łączyć. Wystrzel gdziekolwiek, żeby zrobić pierwszy krąg.",
    },
    hop: {
      start: ["Rozświetl niebo!", "Pierwsza rakieta jest twoja.", "Do startu, cel, błysk!"],
      chain: (n) => `Łańcuch ${n}! Tak trzymaj!`,
      bigReady: "Petarda gotowa! Odpal ją, gdy niebo jest pełne kręgów.",
      finale: "Dziesięć sekund! Teraz każda rakieta jest złota: podwójne punkty!",
      great: ["To się nazywa pokaz!", "Całe miasto to widziało.", "Spektakularnie!"],
      ok: ["Ładnie! Łańcuchy dają więcej punktów.", "Piękny blask. Spróbuj trafić w brzeg kręgu."],
    },
  },
};
