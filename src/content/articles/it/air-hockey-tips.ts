import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "air-hockey-tips",
  slug: "trucchi-air-hockey",
  game: "airhockey",
  title: "Trucchi per l'air hockey: come vincere più partite",
  seoTitle: "Trucchi e strategia per l'air hockey | GameLake",
  description:
    "Trucchi per vincere a air hockey: difendi dal punto giusto, controlla il disco prima di tirare, mira al lato libero e usa le sponde per battere il portiere.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per vincere a air hockey, **pensa prima a difendere**: tieni il paddle sulla linea tra il disco e il centro della tua porta, un po' davanti. Poi **controlla il disco prima di tirare** e mira al lato della porta che l'avversario non copre, oppure **fai rimbalzare il disco su una sponda** quando blocca il centro. Tira e torna subito nella tua posizione di difesa.",
  sections: [
    {
      heading: "1. Difendi dal punto giusto",
      blocks: [
        {
          type: "p",
          text: "Nell'air hockey tra amici la maggior parte dei gol arriva da un paddle fuori posizione, non da un tiro imparabile. I bravi giocatori passano quasi tutta la partita in un solo punto: **sulla linea che va dal centro della loro porta al disco**, a una o due lunghezze di paddle dalla porta. Da lì un tiro dritto colpisce il tuo paddle e ti basta scivolare un po' per intercettare un tiro di sponda.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [276, 688],
            hop: [400, 214],
            puck: [372, 270],
            guardLine: true,
            spots: [[276, 688]],
            window: [160, 800],
            maxWidth: 320,
          },
          alt: "Hops sta per tirare da destra. Una linea tratteggiata va dal centro della tua porta alla perla, e la tua ninfea aspetta su quella linea, un po' davanti alla porta.",
          caption:
            "Mentre il disco si muove, scivola in modo da restare sulla linea tra il disco e il centro della tua porta.",
        },
        {
          type: "ul",
          items: [
            "**Muoviti insieme al disco.** Se va verso sinistra, scivola a sinistra: la linea si sposta con lui.",
            "**Non startene sulla linea di porta.** Troppo indietro non hai tempo di reagire; troppo avanti e un tiro di sponda ti passa alle spalle.",
            "**Para, non menare, quando arriva un tiro veloce.** Un paddle fermo nel punto giusto ferma più tiri di una manata alla cieca.",
          ],
        },
      ],
    },
    {
      heading: "2. Controlla il disco, poi tira",
      blocks: [
        {
          type: "p",
          text: "Colpire ogni disco nel momento in cui ti arriva dà l'impressione di fare tanto, ma raramente segna. Un disco che torna veloce dal tuo paddle va dove lo porta il rimbalzo. Meglio **lasciarlo rallentare nella tua metà campo**, poi allinearti dietro di lui e tirare con uno scopo. Nelle regole ufficiali hai sette secondi per rimandarlo di là, che sono più che sufficienti.",
        },
        {
          type: "p",
          text: "Per allinearti, porta il paddle dalla parte opposta del disco rispetto a dove vuoi mandarlo, poi spingi attraverso il disco verso il bersaglio. Il disco prende la velocità e la direzione del tuo paddle: un movimento dritto e rapido dà un tiro dritto e rapido.",
        },
      ],
    },
    {
      heading: "3. Mira al lato libero della porta",
      blocks: [
        {
          type: "p",
          text: "L'avversario non può coprire tutta la porta. Guarda dov'è il suo paddle e tira **dal lato in cui non c'è**. Il tiro dritto è la strada più veloce verso la porta, quindi è la scelta migliore ogni volta che la traiettoria è libera.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [168, 640],
            hop: [318, 112],
            puck: [184, 570],
            shot: { aim: [205, 0], speed: 1300 },
            window: [0, 700],
            maxWidth: 320,
          },
          alt: "Hops difende il lato destro della sua porta. Una linea verde lime punteggiata va dritta dalla perla nella tua metà campo alla parte sinistra della porta di Hops.",
          caption:
            "Tracciato con la fisica del gioco: Hops è a destra, quindi un tiro dritto verso il lato sinistro entra.",
        },
      ],
    },
    {
      heading: "4. Usa i tiri di sponda quando il centro è bloccato",
      blocks: [
        {
          type: "p",
          text: "Quando l'avversario sta proprio davanti alla sua porta, fai rimbalzare il disco su una **sponda laterale**. Arriva alla porta in diagonale e di lato, molto più difficile da parare di un tiro dritto al centro.",
        },
        {
          type: "p",
          text: "Ecco il trucco per mirare: immagina la porta **riflessa dall'altra parte della sponda**, come in uno specchio. Mira a quella porta-specchio e il disco, rimbalzando sulla sponda, entra in quella vera. (Su un tavolo vero la sponda attutisce un po' il rimbalzo, quindi mira un filo oltre il centro della porta-specchio.)",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [232, 640],
            hop: [250, 116],
            puck: [250, 560],
            shot: { aim: [706, 0], speed: 1300 },
            mirror: "right",
            window: [-30, 700],
            maxWidth: 420,
          },
          alt: "Hops blocca il centro della sua porta. Una linea tratteggiata color crema va dalla perla a una copia della porta disegnata oltre la sponda destra. Il percorso punteggiato verde lime della perla colpisce la sponda destra a metà tavolo e rimbalza nella vera porta di Hops, oltre la sua ninfea.",
          caption:
            "Mira all'immagine speculare della porta oltre la sponda: il rimbalzo porta il disco nella porta vera (tracciato con la fisica del gioco).",
        },
        {
          type: "tip",
          text: "I tiri di sponda sono più lenti di quelli dritti perché il disco fa più strada, quindi un buon portiere può leggerli. Alterna i due: qualche tiro di sponda porta l'avversario di lato e poi il tiro dritto si apre.",
        },
      ],
    },
    {
      heading: "5. Non esagerare con l'attacco",
      blocks: [
        {
          type: "p",
          text: "Dopo aver tirato, il disco può tornare subito indietro. Il modo più comune di prendere gol è seguire il proprio tiro fino in fondo al campo e lasciare la porta vuota. **Tira e torna subito indietro** nella tua posizione di difesa prima che il disco rientri.",
        },
        {
          type: "p",
          text: "Non spingere mai il disco verso la tua porta stando davanti a lui. Se è finito dietro il tuo paddle, giraci prima intorno. Molti autogol nascono quando si cerca di raccogliere un disco che sta tra te e la tua porta.",
        },
      ],
    },
    {
      heading: "6. Allenati contro Hops",
      blocks: [
        {
          type: "p",
          text: "L'[Air hockey di GameLake](/it/giochi/air-hockey/) è un buon posto per allenare queste abitudini. Hops gioca in modo diverso a ogni livello:",
        },
        {
          type: "table",
          head: ["Livello", "Come gioca Hops", "Cosa lo batte"],
          rows: [
            [
              "Facile",
              "Lento, sempre un attimo in ritardo, e non legge i tiri di sponda",
              "Tiri costanti al lato libero; qualsiasi tiro di sponda",
            ],
            [
              "Medio",
              "Più rapido, legge un rimbalzo, mira meglio",
              "Tiri controllati e sponde ben mirate",
            ],
            [
              "Difficile",
              "Veloce, legge le sponde e le usa anche lui",
              "Prima una buona difesa, poi tiri dritti alternati a tiri di sponda",
            ],
          ],
          caption:
            "Come gioca la tartaruga Hops a ogni livello dell'Air hockey di GameLake.",
        },
        {
          type: "p",
          text: "Attiva **Insegnami** e mentre giochi Hops ti mostra dove metterti e quale tiro scegliere, dritto o di sponda, con una linea punteggiata per la perla e una frase che spiega il perché. Il gioco rallenta un po' mentre lui ti insegna, e le partite con il coach sono allenamento, quindi non contano per il tuo record.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore strategia a air hockey?",
      "Difendi per primo e tira con controllo. Tieni il paddle sulla linea tra il disco e il centro della tua porta, lascia che il disco rallenti nella tua metà campo, poi tira verso il lato della porta che l'avversario non copre oppure di sponda.",
    ],
    [
      "Come si fa un tiro di sponda a air hockey?",
      "Colpisci il disco contro una sponda laterale in modo che rimbalzi in porta. Per mirare, immagina la porta riflessa dall'altra parte della sponda e mira a quel riflesso: il rimbalzo porta il disco nella porta vera.",
    ],
    [
      "Dove devo tenere il paddle quando difendo?",
      "Sulla linea che va dal centro della tua porta al disco, un po' davanti alla porta. Muoviti insieme al disco per restare su quella linea.",
    ],
    [
      "Come si colpisce il disco più forte?",
      "Spingi attraverso il disco. Il disco prende la velocità del tuo paddle, quindi un movimento rapido e dritto nel mezzo del disco dà un tiro veloce, mentre un tocco leggero lo sposta appena.",
    ],
    [
      "Perché faccio sempre autogol?",
      "Di solito perché il disco è finito dietro il paddle e lo hai spinto da davanti. Quando il disco sta tra te e la tua porta, giraci intorno prima di colpirlo.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-history",
    "brick-breaker-tips",
    "mini-golf-tips",
  ],
};

export default article;
