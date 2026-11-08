import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-strategy",
  slug: "strategia-farkle",
  game: "farkle",
  title: "Strategia Farkle: quando tirare e quando fermarti",
  seoTitle: "Strategia Farkle: quando tirare e quando fermarti | GameLake",
  description:
    "Strategia Farkle con le probabilità vere: quanto è probabile un Farkle con 1-6 dadi, quali dadi tenere, quando fermarti e come giocare l'ultimo giro.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Il cuore della strategia a Farkle è conoscere le probabilità: con **6 dadi un Farkle è probabile solo al 2%**, con 5 dadi circa all'8%, con 4 circa al 16%, con 3 circa al 28%, con **2 dadi al 44%** e con **1 dado al 67%**. Quindi **continua a tirare finché hai 4 dadi o più**, e con 2 o meno **fermati** (metti in banca), a meno che il totale del turno sia ancora basso. Non tenere ogni dado che vale punti: mettere da parte meno dadi (solo un 1 invece di un 1 e un 5) ti lascia più dadi da tirare e turni più sicuri.",
  sections: [
    {
      heading: "Le probabilità di un Farkle",
      blocks: [
        {
          type: "table",
          head: ["Dadi che tiri", "Probabilità di Farkle", "In parole semplici"],
          rows: [
            ["6", "2,3%", "Circa 1 tiro su 43"],
            ["5", "7,7%", "Circa 1 su 13"],
            ["4", "15,7%", "Circa 1 su 6"],
            ["3", "27,8%", "Più di 1 su 4"],
            ["2", "44,4%", "Quasi la metà"],
            ["1", "66,7%", "2 su 3"],
          ],
          caption: "La probabilità che un tiro non contenga nessun dado che vale punti, con il punteggio moderno più diffuso.",
        },
        {
          type: "p",
          text: "Tutto il resto discende da questa tabella. Tirare sei o cinque dadi è quasi gratis, con quattro il rischio è ragionevole, con due o uno è un testa o croce che di solito perdi. Tienila a mente ogni volta che devi decidere.",
        },
      ],
    },
    {
      heading: "Tieni meno dadi, tira più dadi",
      blocks: [
        {
          type: "p",
          text: "A ogni tiro devi mettere da parte almeno un dado che vale punti, ma non sei obbligato a metterli da parte tutti. Spesso la mossa migliore è tenerne **uno solo**: il dado singolo di maggior valore, di solito un 1. Così ti restano più dadi per il tiro successivo, cioè meno probabilità di fare Farkle e più probabilità di ottenere una combinazione grossa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Avido", dice: [1, 5, 2, 3, 6, 6], keep: [0, 1], pts: "150 · ne restano 4" },
              { label: "Meglio", dice: [1, 5, 2, 3, 6, 6], keep: [0], dim: [1], pts: "100 · ne restano 5" },
            ],
          },
          alt: "Lo stesso tiro due volte: 1, 5, 2, 3, 6, 6. Nella riga Avido il 1 e il 5 sono cerchiati, 150 punti con 4 dadi rimasti. Nella riga Meglio è cerchiato solo il 1 e il 5 è attenuato, 100 punti con 5 dadi rimasti.",
          caption: "Tenere il 5 ti dà 50 punti subito, ma ti costringe a tirare 4 dadi (16% di Farkle) invece di 5 (8%).",
        },
        {
          type: "p",
          text: "L'eccezione è quando tenere tutto ti dà i **dadi caldi**: se tutti e sei i dadi fanno punti, mettili tutti da parte e tira di nuovo sei dadi.",
        },
      ],
    },
    {
      heading: "Quando fermarti",
      blocks: [
        {
          type: "p",
          text: "Una regola semplice che funziona bene per la maggior parte dei giocatori:",
        },
        {
          type: "table",
          head: ["Dadi ancora da tirare", "Fermati quando il turno vale almeno…"],
          rows: [
            ["6", "Mai: tira sempre"],
            ["5", "circa 2.000"],
            ["4", "circa 1.000"],
            ["3", "circa 400"],
            ["2", "circa 300"],
            ["1", "circa 300"],
          ],
          caption: "Soglie orientative per fermarti a metà partita.",
        },
        {
          type: "p",
          text: "Sono punti di partenza, non leggi. Più è alto il totale del tuo turno, più hai da perdere, quindi più devi essere prudente. E la situazione del punteggio conta ancora di più, come vedi nelle sezioni seguenti.",
        },
      ],
    },
    {
      heading: "Gioca in base alla classifica",
      blocks: [
        {
          type: "ul",
          items: [
            "**Sei indietro?** Rischia di più. Un 300 sicuro non raggiunge chi ha 3.000 punti più di te: servono turni grossi.",
            "**Sei avanti?** Fermati con turni più piccoli e lascia che siano gli altri a correre rischi per raggiungerti.",
            "**Vicino a 10.000?** Se sei il primo, fermati appena lo superi: tutti gli altri dovranno batterti in un solo turno.",
          ],
        },
      ],
    },
    {
      heading: "L'ultimo giro",
      blocks: [
        {
          type: "p",
          text: "Quando qualcuno raggiunge 10.000, tutti gli altri hanno ancora un turno. In quel turno le soglie di prima non contano più niente: **devi superare chi è in testa**, quindi continua a tirare finché non ci riesci. Fermarti a 800 quando te ne servivano 1.200 equivale esattamente a un Farkle.",
        },
        {
          type: "p",
          text: "Se sei tu in testa, non ti resta che guardare. Per questo, quando sei vicino alla fine, può convenire superare 10.000 con un buon margine prima di fermarti.",
        },
      ],
    },
    {
      heading: "A caccia di dadi caldi",
      blocks: [
        {
          type: "p",
          text: "Con due dadi rimasti le probabilità di Farkle sono brutte, ma se entrambi fanno punti ti ritrovi con tutti e sei i dadi. Con un dado solo, un 1 o un 5 (una probabilità su tre) ottiene lo stesso effetto. All'inizio del turno, con un totale piccolo, questo azzardo può valere la pena. Verso la fine del turno, con 1.500 punti in gioco, quasi mai.",
        },
      ],
    },
    {
      heading: "Allenati con Insegnami",
      blocks: [
        {
          type: "p",
          text: "Attiva **Insegnami** in [Farkle su GameLake](/it/giochi/farkle/) e Hops ti dice quali dadi tenere e se tirare o fermarti, con la probabilità di Farkle ogni volta. Il livello **Difficile** di Hops gioca per vincere: tiene meno dadi per tirarne di più e cambia le sue scelte in base ai dadi rimasti e ai punteggi di tutti, quindi è un ottimo avversario da cui imparare. Per le basi, guarda le [regole di Farkle](/it/guide/regole-farkle/) e la [tabella dei punteggi](/it/guide/punteggi-farkle/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quali sono le probabilità di fare Farkle?",
      "Circa il 2,3% con 6 dadi, 7,7% con 5, 15,7% con 4, 27,8% con 3, 44,4% con 2 e 66,7% con 1.",
    ],
    [
      "Quando conviene smettere di tirare a Farkle?",
      "Di solito quando ti restano 2 o 3 dadi e hai qualche centinaio di punti o più. Con 4 dadi o più, continua a tirare a meno che il turno sia già molto alto.",
    ],
    [
      "Bisogna sempre tenere tutti i dadi che valgono punti?",
      "No. Tenere solo il dado migliore, per esempio un singolo 1, ti lascia più dadi da tirare e abbassa la probabilità di fare Farkle.",
    ],
    [
      "Qual è la migliore strategia a fine partita a Farkle?",
      "Se qualcuno ha raggiunto 10.000, continua a tirare finché non lo superi: qualsiasi cosa in meno ti fa perdere. Se stai per arrivare a 10.000 per primo, prova a superarlo con un certo margine.",
    ],
  ],
  related: ["farkle-rules", "farkle-scoring", "ludo-strategy", "dominoes-strategy"],
};

export default article;
