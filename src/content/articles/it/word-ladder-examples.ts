import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-ladder-examples",
  slug: "esempi-scala-di-parole",
  game: "wordladder",
  title: "Esempi di scala di parole: 14 puzzle con soluzioni",
  seoTitle: "Esempi di scala di parole: 14 puzzle con soluzioni | GameLake",
  description:
    "14 scale di parole con soluzioni in tre livelli: da 3 lettere per bambini, da 4 e da 5 lettere. Stampabili, con ogni risposta controllata.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Ecco **14 scale di parole con soluzioni**, in tre livelli: scale da 3 lettere per bambini e principianti, scale da 4 lettere e scale più difficili da 5 lettere. In ognuna cambi una lettera alla volta per arrivare dalla parola di partenza a quella di arrivo, facendo una parola vera a ogni passo. Il numero di passi indicato è il minimo possibile e **le soluzioni sono in fondo alla pagina**.",
  sections: [
    {
      heading: "Come risolvere questi puzzle",
      blocks: [
        {
          type: "p",
          text: "Ogni puzzle ti dà una **parola di partenza**, una **parola di arrivo** e il numero di passi della soluzione più breve. Cambia esattamente una lettera per passo, lascia le altre al loro posto e controlla che ogni parola che scrivi sia una parola vera. Ecco un esempio già risolto, che non è tra i puzzle qui sotto:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["PANE", "CANE", "CASE", "CASA"],
            focus: ["1,0", "2,2", "3,3"],
            found: [["0,0", "0,3"], ["3,0", "3,3"]],
          },
          alt: "Una scala di parole letta dall'alto in basso: PANE, CANE, CASE, CASA. PANE e CASA sono evidenziate e la lettera cambiata in ogni riga è cerchiata d'oro.",
          caption: "Da PANE a CASA in tre passi: cambia la P, poi la N, poi la E.",
        },
        {
          type: "tip",
          text: "Prima di cominciare, confronta le due parole lettera per lettera. Se tre lettere sono diverse, servono almeno tre passi. Se il puzzle ne indica di più, una lettera dovrà cambiare due volte.",
        },
      ],
    },
    {
      heading: "Livello 1: scale da 3 lettere (ottime per i bambini)",
      blocks: [
        {
          type: "p",
          text: "Parole brevi e di tutti i giorni: un buon primo tentativo per bambini e principianti. Di' ad alta voce ogni parola nuova: sentirla aiuta a capire se esiste davvero.",
        },
        {
          type: "table",
          head: ["#", "Partenza", "Arrivo", "Passi"],
          rows: [
            ["1", "ORO", "TRE", "2"],
            ["2", "PIE", "VIA", "2"],
            ["3", "RIO", "ZIA", "2"],
            ["4", "ZIO", "VIA", "2"],
            ["5", "SOL", "NOI", "3"],
          ],
          caption: "Livello 1: cambia una lettera per passo. Soluzioni in fondo.",
        },
      ],
    },
    {
      heading: "Livello 2: scale da 4 lettere",
      blocks: [
        {
          type: "p",
          text: "Con quattro lettere hai più parole tra cui scegliere, ma anche più modi per perderti. Fai attenzione al cambio di vocale: di solito è il passo che si trova per ultimo.",
        },
        {
          type: "table",
          head: ["#", "Partenza", "Arrivo", "Passi"],
          rows: [
            ["6", "PANE", "CASA", "3"],
            ["7", "MARE", "SOLE", "3"],
            ["8", "CASA", "NASO", "2"],
            ["9", "TORO", "MURO", "2"],
            ["10", "RISO", "NASO", "2"],
          ],
          caption: "Livello 2: parole da quattro lettere. Alcune richiedono una deviazione, con una lettera che cambia due volte.",
        },
      ],
    },
    {
      heading: "Livello 3: scale da 5 lettere",
      blocks: [
        {
          type: "p",
          text: "Le parole da cinque lettere hanno molti meno \"vicini\", quindi queste scale sono più lunghe e conviene pianificare qualche passo in anticipo. Partire dalla parola di arrivo e tornare indietro aiuta moltissimo.",
        },
        {
          type: "table",
          head: ["#", "Partenza", "Arrivo", "Passi"],
          rows: [
            ["11", "PORTA", "CARTA", "2"],
            ["12", "PORTA", "TORRE", "3"],
            ["13", "CARTA", "BORSA", "3"],
            ["14", "FIORE", "CUORE", "4"],
          ],
          caption: "Livello 3: parole da cinque lettere. Qui i passi si contano con attenzione: ogni parola deve esistere davvero.",
        },
      ],
    },
    {
      heading: "Usarle come scheda stampabile",
      blocks: [
        {
          type: "ul",
          items: [
            "Stampa questa pagina, oppure copia su un foglio ogni parola di partenza e di arrivo, con una riga vuota per ogni passo in mezzo.",
            "Piega il foglio o copri la parte in basso prima di darlo in mano a qualcuno: le soluzioni sono tutte nell'ultima sezione.",
            "Per i bambini più piccoli, resta sul Livello 1 e lascia che controllino le parole su un dizionario illustrato.",
            "In classe, le scale sono un modo tranquillo per esercitare ortografia e suoni delle vocali. Prova a cronometrare un giro, oppure fai gareggiare le coppie sulla stessa scala.",
            "Qualsiasi soluzione che rispetta le regole e usa lo stesso numero di passi è giusta quanto la nostra.",
          ],
        },
      ],
    },
    {
      heading: "Soluzioni",
      blocks: [
        {
          type: "p",
          text: "Ogni soluzione qui sotto è una scala di lunghezza minima, controllata sulle liste di parole di GameLake. Alcuni puzzle hanno più di una soluzione minima, quindi la tua può essere diversa e comunque corretta.",
        },
        {
          type: "h3",
          text: "Soluzioni del Livello 1",
        },
        {
          type: "table",
          head: ["#", "Soluzione"],
          rows: [
            ["1", "ORO → ORE → TRE"],
            ["2", "PIE → VIE → VIA"],
            ["3", "RIO → ZIO → ZIA"],
            ["4", "ZIO → ZIA → VIA"],
            ["5", "SOL → COL → COI → NOI"],
          ],
        },
        {
          type: "h3",
          text: "Soluzioni del Livello 2",
        },
        {
          type: "table",
          head: ["#", "Soluzione"],
          rows: [
            ["6", "PANE → CANE → CASE → CASA"],
            ["7", "MARE → MORE → MOLE → SOLE"],
            ["8", "CASA → CASO → NASO"],
            ["9", "TORO → MORO → MURO"],
            ["10", "RISO → RASO → NASO"],
          ],
        },
        {
          type: "h3",
          text: "Soluzioni del Livello 3",
        },
        {
          type: "table",
          head: ["#", "Soluzione"],
          rows: [
            ["11", "PORTA → CORTA → CARTA"],
            ["12", "PORTA → TORTA → TORTE → TORRE"],
            ["13", "CARTA → CORTA → CORSA → BORSA"],
            ["14", "FIORE → FIORI → FUORI → CUORI → CUORE"],
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["ORO", "ORE", "TRE"],
                focus: ["1,2", "2,0"],
                found: [["0,0", "0,2"], ["2,0", "2,2"]],
              },
              alt: "Soluzione 1 come scala: ORO, ORE, TRE. ORO e TRE sono evidenziate e la lettera cambiata in ogni riga è cerchiata.",
              caption: "Soluzione 1: cambia la O finale in E, poi la O iniziale in T e la seconda lettera in R. Due passi in tutto.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["PANE", "CANE", "CASE", "CASA"],
                focus: ["1,0", "2,2", "3,3"],
                found: [["0,0", "0,3"], ["3,0", "3,3"]],
              },
              alt: "Soluzione 6 come scala: PANE, CANE, CASE, CASA. PANE e CASA sono evidenziate e la lettera cambiata in ogni riga è cerchiata.",
              caption: "Soluzione 6: cambia la P in C, poi la N in S, poi la E finale in A.",
            },
          ],
        },
      ],
    },
    {
      heading: "Crea la tua scala di parole",
      blocks: [
        {
          type: "ol",
          items: [
            "Scegli due parole della stessa lunghezza che vadano d'accordo: contrari (SOLE, LUNA), coppie (PANE, VINO) o un tema (MARE, BARCA).",
            "Prova a collegarle, scrivendo ogni passo sotto il precedente.",
            "Quando trovi una scala, cerca una più corta. La più corta che riesci a trovare è il tuo par.",
            "Scambia con un amico e vedi chi la sale in meno passi.",
          ],
        },
        {
          type: "p",
          text: "Non tutte le coppie si possono unire, e alcune richiedono deviazioni sorprendentemente lunghe. Per avere scale sempre risolvibili e senza fine, gioca a [Scala di parole su GameLake](/it/giochi/scala-di-parole/): ha i livelli Facile, Medio e Difficile e una nuova scala Ogni giorno. Sei alle prime armi? Parti da [come si gioca a scala di parole](/it/guide/come-si-gioca-a-scala-di-parole/), poi passa ai [consigli per la scala di parole](/it/guide/come-risolvere-scala-di-parole/). Se ti piace questo tipo di puzzle, prova anche a [trovare parole con le lettere](/it/guide/come-trovare-parole-con-le-lettere/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è un esempio di scala di parole?",
      "ORO → TRE: ORO, ORE, TRE. Ogni passo cambia una lettera e forma una parola vera, e la scala finisce sulla parola di arrivo.",
    ],
    [
      "Una scala di parole può avere più di una soluzione?",
      "Sì. Molti puzzle hanno diverse soluzioni minime. Qualsiasi scala che rispetta le regole e usa lo stesso numero di passi è corretta.",
    ],
    [
      "Quali sono le scale di parole adatte ai bambini?",
      "Le scale da tre lettere con parole familiari. Quelle del Livello 1 di questa pagina richiedono due o tre passi e usano parole che i bambini già conoscono.",
    ],
    [
      "Come controllo la soluzione di una scala di parole?",
      "Verifica che ogni parola sia vera, che ognuna differisca da quella sopra in una sola lettera e che le altre lettere restino negli stessi posti.",
    ],
    [
      "Dove posso giocare a scala di parole online?",
      "La Scala di parole di GameLake è gratis nel browser, con tre livelli, una scala Ogni giorno e sfide contro gli amici.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-tips", "how-to-unscramble-words", "word-search-for-kids"],
};

export default article;
