import type { TranslatedArticle } from "../types";

export const START_POSITION = [
  "Ra1",
  "Nb1",
  "Bc1",
  "Qd1",
  "Ke1",
  "Bf1",
  "Ng1",
  "Rh1",
  ..."abcdefgh".split("").map((f) => `P${f}2`),
  "ra8",
  "nb8",
  "bc8",
  "qd8",
  "ke8",
  "bf8",
  "ng8",
  "rh8",
  ..."abcdefgh".split("").map((f) => `p${f}7`),
];

const article: TranslatedArticle = {
  source: "how-to-set-up-a-chess-board",
  slug: "come-si-dispone-la-scacchiera",
  game: "chess",
  title: "Come si dispone la scacchiera: guida passo passo con diagrammi",
  seoTitle: "Come si dispone la scacchiera, passo passo | GameLake",
  description:
    "Gira la scacchiera con una casa chiara a destra, torri negli angoli, donna sul suo colore. Poi chi muove per primo e quante case ci sono.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Metti la scacchiera in modo che ogni giocatore abbia una **casa chiara nell'angolo in basso a destra**. Riempi la seconda traversa con i pedoni. Sulla prima fila metti le torri negli angoli, poi i cavalli, poi gli alfieri, e la **donna sulla casa del suo colore** (donna bianca sulla casa chiara, donna nera sulla casa scura), con il re sull'ultima casa. Il Bianco muove sempre per primo.",
  sections: [
    {
      heading: "Passo 1: gira la scacchiera nel verso giusto",
      blocks: [
        {
          type: "p",
          text: "La scacchiera ha 8 traverse e 8 colonne di case chiare e scure alternate. Prima di mettere i pezzi, giràla in modo che ogni giocatore abbia una **casa chiara nell'angolo alla sua destra**. Il trucco per ricordarlo è: \"chiara a destra\".",
        },
        {
          type: "p",
          text: "È l'errore più comune quando si prepara la scacchiera, e conta: con la scacchiera girata male, re e donne finiscono sulle case sbagliate e ogni apertura che impari ti sembrerà storta.",
        },
      ],
    },
    {
      heading: "Passo 2: allinea i pedoni",
      blocks: [
        {
          type: "p",
          text: "Ogni giocatore ha otto pedoni. Mettili sulla seconda fila a partire da te: la **seconda traversa** per il Bianco e la settima per il Nero (contando dal lato del Bianco). I pedoni formano un muro davanti ai pezzi più importanti.",
        },
      ],
    },
    {
      heading: "Passo 3: sistema la prima fila",
      blocks: [
        {
          type: "p",
          text: "La prima fila è uguale per entrambi i giocatori, partendo da ogni angolo verso il centro:",
        },
        {
          type: "ol",
          items: [
            "Le **torri** vanno nei due angoli.",
            "I **cavalli** vanno accanto alle torri.",
            "Gli **alfieri** vanno accanto ai cavalli. Ne avrai uno su una casa chiara e uno su una casa scura.",
            "La **donna** va su una delle due case centrali: quella dello stesso colore. La donna bianca parte da una casa chiara, la donna nera da una casa scura. Ricorda: \"la donna sul suo colore\".",
            "Il **re** occupa l'ultima casa libera, accanto alla donna.",
          ],
        },
        {
          type: "p",
          text: "Se hai fatto tutto bene, i due re si fronteggiano sulla stessa colonna, e così le due donne.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: START_POSITION },
          alt: "Posizione iniziale degli scacchi. Il Bianco sulle traverse 1 e 2: torri in a1 e h1, cavalli in b1 e g1, alfieri in c1 e f1, donna in d1, re in e1, pedoni sulla traversa 2. Il Nero è speculare sulle traverse 8 e 7, con la donna in d8 e il re in e8.",
          caption:
            "La posizione iniziale. La donna bianca è in d1 (casa chiara), quella nera in d8 (casa scura). I re si fronteggiano sulla colonna e.",
        },
      ],
    },
    {
      heading: "Dove parte ogni pezzo (scheda rapida)",
      blocks: [
        {
          type: "p",
          text: "Chi gioca a scacchi indica le case con una lettera per la colonna (da a a h, a partire dalla sinistra del Bianco) e un numero per la traversa (da 1 a 8, dal lato del Bianco). Con questo sistema, la disposizione è:",
        },
        {
          type: "table",
          head: ["Pezzo", "Per lato", "Il Bianco parte da", "Il Nero parte da"],
          rows: [
            ["Re", "1", "e1", "e8"],
            ["Donna", "1", "d1", "d8"],
            ["Torri", "2", "a1, h1", "a8, h8"],
            ["Alfieri", "2", "c1, f1", "c8, f8"],
            ["Cavalli", "2", "b1, g1", "b8, g8"],
            ["Pedoni", "8", "da a2 a h2", "da a7 a h7"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ra1", "Nb1", "Bc1", "Qd1", "Ke1", "Bf1", "Ng1", "Rh1"],
            ranks: [1],
            highlight: ["d1", "h1"],
          },
          alt: "La prima traversa del Bianco da a1 a h1: torre, cavallo, alfiere, donna, re, alfiere, cavallo, torre. La casa della donna, d1, e l'angolo h1 sono evidenziati: entrambe sono case chiare.",
          caption:
            "La prima fila del Bianco. Due controlli da fare: h1 (l'angolo di destra) è chiara e la donna sta su una casa chiara.",
        },
      ],
    },
    {
      heading: "Chi muove per primo a scacchi?",
      blocks: [
        {
          type: "p",
          text: "**Il Bianco muove sempre per primo.** Poi i giocatori si alternano, una mossa a testa. In una partita tra amici puoi tirare una monetina oppure nascondere un pedone in ogni mano per decidere chi gioca con il Bianco, poi scambiare i colori alla partita dopo. Nei tornei decidono gli organizzatori, che cercano di dare a tutti un numero equo di partite con il Bianco.",
        },
        {
          type: "p",
          text: "Muovere per primi è un piccolo vantaggio, ed è per questo che in una serie di partite i giocatori alternano i colori.",
        },
      ],
    },
    {
      heading: "Quante case e quanti pezzi ci sono?",
      blocks: [
        {
          type: "ul",
          items: [
            "**64 case:** 8 file da 8, con 32 case chiare e 32 scure.",
            "**32 pezzi:** 16 per giocatore, cioè 1 re, 1 donna, 2 torri, 2 alfieri, 2 cavalli e 8 pedoni.",
            "**204 quadrati** è la risposta alla versione indovinello della domanda. Se conti tutti i quadrati di ogni dimensione che trovi sulla scacchiera (64 da 1×1, 49 da 2×2, e così via fino all'unico 8×8), ottieni 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204.",
          ],
        },
      ],
    },
    {
      heading: "Lista di controllo rapida",
      blocks: [
        {
          type: "ul",
          items: [
            "Casa chiara nell'angolo alla tua destra.",
            "Pedoni sulla seconda traversa.",
            "Torre, cavallo, alfiere da ogni angolo verso il centro.",
            "Donna sul suo colore, re accanto a lei.",
            "Re di fronte a re, donna di fronte a donna.",
            "Tocca al Bianco.",
          ],
        },
        {
          type: "p",
          text: "Quando i pezzi sono a posto, il passo successivo è imparare [come si muove ogni pezzo degli scacchi](/it/guide/come-si-muovono-i-pezzi-scacchi/). Se invece vuoi solo giocare, su GameLake la scacchiera è già pronta: puoi iniziare una partita contro la tartaruga Hops in modalità Facile, Medio o Difficile, oppure sfidare un amico sullo stesso schermo.",
        },
      ],
    },
  ],
  faq: [
    [
      "In che verso si mette la scacchiera?",
      "Giràla in modo che ogni giocatore abbia una casa chiara nell'angolo in basso a destra. La regola è \"chiara a destra\".",
    ],
    [
      "La donna va a sinistra o a destra del re?",
      "Dipende dal colore. La donna parte sempre dalla casa del suo colore: la donna bianca sulla casa chiara d1, alla sinistra del re vista dal Bianco; la donna nera sulla casa scura d8, alla destra del re vista dal Nero.",
    ],
    [
      "Chi muove per primo a scacchi, il Bianco o il Nero?",
      "Il Bianco muove sempre per primo. Di solito i giocatori scambiano i colori dopo ogni partita.",
    ],
    [
      "Quante case ha una scacchiera?",
      "64 case, 32 chiare e 32 scure. Se conti i quadrati di ogni dimensione (2×2, 3×3 e così via), sono 204.",
    ],
    [
      "Quanti pezzi ci sono a scacchi?",
      "32 in totale, 16 per giocatore: 8 pedoni, 2 torri, 2 cavalli, 2 alfieri, 1 donna e 1 re.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
