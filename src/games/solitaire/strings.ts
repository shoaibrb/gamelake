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
    hop: {
      start: "Every deal here can be won. Let's go!",
      nice: ["Home it goes!", "Nice, another one up!", "Good move!"],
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
    hop: {
      start: "Todas las manos aquí se pueden ganar. ¡Vamos!",
      nice: [
        "¡A su casa!",
        "¡Bien, otra más arriba!",
        "¡Buen movimiento!",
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
    hop: {
      start: "Toda mão aqui tem solução. Bora!",
      nice: ["Pra casa!", "Boa, mais uma!", "Ótima jogada!"],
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
    hop: {
      start: "Chaque donne ici peut être gagnée. C'est parti !",
      nice: ["Et hop, rangée !", "Bien, une de plus !", "Beau coup !"],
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
    hop: {
      start: "Jedes Spiel hier ist lösbar. Los geht's!",
      nice: ["Ab nach Hause!", "Gut, noch eine!", "Starker Zug!"],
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
  it: {
    help: "Tocca una carta per mandarla dove va, oppure trascinala. Costruisci i quattro semi dall’Asso al Re.",
    draw1: "Pesca 1",
    draw3: "Pesca 3",
    moves: "Mosse",
    undo: "Annulla",
    autoFinish: "Concludi",
    solved: "Risolto!",
    solvedBody: "Tutte le carte sono a casa. Rimescoli?",
    stuck: "Qui non ci sono più mosse. Annulla o prova una nuova mano.",
    recycle: "Gira il mazzetto",
    stock: "Pesca carte",
    hop: {
      start: "Ogni mano qui si può vincere. Andiamo!",
      nice: ["Va a casa!", "Bene, un’altra su!", "Bella mossa!"],
      flip: ["Ooh, una carta nuova!", "Cosa c’è là sotto…?"],
      stuck: "Mmm, non vedo mosse. Provi con Annulla?",
      finish: "Tutte le carte sono scoperte. Lascia che finisca io!",
      lost: "Mmm, da qui questa mano non si può più vincere. Annulla qualche mossa e prova un’altra strada.",
      thinking: "Fammi pensare…",
    },
    teach: {
      homeLow: (c) =>
        `Manda a casa il ${c}. Assi e 2 si possono sempre portare su senza rischi!`,
      home: (c) =>
        `Il ${c} può andare a casa, sulla pila del suo seme. Ogni carta a casa ti avvicina alla vittoria.`,
      homeFlip: (c) => `Manda a casa il ${c}. Così scopri anche una carta nascosta!`,
      kingEmpty: (c) =>
        `In una colonna vuota possono andare solo i Re, quindi sposta lì il ${c}.`,
      kingEmptyFlip: (c) =>
        `Sposta il ${c} nella colonna vuota. Ci stanno solo i Re, e scopri una carta nascosta!`,
      flip: (c, o) =>
        `Sposta il ${c} sul ${o}. Scopri una carta nascosta, e scoprire carte è la cosa più importante!`,
      empty: (c, o) =>
        `Sposta il ${c} sul ${o}. Così svuoti una colonna, il posto perfetto per un Re.`,
      free: (c, o, f) =>
        `Sposta il ${c} sul ${o} così il ${f} che c’è sotto può andare a casa.`,
      waste: (c, o) =>
        `Metti la carta del mazzo ${c} sul ${o}. Usando le carte del mazzo puoi continuare a pescarne di nuove.`,
      build: (c, o) =>
        `Sposta il ${c} sul ${o}: un valore più basso e colore diverso.`,
      draw: "Sul tavolo non ci sono mosse buone, quindi pesca dal mazzo.",
      recycle:
        "Il mazzo è vuoto. Gira il mazzetto per scorrere di nuovo le carte.",
    },
  },
  pl: {
    help: "Stuknij kartę, by wysłać ją tam, gdzie pasuje, albo ją przeciągnij. Ułóż cztery kolory od asa do króla.",
    draw1: "Dobierz 1",
    draw3: "Dobierz 3",
    moves: "Ruchy",
    undo: "Cofnij",
    autoFinish: "Dokończ",
    solved: "Rozwiązane!",
    solvedBody: "Wszystkie karty na miejscu. Rozdać jeszcze raz?",
    stuck: "Brak ruchów. Cofnij albo rozdaj od nowa.",
    recycle: "Odwróć stos",
    stock: "Dobierz karty",
    hop: {
      start: "Każde rozdanie da się tu wygrać. Zaczynamy!",
      nice: ["Idzie na stos!", "Ładnie, kolejna karta na górze!", "Dobry ruch!"],
      flip: ["Ooo, nowa karta!", "Co tam jest pod spodem…?"],
      stuck: "Hmm, nie widzę ruchu. Może Cofnij?",
      finish: "Wszystkie karty odkryte. Dokończmy to!",
      lost: "Hmm, tego rozdania nie da się już wygrać. Cofnij kilka ruchów i spróbuj inaczej.",
      thinking: "Niech pomyślę…",
    },
    teach: {
      homeLow: (c) =>
        `Wyślij ${c} na stos. Asy i dwójki zawsze można bezpiecznie przenieść!`,
      home: (c) =>
        `${c} może iść na stos swojego koloru. Każda karta na stosie przybliża cię do wygranej.`,
      homeFlip: (c) => `Wyślij ${c} na stos. Odkryjesz przy tym ukrytą kartę!`,
      kingEmpty: (c) =>
        `Na puste miejsce pasuje tylko król, więc przenieś tam ${c}.`,
      kingEmptyFlip: (c) =>
        `Przenieś ${c} na puste miejsce. Pasuje tam tylko król, a przy okazji odkryjesz ukrytą kartę!`,
      flip: (c, o) =>
        `Przenieś ${c} na ${o}. Odkryjesz ukrytą kartę, a to w pasjansie najważniejsze!`,
      empty: (c, o) =>
        `Przenieś ${c} na ${o}. Opróżnisz kolumnę, a to idealne miejsce dla króla.`,
      free: (c, o, f) =>
        `Przenieś ${c} na ${o}, żeby karta ${f} spod niej mogła trafić na stos.`,
      waste: (c, o) =>
        `Połóż kartę ${c} z talii na ${o}. Gdy grasz kartami z talii, możesz dobierać kolejne.`,
      build: (c, o) =>
        `Przenieś ${c} na ${o}: o jeden niżej i w przeciwnym kolorze.`,
      draw: "Na stole nie ma dobrego ruchu, więc dobierz z talii.",
      recycle:
        "Talia jest pusta. Odwróć stos, żeby przejść przez karty jeszcze raz.",
    },
  },
  nl: {
    help: "Tik op een kaart om hem te laten gaan waar hij past, of sleep hem. Bouw de vier kleuren op van aas tot koning.",
    draw1: "Trek 1",
    draw3: "Trek 3",
    moves: "Zetten",
    undo: "Ongedaan maken",
    autoFinish: "Afmaken",
    solved: "Opgelost!",
    solvedBody: "Alle kaarten staan op hun plek. Opnieuw delen?",
    stuck: "Hier zit geen zet meer in. Maak zetten ongedaan of deel opnieuw.",
    recycle: "Draai de stapel om",
    stock: "Kaarten trekken",
    hop: {
      start: "Elk spel hier is te winnen. Daar gaan we!",
      nice: ["Naar huis ermee!", "Mooi, weer één erbij!", "Goede zet!"],
      flip: ["Oeh, een nieuwe kaart!", "Wat ligt daaronder…?"],
      stuck: "Hmm, ik zie geen zet. Probeer Ongedaan maken?",
      finish: "Alle kaarten liggen open. Laat mij het afmaken!",
      lost: "Hmm, dit spel is vanaf hier niet meer te winnen. Maak een paar zetten ongedaan en probeer het anders.",
      thinking: "Even denken…",
    },
    teach: {
      homeLow: (c) =>
        `Stuur ${c} naar huis. Azen en 2en kun je altijd veilig naar boven sturen!`,
      home: (c) =>
        `${c} kan naar huis, naar de stapel van de bijbehorende kleur. Elke kaart thuis brengt je dichter bij de winst.`,
      homeFlip: (c) => `Stuur ${c} naar huis. Zo komt er ook een verborgen kaart open!`,
      kingEmpty: (c) =>
        `Alleen koningen mogen op een lege kolom, dus verplaats ${c} daarheen.`,
      kingEmptyFlip: (c) =>
        `Verplaats ${c} naar de lege kolom. Daar passen alleen koningen, en er komt een verborgen kaart open!`,
      flip: (c, o) =>
        `Leg ${c} op ${o}. Zo komt er een verborgen kaart open, en kaarten openleggen is het allerbelangrijkste!`,
      empty: (c, o) =>
        `Leg ${c} op ${o}. Zo maak je een kolom leeg, de perfecte plek voor een koning.`,
      free: (c, o, f) =>
        `Leg ${c} op ${o}, zodat ${f} eronder naar huis kan.`,
      waste: (c, o) =>
        `Leg ${c} van de stapel op ${o}. Door kaarten van de stapel te gebruiken kun je steeds nieuwe trekken.`,
      build: (c, o) =>
        `Leg ${c} op ${o}: één lager en de andere kleur.`,
      draw: "Geen goede zet op tafel, dus trek van de stapel.",
      recycle:
        "De stapel is leeg. Draai de aflegstapel om om de kaarten opnieuw door te gaan.",
    },
  },
  sv: {
    help: "Tryck på ett kort så hamnar det där det passar, eller dra det. Bygg de fyra färgerna från ess till kung.",
    draw1: "Dra 1",
    draw3: "Dra 3",
    moves: "Drag",
    undo: "Ångra",
    autoFinish: "Avsluta",
    solved: "Klart!",
    solvedBody: "Alla kort är hemma. Ge nytt?",
    stuck: "Inga fler drag här. Ångra eller starta en ny giv.",
    recycle: "Vänd högen",
    stock: "Dra kort",
    hop: {
      start: "Alla givar här går att vinna. Kör!",
      nice: ["Hem med det!", "Snyggt, ett till upp!", "Bra drag!"],
      flip: ["Oj, ett nytt kort!", "Vad ligger där under…?"],
      stuck: "Hmm, jag ser inget drag. Prova Ångra?",
      finish: "Alla kort är öppna. Låt mig avsluta!",
      lost: "Hmm, den här given går inte att vinna härifrån längre. Ångra några drag och prova ett annat sätt.",
      thinking: "Låt mig tänka…",
    },
    teach: {
      homeLow: (c) =>
        `Skicka hem ${c}. Ess och tvåor är alltid säkra att skicka upp!`,
      home: (c) =>
        `${c} kan gå hem till sin färghög. Varje kort som kommer hem tar dig närmare vinst.`,
      homeFlip: (c) => `Skicka hem ${c}. Då vänds också ett dolt kort upp!`,
      kingEmpty: (c) =>
        `Bara kungar får ligga i en tom kolumn, så flytta ${c} dit.`,
      kingEmptyFlip: (c) =>
        `Flytta ${c} till den tomma kolumnen. Bara kungar passar där, och ett dolt kort vänds upp!`,
      flip: (c, o) =>
        `Flytta ${c} till ${o}. Då vänds ett dolt kort upp, och det är det viktigaste av allt!`,
      empty: (c, o) =>
        `Flytta ${c} till ${o}. Då blir en kolumn tom, perfekt för en kung.`,
      free: (c, o, f) =>
        `Flytta ${c} till ${o} så att ${f} under kan gå hem.`,
      waste: (c, o) =>
        `Lägg kortet ${c} från leken på ${o}. När du använder korten från leken kan du fortsätta dra nya.`,
      build: (c, o) =>
        `Flytta ${c} till ${o}: ett steg lägre och motsatt färg.`,
      draw: "Inget bra drag på bordet, så dra från leken.",
      recycle:
        "Leken är slut. Vänd högen för att gå igenom korten igen.",
    },
  },
  ja: {
    help: "カードをタップすると置ける場所に移動します。ドラッグもできます。Aから Kまで、4つのマークを順に積み上げましょう。",
    draw1: "1枚めくり",
    draw3: "3枚めくり",
    moves: "手数",
    undo: "元に戻す",
    autoFinish: "仕上げ",
    solved: "クリア！",
    solvedBody: "すべてのカードが揃いました。もう一度配りますか？",
    stuck: "ここから動かせるカードはありません。元に戻すか、新しく配り直しましょう。",
    recycle: "山札を戻す",
    stock: "カードをめくる",
    hop: {
      start: "どの配置もクリアできるよ。さあ、始めよう！",
      nice: ["上がった！", "いいね、また1枚！", "ナイス！"],
      flip: ["おっ、新しいカード！", "下には何があるかな…？"],
      stuck: "うーん、動かせるカードがないね。元に戻してみる？",
      finish: "全部めくれたよ！あとは任せて！",
      lost: "うーん、この配置はもうクリアできないみたい。何手か戻して、別の方法を試してみよう。",
      thinking: "えーと…",
    },
    teach: {
      homeLow: (c) =>
        `${c}を組札に送りましょう。Aと2はいつでも安心して上げられます！`,
      home: (c) =>
        `${c}を同じマークの組札に上げられます。組札が増えるほど、クリアに近づきます。`,
      homeFlip: (c) => `${c}を組札に送りましょう。伏せたカードも出てきます！`,
      kingEmpty: (c) =>
        `空いた列にはKだけ置けるので、${c}をそこに移動しましょう。`,
      kingEmptyFlip: (c) =>
        `${c}を空いた列に移動しましょう。そこにはKだけ置けて、伏せたカードもめくれます！`,
      flip: (c, o) =>
        `${c}を${o}の上に移動しましょう。伏せたカードがめくれます。カードをめくるのがいちばん大切です！`,
      empty: (c, o) =>
        `${c}を${o}の上に移動しましょう。列が空になり、Kを置くのにぴったりの場所ができます。`,
      free: (c, o, f) =>
        `${c}を${o}の上に移動すると、下にある${f}を組札に上げられます。`,
      waste: (c, o) =>
        `山札からめくった${c}を${o}の上に置きましょう。山札を使うと、新しいカードをどんどんめくれます。`,
      build: (c, o) =>
        `${c}を${o}の上に移動しましょう。数字がひとつ小さく、色が違うカードを重ねます。`,
      draw: "場に良い手がないので、山札からめくりましょう。",
      recycle:
        "山札がなくなりました。捨て札を裏返して、もう一度めくりましょう。",
    },
  },
  ko: {
    help: "카드를 탭하면 맞는 곳으로 가고, 드래그해도 돼요. 네 가지 무늬를 에이스부터 킹까지 쌓으세요.",
    draw1: "1장 뽑기",
    draw3: "3장 뽑기",
    moves: "이동",
    undo: "되돌리기",
    autoFinish: "마무리",
    solved: "완성!",
    solvedBody: "모든 카드가 제자리에 갔어요. 다시 할까요?",
    stuck: "더 이상 옮길 수 없어요. 되돌리거나 새 판을 해 보세요.",
    recycle: "더미 뒤집기",
    stock: "카드 뽑기",
    hop: {
      start: "여기 판은 전부 이길 수 있어. 가 보자!",
      nice: ["하나 올라갔다!", "좋아, 또 하나!", "좋은 수야!"],
      flip: ["오, 새 카드다!", "밑에 뭐가 있을까…?"],
      stuck: "음, 옮길 데가 안 보여. 되돌려 볼래?",
      finish: "카드가 다 열렸어. 내가 마무리할게!",
      lost: "음, 이 판은 여기서는 더 이상 이길 수 없어. 몇 수 되돌려서 다른 방법으로 해 봐.",
      thinking: "생각 좀 해 볼게…",
    },
    teach: {
      homeLow: (c) =>
        `${c}을(를) 맨 위로 올리세요. 에이스와 2는 언제 올려도 안전해요!`,
      home: (c) =>
        `${c}은(는) 같은 무늬 더미로 올릴 수 있어요. 카드를 올릴 때마다 승리에 가까워져요.`,
      homeFlip: (c) => `${c}을(를) 위로 올리세요. 숨은 카드도 하나 드러나요!`,
      kingEmpty: (c) =>
        `빈 열에는 킹만 들어갈 수 있으니 ${c}을(를) 거기로 옮기세요.`,
      kingEmptyFlip: (c) =>
        `${c}을(를) 빈 열로 옮기세요. 킹만 들어갈 수 있고, 숨은 카드도 하나 드러나요!`,
      flip: (c, o) =>
        `${c}을(를) ${o} 위로 옮기세요. 숨은 카드가 드러나는데, 숨은 카드를 여는 게 가장 중요해요!`,
      empty: (c, o) =>
        `${c}을(를) ${o} 위로 옮기세요. 열이 하나 비어서 킹을 놓기 딱 좋아요.`,
      free: (c, o, f) =>
        `${c}을(를) ${o} 위로 옮기면 그 아래 ${f}을(를) 위로 올릴 수 있어요.`,
      waste: (c, o) =>
        `덱에서 뽑은 ${c}을(를) ${o} 위에 놓으세요. 덱 카드를 쓰면 새 카드를 계속 뽑을 수 있어요.`,
      build: (c, o) =>
        `${c}을(를) ${o} 위로 옮기세요: 하나 낮은 숫자에 다른 색이에요.`,
      draw: "테이블에 좋은 수가 없으니 덱에서 뽑으세요.",
      recycle:
        "덱이 비었어요. 더미를 뒤집어서 카드를 다시 넘겨 보세요.",
    },
  },
};
