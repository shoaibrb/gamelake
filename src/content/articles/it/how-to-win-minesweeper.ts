import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-minesweeper",
  slug: "come-vincere-a-campo-minato",
  game: "minesweeper",
  title: "Come vincere a Campo minato: schemi, bandierine e chording",
  seoTitle: "Come vincere a Campo minato: schemi e trucchi | GameLake",
  description:
    "Leggi i numeri, impara gli schemi 1-1, 1-2, 1-2-1 e 1-2-2-1, usa bandierine e chording per andare veloce e scopri quando un tentativo è davvero obbligato.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Campo minato è soprattutto logica. Ogni numero ti dice quante mine toccano quella casella, quindi confronta i numeri vicini per trovare le caselle che **devono** essere mine o **devono** essere sicure. Impara gli schemi più comuni (1-1, 1-2, 1-2-1, 1-2-2-1), metti la bandierina sulle mine di cui sei certo e fai il **chording** (clicca un numero già soddisfatto) per aprire in fretta le caselle sicure.",
  sections: [
    {
      heading: "Come leggere i numeri",
      blocks: [
        {
          type: "p",
          text: "Un numero conta le mine nelle **otto caselle che lo circondano**, diagonali comprese. Ogni deduzione a Campo minato nasce da due semplici domande su un numero:",
        },
        {
          type: "ul",
          items: [
            "**Ha tante caselle chiuse intorno quante ne dice il suo valore?** Allora sono tutte mine. Un 1 con una sola casella chiusa accanto ha trovato la sua mina.",
            "**Ha già tante bandierine quante ne dice il suo valore?** Allora tutte le altre caselle chiuse intorno sono sicure.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["M1.", "11.", "..."],
            focus: ["0,1"],
          },
          alt: "Un angolo 3 per 3 del campo. La casella in alto a sinistra è chiusa, tutte le altre sono aperte. L'1 accanto ha solo quella casella chiusa intorno, quindi è una mina.",
          caption:
            "L'1 cerchiato tocca una sola casella chiusa, quindi quella casella è una mina.",
        },
        {
          type: "p",
          text: "Gli schemi sono solo scorciatoie per applicare queste due domande a due o tre numeri in fila. Nei diagrammi, i segnalini arancioni a punte sono caselle che sicuramente sono mine, mentre le spunte verdi sono caselle sicure.",
        },
      ],
    },
    {
      heading: "Schema 1-1: parti dal bordo",
      blocks: [
        {
          type: "p",
          text: "Quando una fila di numeri corre lungo una riga di caselle chiuse e il primo numero è appoggiato al **bordo del campo**, guarda i primi due numeri. Se sono entrambi 1, la mina del primo 1 sta in una delle sue due caselle, e anche il secondo 1 le tocca entrambe. Così il secondo 1 è già soddisfatto e la **terza casella della fila è sicura**.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["####", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Una fila di quattro caselle chiuse sopra quattro 1, con acqua aperta sotto, tra il bordo sinistro e quello destro del campo.",
              caption: "Una fila di 1 tra due bordi.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["MSSM", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "La stessa fila risolta: partendo dal bordo sinistro la terza casella chiusa è sicura; partendo da quello destro lo è la seconda; quindi le mine sono nelle due caselle alle estremità.",
              caption:
                "1-1 da ciascun bordo: le due caselle centrali sono sicure, quindi le mine sono agli estremi.",
            },
          ],
        },
      ],
    },
    {
      heading: "Schema 1-2: la casella lontana del 2 è una mina",
      blocks: [
        {
          type: "p",
          text: "Quando un 1 e un 2 stanno uno accanto all'altro lungo una riga di caselle chiuse, il 2 tocca una casella che l'1 non tocca (quella dal lato opposto). L'1 permette al massimo una mina tra le caselle in comune, quindi il 2 ha bisogno dell'altra sua mina proprio in quella **casella lontana**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["###M#", "11211", "....."],
            focus: ["1,1", "1,2"],
          },
          alt: "Caselle chiuse sopra i numeri 1, 1, 2, 1, 1. La coppia cerchiata è il secondo 1 e il 2. La casella chiusa in alto a destra del 2, che l'1 non tocca, è segnata come mina.",
          caption:
            "Leggi il 1-2 cerchiato: l'1 condivide due caselle con il 2, quindi la terza casella del 2 è una mina.",
        },
      ],
    },
    {
      heading: "Schema 1-2-1: le mine stanno sotto gli 1",
      blocks: [
        {
          type: "p",
          text: "È lo schema più famoso. Lungo una riga dritta di caselle chiuse, un 1-2-1 significa sempre: **mine accanto agli 1, casella sicura accanto al 2.** Puoi verificarlo con la regola dell'1-2 da entrambi i lati: ogni coppia 1-2 obbliga a mettere una mina dal lato lontano del 2.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["#####", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Cinque caselle chiuse sopra i numeri 1, 1, 2, 1, 1. L'1-2-1 centrale è cerchiato.",
              caption: "Un 1-2-1 lungo una riga di caselle chiuse.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["SMSMS", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Risolto: le caselle sopra ciascun 1 dell'1-2-1 sono mine, la casella sopra il 2 è sicura e anche quelle esterne sono sicure.",
              caption:
                "Risolto: mine sopra gli 1, la casella sopra il 2 è sicura.",
            },
          ],
        },
      ],
    },
    {
      heading: "Schema 1-2-2-1: le mine stanno sotto i 2",
      blocks: [
        {
          type: "p",
          text: "Allunga la fila di uno e la risposta si ribalta: lungo una riga dritta, **l'1-2-2-1 mette le due mine accanto ai 2**, mentre le caselle accanto agli 1 sono sicure. Anche qui bastano due letture 1-2, una da ogni estremo.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["########", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Una riga di otto caselle chiuse sopra i numeri 1, 1, 1, 2, 2, 1, 1, 1, con l'1-2-2-1 centrale cerchiato.",
              caption: "Un 1-2-2-1 in mezzo a una fila più lunga.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["##SMMS##", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Risolto: le due caselle sopra i 2 sono mine e le caselle sopra gli 1 ai due lati sono sicure.",
              caption: "Risolto: mine sopra i 2, caselle sicure sopra gli 1.",
            },
          ],
        },
      ],
    },
    {
      heading: "Bandierine e chording",
      blocks: [
        {
          type: "p",
          text: "La **bandierina** segna una casella che sai per certo essere una mina. Sul computer di solito si usa il clic destro; su GameLake puoi anche tenere premuta una casella oppure portare il pulsante di modalità su Bandierina. Le bandierine sono facoltative (si vince aprendo tutte le caselle sicure, non segnando tutte le mine), ma rendono possibile il passo successivo.",
        },
        {
          type: "p",
          text: "Il **chording** apre in un colpo solo tutte le caselle rimaste intorno a un numero. Quando un numero ha già intorno tante bandierine quante ne dice il suo valore, cliccalo (o toccalo su GameLake) e tutte le altre caselle chiuse intorno si aprono. È così che i giocatori veloci puliscono il campo, ma si fida ciecamente delle tue bandierine: basta una bandierina sbagliata e il chording apre una mina.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["FSF", "S2S", "SSS"],
            focus: ["1,1"],
          },
          alt: "Un 2 circondato da otto caselle chiuse, due delle quali con la bandierina. Poiché il 2 ha già due bandierine, le altre sei caselle sono sicure e sono segnate con una spunta.",
          caption:
            "Il 2 ha già le sue due bandierine, quindi toccarlo apre le altre sei caselle in un colpo.",
        },
      ],
    },
    {
      heading: "Campo minato è fortuna? Quando serve davvero tirare a indovinare",
      blocks: [
        {
          type: "p",
          text: "Nel Campo minato classico, per lo più no, ma a volte sì. Il campo viene generato a caso e ogni tanto i numeri non bastano a dirti dove sia una mina. Il caso tipico sono due caselle chiuse che condividono gli stessi numeri, con una sola mina tra le due: un vero 50 e 50. Nessuna logica può separarle.",
        },
        {
          type: "p",
          text: "Prima di accettare di tirare a indovinare, assicurati che sia davvero necessario:",
        },
        {
          type: "ol",
          items: [
            "Controlla tutti i numeri sul bordo, non solo quello che stai fissando. Spesso una deduzione fatta altrove arriva fin lì.",
            "Usa il **contatore delle mine**. Verso la fine, il numero di mine rimaste può risolvere una zona che i numeri da soli non risolvono.",
            "Se devi proprio tentare, fallo presto invece che tardi e scegli la casella che, se è sicura, ti darebbe più informazioni.",
          ],
        },
        {
          type: "p",
          text: "Su GameLake non devi mai tirare a indovinare. Ogni campo è generato in modo da poter essere risolto con la logica fin dal primo tocco, quindi se sei bloccato c'è sempre una deduzione da trovare. Tocca **Insegnami** e la tartaruga Hops evidenzia i numeri da leggere e le caselle che decidono, spiegandoti il perché in parole semplici. In più hai un quadrifoglio che ti salva una volta per partita.",
        },
      ],
    },
    {
      heading: "Un metodo per ogni partita",
      blocks: [
        {
          type: "ol",
          items: [
            "Apri al centro del campo; su GameLake il primo tocco è sempre sicuro e di solito apre una bella zona.",
            "Lavora lungo i bordi della zona aperta, cercando gli 1 con una sola casella chiusa accanto.",
            "Metti la bandierina su ciò di cui sei certo, poi fai il chording sui numeri completi.",
            "Cerca lungo i bordi dritti gli schemi 1-1, 1-2, 1-2-1 e 1-2-2-1. La nostra scheda sugli [schemi di Campo minato](/it/guide/schemi-campo-minato/) ne mostra altri, compresi quelli nascosti dietro le bandierine.",
            "Ancora bloccato? Confronta due numeri vicini e chiediti quali caselle tocca solo uno dei due. È questo il principio che sta sotto ogni schema.",
          ],
        },
        {
          type: "p",
          text: "Vuoi le regole complete e la storia di come è nato il gioco? Leggi [regole e storia di Campo minato](/it/guide/regole-e-storia-campo-minato/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Campo minato dipende dalla fortuna?",
      "Per lo più è logica. Nei campi casuali classici a volte si arriva a un 50 e 50 obbligato, ma quasi tutto il gioco è deduzione. I campi di GameLake non richiedono mai di tirare a indovinare.",
    ],
    [
      "Come si mette la bandierina a Campo minato?",
      "Clicca con il tasto destro su una casella, sul computer. Su GameLake puoi anche tenere premuta una casella, oppure portare il pulsante di modalità su Bandierina e toccare.",
    ],
    [
      "Cosa significa 1-2-1 a Campo minato?",
      "Lungo una riga dritta di caselle chiuse, le mine stanno accanto ai due 1 e la casella accanto al 2 è sicura.",
    ],
    [
      "Cos'è il chording a Campo minato?",
      "È cliccare un numero che ha già intorno il giusto numero di bandierine, così si aprono in un colpo tutte le sue altre caselle vicine.",
    ],
    [
      "Per vincere bisogna mettere la bandierina su tutte le mine?",
      "No. Si vince aprendo tutte le caselle che non sono mine. Le bandierine servono solo a tenere il conto e a poter fare il chording.",
    ],
  ],
  related: [
    "minesweeper-patterns",
    "minesweeper-rules-and-history",
    "sudoku-when-stuck",
  ],
};

export default article;
