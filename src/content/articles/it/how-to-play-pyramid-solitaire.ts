import type { TranslatedArticle } from "../types";

const PYRAMID = [
  ["Kh"],
  ["4c", "9s"],
  ["Qd", "7c", "2h"],
  ["5s", "Jd", "8h", "3c"],
  ["10s", "6d", "Ac", "9h", "Ks"],
  ["2s", "7h", "4d", "Qc", "10h", "6c"],
  ["8d", "5c", "Jh", "3d", "9c", "Ah", "Qs"],
];

const article: TranslatedArticle = {
  source: "how-to-play-pyramid-solitaire",
  slug: "regole-solitario-piramide",
  game: "pyramid",
  title: "Come si gioca a Solitario Piramide: regole e preparazione",
  seoTitle: "Regole del Solitario Piramide: come si gioca | GameLake",
  description:
    "Le regole del Solitario Piramide spiegate semplice: le 28 carte, le coppie che fanno 13, i Re, il mazzo e gli scarti, i giri e come si vince.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Nel Solitario Piramide disponi **28 carte scoperte in una piramide di sette file** e cerchi di svuotarla togliendo **coppie di carte libere che sommano 13**. L'Asso vale 1, il Fante 11 e la Donna 12, quindi le coppie sono A+Q, 2+J, 3+10, 4+9, 5+8 e 6+7, mentre un **Re (13) si toglie da solo**. Le altre 24 carte formano il mazzo, che giri una alla volta per trovare nuovi compagni. Elimina tutte le 28 carte della piramide e hai vinto.",
  sections: [
    {
      heading: "La preparazione",
      blocks: [
        {
          type: "p",
          text: "Usa un solo mazzo da 52 carte. Metti **una carta nella fila in alto, due in quella sotto, poi tre**, e così via fino a **sette nella fila in basso**: in tutto 28 carte, tutte scoperte. Ogni fila si sovrappone a quella sopra, quindi ogni carta è coperta a metà dalle due carte della fila sotto. Le **24 carte rimaste** vanno coperte, a formare il mazzo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 24,
            labels: ["Mazzo", "Scarti"],
          },
          alt: "Una mano di Solitario Piramide: sette file di carte scoperte, da un solo Re in alto a sette carte in basso, con le carte coperte in tono più scuro. Sotto la piramide, un mazzo coperto e uno spazio vuoto per gli scarti.",
          caption: "La distribuzione: 28 carte in sette file. All'inizio solo la fila in basso è libera (in evidenza); le carte più scure sono coperte.",
        },
      ],
    },
    {
      heading: "Valore delle carte e coppie che fanno 13",
      blocks: [
        {
          type: "table",
          head: ["Carta", "Valore", "Si abbina con"],
          rows: [
            ["Asso", "1", "Donna"],
            ["2", "2", "Fante"],
            ["3", "3", "10"],
            ["4", "4", "9"],
            ["5", "5", "8"],
            ["6", "6", "7"],
            ["Re", "13", "Si toglie da solo"],
          ],
          caption: "I semi non contano: qualsiasi 5 va bene con qualsiasi 8.",
        },
        {
          type: "tip",
          text: "Un trucco per ricordarlo: il compagno di ogni carta è 13 meno il suo valore. E il Re non ha bisogno di nessuno.",
        },
      ],
    },
    {
      heading: "Quali carte puoi usare?",
      blocks: [
        {
          type: "p",
          text: "Una carta della piramide è **libera** (cioè giocabile) quando non ha nessuna carta sopra, ovvero quando le due carte sotto di lei, nella fila successiva, sono state tolte. All'inizio sono libere solo le sette carte della fila in basso. Ogni coppia che elimini può liberare una o due carte sopra.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 23,
            waste: "2c",
            labels: ["Mazzo", "Scarti"],
            ring: ["8d", "5c", "Ah", "Qs", "Jh", "2c"],
            pairs: [
              ["8d", "5c"],
              ["Ah", "Qs"],
              ["Jh", "2c"],
            ],
          },
          alt: "La stessa piramide con tre coppie unite da linee tratteggiate color lime: l'8 e il 5 in basso a sinistra, l'Asso e la Donna in basso a destra, e il Fante di cuori della fila in basso con il 2 di fiori sugli scarti.",
          caption: "Tre coppie pronte: 8 + 5, Asso + Donna, e il Fante con il 2 appena girato sugli scarti.",
        },
      ],
    },
    {
      heading: "Il mazzo e gli scarti",
      blocks: [
        {
          type: "p",
          text: "Quando ti serve una carta nuova, gira la carta in cima al mazzo e mettila scoperta sul **mucchio degli scarti**. La carta in cima agli scarti è sempre disponibile: abbinala a una carta libera della piramide, oppure toglila da sola se è un Re.",
        },
        {
          type: "p",
          text: "Quando il mazzo finisce, puoi capovolgere gli scarti per formare un nuovo mazzo e ripassarlo. Quante volte dipende dalle regole: il Piramide classico spesso concede solo uno o due giri. Su GameLake, **Facile** ti lascia ripassare quante volte vuoi, **Medio** e **Ogni giorno** concedono altri due giri, e **Difficile** un giro in più.",
        },
      ],
    },
    {
      heading: "Come si vince",
      blocks: [
        {
          type: "p",
          text: "Vinci quando **tutte le 28 carte della piramide sono sparite**. Le carte che restano nel mazzo o negli scarti non contano. Se finisci i giri del mazzo e nella piramide c'è ancora qualche carta, la partita è persa.",
        },
        {
          type: "p",
          text: "Moltissime distribuzioni casuali del Piramide non si possono vincere in nessun modo, ed è per questo che il gioco ha fama di essere difficile. Ogni partita su GameLake è stata **verificata da un risolutore** con le regole del suo livello, quindi si può sempre sgombrare con le mosse giuste.",
        },
      ],
    },
    {
      heading: "Una prima partita, passo dopo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Togli subito i **Re** che sono liberi. Non costano nulla.",
            "Cerca nella fila in basso le **coppie dentro la piramide**: sono le mosse più preziose.",
            "Gira una carta dal mazzo. Se fa coppia con una carta libera, prendila; altrimenti continua a girare.",
            "Dopo ogni coppia, guarda cosa si è **liberato**: una carta nuova potrebbe far coppia con qualcosa che era già libero.",
            "Quando il mazzo è finito, capovolgi gli scarti e riparti, finché i giri a disposizione lo permettono.",
          ],
        },
        {
          type: "p",
          text: "Vuoi passare alla tattica? La nostra [guida alla strategia del Solitario Piramide](/it/guide/strategia-solitario-piramide/) spiega quale coppia prendere per prima e come evitare di bloccarti. Oppure [gioca a Solitario Piramide](/it/giochi/solitario-piramide/) subito e premi **Insegnami** ogni volta che sei in difficoltà.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quali carte fanno 13 nel Solitario Piramide?",
      "Asso + Donna, 2 + Fante, 3 + 10, 4 + 9, 5 + 8 e 6 + 7. Un Re vale 13 da solo e si toglie da solo.",
    ],
    [
      "Quante carte ci sono nella piramide?",
      "28, in sette file: da una carta in alto a sette in basso. Le altre 24 carte formano il mazzo.",
    ],
    [
      "Si può abbinare una carta con quella che sta coprendo?",
      "No. Entrambe le carte devono essere libere nello stesso momento, e una carta è libera solo quando le due carte sotto di lei sono sparite.",
    ],
    [
      "Quante volte si può ripassare il mazzo nel Solitario Piramide?",
      "Dipende dalle regole. Nelle partite classiche si concedono da uno a tre giri. Su GameLake, Facile è illimitato, Medio e Ogni giorno concedono altri due giri, e Difficile uno.",
    ],
    [
      "Il Solitario Piramide è difficile da vincere?",
      "Con distribuzioni casuali, la maggior parte delle partite non si può vincere. GameLake propone solo partite che un risolutore ha dimostrato di poter sgombrare, quindi ogni partita è vincibile.",
    ],
  ],
  related: ["pyramid-solitaire-strategy", "how-to-play-solitaire", "how-to-win-solitaire", "how-to-play-freecell"],
};

export default article;
