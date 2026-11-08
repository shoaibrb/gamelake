import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "water-sort-puzzle-tips",
  slug: "trucchi-water-sort-puzzle",
  game: "watersort",
  title: "Trucchi per Water Sort: come risolvere ogni livello",
  seoTitle: "Trucchi per Water Sort: come risolvere ogni livello | GameLake",
  description:
    "Come risolvere i livelli di Water Sort: proteggi la provetta vuota, guarda cosa scopre ogni travaso, completa presto e usa Annulla, + Provetta e Insegnami.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per risolvere un puzzle Water Sort, tieni libera il più a lungo possibile una **provetta vuota** e, prima di ogni travaso, controlla **quale colore scopre** e dove potrà andare dopo. Completa una provetta ogni volta che un travaso la riempie, non spargere un colore su più provette e usa Annulla presto, non tardi. Su GameLake ogni livello viene controllato prima da un risolutore, quindi una via d'uscita esiste sempre.",
  sections: [
    {
      heading: "Le regole in 30 secondi",
      blocks: [
        {
          type: "ul",
          items: [
            "Tocca una provetta per sollevarla, poi tocca un'altra provetta per versarci dentro.",
            "L'acqua si versa solo sullo **stesso colore** o in una **provetta vuota**.",
            "Ogni provetta contiene **4 strati**. Tutti gli strati del colore in cima si versano insieme, finché c'è posto; il resto rimane dov'è.",
            "Una provetta piena di un solo colore riceve un tappo a ninfea ed è completata. Per vincere, metti ogni colore nella sua provetta.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[0, 2, 1, 1], [3, 1], []],
            pour: [0, 1],
          },
          alt: "Tre provette. La prima contiene rosso, blu e due strati di giallo in cima. La seconda contiene verde con un giallo in cima. La terza è vuota. Una freccia mostra un travaso dalla prima provetta alla seconda.",
          caption:
            "I due strati di giallo si versano insieme sul giallo, riempiendo la seconda provetta. Versare il giallo sul verde non sarebbe permesso.",
        },
        {
          type: "p",
          text: "Se la provetta di arrivo ha posto solo per una parte del colore in cima, si sposta solo quella parte. Tre strati di giallo versati in una provetta con un solo posto libero spostano un giallo e ne lasciano due indietro, cosa che di rado ti conviene.",
        },
      ],
    },
    {
      heading: "Trucco 1: proteggi la provetta vuota",
      blocks: [
        {
          type: "p",
          text: "Ogni livello di GameLake parte con **due provette vuote**, e sono la cosa più preziosa sulla scacchiera. Una provetta vuota è l'unico posto dove puoi mettere un colore che non ha altro posto dove andare, ed è così che porti alla luce gli strati sepolti.",
        },
        {
          type: "p",
          text: "Cerca di non riempire una provetta vuota con un colore che poi resterà lì fermo. Un buon uso della provetta vuota è un travaso che ti permette di svuotarla di nuovo presto, oppure che avvia una provetta che puoi completare: lo stesso colore che arriva da altre due o tre provette nei travasi successivi.",
        },
      ],
    },
    {
      heading: "Trucco 2: guarda cosa scopre ogni travaso",
      blocks: [
        {
          type: "p",
          text: 'Ogni travaso rivela lo strato sottostante. Prima di versare, chiediti: quando questo colore si sarà spostato, dove va quello sotto? Se la risposta è "da nessuna parte", il travaso rischia di spostare solo il problema. Se il colore sotto può andare subito su un colore uguale, di solito il travaso è una buona mossa.',
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0, 4], [3, 0], []],
                pour: [0, 2],
              },
              alt: "La prima provetta contiene blu, rosso, rosso e viola in cima. La seconda contiene verde e rosso. La terza è vuota. Una freccia mostra il viola versato nella provetta vuota.",
              caption: "Parcheggia il viola nella provetta vuota...",
            },
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0], [3, 0], [4]],
                pour: [0, 1],
              },
              alt: "Ora la prima provetta ha due strati di rosso in cima, e una freccia mostra che si versano sul rosso della seconda provetta.",
              caption:
                "...e i due rossi che nascondeva possono unirsi all'altro rosso.",
            },
          ],
        },
        {
          type: "p",
          text: 'È esattamente il modo in cui **Insegnami** spiega un travaso così: "Usa la provetta vuota per liberare il rosso sotto: versaci dentro il viola."',
        },
      ],
    },
    {
      heading: "Trucco 3: completa le provette quando puoi",
      blocks: [
        {
          type: "p",
          text: "Un travaso che completa una provetta vale quasi sempre la pena. Una provetta completata è fuori dai piedi per sempre, non può più essere bloccata e hai un colore in meno a cui pensare.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [
              [1, 1, 1],
              [2, 0, 1],
              [0, 0, 2],
            ],
            pour: [1, 0],
            good: [0],
          },
          alt: "La prima provetta contiene tre strati di giallo. La seconda contiene blu, rosso e un giallo in cima. Una freccia mostra il giallo versato nella prima provetta, che diventa piena di giallo.",
          caption:
            "Un solo travaso completa la provetta gialla, che riceve il suo tappo a ninfea.",
        },
      ],
    },
    {
      heading: "Trucco 4: tieni insieme ogni colore",
      blocks: [
        {
          type: "p",
          text: "Spargere un colore su due provette a metà ti costa travasi in più dopo, perché dovrai raccoglierlo di nuovo, e occupa spazio che serve ad altri colori. Quando due provette hanno in cima lo stesso colore, versa il **mucchio più piccolo su quello più grande**, così il più grande diventa la casa di quel colore.",
        },
        {
          type: "p",
          text: "Un colore che sta proprio sul **fondo** di una provetta è il candidato naturale a diventare il colore finale di quella provetta: quando tutto ciò che sta sopra se n'è andato, gli altri strati di quel colore si possono versare direttamente dentro.",
        },
      ],
    },
    {
      heading: "Trucco 5: pensa due o tre travasi avanti",
      blocks: [
        {
          type: "ol",
          items: [
            "Cerca i travasi che completano una provetta. Fai prima quelli.",
            "Cerca i travasi su un colore uguale che scoprono anche un colore con un posto dove andare.",
            "Solo dopo usa una provetta vuota, scegliendo il travaso che libera lo strato più utile sotto.",
            "Se ogni opzione ti lascia senza provette vuote e senza cime uguali, fermati e usa Annulla prima di restare in trappola.",
          ],
        },
        {
          type: "tip",
          text: "Meno travasi fai, più stelle ottieni. Pareggia la mossa migliore di Hops (il **par** del livello) per tre stelle; restare entro circa un quarto in più del par, più uno, vale comunque due stelle.",
        },
      ],
    },
    {
      heading: "Quando sei bloccato: Annulla, + Provetta, ricomincia o Insegnami",
      blocks: [
        {
          type: "table",
          head: ["Modalità", "Colori", "Annulla per livello", "+ Provetta"],
          rows: [
            ["Facile", "4–5", "5", "Sì, una volta per livello"],
            ["Medio", "7–8", "3", "Sì, una volta per livello"],
            ["Difficile", "10–12", "1", "No"],
            ["Ogni giorno", "9", "2", "No"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Annulla** ritira l'ultimo travaso. Ne hai solo pochi per livello, quindi usali per tornare indietro dopo un errore, non per fare esperimenti.",
            "**+ Provetta** aggiunge una provetta vuota extra in Facile e Medio. Aiuta molto quando la scacchiera è piena, quindi tienila per quando ti serve davvero.",
            "**Ricomincia** riporta il livello all'inizio e ti restituisce gli Annulla.",
            "**Insegnami** calcola una linea vincente a partire da dove sei e spiega il prossimo travaso con parole semplici. Se non c'è più nessuna linea vincente, te lo dice, così sai che devi annullare o ricominciare.",
          ],
        },
      ],
    },
    {
      heading: "Ogni livello di Water Sort è risolvibile?",
      blocks: [
        {
          type: "p",
          text: "Su GameLake, sì. Ogni livello viene generato a caso, poi un risolutore cerca un modo per ordinarlo prima che tu lo veda. I livelli che il risolutore non riesce a ordinare, e quelli troppo facili, vengono scartati. Il numero di travasi della linea migliore del risolutore diventa il par del livello. Quindi, se sei bloccato, il livello non è rotto: un travaso precedente ti ha portato fuori dalla strada vincente, e Annulla, Ricomincia o Insegnami ti ci riportano.",
        },
        {
          type: "p",
          text: "Chi ha difficoltà con i colori può ordinare per forma: ogni colore ha il suo simbolo su ogni strato, come un cuore, una stella, una goccia, una foglia o una luna.",
        },
      ],
    },
  ],
  faq: [
    [
      "Ogni livello di Water Sort è risolvibile?",
      "Su GameLake, sì. Ogni livello viene controllato da un risolutore prima che tu giochi, quindi fin dall'inizio esiste sempre una linea vincente.",
    ],
    [
      "Quanti strati contiene ogni provetta?",
      "Quattro. Una provetta con quattro strati dello stesso colore è completata e riceve un tappo a ninfea.",
    ],
    [
      "Si può versare su un colore diverso in Water Sort?",
      "No. L'acqua si versa solo sullo stesso colore o in una provetta vuota.",
    ],
    [
      "Cosa faccio quando sono bloccato in Water Sort?",
      "Annulla qualche travaso, aggiungi la provetta extra in Facile o Medio, oppure ricomincia. Insegnami mostra un travaso che porta ancora alla vittoria, o ti dice che non c'è più nessuna linea vincente.",
    ],
    [
      "Come si ottengono tre stelle?",
      "Risolvi il livello con lo stesso numero di travasi della mossa migliore di Hops (par) o meno. Qualche travaso oltre il par vale comunque due stelle.",
    ],
  ],
  related: [
    "how-to-play-water-sort-puzzle",
    "block-puzzle-tips",
    "how-to-solve-nonograms",
  ],
};

export default article;
