import type { TranslatedArticle } from "../types";

const before = [
  "........",
  "........",
  "..GGG...",
  "...PP...",
  "..PPPG..",
  "...GP...",
  "....P...",
  "........",
];

const after = [
  "........",
  "........",
  "..GGG...",
  "...GP...",
  "..PPGG..",
  "...GGG..",
  "....P...",
  "........",
];

const pass = [
  "..PPP...",
  ".G.P....",
  "..GG....",
  "...GG...",
  "...GG...",
  "....G...",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-play-reversi",
  slug: "regole-reversi",
  game: "reversi",
  title: "Come si gioca a Reversi: regole per principianti",
  seoTitle: "Come si gioca a Reversi: regole base | GameLake",
  description:
    "Le regole di Reversi spiegate facile: le quattro pedine iniziali, come intrappolare e girare, il passo, la fine della partita e il conteggio, con diagrammi.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Reversi si gioca su una scacchiera 8×8 che parte con **quattro pedine al centro**, due per colore. A turno si posa una pedina in modo da **intrappolare una linea retta** di pedine avversarie tra quella nuova e una delle tue; tutte le pedine intrappolate diventano del tuo colore. Se non puoi intrappolare nulla, passi. Quando nessuno dei due può muovere, vince chi ha **più pedine**.",
  sections: [
    {
      heading: "La scacchiera e la posizione iniziale",
      blocks: [
        {
          type: "p",
          text: "Ti servono una scacchiera 8×8 (64 caselle) e 64 pedine con un colore diverso su ogni faccia. Le colonne vanno dalla a alla h e le righe dall'1 all'8, quindi ogni casella ha un nome come d3.",
        },
        {
          type: "p",
          text: "Si parte con quattro pedine sulle quattro caselle centrali, disposte in diagonale: le due pedine di ciascun giocatore si toccano solo in un angolo. Muove per primo il colore più scuro. In [Othello su GameLake](/it/giochi/reversi/) giochi con il nero e inizi tu, mentre la tartaruga Hops gioca con il bianco.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "La posizione iniziale di Reversi: pedine bianche in d4 e e5, pedine nere in e4 e d5. I puntini segnano le quattro prime mosse legali del nero: d3, c4, f5 e e6.",
          caption:
            "La posizione iniziale. Le quattro possibili prime mosse del nero sono segnate con un puntino e ognuna gira una pedina bianca.",
        },
      ],
    },
    {
      heading: "Come funziona una mossa",
      blocks: [
        {
          type: "p",
          text: "Al tuo turno posa una pedina su una casella vuota. La mossa è legale solo se **intrappola** almeno una pedina dell'avversario:",
        },
        {
          type: "ul",
          items: [
            "Guarda le otto direzioni a partire dalla nuova pedina: sinistra, destra, su, giù e le quattro diagonali.",
            "Una linea è intrappolata quando una o più pedine avversarie formano una fila continua tra la tua nuova pedina e un'altra delle tue.",
            "Niente buchi: una casella vuota in mezzo spezza la linea.",
          ],
        },
        {
          type: "p",
          text: "Tutte le pedine intrappolate diventano del tuo colore, **in ogni direzione contemporaneamente**. Non puoi scegliere di girarne solo alcune.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "reversi",
                rows: before,
                dots: ["b4", "f4", "b5", "b6", "d7", "e8", "f8"],
                good: ["f6"],
              },
              alt: "Una posizione di metà partita a Reversi con il nero di turno. I puntini segnano le mosse legali del nero; f6 è cerchiata in verde lime.",
              caption:
                "Muove il nero. I puntini sono tutte le mosse legali; giocheremo f6 (cerchiata).",
            },
            {
              diagram: {
                kind: "reversi",
                rows: after,
                flips: ["d4", "e5", "e6"],
              },
              alt: "La stessa posizione dopo che il nero gioca f6. Le tre pedine appena girate sul nero sono evidenziate: d4 e e5 sulla diagonale, e6 accanto alla nuova pedina.",
              caption:
                "f6 intrappola due linee: e5 e d4 sulla diagonale fino a c3, ed e6 sulla riga fino a d6. Tutte e tre si girano.",
            },
          ],
        },
        {
          type: "p",
          text: "I giri non si concatenano. Contano solo le linee che partono dalla pedina appena posata, quindi una pedina girata non ne intrappola altre, anche se ora chiude una linea per conto suo.",
        },
      ],
    },
    {
      heading: "Quando non puoi muovere: il passo",
      blocks: [
        {
          type: "p",
          text: "Se nessuna casella vuota ti permette di intrappolare una pedina, **passi** e l'avversario muove di nuovo. Passare non è una scelta: se hai una mossa legale, devi giocarla. Su GameLake i puntini mostrano le tue mosse legali e, se non ce ne sono, il gioco passa al posto tuo.",
        },
        {
          type: "diagram",
          diagram: { kind: "reversi", rows: pass, dots: ["a3", "b4", "d6"] },
          alt: "Una posizione di Reversi con otto pedine nere e quattro bianche. I puntini segnano tre caselle, a3, b4 e d6, che sono le mosse legali del bianco.",
          caption:
            "Il nero ha il doppio delle pedine ma nessuna mossa legale, perché nessuna casella vuota intrappola una pedina bianca. Il nero passa e il bianco gioca una delle caselle con il puntino.",
        },
        {
          type: "p",
          text: "Questa posizione è già una bella lezione: avere più pedine non significa essere in vantaggio. Contano le **mosse** che hai a disposizione. La nostra [guida alla strategia di Reversi](/it/guide/come-vincere-a-reversi/) parte proprio da questa idea.",
        },
      ],
    },
    {
      heading: "Come finisce la partita e chi vince",
      blocks: [
        {
          type: "p",
          text: "La partita finisce quando **nessuno dei due può muovere**. Di solito succede perché tutte le 64 caselle sono piene, ma può capitare prima, per esempio quando un giocatore resta senza pedine (un annientamento).",
        },
        {
          type: "p",
          text: "Conta le pedine di ciascun colore. Vince chi ne ha di più, e 32–32 è un pareggio. Nei tornei le eventuali caselle vuote rimaste si assegnano al vincitore. GameLake conta semplicemente le pedine sulla scacchiera.",
        },
      ],
    },
    {
      heading: "Le regole in breve",
      blocks: [
        {
          type: "table",
          head: ["Regola", "Cosa significa"],
          rows: [
            [
              "Inizio",
              "Quattro pedine al centro, in diagonale. Muove per primo il colore più scuro (il nero, anche su GameLake).",
            ],
            [
              "Mossa legale",
              "Deve intrappolare almeno una linea retta di pedine avversarie.",
            ],
            [
              "Girare le pedine",
              "Tutte le pedine intrappolate, in ogni direzione, si girano. Non si sceglie e non ci sono reazioni a catena.",
            ],
            [
              "Passo",
              "Solo quando non hai nessuna mossa legale. Poi l'avversario muove di nuovo.",
            ],
            [
              "Fine",
              "Quando nessuno dei due può muovere, di solito a scacchiera piena.",
            ],
            ["Vincitore", "Chi ha più pedine. A parità è pareggio."],
          ],
        },
      ],
    },
    {
      heading: "Reversi, ieri e oggi",
      blocks: [
        {
          type: "p",
          text: "Reversi nasce nell'Inghilterra vittoriana, dove due uomini, Lewis Waterman e John W. Mollett, dicevano entrambi di averlo inventato negli anni Ottanta dell'Ottocento. Nelle prime versioni la scacchiera partiva vuota e i giocatori posavano da soli le prime pedine sulle quattro caselle centrali. La partenza fissa in diagonale che si usa oggi viene dalla versione lanciata in Giappone negli anni Settanta con il nome commerciale Othello. Le regole su GameLake sono quelle moderne standard.",
        },
      ],
    },
    {
      heading: "Giocare a Reversi su GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tocca un puntino** per posare la tua pedina. I puntini mostrano sempre tutte le mosse legali.",
            "**Facile, Medio o Difficile.** Facile sbaglia spesso e regala volentieri gli angoli, Medio guarda due mosse avanti e Difficile ne guarda cinque e gioca alla perfezione le ultime dieci caselle.",
            "**2 giocatori.** Passa il dispositivo tra un turno e l'altro per sfidare un amico.",
            "**Insegnami.** Premilo per avere un suggerimento: Hops segna una buona mossa e ti spiega il perché con parole semplici.",
          ],
        },
      ],
    },
    {
      heading: "Tre consigli per le prime partite",
      blocks: [
        {
          type: "ol",
          items: [
            "**Prendi gli angoli.** Una pedina in un angolo non può mai essere girata.",
            "**Stai lontano dalle caselle vicine a un angolo ancora vuoto**, soprattutto quella in diagonale. Spesso regalano l'angolo all'avversario.",
            "**Non girare più pedine che puoi.** Grandi giri all'inizio di solito danno all'avversario più mosse. Tu invece mantieni poche le sue scelte.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Come si gioca a Reversi?",
      "Si parte con quattro pedine al centro. A turno si posa una pedina che intrappola una linea retta di pedine avversarie contro una delle tue; le pedine intrappolate diventano del tuo colore. Quando nessuno dei due può muovere, vince chi ha più pedine.",
    ],
    [
      "Chi muove per primo a Reversi?",
      "Il colore più scuro, tradizionalmente il nero. Anche su GameLake inizia il nero.",
    ],
    [
      "A Reversi si può passare?",
      "Solo quando non hai nessuna mossa legale. Se una mossa intrappola una pedina, devi giocarla.",
    ],
    [
      "Bisogna girare tutte le pedine intrappolate?",
      "Sì. Tutte le pedine intrappolate, in ogni direzione, si girano. Non puoi sceglierne solo alcune.",
    ],
    [
      "Cosa succede se nessuno dei due può muovere?",
      "La partita finisce, anche se restano caselle vuote. Si contano le pedine e vince chi ne ha di più.",
    ],
    [
      "Reversi è sempre partito con quattro pedine al centro?",
      "No. Nelle prime versioni la scacchiera era vuota e i giocatori posavano da soli le prime pedine sulle quattro caselle centrali. La partenza fissa in diagonale è arrivata dopo ed è ormai lo standard, anche su GameLake.",
    ],
  ],
  related: [
    "how-to-win-at-reversi",
    "how-to-play-four-in-a-row",
    "tic-tac-toe-strategy",
  ],
};

export default article;
