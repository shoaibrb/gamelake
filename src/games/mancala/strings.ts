import type { Locale } from "@/lib/i18n";

export type MancalaStrings = {
  help: string;
  you: string;
  p1: string;
  p2: string;
  /** The opponent in a lesson: Hops, or the other player in a 2-player game. */
  foe2p: string;
  /** Screen-reader labels. */
  pitLabel: (no: number, n: number) => string;
  store: (who: string, n: number) => string;
  stones: string;
  /** Extra turn and capture call-outs. */
  youAgain: string;
  hopAgain: string;
  playerAgain: (p: 1 | 2) => string;
  youCapture: (n: number) => string;
  hopCapture: (n: number) => string;
  playerCapture: (p: 1 | 2, n: number) => string;
  /** One row is empty: the game ends and the rest go home. */
  sweep: string;
  /** Online: what the other player did. */
  theyAgain: (name: string) => string;
  theyCapture: (name: string, n: number) => string;
  quips: { bigSow: string[]; hopCapture: string[]; yourCapture: string[] };
  teach: {
    extra: string;
    chain: string;
    capture: (n: number) => string;
    protect: (n: number, foe: string) => string;
    block: (n: number, foe: string) => string;
    finish: (n: number) => string;
    setup: string;
    safe: (foe: string) => string;
    keep: (foe: string) => string;
    /** End card note: a coached game is practice. */
    practice: string;
  };
  daily: {
    intro: string;
    won: string;
    lost: string;
    retry: string;
    title: string;
  };
};

