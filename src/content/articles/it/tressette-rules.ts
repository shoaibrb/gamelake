import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regole-tressette",
  "source": "tressette-rules",
  "game": "tressette",
  "title": "Regole Tressette: ordine delle carte, punti e come si vince",
  "seoTitle": "Regole Tressette: carte, punti e come vincere | GameLake",
  "description": "Le regole del Tressette: mazzo italiano da 40 carte, perché il Tre batte l'Asso, quanto vale ogni carta, quando rispondere al seme e come si vince la partita.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Il Tressette è un gioco di carte italiano di prese per due giocatori (o quattro a coppie) con un mazzo da 40 carte e senza briscola.** Ogni giocatore ha 10 carte. Vince la presa la carta più alta del seme di mano, nell'ordine **3, 2, Asso, Re, Cavallo, Fante, 7, 6, 5, 4**. **L'Asso vale 1 punto, i 3, i 2 e le figure ⅓ ciascuno, l'ultima presa 1 punto; vince chi arriva per primo a 21 punti.**",
  "sections": [
    {
      "heading": "Il mazzo e l'ordine delle carte",
      "blocks": [
        {
          "type": "p",
          "text": "Il Tressette si gioca con il **mazzo italiano da 40 carte**, diviso in quattro semi: **denari, coppe, spade e bastoni**. Ogni seme ha l'Asso, i numeri dal 2 al 7 e tre figure: il **Fante, il Cavallo e il Re**."
        },
        {
          "type": "p",
          "text": "Dentro a un seme l'ordine di forza è insolito: la carta più alta è il **3, poi il 2, l'Asso**, il Re, il Cavallo, il Fante e infine 7, 6, 5 e 4. Non ci sono **briscole**, quindi una carta di un altro seme non vince mai una presa."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "la più forte"
              },
              {
                "code": "2s"
              },
              {
                "code": "1s"
              },
              {
                "code": "10s"
              },
              {
                "code": "9s"
              },
              {
                "code": "8s"
              },
              {
                "code": "7s"
              },
              {
                "code": "6s"
              },
              {
                "code": "5s"
              },
              {
                "code": "4s",
                "tag": "la più debole"
              }
            ],
            "note": "Ordine dentro un seme: 3, 2, Asso, Re, Cavallo, Fante, 7, 6, 5, 4"
          },
          "alt": "Le dieci carte di spade in ordine di forza: 3, 2, Asso, Re, Cavallo, Fante, 7, 6, 5, 4.",
          "caption": "Il Tre è la carta più forte di ogni seme; l'Asso è solo terzo."
        },
        {
          "type": "p",
          "text": "Puoi giocarlo su GameLake: [Tressette](/it/giochi/tressette/)."
        }
      ]
    },
    {
      "heading": "La distribuzione delle carte",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni giocatore riceve **10 carte**. In **due** le altre 20 carte formano il mazzo. In **quattro** si gioca a coppie (2 contro 2) e si distribuisce tutto il mazzo, quindi non resta nessun mazzo da cui pescare."
        },
        {
          "type": "p",
          "text": "Chi apre la prima presa cambia a ogni smazzata."
        }
      ]
    },
    {
      "heading": "Come si gioca una presa",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Chi è di mano gioca una carta qualsiasi.",
            "Il giocatore dopo gioca una carta, poi il successivo, finché tutti ne hanno giocata una.",
            "Vince la presa la **carta più alta del seme di mano**. Una carta di un altro seme non può mai vincere.",
            "Chi vince prende le carte e apre la presa successiva. In due, chi vince **pesca per primo** dal mazzo e l'altro pesca dopo."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "di mano"
              },
              {
                "code": "10s",
                "tag": "Re"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "il 3 prende"
              },
              {
                "code": "7d",
                "tag": "altro seme"
              }
            ],
            "note": "Il 3 batte l'Asso e il Re; una carta di un altro seme non vince mai"
          },
          "alt": "Una presa: l'Asso di spade è di mano, seguono un Re e il Tre di spade, e il Tre vince; una carta di un altro seme non vince.",
          "caption": "Il Tre batte l'Asso e il Re."
        }
      ]
    },
    {
      "heading": "Bisogna rispondere al seme?",
      "blocks": [
        {
          "type": "p",
          "text": "Dipende dal fatto che ci sia ancora il mazzo. **Finché c'è il mazzo (in due) puoi giocare qualsiasi carta.** **Quando il mazzo è finito, e sempre in quattro, devi rispondere al seme** se hai una carta del seme di mano. Se non ce l'hai, puoi giocare qualsiasi carta."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "di mano"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "devi rispondere"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Senza più mazzo, se esce una coppa devi giocare una coppa, se ce l'hai"
          },
          "alt": "Esce una coppa. Senza più mazzo devi giocare una coppa, se ne hai una.",
          "caption": "Senza mazzo, devi rispondere al seme."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "di mano"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "puoi"
              },
              {
                "code": "9c"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Finché c'è il mazzo (in due) puoi giocare qualsiasi carta"
          },
          "alt": "Esce una coppa, ma finché c'è il mazzo puoi giocare qualsiasi carta.",
          "caption": "Con il mazzo, ogni carta è lecita."
        }
      ]
    },
    {
      "heading": "I punti",
      "blocks": [
        {
          "type": "p",
          "text": "I punti si contano in **terzi di punto**. Ogni **Asso vale 1 punto**; ogni **3, 2, Re, Cavallo e Fante vale ⅓**; 7, 6, 5 e 4 non valgono nulla. Chi vince l'**ultima presa** segna **1 punto**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 punto"
              },
              {
                "code": "3s",
                "tag": "⅓"
              },
              {
                "code": "2s",
                "tag": "⅓"
              },
              {
                "code": "10s",
                "tag": "⅓"
              },
              {
                "code": "9s",
                "tag": "⅓"
              },
              {
                "code": "8s",
                "tag": "⅓"
              }
            ],
            "note": "Asso = 1 punto; 3, 2, Re, Cavallo e Fante = ⅓ ciascuno; dal 7 al 4 = 0"
          },
          "alt": "L'Asso di spade che vale 1 punto e il 3, il 2, il Re, il Cavallo e il Fante che valgono un terzo di punto ciascuno.",
          "caption": "I punti stanno negli Assi e nelle carte alte."
        },
        {
          "type": "p",
          "text": "A fine smazzata ogni squadra **butta la frazione**: 10⅔ conta come 10, per esempio. In tutto le carte e l'ultima presa fanno 11⅔ punti, quindi una smazzata distribuisce 11 punti tra le squadre."
        }
      ]
    },
    {
      "heading": "Come si vince",
      "blocks": [
        {
          "type": "p",
          "text": "Si gioca smazzata dopo smazzata finché una squadra raggiunge i **21 punti**. Su GameLake puoi giocare anche una **partita breve a 11**. Se entrambe le squadre raggiungono il traguardo nella stessa smazzata con lo stesso totale, si gioca un'altra smazzata."
        },
        {
          "type": "p",
          "text": "Esistono delle varianti: in alcuni tavoli si segna come punti extra anche la **napoletana** (Asso, 2 e 3 dello stesso seme nella stessa mano), e nelle partite in quattro i compagni si scambiano segnali (busso, striscio, volo). GameLake usa le regole classiche descritte qui, senza questi extra."
        }
      ]
    }
  ],
  "faq": [
    [
      "Qual è l'ordine delle carte a Tressette?",
      "3, 2, Asso, Re, Cavallo, Fante, 7, 6, 5, 4. Il Tre è la carta più forte di ogni seme."
    ],
    [
      "Quanti punti vale ogni carta a Tressette?",
      "L'Asso vale 1 punto; il 3, il 2, il Re, il Cavallo e il Fante valgono ⅓ ciascuno; 7, 6, 5 e 4 non valgono nulla. L'ultima presa vale 1 punto."
    ],
    [
      "A Tressette c'è la briscola?",
      "No. Può vincere la presa solo il seme di mano, quindi una carta di un altro seme non la prende mai."
    ],
    [
      "Quando bisogna rispondere al seme a Tressette?",
      "Quando il mazzo è finito, e sempre quando si gioca in quattro. In due, finché c'è il mazzo, puoi giocare qualsiasi carta."
    ],
    [
      "Come si vince una partita a Tressette?",
      "Arrivando per primi a 21 punti, in tutte le smazzate che servono (11 nella partita breve). In ogni smazzata si butta la frazione."
    ]
  ],
  "related": [
    "how-to-play-tressette",
    "tressette-strategy"
  ]
};

export default article;
