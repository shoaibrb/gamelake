import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-gomoku",
  "slug": "come-si-gioca-a-gomoku",
  "game": "gomoku",
  "title": "Come si gioca a gomoku: le regole del cinque in fila",
  "seoTitle": "Come si gioca a gomoku: regole per principianti | GameLake",
  "description": "Le regole del gomoku per principianti: il tavoliere 15×15, chi inizia, come posare le pietre, cosa vale come cinque in fila, patte e varianti.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "A gomoku due giocatori posano a turno pietre sui punti di un **tavoliere 15×15**; inizia il nero. Le pietre non si spostano e non si catturano mai. Vince chi per primo mette **cinque pietre in fila senza buchi**, in orizzontale, verticale o diagonale. Se il tavoliere si riempie senza un cinque, la partita è patta.",
  "sections": [
    {
      "heading": "Il tavoliere e le pietre",
      "blocks": [
        {
          "type": "p",
          "text": "Il gomoku (五目並べ, gomoku narabe, \"cinque pezzi in fila\" in giapponese) si gioca sui **punti dove si incrociano le linee**, non dentro le caselle, come nel go. Il tavoliere classico ha 15 linee per 15, quindi 225 punti. Un giocatore ha le pietre nere e l'altro le bianche; su GameLake le bianche sono rosso vermiglio."
        },
        {
          "type": "ul",
          "items": [
            "Due giocatori: il nero e il bianco.",
            "**Inizia il nero.** Contro Hops i colori si scambiano dopo ogni partita, così la prima mossa tocca a turno.",
            "[Gioca a gomoku online](/it/giochi/gomoku/) contro Hops, con un amico sullo stesso dispositivo o con qualcuno online."
          ]
        }
      ]
    },
    {
      "heading": "Come funziona un turno",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Al tuo turno, posa **una pietra** del tuo colore su un qualsiasi punto libero.",
            "Le pietre restano dove sono fino alla fine: non si spostano, non saltano e non si catturano.",
            "Poi tocca all'altro giocatore. Non si può passare."
          ]
        },
        {
          "type": "tip",
          "text": "Sul telefono GameLake mostra la pietra al primo tocco e la posa al secondo, così un dito che scivola non mette mai una pietra nel posto sbagliato."
        }
      ]
    },
    {
      "heading": "Vincere: cinque in fila",
      "blocks": [
        {
          "type": "p",
          "text": "Vinci appena hai **cinque tue pietre in fila senza buchi**, in una delle quattro direzioni: orizzontale, verticale o una delle due diagonali. Un buco spezza la linea: quattro pietre, un punto vuoto e un'altra pietra non fanno cinque."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".X.....",
              "..XO...",
              "..OX...",
              "...OX..",
              "...O.X.",
              "......."
            ],
            "line": [
              "1,1",
              "5,5"
            ]
          },
          "alt": "Parte di un tavoliere di gomoku: cinque pietre nere in diagonale dall'alto a sinistra, unite da una linea rossa tratteggiata, con alcune pietre rosse intorno.",
          "caption": "Cinque pietre nere in diagonale: vince il nero."
        },
        {
          "type": "p",
          "text": "GameLake gioca a gomoku **libero**: anche sei o più in fila (una \"sovralinea\") vincono. Alcuni tornei giocano il gomoku standard, dove conta solo un cinque esatto."
        }
      ]
    },
    {
      "heading": "Patte",
      "blocks": [
        {
          "type": "p",
          "text": "Se tutti i 225 punti sono occupati e nessuno ha cinque in fila, la partita è patta. Tra principianti non succede quasi mai: di solito qualcuno fa cinque molto prima che il tavoliere sia pieno."
        }
      ]
    },
    {
      "heading": "Varianti del gomoku",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Variante",
            "Cosa cambia"
          ],
          "rows": [
            [
              "Libero (GameLake)",
              "Cinque o più in fila vincono. Nessuna restrizione."
            ],
            [
              "Gomoku standard",
              "Vince solo un cinque esatto; sei in fila non contano."
            ],
            [
              "Renju",
              "Il nero non può fare doppio tre, doppio quattro né sovralinea, per bilanciare il vantaggio della prima mossa."
            ],
            [
              "Aperture con scambio (Swap2)",
              "Un giocatore posa le prime pietre, l'altro sceglie il colore. Si usa nei tornei."
            ],
            [
              "Cinque in fila su carta",
              "Si gioca con X e O su carta quadrettata senza bordi; è noto anche come gobang."
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Chi inizia a gomoku?",
      "Inizia sempre il nero. Nel gomoku libero il primo giocatore ha un vantaggio reale, per questo GameLake scambia i colori dopo ogni partita."
    ],
    [
      "Si gioca nelle caselle o sulle linee?",
      "Sui punti dove si incrociano le linee, come nel go. Un tavoliere 15×15 ha 225 punti."
    ],
    [
      "Sei in fila vincono a gomoku?",
      "Nel gomoku libero, come su GameLake, sì. Nel gomoku standard vince solo un cinque esatto, e nel renju il nero non può fare sei in fila."
    ],
    [
      "Si possono catturare pietre a gomoku?",
      "No. Una volta posata, la pietra resta al suo posto fino alla fine della partita."
    ]
  ],
  "related": [
    "how-to-win-gomoku",
    "how-to-win-connect-4",
    "how-to-play-nine-mens-morris"
  ]
};

export default article;
