import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-pinochle",
  "slug": "regole-pinnacolo",
  "game": "pinochle",
  "title": "Regole del Pinnacolo (Pinochle): guida per principianti",
  "seoTitle": "Regole del Pinnacolo (Pinochle) per principianti | GameLake",
  "description": "Impara il Pinochle a coppie: mazzo da 48 carte, puntata, scelta della briscola, combinazioni, regole di presa, carte che valgono e punteggio.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "Per giocare a Pinochle (a coppie, 4 giocatori) si distribuiscono 12 carte a testa dal **mazzo da 48 carte** (due copie di 9, J, Q, K, 10 e A per ogni seme). I giocatori **puntano** i punti che la loro squadra farà; chi fa la puntata più alta **sceglie la briscola**, tutti mostrano le proprie **combinazioni** (le carte che fanno punti), poi si giocano 12 **prese**, dove ogni **asso, dieci e re preso vale 10**. La squadra che ha puntato deve raggiungere la sua puntata, altrimenti la perde. Vince la prima squadra a 1.500.",
  "sections": [
    {
      "heading": "Giocatori, squadre e mazzo",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Quattro giocatori in due squadre; i compagni siedono uno di fronte all'altro.",
            "48 carte: due copie di 9, J, Q, K, 10 e A in ogni seme.",
            "Ordine delle carte in un seme, dalla più alta alla più bassa: **A, 10, K, Q, J, 9**. Attenzione: il 10 vale più del re.",
            "Se due carte sono identiche, vince la presa quella giocata per prima."
          ]
        },
        {
          "type": "p",
          "text": "[Gioca a Pinochle online](/it/giochi/pinochle/) con Shelly come compagna contro Hops e Pip."
        }
      ]
    },
    {
      "heading": "1. La puntata",
      "blocks": [
        {
          "type": "p",
          "text": "A partire dalla sinistra di chi ha dato le carte, ognuno punta quanti punti farà la propria squadra (combinazioni più prese). Il minimo di solito è **250**, e si rilancia di 10 in 10. Quando passi, sei fuori dalla puntata. L'ultimo rimasto vince la puntata e sceglie la briscola."
        }
      ]
    },
    {
      "heading": "2. Le combinazioni",
      "blocks": [
        {
          "type": "p",
          "text": "Tutti mostrano le proprie combinazioni: insiemi di carte che fanno punti per la squadra."
        },
        {
          "type": "table",
          "head": [
            "Combinazione",
            "Carte",
            "Punti"
          ],
          "rows": [
            [
              "Scala",
              "A, 10, K, Q, J di briscola",
              "150"
            ],
            [
              "Matrimonio reale",
              "K, Q di briscola",
              "40"
            ],
            [
              "Matrimonio",
              "K, Q di un altro seme",
              "20"
            ],
            [
              "Pinochle",
              "Q♠ e J♦",
              "40"
            ],
            [
              "Dix",
              "9 di briscola",
              "10"
            ],
            [
              "Assi in giro",
              "Un asso per ogni seme",
              "100"
            ],
            [
              "Re in giro",
              "Un re per ogni seme",
              "80"
            ],
            [
              "Regine in giro",
              "Una regina per ogni seme",
              "60"
            ],
            [
              "Fanti in giro",
              "Un fante per ogni seme",
              "40"
            ]
          ],
          "caption": "I valori più comuni negli Stati Uniti. Le combinazioni doppie valgono molto di più (una doppia scala vale 1.500)."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "Q♠",
                  "J♦"
                ]
              }
            ]
          },
          "alt": "La regina di picche e il fante di quadri affiancati.",
          "caption": "Un pinochle: Q♠ con J♦, vale 40."
        }
      ]
    },
    {
      "heading": "3. Giocare le prese",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Chi ha puntato gioca la prima presa; chi vince una presa gioca la successiva.",
            "Devi **rispondere al seme** e giocare, se puoi, una carta che **batta** la migliore sul tavolo.",
            "Se non puoi rispondere al seme, devi **tagliare con la briscola**, battendo se puoi una briscola già giocata.",
            "Solo se non puoi né rispondere né tagliare puoi scartare una carta qualsiasi."
          ]
        }
      ]
    },
    {
      "heading": "4. Il conteggio della mano",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni squadra segna **10 per ogni asso, dieci e re** che ha preso, più 10 per l'ultima presa (250 in totale). Una squadra tiene le proprie combinazioni solo se ha preso almeno una presa. Se combinazioni e carte prese della squadra che ha puntato raggiungono la puntata, segna tutto; altrimenti **perde la puntata** (meno il valore puntato) e in quella mano non segna altro. L'altra squadra segna sempre quello che ha fatto."
        },
        {
          "type": "p",
          "text": "Guarda [punteggio e combinazioni del Pinochle](/it/guide/punteggio-combinazioni-pinnacolo/) per qualche esempio svolto."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante carte ha un mazzo da Pinochle?",
      "48: due copie di 9, J, Q, K, 10 e A in ognuno dei quattro semi."
    ],
    [
      "Il 10 batte il re nel Pinochle?",
      "Sì. In un seme l'ordine è A, 10, K, Q, J, 9."
    ],
    [
      "Qual è la puntata minima?",
      "Di solito 250 nel Pinochle a coppie; se tutti gli altri passano, chi ha dato le carte deve prenderla a 250."
    ],
    [
      "Quanti punti servono per vincere?",
      "1.500 è l'obiettivo più comune; GameLake offre anche una partita più breve a 1.000."
    ]
  ],
  "related": [
    "pinochle-scoring-and-meld",
    "pinochle-bidding-strategy",
    "how-to-play-spades"
  ]
};

export default article;
