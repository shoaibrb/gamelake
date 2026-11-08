import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-chinese-checkers",
  slug: "regole-dama-cinese",
  game: "chinesecheckers",
  title: "Come si gioca a Dama cinese: regole e preparazione",
  seoTitle: "Come si gioca a Dama cinese: regole | GameLake",
  description:
    "Le regole della Dama cinese per 2-6 giocatori: la stella, passi e salti, catene di salti, il triangolo di arrivo, bersaglio bloccato e come si vince.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "La Dama cinese si gioca su una **stella a sei punte** in **2, 3, 4 o 6 giocatori**, ognuno con **10 biglie** in una punta della stella. Al tuo turno muovi una biglia: o fai **un passo** in una buca vuota vicina, oppure fai un **salto** sopra una sola biglia (di qualsiasi colore) fino alla buca vuota subito dietro, e puoi **concatenare i salti** finché riesci. Non si cattura niente. Vince chi per primo **riempie il triangolo opposto a quello di partenza**.",
  sections: [
    {
      heading: "La scacchiera e la preparazione",
      blocks: [
        {
          type: "p",
          text: "La scacchiera è una stella di **121 buche**: un esagono al centro con un triangolo di 10 buche su ciascuno dei sei lati. Ogni giocatore sceglie un colore e riempie un triangolo con le sue **10 biglie**. Il tuo obiettivo è il triangolo **esattamente opposto**.",
        },
        {
          type: "table",
          head: ["Giocatori", "Triangoli di partenza"],
          rows: [
            ["2", "Due punte opposte"],
            ["3", "Una punta sì e una no, così nessuno parte di fronte a un altro"],
            ["4", "Due coppie di punte opposte"],
            ["6", "Tutte e sei le punte"],
          ],
          caption: "In cinque non si può giocare in modo equo: uno dei giocatori non avrebbe nessuno di fronte.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            tint: [
              { camp: 3, color: 0 },
              { camp: 0, color: 1 },
            ],
          },
          alt: "Una scacchiera a stella a sei punte con dieci biglie rosa nella punta in basso e dieci biglie verde lime nella punta in alto. La punta di arrivo di ogni giocatore è colorata col suo colore: rosa in alto, lime in basso.",
          caption: "Una partita a due: il rosa parte dal basso e corre verso l'alto; il lime fa il contrario.",
        },
      ],
    },
    {
      heading: "Come si muove: passi e salti",
      blocks: [
        {
          type: "p",
          text: "I giocatori si alternano e a ogni turno muovono **una biglia**. La mossa può essere:",
        },
        {
          type: "ul",
          items: [
            "**Un passo:** vai in una delle sei buche accanto alla biglia, se è vuota.",
            "**Un salto:** scavalchi **una sola** biglia vicina, tua o di chiunque altro, e atterri nella buca vuota subito dietro.",
          ],
        },
        {
          type: "p",
          text: "Dopo un salto puoi **saltare ancora** dal punto in cui sei atterrato, in qualsiasi direzione, tutte le volte che riesci. Questa catena è il cuore del gioco: una bella catena può attraversare mezza scacchiera in un solo turno. Non puoi mescolare passi e salti: un passo chiude il tuo turno.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            marbles: ["-3,4:0", "-2,2:1"],
            path: ["-3,5", "-3,3", "-1,1"],
          },
          alt: "La scacchiera a stella. Una biglia rosa della prima fila della punta in basso salta sopra una biglia rosa subito davanti, poi sopra una biglia lime, e atterra due buche più avanti, indicato da una linea tratteggiata che finisce in un anello lime.",
          caption: "Due salti in un turno: prima sopra una tua biglia, poi sopra una dell'avversario. Non si cattura nulla: entrambe restano dove sono.",
        },
      ],
    },
    {
      heading: "Non si cattura niente",
      blocks: [
        {
          type: "p",
          text: "A differenza della [Dama](/it/giochi/dama/), le biglie scavalcate **restano sulla scacchiera**. Le biglie degli altri sono solo trampolini, e lo sono anche le tue. Per questo il centro si affolla e si anima, soprattutto quando si gioca in più persone.",
        },
      ],
    },
    {
      heading: "Arrivare nel triangolo di destinazione",
      blocks: [
        {
          type: "p",
          text: "Quando una biglia raggiunge il tuo triangolo di arrivo, può muoversi **al suo interno** ma non può più uscirne. Vince chi per primo riempie **tutte e 10 le buche** del suo obiettivo.",
        },
        {
          type: "p",
          text: "**Regola anti-blocco:** un avversario potrebbe lasciare una biglia nel tuo triangolo per fermarti. Con la regola moderna più diffusa, usata su GameLake, vinci appena **tutte le buche del tuo obiettivo sono piene** e **almeno una** di quelle biglie è tua. Quindi non conviene mai accamparsi nel triangolo di qualcun altro.",
        },
      ],
    },
    {
      heading: "Giocare su GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "Gioca a [Dama cinese](/it/giochi/dama-cinese/) contro Hops la tartaruga a livello **Facile, Medio o Difficile**, oppure con i suoi amici dello stagno ai tavoli più grandi.",
            "Scegli **Amici** per passarti un solo dispositivo, oppure gioca **Online** e manda un link: 2, 3, 4 o 6 giocatori.",
            "Tocca una biglia (o trascinala), poi una buca illuminata: un puntino indica un passo, un anello indica un salto.",
            "Sei in difficoltà? **Insegnami** ti mostra una buona mossa e ti spiega perché.",
          ],
        },
        {
          type: "p",
          text: "Per le tattiche, come le scale di salti e come evitare le biglie rimaste indietro, leggi la nostra [guida alla strategia della Dama cinese](/it/guide/strategia-dama-cinese/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quante biglie ha ogni giocatore alla Dama cinese?",
      "Dieci, che riempiono una punta della stella.",
    ],
    [
      "Alla Dama cinese si può saltare le proprie biglie?",
      "Sì. Puoi scavalcare qualsiasi biglia singola, tua o dell'avversario, purché la buca subito dietro sia vuota.",
    ],
    [
      "Alla Dama cinese si può saltare più di una volta?",
      "Sì. Dopo un salto puoi continuare a saltare dal punto in cui atterri, in qualsiasi direzione, finché ogni salto è valido.",
    ],
    [
      "In 5 si può giocare a Dama cinese?",
      "Non in modo equo: un giocatore non avrebbe nessuno di fronte. Si gioca in 2, 3, 4 o 6.",
    ],
    [
      "E se qualcuno lascia delle biglie nel mio triangolo?",
      "Con la regola moderna vinci quando tutte le buche del tuo obiettivo sono piene e almeno una biglia lì dentro è tua.",
    ],
    [
      "La Dama cinese viene dalla Cina?",
      "No. È stata inventata in Germania nel 1892 con il nome di Stern-Halma. Il nome Chinese Checkers arrivò dai venditori americani alla fine degli anni Venti.",
    ],
  ],
  related: ["chinese-checkers-strategy", "how-to-play-checkers", "checkers-rules-jumps-kings", "how-to-play-reversi"],
};

export default article;
