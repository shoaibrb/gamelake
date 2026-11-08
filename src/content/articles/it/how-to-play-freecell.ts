import type { TranslatedArticle, CardsDiagram } from "../types";

/** Classic deal #1, column by column from the back card to the front one (checked with the game engine). */
const DEAL_1 = [
  ["J♦", "K♦", "2♠", "4♣", "3♠", "6♦", "6♠"],
  ["2♦", "K♣", "K♠", "5♣", "10♦", "8♠", "9♣"],
  ["9♥", "9♠", "9♦", "10♠", "4♠", "8♦", "2♥"],
  ["J♣", "5♠", "Q♦", "Q♥", "10♥", "Q♠", "6♥"],
  ["5♦", "A♦", "J♠", "4♥", "8♥", "6♣"],
  ["7♥", "Q♣", "A♠", "A♣", "2♣", "3♦"],
  ["7♣", "K♥", "A♥", "4♦", "J♥", "8♣"],
  ["5♥", "3♥", "3♣", "7♠", "7♦", "10♣"],
];

const table: Pick<CardsDiagram, "top" | "topLabels"> = {
  top: [
    {},
    {},
    {},
    {},
    { text: "♠" },
    { text: "♥" },
    { text: "♦" },
    { text: "♣" },
  ],
  topLabels: [
    { from: 0, to: 3, text: "Celle libere" },
    { from: 4, to: 7, text: "Fondazioni" },
  ],
};

