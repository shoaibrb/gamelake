import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "pinochle-scoring-and-meld",
  "slug": "punteggio-combinazioni-pinnacolo",
  "game": "pinochle",
  "title": "Pinnacolo: punteggio e tabella delle combinazioni",
  "seoTitle": "Pinnacolo: punteggio e tabella combinazioni | GameLake",
  "description": "Il punteggio del Pinnacolo spiegato: tabella delle combinazioni con i doppi, come funzionano i punti presa e quando chi dichiara va sotto.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "Nel Pinnacolo ogni mano vale **combinazioni + punti presa**. Le combinazioni si contano con le carte che hai in mano dopo aver scelto l'atout (una sequenza A-10-K-Q-J di atout vale **150**, un pinnacolo **40**, gli assi in giro **100**). I punti presa arrivano dalle prese: ogni **asso, dieci e re preso vale 10**, più **10 per l'ultima presa**, 250 in tutto. La squadra che ha dichiarato deve raggiungere la sua puntata, altrimenti **perde il valore della puntata**.",
  "sections": [
    {
      "heading": "La tabella delle combinazioni",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Categoria",
            "Combinazione",
            "Singola",
            "Doppia"
          ],
          "rows": [
            [
              "Atout",
              "Sequenza (A 10 K Q J di atout)",
              "150",
              "1.500"
            ],
            [
              "Atout",
              "Matrimonio reale (K Q di atout)",
              "40",
              "80"
            ],
            [
              "Atout",
              "Dix (9 di atout)",
              "10 ciascuno",
              "20"
            ],
            [
              "In giro",
              "Assi in giro",
              "100",
              "1.000"
            ],
            [
              "In giro",
              "Re in giro",
              "80",
              "800"
            ],
            [
              "In giro",
              "Regine in giro",
              "60",
              "600"
            ],
            [
              "In giro",
              "Fanti in giro",
              "40",
              "400"
            ],
            [
              "Pinnacolo",
              "Q♠ + J♦",
              "40",
              "300"
            ],
            [
              "Matrimonio",
              "K Q di un seme che non è atout",
              "20",
              "40"
            ]
          ],
          "caption": "Valori usati comunemente negli Stati Uniti. Una carta può valere in categorie diverse, ma non due volte nella stessa categoria."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "A♥",
                  "10♥",
                  "K♥",
                  "Q♥",
                  "J♥"
                ]
              }
            ]
          },
          "alt": "Asso, dieci, re, regina e fante di cuori.",
          "caption": "Una sequenza di cuori quando l'atout è cuori: 150. Il suo re e la sua regina non contano anche come matrimonio reale."
        }
      ]
    },
    {
      "heading": "I punti presa",
      "blocks": [
        {
          "type": "p",
          "text": "Finite le prese, conta **10 punti per ogni asso, dieci e re** che la tua squadra ha preso. Le carte che valgono punti sono 24 (240 punti), più **10 per l'ultima presa**: le due squadre si dividono quindi 250 punti a ogni mano."
        }
      ]
    },
    {
      "heading": "Mantenere o perdere la puntata",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Situazione",
            "Squadra che ha dichiarato",
            "Altra squadra"
          ],
          "rows": [
            [
              "Combinazioni + punti presa ≥ puntata",
              "Segna combinazioni + punti presa",
              "Segna le sue combinazioni + i suoi punti presa"
            ],
            [
              "Combinazioni + punti presa < puntata",
              "Perde la puntata (−puntata)",
              "Segna le sue combinazioni + i suoi punti presa"
            ],
            [
              "Una squadra non prende nessuna presa",
              "Perde anche le sue combinazioni",
              "—"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Un esempio pratico",
      "blocks": [
        {
          "type": "p",
          "text": "La tua squadra dichiara **300** con cuori come atout. Tu cali una sequenza (150) e il tuo compagno un pinnacolo (40): **190 di combinazioni**. Nelle prese fate 13 carte con punti più l'ultima presa: **140**. Totale 330 ≥ 300, quindi segnate 330. Se aveste preso solo 100 punti presa (290 in tutto), sareste andati sotto e avreste segnato **−300**."
        },
        {
          "type": "tip",
          "text": "Prima di dichiarare, somma le tue combinazioni e conta che il tuo compagno ne porti altre 20-40 circa. I punti presa di solito si dividono più o meno 125–125 tra squadre di pari forza."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quanto vale una sequenza nel Pinnacolo?",
      "150 punti: asso, dieci, re, regina e fante di atout. Due sequenze (sequenza doppia) valgono 1.500."
    ],
    [
      "Quanto vale un pinnacolo?",
      "La regina di picche con il fante di quadri vale 40; un doppio pinnacolo vale 300."
    ],
    [
      "Cosa vuol dire andare sotto?",
      "La squadra che ha dichiarato non ha raggiunto la sua puntata: perde il valore della puntata e in quella mano non segna nient'altro."
    ],
    [
      "Quanti sono i punti presa?",
      "Ventiquattro tra assi, dieci e re da 10 punti ciascuno, più 10 per l'ultima presa: 250 a mano."
    ]
  ],
  "related": [
    "how-to-play-pinochle",
    "pinochle-bidding-strategy",
    "spades-scoring"
  ]
};

export default article;
