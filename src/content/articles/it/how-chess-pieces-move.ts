import type { TranslatedArticle } from "../types";

const rook = [
  "d1",
  "d2",
  "d3",
  "d5",
  "d6",
  "d7",
  "d8",
  "a4",
  "b4",
  "c4",
  "e4",
  "f4",
  "g4",
  "h4",
];
const bishop = [
  "a1",
  "b2",
  "c3",
  "e5",
  "f6",
  "g7",
  "h8",
  "a7",
  "b6",
  "c5",
  "e3",
  "f2",
  "g1",
];

const article: TranslatedArticle = {
  source: "how-chess-pieces-move",
  slug: "come-si-muovono-i-pezzi-scacchi",
  game: "chess",
  title: "Come si muovono i pezzi degli scacchi: guida per principianti",
  seoTitle: "Come si muovono i pezzi degli scacchi | GameLake",
  description:
    "Come muovono e catturano re, regina, torre, alfiere, cavallo e pedone, con un diagramma per ogni pezzo, quanti sono e quanto valgono.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Ogni pezzo degli scacchi si muove a modo suo. La **torre** va in linea retta, l'**alfiere** in diagonale, la **regina** in qualsiasi linea retta o diagonale, il **re** di una casella in ogni direzione. Il **cavallo** salta a L sopra gli altri pezzi, e il **pedone** avanza di una casella (due alla prima mossa) ma cattura in diagonale.",
  sections: [
    {
      heading: "Le regole base valide per tutti i pezzi",
      blocks: [
        {
          type: "ul",
          items: [
            "Muovi un solo pezzo per turno. Il Bianco muove per primo.",
            "Nessun pezzo, tranne il cavallo, può saltare gli altri. Se qualcosa è in mezzo, la linea si ferma lì.",
            "**Catturi** spostando il tuo pezzo su una casella occupata da un pezzo avversario, che viene tolto dalla scacchiera. Non puoi mai finire su un tuo pezzo.",
            "Tutti i pezzi tranne il pedone catturano come si muovono.",
            "Non puoi mai fare una mossa che lasci il tuo re sotto scacco.",
          ],
        },
        {
          type: "p",
          text: "Ogni giocatore parte con **16 pezzi** (32 in tutto): 1 re, 1 regina, 2 torri, 2 alfieri, 2 cavalli e 8 pedoni. Se non hai ancora preparato la scacchiera, leggi [come si dispone la scacchiera](/it/guide/come-si-dispone-la-scacchiera/).",
        },
        {
          type: "p",
          text: "Nei diagrammi, i puntini verdi mostrano dove può andare il pezzo dalla sua casella.",
        },
      ],
    },
    {
      heading: "La torre",
      blocks: [
        {
          type: "p",
          text: "La torre si muove di quante caselle vuoi in linea retta: avanti, indietro, a destra o a sinistra. Non può andare in diagonale. Le torri danno il meglio sulle colonne aperte, senza pedoni in mezzo, e due torri sulla stessa riga o colonna formano una coppia potentissima.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "Una torre in d4 può andare su tutte le caselle della colonna d e della quarta traversa: 14 caselle.",
          caption:
            "Una torre in d4 raggiunge 14 caselle lungo la sua riga e la sua colonna.",
        },
      ],
    },
    {
      heading: "L'alfiere",
      blocks: [
        {
          type: "p",
          text: "L'alfiere si muove di quante caselle vuoi in diagonale. Visto che va solo in diagonale, resta sempre sullo stesso colore per tutta la partita: ogni giocatore ha un alfiere di casa chiara e uno di casa scura.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "Un alfiere in d4 può muoversi lungo entrambe le diagonali che passano per d4, da a1 a h8 e da a7 a g1: 13 caselle.",
          caption:
            "Un alfiere in d4 copre entrambe le diagonali, 13 caselle, tutte scure come la sua.",
        },
      ],
    },
    {
      heading: "La regina",
      blocks: [
        {
          type: "p",
          text: "La regina unisce torre e alfiere: si muove di quante caselle vuoi in linea retta o in diagonale. È il pezzo più potente della scacchiera. I principianti spesso la portano fuori troppo presto, ma è facile da inseguire, quindi di solito conviene sviluppare prima cavalli e alfieri.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "Una regina in d4 può muoversi lungo la colonna d, la quarta traversa e le due diagonali: 27 caselle.",
          caption: "Una regina al centro controlla 27 caselle.",
        },
      ],
    },
    {
      heading: "Il re",
      blocks: [
        {
          type: "p",
          text: "Il re si muove di una casella in qualsiasi direzione. È il pezzo più importante: se il tuo re è sotto scacco e non può scappare, è **scacco matto** e la partita finisce. Un re non può mai andare su una casella attaccata da un pezzo avversario, quindi i due re non possono mai stare vicini.",
        },
        {
          type: "p",
          text: "Una volta per partita il re può anche fare l'**arrocco**: si sposta di due caselle verso una torre, che gli salta sopra. Le condizioni sono spiegate in [arrocco, presa al varco e stallo](/it/guide/arrocco-presa-al-varco-stallo/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "Un re in e4 può andare su una delle otto caselle attorno a lui: d3, d4, d5, e3, e5, f3, f4 e f5.",
          caption:
            "Il re si muove di una casella in ogni direzione: otto caselle dal centro della scacchiera.",
        },
      ],
    },
    {
      heading: "Il cavallo",
      blocks: [
        {
          type: "p",
          text: "Il cavallo si muove **a L**: due caselle in linea retta e poi una di lato (oppure una e poi due). È l'unico pezzo che può **saltare** sopra gli altri, quindi non conta cosa c'è in mezzo, ma solo che la casella d'arrivo non sia occupata da un tuo pezzo.",
        },
        {
          type: "p",
          text: "Un trucco utile: il cavallo arriva sempre su una casella di colore opposto a quella di partenza. I cavalli rendono di più al centro della scacchiera, dove raggiungono otto caselle; in un angolo ne raggiungono solo due.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "Un cavallo in d4, circondato da pedoni in c3, d3, e3, c5, d5 ed e5, può comunque saltare in b3, b5, c2, c6, e2, e6, f3 e f5.",
          caption:
            "I pezzi attorno al cavallo non lo fermano: da d4 salta su una qualsiasi di otto caselle.",
        },
      ],
    },
    {
      heading: "Il pedone",
      blocks: [
        {
          type: "p",
          text: "Il pedone è il pezzo più semplice, ma con più regole speciali:",
        },
        {
          type: "ul",
          items: [
            "Si muove **dritto in avanti di una casella**, mai indietro né di lato.",
            "Solo alla **prima mossa**, può avanzare di due caselle invece di una.",
            "**Cattura in diagonale**, di una casella in avanti a destra o a sinistra. Non può catturare dritto davanti a sé, quindi un pedone bloccato da un pezzo proprio di fronte resta fermo.",
            "Quando arriva all'ultima traversa si **promuove**: lo cambi con una regina, torre, alfiere o cavallo del tuo colore (quasi sempre una regina). Puoi promuovere anche se hai ancora la regina iniziale.",
            "Esiste un'altra cattura speciale, la **presa al varco** (en passant), spiegata nella nostra guida su [arrocco, presa al varco e stallo](/it/guide/arrocco-presa-al-varco-stallo/).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe2", "Pc4", "pc5", "pd5"],
            dots: ["e3", "e4"],
            captures: ["d5"],
            highlight: ["e2", "c4"],
          },
          alt: "Un pedone bianco in e2 può andare in e3 o e4. Un pedone bianco in c4 è bloccato dal pedone nero in c5, ma può catturare in diagonale il pedone nero in d5.",
          caption:
            "Il pedone in e2 può avanzare di una o due caselle. Quello in c4 è bloccato dritto davanti, ma può catturare in d5.",
        },
      ],
    },
    {
      heading: "Quanto vale ogni pezzo",
      blocks: [
        {
          type: "p",
          text: "Per valutare gli scambi si usa una scala di punti approssimativa. È una linea guida, non una regola (un cavallo ben piazzato può valere più di una torre sepolta), ma ti evita di regalare una torre per un alfiere per distrazione.",
        },
        {
          type: "table",
          head: ["Pezzo", "Come si muove", "Valore abituale"],
          rows: [
            [
              "Pedone",
              "Avanti di 1 (di 2 alla prima mossa), cattura in diagonale",
              "1",
            ],
            ["Cavallo", "A L, salta sopra i pezzi", "3"],
            ["Alfiere", "Di quante caselle vuoi in diagonale", "3"],
            ["Torre", "Di quante caselle vuoi in linea retta", "5"],
            ["Regina", "Di quante caselle vuoi, in retta o in diagonale", "9"],
            [
              "Re",
              "Di una casella in ogni direzione",
              "Non si scambia: perderlo significa perdere la partita",
            ],
          ],
        },
      ],
    },
    {
      heading: "Scacco, scacco matto e come si vince",
      blocks: [
        {
          type: "p",
          text: "Quando un pezzo attacca il re avversario, il re è **sotto scacco** e al turno successivo il giocatore deve uscirne: spostando il re, bloccando l'attacco o catturando il pezzo che attacca. Se non c'è via d'uscita, è **scacco matto** e chi ha attaccato vince. I re non vengono mai catturati davvero.",
        },
        {
          type: "p",
          text: "Pronto a provare? Su GameLake tocchi un pezzo e le sue mosse legali si illuminano: un modo rapido per imparare davvero le mosse. Per vedere uno scacco matto lampo in azione, leggi [matto in 4 mosse](/it/guide/matto-in-4-mosse-scacchi/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quanti pezzi ci sono negli scacchi?",
      "32 in tutto. Ogni giocatore ne ha 16: 8 pedoni, 2 torri, 2 cavalli, 2 alfieri, 1 regina e 1 re.",
    ],
    [
      "Qual è il pezzo più potente degli scacchi?",
      "La regina, perché può muoversi di quante caselle vuole in linea retta o in diagonale. Il re è il pezzo più importante, perché perderlo significa perdere la partita.",
    ],
    [
      "Il cavallo può saltare sopra gli altri pezzi?",
      "Sì. Il cavallo è l'unico pezzo che può saltare sopra gli altri, di qualsiasi colore.",
    ],
    [
      "Il pedone può muoversi all'indietro?",
      "No. I pedoni vanno solo avanti. Catturano in diagonale in avanti e, quando arrivano all'ultima traversa, si promuovono in un altro pezzo.",
    ],
    [
      "Il re può catturare?",
      "Sì, il re può catturare un pezzo avversario su una qualsiasi casella accanto a lui, purché quel pezzo non sia protetto, perché il re non può mai spostarsi sotto scacco.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
