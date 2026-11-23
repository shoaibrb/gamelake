import type { Locale } from "@/lib/i18n";

export type FcStrings = {
  help: string;
  dealNo: (n: number) => string;
  moves: string;
  solved: string;
  solvedBody: string;
  cell: string;
  hop: {
    start: string;
    home: string[];
    stuck: string;
    tight: string;
    thinking: string;
  };
  /** "Teach me": why Hops' move is a good one. c = the card that moves, o = the card it goes on, t = the low card it digs out. */
  teach: {
    homeLow: (c: string) => string;
    home: (c: string) => string;
    digTab: (c: string, o: string, t: string) => string;
    digCell: (c: string, t: string) => string;
    digEmpty: (c: string, t: string) => string;
    cell: (c: string) => string;
    /** Added after a free-cell lesson. */
    keepCell: string;
    lastCell: string;
    fromCell: (c: string) => string;
    emptyCol: (c: string, o: string) => string;
    king: (c: string) => string;
    intoEmpty: (c: string) => string;
    build: (c: string, o: string) => string;
  };
};

export const fcStrings: Record<Locale, FcStrings> = {
  en: {
    help: "Every card is face up. Use the four free cells to park cards, build columns down in alternating colours, and send each suit home from Ace to King.",
    dealNo: (n) => `Deal #${n}`,
    moves: "Moves",
    solved: "FreeCell solved!",
    solvedBody: "Every suit is home. Try another deal?",
    cell: "Free cell",
    hop: {
      start: "All cards face up. Plan ahead!",
      home: ["Home it goes!", "Nice, the suits are filling up!"],
      stuck: "No useful move I can see. Try Undo?",
      tight: "Careful, free cells are nearly full!",
      thinking: "Let me think…",
    },
    teach: {
      homeLow: (c) =>
        `Send the ${c} home. Aces and 2s are always safe to send up!`,
      home: (c) =>
        `The ${c} can go home to its suit pile. Every card home makes more room on the table.`,
      digTab: (c, o, t) =>
        `Move the ${c} onto the ${o} to dig out the ${t} buried under it. Free the low cards first!`,
      digCell: (c, t) =>
        `Park the ${c} in a free cell to dig out the ${t} under it.`,
      digEmpty: (c, t) =>
        `Move the ${c} into the empty column to dig out the ${t} under it.`,
      cell: (c) => `Park the ${c} in a free cell for now.`,
      keepCell: " Try to keep at least one cell empty when you can.",
      lastCell: " That's your last free cell, so use it wisely!",
      fromCell: (c) =>
        `Bring the ${c} back down from its free cell. Empty cells give you room to move.`,
      emptyCol: (c, o) =>
        `Move the ${c} onto the ${o}. That empties a column, and an empty column lets you move longer runs!`,
      king: (c) =>
        `Put the ${c} in the empty column. A King there never has to move again.`,
      intoEmpty: (c) => `Move the ${c} into the empty column to make room.`,
      build: (c, o) =>
        `Move the ${c} onto the ${o}. Always build on a card one higher of the other colour.`,
    },
  },
  es: {
    help: "Todas las cartas están boca arriba. Usa las cuatro celdas libres para dejar cartas, baja columnas alternando colores y lleva cada palo a casa del As al Rey.",
    dealNo: (n) => `Mano n.º ${n}`,
    moves: "Movimientos",
    solved: "¡FreeCell resuelto!",
    solvedBody: "Todos los palos están en casa. ¿Otra mano?",
    cell: "Celda libre",
    hop: {
      start: "Todas boca arriba. ¡Piensa antes de mover!",
      home: ["¡A su casa!", "¡Bien, los palos se van llenando!"],
      stuck: "No veo un movimiento útil. ¿Deshacer?",
      tight: "¡Ojo, las celdas libres están casi llenas!",
      thinking: "Déjame pensar…",
    },
    teach: {
      homeLow: (c) =>
        `Manda la carta ${c} a casa. ¡Los Ases y los 2 siempre se pueden subir sin miedo!`,
      home: (c) =>
        `La carta ${c} puede ir a casa, a la pila de su palo. Cada carta en casa deja más sitio en la mesa.`,
      digTab: (c, o, t) =>
        `Mueve la carta ${c} sobre la ${o} para desenterrar la ${t} que está debajo. ¡Libera primero las cartas bajas!`,
      digCell: (c, t) =>
        `Deja la carta ${c} en una celda libre para desenterrar la ${t} que está debajo.`,
      digEmpty: (c, t) =>
        `Mueve la carta ${c} a la columna vacía para desenterrar la ${t} que está debajo.`,
      cell: (c) => `Deja la carta ${c} en una celda libre por ahora.`,
      keepCell: " Intenta dejar al menos una celda vacía siempre que puedas.",
      lastCell: " Es tu última celda libre, ¡úsala bien!",
      fromCell: (c) =>
        `Baja la carta ${c} de su celda libre. Las celdas vacías te dan espacio para moverte.`,
      emptyCol: (c, o) =>
        `Mueve la carta ${c} sobre la ${o}. Así vacías una columna, ¡y una columna vacía te deja mover escaleras más largas!`,
      king: (c) =>
        `Pon la carta ${c} en la columna vacía. Un Rey ahí ya no tiene que moverse nunca más.`,
      intoEmpty: (c) =>
        `Mueve la carta ${c} a la columna vacía para hacer sitio.`,
      build: (c, o) =>
        `Mueve la carta ${c} sobre la ${o}. Construye siempre sobre una carta un número mayor y del otro color.`,
    },
  },
  pt: {
    help: "Todas as cartas ficam viradas para cima. Use as quatro células livres para guardar cartas, monte colunas alternando cores e leve cada naipe para casa do Ás ao Rei.",
    dealNo: (n) => `Mão nº ${n}`,
    moves: "Jogadas",
    solved: "FreeCell resolvido!",
    solvedBody: "Todos os naipes em casa. Mais uma mão?",
    cell: "Célula livre",
    hop: {
      start: "Tudo virado pra cima. Planeje!",
      home: ["Pra casa!", "Boa, os naipes estão enchendo!"],
      stuck: "Não vejo jogada útil. Desfazer?",
      tight: "Cuidado, as células livres estão quase cheias!",
      thinking: "Deixa eu pensar…",
    },
    teach: {
      homeLow: (c) =>
        `Mande a carta ${c} para casa. Ases e 2 sempre podem subir sem medo!`,
      home: (c) =>
        `A carta ${c} pode ir para casa, na pilha do naipe dela. Cada carta em casa abre mais espaço na mesa.`,
      digTab: (c, o, t) =>
        `Coloque a carta ${c} sobre a ${o} para desenterrar a ${t} que está embaixo. Libere as cartas baixas primeiro!`,
      digCell: (c, t) =>
        `Guarde a carta ${c} numa célula livre para desenterrar a ${t} que está embaixo.`,
      digEmpty: (c, t) =>
        `Leve a carta ${c} para a coluna vazia para desenterrar a ${t} que está embaixo.`,
      cell: (c) => `Guarde a carta ${c} numa célula livre por enquanto.`,
      keepCell: " Tente deixar pelo menos uma célula vazia sempre que der.",
      lastCell: " É a sua última célula livre, use com cuidado!",
      fromCell: (c) =>
        `Traga a carta ${c} de volta da célula livre. Células vazias dão espaço para jogar.`,
      emptyCol: (c, o) =>
        `Coloque a carta ${c} sobre a ${o}. Assim uma coluna fica vazia, e uma coluna vazia deixa você mover sequências maiores!`,
      king: (c) =>
        `Coloque a carta ${c} na coluna vazia. Um Rei ali nunca mais precisa sair do lugar.`,
      intoEmpty: (c) =>
        `Leve a carta ${c} para a coluna vazia para abrir espaço.`,
      build: (c, o) =>
        `Coloque a carta ${c} sobre a ${o}. Monte sempre sobre uma carta um número acima e de outra cor.`,
    },
  },
  tr: {
    help: "Bütün kartlar açık. Kartları bırakmak için dört boş hücreyi kullan, sütunları renkleri değiştirerek azalan sırayla diz ve her türü As'tan Papaz'a evine gönder.",
    dealNo: (n) => `${n}. el`,
    moves: "Hamle",
    solved: "FreeCell çözüldü!",
    solvedBody: "Bütün türler evinde. Yeni bir el?",
    cell: "Boş hücre",
    hop: {
      start: "Bütün kartlar açık. Önceden planla!",
      home: ["Evine gitti!", "Güzel, türler doluyor!"],
      stuck: "İşe yarar bir hamle göremiyorum. Geri al?",
      tight: "Dikkat, boş hücreler neredeyse dolu!",
      thinking: "Bir düşüneyim…",
    },
    teach: {
      homeLow: (c) =>
        `${c} kartını evine gönder. As'lar ve 2'ler her zaman gönül rahatlığıyla gönderilebilir!`,
      home: (c) =>
        `${c} kartı kendi türünün destesine, yani evine gidebilir. Evine giden her kart masada yer açar.`,
      digTab: (c, o, t) =>
        `${c} kartını ${o} kartının üstüne taşı, böylece altına gömülü ${t} kartına ulaşırsın. Önce küçük kartları kurtar!`,
      digCell: (c, t) =>
        `Altındaki ${t} kartına ulaşmak için ${c} kartını bir boş hücreye bırak.`,
      digEmpty: (c, t) =>
        `Altındaki ${t} kartına ulaşmak için ${c} kartını boş sütuna taşı.`,
      cell: (c) => `${c} kartını şimdilik bir boş hücreye bırak.`,
      keepCell: " Elinden geldiğince en az bir hücreyi boş tut.",
      lastCell: " Bu son boş hücren, akıllıca kullan!",
      fromCell: (c) =>
        `${c} kartını boş hücreden geri indir. Boş hücreler sana hareket alanı açar.`,
      emptyCol: (c, o) =>
        `${c} kartını ${o} kartının üstüne taşı. Böylece bir sütun boşalır ve boş sütun daha uzun serileri taşımanı sağlar!`,
      king: (c) =>
        `${c} kartını boş sütuna koy. Oradaki bir Papaz'ın bir daha hiç yer değiştirmesi gerekmez.`,
      intoEmpty: (c) => `Yer açmak için ${c} kartını boş sütuna taşı.`,
      build: (c, o) =>
        `${c} kartını ${o} kartının üstüne taşı. Hep bir büyük ve farklı renkteki kartın üstüne diz.`,
    },
  },
  fr: {
    help: "Toutes les cartes sont visibles. Utilisez les quatre cellules libres pour garer des cartes, descendez les colonnes en alternant les couleurs et rangez chaque couleur de l'As au Roi.",
    dealNo: (n) => `Donne n° ${n}`,
    moves: "Coups",
    solved: "FreeCell réussi !",
    solvedBody: "Toutes les couleurs sont rangées. Une autre donne ?",
    cell: "Cellule libre",
    hop: {
      start: "Tout est visible. Réfléchissez avant !",
      home: ["Et hop, rangée !", "Bien, les piles se remplissent !"],
      stuck: "Je ne vois pas de coup utile. Annuler ?",
      tight: "Attention, les cellules sont presque pleines !",
      thinking: "Je réfléchis…",
    },
    teach: {
      homeLow: (c) =>
        `Rangez la carte ${c}. Les As et les 2 peuvent toujours monter sans risque !`,
      home: (c) =>
        `La carte ${c} peut aller sur la pile de sa couleur. Chaque carte rangée libère de la place sur la table.`,
      digTab: (c, o, t) =>
        `Posez la carte ${c} sur la ${o} pour dégager la ${t} enfouie dessous. Libérez d'abord les petites cartes !`,
      digCell: (c, t) =>
        `Garez la carte ${c} dans une cellule libre pour dégager la ${t} qui est dessous.`,
      digEmpty: (c, t) =>
        `Mettez la carte ${c} dans la colonne vide pour dégager la ${t} qui est dessous.`,
      cell: (c) => `Garez la carte ${c} dans une cellule libre pour l'instant.`,
      keepCell:
        " Essayez de garder au moins une cellule vide quand c'est possible.",
      lastCell: " C'est votre dernière cellule libre, utilisez-la bien !",
      fromCell: (c) =>
        `Redescendez la carte ${c} de sa cellule. Des cellules vides vous laissent de la place pour jouer.`,
      emptyCol: (c, o) =>
        `Posez la carte ${c} sur la ${o}. Ça vide une colonne, et une colonne vide permet de déplacer des suites plus longues !`,
      king: (c) =>
        `Mettez la carte ${c} dans la colonne vide. Un Roi n'a plus jamais besoin de bouger de là.`,
      intoEmpty: (c) =>
        `Mettez la carte ${c} dans la colonne vide pour faire de la place.`,
      build: (c, o) =>
        `Posez la carte ${c} sur la ${o}. Construisez toujours sur une carte d'un rang au-dessus et de l'autre couleur.`,
    },
  },
  de: {
    help: "Alle Karten liegen offen. Parke Karten in den vier freien Zellen, baue Spalten absteigend in wechselnden Farben und lege jede Farbe vom Ass bis zum König ab.",
    dealNo: (n) => `Spiel Nr. ${n}`,
    moves: "Züge",
    solved: "FreeCell gelöst!",
    solvedBody: "Alle Farben sind abgelegt. Noch ein Spiel?",
    cell: "Freie Zelle",
    hop: {
      start: "Alles liegt offen. Plane voraus!",
      home: ["Ab nach Hause!", "Gut, die Stapel füllen sich!"],
      stuck: "Ich sehe keinen sinnvollen Zug. Zurück?",
      tight: "Vorsicht, die Zellen sind fast voll!",
      thinking: "Lass mich überlegen…",
    },
    teach: {
      homeLow: (c) =>
        `Leg die Karte ${c} ab. Asse und Zweien kannst du immer gefahrlos ablegen!`,
      home: (c) =>
        `Die Karte ${c} darf auf den Stapel ihrer Farbe. Jede abgelegte Karte schafft Platz auf dem Tisch.`,
      digTab: (c, o, t) =>
        `Leg die Karte ${c} auf die Karte ${o}, um die ${t} darunter auszugraben. Befreie zuerst die niedrigen Karten!`,
      digCell: (c, t) =>
        `Park die Karte ${c} in einer freien Zelle, um die ${t} darunter auszugraben.`,
      digEmpty: (c, t) =>
        `Zieh die Karte ${c} in die leere Spalte, um die ${t} darunter auszugraben.`,
      cell: (c) => `Park die Karte ${c} erst mal in einer freien Zelle.`,
      keepCell: " Versuch, möglichst immer eine Zelle frei zu lassen.",
      lastCell: " Das ist deine letzte freie Zelle, also überleg gut!",
      fromCell: (c) =>
        `Hol die Karte ${c} aus ihrer Zelle zurück. Freie Zellen geben dir Platz zum Ziehen.`,
      emptyCol: (c, o) =>
        `Leg die Karte ${c} auf die Karte ${o}. So wird eine Spalte leer, und mit einer leeren Spalte kannst du längere Folgen ziehen!`,
      king: (c) =>
        `Leg die Karte ${c} in die leere Spalte. Ein König muss dort nie wieder weg.`,
      intoEmpty: (c) =>
        `Zieh die Karte ${c} in die leere Spalte, um Platz zu machen.`,
      build: (c, o) =>
        `Leg die Karte ${c} auf die Karte ${o}. Baue immer auf eine Karte, die eins höher ist und die andere Farbe hat.`,
    },
  },
  it: {
    help: "Tutte le carte sono scoperte. Usa le quattro celle libere per parcheggiare le carte, costruisci le colonne in ordine decrescente alternando i colori e porta ogni seme a casa dall'Asso al Re.",
    dealNo: (n) => `Mano n. ${n}`,
    moves: "Mosse",
    solved: "FreeCell risolto!",
    solvedBody: "Tutti i semi sono a casa. Provi un'altra mano?",
    cell: "Cella libera",
    hop: {
      start: "Tutte le carte sono scoperte. Pianifica in anticipo!",
      home: ["Va a casa!", "Bene, i semi si stanno riempiendo!"],
      stuck: "Non vedo mosse utili. Prova con Annulla?",
      tight: "Attenzione, le celle libere sono quasi piene!",
      thinking: "Fammi pensare…",
    },
    teach: {
      homeLow: (c) =>
        `Manda a casa il ${c}. Assi e 2 si possono sempre mandare su senza problemi!`,
      home: (c) =>
        `Il ${c} può andare a casa, nella pila del suo seme. Ogni carta a casa libera più spazio sul tavolo.`,
      digTab: (c, o, t) =>
        `Sposta il ${c} sul ${o} per liberare il ${t} sepolto sotto. Libera prima le carte basse!`,
      digCell: (c, t) =>
        `Parcheggia il ${c} in una cella libera per liberare il ${t} che c’è sotto.`,
      digEmpty: (c, t) =>
        `Sposta il ${c} nella colonna vuota per liberare il ${t} che c’è sotto.`,
      cell: (c) => `Per ora parcheggia il ${c} in una cella libera.`,
      keepCell: " Quando puoi, cerca di tenere almeno una cella vuota.",
      lastCell: " È la tua ultima cella libera, usala con cautela!",
      fromCell: (c) =>
        `Riporta giù il ${c} dalla sua cella libera. Le celle vuote ti danno spazio per muoverti.`,
      emptyCol: (c, o) =>
        `Sposta il ${c} sul ${o}. Così svuoti una colonna, e con una colonna vuota puoi spostare sequenze più lunghe!`,
      king: (c) =>
        `Metti il ${c} nella colonna vuota. Un Re lì non dovrà più muoversi.`,
      intoEmpty: (c) => `Sposta il ${c} nella colonna vuota per fare spazio.`,
      build: (c, o) =>
        `Sposta il ${c} sul ${o}. Costruisci sempre su una carta di valore più alto e di colore opposto.`,
    },
  },
  pl: {
    help: "Wszystkie karty są odkryte. Odkładaj karty na cztery wolne komórki, układaj kolumny malejąco na przemian kolorami i przenoś każdy kolor na stos od asa do króla.",
    dealNo: (n) => `Rozdanie nr ${n}`,
    moves: "Ruchy",
    solved: "FreeCell rozwiązany!",
    solvedBody: "Wszystkie kolory są na stosach. Kolejne rozdanie?",
    cell: "Wolna komórka",
    hop: {
      start: "Wszystkie karty widać. Planuj z wyprzedzeniem!",
      home: ["Idzie na stos!", "Super, stosy rosną!"],
      stuck: "Nie widzę sensownego ruchu. Spróbuj Cofnij?",
      tight: "Uważaj, wolne komórki prawie pełne!",
      thinking: "Niech pomyślę…",
    },
    teach: {
      homeLow: (c) =>
        `Odeślij ${c} na stos. Asy i dwójki zawsze można bezpiecznie przenieść!`,
      home: (c) =>
        `${c} może iść na stos swojego koloru. Każda karta na stosie robi więcej miejsca na stole.`,
      digTab: (c, o, t) =>
        `Przełóż ${c} na ${o}, żeby odkopać ${t} pod spodem. Najpierw uwalniaj niskie karty!`,
      digCell: (c, t) =>
        `Odłóż ${c} na wolną komórkę, żeby odkopać ${t} pod spodem.`,
      digEmpty: (c, t) =>
        `Przenieś ${c} do pustej kolumny, żeby odkopać ${t} pod spodem.`,
      cell: (c) => `Odłóż ${c} na razie na wolną komórkę.`,
      keepCell: " Staraj się, jeśli możesz, zostawiać co najmniej jedną komórkę pustą.",
      lastCell: " To twoja ostatnia wolna komórka, więc wykorzystaj ją mądrze!",
      fromCell: (c) =>
        `Zdejmij ${c} z wolnej komórki z powrotem na stół. Puste komórki dają ci pole do manewru.`,
      emptyCol: (c, o) =>
        `Przenieś ${c} na ${o}. Opróżnisz w ten sposób kolumnę, a pusta kolumna pozwala przenosić dłuższe ciągi!`,
      king: (c) =>
        `Połóż ${c} w pustej kolumnie. Król w takim miejscu już nigdy nie musi się ruszać.`,
      intoEmpty: (c) => `Przenieś ${c} do pustej kolumny, żeby zrobić miejsce.`,
      build: (c, o) =>
        `Przenieś ${c} na ${o}. Zawsze układaj na karcie o jeden wyższej w przeciwnym kolorze.`,
    },
  },
  nl: {
    help: "Alle kaarten liggen open. Parkeer kaarten in de vier vrije cellen, bouw kolommen af in wisselende kleuren en breng elke soort van Aas tot Heer naar huis.",
    dealNo: (n) => `Spel #${n}`,
    moves: "Zetten",
    solved: "FreeCell uitgespeeld!",
    solvedBody: "Alle soorten staan thuis. Nog een spel proberen?",
    cell: "Vrije cel",
    hop: {
      start: "Alle kaarten open. Denk vooruit!",
      home: ["Naar huis ermee!", "Mooi, de stapels vullen zich!"],
      stuck: "Ik zie geen handige zet. Probeer Ongedaan maken?",
      tight: "Pas op, de vrije cellen zijn bijna vol!",
      thinking: "Even denken…",
    },
    teach: {
      homeLow: (c) =>
        `Breng de ${c} naar huis. Azen en tweeën kun je altijd veilig omhoog brengen!`,
      home: (c) =>
        `De ${c} kan naar de stapel van zijn soort. Elke kaart die thuis staat, geeft meer ruimte op tafel.`,
      digTab: (c, o, t) =>
        `Leg de ${c} op de ${o} om de ${t} eronder vrij te krijgen. Maak eerst de lage kaarten vrij!`,
      digCell: (c, t) =>
        `Parkeer de ${c} in een vrije cel om de ${t} eronder vrij te maken.`,
      digEmpty: (c, t) =>
        `Verplaats de ${c} naar de lege kolom om de ${t} eronder vrij te maken.`,
      cell: (c) => `Parkeer de ${c} voorlopig in een vrije cel.`,
      keepCell: " Probeer waar mogelijk minstens één cel leeg te houden.",
      lastCell: " Dat is je laatste vrije cel, dus gebruik hem verstandig!",
      fromCell: (c) =>
        `Haal de ${c} terug uit zijn vrije cel. Lege cellen geven je ruimte om te schuiven.`,
      emptyCol: (c, o) =>
        `Leg de ${c} op de ${o}. Zo maak je een kolom leeg, en met een lege kolom kun je langere rijen verplaatsen!`,
      king: (c) =>
        `Zet de ${c} in de lege kolom. Een Heer staat daar goed en hoeft nooit meer te verhuizen.`,
      intoEmpty: (c) => `Verplaats de ${c} naar de lege kolom om ruimte te maken.`,
      build: (c, o) =>
        `Leg de ${c} op de ${o}. Bouw altijd op een kaart die één hoger is en een andere kleur heeft.`,
    },
  },
  sv: {
    help: "Alla kort ligger uppvända. Använd de fyra fria cellerna för att parkera kort, bygg kolumner nedåt med växelvis röda och svarta kort och skicka hem varje kortfärg från ess till kung.",
    dealNo: (n) => `Giv nr ${n}`,
    moves: "Drag",
    solved: "FreeCell avklarat!",
    solvedBody: "Alla kortfärger är hemma. Vill du prova en ny giv?",
    cell: "Fri cell",
    hop: {
      start: "Alla kort är uppvända. Planera framåt!",
      home: ["Hem med dig!", "Bra, högarna fylls på!"],
      stuck: "Jag ser inget bra drag. Prova Ångra?",
      tight: "Försiktigt, de fria cellerna är nästan fulla!",
      thinking: "Låt mig fundera…",
    },
    teach: {
      homeLow: (c) =>
        `Skicka hem ${c}. Ess och tvåor är alltid säkra att flytta upp!`,
      home: (c) =>
        `${c} kan gå hem till sin färghög. Varje kort som kommer hem ger mer plats på bordet.`,
      digTab: (c, o, t) =>
        `Flytta ${c} till ${o} för att gräva fram ${t} som ligger under. Frigör de låga korten först!`,
      digCell: (c, t) =>
        `Parkera ${c} i en fri cell för att gräva fram ${t} som ligger under.`,
      digEmpty: (c, t) =>
        `Flytta ${c} till den tomma kolumnen för att gräva fram ${t} som ligger under.`,
      cell: (c) => `Parkera ${c} i en fri cell tills vidare.`,
      keepCell: " Försök hålla minst en cell tom när du kan.",
      lastCell: " Det är din sista fria cell, så använd den klokt!",
      fromCell: (c) =>
        `Ta ner ${c} från den fria cellen. Tomma celler ger dig utrymme att röra dig.`,
      emptyCol: (c, o) =>
        `Flytta ${c} till ${o}. Då töms en kolumn, och med en tom kolumn kan du flytta längre rader!`,
      king: (c) =>
        `Lägg ${c} i den tomma kolumnen. En kung där behöver aldrig flyttas igen.`,
      intoEmpty: (c) => `Flytta ${c} till den tomma kolumnen för att skapa plats.`,
      build: (c, o) =>
        `Flytta ${c} till ${o}. Bygg alltid på ett kort som är ett steg högre och har den andra färgen.`,
    },
  },
  ja: {
    help: "すべてのカードが表向きです。4つのフリーセルにカードを一時置きして、色を交互にしながら大きい順に列を作り、各マークをAからKまでホームに集めましょう。",
    dealNo: (n) => `ゲーム #${n}`,
    moves: "手数",
    solved: "フリーセルクリア！",
    solvedBody: "すべてのマークがホームに入りました。別のゲームも遊びますか？",
    cell: "フリーセル",
    hop: {
      start: "全部表向きです。先を読んでいきましょう！",
      home: ["ホームへ行ってらっしゃい！", "いいですね、マークがそろってきました！"],
      stuck: "よさそうな手が見つかりません。「元に戻す」を試してみては？",
      tight: "気をつけて、フリーセルがもうすぐいっぱいです！",
      thinking: "うーん、考え中…",
    },
    teach: {
      homeLow: (c) =>
        `${c}をホームに送りましょう。Aと2はいつでも安心して送れます！`,
      home: (c) =>
        `${c}は同じマークのホームに置けます。ホームに送るほど、場に余裕ができます。`,
      digTab: (c, o, t) =>
        `${c}を${o}の上に移して、下にある${t}を出しましょう。小さい数のカードから先に出すのがコツです！`,
      digCell: (c, t) =>
        `${c}をフリーセルに置いて、下にある${t}を出しましょう。`,
      digEmpty: (c, t) =>
        `${c}を空き列に移して、下にある${t}を出しましょう。`,
      cell: (c) => `とりあえず${c}をフリーセルに置きましょう。`,
      keepCell: "できれば、フリーセルは1つ以上空けておきましょう。",
      lastCell: "最後のフリーセルなので、慎重に使いましょう！",
      fromCell: (c) =>
        `${c}をフリーセルから場に戻しましょう。セルが空くと、動かせる幅が広がります。`,
      emptyCol: (c, o) =>
        `${c}を${o}の上に移しましょう。列が空になり、空き列があると長い連なりも動かせます！`,
      king: (c) =>
        `${c}を空き列に置きましょう。空き列に置いたKは、もう動かさなくて大丈夫です。`,
      intoEmpty: (c) => `${c}を空き列に移してスペースを作りましょう。`,
      build: (c, o) =>
        `${c}を${o}の上に移しましょう。色が違う、1つ大きい数のカードの上に重ねるのが基本です。`,
    },
  },
  ko: {
    help: "모든 카드가 앞면으로 놓여 있어요. 프리 셀 네 칸에 카드를 잠시 두고, 열에는 색을 번갈아 가며 내림차순으로 쌓고, 무늬별로 A부터 K까지 홈으로 보내세요.",
    dealNo: (n) => `${n}번 판`,
    moves: "이동",
    solved: "프리셀 완성!",
    solvedBody: "모든 무늬가 홈에 모였어요. 다른 판도 해 볼까요?",
    cell: "프리 셀",
    hop: {
      start: "카드가 전부 보여. 미리 계획을 세워!",
      home: ["홈으로 간다!", "좋아, 무늬가 채워지고 있어!"],
      stuck: "쓸 만한 수가 안 보여. 되돌리기 해 볼래?",
      tight: "조심해, 프리 셀이 거의 다 찼어!",
      thinking: "잠깐 생각해 볼게…",
    },
    teach: {
      homeLow: (c) =>
        `${c}을(를) 홈으로 보내세요. A와 2는 언제 올려도 안전해요!`,
      home: (c) =>
        `${c}은(는) 자기 무늬 더미로 갈 수 있어요. 카드를 홈으로 보낼수록 판에 자리가 생겨요.`,
      digTab: (c, o, t) =>
        `${c}을(를) ${o} 위로 옮겨서 그 아래 묻힌 ${t}을(를) 꺼내세요. 낮은 카드부터 풀어 주세요!`,
      digCell: (c, t) =>
        `${c}을(를) 프리 셀에 두고 그 아래 ${t}을(를) 꺼내세요.`,
      digEmpty: (c, t) =>
        `${c}을(를) 빈 열로 옮겨서 그 아래 ${t}을(를) 꺼내세요.`,
      cell: (c) => `${c}을(를) 일단 프리 셀에 두세요.`,
      keepCell: " 되도록 프리 셀 한 칸은 비워 두세요.",
      lastCell: " 마지막 프리 셀이니 신중하게 쓰세요!",
      fromCell: (c) =>
        `${c}을(를) 프리 셀에서 다시 내려놓으세요. 빈 칸이 있어야 움직일 여유가 생겨요.`,
      emptyCol: (c, o) =>
        `${c}을(를) ${o} 위로 옮기세요. 열 하나가 비고, 빈 열이 있으면 더 긴 줄을 옮길 수 있어요!`,
      king: (c) =>
        `${c}을(를) 빈 열에 놓으세요. 그 자리의 K는 다시 옮길 일이 없어요.`,
      intoEmpty: (c) => `${c}을(를) 빈 열로 옮겨 자리를 만드세요.`,
      build: (c, o) =>
        `${c}을(를) ${o} 위로 옮기세요. 항상 색이 다르고 하나 높은 카드 위에 쌓으세요.`,
    },
  },
};