export const mcStrings: Record<Locale, MancalaStrings> = {
  en: {
    help: "Tap one of your pits to sow its stones, one per pit, to the right. Land the last stone in your store to go again!",
    you: "You",
    p1: "Player 1",
    p2: "Player 2",
    foe2p: "your opponent",
    pitLabel: (no, n) => `Pit ${no}: ${n} ${n === 1 ? "stone" : "stones"}`,
    store: (who, n) => `${who}'s store: ${n}`,
    stones: "stones",
    youAgain: "Your last stone hit your store. Go again!",
    hopAgain: "Right into my store: I go again!",
    playerAgain: (p) => `Store! Player ${p} goes again.`,
    youCapture: (n) => `You captured ${n} stones!`,
    hopCapture: (n) => `Gotcha! I captured ${n} stones.`,
    playerCapture: (p, n) => `Player ${p} captured ${n} stones!`,
    sweep:
      "A row is empty! The stones left on the board go to their owner's store.",
    theyAgain: (n) => `${n} landed in their store and goes again.`,
    theyCapture: (n, k) => `${n} captured ${k} stones.`,
    quips: {
      bigSow: [
        "Whoa, that's a long trip around the board!",
        "So many stones on the move!",
      ],
      hopCapture: ["Snap! Those are mine now.", "A tasty capture!"],
      yourCapture: ["Hey, those were my stones!", "Ouch, you got me there!"],
    },
    teach: {
      extra:
        "Pick this pit: its last stone lands in your store, so you get another turn.",
      chain:
        "Pick this pit: it ends in your store, and then another pit can do the same. Two turns in a row!",
      capture: (n) =>
        `Pick this pit: the last stone lands in your empty pit, so you capture ${n} stones.`,
      protect: (n, f) =>
        `${f} could capture these ${n} stones next turn. Sow them now to keep them safe.`,
      block: (n, f) =>
        `${f} was about to capture ${n} stones. This move drops a stone into the empty pit ${f} needed, so the capture is gone.`,
      finish: (n) =>
        `Not many stones left, so I counted to the end: this is the winning way (+${n} for you now).`,
      setup:
        "No extra turn right now, but this sets one up: next turn a pit will end right in your store.",
      safe: (f) => `A quiet move that leaves ${f} nothing to capture.`,
      keep: (f) =>
        `I looked a few moves ahead: this keeps the most stones on your side and the fewest chances for ${f}.`,
      practice:
        "Coached game: it's practice, so it doesn't count for your record.",
    },
    daily: {
      intro:
        "Daily puzzle: win from here! I'll play perfectly, so pick every pit with care.",
      won: "Puzzle solved! You beat my best play.",
      lost: "Not this time. The puzzle stays the same all day: try again!",
      retry: "Try again",
      title: "Daily Mancala puzzle",
    },
  },
  es: {
    help: "Toca uno de tus hoyos para sembrar sus piedras, una por hoyo, hacia la derecha. ¡Si la última cae en tu almacén, repites turno!",
    you: "Tú",
    p1: "Jugador 1",
    p2: "Jugador 2",
    foe2p: "tu rival",
    pitLabel: (no, n) => `Hoyo ${no}: ${n} ${n === 1 ? "piedra" : "piedras"}`,
    store: (who, n) => `Almacén de ${who}: ${n}`,
    stones: "piedras",
    youAgain: "Tu última piedra cayó en tu almacén. ¡Juega otra vez!",
    hopAgain: "¡Directo a mi almacén: juego otra vez!",
    playerAgain: (p) => `¡Almacén! El jugador ${p} juega otra vez.`,
    youCapture: (n) => `¡Capturaste ${n} piedras!`,
    hopCapture: (n) => `¡Te pillé! Capturé ${n} piedras.`,
    playerCapture: (p, n) => `¡El jugador ${p} capturó ${n} piedras!`,
    sweep:
      "¡Una fila está vacía! Las piedras que quedan van al almacén de su dueño.",
    theyAgain: (n) => `${n} terminó en su almacén y juega otra vez.`,
    theyCapture: (n, k) => `${n} capturó ${k} piedras.`,
    quips: {
      bigSow: [
        "¡Uf, qué vuelta tan larga al tablero!",
        "¡Cuántas piedras en movimiento!",
      ],
      hopCapture: ["¡Zas! Ahora son mías.", "¡Qué buena captura!"],
      yourCapture: ["¡Eh, eran mis piedras!", "¡Ay, me pillaste!"],
    },
    teach: {
      extra:
        "Elige este hoyo: su última piedra cae en tu almacén, así que repites turno.",
      chain:
        "Elige este hoyo: acaba en tu almacén y luego otro hoyo puede hacer lo mismo. ¡Dos turnos seguidos!",
      capture: (n) =>
        `Elige este hoyo: la última piedra cae en tu hoyo vacío y capturas ${n} piedras.`,
      protect: (n, f) =>
        `${f} podría capturar estas ${n} piedras en su turno. Siémbralas ahora para ponerlas a salvo.`,
      block: (n, f) =>
        `${f} iba a capturar ${n} piedras. Esta jugada pone una piedra en el hoyo vacío que necesitaba, y la captura desaparece.`,
      finish: (n) =>
        `Quedan pocas piedras, así que conté hasta el final: este es el camino para ganar (+${n} para ti ahora).`,
      setup:
        "Ahora no hay turno extra, pero esto lo prepara: el próximo turno un hoyo acabará justo en tu almacén.",
      safe: (f) =>
        `Una jugada tranquila que no le deja nada que capturar a ${f}.`,
      keep: (f) =>
        `Miré unas jugadas por delante: así guardas más piedras en tu lado y le das menos opciones a ${f}.`,
      practice:
        "Partida guiada: es práctica, así que no cuenta para tu récord.",
    },
    daily: {
      intro:
        "Puzle diario: ¡gana desde aquí! Jugaré perfecto, así que elige cada hoyo con cuidado.",
      won: "¡Puzle resuelto! Superaste mi mejor juego.",
      lost: "Esta vez no. El puzle es el mismo todo el día: ¡inténtalo otra vez!",
      retry: "Reintentar",
      title: "Puzle diario de Mancala",
    },
  },
  pt: {
    help: "Toque numa das suas covas para semear as pedras, uma por cova, para a direita. Se a última cair no seu depósito, você joga de novo!",
    you: "Você",
    p1: "Jogador 1",
    p2: "Jogador 2",
    foe2p: "seu adversário",
    pitLabel: (no, n) => `Cova ${no}: ${n} ${n === 1 ? "pedra" : "pedras"}`,
    store: (who, n) => `Depósito de ${who}: ${n}`,
    stones: "pedras",
    youAgain: "Sua última pedra caiu no seu depósito. Jogue de novo!",
    hopAgain: "Direto no meu depósito: jogo de novo!",
    playerAgain: (p) => `Depósito! O jogador ${p} joga de novo.`,
    youCapture: (n) => `Você capturou ${n} pedras!`,
    hopCapture: (n) => `Peguei! Capturei ${n} pedras.`,
    playerCapture: (p, n) => `O jogador ${p} capturou ${n} pedras!`,
    sweep:
      "Uma fileira ficou vazia! As pedras que sobraram vão para o depósito do dono.",
    theyAgain: (n) => `${n} terminou no depósito e joga de novo.`,
    theyCapture: (n, k) => `${n} capturou ${k} pedras.`,
    quips: {
      bigSow: ["Uau, que volta longa no tabuleiro!", "Quanta pedra andando!"],
      hopCapture: ["Nhac! Agora são minhas.", "Que captura gostosa!"],
      yourCapture: ["Ei, eram minhas pedras!", "Ai, essa doeu!"],
    },
    teach: {
      extra:
        "Escolha esta cova: a última pedra cai no seu depósito, então você joga de novo.",
      chain:
        "Escolha esta cova: ela termina no seu depósito e depois outra cova pode fazer o mesmo. Duas jogadas seguidas!",
      capture: (n) =>
        `Escolha esta cova: a última pedra cai na sua cova vazia e você captura ${n} pedras.`,
      protect: (n, f) =>
        `${f} poderia capturar estas ${n} pedras na próxima jogada. Semeie agora para deixá-las seguras.`,
      block: (n, f) =>
        `${f} ia capturar ${n} pedras. Esta jogada põe uma pedra na cova vazia de que ${f} precisava, e a captura some.`,
      finish: (n) =>
        `Restam poucas pedras, então contei até o fim: este é o caminho da vitória (+${n} para você agora).`,
      setup:
        "Agora não há jogada extra, mas isto prepara uma: na próxima vez uma cova terminará bem no seu depósito.",
      safe: (f) =>
        `Uma jogada tranquila que não deixa nada para ${f} capturar.`,
      keep: (f) =>
        `Olhei algumas jogadas à frente: assim você mantém mais pedras do seu lado e dá menos chances a ${f}.`,
      practice: "Partida com ajuda: é treino, então não conta no seu placar.",
    },
    daily: {
      intro:
        "Desafio diário: vença a partir daqui! Vou jogar perfeitamente, então escolha cada cova com cuidado.",
      won: "Desafio resolvido! Você venceu meu melhor jogo.",
      lost: "Não foi dessa vez. O desafio é o mesmo o dia todo: tente de novo!",
      retry: "Tentar de novo",
      title: "Desafio diário de Mancala",
    },
  },
  tr: {
    help: "Kuyularından birine dokun, taşları sağa doğru her kuyuya birer birer dağıt. Son taş hazinene düşerse bir daha oynarsın!",
    you: "Sen",
    p1: "1. oyuncu",
    p2: "2. oyuncu",
    foe2p: "rakibin",
    pitLabel: (no, n) => `${no}. kuyu: ${n} taş`,
    store: (who, n) => `${who} hazinesi: ${n}`,
    stones: "taş",
    youAgain: "Son taşın hazinene düştü. Bir daha oyna!",
    hopAgain: "Tam hazineme: bir daha oynuyorum!",
    playerAgain: (p) => `Hazine! ${p}. oyuncu bir daha oynuyor.`,
    youCapture: (n) => `${n} taş kazandın!`,
    hopCapture: (n) => `Yakaladım! ${n} taş benim.`,
    playerCapture: (p, n) => `${p}. oyuncu ${n} taş kazandı!`,
    sweep:
      "Bir sıra boşaldı! Tahtada kalan taşlar sahibinin hazinesine gidiyor.",
    theyAgain: (n) => `${n} hazinesine düştü ve bir daha oynuyor.`,
    theyCapture: (n, k) => `${n} ${k} taş kazandı.`,
    quips: {
      bigSow: ["Vay, tahtada ne uzun bir tur!", "Bir sürü taş yolda!"],
      hopCapture: ["Hops! Artık benimler.", "Ne güzel bir av!"],
      yourCapture: ["Hey, onlar benim taşlarımdı!", "Ah, beni yakaladın!"],
    },
    teach: {
      extra:
        "Bu kuyuyu seç: son taşı hazinene düşer, böylece bir daha oynarsın.",
      chain:
        "Bu kuyuyu seç: hazinende biter, sonra başka bir kuyu da aynısını yapabilir. Üst üste iki hamle!",
      capture: (n) =>
        `Bu kuyuyu seç: son taş boş kuyuna düşer ve ${n} taş kazanırsın.`,
      protect: (n, f) =>
        `${f} sıradaki hamlede bu ${n} taşı alabilir. Şimdi dağıt da güvende olsunlar.`,
      block: (n, f) =>
        `${f} ${n} taş almak üzereydi. Bu hamle, ${f} için gereken boş kuyuya bir taş koyar ve tehlike kalkar.`,
      finish: (n) =>
        `Az taş kaldı, ben de sonuna kadar saydım: kazanmanın yolu bu (şimdi sana +${n}).`,
      setup:
        "Şu an ekstra hamle yok ama bu hamle hazırlar: sonraki turda bir kuyu tam hazinende bitecek.",
      safe: (f) => `${f} için alınacak taş bırakmayan sakin bir hamle.`,
      keep: (f) =>
        `Birkaç hamle ileriye baktım: böylece tarafında daha çok taş kalır, ${f} daha az şans bulur.`,
      practice: "Yardımlı oyun: antrenman sayılır, rekoruna eklenmez.",
    },
    daily: {
      intro:
        "Günlük bulmaca: buradan kazan! Kusursuz oynayacağım, her kuyuyu dikkatle seç.",
      won: "Bulmaca çözüldü! En iyi oyunumu yendin.",
      lost: "Bu sefer olmadı. Bulmaca gün boyu aynı: tekrar dene!",
      retry: "Tekrar dene",
      title: "Günlük Mangala bulmacası",
    },
  },
  fr: {
    help: "Touchez un de vos trous pour semer ses graines, une par trou, vers la droite. Si la dernière tombe dans votre grenier, vous rejouez !",
    you: "Vous",
    p1: "Joueur 1",
    p2: "Joueur 2",
    foe2p: "votre adversaire",
    pitLabel: (no, n) => `Trou ${no} : ${n} ${n <= 1 ? "graine" : "graines"}`,
    store: (who, n) => `Grenier de ${who} : ${n}`,
    stones: "graines",
    youAgain: "Votre dernière graine est tombée dans votre grenier. Rejouez !",
    hopAgain: "Pile dans mon grenier : je rejoue !",
    playerAgain: (p) => `Grenier ! Le joueur ${p} rejoue.`,
    youCapture: (n) => `Vous capturez ${n} graines !`,
    hopCapture: (n) => `Et hop, je capture ${n} graines !`,
    playerCapture: (p, n) => `Le joueur ${p} capture ${n} graines !`,
    sweep:
      "Une rangée est vide ! Les graines restantes vont dans le grenier de leur propriétaire.",
    theyAgain: (n) => `${n} finit dans son grenier et rejoue.`,
    theyCapture: (n, k) => `${n} capture ${k} graines.`,
    quips: {
      bigSow: [
        "Ouah, quel grand tour du plateau !",
        "Que de graines en route !",
      ],
      hopCapture: ["Clac ! Elles sont à moi.", "Belle prise !"],
      yourCapture: ["Hé, c'étaient mes graines !", "Aïe, bien joué !"],
    },
    teach: {
      extra:
        "Choisissez ce trou : sa dernière graine tombe dans votre grenier, donc vous rejouez.",
      chain:
        "Choisissez ce trou : il finit dans votre grenier, puis un autre trou peut faire pareil. Deux coups de suite !",
      capture: (n) =>
        `Choisissez ce trou : la dernière graine tombe dans votre trou vide et vous capturez ${n} graines.`,
      protect: (n, f) =>
        `${f} pourrait capturer ces ${n} graines au prochain coup. Semez-les maintenant pour les mettre à l'abri.`,
      block: (n, f) =>
        `${f} allait capturer ${n} graines. Ce coup pose une graine dans le trou vide dont ${f} avait besoin : plus de capture.`,
      finish: (n) =>
        `Il reste peu de graines, alors j'ai compté jusqu'au bout : c'est le chemin de la victoire (+${n} pour vous tout de suite).`,
      setup:
        "Pas de coup en plus maintenant, mais ça en prépare un : au prochain tour, un trou finira pile dans votre grenier.",
      safe: (f) => `Un coup tranquille qui ne laisse rien à capturer à ${f}.`,
      keep: (f) =>
        `J'ai regardé quelques coups plus loin : vous gardez le plus de graines de votre côté et laissez le moins de chances à ${f}.`,
      practice:
        "Partie guidée : c'est de l'entraînement, elle ne compte pas dans votre bilan.",
    },
    daily: {
      intro:
        "Défi du jour : gagnez à partir d'ici ! Je vais jouer parfaitement, choisissez chaque trou avec soin.",
      won: "Défi réussi ! Vous avez battu mon meilleur jeu.",
      lost: "Pas cette fois. Le défi reste le même toute la journée : réessayez !",
      retry: "Réessayer",
      title: "Défi Mancala du jour",
    },
  },
  de: {
    help: "Tippe auf eine deiner Mulden und verteile ihre Steine einzeln nach rechts. Landet der letzte in deinem Speicher, bist du nochmal dran!",
    you: "Du",
    p1: "Spieler 1",
    p2: "Spieler 2",
    foe2p: "dein Gegner",
    pitLabel: (no, n) => `Mulde ${no}: ${n} ${n === 1 ? "Stein" : "Steine"}`,
    store: (who, n) => `Speicher von ${who}: ${n}`,
    stones: "Steine",
    youAgain: "Dein letzter Stein liegt im Speicher. Nochmal!",
    hopAgain: "Direkt in meinen Speicher: Ich bin nochmal dran!",
    playerAgain: (p) => `Speicher! Spieler ${p} ist nochmal dran.`,
    youCapture: (n) => `Du hast ${n} Steine erbeutet!`,
    hopCapture: (n) => `Erwischt! ${n} Steine für mich.`,
    playerCapture: (p, n) => `Spieler ${p} erbeutet ${n} Steine!`,
    sweep:
      "Eine Reihe ist leer! Die restlichen Steine gehen in den Speicher ihres Besitzers.",
    theyAgain: (n) => `${n} landet im eigenen Speicher und ist nochmal dran.`,
    theyCapture: (n, k) => `${n} erbeutet ${k} Steine.`,
    quips: {
      bigSow: [
        "Wow, das ist eine lange Runde übers Brett!",
        "So viele Steine unterwegs!",
      ],
      hopCapture: [
        "Schnapp! Die gehören jetzt mir.",
        "Ein leckerer Fang!",
      ],
      yourCapture: ["Hey, das waren meine Steine!", "Autsch, gut gemacht!"],
    },
    teach: {
      extra:
        "Nimm diese Mulde: Ihr letzter Stein landet in deinem Speicher, also bist du nochmal dran.",
      chain:
        "Nimm diese Mulde: Sie endet in deinem Speicher, und danach kann eine andere Mulde dasselbe. Zwei Züge hintereinander!",
      capture: (n) =>
        `Nimm diese Mulde: Der letzte Stein fällt in deine leere Mulde und du erbeutest ${n} Steine.`,
      protect: (n, f) =>
        `${f} könnte diese ${n} Steine im nächsten Zug erbeuten. Verteile sie jetzt, dann sind sie sicher.`,
      block: (n, f) =>
        `${f} wollte gleich ${n} Steine erbeuten. Dieser Zug legt einen Stein in die leere Mulde, die ${f} brauchte – die Gefahr ist weg.`,
      finish: (n) =>
        `Nur noch wenige Steine, also habe ich bis zum Ende gezählt: So gewinnst du (+${n} für dich jetzt).`,
      setup:
        "Gerade kein Extrazug, aber dieser Zug bereitet einen vor: Nächstes Mal endet eine Mulde genau in deinem Speicher.",
      safe: (f) => `Ein ruhiger Zug, der ${f} nichts zum Erbeuten lässt.`,
      keep: (f) =>
        `Ich habe ein paar Züge vorausgeschaut: So bleiben die meisten Steine bei dir und ${f} bekommt die wenigsten Chancen.`,
      practice:
        "Spiel mit Hops' Hilfe: Es zählt als Training, nicht für deine Bilanz.",
    },
    daily: {
      intro:
        "Tagesrätsel: Gewinne von hier aus! Ich spiele perfekt, also wähle jede Mulde mit Bedacht.",
      won: "Rätsel gelöst! Du hast mein bestes Spiel geschlagen.",
      lost: "Diesmal nicht. Das Rätsel bleibt den ganzen Tag gleich: Versuch es nochmal!",
      retry: "Nochmal",
      title: "Kalaha-Tagesrätsel",
    },
  },
  it: {
    help: "Tocca una delle tue buche per distribuire i semi, uno per buca, verso destra. Se l’ultimo seme finisce nel tuo magazzino, giochi ancora!",
    you: "Tu",
    p1: "Giocatore 1",
    p2: "Giocatore 2",
    foe2p: "il tuo avversario",
    pitLabel: (no, n) => `Buca ${no}: ${n} ${n === 1 ? "seme" : "semi"}`,
    store: (who, n) => `Magazzino di ${who}: ${n}`,
    stones: "semi",
    youAgain: "Il tuo ultimo seme è finito nel magazzino. Gioca ancora!",
    hopAgain: "Dritto nel mio magazzino: gioco ancora!",
    playerAgain: (p) => `Magazzino! Il giocatore ${p} gioca ancora.`,
    youCapture: (n) => `Hai catturato ${n} semi!`,
    hopCapture: (n) => `Preso! Ho catturato ${n} semi.`,
    playerCapture: (p, n) => `Il giocatore ${p} ha catturato ${n} semi!`,
    sweep:
      "Una fila è vuota! I semi rimasti sul tavolo vanno al magazzino del loro proprietario.",
    theyAgain: (n) => `${n} è finito nel suo magazzino e gioca ancora.`,
    theyCapture: (n, k) => `${n} ha catturato ${k} semi.`,
    quips: {
      bigSow: [
        "Wow, che bel giro lungo intorno al tavolo!",
        "Quanti semi in movimento!",
      ],
      hopCapture: ["Zac! Ora sono miei.", "Che bella cattura!"],
      yourCapture: ["Ehi, quelli erano i miei semi!", "Ahi, questa me la sono presa!"],
    },
    teach: {
      extra:
        "Scegli questa buca: l’ultimo seme finisce nel tuo magazzino, così hai un altro turno.",
      chain:
        "Scegli questa buca: finisce nel tuo magazzino, e poi un’altra buca può fare lo stesso. Due turni di fila!",
      capture: (n) =>
        `Scegli questa buca: l’ultimo seme cade nella tua buca vuota, così catturi ${n} semi.`,
      protect: (n, f) =>
        `${f} potrebbe catturare questi ${n} semi al prossimo turno. Distribuiscili subito per metterli al sicuro.`,
      block: (n, f) =>
        `${f} stava per catturare ${n} semi. Questa mossa lascia un seme nella buca vuota che serviva a ${f}, così la cattura sfuma.`,
      finish: (n) =>
        `Sono rimasti pochi semi, quindi ho contato fino alla fine: questa è la strada per vincere (+${n} per te adesso).`,
      setup:
        "Per ora niente turno extra, ma questa mossa lo prepara: al prossimo turno una buca finirà proprio nel tuo magazzino.",
      safe: (f) => `Una mossa tranquilla che non lascia niente da catturare a ${f}.`,
      keep: (f) =>
        `Ho guardato qualche mossa avanti: così restano più semi dalla tua parte e meno occasioni per ${f}.`,
      practice:
        "Partita con coach: è solo allenamento, quindi non conta per il tuo record.",
    },
    daily: {
      intro:
        "Enigma del giorno: vinci da qui! Io giocherò alla perfezione, quindi scegli ogni buca con attenzione.",
      won: "Enigma risolto! Hai battuto la mia mossa migliore.",
      lost: "Non stavolta. L’enigma resta lo stesso per tutto il giorno: riprova!",
      retry: "Riprova",
      title: "Enigma del giorno: Mancala",
    },
  },
  pl: {
    help: "Stuknij jeden ze swoich dołków, żeby rozsiać kamienie po jednym w prawo. Jeśli ostatni kamień wpadnie do twojego magazynu, grasz jeszcze raz!",
    you: "Ty",
    p1: "Gracz 1",
    p2: "Gracz 2",
    foe2p: "przeciwnik",
    pitLabel: (no, n) => `Dołek ${no}, kamienie: ${n}`,
    store: (who, n) => `Magazyn (${who}): ${n}`,
    stones: "kamienie",
    youAgain: "Ostatni kamień trafił do twojego magazynu. Grasz jeszcze raz!",
    hopAgain: "Prosto do mojego magazynu: gram jeszcze raz!",
    playerAgain: (p) => `Magazyn! Gracz ${p} gra jeszcze raz.`,
    youCapture: (n) => `Zbijasz kamienie: ${n}!`,
    hopCapture: (n) => `Mam cię! Zbijam kamienie: ${n}.`,
    playerCapture: (p, n) => `Gracz ${p} zbija kamienie: ${n}!`,
    sweep:
      "Rząd jest pusty! Kamienie z planszy trafiają do magazynów ich właścicieli.",
    theyAgain: (n) => `${n} trafia do swojego magazynu i gra jeszcze raz.`,
    theyCapture: (n, k) => `${n} zbija kamienie: ${k}.`,
    quips: {
      bigSow: [
        "Ho, ho, ale długa wycieczka dookoła planszy!",
        "Ale ruch kamieni!",
      ],
      hopCapture: ["Mam! Teraz są moje.", "Smakowite bicie!"],
      yourCapture: ["Hej, to były moje kamienie!", "Au, tu mnie masz!"],
    },
    teach: {
      extra:
        "Wybierz ten dołek: ostatni kamień trafi do twojego magazynu, więc grasz jeszcze raz.",
      chain:
        "Wybierz ten dołek: kończy w twoim magazynie, a potem kolejny dołek może zrobić to samo. Dwa ruchy z rzędu!",
      capture: (n) =>
        `Wybierz ten dołek: ostatni kamień ląduje w twoim pustym dołku, więc zbijasz kamienie: ${n}.`,
      protect: (n, f) =>
        `W następnej turze ${f} może zbić te kamienie (${n}). Rozegraj je teraz, żeby były bezpieczne.`,
      block: (n, f) =>
        `Groziło ci zbicie kamieni: ${n}. Ten ruch wrzuca kamień do pustego dołka potrzebnego do bicia, więc zagrożenie znika.`,
      finish: (n) =>
        `Kamieni zostało mało, więc liczę do końca: to wygrywająca droga (teraz +${n} dla ciebie).`,
      setup:
        "Teraz nie ma dodatkowego ruchu, ale ten ruch go szykuje: w następnej turze jakiś dołek skończy prosto w twoim magazynie.",
      safe: (f) => `Spokojny ruch: ${f} nie ma czego zbić.`,
      keep: (f) =>
        `Po sprawdzeniu kilku ruchów do przodu: tu zostaje ci najwięcej kamieni, a ${f} ma najmniej okazji.`,
      practice:
        "Gra z trenerem: to trening, więc nie liczy się do twojego rekordu.",
    },
    daily: {
      intro:
        "Łamigłówka dnia: wygraj z tej pozycji! Zagram idealnie, więc wybieraj każdy dołek z namysłem.",
      won: "Rozwiązane! Pokonujesz moją najlepszą grę.",
      lost: "Tym razem nie. Łamigłówka jest ta sama przez cały dzień: spróbuj jeszcze raz!",
      retry: "Spróbuj jeszcze raz",
      title: "Łamigłówka dnia: Mancala",
    },
  },
  nl: {
    help: "Tik op een van je kuilen om de stenen te zaaien, één per kuil, naar rechts. Komt de laatste steen in je kalaha, dan mag je nog een keer!",
    you: "Jij",
    p1: "Speler 1",
    p2: "Speler 2",
    foe2p: "je tegenstander",
    pitLabel: (no, n) => `Kuil ${no}: ${n} ${n === 1 ? "steen" : "stenen"}`,
    store: (who, n) => `Kalaha (${who}): ${n}`,
    stones: "stenen",
    youAgain: "Je laatste steen kwam in je kalaha. Nog een keer!",
    hopAgain: "Recht in mijn kalaha: ik mag nog een keer!",
    playerAgain: (p) => `Kalaha! Speler ${p} mag nog een keer.`,
    youCapture: (n) => `Je hebt ${n} stenen veroverd!`,
    hopCapture: (n) => `Gotcha! Ik heb ${n} stenen veroverd.`,
    playerCapture: (p, n) => `Speler ${p} heeft ${n} stenen veroverd!`,
    sweep:
      "Een rij is leeg! De stenen die nog op het bord liggen gaan naar de kalaha van hun eigenaar.",
    theyAgain: (n) => `${n} landde in de eigen kalaha en mag nog een keer.`,
    theyCapture: (n, k) => `${n} veroverde ${k} stenen.`,
    quips: {
      bigSow: [
        "Wow, wat een lange tocht over het bord!",
        "Wat een stenen onderweg!",
      ],
      hopCapture: ["Hap! Die zijn nu van mij.", "Een lekkere buit!"],
      yourCapture: ["Hé, dat waren mijn stenen!", "Au, die was raak!"],
    },
    teach: {
      extra:
        "Kies deze kuil: de laatste steen komt in je kalaha, dus je mag nog een keer.",
      chain:
        "Kies deze kuil: hij eindigt in je kalaha, en daarna kan nog een kuil hetzelfde. Twee beurten achter elkaar!",
      capture: (n) =>
        `Kies deze kuil: de laatste steen komt in je lege kuil, dus je verovert ${n} stenen.`,
      protect: (n, f) =>
        `${f} kan deze ${n} stenen volgende beurt veroveren. Zaai ze nu om ze veilig te houden.`,
      block: (n, f) =>
        `${f} stond op het punt ${n} stenen te veroveren. Met deze zet komt er een steen in de lege kuil die ${f} nodig had, dus de buit is weg.`,
      finish: (n) =>
        `Er zijn nog weinig stenen, dus ik heb tot het einde doorgerekend: dit is de winnende route (nu +${n} voor jou).`,
      setup:
        "Nu nog geen extra beurt, maar hiermee bereid je er een voor: volgende beurt eindigt een kuil precies in je kalaha.",
      safe: (f) => `Een rustige zet waarbij ${f} niets kan veroveren.`,
      keep: (f) =>
        `Ik heb een paar zetten vooruit gekeken: zo houd je de meeste stenen aan jouw kant en krijgt ${f} de minste kansen.`,
      practice:
        "Spel met coach: het is oefenen, dus het telt niet mee voor je record.",
    },
    daily: {
      intro:
        "Dagelijkse puzzel: win vanaf hier! Ik speel perfect, dus kies elke kuil zorgvuldig.",
      won: "Puzzel opgelost! Je versloeg mijn beste spel.",
      lost: "Deze keer niet. De puzzel blijft de hele dag hetzelfde: probeer opnieuw!",
      retry: "Probeer opnieuw",
      title: "Dagelijkse Mancala-puzzel",
    },
  },
  sv: {
    help: "Tryck på en av dina gropar för att dela ut stenarna, en i varje grop, åt höger. Landar sista stenen i ditt förråd får du en extra tur!",
    you: "Du",
    p1: "Spelare 1",
    p2: "Spelare 2",
    foe2p: "din motspelare",
    pitLabel: (no, n) => `Grop ${no}: ${n} ${n === 1 ? "sten" : "stenar"}`,
    store: (who, n) => `Förråd, ${who}: ${n}`,
    stones: "stenar",
    youAgain: "Din sista sten hamnade i ditt förråd. Du får köra igen!",
    hopAgain: "Rakt i mitt förråd: jag kör igen!",
    playerAgain: (p) => `I förrådet! Spelare ${p} får köra igen.`,
    youCapture: (n) => `Du tog ${n} stenar!`,
    hopCapture: (n) => `Tji fick du! Jag tog ${n} stenar.`,
    playerCapture: (p, n) => `Spelare ${p} tog ${n} stenar!`,
    sweep:
      "En rad är tom! Stenarna som ligger kvar på brädet går till ägarens förråd.",
    theyAgain: (n) => `${n} landade i sitt förråd och får köra igen.`,
    theyCapture: (n, k) => `${n} tog ${k} stenar.`,
    quips: {
      bigSow: [
        "Oj, vilken lång resa runt brädet!",
        "Så många stenar på väg!",
      ],
      hopCapture: ["Knäpp! Nu är de mina.", "Vilken läcker fångst!"],
      yourCapture: ["Hallå, det där var mina stenar!", "Aj, där fick du mig!"],
    },
    teach: {
      extra:
        "Välj den här gropen: sista stenen landar i ditt förråd, så du får en extra tur.",
      chain:
        "Välj den här gropen: den slutar i ditt förråd, och sedan kan en annan grop göra likadant. Två turer i rad!",
      capture: (n) =>
        `Välj den här gropen: sista stenen landar i din tomma grop, så du tar ${n} stenar.`,
      protect: (n, f) =>
        `Nästa tur kan ${f} ta de här ${n} stenarna. Sprid ut dem nu så är de i säkerhet.`,
      block: (n, f) =>
        `Nästa tur skulle ${f} ta ${n} stenar. Det här draget lägger en sten i den tomma gropen som ${f} behövde, så det blir inget av fångsten.`,
      finish: (n) =>
        `Det är inte många stenar kvar, så jag räknade ut hela vägen: det här är det vinnande draget (+${n} till dig nu).`,
      setup:
        "Ingen extra tur just nu, men det här förbereder en: nästa tur slutar en grop precis i ditt förråd.",
      safe: (f) => `Ett lugnt drag som inte ger ${f} något att ta.`,
      keep: (f) =>
        `Jag tittade några drag framåt: det här behåller flest stenar på din sida och ger ${f} minst chanser.`,
      practice:
        "Spel med coachning: det är träning, så det räknas inte till ditt rekord.",
    },
    daily: {
      intro:
        "Dagens pussel: vinn härifrån! Jag spelar felfritt, så välj varje grop med omsorg.",
      won: "Pusslet är löst! Du slog mitt bästa spel.",
      lost: "Inte den här gången. Pusslet är detsamma hela dagen: försök igen!",
      retry: "Försök igen",
      title: "Dagens Kalaha-pussel",
    },
  },
  ja: {
    help: "自分のポケットをタップすると、石を右へ1つずつまいていきます。最後の石が自分のゴールに入ればもう一度できます！",
    you: "あなた",
    p1: "プレイヤー1",
    p2: "プレイヤー2",
    foe2p: "相手",
    pitLabel: (no, n) => `ポケット${no}：${n}個`,
    store: (who, n) => `${who}のゴール：${n}`,
    stones: "個",
    youAgain: "最後の石がゴールに入りました。もう一度！",
    hopAgain: "ゴールにぴったり入った！ もう一回やるよ！",
    playerAgain: (p) => `ゴール！ プレイヤー${p}がもう一度です。`,
    youCapture: (n) => `${n}個の石を取りました！`,
    hopCapture: (n) => `いただき！ ${n}個の石を取ったよ。`,
    playerCapture: (p, n) => `プレイヤー${p}が${n}個の石を取りました！`,
    sweep:
      "片側の列が空になりました！ 盤面に残った石は、それぞれの持ち主のゴールに入ります。",
    theyAgain: (n) => `${n}の石がゴールに入ったので、もう一度です。`,
    theyCapture: (n, k) => `${n}が${k}個の石を取りました。`,
    quips: {
      bigSow: [
        "わあ、盤をぐるっと一周するね！",
        "石がたくさん動いてる！",
      ],
      hopCapture: ["やった！ これはぼくの石だよ。", "おいしい獲得だ！"],
      yourCapture: ["あっ、それぼくの石だったのに！", "いたた、やられた！"],
    },
    teach: {
      extra:
        "このポケットを選びましょう。最後の石が自分のゴールに入るので、もう一度できます。",
      chain:
        "このポケットを選ぶとゴールで終わり、そのあと別のポケットでも同じことができます。2回連続です！",
      capture: (n) =>
        `このポケットを選びましょう。最後の石が自分の空のポケットに入り、${n}個の石を取れます。`,
      protect: (n, f) =>
        `次の番に${f}にこの${n}個の石を取られるかもしれません。今のうちにまいて守りましょう。`,
      block: (n, f) =>
        `${f}は${n}個の石を取ろうとしていました。この手なら${f}が必要としていた空のポケットに石が入るので、取られません。`,
      finish: (n) =>
        `石が少なくなったので、最後まで読み切りました。これが勝ちへの道です（今の時点で+${n}）。`,
      setup:
        "今は連続の番になりませんが、その準備になります。次の番にゴールぴったりで終わるポケットができます。",
      safe: (f) => `${f}に取られる石が残らない、落ち着いた一手です。`,
      keep: (f) =>
        `数手先まで読みました。この手なら自分側に石がいちばん多く残り、${f}のチャンスもいちばん少なくなります。`,
      practice:
        "コーチ付きゲームです。練習なので、記録には残りません。",
    },
    daily: {
      intro:
        "今日のパズル：ここから勝とう！ 相手は完璧に打つので、1手ずつ慎重に選んでください。",
      won: "パズルクリア！ 相手の最善手に勝ちました。",
      lost: "今回は残念。パズルは一日同じなので、もう一度挑戦しましょう！",
      retry: "もう一度",
      title: "今日のマンカラパズル",
    },
  },
  ko: {
    help: "내 구멍 하나를 탭하면 돌을 오른쪽으로 한 구멍에 하나씩 뿌려요. 마지막 돌이 내 창고에 들어가면 한 번 더 해요!",
    you: "나",
    p1: "플레이어 1",
    p2: "플레이어 2",
    foe2p: "상대",
    pitLabel: (no, n) => `${no}번 구멍: 돌 ${n}개`,
    store: (who, n) => `${who}의 창고: ${n}`,
    stones: "돌",
    youAgain: "마지막 돌이 창고에 들어갔어요. 한 번 더!",
    hopAgain: "내 창고에 쏙: 한 번 더 할게!",
    playerAgain: (p) => `창고! 플레이어 ${p}이(가) 한 번 더 해요.`,
    youCapture: (n) => `돌 ${n}개를 잡았어요!`,
    hopCapture: (n) => `잡았다! 돌 ${n}개는 내 거야.`,
    playerCapture: (p, n) => `플레이어 ${p}이(가) 돌 ${n}개를 잡았어요!`,
    sweep:
      "한 줄이 비었어요! 판에 남은 돌은 각 주인의 창고로 가요.",
    theyAgain: (n) => `${n}의 돌이 창고에 들어가서 한 번 더 해요.`,
    theyCapture: (n, k) => `${n}이(가) 돌 ${k}개를 잡았어요.`,
    quips: {
      bigSow: [
        "우와, 판을 한참 도는구나!",
        "돌이 엄청 많이 움직이네!",
      ],
      hopCapture: ["딱! 이제 내 거야.", "맛있게 잡았다!"],
      yourCapture: ["야, 그거 내 돌이었는데!", "아야, 당했다!"],
    },
    teach: {
      extra:
        "이 구멍을 골라: 마지막 돌이 네 창고에 들어가서 한 번 더 할 수 있어.",
      chain:
        "이 구멍을 골라: 창고에서 끝나고, 그다음 다른 구멍도 똑같이 할 수 있어. 두 번 연속이야!",
      capture: (n) =>
        `이 구멍을 골라: 마지막 돌이 네 빈 구멍에 떨어져서 돌 ${n}개를 잡아.`,
      protect: (n, f) =>
        `${f}이(가) 다음 차례에 이 돌 ${n}개를 잡을 수 있어. 지금 뿌려서 지켜.`,
      block: (n, f) =>
        `${f}이(가) 돌 ${n}개를 잡으려던 참이야. 이 수는 ${f}에게 필요한 빈 구멍에 돌을 넣어서 잡기를 막아.`,
      finish: (n) =>
        `돌이 별로 안 남아서 끝까지 세어 봤어: 이게 이기는 길이야(지금 너에게 +${n}).`,
      setup:
        "지금은 한 번 더 할 수 없지만, 다음을 준비하는 수야: 다음 차례에 한 구멍이 네 창고에서 딱 끝나.",
      safe: (f) => `${f}에게 잡을 거리를 하나도 안 남기는 조용한 수야.`,
      keep: (f) =>
        `몇 수 앞까지 봤어: 이 수가 네 쪽에 돌을 가장 많이 남기고 ${f}에게 기회를 가장 적게 줘.`,
      practice:
        "코치 게임: 연습이라서 기록에는 남지 않아.",
    },
    daily: {
      intro:
        "데일리 퍼즐: 여기서부터 이겨 봐! 나는 완벽하게 둘 거니까, 구멍 하나하나 신중하게 골라.",
      won: "퍼즐 성공! 내 최선의 수를 이겼어.",
      lost: "이번엔 아쉽네. 퍼즐은 하루 종일 그대로니까 다시 해 봐!",
      retry: "다시 하기",
      title: "오늘의 만칼라 퍼즐",
    },
  },
};
