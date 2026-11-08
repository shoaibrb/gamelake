import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-play-backgammon",
  slug: "regole-backgammon",
  game: "backgammon",
  title: "Come si gioca a backgammon: regole per principianti",
  seoTitle: "Come si gioca a backgammon: regole base | GameLake",
  description:
    "Le regole del backgammon passo passo: tavola, mosse con i dadi, doppi, pedine scoperte e catture, la barra, l'uscita, gammon, backgammon e il cubo del raddoppio.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Il backgammon è una corsa per due giocatori: ognuno ha **15 pedine** e le muove lungo la tavola con il lancio di **due dadi**, verso la propria **casa**. Ogni dado è una mossa a parte e i **doppi si giocano quattro volte**. Non puoi fermarti su un punto con **due o più** pedine avversarie, ma se ce n'è **una sola** (una pedina scoperta) la **catturi** e la mandi sulla barra: dovrà rientrare prima che l'avversario muova altro. Quando tutte le tue pedine sono in casa, le **porti fuori**: vince chi esce per primo con tutte e 15.",
  sections: [
    {
      heading: "La tavola e la disposizione iniziale",
      blocks: [
        {
          type: "p",
          text: "La tavola ha **24 triangoli stretti** chiamati punte, divisi in quattro quadranti da sei. La striscia centrale è la **barra**. Ogni giocatore parte con 15 pedine: **2 sulla punta 24, 5 sulla 13, 3 sulla 8 e 5 sulla 6**, contando dal proprio lato. La tua **casa** va dalla punta 1 alla 6.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START },
          alt: "Una tavola di backgammon nella posizione iniziale. Le tue pedine verdi: 2 sulla punta 24, 5 sulla 13, 3 sulla 8 e 5 sulla 6. Le pedine marroni di Hops sono speculari: 2 sulla punta 1, 5 sulla 12, 3 sulla 17 e 5 sulla 19.",
          caption: "La posizione iniziale dal tuo lato: il verde si muove dalla 24 verso la 1, il marrone nel verso opposto.",
        },
        {
          type: "p",
          text: "Stai preparando una tavola vera? La nostra [guida alla preparazione del backgammon](/it/guide/come-si-prepara-il-backgammon/) ti accompagna pedina per pedina.",
        },
      ],
    },
    {
      heading: "Chi comincia",
      blocks: [
        {
          type: "p",
          text: "Ogni giocatore tira **un dado**. Chi fa il numero più alto comincia e gioca **entrambi i numeri usciti** come prima mossa. In caso di parità, si ritira.",
        },
      ],
    },
    {
      heading: "Come si muovono le pedine",
      blocks: [
        {
          type: "ul",
          items: [
            "Ogni dado è **una mossa**: con un 5 e un 3 puoi muovere una pedina di 5 punte e un'altra di 3, oppure una sola pedina prima di 5 e poi di 3 (8 in tutto).",
            "Ti muovi verso la tua casa: dalla punta 24 giù fino alla punta 1.",
            "Una pedina può fermarsi su una **punta vuota**, su una punta **tua** o su una punta con **una sola** pedina avversaria. Non può fermarsi su una punta con **due o più** pedine avversarie.",
            "I **doppi** si giocano quattro volte: doppio 4 vuol dire quattro mosse da 4.",
            "Devi usare **entrambi i dadi** se puoi. Se se ne può giocare uno solo, devi giocare il **più alto**, se possibile.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, dice: [3, 1], arrows: [[8, 5], [6, 5]], ring: [5] },
          alt: "La posizione iniziale con un lancio di 3 e 1. Le frecce mostrano una pedina che va dalla punta 8 alla punta 5 e un'altra dalla punta 6 alla punta 5, evidenziata in lime.",
          caption: "Il miglior 3-1 d'apertura: una pedina 8 → 5 e una 6 → 5. Due pedine su una punta la rendono tua.",
        },
      ],
    },
    {
      heading: "Pedine scoperte, catture e barra",
      blocks: [
        {
          type: "p",
          text: "Una pedina sola su una punta è una **pedina scoperta**. Se l'avversario ci arriva sopra, viene **catturata** e va sulla **barra**. Al turno successivo devi farla rientrare **prima di muovere qualsiasi altra cosa**: rientra nella casa dell'avversario, sulla punta che corrisponde a un dado (un 3 rientra sulla sua punta 3, cioè la tua 22). Se entrambi i dadi indicano punte bloccate, salti il turno.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "backgammon",
            you: { 13: 4, 8: 3, 6: 5, 24: 2, 9: 1 },
            opp: { 1: 2, 12: 5, 17: 3, 19: 4, 15: 1 },
            dice: [6, 4],
            arrows: [[13, 9]],
            warn: [15],
          },
          alt: "A metà partita: hai una pedina sola sulla punta 9, appena arrivata dalla 13. Anche Hops ha una sola pedina marrone, scoperta, sulla punta 15, evidenziata in arancione.",
          caption: "Le pedine scoperte sono a rischio: due pedine su una punta sono al sicuro, una sola può essere catturata e mandata sulla barra.",
        },
      ],
    },
    {
      heading: "L'uscita delle pedine",
      blocks: [
        {
          type: "p",
          text: "Quando **tutte e 15** le tue pedine sono in casa, puoi iniziare a **portarle fuori**: un dado toglie una pedina dalla punta corrispondente (un 4 porta fuori dalla punta 4). Se su quella punta non hai pedine, devi muoverne una da una punta più alta. Se non ce ne sono nemmeno di più alte, puoi portare fuori dalla punta più alta che hai. Se durante l'uscita una tua pedina viene catturata, deve tornare tutta fino a casa prima che tu possa continuare.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 6: 2, 5: 3, 4: 2, 2: 3, 1: 1 }, opp: { 19: 3, 20: 4, 22: 2 }, dice: [5, 3], arrows: [[5, 0], [6, 3]] },
          alt: "Tutte le tue pedine sono in casa, dalla punta 1 alla 6. Con un lancio di 5 e 3, una pedina esce dalla punta 5 e un'altra si sposta dalla punta 6 alla punta 3.",
          caption: "Un 5 porta fuori dalla punta 5. Il 3 potrebbe portare fuori una pedina dalla punta 3; se lì non ne hai, spostane una più in basso.",
        },
      ],
    },
    {
      heading: "Come si vince: partita semplice, gammon e backgammon",
      blocks: [
        {
          type: "table",
          head: ["Risultato", "Quando", "Punti"],
          rows: [
            ["Partita semplice", "Chi perde ha già portato fuori almeno una pedina", "1"],
            ["Gammon", "Chi perde non ha portato fuori nessuna pedina", "2"],
            ["Backgammon", "Chi perde non ha portato fuori nulla e ha ancora una pedina sulla barra o nella casa di chi vince", "3"],
          ],
          caption: "I punti vengono moltiplicati per il valore del cubo del raddoppio.",
        },
      ],
    },
    {
      heading: "Il cubo del raddoppio e i match",
      blocks: [
        {
          type: "p",
          text: "Di solito si gioca un **match** a un numero fissato di punti (su GameLake: 1, 3 o 5). Prima di tirare i dadi, un giocatore può **raddoppiare** la posta con il cubo. L'avversario può **accettare** (la partita vale il doppio e il cubo passa a lui) oppure **rifiutare** (e perde la partita al valore attuale). Quando un giocatore è a un punto dalla vittoria del match, la partita successiva è la **partita Crawford**: in quella partita non si può raddoppiare.",
        },
        {
          type: "p",
          text: "Pronto a giocare? [Backgammon su GameLake](/it/giochi/backgammon/) ti fa sfidare la tartaruga Hops a tre livelli, passare il telefono a un amico o giocare online con i dadi tirati dal server. **Insegnami** ti suggerisce una mossa e ti spiega perché. Poi dai un'occhiata alla nostra [guida alla strategia del backgammon](/it/guide/strategia-backgammon/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quante pedine ha ogni giocatore a backgammon?",
      "Quindici. Partono su quattro punte: 2 sulla tua punta 24, 5 sulla 13, 3 sulla 8 e 5 sulla 6.",
    ],
    [
      "Cosa succede se esce un doppio a backgammon?",
      "Giochi quel numero quattro volte. Doppio 3 vuol dire quattro mosse da 3, che puoi distribuire tra le pedine come vuoi.",
    ],
    [
      "Si può finire su una punta con una sola pedina avversaria?",
      "Sì. Quella pedina è scoperta: se ci arrivi sopra la catturi e va sulla barra.",
    ],
    [
      "E se non puoi muovere a backgammon?",
      "Se non esiste nessuna mossa legale, salti il turno. Se si può giocare un solo dado, devi giocarlo (il più alto, quando possibile).",
    ],
    [
      "Cos'è un gammon a backgammon?",
      "È vincere prima che l'avversario abbia portato fuori anche una sola pedina. Vale 2 punti, mentre un backgammon ne vale 3.",
    ],
    [
      "La tavla è lo stesso gioco del backgammon?",
      "Sì. Tavla è il nome turco e il gioco standard è lo stesso. Nei caffè turchi spesso il cubo del raddoppio non si usa.",
    ],
  ],
  related: ["how-to-set-up-backgammon", "backgammon-strategy", "how-to-play-checkers", "how-to-play-ludo"],
};

export default article;
