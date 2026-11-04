import type { Locale } from "@/lib/i18n";

export type SolStrings = {
  help: string;
  draw1: string;
  draw3: string;
  moves: string;
  undo: string;
  autoFinish: string;
  solved: string;
  solvedBody: string;
  stuck: string;
  recycle: string;
  stock: string;
  coachTitle: string;
  coach: string[];
  ok: string;
  hop: {
    start: string;
    nice: string[];
    flip: string[];
    stuck: string;
    finish: string;
    lost: string;
    thinking: string;
  };
  /** "Teach me": why Hops' move is a good one. c = the card that moves, o = the card it goes on, f = the card it frees. */
  teach: {
    homeLow: (c: string) => string;
    home: (c: string) => string;
    homeFlip: (c: string) => string;
    kingEmpty: (c: string) => string;
    kingEmptyFlip: (c: string) => string;
    flip: (c: string, o: string) => string;
    empty: (c: string, o: string) => string;
    free: (c: string, o: string, f: string) => string;
    waste: (c: string, o: string) => string;
    build: (c: string, o: string) => string;
    draw: string;
    recycle: string;
  };
};

export const solStrings: Record<Locale, SolStrings> = {
  en: {
    help: "Tap a card to send it where it fits, or drag it. Build the four suits from Ace to King.",
    draw1: "Draw 1",
    draw3: "Draw 3",
    moves: "Moves",
    undo: "Undo",
    autoFinish: "Finish",
    solved: "Solved!",
    solvedBody: "Every card is home. Deal again?",
    stuck: "No more moves here. Undo or try a new deal.",
    recycle: "Turn the pile over",
    stock: "Draw cards",
    coachTitle: "How to play Solitaire",
    coach: [
      "Goal: move every card to the four piles at the top right, one suit each, from Ace up to King.",
      "In the seven columns, put a card on one rank higher of the other colour: a red 9 on a black 10. You can move a whole run at once.",
      "Only a King can go into an empty column. Tap the deck (top left) for more cards.",
      "Tap a card and it jumps to the best spot. Stuck? Tap Teach me: Hops shows a move that keeps the game winnable and tells you why.",
    ],
    ok: "Let's play!",
    hop: {
      start: "Every deal here can be won. Let's go!",
      nice: ["Home it goes!", "Nice, another one up!", "Ribbit, good move!"],
      flip: ["Ooh, a new card!", "What's under there…?"],
      stuck: "Hmm, I don't see a move. Try Undo?",
      finish: "All cards are open. Let me finish it!",
      lost: "Hmm, this deal can't be won from here any more. Undo a few moves and try another way.",
      thinking: "Let me think…",
    },
    teach: {
      homeLow: (c) =>
        `Send the ${c} home. Aces and 2s are always safe to send up!`,
      home: (c) =>
        `The ${c} can go home to its suit pile. Every card home brings you closer to winning.`,
      homeFlip: (c) => `Send the ${c} home. That also uncovers a hidden card!`,
      kingEmpty: (c) =>
        `Only Kings can go in an empty column, so move the ${c} there.`,
      kingEmptyFlip: (c) =>
        `Move the ${c} into the empty column. Only Kings fit there, and it uncovers a hidden card!`,
      flip: (c, o) =>
        `Move the ${c} onto the ${o}. It uncovers a hidden card, and uncovering cards is the most important thing!`,
      empty: (c, o) =>
        `Move the ${c} onto the ${o}. That empties a column, the perfect spot for a King.`,
      free: (c, o, f) =>
        `Move the ${c} onto the ${o} so the ${f} under it can go home.`,
      waste: (c, o) =>
        `Put the deck card ${c} onto the ${o}. Using deck cards lets you keep drawing new ones.`,
      build: (c, o) =>
        `Move the ${c} onto the ${o}: one lower and the other colour.`,
      draw: "No good move on the table, so draw from the deck.",
      recycle:
        "The deck is empty. Turn the pile over to go through the cards again.",
    },
  },
  es: {
    help: "Toca una carta para mandarla donde encaje, o arrástrala. Completa los cuatro palos del As al Rey.",
    draw1: "Robar 1",
    draw3: "Robar 3",
    moves: "Movimientos",
    undo: "Deshacer",
    autoFinish: "Terminar",
    solved: "¡Resuelto!",
    solvedBody: "Todas las cartas están en su sitio. ¿Otra mano?",
    stuck: "No quedan movimientos. Deshaz o prueba otra mano.",
    recycle: "Dar la vuelta al mazo",
    stock: "Robar cartas",
    coachTitle: "Cómo jugar al Solitario",
    coach: [
      "Objetivo: lleva todas las cartas a las cuatro pilas de arriba a la derecha, un palo en cada una, del As al Rey.",
      "En las siete columnas, pon una carta sobre otra de un número más y del otro color: un 9 rojo sobre un 10 negro. Puedes mover una escalera entera.",
      "Solo un Rey puede ir a una columna vacía. Toca el mazo (arriba a la izquierda) para sacar más cartas.",
      "Toca una carta y salta al mejor sitio. ¿Atascado? Toca Enséñame: Hops te muestra un movimiento con el que aún puedes ganar y te explica por qué.",
    ],
    ok: "¡A jugar!",
    hop: {
      start: "Todas las manos aquí se pueden ganar. ¡Vamos!",
      nice: [
        "¡A su casa!",
        "¡Bien, otra más arriba!",
        "¡Croac, buen movimiento!",
      ],
      flip: ["¡Uh, una carta nueva!", "¿Qué habrá debajo…?"],
      stuck: "Mmm, no veo ningún movimiento. ¿Deshacer?",
      finish: "Ya están todas destapadas. ¡Lo termino yo!",
      lost: "Mmm, desde aquí ya no se puede ganar. Deshaz algunos movimientos y prueba otro camino.",
      thinking: "Déjame pensar…",
    },
    teach: {
      homeLow: (c) =>
        `Manda la carta ${c} a casa. ¡Los Ases y los 2 siempre se pueden subir sin miedo!`,
      home: (c) =>
        `La carta ${c} puede ir a casa, a la pila de su palo. Cada carta en casa te acerca a la victoria.`,
      homeFlip: (c) =>
        `Manda la carta ${c} a casa. ¡Así además destapas una carta escondida!`,
      kingEmpty: (c) =>
        `Solo los Reyes pueden ir a una columna vacía, así que lleva allí la carta ${c}.`,
      kingEmptyFlip: (c) =>
        `Lleva la carta ${c} a la columna vacía. Solo caben Reyes, ¡y así destapas una carta escondida!`,
      flip: (c, o) =>
        `Mueve la carta ${c} sobre la ${o}. Destapa una carta escondida, ¡y destapar cartas es lo más importante!`,
      empty: (c, o) =>
        `Mueve la carta ${c} sobre la ${o}. Así vacías una columna, el sitio perfecto para un Rey.`,
      free: (c, o, f) =>
        `Mueve la carta ${c} sobre la ${o} para que la ${f} de debajo pueda ir a casa.`,
      waste: (c, o) =>
        `Pon la carta ${c} del mazo sobre la ${o}. Usar las cartas del mazo te deja seguir robando.`,
      build: (c, o) =>
        `Mueve la carta ${c} sobre la ${o}: un número menos y del otro color.`,
      draw: "No hay ningún buen movimiento en la mesa, así que roba del mazo.",
      recycle:
        "El mazo se ha acabado. Dale la vuelta a la pila para volver a pasar las cartas.",
    },
  },
  pt: {
    help: "Toque numa carta para mandá-la aonde ela cabe, ou arraste. Monte os quatro naipes do Ás ao Rei.",
    draw1: "Comprar 1",
    draw3: "Comprar 3",
    moves: "Jogadas",
    undo: "Desfazer",
    autoFinish: "Terminar",
    solved: "Resolvido!",
    solvedBody: "Todas as cartas no lugar. Mais uma?",
    stuck: "Não há mais jogadas. Desfaça ou tente outra mão.",
    recycle: "Virar o monte",
    stock: "Comprar cartas",
    coachTitle: "Como jogar Paciência",
    coach: [
      "Objetivo: leve todas as cartas para as quatro pilhas no alto à direita, um naipe em cada, do Ás ao Rei.",
      "Nas sete colunas, coloque uma carta sobre outra um número acima e de outra cor: um 9 vermelho sobre um 10 preto. Dá para mover uma sequência inteira.",
      "Só um Rei pode ir para uma coluna vazia. Toque no monte (no alto à esquerda) para tirar mais cartas.",
      "Toque numa carta e ela pula para o melhor lugar. Travou? Toque em Me ensina: o Hops mostra uma jogada que ainda permite vencer e explica por quê.",
    ],
    ok: "Bora jogar!",
    hop: {
      start: "Toda mão aqui tem solução. Bora!",
      nice: ["Pra casa!", "Boa, mais uma!", "Croac, ótima jogada!"],
      flip: ["Opa, carta nova!", "O que será que tem embaixo…?"],
      stuck: "Hmm, não vejo jogada. Que tal Desfazer?",
      finish: "Tudo aberto. Deixa que eu termino!",
      lost: "Hmm, daqui não dá mais para vencer esta mão. Desfaça algumas jogadas e tente outro caminho.",
      thinking: "Deixa eu pensar…",
    },
    teach: {
      homeLow: (c) =>
        `Mande a carta ${c} para casa. Ases e 2 sempre podem subir sem medo!`,
      home: (c) =>
        `A carta ${c} pode ir para casa, na pilha do naipe dela. Cada carta em casa deixa você mais perto de vencer.`,
      homeFlip: (c) =>
        `Mande a carta ${c} para casa. Isso ainda desvira uma carta escondida!`,
      kingEmpty: (c) =>
        `Só Reis podem ir para uma coluna vazia, então leve a carta ${c} para lá.`,
      kingEmptyFlip: (c) =>
        `Leve a carta ${c} para a coluna vazia. Só Reis cabem lá, e isso desvira uma carta escondida!`,
      flip: (c, o) =>
        `Coloque a carta ${c} sobre a ${o}. Isso desvira uma carta escondida, e desvirar cartas é o mais importante!`,
      empty: (c, o) =>
        `Coloque a carta ${c} sobre a ${o}. Assim uma coluna fica vazia, o lugar perfeito para um Rei.`,
      free: (c, o, f) =>
        `Coloque a carta ${c} sobre a ${o} para que a ${f} embaixo dela possa ir para casa.`,
      waste: (c, o) =>
        `Coloque a carta ${c} do monte sobre a ${o}. Usar as cartas do monte deixa você continuar comprando.`,
      build: (c, o) =>
        `Coloque a carta ${c} sobre a ${o}: um número abaixo e de outra cor.`,
      draw: "Não há boa jogada na mesa, então compre uma carta do monte.",
      recycle: "O monte acabou. Vire a pilha para passar pelas cartas de novo.",
    },
  },
  tr: {
    help: "Kartı uygun yere göndermek için dokun ya da sürükle. Dört türü As'tan Papaz'a diz.",
    draw1: "1 kart çek",
    draw3: "3 kart çek",
    moves: "Hamle",
    undo: "Geri al",
    autoFinish: "Bitir",
    solved: "Çözüldü!",
    solvedBody: "Bütün kartlar yerinde. Yeni el?",
    stuck: "Başka hamle kalmadı. Geri al ya da yeni bir el dene.",
    recycle: "Desteyi çevir",
    stock: "Kart çek",
    coachTitle: "Solitaire nasıl oynanır",
    coach: [
      "Amaç: bütün kartları sağ üstteki dört desteye, her türü ayrı, As'tan Papaz'a dizmek.",
      "Yedi sütunda, bir kartı bir büyük ve farklı renkteki kartın üstüne koy: kırmızı 9'u siyah 10'un üstüne. Bir seriyi tek seferde taşıyabilirsin.",
      "Boş sütuna sadece Papaz konabilir. Yeni kart için sol üstteki desteye dokun.",
      "Bir karta dokun, en iyi yere gitsin. Takıldın mı? Öğret'e dokun: Hops hâlâ kazanabileceğin bir hamle gösterir ve nedenini anlatır.",
    ],
    ok: "Hadi oynayalım!",
    hop: {
      start: "Buradaki her el kazanılabilir. Hadi!",
      nice: ["Yerine gitti!", "Güzel, bir tane daha!", "Vırak, harika hamle!"],
      flip: ["Ooo, yeni bir kart!", "Altında ne var acaba…?"],
      stuck: "Hmm, hamle göremiyorum. Geri al?",
      finish: "Bütün kartlar açık. Ben bitiriyorum!",
      lost: "Hmm, bu el buradan artık kazanılamaz. Birkaç hamle geri al ve başka bir yol dene.",
      thinking: "Bir düşüneyim…",
    },
    teach: {
      homeLow: (c) =>
        `${c} kartını evine gönder. As'lar ve 2'ler her zaman gönül rahatlığıyla gönderilebilir!`,
      home: (c) =>
        `${c} kartı kendi türünün destesine, yani evine gidebilir. Evine giden her kart seni kazanmaya yaklaştırır.`,
      homeFlip: (c) =>
        `${c} kartını evine gönder. Böylece kapalı bir kart da açılır!`,
      kingEmpty: (c) =>
        `Boş sütuna sadece Papaz konabilir, o yüzden ${c} kartını oraya taşı.`,
      kingEmptyFlip: (c) =>
        `${c} kartını boş sütuna taşı. Oraya sadece Papaz sığar, üstelik kapalı bir kart açılır!`,
      flip: (c, o) =>
        `${c} kartını ${o} kartının üstüne taşı. Kapalı bir kart açılır ve kapalı kartları açmak en önemli şeydir!`,
      empty: (c, o) =>
        `${c} kartını ${o} kartının üstüne taşı. Böylece bir sütun boşalır; orası bir Papaz için harika bir yer.`,
      free: (c, o, f) =>
        `${c} kartını ${o} kartının üstüne taşı ki altındaki ${f} kartı evine gidebilsin.`,
      waste: (c, o) =>
        `Desteden gelen ${c} kartını ${o} kartının üstüne koy. Destedeki kartları kullanırsan yeni kart çekmeye devam edebilirsin.`,
      build: (c, o) =>
        `${c} kartını ${o} kartının üstüne taşı: bir küçük ve farklı renk.`,
      draw: "Masada iyi bir hamle yok, o yüzden desteden kart çek.",
      recycle: "Deste bitti. Kartları yeniden görmek için yığını çevir.",
    },
  },
  fr: {
    help: "Touchez une carte pour l'envoyer où elle va, ou faites-la glisser. Montez les quatre couleurs de l'As au Roi.",
    draw1: "Tirer 1",
    draw3: "Tirer 3",
    moves: "Coups",
    undo: "Annuler",
    autoFinish: "Terminer",
    solved: "Gagné !",
    solvedBody: "Toutes les cartes sont rangées. Une autre donne ?",
    stuck: "Plus aucun coup possible. Annulez ou essayez une nouvelle donne.",
    recycle: "Retourner la pioche",
    stock: "Piocher",
    coachTitle: "Comment jouer au Solitaire",
    coach: [
      "But : rangez toutes les cartes sur les quatre piles en haut à droite, une couleur chacune, de l'As au Roi.",
      "Dans les sept colonnes, posez une carte sur une carte d'un rang au-dessus et de l'autre couleur : un 9 rouge sur un 10 noir. Une suite entière peut se déplacer d'un coup.",
      "Seul un Roi peut aller dans une colonne vide. Touchez la pioche (en haut à gauche) pour tirer des cartes.",
      "Touchez une carte, elle va au meilleur endroit. Bloqué ? Touchez Apprends-moi : Hops montre un coup qui permet encore de gagner et explique pourquoi.",
    ],
    ok: "C'est parti !",
    hop: {
      start: "Chaque donne ici peut être gagnée. C'est parti !",
      nice: ["Et hop, rangée !", "Bien, une de plus !", "Croâ, beau coup !"],
      flip: [
        "Oh, une nouvelle carte !",
        "Qu'est-ce qui se cache là-dessous… ?",
      ],
      stuck: "Hmm, je ne vois aucun coup. Annuler ?",
      finish: "Tout est découvert. Je termine !",
      lost: "Hmm, cette donne n'est plus gagnable d'ici. Annulez quelques coups et essayez autrement.",
      thinking: "Je réfléchis…",
    },
    teach: {
      homeLow: (c) =>
        `Rangez la carte ${c}. Les As et les 2 peuvent toujours monter sans risque !`,
      home: (c) =>
        `La carte ${c} peut aller sur la pile de sa couleur. Chaque carte rangée vous rapproche de la victoire.`,
      homeFlip: (c) =>
        `Rangez la carte ${c}. En plus, ça découvre une carte cachée !`,
      kingEmpty: (c) =>
        `Seuls les Rois peuvent aller dans une colonne vide : mettez-y la carte ${c}.`,
      kingEmptyFlip: (c) =>
        `Mettez la carte ${c} dans la colonne vide. Seuls les Rois y vont, et ça découvre une carte cachée !`,
      flip: (c, o) =>
        `Posez la carte ${c} sur la ${o}. Ça découvre une carte cachée, et découvrir les cartes, c'est le plus important !`,
      empty: (c, o) =>
        `Posez la carte ${c} sur la ${o}. Ça vide une colonne, l'endroit parfait pour un Roi.`,
      free: (c, o, f) =>
        `Posez la carte ${c} sur la ${o} pour que la ${f} en dessous puisse être rangée.`,
      waste: (c, o) =>
        `Posez la carte ${c} de la pioche sur la ${o}. Utiliser les cartes de la pioche permet de continuer à tirer.`,
      build: (c, o) =>
        `Posez la carte ${c} sur la ${o} : un rang en dessous et l'autre couleur.`,
      draw: "Aucun bon coup sur la table : piochez une carte.",
      recycle: "La pioche est vide. Retournez la pile pour revoir les cartes.",
    },
  },
  de: {
    help: "Tippe eine Karte an, damit sie dorthin geht, wo sie passt, oder zieh sie. Lege die vier Farben vom Ass bis zum König ab.",
    draw1: "1 ziehen",
    draw3: "3 ziehen",
    moves: "Züge",
    undo: "Zurück",
    autoFinish: "Fertig",
    solved: "Gelöst!",
    solvedBody: "Alle Karten sind abgelegt. Noch eine Runde?",
    stuck: "Keine Züge mehr. Mach einen Zug zurück oder starte neu.",
    recycle: "Stapel umdrehen",
    stock: "Karten ziehen",
    coachTitle: "So spielst du Solitär",
    coach: [
      "Ziel: Lege alle Karten auf die vier Stapel oben rechts, jede Farbe für sich, vom Ass bis zum König.",
      "In den sieben Spalten legst du eine Karte auf eine um eins höhere der anderen Farbe: eine rote 9 auf eine schwarze 10. Ganze Folgen kannst du auf einmal ziehen.",
      "Nur ein König darf in eine leere Spalte. Tippe auf den Stapel oben links für neue Karten.",
      "Tippe eine Karte an und sie springt an den besten Platz. Festgefahren? Tippe auf Zeig's mir: Hops zeigt dir einen Zug, mit dem du noch gewinnen kannst, und erklärt warum.",
    ],
    ok: "Los geht's!",
    hop: {
      start: "Jedes Spiel hier ist lösbar. Los geht's!",
      nice: ["Ab nach Hause!", "Gut, noch eine!", "Quak, starker Zug!"],
      flip: ["Oh, eine neue Karte!", "Was liegt wohl darunter…?"],
      stuck: "Hmm, ich sehe keinen Zug. Zurück?",
      finish: "Alles aufgedeckt. Ich mach den Rest!",
      lost: "Hmm, von hier aus ist das Spiel nicht mehr zu gewinnen. Nimm ein paar Züge zurück und probier einen anderen Weg.",
      thinking: "Lass mich überlegen…",
    },
    teach: {
      homeLow: (c) =>
        `Leg die Karte ${c} ab. Asse und Zweien kannst du immer gefahrlos ablegen!`,
      home: (c) =>
        `Die Karte ${c} darf auf den Stapel ihrer Farbe. Jede abgelegte Karte bringt dich näher zum Sieg.`,
      homeFlip: (c) =>
        `Leg die Karte ${c} ab. Dabei wird auch eine verdeckte Karte aufgedeckt!`,
      kingEmpty: (c) =>
        `Nur Könige dürfen in eine leere Spalte, also zieh die Karte ${c} dorthin.`,
      kingEmptyFlip: (c) =>
        `Zieh die Karte ${c} in die leere Spalte. Nur Könige passen dorthin, und eine verdeckte Karte wird aufgedeckt!`,
      flip: (c, o) =>
        `Leg die Karte ${c} auf die Karte ${o}. Dabei wird eine verdeckte Karte aufgedeckt, und Karten aufdecken ist das Wichtigste!`,
      empty: (c, o) =>
        `Leg die Karte ${c} auf die Karte ${o}. So wird eine Spalte leer, der perfekte Platz für einen König.`,
      free: (c, o, f) =>
        `Leg die Karte ${c} auf die Karte ${o}, damit die ${f} darunter abgelegt werden kann.`,
      waste: (c, o) =>
        `Leg die Karte ${c} vom Stapel auf die Karte ${o}. Wenn du Stapelkarten benutzt, kannst du weiter neue ziehen.`,
      build: (c, o) =>
        `Leg die Karte ${c} auf die Karte ${o}: eins niedriger und die andere Farbe.`,
      draw: "Auf dem Tisch gibt es keinen guten Zug, also zieh eine Karte vom Stapel.",
      recycle:
        "Der Stapel ist leer. Dreh die Karten um und geh sie noch einmal durch.",
    },
  },
};
