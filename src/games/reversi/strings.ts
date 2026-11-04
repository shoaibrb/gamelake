import type { Locale } from "@/lib/i18n";

export type ReversiStrings = {
  help: string;
  /** Names of the two disc sides, for the counters. */
  pads: string;
  /** Short labels for the end card: you / player 1 / player 2. */
  you: string;
  p1: string;
  p2: string;
  lotus: string;
  /** What the opponent is called in a lesson: Hops, or the other player in a 2-player game. */
  foe2p: string;
  youPass: string;
  hopPass: string;
  playerPass: (n: 1 | 2) => string;
  noMoves: string;
  /** Online: you have no move and pass / the other player has no move and passes. */
  onlineYouPass: (name: string) => string;
  onlineTheyPass: (name: string) => string;
  quips: { cornerMine: string[]; cornerYours: string[]; bigFlip: string[] };
  teach: {
    corner: string;
    blockCorner: (foe: string) => string;
    avoidX: (foe: string) => string;
    fewChoices: (foe: string, n: number) => string;
    foePass: (foe: string) => string;
    edge: (foe: string) => string;
    endgame: (margin: number) => string;
    quiet: (foe: string) => string;
  };
};

export const rvStrings: Record<Locale, ReversiStrings> = {
  en: {
    help: "Tap a dot to place a disc. Trap Hops' lotus flowers between your lily pads to flip them.",
    pads: "Lily pads",
    lotus: "Lotus flowers",
    you: "You",
    p1: "Player 1",
    p2: "Player 2",
    foe2p: "your opponent",
    youPass: "You have no move, so you pass. My turn again!",
    hopPass: "I've got nowhere to go… I pass. Your turn again!",
    playerPass: (n) => `Player ${n} has no move and passes.`,
    noMoves: "Nobody can move. Let's count!",
    onlineYouPass: (n) => `You have no move, so you pass. ${n} goes again.`,
    onlineTheyPass: (n) => `${n} has no move and passes. Your turn again!`,
    quips: {
      cornerMine: [
        "A corner for me! Nobody can flip it.",
        "Ribbit, that corner is mine for good!",
      ],
      cornerYours: ["Oh no, you took a corner!", "Hey, that was my corner!"],
      bigFlip: ["Whoa, so many flips!", "My poor flowers!"],
    },
    teach: {
      corner: "Take the corner: corner discs can never be flipped back.",
      blockCorner: (f) =>
        `Play here: it takes away the corner ${f} could grab next.`,
      avoidX: (f) =>
        `Avoid the square next to an empty corner (orange ring): it gives ${f} the corner. The green ring is safer.`,
      fewChoices: (f, n) =>
        `This move flips fewer discs but leaves ${f} only ${n === 1 ? "one reply" : `${n} replies`}. Fewer choices for ${f} is good.`,
      foePass: (f) =>
        `Play here and ${f} has no move at all, so you get to go again.`,
      edge: (f) =>
        `A safe edge square: discs along the edge are hard for ${f} to flip.`,
      endgame: (m) =>
        m > 0
          ? `Only a few squares left, so I counted to the end: this move wins by ${m}.`
          : m === 0
            ? "Only a few squares left: this move gets you a draw."
            : "Only a few squares left: this move keeps the score closest.",
      quiet: (f) =>
        `A quiet move: flipping fewer discs now gives ${f} fewer moves later.`,
    },
  },
  es: {
    help: "Toca un punto para poner una ficha. Atrapa las flores de loto de Hops entre tus nenúfares para darles la vuelta.",
    pads: "Nenúfares",
    lotus: "Flores de loto",
    you: "Tú",
    p1: "Jugador 1",
    p2: "Jugador 2",
    foe2p: "tu rival",
    youPass: "No tienes jugada, así que pasas. ¡Me toca otra vez!",
    hopPass: "No tengo adónde ir… Paso. ¡Te toca otra vez!",
    playerPass: (n) => `El jugador ${n} no tiene jugada y pasa.`,
    noMoves: "Nadie puede mover. ¡A contar!",
    onlineYouPass: (n) => `No tienes jugada, así que pasas. Vuelve a jugar ${n}.`,
    onlineTheyPass: (n) => `${n} no tiene jugada y pasa. ¡Te toca otra vez!`,
    quips: {
      cornerMine: [
        "¡Una esquina para mí! Nadie puede voltearla.",
        "¡Croac, esa esquina es mía para siempre!",
      ],
      cornerYours: [
        "¡Oh no, tomaste una esquina!",
        "¡Oye, esa esquina era mía!",
      ],
      bigFlip: ["¡Uau, cuántas fichas volteadas!", "¡Mis pobres flores!"],
    },
    teach: {
      corner:
        "Toma la esquina: las fichas de las esquinas nunca se pueden voltear.",
      blockCorner: (f) => `Juega aquí: así ${f} ya no puede tomar esa esquina.`,
      avoidX: (f) =>
        `Evita la casilla junto a una esquina vacía (aro naranja): con ella ${f} conseguiría la esquina. El aro verde es más seguro.`,
      fewChoices: (f, n) =>
        `Esta jugada voltea menos fichas, pero ${f} solo tiene ${n === 1 ? "una respuesta" : `${n} respuestas`}. Menos opciones para el rival es bueno.`,
      foePass: (f) =>
        `Juega aquí y ${f} no tendrá ninguna jugada, así que vuelves a jugar tú.`,
      edge: (f) =>
        `Una casilla segura en el borde: ahí ${f} lo tiene difícil para voltear tus fichas.`,
      endgame: (m) =>
        m > 0
          ? `Quedan pocas casillas, así que conté hasta el final: esta jugada gana por ${m}.`
          : m === 0
            ? "Quedan pocas casillas: esta jugada te da el empate."
            : "Quedan pocas casillas: esta jugada deja el marcador más ajustado.",
      quiet: (f) =>
        `Una jugada tranquila: voltear menos fichas ahora le deja a ${f} menos jugadas después.`,
    },
  },
  pt: {
    help: "Toque num ponto para colocar uma peça. Prenda as flores de lótus do Hops entre suas vitórias-régias para virá-las.",
    pads: "Vitórias-régias",
    lotus: "Flores de lótus",
    you: "Você",
    p1: "Jogador 1",
    p2: "Jogador 2",
    foe2p: "seu adversário",
    youPass: "Você não tem jogada, então passa. Minha vez de novo!",
    hopPass: "Não tenho para onde ir… Passo. Sua vez de novo!",
    playerPass: (n) => `O jogador ${n} não tem jogada e passa.`,
    noMoves: "Ninguém pode jogar. Vamos contar!",
    onlineYouPass: (n) => `Você não tem jogada e passa a vez. ${n} joga de novo.`,
    onlineTheyPass: (n) => `${n} não tem jogada e passa. Sua vez de novo!`,
    quips: {
      cornerMine: [
        "Um canto para mim! Ninguém vira esse.",
        "Croac, esse canto é meu para sempre!",
      ],
      cornerYours: ["Ah não, você pegou um canto!", "Ei, esse canto era meu!"],
      bigFlip: ["Uau, quantas viradas!", "Minhas pobres flores!"],
    },
    teach: {
      corner: "Pegue o canto: peças no canto nunca podem ser viradas de volta.",
      blockCorner: (f) =>
        `Jogue aqui: assim ${f} não consegue mais pegar aquele canto.`,
      avoidX: (f) =>
        `Evite a casa ao lado de um canto vazio (anel laranja): com ela ${f} ganharia o canto. O anel verde é mais seguro.`,
      fewChoices: (f, n) =>
        `Esta jogada vira menos peças, mas ${f} fica com ${n === 1 ? "uma única resposta" : `só ${n} respostas`}. Menos opções para o adversário é bom.`,
      foePass: (f) =>
        `Jogue aqui e ${f} fica sem nenhuma jogada, então você joga de novo.`,
      edge: (f) =>
        `Uma casa segura na borda: ali ${f} tem dificuldade para virar suas peças.`,
      endgame: (m) =>
        m > 0
          ? `Faltam poucas casas, então contei até o fim: esta jogada vence por ${m}.`
          : m === 0
            ? "Faltam poucas casas: esta jogada garante o empate."
            : "Faltam poucas casas: esta jogada deixa o placar mais apertado.",
      quiet: (f) =>
        `Uma jogada tranquila: virar menos peças agora deixa ${f} com menos jogadas depois.`,
    },
  },
  tr: {
    help: "Taş koymak için bir noktaya dokun. Hops'un lotus çiçeklerini nilüfer yapraklarının arasına sıkıştırıp çevir.",
    pads: "Nilüfer yaprakları",
    lotus: "Lotus çiçekleri",
    you: "Sen",
    p1: "1. oyuncu",
    p2: "2. oyuncu",
    foe2p: "rakibin",
    youPass: "Hamlen yok, pas geçiyorsun. Sıra yine bende!",
    hopPass: "Gidecek yerim yok… Pas. Sıra yine sende!",
    playerPass: (n) => `${n}. oyuncunun hamlesi yok, pas geçiyor.`,
    noMoves: "Kimse oynayamıyor. Hadi sayalım!",
    onlineYouPass: (n) => `Hamlen yok, pas geçiyorsun. ${n} bir kez daha oynuyor.`,
    onlineTheyPass: (n) => `${n} oynayamıyor ve pas geçiyor. Sıra yine sende!`,
    quips: {
      cornerMine: [
        "Köşe benim! Kimse onu çeviremez.",
        "Vrak, o köşe artık hep benim!",
      ],
      cornerYours: ["Eyvah, köşeyi aldın!", "Hey, o benim köşemdi!"],
      bigFlip: ["Vay, ne çok taş döndü!", "Zavallı çiçeklerim!"],
    },
    teach: {
      corner: "Köşeyi al: köşedeki taşlar bir daha asla çevrilemez.",
      blockCorner: (f) => `Buraya oyna: böylece ${f} o köşeyi alamaz.`,
      avoidX: (f) =>
        `Boş bir köşenin yanındaki kareden kaçın (turuncu halka): oraya oynarsan ${f} köşeyi kapar. Yeşil halka daha güvenli.`,
      fewChoices: (f, n) =>
        `Bu hamle daha az taş çevirir ama ${f} sadece ${n} hamleyle kalır. Rakibin seçeneği ne kadar azsa o kadar iyi.`,
      foePass: (f) =>
        `Buraya oynarsan ${f} hiç hamle yapamaz ve sıra yine sana gelir.`,
      edge: (f) =>
        `Güvenli bir kenar karesi: kenardaki taşları ${f} zor çevirir.`,
      endgame: (m) =>
        m > 0
          ? `Az kare kaldı, sonuna kadar saydım: bu hamle ${m} farkla kazanır.`
          : m === 0
            ? "Az kare kaldı: bu hamle beraberliği getirir."
            : "Az kare kaldı: bu hamle farkı en aza indirir.",
      quiet: (f) =>
        `Sakin bir hamle: şimdi az taş çevirmek, sonra ${f} için daha az hamle demek.`,
    },
  },
  fr: {
    help: "Touchez un point pour poser un pion. Coincez les fleurs de lotus de Hops entre vos nénuphars pour les retourner.",
    pads: "Nénuphars",
    lotus: "Fleurs de lotus",
    you: "Vous",
    p1: "Joueur 1",
    p2: "Joueur 2",
    foe2p: "votre adversaire",
    youPass: "Vous n'avez aucun coup, vous passez. À moi encore !",
    hopPass: "Je n'ai nulle part où aller… Je passe. À vous encore !",
    playerPass: (n) => `Le joueur ${n} n'a aucun coup et passe.`,
    noMoves: "Plus personne ne peut jouer. On compte !",
    onlineYouPass: (n) => `Vous n'avez aucun coup : vous passez. ${n} rejoue.`,
    onlineTheyPass: (n) => `${n} ne peut pas jouer et passe. À vous de rejouer !`,
    quips: {
      cornerMine: [
        "Un coin pour moi ! Personne ne peut le retourner.",
        "Croâ, ce coin est à moi pour de bon !",
      ],
      cornerYours: [
        "Oh non, vous avez pris un coin !",
        "Hé, c'était mon coin !",
      ],
      bigFlip: ["Ouah, que de pions retournés !", "Mes pauvres fleurs !"],
    },
    teach: {
      corner:
        "Prenez le coin : un pion dans un coin ne peut jamais être retourné.",
      blockCorner: (f) =>
        `Jouez ici : ainsi ${f} ne peut plus prendre ce coin.`,
      avoidX: (f) =>
        `Évitez la case à côté d'un coin vide (anneau orange) : avec elle, ${f} obtiendrait le coin. L'anneau vert est plus sûr.`,
      fewChoices: (f, n) =>
        `Ce coup retourne moins de pions, mais ${f} n'a plus que ${n === 1 ? "une seule réponse" : `${n} réponses`}. Moins de choix pour l'adversaire, c'est bien.`,
      foePass: (f) => `Jouez ici et ${f} n'a plus aucun coup : vous rejouez.`,
      edge: (f) =>
        `Une case sûre sur le bord : là, ${f} aura du mal à retourner vos pions.`,
      endgame: (m) =>
        m > 0
          ? `Il reste peu de cases, j'ai compté jusqu'au bout : ce coup gagne de ${m}.`
          : m === 0
            ? "Il reste peu de cases : ce coup vous assure l'égalité."
            : "Il reste peu de cases : ce coup garde le score le plus serré.",
      quiet: (f) =>
        `Un coup calme : retourner moins de pions maintenant laisse moins de coups à ${f} ensuite.`,
    },
  },
  de: {
    help: "Tippe auf einen Punkt, um einen Stein zu setzen. Schließe Hops' Lotusblüten zwischen deinen Seerosenblättern ein, um sie umzudrehen.",
    pads: "Seerosenblätter",
    lotus: "Lotusblüten",
    you: "Du",
    p1: "Spieler 1",
    p2: "Spieler 2",
    foe2p: "dein Gegner",
    youPass: "Du hast keinen Zug und musst passen. Ich bin nochmal dran!",
    hopPass: "Ich kann nirgends hin… Ich passe. Du bist nochmal dran!",
    playerPass: (n) => `Spieler ${n} hat keinen Zug und passt.`,
    noMoves: "Keiner kann mehr ziehen. Zählen wir!",
    onlineYouPass: (n) => `Du hast keinen Zug und musst passen. ${n} ist noch mal dran.`,
    onlineTheyPass: (n) => `${n} hat keinen Zug und passt. Du bist noch mal dran!`,
    quips: {
      cornerMine: [
        "Eine Ecke für mich! Die dreht keiner mehr um.",
        "Quak, die Ecke gehört mir für immer!",
      ],
      cornerYours: ["Oh nein, du hast eine Ecke!", "He, das war meine Ecke!"],
      bigFlip: ["Wow, so viele umgedreht!", "Meine armen Blüten!"],
    },
    teach: {
      corner:
        "Nimm die Ecke: Steine in der Ecke können nie mehr umgedreht werden.",
      blockCorner: (f) =>
        `Setz hier: Dann kann ${f} diese Ecke nicht mehr nehmen.`,
      avoidX: (f) =>
        `Meide das Feld neben einer leeren Ecke (oranger Ring): Sonst bekommt ${f} die Ecke. Der grüne Ring ist sicherer.`,
      fewChoices: (f, n) =>
        `Dieser Zug dreht weniger Steine um, aber danach hat ${f} nur ${n === 1 ? "eine einzige Antwort" : `${n} Antworten`}. Wenig Auswahl für den Gegner ist gut.`,
      foePass: (f) =>
        `Setz hier, dann hat ${f} gar keinen Zug und du bist gleich nochmal dran.`,
      edge: (f) =>
        `Ein sicheres Randfeld: Steine am Rand kann ${f} nur schwer umdrehen.`,
      endgame: (m) =>
        m > 0
          ? `Nur noch wenige Felder, ich habe bis zum Ende gezählt: Dieser Zug gewinnt mit ${m}.`
          : m === 0
            ? "Nur noch wenige Felder: Dieser Zug bringt dir ein Unentschieden."
            : "Nur noch wenige Felder: Mit diesem Zug bleibt es am knappsten.",
      quiet: (f) =>
        `Ein ruhiger Zug: Jetzt weniger umdrehen heißt, ${f} hat später weniger Züge.`,
    },
  },
};
