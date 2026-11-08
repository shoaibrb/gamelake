import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-checkers",
  slug: "regole-dama",
  game: "checkers",
  title: "Come si gioca a dama: regole, disposizione e dame",
  seoTitle: "Come si gioca a dama: regole e disposizione | GameLake",
  description:
    "Impara la dama in 5 minuti: come disporre le 12 pedine a testa, come si muovono e mangiano, come funzionano le dame e come si vince. Con diagrammi.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "La dama si gioca su una scacchiera 8×8 da due giocatori con **12 pedine a testa**, disposte sulle caselle scure delle tre file più vicine a ciascuno. Le pedine si muovono di **una casella in diagonale in avanti** e mangiano **saltando** una pedina avversaria fino alla casella libera subito dietro. Se puoi mangiare, devi farlo. Se una tua pedina arriva dall'altra parte, diventa **dama** e può muoversi anche all'indietro. Vinci quando l'avversario non ha più pedine o non può più muovere.",
  sections: [
    {
      heading: "Che cosa ti serve",
      blocks: [
        {
          type: "p",
          text: "La dama usa la stessa scacchiera degli scacchi: 64 caselle in 8 file da 8, alternate chiare e scure. Si usano solo le **32 caselle scure**. Ogni giocatore ha 12 pedine rotonde e piatte del proprio colore, quindi in tutto ci sono **24 pedine**. Nei set tradizionali spesso sono bianche e nere o rosse e nere; su GameLake giochi con le pedine verde acqua e la tartaruga Hops gioca con quelle avorio, e le pedine stanno sulle caselle scure color prugna.",
        },
        {
          type: "p",
          text: "Una pedina normale si chiama **pedina semplice** (o solo \"pedina\"). Una pedina semplice che arriva dall'altra parte della scacchiera diventa una **dama**.",
        },
      ],
    },
    {
      heading: "Come si dispone la scacchiera",
      blocks: [
        {
          type: "ol",
          items: [
            "**Gira la scacchiera nel verso giusto.** Ogni giocatore deve avere una **casella scura nell'angolo in basso a sinistra** (e una casella chiara in basso a destra).",
            "**Metti le tue 12 pedine** sulle caselle scure delle tre file più vicine a te: 4 pedine per fila.",
            "**Il tuo avversario fa lo stesso** dalla sua parte.",
            "**Lascia vuote le due file centrali.** È lì che si giocano le prime mosse.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w.w.w.w",
              "w.w.w.w.",
              ".w.w.w.w",
              "........",
              "........",
              "g.g.g.g.",
              ".g.g.g.g",
              "g.g.g.g.",
            ],
            sides: true,
          },
          alt: "Una scacchiera da dama a inizio partita. Dodici pedine avorio occupano le caselle scure delle prime tre file in alto e dodici pedine verde acqua quelle delle ultime tre file in basso. Le due file centrali sono vuote e la casella in basso a sinistra è scura.",
          caption:
            "La posizione iniziale: 12 pedine a testa sulle caselle scure, due file vuote al centro e una casella scura nell'angolo in basso a sinistra di ciascun giocatore.",
        },
        {
          type: "tip",
          text: "Controllo veloce: se la casella d'angolo alla tua destra è scura, la scacchiera è girata al contrario. Una regola per ricordarlo: \"angolo scuro a sinistra, casella chiara a destra\".",
        },
        {
          type: "h3",
          text: "Chi comincia?",
        },
        {
          type: "p",
          text: "Secondo le regole ufficiali americane, muove per primo chi ha le **pedine più scure**. Nelle partite tra amici e in famiglia di solito si sceglie un colore o si tira una monetina, poi ci si alterna. Nelle regole italiane, invece, comincia chi gioca con le pedine bianche. Su GameLake muove sempre per prima la verde acqua e, se sfidi un amico, puoi chiedere la rivincita quante volte vuoi.",
        },
      ],
    },
    {
      heading: "Come si muovono le pedine",
      blocks: [
        {
          type: "p",
          text: "I giocatori muovono a turno una pedina. Una pedina semplice si sposta di **una casella in diagonale in avanti**, su una casella scura libera. Non può andare dritta, di lato né (finché non è dama) all'indietro, e non può finire sopra un'altra pedina.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "...w....",
                  "........",
                  "........",
                  "..g.....",
                  "........",
                  "........",
                ],
                highlight: ["5,2"],
                dots: ["4,1", "4,3"],
              },
              alt: "Una pedina verde acqua con due puntini verde lime sulle due caselle scure in diagonale davanti a lei.",
              caption:
                "Una pedina ha al massimo due mosse: una casella in diagonale in avanti, a sinistra o a destra.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...w....",
                  "..g.....",
                  "........",
                  "........",
                ],
                paths: [["5,2", "3,4"]],
                captures: ["4,3"],
              },
              alt: "Una pedina verde acqua salta in diagonale una pedina avorio che ha proprio davanti e atterra sulla casella libera subito dopo. La pedina avorio è cerchiata in arancione.",
              caption:
                "Una presa: salta la pedina avversaria fino alla casella libera subito dietro. La pedina saltata viene tolta.",
            },
          ],
        },
      ],
    },
    {
      heading: "Come si mangia (il salto)",
      blocks: [
        {
          type: "p",
          text: "Se una pedina avversaria è in diagonale accanto alla tua e la casella **subito dietro** è libera, puoi saltarla e toglierla dalla scacchiera. Tre regole rendono la dama quella che è:",
        },
        {
          type: "ul",
          items: [
            "**La presa è obbligatoria.** Se puoi mangiare, devi farlo, anche se è una trappola. Se hai più prese possibili, scegli tu quale fare.",
            "**Continua a saltare finché puoi.** Se la pedina che ha appena mangiato può saltare ancora dalla nuova casella, deve proseguire. È una presa doppia (o tripla, o più lunga).",
            "**Le pedine semplici mangiano solo in avanti.** Solo le dame possono mangiare all'indietro.",
          ],
        },
        {
          type: "p",
          text: "Queste regole sono la fonte della maggior parte delle sorprese dei principianti, quindi le abbiamo spiegate una per una con dei diagrammi in [regole della dama: salti, dame e mosse all'indietro](/it/guide/regole-dama-salti-e-dame/).",
        },
      ],
    },
    {
      heading: "Le dame",
      blocks: [
        {
          type: "p",
          text: "Quando una tua pedina arriva sulla fila dall'altra parte della scacchiera, viene **promossa**: con un set vero l'avversario ci mette sopra una pedina che ti ha mangiato, su GameLake invece compare una piccola corona dorata. La promozione chiude quella mossa, anche se la pedina è arrivata a metà di una sequenza di salti.",
        },
        {
          type: "p",
          text: "Una dama si muove e mangia **in diagonale, in avanti o all'indietro**, sempre di una casella alla volta (nella dama americana le dame non scorrono per tutta la scacchiera come l'alfiere negli scacchi). Questa libertà rende una dama molto più preziosa di una pedina semplice.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "..g.....",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["1,2", "0,1"]],
              },
              alt: "Una pedina verde acqua a una fila dal lato opposto si sposta in diagonale sulla fila più in alto.",
              caption: "Arriva sull'ultima fila e la tua pedina diventa dama.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...G....",
                  "........",
                  "........",
                  "........",
                ],
                dots: ["3,2", "3,4", "5,2", "5,4"],
              },
              alt: "Una dama verde acqua al centro della scacchiera con puntini verde lime sulle quattro caselle diagonali intorno a lei.",
              caption:
                "Una dama si muove di una casella in ciascuna delle quattro direzioni diagonali.",
            },
          ],
        },
      ],
    },
    {
      heading: "Come si vince (e come finisce in parità)",
      blocks: [
        {
          type: "p",
          text: "Vinci quando il tuo avversario **non può muovere** al proprio turno. Succede o perché gli hai mangiato tutte le pedine, o perché tutte quelle che gli restano sono bloccate.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "......w.",
              ".....g.g",
              "....g...",
              "........",
              "........",
              ".g......",
              "........",
            ],
            highlight: ["1,6"],
          },
          alt: "L'avorio ha una sola pedina rimasta, in alto a destra. Le due caselle davanti a lei sono occupate da pedine verde acqua e anche la casella dove atterrerebbe saltando è occupata, quindi non può muovere.",
          caption:
            "Tocca all'avorio, ma la sua ultima pedina è bloccata: le due caselle davanti sono occupate e non può nemmeno saltare. Vince il verde acqua.",
        },
        {
          type: "p",
          text: "Una partita può anche finire in **parità**: se i giocatori sono d'accordo, o se nessuno dei due riesce a fare progressi. Nei tornei ci sono limiti su quanto può durare una partita senza prese. Su GameLake, 40 mosse a testa senza prese e senza spostare pedine semplici, oppure la stessa posizione che si ripete tre volte, chiudono la partita in parità.",
        },
      ],
    },
    {
      heading: "Dama per principianti e bambini: le regole in sei righe",
      blocks: [
        {
          type: "ol",
          items: [
            "12 pedine a testa, sulle caselle scure delle tue prime tre file.",
            "Muovi di una casella in diagonale in avanti su una casella libera.",
            "Salta una pedina avversaria per mangiarla e continua a saltare se puoi.",
            "Se puoi mangiare, devi farlo.",
            "Arriva dall'altra parte per ottenere una dama, che può muoversi anche all'indietro.",
            "Mangia tutte le pedine dell'avversario, o lasciale bloccate, per vincere.",
          ],
        },
        {
          type: "p",
          text: "Il modo più veloce per imparare è giocare qualche partita. Su GameLake il livello **Facile** di Hops sbaglia apposta, il gioco mostra tutte le mosse valide quando prendi in mano una pedina, quelle che devono mangiare hanno un anello arancione tratteggiato e **Insegnami** evidenzia una buona mossa e ti spiega il perché con parole semplici. Quando sei pronto a cominciare a vincere, leggi [come vincere a dama](/it/guide/come-vincere-a-dama/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quante pedine ci sono nella dama?",
      "In tutto 24: 12 per ciascun giocatore. Partono sulle caselle scure delle tre file più vicine a ciascuno.",
    ],
    [
      "Come si dispone la scacchiera della dama?",
      "Gira la scacchiera in modo che ogni giocatore abbia una casella scura nell'angolo in basso a sinistra. Metti le tue 12 pedine sulle caselle scure delle tue prime tre file e lascia vuote le due file centrali.",
    ],
    [
      "Quale colore comincia a dama?",
      "Secondo le regole ufficiali americane, muovono per prime le pedine più scure (di solito nere); nelle regole italiane comincia chi ha le bianche. Tra amici ci si mette d'accordo o si tira una monetina. Su GameLake comincia la verde acqua.",
    ],
    [
      "Le pedine della dama possono muoversi all'indietro?",
      "Solo le dame. Una pedina semplice può muoversi e mangiare solo in diagonale in avanti. Una volta promossa può andare in entrambe le direzioni.",
    ],
    [
      "Che cosa succede quando una pedina arriva dall'altra parte?",
      "Diventa dama e la sua mossa finisce lì. Una dama può muoversi e mangiare in diagonale, in avanti e all'indietro.",
    ],
    [
      "La dama e il gioco della dama inglese (draughts) sono la stessa cosa?",
      "Quasi: checkers è il nome americano e draughts quello britannico dello stesso gioco 8×8, detto anche dama inglese. La dama italiana ha regole un po' diverse, ad esempio le pedine semplici non possono mangiare le dame.",
    ],
  ],
  related: [
    "checkers-rules-jumps-kings",
    "how-to-win-checkers",
    "how-to-play-ludo",
    "how-to-play-dominoes",
  ],
};

export default article;
