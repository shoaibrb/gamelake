import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "checkers-rules-jumps-kings",
  slug: "regole-dama-salti-e-dame",
  game: "checkers",
  title: "Regole della dama: salti, dame e mosse all'indietro",
  seoTitle: "Regole dama: salto multiplo, dama, indietro | GameLake",
  description:
    "Si può fare il salto multiplo a dama? La presa è obbligatoria? Si può muovere all'indietro? Regole ufficiali, regole di casa e altre versioni spiegate.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Nella dama americana: **sì, puoi fare salti multipli** (doppio, triplo...), finché lo stesso pezzo trova altri pezzi da saltare. **Sì, la presa è obbligatoria** quando c'è, ma puoi scegliere quale fare. **No, una pedina normale non può muoversi né catturare all'indietro**: solo la dama può. Il pezzo che arriva all'ultima riga diventa dama e il suo turno finisce lì.",
  sections: [
    {
      heading: "Si può fare il salto multiplo a dama?",
      blocks: [
        {
          type: "p",
          text: "Sì. Dopo un salto, se lo stesso pezzo può saltarne un altro dalla casella in cui è atterrato, **deve continuare** nello stesso turno. Non c'è un limite: un doppio salto, un triplo o anche più lungo è sempre una sola mossa, e il pezzo può cambiare diagonale tra un salto e l'altro. Ogni pezzo saltato viene rimosso.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w...w..",
              "....w...",
              "........",
              "....w...",
              "........",
              "..w.....",
              ".g...g..",
              "g...g...",
            ],
            paths: [["6,1", "4,3", "2,5", "0,3"]],
            captures: ["5,2", "3,4", "1,4"],
          },
          alt: "Una pedina verde acqua in basso a sinistra salta tre pezzi avorio di fila: due volte in alto a destra, poi in alto a sinistra fino all'ultima riga, dove diventa dama.",
          caption:
            "Un salto triplo. Il verde acqua salta tre pezzi avorio in una sola mossa, cambia direzione all'ultimo salto e atterra sull'ultima riga per diventare dama.",
        },
        {
          type: "h3",
          text: "Si può fare il salto triplo a dama?",
        },
        {
          type: "p",
          text: "Sì, e il regolamento lo tratta esattamente come un doppio salto: un pezzo, un turno, tanti salti quanti ne sono disponibili. Una **pedina** può saltare solo in avanti durante la sequenza, mentre una **dama** può saltare in avanti e all'indietro. Un pezzo non può saltare due volte lo stesso pezzo avversario nella stessa mossa.",
        },
      ],
    },
    {
      heading: "La presa è obbligatoria a dama?",
      blocks: [
        {
          type: "p",
          text: "Sì. Nella dama standard **la presa è obbligatoria**: se uno dei tuoi pezzi può saltare, devi fare una cattura invece di una mossa normale. Questa regola è ciò che rende la dama tattica, perché l'avversario può offrirti un pezzo sapendo che sei costretto a prenderlo.",
        },
        {
          type: "ul",
          items: [
            "**Scegli tu quale presa fare.** Se due pezzi diversi possono saltare, o se un pezzo può saltare in due direzioni, scegli quella che preferisci.",
            "**Non sei obbligato a prendere il maggior numero di pezzi.** Nella dama americana puoi scegliere un salto singolo anche se altrove c'è un doppio salto.",
            "**Devi però completare la sequenza** che hai iniziato. Non puoi fermarti a metà di un salto multiplo.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".....w.w",
              "w.w.....",
              "........",
              "........",
              ".w...w..",
              "..g...g.",
              "...g....",
              "........",
            ],
            must: ["5,2", "5,6"],
            paths: [
              ["5,2", "3,0"],
              ["5,6", "3,4"],
            ],
            crosses: ["5,4"],
          },
          alt: "Due pedine verde acqua hanno ciascuna un pezzo avorio in diagonale davanti e una casella vuota dietro, quindi entrambe possono saltare. Una terza pedina dietro di loro ha una mossa normale segnata con una croce perché non è permessa.",
          caption:
            "Il verde acqua può catturare con una qualsiasi delle due pedine cerchiate e sceglie quale. Una mossa normale, come quella barrata, non è permessa finché c'è una presa disponibile.",
        },
        {
          type: "h3",
          text: "Cos'è la «soffiata»?",
        },
        {
          type: "p",
          text: "Nelle partite più vecchie e informali, se non facevi una presa obbligatoria l'avversario poteva «soffiarti» il pezzo, cioè toglierti la pedina che avrebbe dovuto saltare. La soffiata non fa più parte del regolamento ufficiale. Oggi la mossa sbagliata si annulla e si fa invece la presa. Su GameLake il gioco non ti lascia fare una mossa normale quando c'è una cattura disponibile, quindi non puoi dimenticarla per distrazione.",
        },
      ],
    },
    {
      heading: "Si può muovere all'indietro a dama?",
      blocks: [
        {
          type: "p",
          text: "**Non con una pedina normale.** Nella dama americana una pedina si muove e cattura **solo in diagonale in avanti**, verso il lato dell'avversario. Non può fare un passo indietro e non può saltare un pezzo avversario che si trova dietro di lei, anche se la casella oltre è libera.",
        },
        {
          type: "p",
          text: "**La dama sì.** Quando una pedina viene promossa, si muove e cattura in diagonale in tutte e quattro le direzioni, una casella alla volta. Per questo la prima dama è spesso il punto di svolta della partita.",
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
                  "........",
                  "....g...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                highlight: ["3,4"],
                dots: ["2,3", "2,5"],
                crosses: ["5,2"],
              },
              alt: "Una pedina verde acqua con un pezzo avorio in diagonale dietro di sé. La pedina può andare nelle due caselle davanti, mentre la casella del salto all'indietro è barrata.",
              caption:
                "Una pedina non può catturare all'indietro: sono permesse solo le due mosse in avanti.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "....G...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,4", "5,2"]],
                captures: ["4,3"],
              },
              alt: "La stessa posizione, ma con una dama verde acqua al posto della pedina. La dama salta all'indietro sul pezzo avorio e lo cattura.",
              caption:
                "Una dama può: stessa posizione, ma ora il salto all'indietro è una cattura (e obbligatoria).",
            },
          ],
        },
      ],
    },
    {
      heading: "Dame e promozione: i dettagli",
      blocks: [
        {
          type: "ul",
          items: [
            "**Quando:** una pedina diventa dama appena arriva sull'ultima riga, sia con una mossa normale sia con un salto.",
            "**La promozione chiude il turno.** Se una pedina arriva all'ultima riga a metà di un salto multiplo, si ferma lì, anche se da dama potrebbe continuare a saltare. Potrà saltare al turno successivo.",
            "**Quanto si muove la dama:** una casella in diagonale per volta, in avanti o all'indietro. Nella dama americana le dame non «volano» su tutta la scacchiera.",
            "**Quante dame:** nessun limite. Con un set vero, si promuove un pezzo sovrapponendogli una pedina già catturata dello stesso colore.",
          ],
        },
      ],
    },
    {
      heading: "Le regole di casa più comuni",
      blocks: [
        {
          type: "p",
          text: "Molti imparano la dama in famiglia, con regole che negli anni sono cambiate un po' da casa a casa. Nessuna è sbagliata per una partita tra amici, ma non sono le regole standard e cambiano molto la strategia.",
        },
        {
          type: "table",
          head: ["Regola", "Dama americana standard", "Regola di casa comune"],
          rows: [
            [
              "Presa",
              "Obbligatoria",
              "Facoltativa, oppure «soffiata» del pezzo che non ha preso",
            ],
            [
              "Pedine che catturano all'indietro",
              "Non permesso",
              "A volte permesso",
            ],
            [
              "Mosse della dama",
              "Una casella per volta",
              "Qualsiasi distanza lungo la diagonale",
            ],
            [
              "Arrivo all'ultima riga a metà salto",
              "Il turno finisce",
              "La nuova dama continua a saltare",
            ],
            ["Chi muove per primo", "I pezzi più scuri", "Chi decidete voi"],
          ],
          caption:
            "Le regole standard a confronto con quelle che molte famiglie usano a casa.",
        },
        {
          type: "p",
          text: "GameLake segue le regole standard americane, quindi le stesse abitudini funzionano contro Hops e in qualsiasi partita di circolo o di torneo.",
        },
      ],
    },
    {
      heading: "Dama internazionale e altre versioni",
      blocks: [
        {
          type: "p",
          text: "La dama americana è solo un membro di una grande famiglia di giochi di dama, e alcune delle regole viste sopra sono proprio il punto in cui le versioni cambiano. Se hai giocato altrove e le regole ti sono sembrate diverse, probabilmente è per questo.",
        },
        {
          type: "table",
          head: [
            "Versione",
            "Scacchiera e pezzi",
            "Le pedine catturano all'indietro?",
            "Dame",
          ],
          rows: [
            [
              "Dama americana / draughts inglese",
              "8×8, 12 a testa",
              "No",
              "Una casella per volta",
            ],
            [
              "Dama internazionale",
              "10×10, 20 a testa",
              "Sì",
              "Qualsiasi distanza («dama volante»)",
            ],
            ["Dama russa", "8×8, 12 a testa", "Sì", "Qualsiasi distanza"],
            ["Dama brasiliana", "8×8, 12 a testa", "Sì", "Qualsiasi distanza"],
          ],
          caption:
            "Come cambiano le versioni principali sulle regole di cui si chiede di più.",
        },
        {
          type: "p",
          text: "La dama internazionale ha anche la **regola della maggioranza**: se hai più catture possibili, devi scegliere la sequenza che cattura più pezzi, e il bianco muove per primo. Nella dama russa, una pedina che arriva all'ultima riga a metà di una cattura diventa subito dama e continua a saltare come tale.",
        },
      ],
    },
  ],
  faq: [
    [
      "Si può fare il salto multiplo a dama?",
      "Sì. Se un pezzo può saltare ancora dopo una cattura, deve continuare a saltare nello stesso turno. Doppi, tripli e salti più lunghi sono tutti permessi.",
    ],
    [
      "Si può muovere all'indietro a dama?",
      "Solo con una dama. Le pedine normali si muovono e catturano solo in diagonale in avanti. Una volta promossa, la dama può muoversi e catturare anche all'indietro.",
    ],
    [
      "La presa è obbligatoria a dama?",
      "Sì, secondo le regole standard. Se puoi catturare, devi farlo, ma se ci sono più catture possibili scegli tu quale fare.",
    ],
    [
      "Si può fare il salto triplo a dama?",
      "Sì. Un pezzo continua a saltare finché ci sono pezzi avversari da saltare con una casella libera dietro, quindi i salti tripli e più lunghi sono validi.",
    ],
    [
      "Una dama può saltare all'indietro?",
      "Sì. Una dama può saltare nelle quattro direzioni diagonali e può combinare salti in avanti e all'indietro in un unico salto multiplo.",
    ],
    [
      "La promozione chiude il turno a dama?",
      "Sì. Nella dama americana una pedina che arriva all'ultima riga diventa dama e si ferma, anche a metà di una sequenza di salti.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "how-to-win-checkers",
    "castling-en-passant-stalemate",
  ],
};

export default article;
