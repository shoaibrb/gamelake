import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-set-up-backgammon",
  slug: "come-si-prepara-il-backgammon",
  game: "backgammon",
  title: "Come si prepara il backgammon: la disposizione delle pedine",
  seoTitle: "Backgammon: come si prepara la tavola | GameLake",
  description:
    "Preparare il backgammon in quattro passi: 2 pedine sul punto 24, 5 sul 13, 3 sull'8 e 5 sul 6, con immagine e un trucco per ricordarlo.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per preparare il backgammon, ogni giocatore dispone le sue **15 pedine** così, contando i punti dal proprio lato: **2 sul punto 24, 5 sul punto 13, 3 sul punto 8 e 5 sul punto 6**. Le pedine dell'avversario sono lo specchio delle tue. La tua **zona di casa** (punti da 1 a 6) è alla tua destra se muovi in senso antiorario, e i due schieramenti si muovono in direzioni opposte.",
  sections: [
    {
      heading: "La posizione di partenza in un colpo d'occhio",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, ring: [24, 13, 8, 6] },
          alt: "Una tavola di backgammon pronta per iniziare. Le tue pedine verdi stanno su quattro punti evidenziati in lime: 2 sul punto 24, 5 sul punto 13, 3 sul punto 8 e 5 sul punto 6. Le pedine marroni di Hops sono lo specchio e occupano i punti 1, 12, 17 e 19.",
          caption: "Verde (tu): 2 sul 24, 5 sul 13, 3 sull'8, 5 sul 6. Il marrone è l'immagine speculare.",
        },
        {
          type: "table",
          head: ["Punto (dal tuo lato)", "Le tue pedine", "Nome"],
          rows: [
            ["24", "2", "Pedine arretrate (corridori), nel profondo della zona di casa dell'avversario"],
            ["13", "5", "Il punto di mezzo, nella zona esterna dell'avversario"],
            ["8", "3", "Nella tua zona esterna, vicino alla barra"],
            ["6", "5", "Nella tua zona di casa"],
          ],
          caption: "2 + 5 + 3 + 5 = 15 pedine.",
        },
      ],
    },
    {
      heading: "La preparazione, passo dopo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Siediti di fronte all'avversario** con la tavola in mezzo. Decidi in che direzione muoverai: di solito la tua zona di casa è alla tua destra.",
            "**Numera i punti** a mente da 1 (l'angolo di destra, il più vicino a te) a 24 (l'angolo di destra dal lato opposto), girando intorno alla tavola.",
            "**Metti 5 pedine sul tuo punto 6**, il sesto punto a partire dal tuo angolo, accanto alla barra.",
            "**Metti 3 pedine sul tuo punto 8**, subito oltre la barra.",
            "**Metti 5 pedine sul tuo punto 13**, l'estremità lontana della tavola, sulla tua sinistra.",
            "**Metti 2 pedine sul tuo punto 24**, l'angolo lontano sulla tua destra.",
            "L'avversario fa lo stesso dal suo lato. Controlla che ogni tua pila sia **esattamente di fronte** a una delle sue.",
          ],
        },
      ],
    },
    {
      heading: "Un trucco per ricordarlo: 2-5-3-5",
      blocks: [
        {
          type: "p",
          text: "Leggi le pile dall'angolo lontano fino a casa: **2, 5, 3, 5** sui punti **24, 13, 8, 6**. Un altro modo per immaginarlo: la metà della tavola più vicina a te contiene **8** delle tue pedine (5 e 3, ai due lati della barra) e la metà lontana ne contiene **7** (5 e 2). Quasi tutti lo imparano a memoria dopo una o due preparazioni.",
        },
        {
          type: "tip",
          text: "Controllo rapido: su una tavola corretta, ognuna delle tue pile sta di fronte a una pila dell'avversario, e le due pile da 5 di ciascun giocatore stanno su lati diversi della tavola.",
        },
      ],
    },
    {
      heading: "In che direzione si muovono le pedine?",
      blocks: [
        {
          type: "p",
          text: "Muovi le tue pedine dal punto 24 giù fino al punto 1, facendo il giro della tavola a ferro di cavallo, e poi le porti fuori. L'avversario si muove in senso opposto. La tua zona di casa può stare a destra o a sinistra, purché i due giocatori siano uno lo specchio dell'altro; su GameLake la tua zona di casa è sempre in basso a destra.",
        },
      ],
    },
    {
      heading: "Errori comuni nella preparazione",
      blocks: [
        {
          type: "ul",
          items: [
            "**Scambiare il 3 con il 5** vicino a casa: sono 5 sul punto 6 e 3 sul punto 8.",
            "**Mettere le pile da 5 dei due giocatori sullo stesso punto**: le pile si guardano da lati opposti della tavola, non condividono mai un punto.",
            "**Direzione sbagliata**: se le tue 2 pedine arretrate sono nella *tua* zona di casa, la tavola è preparata per l'altro verso.",
          ],
        },
        {
          type: "p",
          text: "Su [Backgammon di GameLake](/it/giochi/backgammon/) la tavola si prepara da sola, quindi puoi iniziare a giocare subito. Per le regole leggi [come si gioca a backgammon](/it/guide/regole-backgammon/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quante pedine vanno su ogni punto nel backgammon?",
      "2 sul punto 24, 5 sul punto 13, 3 sul punto 8 e 5 sul punto 6, contando dal tuo lato: 15 in tutto.",
    ],
    [
      "Dove va la zona di casa nel backgammon?",
      "Di solito alla tua destra, la più vicina a te. Può stare anche a sinistra se i due giocatori si dispongono a specchio; l'importante è che tu muova verso di essa.",
    ],
    [
      "I due giocatori preparano la tavola nello stesso modo?",
      "Sì, ciascuno dal proprio lato, così le due posizioni sono speculari e ogni pila sta di fronte a una pila dell'avversario.",
    ],
    [
      "Come si ricorda la disposizione del backgammon?",
      "2-5-3-5 sui punti 24, 13, 8 e 6, leggendo dall'angolo lontano verso la tua zona di casa.",
    ],
  ],
  related: ["how-to-play-backgammon", "backgammon-strategy", "how-to-set-up-a-chess-board", "how-to-set-up-solitaire"],
};

export default article;
