import type { TranslatedArticle } from "../types";

const mobility = [
  "........",
  "........",
  "....P...",
  "..PPP...",
  "..PPPGGG",
  "..G.PGG.",
  "...GPG..",
  "...P....",
];

const xBefore = [
  "........",
  "........",
  "..PPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const xAfter = [
  "........",
  ".G......",
  "..GPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-win-at-reversi",
  slug: "come-vincere-a-reversi",
  game: "reversi",
  title: "Come vincere a Reversi: angoli, bordi e mobilità",
  seoTitle: "Come vincere a Reversi: angoli e mobilità | GameLake",
  description:
    "Strategia per Reversi che funziona: prendi gli angoli, evita le caselle X e C, gira poche pedine per limitare le mosse dell'avversario e gioca bene il finale.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per vincere a Reversi pensa agli **angoli e alle mosse, non al numero di pedine**. Le pedine negli angoli non si possono mai girare, quindi conquista gli angoli e stai lontano dalle caselle vicine a un angolo vuoto (le **caselle X e C**), che lo regalano all'avversario. A metà partita gira poche pedine e lascia all'avversario meno mosse possibile: il conteggio conta solo alla fine.",
  sections: [
    {
      heading: "Un ripasso veloce delle regole",
      blocks: [
        {
          type: "p",
          text: "Reversi (venduto anche con il nome Othello) si gioca su una scacchiera 8×8 che parte con quattro pedine al centro, due per colore. Su GameLake giochi con il nero e muovi per primo; Hops gioca con il bianco.",
        },
        {
          type: "ul",
          items: [
            "Una mossa deve **intrappolare** almeno una linea retta di pedine avversarie (in orizzontale, in verticale o in diagonale) tra la nuova pedina e una delle tue. Tutte le pedine intrappolate diventano del tuo colore.",
            "Se non hai nessuna mossa legale, **passi** e l'avversario gioca di nuovo.",
            "La partita finisce quando nessuno dei due può muovere, di solito a scacchiera piena. Vince chi ha più pedine; se sono pari, è patta.",
          ],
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
          alt: "La posizione iniziale di Reversi: pedine bianche in d4 ed e5, pedine nere in e4 e d5. I punti segnano le quattro prime mosse legali del nero: d3, c4, f5 ed e6.",
          caption:
            "La posizione iniziale. Il nero ha quattro prime mosse (i punti) e ognuna gira esattamente una pedina.",
        },
      ],
    },
    {
      heading: "Perché il numero di pedine ti inganna",
      blocks: [
        {
          type: "p",
          text: "I principianti girano più pedine che possono. Sembra di stare vincendo, ma le pedine passano di mano per tutta la partita, e girarne tante di solito dà all'avversario più bersagli e più mosse. Le partite le decide chi finisce per primo le **mosse buone**. I giocatori forti spesso hanno meno pedine dell'avversario per quasi tutta la partita e poi vincono il conteggio finale con ampio margine.",
        },
        {
          type: "p",
          text: "Quindi, invece di chiederti «quante pedine gira questa mossa?», fatti due domande prima di ogni mossa: regala un angolo? E quante risposte lascia all'avversario?",
        },
      ],
    },
    {
      heading: "Gli angoli: le caselle che non si possono girare",
      blocks: [
        {
          type: "p",
          text: "Una pedina si può girare solo se è intrappolata tra due pedine nemiche in linea. Una pedina d'angolo non ha caselle oltre di sé in nessuna direzione, quindi non può **mai** essere girata. Non solo: un angolo ti permette di costruire una fila di pedine sicure lungo i due bordi vicini. Prendi un angolo ogni volta che puoi e pianifica le mosse in modo che sia l'avversario a doverti regalare un angolo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
            ],
            good: ["a1", "h1", "a8", "h8"],
            bad: ["b2", "g2", "b7", "g7"],
            labels: {
              a1: "★",
              h1: "★",
              a8: "★",
              h8: "★",
              b2: "X",
              g2: "X",
              b7: "X",
              g7: "X",
              b1: "C",
              a2: "C",
              g1: "C",
              h2: "C",
              a7: "C",
              b8: "C",
              h7: "C",
              g8: "C",
            },
          },
          alt: "Una scacchiera di Reversi vuota. I quattro angoli sono cerchiati di verde lime e segnati con una stella. Le caselle in diagonale accanto a ogni angolo (b2, g2, b7, g7) sono segnate con X e cerchiate d'arancione. Le caselle sul bordo accanto a ogni angolo sono segnate con C.",
          caption:
            "Gli angoli (★) sono le caselle migliori della scacchiera. Le caselle X stanno in diagonale accanto a un angolo, le caselle C accanto all'angolo sul bordo.",
        },
      ],
    },
    {
      heading: "Caselle X e caselle C: non regalare gli angoli",
      blocks: [
        {
          type: "p",
          text: "Le **caselle X** (b2, g2, b7 e g7) sono le più pericolose della scacchiera finché il loro angolo è vuoto. Se ci metti una pedina, spesso l'avversario ottiene una linea che parte dall'angolo e la attraversa. Le **caselle C** (le caselle del bordo accanto a un angolo, come b1 e a2) hanno lo stesso rischio lungo il bordo, anche se un po' meno spesso.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "reversi", rows: xBefore, bad: ["b2"] },
              alt: "Una posizione di Reversi. L'angolo a1 è vuoto. Il nero potrebbe giocare b2, la casella X, che girerebbe la pedina bianca in c3.",
              caption: "Tocca al nero. b2 gira c3, quindi sembra innocua...",
            },
            {
              diagram: {
                kind: "reversi",
                rows: xAfter,
                good: ["a1"],
                flips: ["b2", "c3", "d4"],
              },
              alt: "La stessa posizione dopo che il nero ha giocato b2. Ora il bianco può giocare nell'angolo a1, girando le pedine nere in b2, c3 e d4 lungo la diagonale fino alla sua pedina in e5.",
              caption:
                "...ma ora il bianco prende l'angolo a1 e rigira b2, c3 e d4.",
            },
          ],
        },
        {
          type: "p",
          text: "Una volta preso l'angolo, le sue caselle X e C smettono di essere pericolose e spesso sono buone caselle da riempire. Nel finale, giocare in una casella C può andare bene se l'avversario non può usarla per arrivare all'angolo. Nel dubbio, controlla: dopo la mia mossa, può giocare nell'angolo?",
        },
      ],
    },
    {
      heading: "Mobilità: gira meno, lascia meno risposte",
      blocks: [
        {
          type: "p",
          text: "La **mobilità** è il numero di mosse legali che hai. Se l'avversario ha solo una o due mosse, può essere costretto a giocarne una che odia, come una casella X. Stringi la sua mobilità con le **mosse tranquille**: mosse che girano poche pedine, meglio ancora se circondate da altre pedine invece di affacciarsi su caselle vuote.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: mobility,
            dots: ["b3", "c3", "d3", "f3", "b5", "d6"],
            good: ["d6"],
            bad: ["c3"],
          },
          alt: "Una posizione di metà partita a Reversi con il nero al tratto e sei mosse legali segnate. c3 è cerchiata d'arancione e d6 di verde lime.",
          caption:
            "Tocca al nero. c3 gira 4 pedine ma lascia al bianco 15 risposte. d6 ne gira solo 1 e ne lascia al bianco appena 6.",
        },
        {
          type: "p",
          text: "Le pedine che toccano caselle vuote si chiamano **pedine di frontiera**. Ognuna delle tue è un possibile appiglio per la prossima mossa dell'avversario, quindi cerca di tenere le pedine in un gruppo compatto con poche caselle vuote vicino, e lascia all'avversario le lunghe pareti aperte.",
        },
      ],
    },
    {
      heading: "I bordi: utili, ma non sempre sicuri",
      blocks: [
        {
          type: "p",
          text: "Le pedine sul bordo si possono girare solo lungo il bordo, quindi sono più difficili da attaccare di quelle al centro. Ma una pedina di bordo con caselle vuote da entrambi i lati può essere intrappolata, e prendere un bordo troppo presto spesso costa mobilità. Una buona mossa sul bordo è una che l'avversario non può attaccare subito dall'altro lato e che non apre la strada verso un angolo.",
        },
      ],
    },
    {
      heading: "Parità e finale",
      blocks: [
        {
          type: "p",
          text: "Verso la fine la scacchiera si spezza in piccole sacche di caselle vuote. Chi gioca l'**ultima mossa in una sacca** gira pedine che non si possono più rigirare, quindi conviene chiudere le sacche tu. Questa idea si chiama **parità**: se nessuno dei due passa, chi muove per secondo ha l'ultima mossa dell'intera partita, e in generale conviene rispondere alla mossa dell'avversario nella stessa sacca e lasciare sacche dispari in cui puoi giocare per ultimo.",
        },
        {
          type: "ol",
          items: [
            "Conta le caselle vuote di ogni sacca prima di scegliere dove giocare.",
            "Preferisci le mosse che lasciano all'avversario nessuna mossa buona in una sacca, o nessuna mossa e basta. Un suo passo ti regala un turno in più.",
            "Con una decina di caselle rimaste, smetti di ragionare sulla strategia e conta: quale mossa ti dà più pedine alla fine?",
          ],
        },
      ],
    },
    {
      heading: "Allenati su GameLake",
      blocks: [
        {
          type: "p",
          text: "Gioca contro Hops in modalità **Facile**, **Medio** o **Difficile**, oppure sfida un amico sullo stesso schermo. Facile guarda una sola mossa avanti e spesso regala angoli, quindi è un buon posto per esercitarti a prenderli. Medio guarda due mosse avanti, mentre Difficile ne guarda cinque e gioca alla perfezione le ultime dieci caselle.",
        },
        {
          type: "p",
          text: "Premi **Insegnami** per un suggerimento in qualsiasi momento. Hops cerchia una mossa forte e ti dà la ragione più semplice: prendere un angolo, bloccarne uno, evitare una casella vicina a un angolo vuoto (cerchio arancione), lasciarti meno risposte oppure, verso la fine, il margine di vittoria esatto che ha contato.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore strategia a Reversi?",
      "Prendi gli angoli, evita le caselle vicine agli angoli vuoti e tieni l'avversario a corto di mosse girando poche pedine a metà partita. Conta le pedine solo alla fine.",
    ],
    [
      "Conviene girare tante pedine a Reversi?",
      "Di solito no, prima del finale. Girare molto dà all'avversario più mosse e più bersagli. Le mosse tranquille che girano una o due pedine sono spesso più forti.",
    ],
    [
      "Cosa sono le caselle X e le caselle C?",
      "Le caselle X (b2, g2, b7, g7) stanno in diagonale accanto a un angolo; le caselle C stanno accanto a un angolo lungo il bordo. Finché quell'angolo è vuoto, giocarci spesso permette all'avversario di prenderlo.",
    ],
    [
      "Chi muove per primo a Reversi?",
      "Per tradizione muove per primo il lato scuro. Su GameLake muove per primo il nero (tu).",
    ],
    [
      "Reversi può finire in parità?",
      "Sì. Se i due giocatori hanno lo stesso numero di pedine quando nessuno può muovere, la partita è patta.",
    ],
    [
      "Chi ha inventato Reversi?",
      "Reversi nasce in Inghilterra negli anni Ottanta dell'Ottocento. Due inglesi, Lewis Waterman e John W. Mollett, sostennero entrambi di averlo inventato nel 1883.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "how-to-win-checkers",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
