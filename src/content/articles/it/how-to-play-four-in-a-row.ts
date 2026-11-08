import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-four-in-a-row",
  slug: "regole-forza-4",
  game: "connect4",
  title: "Come si gioca a Forza 4: le regole per principianti",
  seoTitle: "Come si gioca a Forza 4: le regole per principianti | GameLake",
  description:
    "Le regole di Forza 4 in parole semplici: la griglia 7×6, come far cadere i gettoni, i quattro modi di vincere, chi inizia, il pareggio e le domande più comuni.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Forza 4 si gioca su una griglia verticale di **7 colonne e 6 righe**. A turno, i due giocatori lasciano cadere un gettone in una colonna che non sia piena, e il gettone scende fino allo **spazio libero più in basso**. Vince chi per primo allinea **quattro gettoni** in orizzontale, in verticale o in diagonale. Se tutti i 42 spazi si riempiono senza nessun poker di gettoni, la partita finisce in pareggio.",
  sections: [
    {
      heading: "Cosa serve per giocare",
      blocks: [
        {
          type: "p",
          text: "Serve una griglia verticale con 7 colonne e 6 righe (42 spazi) e 21 gettoni per ciascuno di due colori. Sono esattamente quelli che servono per riempire ogni spazio, quindi non finiscono mai. Il gioco è stato venduto con molti nomi, ma in Italia lo conosciamo tutti come Forza 4: è la versione che Milton Bradley lanciò nel 1974 con il nome Connect 4. Le regole qui sotto sono quelle standard, valide per tutte le versioni.",
        },
        {
          type: "p",
          text: "Per imparare non ti serve nemmeno una scacchiera: [Forza 4 su GameLake](/it/giochi/forza-4/) usa la stessa griglia 7×6, con gettoni verdi per te e arancioni per Hops la tartaruga o per un amico.",
        },
      ],
    },
    {
      heading: "Le regole, passo dopo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Ogni giocatore sceglie un colore. Decidete chi inizia (vedi sotto).",
            "Al tuo turno, lascia cadere **un gettone** dall'alto in una qualsiasi colonna che abbia ancora spazio.",
            "Il gettone scende dritto fino allo spazio libero più in basso di quella colonna. Non puoi metterlo più in alto né in mezzo alla griglia.",
            "Si gioca a turno. Non puoi saltare il turno, spostare un gettone già giocato né giocarne due insieme.",
            "Il primo giocatore con **quattro gettoni dello stesso colore in linea retta** vince subito.",
            "Se la griglia si riempie e nessuno ha fatto quattro in fila, la partita è un **pareggio**.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              "...O...",
              "..GGO..",
            ],
            arrows: [3],
            highlight: ["3,3"],
          },
          alt: "Una griglia di Forza 4 con cinque gettoni in basso. Una freccia indica la colonna centrale, e un cerchio segna lo spazio vuoto subito sopra il gettone arancione di quella colonna.",
          caption:
            "Il verde lascia cadere un gettone nella colonna centrale. Il gettone scende oltre gli spazi vuoti e si ferma sopra il gettone arancione (cerchiato).",
        },
        {
          type: "p",
          text: "È la regola della gravità a rendere speciale il gioco. Puoi giocare solo sopra ciò che c'è già, quindi ogni gettone che lasci cadere libera anche lo spazio sopra di sé, per te o per il tuo avversario.",
        },
      ],
    },
    {
      heading: "I quattro modi di vincere",
      blocks: [
        {
          type: "p",
          text: "Una linea di quattro può andare in quattro direzioni: in **orizzontale** lungo una riga, in **verticale** lungo una colonna, oppure lungo una delle due **diagonali**. Contano tutte allo stesso modo. Anche cinque o più gettoni in fila vincono, perché contengono un quattro.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  ".......",
                  ".......",
                  ".OOO...",
                  ".GGGG..",
                ],
                highlight: ["5,1", "5,2", "5,3", "5,4"],
              },
              alt: "Quattro gettoni verdi affiancati lungo la riga in basso, cerchiati, con tre gettoni arancioni sopra.",
              caption: "In orizzontale.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..GO...",
                  "..GO...",
                  "..GO...",
                ],
                highlight: ["2,2", "3,2", "4,2", "5,2"],
              },
              alt: "Quattro gettoni verdi impilati in una colonna, cerchiati, accanto a tre gettoni arancioni nella colonna vicina.",
              caption: "In verticale, lungo una colonna.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "....G..",
                  "...GO..",
                  "..GGO..",
                  ".GOOGO.",
                ],
                highlight: ["5,1", "4,2", "3,3", "2,4"],
              },
              alt: "Quattro gettoni verdi che salgono in diagonale da in basso a sinistra verso in alto a destra, cerchiati, appoggiati su altri gettoni.",
              caption: "In diagonale, salendo verso destra.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..OG...",
                  "..OGG..",
                  ".OGOOG.",
                ],
                highlight: ["2,2", "3,3", "4,4", "5,5"],
              },
              alt: "Quattro gettoni verdi in diagonale da in alto a sinistra verso in basso a destra, cerchiati, appoggiati su altri gettoni.",
              caption: "In diagonale, scendendo verso destra.",
            },
          ],
        },
        {
          type: "p",
          text: "Contando tutte le posizioni della griglia, ci sono **69 possibili linee di quattro**: 24 orizzontali, 21 verticali e 24 diagonali. Le diagonali sono quelle che i principianti notano meno, sia in attacco sia in difesa: controllale a ogni turno.",
        },
      ],
    },
    {
      heading: "Chi inizia?",
      blocks: [
        {
          type: "p",
          text: "Le regole non lo stabiliscono, quindi mettetevi d'accordo prima di cominciare: testa o croce, inizia il più giovane, oppure inizia chi ha perso la partita precedente. Conviene alternarsi, perché iniziare è un vero vantaggio. Un'analisi al computer del 1988 ha dimostrato che il primo giocatore può sempre vincere, giocando in modo perfetto, se parte dalla colonna centrale.",
        },
        {
          type: "p",
          text: "Ma nessuno gioca in modo perfetto, quindi nella pratica anche il secondo giocatore vince tantissime partite. Su GameLake la prima mossa si alterna dopo ogni partita, così puoi allenarti da entrambe le parti.",
        },
      ],
    },
    {
      heading: "Come finisce una partita",
      blocks: [
        {
          type: "ul",
          items: [
            "**Una vittoria.** La partita si ferma nel momento in cui qualcuno completa quattro in fila, anche se la mossa serve pure a bloccare l'altro giocatore. La vittoria più rapida possibile arriva con il 4° gettone del primo giocatore, cioè il 7° gettone della partita.",
            "**Un pareggio.** Tutti i 42 spazi sono pieni e nessuno ha fatto quattro in fila. Tra principianti i pareggi sono rari, perché di solito qualcuno lascia una linea aperta da qualche parte, ma diventano più frequenti quando entrambi imparano a bloccare bene.",
          ],
        },
      ],
    },
    {
      heading: "Le domande sulle regole più comuni",
      blocks: [
        {
          type: "table",
          head: ["Domanda", "Risposta"],
          rows: [
            [
              "Posso mettere un gettone dove voglio?",
              "No. Cade sempre nello spazio libero più in basso della colonna che scegli.",
            ],
            [
              "Posso giocare in una colonna piena?",
              "No. Quando una colonna contiene 6 gettoni è chiusa fino a fine partita.",
            ],
            ["Le diagonali contano?", "Sì, in entrambe le direzioni."],
            [
              "Cinque in fila vincono?",
              "Sì. Qualsiasi linea che includa quattro tuoi gettoni in fila vince.",
            ],
            [
              "Devo bloccare l'avversario?",
              "Nessuna regola lo impone, ma se ha tre in fila con il quarto spazio giocabile, vince al turno dopo a meno che tu non lo blocchi.",
            ],
            ["Posso passare?", "No. A ogni turno devi lasciare cadere un gettone."],
          ],
        },
      ],
    },
    {
      heading: "Giocare su GameLake",
      blocks: [
        {
          type: "p",
          text: "Tocca (o clicca) una colonna per lasciar cadere il tuo gettone verde. Puoi giocare contro **Hops la tartaruga** in modalità Facile, Medio o Difficile: Facile guarda un paio di mosse avanti, Medio quattro e Difficile sei, il che rende il livello Difficile una vera sfida. Scegli **2 giocatori** per sfidare un amico sullo stesso telefono o computer, passandovelo a ogni turno. È gratis, funziona nel browser e non serve scaricare nulla.",
        },
      ],
    },
    {
      heading: "Tre consigli per le prime partite",
      blocks: [
        {
          type: "ol",
          items: [
            "**Parti dalla colonna centrale.** Gli spazi al centro fanno parte di più linee possibili rispetto a quelli ai bordi, quindi ti danno più modi di fare quattro.",
            "**Controlla le minacce prima di ogni mossa.** Cerca ogni tris dell'avversario con un quarto spazio che non puoi ignorare, e bloccalo.",
            "**Non lasciare cadere un gettone proprio sotto uno spazio che serve all'avversario.** Gli permetteresti di giocarci sopra e vincere.",
          ],
        },
        {
          type: "p",
          text: "Quando vuoi andare oltre, la nostra [guida alla strategia vincente di Forza 4](/it/guide/come-vincere-a-forza-4/) spiega le doppie minacce e l'idea delle righe pari e dispari che usano i giocatori più forti.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si gioca a Forza 4?",
      "A turno, i giocatori lasciano cadere un gettone in una colonna di una griglia verticale 7×6. Ogni gettone scende fino allo spazio libero più in basso. Vince chi per primo mette quattro gettoni in linea, in orizzontale, in verticale o in diagonale.",
    ],
    [
      "Quanti gettoni ha ogni giocatore?",
      "21 a testa. La griglia ha 42 spazi, quindi insieme i due giocatori possono riempirla esattamente.",
    ],
    [
      "In Forza 4 contano anche le diagonali?",
      "Sì. Quattro in fila in diagonale, in qualsiasi direzione, vincono proprio come una riga o una colonna.",
    ],
    [
      "Cosa succede se la griglia si riempie?",
      "Se tutti i 42 spazi sono pieni e nessuno ha fatto quattro in fila, la partita finisce in pareggio.",
    ],
    [
      "Chi dovrebbe iniziare?",
      "Mettetevi d'accordo prima di cominciare e alternatevi tra una partita e l'altra. Chi inizia ha un vantaggio: giocando in modo perfetto, partire dalla colonna centrale porta sempre alla vittoria.",
    ],
    [
      "Si può giocare a Forza 4 da soli?",
      "Sì. Su GameLake puoi sfidare Hops la tartaruga in modalità Facile, Medio o Difficile, oppure scegliere 2 giocatori per giocare con un amico su un solo dispositivo.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "tic-tac-toe-strategy",
    "how-to-play-reversi",
  ],
};

export default article;
