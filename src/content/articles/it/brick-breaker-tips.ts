import type { TranslatedArticle } from "../types";

/** A wall with one open column: the classic chance to get the pearl above the bricks. */
const gap = [
  "............",
  "aaaaaaaaa.aa",
  "bbbbbbbbb.bb",
  "ccccccccc.cc",
  "ddddddddd.dd",
  "eeeeeeeee.ee",
];

const article: TranslatedArticle = {
  source: "brick-breaker-tips",
  slug: "trucchi-brick-breaker",
  game: "brickbreaker",
  title: "Trucchi Brick Breaker: come mirare e ripulire i livelli in fretta",
  seoTitle: "Trucchi Brick Breaker: mira e vinci i livelli | GameLake",
  description:
    "Trucchi per Rompi mattoni: mira con le estremità della racchetta, passa sopra i mattoni, costruisci combo, usa bene i potenziamenti e chiudi il livello in fretta.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per diventare bravo a Brick Breaker, **mira con la racchetta**: il centro manda la palla dritta verso l'alto, le estremità la mandano di lato con un angolo molto inclinato. Usalo per **aprire un varco e portare la palla sopra i mattoni**, dove ne rompe un sacco da sola. Tieni gli occhi sulla palla e non sui potenziamenti, e conserva i tiri inclinati dalle estremità per gli ultimi mattoni.",
  sections: [
    {
      heading: "1. Mira con la racchetta, non affidarti alla fortuna",
      blocks: [
        {
          type: "p",
          text: "In ogni gioco alla Brick Breaker la palla si guida con la racchetta. Su GameLake, il punto in cui la perla cade sul tronco decide la sua nuova direzione: il centro la manda quasi dritta verso l'alto, a metà strada verso il bordo la fa inclinare appena, e proprio all'estremità si ottiene l'angolo più ripido, circa 62 gradi rispetto alla verticale.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "Il tronco che fa da racchetta con cinque frecce che salgono: dritta dal centro, leggermente inclinata a metà strada e molto inclinata da ciascuna estremità.",
          caption:
            "Il centro del tronco manda la perla dritta in su; le estremità la mandano verso i lati.",
        },
        {
          type: "p",
          text: "Quindi, se vuoi che la palla vada a sinistra, prendila con la parte **sinistra** della racchetta; se vuoi che vada a destra, prendila con la parte **destra**. Muoviti un attimo prima e lascia che la palla cada dove vuoi tu, invece di rincorrerla all'ultimo secondo: finisce quasi sempre con un colpo al centro.",
        },
        {
          type: "tip",
          text: "Fatichi a immaginarlo? Attiva **Insegnami** e Hops disegna tutto per te: dove cadrà la perla, un tronco sbiadito che mostra dove prenderla e la traiettoria verso il mattone che ha scelto. Le partite con aiuto servono per allenarti e non contano in classifica.",
        },
      ],
    },
    {
      heading: "2. Scava un varco e porta la palla sopra i mattoni",
      blocks: [
        {
          type: "p",
          text: "La cosa migliore che può capitare in un livello di Rompi mattoni è che la palla finisca **dietro** il muro. Lassù rimbalza tra il soffitto e il retro dei mattoni, e li rompe uno dopo l'altro senza tornare da te. È anche così che si costruiscono le combo più grosse.",
        },
        {
          type: "p",
          text: "Per arrivarci, scegli una colonna (di solito vicino a una parete laterale, dove è facile mirare) e colpiscila finché non è aperta fino in cima. Poi manda la palla su per quel tunnel con un tiro inclinato dall'estremità della racchetta.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: gap,
            paddle: 200,
            shot: { u: 0.4, seconds: 4 },
            maxWidth: 340,
          },
          alt: "Cinque file di conchiglie con una colonna aperta vicino al lato destro. Una linea tratteggiata sale dal tronco, rimbalza sulla parete destra, passa nella colonna aperta e poi zigzaga lungo la parte alta, con molte conchiglie della fila superiore sbiadite perché rotte.",
          caption:
            "Tracciato con la fisica vera del gioco: un solo tiro lungo la colonna aperta, e la perla si fa strada dietro il muro (le conchiglie sbiadite sono rotte).",
        },
      ],
    },
    {
      heading: "3. Costruisci combo per fare punteggi alti",
      blocks: [
        {
          type: "p",
          text: "I punti si moltiplicano finché la palla continua a rompere mattoni senza toccare la racchetta. Su GameLake ogni mattone aggiunge uno alla combo: dal 4º al 6º mattone il punteggio è ×2, dal 7º al 9º ×3, e dal 13º in poi ogni mattone vale ×5. Un tiro nel tunnel come quello qui sopra vale molto più degli stessi mattoni rotti uno alla volta.",
        },
        {
          type: "ul",
          items: [
            "Rompi i **mattoni duri** (pietra e ghiaccio) durante una combo quando puoi: un blocco di ghiaccio vale 40 punti, quindi con ×5 diventa 200.",
            "**Tre perle** è una macchina da combo. Più perle rompono mattoni mentre la combo sale, e la combo si azzera solo quando una di loro tocca il tronco.",
            "Anche i colpi della **tartaruga laser** contano: ogni mattone che rompe si aggiunge alla combo.",
          ],
        },
      ],
    },
    {
      heading: "4. Usa i potenziamenti, ma non rincorrerli mai",
      blocks: [
        {
          type: "p",
          text: "Perdere una vita costa più di quanto ti dia qualsiasi potenziamento, e perdere una vita spegne anche tutti i potenziamenti che hai. La regola è semplice: **prima la palla**. Vai a prendere una bolla che cade solo quando la palla è in alto e si sta allontanando da te.",
        },
        {
          type: "table",
          head: ["Potenziamento", "Come usarlo al meglio"],
          rows: [
            [
              "Tronco lungo",
              "Rilassati e punta ai tiri inclinati dalle estremità; un tronco più largo perdona le prese in ritardo.",
            ],
            [
              "Tre perle",
              "Mira le perle in più verso un tunnel o i mattoni duri; non cercare di salvarle tutte e tre.",
            ],
            [
              "Perla lenta",
              "Perfetta per gli ultimi mattoni, quando servono prese attente e precise.",
            ],
            [
              "Tronco appiccicoso",
              "Prendi la perla, scivola dove vuoi, poi alza il dito per mandarla esattamente dove miri.",
            ],
            [
              "Tartaruga laser",
              "Metti il tronco sotto una colonna di pietre o ghiaccio e lascia che i colpi la sgretolino.",
            ],
          ],
        },
        {
          type: "p",
          text: "Le conchiglie dorate lasciano sempre cadere un potenziamento, quindi rompile presto: prima arriva il potere, più aiuta durante il livello.",
        },
      ],
    },
    {
      heading: "5. Chiudi in fretta gli ultimi mattoni",
      blocks: [
        {
          type: "p",
          text: "Gli ultimi due o tre mattoni sono quelli che portano via più tempo in un livello. Due abitudini aiutano:",
        },
        {
          type: "ol",
          items: [
            "**Guarda dov'è il mattone, poi mira.** Un mattone vicino a una parete laterale si colpisce più facilmente con un tiro inclinato dall'estremità opposta della racchetta, facendo rimbalzare la palla sulla parete lungo la strada.",
            "**Cambia l'angolo se continui a mancare.** Se la palla fa sempre su e giù lungo lo stesso percorso, prendila con un'altra parte della racchetta. (Se la palla gira a lungo nello stesso giro senza rompere niente, il gioco la inclina un pochino perché non possa girare all'infinito.)",
          ],
        },
      ],
    },
    {
      heading: "6. Mantieni la calma quando accelera",
      blocks: [
        {
          type: "p",
          text: "La palla diventa un po' più veloce a ogni mattone che rompi, quindi ogni livello finisce più in fretta di come è cominciato, e in Difficile si parte più veloci e con un tronco più corto. Tieni la racchetta vicino al centro mentre la palla è in alto, così non sei mai a più di mezzo schermo da dove scenderà. Sul telefono, trascina il pollice in basso sullo schermo: il tronco segue il movimento del dito, così puoi tenere tutta la mano fuori dalla visuale.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si mira a Brick Breaker?",
      "Con la racchetta. Il punto in cui la palla cade su di essa decide l'angolo: il centro la manda quasi dritta verso l'alto e le estremità la mandano di lato fino a circa 62 gradi. Prendila con la parte sinistra per mandarla a sinistra, con la parte destra per mandarla a destra.",
    ],
    [
      "Qual è la migliore strategia a Brick Breaker?",
      "Apri una colonna vicino a una parete laterale e manda la palla su da lì. Quando la palla è sopra i mattoni ne rompe molti da sola e costruisce una combo grossa, mentre tu aspetti che torni giù.",
    ],
    [
      "Come si fa un punteggio alto?",
      "Con combo lunghe. I punti si moltiplicano finché la palla continua a rompere mattoni senza toccare la racchetta, fino a ×5 su GameLake, quindi i tiri nel tunnel e le tre perle fanno molti più punti dei colpi singoli. Finire una partita con vite ancora in mano dà anche un bonus.",
    ],
    [
      "Come evito che la palla vada avanti e indietro sempre nello stesso modo?",
      "Prendila con un'altra parte della racchetta per cambiare l'angolo. Su GameLake la palla non vola mai piatta, e viene inclinata un po' se gira a lungo senza rompere niente.",
    ],
    [
      "Devo prendere sempre i potenziamenti?",
      "No. Solo quando la palla è al sicuro, in alto. Mancare un potenziamento non costa niente, ma perdere la palla costa una vita e spegne tutti i potenziamenti che hai.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-history",
    "bubble-shooter-tips",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
