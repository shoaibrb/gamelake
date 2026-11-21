import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "chinese-checkers-strategy",
  slug: "strategia-dama-cinese",
  game: "chinesecheckers",
  title: "Strategia Dama cinese: 7 consigli per vincere",
  seoTitle: "Strategia Dama cinese: 7 consigli per vincere | GameLake",
  description:
    "Vinci di più a Dama cinese: costruisci scale per saltare lontano, muovi le biglie in gruppo, non lasciare indietro nessuno e riempi il triangolo dalla punta.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "L'idea vincente nella Dama cinese è la **scala**: biglie messe a un buco di distanza in fila ti permettono di **concatenare salti lunghi** in un solo turno. Muovi le biglie **in gruppo** così si fanno scale a vicenda, non lasciare una biglia **indietro** da sola, usa **le biglie degli avversari come appoggi** e riempi il triangolo di arrivo **dalla punta più lontana**, così le ultime biglie hanno ancora spazio.",
  sections: [
    {
      heading: "1. Costruisci scale",
      blocks: [
        {
          type: "p",
          text: "Una scala è una fila di biglie con **un buco vuoto tra una e l'altra**. Una biglia a un'estremità può saltare tutti i pioli uno dopo l'altro, guadagnando due righe a ogni salto. Una scala di quattro pioli porta una biglia otto righe più avanti in un solo turno; un passo semplice ne porta una.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [{ camp: 3, color: 1 }],
            marbles: ["-2,5:0", "-2,4:0", "-2,2:0", "-2,0:0", "-2,-2:0", "-4,5:0", "-3,5:0", "-1,5:0", "-4,6:0", "-3,6:0"],
            path: ["-2,5", "-2,3", "-2,1", "-2,-1", "-2,-3"],
          },
          alt: "La scacchiera a stella. Biglie rosse, a un buco di distanza una dall'altra, in fila dritta al centro. Una biglia rossa in basso le salta una dopo l'altra, quattro salti, indicati da una linea tratteggiata che finisce in un anello verde lime vicino alla cima.",
          caption: "Quattro pioli, quattro salti: una biglia attraversa gran parte della scacchiera in un solo turno.",
        },
      ],
    },
    {
      heading: "2. Muoviti in gruppo",
      blocks: [
        {
          type: "p",
          text: "Le biglie che viaggiano insieme si costruiscono scale a vicenda. Un buon ritmo è far saltare la biglia **in fondo** sopra le altre, poi usarla come piolo per la successiva. Una biglia sola e molto avanti non ha nessuno da saltare.",
        },
      ],
    },
    {
      heading: "3. Non lasciare indietro nessuna biglia",
      blocks: [
        {
          type: "p",
          text: "Il modo più comune di perdere una partita equilibrata: nove biglie arrivate e una rimasta molto indietro, che avanza di un passo a turno senza niente da saltare. Porta avanti presto le ultime biglie, finché le altre possono ancora aiutarle.",
        },
      ],
    },
    {
      heading: "4. Usa le biglie degli altri giocatori",
      blocks: [
        {
          type: "p",
          text: "Si può saltare qualsiasi colore. Gli avversari che vanno nella direzione opposta lasciano spesso pioli perfetti in mezzo alla scacchiera. Prima di ogni mossa, cerca le catene che usano anche le loro biglie.",
        },
      ],
    },
    {
      heading: "5. Non costruire scale per l'avversario",
      blocks: [
        {
          type: "p",
          text: "I tuoi pioli funzionano per tutti. In una partita a due, una scala lasciata nella direzione sbagliata può far sfrecciare l'avversario lungo la scacchiera. Se una mossa aiuta un po' te e tanto lui, scegline un'altra.",
        },
      ],
    },
    {
      heading: "6. Esci dal tuo triangolo di partenza",
      blocks: [
        {
          type: "p",
          text: "Con la regola moderna, un triangolo di arrivo conta come riempito quando ogni buco è occupato e almeno una biglia è del suo proprietario. Quindi le biglie che lasci a casa possono **aiutare un avversario a finire** nel tuo triangolo. Libera presto la tua base.",
        },
      ],
    },
    {
      heading: "7. Riempi il triangolo di arrivo dalla punta",
      blocks: [
        {
          type: "p",
          text: "Manda le prime biglie sulla **punta più lontana** del triangolo di arrivo. Se riempi prima la fila davanti, le biglie dietro devono infilarsi a fatica e le ultime mosse diventano lenti passi singoli.",
        },
        {
          type: "p",
          text: "Metti tutto alla prova contro Hops in [Dama cinese su GameLake](/it/giochi/dama-cinese/). **Insegnami** ti mostra una buona mossa e quante righe guadagna. Sei alle prime armi? Parti da [come si gioca a Dama cinese](/it/guide/regole-dama-cinese/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore strategia a Dama cinese?",
      "Costruisci scale (biglie a un buco di distanza in fila) per catene di salti lunghe, muoviti in gruppo e non lasciare nessuna biglia molto indietro.",
    ],
    [
      "Come ci si muove più in fretta a Dama cinese?",
      "Con le catene di salti. Ogni salto fa guadagnare due righe e una catena può contenere molti salti in un solo turno.",
    ],
    [
      "A Dama cinese conviene bloccare gli altri giocatori?",
      "Raramente. Con la regola moderna, le biglie lasciate nel triangolo di un avversario non gli impediscono di vincere, e le biglie saltate non vengono mai catturate.",
    ],
    [
      "Come si riempie in fretta il triangolo di arrivo?",
      "Metti le prime biglie sulla punta più lontana, così le successive possono saltare dritte nei buchi rimasti.",
    ],
  ],
  related: ["how-to-play-chinese-checkers", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
