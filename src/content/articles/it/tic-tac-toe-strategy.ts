import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "tic-tac-toe-strategy",
  slug: "strategia-tris",
  game: "tictactoe",
  title: "Strategia del Tris: tutte le aperture spiegate",
  seoTitle: "Strategia del Tris: tutte le aperture spiegate | GameLake",
  description:
    "Angolo, centro o lato: ogni prima mossa del Tris, le risposte che tengono e quelle che perdono, più come creare una forchetta e come fermarla.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Nel Tris ci sono tre tipi di prima mossa: un **angolo**, il **centro** o un **lato**. Tutte e tre portano al pareggio con il gioco perfetto, ma cambia il numero di risposte che perdono. Contro un angolo, 7 risposte su 8 perdono e tiene solo il centro. Contro il centro, le 4 risposte sui lati perdono. Contro un lato, 4 risposte su 8 perdono. Ogni vittoria nasce da una **forchetta**, e ogni difesa sicura ne blocca una prima che si formi.",
  sections: [
    {
      heading: "Le tre aperture in breve",
      blocks: [
        {
          type: "p",
          text: "Per simmetria esistono solo tre prime mosse diverse: i quattro angoli sono la stessa mossa ruotata, e lo stesso vale per i quattro lati. Abbiamo controllato ogni risposta a ciascuna con un programma minimax, la stessa ricerca completa che usa Hops la tartaruga a livello Difficile, e le abbiamo divise tra quelle che tengono il pareggio e quelle che perdono contro il gioco corretto.",
        },
        {
          type: "table",
          head: [
            "X apre in…",
            "Risposte di O che tengono il pareggio",
            "Risposte di O che perdono",
          ],
          rows: [
            ["**Un angolo**", "Il centro (1 su 8)", "Tutte le altre 7"],
            ["**Il centro**", "Un angolo qualsiasi (4 su 8)", "Un lato qualsiasi (4)"],
            [
              "**Un lato**",
              "Il centro, i due angoli accanto a X o il lato opposto (4 su 8)",
              "I due lati accanto a X o i due angoli lontani (4)",
            ],
          ],
          caption:
            "Verificato con una ricerca al computer su ogni posizione. X muove sempre per primo.",
        },
        {
          type: "p",
          text: "Quindi l'angolo è l'apertura migliore nella pratica: è sicuro quanto il centro e lascia all'avversario il sentiero più stretto. Se giochi per secondo, la tabella è tutto il tuo piano difensivo in tre righe. In questa guida vediamo le aperture una alla volta. Per la versione breve, leggi [come vincere a Tris ogni volta](/it/guide/come-vincere-a-tris/).",
        },
      ],
    },
    {
      heading: "Apertura d'angolo: come perdono le risposte sbagliate",
      blocks: [
        {
          type: "p",
          text: "Ogni risposta perdente a un angolo finisce allo stesso modo: X crea una minaccia, O è costretto a bloccare, e la mossa successiva di X minaccia due linee insieme. Due esempi che nella maggior parte delle guide non trovi:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "O2", "O4", "", "", "X3", "", "X5"],
                highlight: [4, 7],
              },
              alt: "X1 in alto a sinistra, O2 in alto a destra, X3 in basso a sinistra, O4 al centro a sinistra, X5 in basso a destra. Il centro e la casella in basso al centro sono cerchiati come le due caselle vincenti di X.",
              caption:
                "O prende l'**altro angolo** dello stesso lato. X3 minaccia la colonna di sinistra, O4 blocca, e X5 crea una forchetta sulla riga in basso e sulla diagonale.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "X5", "", "X3", "O2", "", "", "O4"],
                highlight: [1, 6],
              },
              alt: "X1 in alto a sinistra, O2 al centro a destra, X3 al centro, O4 in basso a destra, X5 in alto a destra. La casella in alto al centro e quella in basso a sinistra sono cerchiate come le due caselle vincenti di X.",
              caption:
                "O prende un **lato lontano**. X3 al centro minaccia la diagonale, O4 blocca, e X5 crea una forchetta sulla riga in alto e sull'altra diagonale.",
            },
          ],
        },
        {
          type: "p",
          text: "Le altre risposte perdenti funzionano allo stesso modo. Contro l'angolo opposto, X prende un terzo angolo, costringe al blocco sul lato in mezzo e crea la forchetta con l'ultimo angolo. Contro un lato accanto a X, X prende il centro, costringe al blocco nell'angolo lontano e crea la forchetta lungo il bordo.",
        },
        {
          type: "tip",
          text: "Se giochi con O, contro l'apertura d'angolo la regola è semplice: **prendi sempre il centro**. Poi, se X prende l'angolo opposto, rispondi con un lato, mai con un angolo.",
        },
      ],
    },
    {
      heading: "Apertura al centro: la risposta d'angolo e una trappola a specchio",
      blocks: [
        {
          type: "p",
          text: "Se X parte dal centro, O deve rispondere in un angolo, e così tiene il pareggio. Il seguito più insidioso di X è l'**angolo opposto**. Ora il consiglio si ribalta: in questa posizione O deve prendere **un altro angolo**. Qualsiasi lato perde.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "O4", "X5", "", "X1", "", "", "", "X3"],
            highlight: [5, 6],
          },
          alt: "X1 al centro, O2 in alto a sinistra, X3 in basso a destra, O4 in alto al centro, X5 in alto a destra. La casella al centro a destra e quella in basso a sinistra sono cerchiate come le due caselle vincenti di X.",
          caption:
            "O4 su un lato minaccia la riga in alto, ma X5 la blocca e crea una forchetta sulla colonna di destra e sulla diagonale con la stessa mossa.",
        },
        {
          type: "p",
          text: "Confrontala con l'apertura d'angolo, dove O sta al centro tra due angoli di X e deve giocare un lato. Le posizioni si somigliano, ma chi possiede il centro decide la risposta giusta. Il test è lo stesso in entrambi i casi: dopo la tua mossa, X può fare una mossa che ti blocca **e** crea due minacce? Se sì, scegli un'altra casella.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "", "", "", "X1", "", "", "", "X3"],
            highlight: [2, 6],
            warn: [1, 3, 5, 7],
          },
          alt: "X1 al centro, O2 in alto a sinistra, X3 in basso a destra. I due angoli vuoti sono cerchiati in verde come sicuri; i quattro lati sono cerchiati in arancione come perdenti.",
          caption:
            "O deve muovere dopo centro, angolo, angolo opposto. Uno qualsiasi dei due angoli vuoti (verde) tiene. Ogni lato (arancione) perde.",
        },
      ],
    },
    {
      heading: "Apertura sul lato: rara, ed è questo il pericolo",
      blocks: [
        {
          type: "p",
          text: "Quasi nessuno apre su un lato, quindi quasi nessuno conosce la risposta. Metà delle risposte di O sono sicure: il centro, uno dei due angoli che toccano il segno di X o il lato direttamente opposto. L'altra metà perde, e le due che sembrano più naturali, i lati subito accanto a X, ne fanno parte.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["", "X1", "", "", "", "", "", "", ""],
                highlight: [0, 2, 4, 7],
                warn: [3, 5, 6, 8],
              },
              alt: "X1 sul lato in alto al centro. Cerchi verdi sui due angoli in alto, sul centro e sul lato in basso al centro; cerchi arancioni sui lati al centro a sinistra e a destra e su entrambi gli angoli in basso.",
              caption:
                "Contro un'apertura sul lato in alto, le risposte verdi tengono il pareggio e quelle arancioni perdono.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X3", "X1", "O4", "O2", "X5", "", "", "", ""],
                highlight: [7, 8],
              },
              alt: "X1 in alto al centro, O2 al centro a sinistra, X3 in alto a sinistra, O4 in alto a destra, X5 al centro. La casella in basso al centro e quella in basso a destra sono cerchiate come le due caselle vincenti di X.",
              caption:
                "O2 sul lato accanto a X perde: X3 minaccia la riga in alto, O4 blocca, e X5 crea una forchetta sulla colonna centrale e sulla diagonale.",
            },
          ],
        },
        {
          type: "p",
          text: "Le stesse tre mosse (angolo, blocco forzato, centro) battono anche una risposta in uno dei due angoli lontani. Vale la pena ricordarlo se giochi con X: l'apertura sul lato è una discreta arma a sorpresa contro chi conosce solo le regole di angolo e centro.",
        },
      ],
    },
    {
      heading: "Le forchette: come si vince ogni partita",
      blocks: [
        {
          type: "p",
          text: "Una forchetta è una singola mossa che ti lascia due linee a cui manca un solo segno. L'avversario può bloccarne una, e tu completi l'altra. In una partita tra due giocatori attenti, la forchetta è l'unico modo in cui qualcuno vince.",
        },
        {
          type: "p",
          text: "Le forchette nascono dalle caselle che stanno su molte linee. Il centro è su 4 delle 8 linee, ogni angolo su 3 e ogni lato solo su 2, ed è per questo che quasi ogni forchetta usa il centro o due angoli. Guarda i diagrammi: ogni X5 vincente sta dove si incrociano due linee di X.",
        },
        {
          type: "p",
          text: "L'altro ingrediente è la **mossa forzante**. Una forchetta richiede due mosse libere per prepararla, e in mezzo l'avversario ha un turno. Una minaccia risolve il problema: gli decide la risposta e mette il suo segno su una casella che non rovina il tuo piano.",
        },
      ],
    },
    {
      heading: "Come fermare una forchetta prima che arrivi",
      blocks: [
        {
          type: "p",
          text: "Bloccare una linea di due è facile da ricordare. Vedere una forchetta con una mossa di anticipo è la vera abilità difensiva. Quando l'avversario potrebbe fare una forchetta alla mossa successiva, hai due vie d'uscita:",
        },
        {
          type: "ol",
          items: [
            "**Prendi tu la casella della forchetta**, se ce n'è una sola.",
            "**Crea una minaccia tua** che lo costringa a bloccare su una casella che **non** sia per lui una casella di forchetta.",
          ],
        },
        {
          type: "p",
          text: "La seconda ha un tranello. Nella posizione angolo, centro, angolo opposto, se O prende un angolo crea sì una minaccia, ma il blocco forzato di X cade sull'ultimo angolo, che è proprio la casella della forchetta. X blocca e fa la forchetta con la stessa mossa. Una minaccia su un lato invece costringe X su un lato, dove non fa danni.",
        },
      ],
    },
    {
      heading: "Una lista di controllo che non perde mai",
      blocks: [
        {
          type: "p",
          text: "Scorri questa lista prima di ogni mossa e scegli la prima voce che si applica. L'abbiamo provata contro ogni possibile sequenza di mosse dell'avversario, giocando sia per primi sia per secondi, e non ha mai perso una partita.",
        },
        {
          type: "ol",
          items: [
            "**Vinci**: completa la tua linea di tre.",
            "**Blocca**: ferma la sua linea di due.",
            "**Forchetta**: crea due minacce insieme.",
            "**Ferma la sua forchetta**: prendi la casella della forchetta, o crea una minaccia il cui blocco non sia per lui una casella di forchetta.",
            "**Il centro**, se è libero.",
            "**L'angolo opposto** a uno dei suoi.",
            "**Un angolo libero qualsiasi.**",
            "**Un lato libero qualsiasi.**",
          ],
        },
      ],
    },
    {
      heading: "Allenati contro Hops",
      blocks: [
        {
          type: "p",
          text: "Nel [Tris di GameLake](/it/giochi/tris/) tu giochi con la X di gesso bianco e Hops con la O di gesso giallo, e dopo ogni partita la prima mossa si scambia, così ti alleni su entrambi i lati di ogni apertura. A livello **Facile** Hops fa una mossa a caso più spesso che no, e a **Medio** circa una mossa su quattro è casuale, quindi sono i livelli in cui le trappole di questa guida rendono di più. **Difficile** esamina ogni posizione, quindi un pareggio lì significa che hai difeso alla perfezione. Puoi anche scegliere **Sfida un amico** e provare l'apertura sul lato con una persona vera.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore prima mossa a Tris?",
      "Un angolo. Pareggia con il gioco perfetto come ogni apertura, ma 7 risposte su 8 perdono, quindi dà all'avversario più occasioni di sbagliare.",
    ],
    [
      "Cosa fare se l'avversario prende per primo un angolo?",
      "Prendi il centro. È l'unica risposta che non perde. Se poi lui prende l'angolo opposto, gioca un lato, non un angolo.",
    ],
    [
      "Cosa fare se l'avversario parte dal centro?",
      "Prendi un angolo; qualsiasi lato perde. Se poi lui prende l'angolo opposto al tuo, prendi uno dei due angoli rimasti.",
    ],
    [
      "E se chi muove per primo parte da un lato?",
      "Prendi il centro, un angolo che tocca il suo segno o il lato direttamente opposto. I due lati accanto al suo segno e i due angoli lontani perdono tutti.",
    ],
    [
      "Quante partite possibili ci sono a Tris?",
      "255.168 partite diverse, contando ogni ordine di mosse e fermandosi quando qualcuno vince. Rotazioni e riflessioni le riducono parecchio, e con il gioco perfetto ognuna delle tre aperture è un pareggio.",
    ],
    [
      "Il secondo giocatore può vincere a Tris?",
      "Solo se il primo sbaglia. Il primo giocatore può sempre forzare almeno un pareggio, e lo stesso vale per il secondo.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-play-four-in-a-row",
    "how-to-win-connect-4",
  ],
};

export default article;