const article: TranslatedArticle = {
  source: "how-to-play-freecell",
  slug: "regole-freecell",
  game: "freecell",
  title: "Come si gioca a FreeCell: regole e preparazione",
  seoTitle: "Come si gioca a FreeCell: regole | GameLake",
  description:
    "Regole di FreeCell per principianti: 52 carte scoperte in 8 colonne, 4 celle libere, sequenze a colori alterni e semi da portare sulle fondazioni.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "FreeCell è un solitario in cui tutte le 52 carte vengono distribuite **scoperte in otto colonne**. Vinci quando porti tutte le carte su **quattro fondazioni**, una per seme, dall'Asso al Re. Nelle colonne costruisci **in ordine decrescente a colori alterni** e puoi parcheggiare singole carte in **quattro celle libere** mentre riorganizzi. Siccome non c'è nulla di nascosto, quasi ogni mano si può vincere.",
  sections: [
    {
      heading: "Come si prepara FreeCell",
      blocks: [
        {
          type: "ol",
          items: [
            "Prendi un mazzo normale da 52 carte, senza jolly, e mescolalo.",
            "Distribuisci tutte le carte **scoperte** in **otto colonne**, da sinistra a destra, una carta per colonna alla volta. Le prime quattro colonne ricevono **7 carte** e le ultime quattro **6**.",
            "Sovrapponi le carte verso il basso, in modo da poterle leggere tutte.",
            "Lascia spazio sopra le colonne per **quattro celle libere** (a sinistra) e **quattro fondazioni** (a destra). All'inizio sono tutte vuote.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...table,
            columns: DEAL_1.map((up) => ({ up })),
            numbers: true,
          },
          alt: "Mano numero 1 di FreeCell. Quattro celle libere vuote e quattro fondazioni vuote sopra otto colonne di carte scoperte: quattro colonne da sette carte e quattro da sei.",
          caption:
            "Mano classica n. 1: tutte le carte scoperte, 7 carte nelle colonne da 1 a 4 e 6 in quelle da 5 a 8.",
        },
        {
          type: "p",
          text: "Le versioni al computer numerano le mani. La numerazione che conoscono quasi tutti viene dal FreeCell incluso in Windows dal 1995, e GameLake usa gli stessi numeri: la mano n. 1 qui è la stessa mano n. 1 che potresti aver giocato lì.",
        },
      ],
    },
    {
      heading: "Le regole",
      blocks: [
        {
          type: "table",
          head: ["Dove", "Cosa puoi fare"],
          rows: [
            [
              "Colonne",
              "Sposta l'ultima carta di una colonna su una carta di **valore immediatamente superiore** e di **colore opposto**: un 7 nero su un 8 rosso.",
            ],
            [
              "Celle libere",
              "Metti **una carta qualsiasi** in una cella libera vuota. Ogni cella contiene una sola carta e puoi rigiocarla ogni volta che trova posto da qualche parte.",
            ],
            [
              "Colonne vuote",
              "In una colonna vuota può andare **qualsiasi carta**, non solo un Re.",
            ],
            [
              "Fondazioni",
              "Ognuna parte dal suo Asso, poi costruisci lo stesso seme fino al Re. Riempi tutte e quattro per vincere.",
            ],
          ],
          caption:
            "Si possono spostare solo l'ultima carta (quella in basso) di ogni colonna e le carte nelle celle libere.",
        },
        {
          type: "h3",
          text: "Spostare più carte alla volta",
        },
        {
          type: "p",
          text: "A rigore, si sposta una carta alla volta. Ma se una colonna finisce con una sequenza ordinata (come 9♠ 8♥ 7♣), puoi spostarla in un colpo solo, purché tu abbia abbastanza spazio libero per averlo fatto carta per carta. La maggior parte delle versioni al computer, GameLake compreso, lo fa al posto tuo. Il limite è **(celle libere + 1) × 2 per ogni colonna vuota**:",
        },
        {
          type: "table",
          head: [
            "Celle libere vuote",
            "Nessuna colonna vuota",
            "1 colonna vuota",
            "2 colonne vuote",
          ],
          rows: [
            ["0", "1 carta", "2 carte", "4 carte"],
            ["1", "2 carte", "4 carte", "8 carte"],
            ["2", "3 carte", "6 carte", "12 carte"],
            ["3", "4 carte", "8 carte", "16 carte"],
            ["4", "5 carte", "10 carte", "20 carte"],
          ],
          caption:
            "La sequenza più lunga che puoi spostare su un'altra carta. Se la sposti in una colonna vuota, quella colonna non conta più come vuota, quindi il limite si dimezza.",
        },
      ],
    },
    {
      heading: "Le prime mosse nella mano n. 1",
      blocks: [
        {
          type: "p",
          text: "Guarda la colonna 6: finisce con 3♦ e 2♣, e subito sotto ci sono **due Assi**. Due mosse bastano per liberarli entrambi:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...table,
            columns: DEAL_1.map((up) => ({ up })),
            ring: ["c5.2", "c5.3"],
            arrows: [
              ["c5", "t3"],
              ["c5.4", "t2"],
            ],
            numbers: true,
          },
          alt: "Di nuovo la mano numero 1. Le frecce spostano il 3 di quadri e il 2 di fiori dalla colonna 6 in due celle libere. L'Asso di picche e l'Asso di fiori sotto di loro sono cerchiati in verde lime.",
          caption:
            "3♦ e 2♣ vanno nelle celle libere e scoprono l'A♣ e, sotto, l'A♠.",
        },
        {
          type: "ol",
          items: [
            "Metti il **3♦** in una cella libera. Per ora nient'altro può accoglierlo: gli serve un 4 nero, ma sono entrambi sepolti.",
            "Metti il **2♣** in una seconda cella libera. Ora l'**A♣** è libero e va sulla sua fondazione.",
            "Il **2♣** lo segue dalla cella libera, e anche l'**A♠** che c'era sotto va a casa.",
          ],
        },
        {
          type: "p",
          text: "Due mosse, tre carte sulle fondazioni e una sola cella libera ancora occupata (il 3♦). Su GameLake le ultime tre avvengono da sole, perché le carte che non servono più sul tavolo vanno automaticamente sulle fondazioni. Il risolutore di GameLake apre questa mano con esattamente le stesse due mosse.",
        },
      ],
    },
    {
      heading: "Da dove viene FreeCell",
      blocks: [
        {
          type: "p",
          text: "FreeCell nasce da un solitario più vecchio, il **Baker's Game**, in cui le colonne si costruiscono per seme invece che a colori alterni. Paul Alfille cambiò questa regola e scrisse la prima versione al computer nel 1978 sul sistema PLATO dell'Università dell'Illinois. Diventò famosissimo quando Microsoft lo inserì in Windows.",
        },
      ],
    },
    {
      heading: "Giocare a FreeCell su GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "**Livelli:** Facile, Medio e Difficile pescano da un insieme di mani classiche che un risolutore ha classificato per difficoltà. La sfida Ogni giorno è una mano di livello Medio, uguale per tutti quel giorno.",
            "**Tocca per muovere:** tocca una carta e va nel posto migliore: sulla fondazione se può, poi su una colonna, poi in una colonna vuota, poi in una cella libera. Puoi anche trascinare le carte.",
            "**Fondazioni automatiche:** Assi e 2 volano su da soli, e lo stesso vale per ogni carta quando le due carte di colore opposto di valore inferiore sono già sulle fondazioni, perché nessuna carta potrebbe più averne bisogno come appoggio.",
            "**Annulla e Insegnami:** annulla fino a 60 mosse, oppure lascia che Hops evidenzi una buona mossa e ti spieghi perché, per esempio quale carta bassa libera.",
          ],
        },
        {
          type: "p",
          text: "Quando le regole ti sono chiare, la [strategia di FreeCell](/it/guide/strategia-freecell/) ti mostra come pianificare un'intera partita. Sei nuovo ai solitari con le carte? [Come si gioca a Solitario](/it/guide/come-si-gioca-a-solitario/) spiega il gioco classico.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si prepara FreeCell?",
      "Mescola un mazzo e distribuisci tutte le carte scoperte in otto colonne: 7 carte in ognuna delle prime quattro, 6 in ognuna delle ultime quattro. Lascia spazio sopra per quattro celle libere e quattro fondazioni.",
    ],
    [
      "A cosa servono le celle libere?",
      "Ogni cella libera può contenere una singola carta qualsiasi finché vuoi. Ti danno spazio per togliere di mezzo le carte, ma si riempiono in fretta, quindi usale con parsimonia.",
    ],
    [
      "A FreeCell si può mettere qualsiasi carta in una colonna vuota?",
      "Sì. A differenza del Solitario classico, in una colonna vuota può andare qualsiasi carta o sequenza ordinata.",
    ],
    [
      "Quante carte si possono spostare insieme a FreeCell?",
      "Tante quante ne potresti spostare una alla volta con lo spazio che hai: (celle libere vuote + 1), raddoppiate per ogni colonna vuota. Con 4 celle libere e nessuna colonna vuota sono 5 carte.",
    ],
    [
      "Qual è la differenza tra FreeCell e Solitario?",
      "A FreeCell tutte le carte sono scoperte fin dall'inizio, non c'è il mazzo da cui pescare e hai quattro celle libere. Il Solitario classico (Klondike) tiene coperta la maggior parte delle carte e aggiunge un mazzo da cui pescare, quindi c'è più fortuna.",
    ],
  ],
  related: [
    "freecell-strategy",
    "how-to-play-solitaire",
    "how-to-play-spider-solitaire",
  ],
};

export default article;
