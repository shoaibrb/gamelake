import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "minesweeper-rules-and-history",
  slug: "regole-e-storia-campo-minato",
  game: "minesweeper",
  title: "Regole e storia di Campo minato: chi lo ha inventato?",
  seoTitle: "Campo minato: regole e storia del gioco | GameLake",
  description:
    "Le regole di Campo minato spiegate semplice, le dimensioni classiche del campo e la vera storia: Mined-Out, Mines e la versione Microsoft del 1990.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "In Campo minato apri le caselle di una griglia evitando le mine nascoste. Ogni casella aperta mostra quante mine la toccano e vinci quando hai aperto tutte le caselle che non sono mine. La versione più famosa, **Campo minato di Microsoft**, è stata scritta da **Curt Johnson e Robert Donner** ed è uscita nel **1990** nella Microsoft Entertainment Pack, per poi arrivare con Windows 3.1 nel 1992.",
  sections: [
    {
      heading: "Le regole di Campo minato",
      blocks: [
        {
          type: "ol",
          items: [
            "**Il campo** è una griglia di caselle chiuse. Sotto alcune di loro sono nascoste un certo numero di mine.",
            "**Apri una casella** cliccandola o toccandola. Se è una mina, la partita è finita.",
            "**Leggi il numero.** Una casella sicura mostra quante mine ci sono nelle otto caselle intorno a lei (sopra, sotto, a sinistra, a destra e le quattro diagonali).",
            "**Le caselle vuote** non hanno mine intorno, quindi il gioco apre da solo tutte le caselle vicine: ecco perché un solo clic può liberare una zona enorme.",
            "**Metti una bandierina** sulle caselle che secondo te nascondono una mina (di solito con il clic destro; sul telefono con una pressione lunga o con la modalità bandierina). Una casella con la bandierina non si apre per sbaglio.",
            "**Vinci** quando hai aperto tutte le caselle che non sono mine. Non sei obbligato a segnare le mine.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#F##", "1221", "....", "...."],
            focus: ["1,1"],
          },
          alt: "Un piccolo campo di Campo minato. La riga in alto è chiusa, con una bandierina sulla seconda casella. Sotto ci sono i numeri 1, 2, 2, 1 e poi caselle vuote aperte. Il 2 cerchiato tocca due mine tra le caselle chiuse sopra di lui.",
          caption:
            "I numeri contano le mine nelle otto caselle intorno. Il 2 cerchiato tocca la mina con la bandierina e un'altra.",
        },
        {
          type: "p",
          text: "Quasi tutte le versioni hanno anche un **contatore di mine** (mine meno bandierine messe) e un **cronometro**. In molte il primo clic è sempre sicuro e alcune permettono il **chord**: cliccando un numero che ha già tutte le sue mine segnate, si aprono le altre caselle vicine.",
        },
      ],
    },
    {
      heading: "Dimensioni del campo e livelli di difficoltà",
      blocks: [
        {
          type: "p",
          text: "I livelli classici di Windows sono diventati lo standard che la maggior parte delle versioni copia:",
        },
        {
          type: "table",
          head: ["Livello", "Campo", "Mine"],
          rows: [
            ["Principiante", "8×8 o 9×9", "10"],
            ["Intermedio", "16×16", "40"],
            ["Esperto", "30×16", "99"],
          ],
        },
        {
          type: "p",
          text: "I livelli di GameLake sono pensati per gli schermi dei telefoni: **Facile** è 9×9 con 10 pesci palla (la versione del lago delle mine), **Medio** è 14×10 con 21 e **Difficile** è 18×12 con 36. C'è anche un lago **Ogni giorno**, con lo stesso campo per tutti i giocatori.",
        },
      ],
    },
    {
      heading: "Chi ha inventato Campo minato?",
      blocks: [
        {
          type: "p",
          text: "Non esiste un unico inventore. L'idea di scoprire una griglia evitando mine nascoste era già comparsa in diversi giochi prima della versione famosa:",
        },
        {
          type: "ul",
          items: [
            "**Mined-Out** (1983), un gioco per il computer ZX Spectrum di Ian Andrew, pubblicato da Quicksilva, in cui dovevi attraversare un campo minato mentre il gioco ti diceva quante mine avevi accanto, ma non dove.",
            "**Mines** (1987), di Tom Anderson per le workstation Unix, è un altro dei primi giochi di sminamento.",
          ],
        },
        {
          type: "p",
          text: "La versione che ha reso il gioco famoso in tutto il mondo è **Campo minato di Microsoft**. L'hanno creata **Curt Johnson** e **Robert Donner**, entrambi dipendenti Microsoft all'epoca. Johnson l'ha scritta in origine per OS/2 di IBM e Donner l'ha portata su Windows. Johnson ha raccontato che il progetto si ispirava a un altro gioco (non, ha detto, a Mined-Out), ma quale sia non si è mai chiarito: diffida quindi di qualunque fonte che indichi un solo «inventore».",
        },
      ],
    },
    {
      heading: "Quando è nato Campo minato?",
      blocks: [
        {
          type: "table",
          head: ["Anno", "Cosa è successo"],
          rows: [
            ["1983", "Esce Mined-Out per lo ZX Spectrum."],
            ["1987", "Compare Mines, un gioco di sminamento per Unix."],
            [
              "1990",
              "Esce per la prima volta Campo minato di Microsoft, nella Microsoft Entertainment Pack per Windows.",
            ],
            [
              "1992",
              "Campo minato entra nell'installazione standard di Windows 3.1, al posto di Reversi.",
            ],
            [
              "2000",
              "Uno studio di matematica dimostra che stabilire se una posizione di Campo minato è coerente è un problema NP-completo, uno dei problemi difficili dell'informatica.",
            ],
            [
              "2007",
              "Il nuovo Windows Vista aggiunge il tema «Giardino fiorito», con fiori al posto delle mine.",
            ],
            [
              "2012",
              "Windows 8 non include più Campo minato; Microsoft lo pubblica invece come app gratuita nel suo store.",
            ],
          ],
        },
        {
          type: "p",
          text: "Campo minato si è diffuso così tanto perché per vent'anni è arrivato gratis con Windows. Si dice spesso che abbia avuto anche un effetto collaterale utile: come il Solitario ha insegnato a trascinare con il mouse, Campo minato ha abituato i nuovi utenti a usare con precisione il clic sinistro e quello destro.",
        },
      ],
    },
    {
      heading: "Perché vale ancora la pena giocarci",
      blocks: [
        {
          type: "p",
          text: "Sotto le mine, Campo minato è un rompicapo di logica, più vicino al Sudoku che a un gioco di fortuna. Quando impari a leggere i numeri insieme, schemi come 1-2-1 iniziano a saltarti all'occhio e puoi liberare interi campi senza un solo clic rischioso. La nostra guida su [come vincere a Campo minato](/it/guide/come-vincere-a-campo-minato/) ti mostra quegli schemi con tanto di diagrammi.",
        },
        {
          type: "p",
          text: "Il Campo minato di GameLake è fatto per i touch screen e ogni campo si risolve con la sola logica, quindi non devi mai tirare a indovinare. Se ti blocchi, **Insegnami** ti mostra quali numeri leggere e ti spiega la mossa successiva.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quali sono le regole di Campo minato?",
      "Apri tutte le caselle che non sono mine. Ogni casella aperta mostra quante mine la toccano, diagonali comprese. Usa quei numeri per capire dove sono le mine, segnale con una bandierina ed evita di aprirle.",
    ],
    [
      "Chi ha inventato Campo minato?",
      "Nessuno in particolare. Tra i giochi precedenti di caccia alle mine ci sono Mined-Out (1983) e Mines (1987). Campo minato di Microsoft, la versione famosa, è stato realizzato da Curt Johnson e Robert Donner.",
    ],
    [
      "Quando è nato Campo minato?",
      "Campo minato di Microsoft è uscito per la prima volta nel 1990 nella Microsoft Entertainment Pack ed è entrato in Windows 3.1 nel 1992. Giochi simili esistevano già dal 1983.",
    ],
    [
      "Cosa significano i numeri in Campo minato?",
      "Quante mine ci sono nelle otto caselle intorno a quel numero. Una casella vuota significa zero.",
    ],
    [
      "Campo minato c'è ancora su Windows?",
      "Dal 2012 non è più incluso in Windows 8. Microsoft offre un'app gratuita di Campo minato nel suo store e puoi giocarci in qualsiasi browser, per esempio su GameLake.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-play-sudoku",
    "how-to-set-up-solitaire",
  ],
};

export default article;
