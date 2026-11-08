import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regole-scopa",
  "source": "scopa-rules",
  "game": "scopa",
  "title": "Regole della Scopa: prese, punti e come si vince",
  "seoTitle": "Regole della Scopa: prese, punti e come vincere | GameLake",
  "description": "Le regole della scopa: mazzo italiano da 40 carte, come si prende, cos'è una scopa, i punti per carte, denari, settebello e primiera, e come si vince.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**La Scopa è un gioco di carte italiano di presa per due giocatori (o quattro a coppie) con un mazzo da 40 carte.** Ogni giocatore ha 3 carte e 4 sono scoperte sul tavolo. Giochi una carta e prendi una carta del tavolo dello stesso valore, oppure carte che sommate fanno il suo valore; se non puoi, la carta resta sul tavolo. **Liberare il tavolo è una scopa. A ogni smazzata si segnano le carte, i denari, il settebello, la primiera e ogni scopa; vince chi arriva per primo a 11 punti.**",
  "sections": [
    {
      "heading": "Il mazzo italiano e il valore delle carte",
      "blocks": [
        {
          "type": "p",
          "text": "La Scopa si gioca con un **mazzo italiano da 40 carte** diviso in quattro semi: **denari, coppe, spade e bastoni**. Ogni seme ha l'Asso, i numeri dal 2 al 7 e tre figure. Quando si somma, l'Asso vale **1**, i numeri valgono quello che c'è scritto e le figure sono il **Fante 8, il Cavallo 9 e il Re 10**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8d",
                "tag": "Fante = 8"
              },
              {
                "code": "9d",
                "tag": "Cavallo = 9"
              },
              {
                "code": "10d",
                "tag": "Re = 10"
              },
              {
                "code": "1d",
                "tag": "Asso = 1"
              }
            ],
            "note": "Le figure valgono 8, 9 e 10 quando si somma"
          },
          "alt": "Il Fante, il Cavallo e il Re di denari e l'Asso, con i loro valori 8, 9, 10 e 1.",
          "caption": "Le figure valgono 8, 9 e 10 quando si somma."
        },
        {
          "type": "p",
          "text": "Puoi giocarla su GameLake: [Scopa](/it/giochi/scopa/)."
        }
      ]
    },
    {
      "heading": "Le carte date",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni giocatore riceve **3 carte** e **4 carte vengono scoperte** sul tavolo. Quando tutti hanno giocato le 3 carte, se ne danno altre 3 a testa, e così via fino a esaurire il mazzo: in due sono 6 mani. Se all'inizio sul tavolo ci sono tre Re, le carte si rimescolano e si danno di nuovo."
        }
      ]
    },
    {
      "heading": "Come si prende",
      "blocks": [
        {
          "type": "p",
          "text": "Al tuo turno giochi una carta dalla mano. Ci sono tre casi."
        },
        {
          "type": "ol",
          "items": [
            "Se sul tavolo c'è una carta dello **stesso valore**, devi prenderla. Se ce ne sono due, scegli tu quale.",
            "Altrimenti devi prendere **un gruppo di carte del tavolo che sommate fanno il valore della tua** (scegli tu quali): un 7 può prendere un 3 e un 4, oppure un 2 e un 5, oppure un Asso e un 6.",
            "Se non puoi prendere nulla, la carta viene **posata sul tavolo** e ci resta."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "la tua mano"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "la prende"
              },
              {
                "code": "2b"
              },
              {
                "code": "9d"
              }
            ],
            "note": "Una carta prende una carta del tavolo dello stesso valore"
          },
          "alt": "Un 7 di spade in mano prende il 7 di coppe sul tavolo.",
          "caption": "Una carta prende una carta del tavolo dello stesso valore."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "la tua mano"
              },
              {
                "code": "3b",
                "ring": "lime",
                "tag": "3"
              },
              {
                "code": "4c",
                "ring": "lime",
                "tag": "+ 4"
              },
              {
                "code": "10d"
              }
            ],
            "note": "3 + 4 = 7: prendi entrambe con il 7"
          },
          "alt": "Un 7 di spade prende il 3 di bastoni e il 4 di coppe, che sommati fanno 7.",
          "caption": "3 + 4 = 7: prendi entrambe con il 7."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "la tua mano"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "devi prenderla"
              },
              {
                "code": "3b"
              },
              {
                "code": "4d"
              }
            ],
            "note": "Una carta dello stesso valore va presa: non il 3 + 4"
          },
          "alt": "Con un 7 di spade in mano e sul tavolo un 7 di coppe, un 3 e un 4, devi prendere il 7 di coppe.",
          "caption": "Se sul tavolo c'è una carta dello stesso valore, devi prendere quella, non una somma."
        }
      ]
    },
    {
      "heading": "Scopa: spazzare il tavolo",
      "blocks": [
        {
          "type": "p",
          "text": "Se la tua presa **porta via tutte le carte del tavolo**, hai fatto **scopa** e segni **1 punto**. La scopa non vale con l'**ultima carta della smazzata**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "la tua mano"
              },
              {
                "code": "3b",
                "ring": "lime"
              },
              {
                "code": "4c",
                "ring": "lime"
              }
            ],
            "note": "Sul tavolo restano solo il 3 e il 4: il 7 le prende entrambe e libera il tavolo. Scopa!"
          },
          "alt": "Un 7 di denari prende le ultime due carte sul tavolo, un 3 e un 4: una scopa.",
          "caption": "Una scopa: sul tavolo non resta nulla."
        }
      ]
    },
    {
      "heading": "Cosa fa punto in una smazzata",
      "blocks": [
        {
          "type": "p",
          "text": "Quando sono state giocate le ultime carte, chi ha **preso per ultimo** prende le carte rimaste sul tavolo. Poi si conta, e ognuna di queste cose vale **1 punto**:"
        },
        {
          "type": "ul",
          "items": [
            "**Le carte** (chi ha preso più carte; in caso di parità non le segna nessuno).",
            "**I denari** (sei o più dei dieci denari).",
            "Il **sette di denari** (il settebello).",
            "La **primiera migliore**: la carta migliore che hai di ogni seme, sommate. 7 = 21, 6 = 18, Asso = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 e figure = 10. Ti serve una carta di ogni seme.",
            "Ogni **scopa** che hai fatto."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "21"
              },
              {
                "code": "6d",
                "tag": "18"
              },
              {
                "code": "1d",
                "tag": "16"
              },
              {
                "code": "5d",
                "tag": "15"
              },
              {
                "code": "4d",
                "tag": "14"
              },
              {
                "code": "3d",
                "tag": "13"
              },
              {
                "code": "2d",
                "tag": "12"
              },
              {
                "code": "10d",
                "tag": "10"
              }
            ],
            "note": "Valori della primiera: 7 = 21, 6 = 18, Asso = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figure = 10"
          },
          "alt": "I denari 7, 6, Asso, 5, 4, 3, 2 e Re con i valori della primiera 21, 18, 16, 15, 14, 13, 12 e 10.",
          "caption": "Valori della primiera: 7 = 21, 6 = 18, Asso = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figure = 10."
        }
      ]
    },
    {
      "heading": "Come si vince la partita",
      "blocks": [
        {
          "type": "p",
          "text": "Si gioca una smazzata dopo l'altra finché un giocatore arriva a **11 punti**; se nella stessa smazzata entrambi superano 11 e sono in parità, ne decide un'altra. Nel 2 contro 2 i compagni mettono insieme carte, scope e punti."
        },
        {
          "type": "p",
          "text": "Provala in [Scopa contro Hops](/it/giochi/scopa/) e premi **Insegnami**, oppure leggi [come si gioca a Scopa](/it/guide/come-si-gioca-a-scopa/) e la [guida alla strategia](/it/guide/strategia-scopa/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante carte ci sono a Scopa?",
      "40: il mazzo italiano con quattro semi (denari, coppe, spade, bastoni), ognuno con Asso, dal 2 al 7, Fante, Cavallo e Re."
    ],
    [
      "Qual è il valore delle carte a Scopa?",
      "L'Asso vale 1, i numeri dal 2 al 7 valgono il loro numero, il Fante 8, il Cavallo 9 e il Re 10."
    ],
    [
      "Cosa significa scopa?",
      "È la scopa per pulire il pavimento: fai scopa quando prendi tutte le carte del tavolo in una sola mossa; vale 1 punto."
    ],
    [
      "Cos'è il settebello a Scopa?",
      "Il sette di denari. Chi lo prende segna 1 punto."
    ],
    [
      "A quanti punti si gioca a Scopa?",
      "A 11 punti nel gioco di GameLake; alcuni gruppi giocano a 21."
    ]
  ],
  "related": [
    "how-to-play-scopa",
    "scopa-strategy"
  ]
};

export default article;
