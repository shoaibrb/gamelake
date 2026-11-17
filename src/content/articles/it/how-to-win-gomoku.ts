import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-win-gomoku",
  "slug": "come-vincere-a-gomoku",
  "game": "gomoku",
  "title": "Come vincere a gomoku: tre, quattro e doppie minacce",
  "seoTitle": "Come vincere a gomoku: strategia e consigli | GameLake",
  "description": "Una strategia di gomoku che vince: parti dal centro, rispondi a ogni tre aperto, vinci con il quattro aperto e prepara un quattro-tre.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Per vincere a gomoku, **gioca vicino al centro**, **blocca subito ogni tre aperto** dell'avversario e attacca con minacce a cui deve rispondere. Un **quattro aperto** (quattro in fila con entrambi gli estremi liberi) non si può fermare, e una **doppia minaccia**, come un quattro e un tre aperto fatti con una sola pietra, vince perché l'avversario può bloccarne solo una.",
  "sections": [
    {
      "heading": "1. Parti dal centro e resta vicino",
      "blocks": [
        {
          "type": "p",
          "text": "Una pietra al centro del tavoliere può diventare un cinque in ogni direzione; una pietra vicino al bordo ha meno linee. Posa le prime pietre vicine tra loro e al centro, così ogni nuova pietra aiuta **due o più linee** insieme."
        }
      ]
    },
    {
      "heading": "2. Conosci le forme: tre aperto e quattro aperto",
      "blocks": [
        {
          "type": "p",
          "text": "Un **tre aperto** sono tre tue pietre in fila con **entrambi gli estremi vuoti**. Con un'altra pietra diventa un **quattro aperto**, che ha due modi per chiudersi e non si può bloccare. Per questo un tre aperto è una minaccia a cui l'avversario deve rispondere subito."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              "..XXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,1",
              "3,5"
            ]
          },
          "alt": "Tre pietre nere in fila con entrambi gli estremi vuoti; i due punti agli estremi sono cerchiati di rosso.",
          "caption": "Un tre aperto. Il bianco deve giocare ora su uno degli estremi cerchiati."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              ".XXXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,0",
              "3,5"
            ]
          },
          "alt": "Quattro pietre nere in fila con entrambi gli estremi vuoti; entrambi gli estremi sono cerchiati di rosso.",
          "caption": "Un quattro aperto: due modi per fare cinque e il bianco può bloccarne solo uno. Il nero ha vinto."
        },
        {
          "type": "tip",
          "text": "Un **quattro chiuso** (un estremo bloccato) è comunque una minaccia: l'avversario deve bloccare l'altro estremo. Usa i quattro chiusi per costringere la sua pietra dove vuoi tu."
        }
      ]
    },
    {
      "heading": "3. Prima difendi: rispondi a ogni tre aperto",
      "blocks": [
        {
          "type": "p",
          "text": "Quasi tutte le partite dei principianti si perdono per un tre aperto non bloccato. Prima di attaccare, guarda ogni linea di pietre avversarie. Se c'è un tre aperto, chiudi subito un estremo; se c'è un quattro, blocca il quinto punto. Puoi ignorarlo solo se tu puoi fare cinque, o un quattro a cui l'avversario deve rispondere prima."
        },
        {
          "type": "ol",
          "items": [
            "Posso fare cinque? Fallo.",
            "L'avversario può fare cinque alla prossima mossa? Bloccalo.",
            "Posso fare un quattro aperto? Fallo: vince.",
            "L'avversario ha un tre aperto? Chiudi un estremo, meglio quello che aiuta anche le tue linee.",
            "Altrimenti costruisci: fai il tuo tre o una pietra che aiuti due tue linee."
          ]
        }
      ]
    },
    {
      "heading": "4. Vinci con una doppia minaccia",
      "blocks": [
        {
          "type": "p",
          "text": "L'attacco più forte crea **due minacce con una sola pietra**. Il classico è il **quattro-tre**: una pietra fa insieme un quattro (da bloccare) e un tre aperto. L'avversario blocca il quattro e il tuo tre diventa un quattro aperto alla mossa dopo."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              "...O...",
              "...X...",
              "...X...",
              "...X...",
              ".XX....",
              ".......",
              "......."
            ],
            "play": [
              "4,3"
            ]
          },
          "alt": "Il nero ha tre pietre in una colonna (bloccata in alto da una pietra rossa) e due pietre in una riga; il punto dove le due linee si incontrano è cerchiato di rosso.",
          "caption": "Il nero gioca il punto cerchiato: un quattro nella colonna e un tre aperto nella riga insieme."
        },
        {
          "type": "p",
          "text": "Cerca i punti dove **si incrociano due tue linee**. Così vincono i giocatori forti: posano le pietre in modo che compaiano più punti così e continuano a minacciare finché la doppia minaccia è inevitabile."
        }
      ]
    },
    {
      "heading": "5. Allenati contro Hops",
      "blocks": [
        {
          "type": "p",
          "text": "[Gioca a gomoku](/it/giochi/gomoku/) contro Hops: a **Facile** a volte non vede i tuoi tre, a **Medio** blocca ogni minaccia che vede e a **Difficile** cerca doppie minacce diverse mosse avanti. Bloccato? Tocca **Insegnami** e Hops cerchia un buon punto e spiega perché."
        }
      ]
    }
  ],
  "faq": [
    [
      "C'è un modo per vincere sempre a gomoku?",
      "Su un tavoliere 15×15, il gomoku libero è una vittoria dimostrata per il primo giocatore con gioco perfetto (lo ha mostrato Victor Allis con una ricerca al computer all'inizio degli anni Novanta). Le sequenze vincenti sono troppo lunghe da imparare a memoria, quindi nelle partite vere vince chi attacca meglio."
    ],
    [
      "Qual è la prima mossa migliore a gomoku?",
      "Il punto centrale. Fa parte del maggior numero di linee da cinque possibili."
    ],
    [
      "Cos'è un quattro-tre a gomoku?",
      "Una mossa che fa insieme un quattro e un tre aperto. Il quattro va bloccato, poi il tre diventa un quattro aperto impossibile da fermare."
    ],
    [
      "Come fermo un tre aperto?",
      "Posa una pietra su uno dei suoi due estremi liberi, meglio quello che aiuta anche le tue pietre."
    ]
  ],
  "related": [
    "how-to-play-gomoku",
    "how-to-win-connect-4",
    "nine-mens-morris-strategy"
  ]
};

export default article;
