import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  slug: "punteggi-farkle",
  source: "farkle-scoring",
  game: "farkle",
  title: "Punteggi del Farkle: quanto vale ogni lancio",
  seoTitle: "Punteggi del Farkle: tabella completa | GameLake",
  description:
    "La tabella dei punteggi del Farkle: 1 e 5, tris, poker e oltre, scala, tre coppie e due tris, con esempi pratici e le varianti più comuni.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Nel Farkle **ogni 1 vale 100** e **ogni 5 vale 50**. Un **tris** vale il numero del dado × 100 (tre 4 = 400), tranne **tre 1, che valgono 1.000**. Quattro, cinque e sei dadi uguali valgono **1.000, 2.000 e 3.000**. Una **scala (1–6)**, **tre coppie** o **quattro dadi uguali più una coppia** valgono **1.500**, mentre **due tris** valgono **2.500**. I 2, i 3, i 4 e i 6 da soli non fanno punti.",
  sections: [
    {
      heading: "La tabella completa dei punteggi del Farkle",
      blocks: [
        {
          type: "table",
          head: ["Combinazione", "Esempio", "Punti"],
          rows: [
            ["Un 1", "1", "100"],
            ["Un 5", "5", "50"],
            ["Tre 1", "1 1 1", "1.000"],
            ["Tre 2", "2 2 2", "200"],
            ["Tre 3", "3 3 3", "300"],
            ["Tre 4", "4 4 4", "400"],
            ["Tre 5", "5 5 5", "500"],
            ["Tre 6", "6 6 6", "600"],
            ["Quattro dadi uguali", "4 4 4 4", "1.000"],
            ["Cinque dadi uguali", "6 6 6 6 6", "2.000"],
            ["Sei dadi uguali", "2 2 2 2 2 2", "3.000"],
            ["Scala", "1 2 3 4 5 6", "1.500"],
            ["Tre coppie", "2 2 4 4 6 6", "1.500"],
            ["Quattro dadi uguali + una coppia", "3 3 3 3 5 5", "1.500"],
            ["Due tris", "2 2 2 5 5 5", "2.500"],
          ],
          caption: "Il punteggio moderno del Farkle, quello usato su GameLake. Le combinazioni devono uscire in un solo lancio.",
        },
      ],
    },
    {
      heading: "I dadi singoli: 1 e 5",
      blocks: [
        {
          type: "p",
          text: "I 1 e i 5 sono gli unici dadi che fanno punti da soli. Per questo contano così tanto: quasi ogni lancio che non è un Farkle contiene un 1 o un 5. Un lancio di 1, 5, 5, 3, 4, 6 vale **200** se tieni tutti e tre (100 + 50 + 50), ma non sei obbligato a tenerli tutti.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Tieni tutto", dice: [1, 5, 5, 3, 4, 6], keep: [0, 1, 2], pts: "200" },
              { label: "Tieni solo l'1", dice: [1, 5, 5, 3, 4, 6], keep: [0], pts: "100" },
            ],
          },
          alt: "Due righe con lo stesso lancio: 1, 5, 5, 3, 4, 6. Nella prima riga l'1 e i due 5 sono cerchiati, 200 punti. Nella seconda è cerchiato solo l'1, 100 punti.",
          caption: "Tieni tutto per 200 e rilancia tre dadi, oppure tieni solo l'1 per 100 e rilancia cinque dadi.",
        },
      ],
    },
    {
      heading: "Tris e combinazioni più grandi",
      blocks: [
        {
          type: "p",
          text: "Un tris vale il numero del dado × 100: tre 6 fanno 600 e tre 2 fanno 200. Tre 1 fanno eccezione e valgono **1.000**. Quattro, cinque e sei dadi uguali valgono **1.000, 2.000 e 3.000** fissi nelle regole moderne più diffuse, qualunque sia il numero.",
        },
        {
          type: "p",
          text: "Dallo stesso lancio puoi segnare insieme un tris e dei dadi singoli: 4, 4, 4, 1, 5, 2 fa 400 + 100 + 50 = **550**, e ti resta un dado (il 2) da rilanciare.",
        },
      ],
    },
    {
      heading: "Le combinazioni da sei dadi",
      blocks: [
        {
          type: "p",
          text: "Quattro combinazioni richiedono tutti e sei i dadi in un solo lancio, e valgono parecchio:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Scala", dice: [1, 2, 3, 4, 5, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "Tre coppie", dice: [2, 2, 4, 4, 6, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "4 + coppia", dice: [3, 3, 3, 3, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "Due tris", dice: [2, 2, 2, 5, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "2.500" },
            ],
          },
          alt: "Quattro righe di sei dadi, tutti cerchiati: una scala da 1 a 6 per 1.500, tre coppie 2-2-4-4-6-6 per 1.500, quattro 3 e due 5 per 1.500, e due tris 2-2-2-5-5-5 per 2.500.",
          caption: "Le combinazioni da sei dadi. Dato che segnano tutti e sei i dadi, ognuna ti regala anche i dadi caldi: tiri di nuovo tutti e sei.",
        },
      ],
    },
    {
      heading: "Esempi pratici",
      blocks: [
        {
          type: "table",
          head: ["Lancio", "Miglior punteggio", "Come"],
          rows: [
            ["1 1 1 5 2 3", "1.050", "Tre 1 (1.000) + un 5 (50)"],
            ["5 5 5 5 2 6", "1.000", "Quattro dadi uguali"],
            ["2 3 4 6 6 2", "0", "Farkle: niente fa punti"],
            ["1 1 5 5 3 3", "1.500", "Tre coppie (meglio dei 300 di 1 e 5 singoli)"],
            ["6 6 6 1 1 1", "2.500", "Due tris (meglio di 600 + 1.000)"],
            ["2 2 2 2 1", "1.100", "Quattro dadi uguali (1.000) + un 1 (100)"],
          ],
          caption: "Cerca sempre prima la combinazione più grossa.",
        },
        {
          type: "tip",
          text: "Su GameLake, tocca un dado di un tris e l'intero tris viene scelto per te, e il ? accanto al totale del turno apre l'elenco completo dei punteggi.",
        },
      ],
    },
    {
      heading: "Errori comuni sul punteggio",
      blocks: [
        {
          type: "ul",
          items: [
            "**I tris non si costruiscono tra un lancio e l'altro.** Due 4 adesso e un 4 al lancio dopo non fanno un tris.",
            "**Ogni dado che tieni deve far punti.** Non puoi mettere da parte un 3 per rilanciare meno dadi.",
            "**Un Farkle azzera il turno**, non il totale che hai già in banca.",
            "**I dadi caldi conservano i punti.** Quando tutti e sei i dadi hanno segnato, tiri di nuovo sei dadi sopra ai punti che hai.",
          ],
        },
      ],
    },
    {
      heading: "Le varianti del punteggio",
      blocks: [
        {
          type: "p",
          text: "Il punteggio del Farkle cambia un po' da una famiglia all'altra. Differenze comuni: tre coppie che valgono 750, quattro dadi uguali che valgono il doppio del tris (quattro 4 = 800), cinque e sei dadi uguali che raddoppiano ancora, e una penalità di 1.000 punti per tre Farkle di fila. Qualunque regola scegliate, mettetevi d'accordo prima del primo lancio.",
        },
        {
          type: "p",
          text: "Ora che sai cosa fa punti, leggi [quando rilanciare e quando mettere in banca](/it/guide/strategia-farkle/), controlla le [regole del Farkle](/it/guide/regole-farkle/) oppure [gioca a Farkle](/it/giochi/farkle/) con i punteggi calcolati da noi.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quanto vale un tris nel Farkle?",
      "Il numero del dado × 100: tre 2 valgono 200, tre 6 valgono 600. Tre 1 sono l'eccezione e valgono 1.000.",
    ],
    [
      "Quanto vale una scala nel Farkle?",
      "1.500 punti per 1-2-3-4-5-6 in un solo lancio. Una scala da cinque dadi non fa punti nelle regole più diffuse.",
    ],
    [
      "Quanto valgono tre coppie nel Farkle?",
      "1.500 nelle regole moderne più diffuse, anche se alcune famiglie le contano 750.",
    ],
    [
      "I 2, i 3, i 4 e i 6 fanno punti nel Farkle?",
      "Non da soli. Fanno punti solo dentro un tris o una combinazione più grande, oppure in una combinazione da sei dadi.",
    ],
    [
      "Qual è il punteggio più alto in un solo lancio di Farkle?",
      "Sei dadi uguali per 3.000, seguiti da due tris per 2.500. Con i dadi caldi puoi continuare a tirare e segnare ancora di più in un solo turno.",
    ],
  ],
  related: ["farkle-rules", "farkle-strategy", "how-to-keep-score-in-dominoes"],
};

export default article;
