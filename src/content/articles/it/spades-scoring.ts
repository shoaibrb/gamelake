import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-scoring",
  slug: "punteggio-picche",
  game: "spades",
  title: "Punteggio a Spades: dichiarazioni, bag e Nil",
  seoTitle: "Punteggio a Spades: dichiarazioni, bag e Nil | GameLake",
  description:
    "Come si conta a Spades: 10 punti per presa dichiarata, 1 punto per bag, penalità di 100 punti, Nil e Blind Nil, con esempi per ogni caso.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "A Spades, la squadra che fa almeno tante prese quante ne ha dichiarate segna **10 punti per ogni presa dichiarata**, più **1 punto per ogni presa in più** (detta bag). Chi fa meno prese del dichiarato **perde 10 punti per ogni presa dichiarata**. Ogni **10 bag costano 100 punti**. Un **Nil** riuscito vale +100, uno fallito −100; il Blind Nil raddoppia: 200.",
  sections: [
    {
      heading: "Il contratto: le dichiarazioni dei due compagni sommate",
      blocks: [
        {
          type: "p",
          text: "A Spades si segna a squadre, non a giocatori. Prima di giocare, ognuno dichiara quante prese pensa di fare, e le dichiarazioni dei due compagni si sommano nel **contratto** della squadra. Se tu dichiari 4 e il tuo compagno 3, la squadra deve fare almeno 7 prese su 13. Non importa chi le faccia.",
        },
        {
          type: "p",
          text: "L'unica eccezione è la dichiarazione Nil, che si conta a parte (ne parliamo più sotto). Se sei alle prime armi, parti da [come si gioca a Spades](/it/guide/regole-spades/) e poi torna qui.",
        },
      ],
    },
    {
      heading: "Rispettare il contratto",
      blocks: [
        {
          type: "p",
          text: "Se la tua squadra fa **almeno** tante prese quante il contratto, segni **10 punti per ogni presa dichiarata**. Ogni presa oltre il contratto vale **1 punto**. Queste prese in più si chiamano **bag** (o sandbag, o sovraprese) e si contano anche in un totale a parte.",
        },
        {
          type: "table",
          head: ["Contratto", "Prese fatte", "Punti", "Bag aggiunte"],
          rows: [
            ["7", "7", "70", "0"],
            ["7", "9", "72", "2"],
            ["4", "8", "44", "4"],
            ["10", "10", "100", "0"],
          ],
          caption: "Contratto rispettato: 10 punti per presa dichiarata, 1 per ogni presa in più.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            tags: ["dich. 4 → 5", "dich. 2 → 2", "dich. 3 → 4", "dich. 3 → 2"],
          },
          alt: "Il tavolo verde con la dichiarazione di ogni giocatore e le prese fatte, indicate come dichiarate → fatte: tu hai dichiarato 4 e fatto 5, Pip ha dichiarato 2 e fatto 2, Hops ha dichiarato 3 e fatto 4, Shelly ha dichiarato 3 e fatto 2.",
          caption: "La tua squadra ha dichiarato 7 e fatto 9: 70 punti e 2 bag, quindi 72. Pip e Shelly hanno dichiarato 5 e fatto solo 4: −50.",
        },
      ],
    },
    {
      heading: "Mancare il contratto (andare sotto)",
      blocks: [
        {
          type: "p",
          text: "Se la tua squadra fa anche una sola presa in meno del contratto, vai **sotto**: perdi **10 punti per ogni presa dichiarata**. Le prese che hai fatto non valgono nulla e non contano come bag. Dichiari 8 e ne fai 7? La squadra segna **−80**.",
        },
        {
          type: "tip",
          text: "Andare sotto di una presa costa quanto andare sotto di cinque. Quindi, una volta perso il contratto, gioca per far male agli avversari: costringili a fare bag o impediscigli di mantenere il loro contratto.",
        },
      ],
    },
    {
      heading: "Le bag e la penalità di 100 punti",
      blocks: [
        {
          type: "p",
          text: "Ogni bag vale 1 punto, quindi qualche presa in più sembra innocua. Ma le bag si accumulano di mano in mano, e **ogni volta che una squadra arriva a 10 bag perde 100 punti** e il conteggio scende di 10. Sul foglio dei punti, l'ultima cifra del punteggio di una squadra spesso indica le sue bag: 352 vuol dire 350 punti e 2 bag.",
        },
        {
          type: "table",
          head: ["Mano", "Contratto", "Prese", "Punti", "Bag", "Totale"],
          rows: [
            ["1", "6", "9", "+63", "3", "63"],
            ["2", "5", "8", "+53", "6", "116"],
            ["3", "7", "9", "+72", "8", "188"],
            ["4", "4", "7", "+43, −100", "11 → 1", "131"],
          ],
          caption: "Sottodichiarare un po' a ogni mano: le tre bag della mano 4 fanno superare quota 10 e costano 100 punti.",
        },
        {
          type: "p",
          text: "Per questo i giocatori forti **dichiarano con precisione** e, quando il contratto è al sicuro, perdono apposta le prese rimaste. Scaricare le bag sugli avversari (lasciandogli vincere prese che non vogliono) è una vera tattica a fine partita.",
        },
      ],
    },
    {
      heading: "Nil: dichiari zero, fai zero",
      blocks: [
        {
          type: "p",
          text: "Un giocatore può dichiarare **Nil**, cioè promettere di non vincere nessuna presa. Il Nil si conta a parte, e la dichiarazione del compagno diventa l'intero contratto della squadra.",
        },
        {
          type: "ul",
          items: [
            "**Nil riuscito** (chi l'ha dichiarato non ha fatto prese): **+100**.",
            "**Nil fallito** (ha fatto una o più prese): **−100**.",
            "Le prese di chi ha dichiarato Nil **non aiutano** il contratto del compagno: contano come bag per la squadra.",
            "Il contratto del compagno si conta normalmente, rispettato o no, in aggiunta al Nil.",
          ],
        },
        {
          type: "table",
          head: ["Dichiarazioni", "Prese", "Nil", "Contratto", "Totale mano"],
          rows: [
            ["Tu Nil, Hops 5", "Tu 0, Hops 6", "+100", "+51", "+151"],
            ["Tu Nil, Hops 5", "Tu 1, Hops 5", "−100", "+50, +1 bag", "−49"],
            ["Tu Nil, Hops 5", "Tu 0, Hops 4", "+100", "−50", "+50"],
          ],
          caption: "Il Nil e il contratto del compagno si contano separatamente, poi si sommano.",
        },
      ],
    },
    {
      heading: "Blind Nil",
      blocks: [
        {
          type: "p",
          text: "Il **Blind Nil** si dichiara prima di guardare le proprie carte. Vale **+200** se non fai prese e **−200** se ne fai anche una sola. Essendo un bel azzardo, a molti tavoli è permesso solo alla squadra molto in svantaggio; su GameLake è un'opzione che puoi attivare, disponibile quando la tua squadra è sotto di **100 punti o più**.",
        },
      ],
    },
    {
      heading: "Vincere e perdere la partita",
      blocks: [
        {
          type: "ul",
          items: [
            "La prima squadra a raggiungere **500 punti** vince (250 nella partita breve su GameLake).",
            "Se entrambe le squadre superano l'obiettivo nella stessa mano, vince il **punteggio più alto**; in caso di parità esatta si gioca un'altra mano.",
            "Una squadra che scende a **−200** perde subito la partita.",
          ],
        },
        {
          type: "p",
          text: "Vuoi mettere in pratica il punteggio? La nostra [guida a dichiarazioni e strategia di Spades](/it/guide/strategia-picche/) spiega come contare le prese, evitare le bag e mandare sotto gli avversari.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quanto vale una bag a Spades?",
      "Un punto ciascuna. Ma ogni 10 bag accumulate costano 100 punti alla squadra, quindi di solito conviene evitarle.",
    ],
    [
      "Cosa succede quando arrivi a 10 bag a Spades?",
      "La tua squadra perde 100 punti e dal conteggio vengono tolte 10 bag. Le bag oltre le 10 si portano avanti verso la penalità successiva.",
    ],
    [
      "Quanto vale un Nil a Spades?",
      "100 punti se chi l'ha dichiarato non fa prese, meno 100 se ne fa una o più. Il Blind Nil vale 200 in entrambi i casi.",
    ],
    [
      "Le prese di chi dichiara Nil contano per il compagno?",
      "No. Non contano per il contratto del compagno: contano come bag per la squadra.",
    ],
    [
      "Quanto si segna se si va sotto a Spades?",
      "Meno 10 punti per ogni presa dichiarata dalla squadra. Le prese fatte non valgono nulla e non contano come bag.",
    ],
    [
      "Con quanti punti si vince a Spades?",
      "500 punti nella partita standard. Una squadra che scende a −200 perde.",
    ],
  ],
  related: ["how-to-play-spades", "spades-strategy", "how-to-play-hearts"],
};

export default article;
