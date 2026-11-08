import type { TranslatedArticle } from "../types";

/** Un puzzle Difficile in stile GameLake (tema: Vita sul lago), 12x12, 11 parole. */
const grid = [
  "NAVIGAREZLHE",
  "BKRPTLIRMCOA",
  "OPABEDAIUSMT",
  "TXRNANYCGOQH",
  "TVSTRMEOHTJI",
  "ICAZEDNALEIA",
  "LQPAOULBRKVP",
  "AGHUTAGRUEOV",
  "NOEDSQPIRATE",
  "ORFLCINAJKBX",
  "VLSOPONTILEM",
  "QBPOMNZDRTWY",
];

const article: TranslatedArticle = {
  slug: "come-trovare-parole-nascoste",
  source: "how-to-find-words-in-a-word-search",
  game: "wordsearch",
  title: "Come trovare le parole nascoste nel cerca parole",
  seoTitle: "Come trovare parole nascoste: trucchi facili | GameLake",
  description:
    "Trucchi per il cerca parole: cerca la lettera più rara, le doppie, scorri riga per riga, parti dalle parole lunghe e controlla tutte e otto le direzioni.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per trovare in fretta le parole nascoste, non leggere la griglia lettera per lettera per ogni parola. Scegli la **lettera più rara** della parola (come Z, Q, V o H) oppure una **coppia particolare**, per esempio una doppia, scorri la griglia per trovarla e poi controlla le **otto direzioni** intorno a ogni corrispondenza. Parti dalle parole lunghe e barra ogni parola man mano che la trovi.",
  sections: [
    {
      heading: "Prima di tutto: in che direzioni vanno le parole",
      blocks: [
        {
          type: "p",
          text: "Una parola nascosta è sempre una linea retta di lettere vicine, ma la linea può andare in otto direzioni: in orizzontale, in verticale, in due diagonali e tutte e quattro al contrario. Quante direzioni usa un puzzle ne decide la difficoltà, quindi controlla prima di iniziare.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: ["SBOTT", "NAVIG", "MZKPT", "PWRBE", "XJFAN"],
            compass: "2,2",
          },
          alt: "Un blocco di lettere 5 per 5 con otto frecce che partono dalla lettera centrale: su, giù, sinistra, destra e le quattro diagonali.",
          caption:
            "Da qualsiasi lettera, una parola può andare in un massimo di otto direzioni.",
        },
        {
          type: "table",
          head: ["Livello GameLake", "Griglia", "Parole", "Direzioni"],
          rows: [
            ["Facile", "8×8", "6", "In orizzontale e in verticale"],
            [
              "Medio (e quello Ogni giorno)",
              "10×10",
              "8",
              "In orizzontale, in verticale e in diagonale in basso a destra e in alto a destra",
            ],
            ["Difficile", "12×12", "11", "Tutte e otto, anche al contrario"],
          ],
        },
      ],
    },
    {
      heading: "Trucco 1: parti dalla lettera più rara",
      blocks: [
        {
          type: "p",
          text: "Cercare la prima lettera è lento quando è una lettera comune come E, A o I, perché compare ovunque. Cerca invece la **lettera meno comune della parola**. Lettere come Z, Q, V, H e B compaiono molto meno spesso, quindi i posti da controllare sono pochi.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            focus: ["0,2"],
            found: [["0,0", "0,7"]],
          },
          alt: "Un cerca parole 12 per 12. La parola NAVIGARE è evidenziata sulla prima riga, e la V, lettera meno comune della parola, è cerchiata.",
          caption:
            "Cerchi NAVIGARE? Parti dalla V, che è la lettera più rara della parola: trovata quella, controlli le vicine e segui la linea fino alla E.",
        },
        {
          type: "p",
          text: "Quando hai trovato la lettera rara, guarda le sue otto vicine per trovare la lettera che viene dopo (o prima) nella parola, poi segui quella linea. Due lettere giuste di fila ti dicono la direzione; il resto è solo controllare.",
        },
      ],
    },
    {
      heading: "Trucco 2: cerca le coppie di lettere e le doppie",
      blocks: [
        {
          type: "p",
          text: "Se una parola non ha lettere rare, cerca una coppia. Le **doppie** saltano all'occhio in una griglia: pensa alle TT di SETTE, alle PP di PAPPA, alle LL di BELLO. Funzionano anche le coppie insolite, come GN, GL o QU. L'occhio individua due lettere insieme molto più in fretta di una lettera in mezzo a 144.",
        },
        {
          type: "tip",
          text: "Attenzione alle trappole. Le lettere di riempimento sono casuali, quindi una coppia può comparire per caso. Controlla sempre tutta la parola prima di selezionarla.",
        },
      ],
    },
    {
      heading: "Trucco 3: scorri la griglia con ordine",
      blocks: [
        {
          type: "p",
          text: "Dare occhiate a caso ti fa guardare sempre gli stessi punti. Meglio scorrere: passa lo sguardo (o un dito) su ogni riga da sinistra a destra, dall'alto verso il basso, cercando una sola lettera o coppia bersaglio. Poi scorri le colonne dall'alto verso il basso per prendere le parole in verticale. Sembra più lento, ma non salti nessun punto.",
        },
        {
          type: "p",
          text: "Una versione più veloce per i giocatori esperti: tieni a mente **tutto l'elenco delle parole** mentre scorri e fermati ogni volta che vedi la lettera rara di una qualsiasi parola dell'elenco.",
        },
      ],
    },
    {
      heading: "Trucco 4: trova prima le parole lunghe",
      blocks: [
        {
          type: "p",
          text: "Una parola lunga ha molti meno posti in cui può stare e di solito ha almeno una lettera distintiva. Trovarla subito aiuta anche dopo: le sue lettere sono spesso condivise con parole più corte che la incrociano e, una volta cerchiate le parole lunghe, la griglia sembra meno affollata. Lascia per ultime le parole di due, tre e quattro lettere.",
        },
      ],
    },
    {
      heading: "Trucco 5: leggi al contrario le parole al contrario",
      blocks: [
        {
          type: "p",
          text: "In Difficile le parole possono andare da destra a sinistra e dal basso verso l'alto. Il cervello è abituato a leggere da sinistra a destra, quindi una parola al contrario è facile da saltare. Due trucchi aiutano:",
        },
        {
          type: "ul",
          items: [
            "Scrivi la parola al contrario nella testa (BARCA diventa ACRAB) e cerca quella nelle righe.",
            "Usa l'**ultima** lettera come punto di partenza: se una parola finisce con una lettera insolita, cercala e leggi all'indietro da lì.",
          ],
        },
      ],
    },
    {
      heading: "Trucco 6: barra le parole man mano",
      blocks: [
        {
          type: "p",
          text: "Segna ogni parola che trovi, sia nella griglia sia nell'elenco, così non la cerchi due volte. Su GameLake le parole trovate vengono cerchiate con un evidenziatore e barrate nell'elenco in automatico. I cerchi mostrano anche quali lettere sono già usate, e questo ti aiuta a individuare i vuoti dove si nascondono le ultime parole.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            found: [
              ["0,0", "0,7"],
              ["10,4", "10,8"],
              ["8,0", "8,1"],
              ["2,0", "2,2"],
              ["8,7", "8,11"],
            ],
          },
          alt: "La stessa griglia 12 per 12 con alcune delle parole evidenziate in colori diversi: NAVIGARE, PONTI, NO, OPA e PIRATE.",
          caption:
            "Risolto: le parole trovate sono cerchiate e barrate nell'elenco, così vedi subito quali mancano.",
        },
      ],
    },
    {
      heading: "Quando sei bloccato",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cambia trucco.** Se la prima lettera non funziona, passa alla lettera più rara o a una coppia.",
            "**Controlla le direzioni che hai ignorato**, di solito quelle al contrario e le diagonali.",
            "**Distogli lo sguardo un attimo.** Uno sguardo nuovo spesso trova una parola che avevi guardato senza vederla.",
            "**Usa un suggerimento.** GameLake te ne dà tre per puzzle; ognuno indica la prima lettera di una parola che non hai ancora trovato.",
          ],
        },
        {
          type: "p",
          text: "La velocità conta per le stelle. Ottieni tre stelle finendo **senza suggerimenti** entro il tempo di riferimento (1 minuto e mezzo in Facile, 3 in Medio, 5 in Difficile) e due stelle finendo entro il doppio del tempo di riferimento.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è il modo più veloce per risolvere un cerca parole?",
      "Cerca la lettera più rara di ogni parola o una doppia invece della prima lettera, controlla le otto direzioni intorno a ogni corrispondenza e trova prima le parole lunghe.",
    ],
    [
      "In quali direzioni possono andare le parole in un cerca parole?",
      "In orizzontale, in verticale e in diagonale e, nei puzzle più difficili, anche al contrario in ognuna di queste direzioni: otto in tutto. Su GameLake, Facile usa orizzontale e verticale, Medio aggiunge due diagonali e Difficile le usa tutte e otto.",
    ],
    [
      "Devo cercare la prima lettera di una parola?",
      "Solo se è una lettera poco comune. Le lettere comuni come E, A o I compaiono in tutta la griglia, quindi una lettera rara o una coppia di lettere si trova più in fretta.",
    ],
    [
      "Le parole possono sovrapporsi in un cerca parole?",
      "Sì. Due parole possono condividere una lettera dove si incrociano, quindi una lettera già cerchiata può appartenere anche a un'altra parola.",
    ],
    [
      "Come funzionano i suggerimenti nel cerca parole di GameLake?",
      "Hai tre suggerimenti per puzzle. Ognuno cerchia la prima lettera di una parola che non hai ancora trovato. Per ottenere tre stelle devi finire senza suggerimenti.",
    ],
  ],
  related: [
    "word-search-for-kids",
    "how-to-do-a-crossword-puzzle",
    "best-starting-words",
  ],
};

export default article;
