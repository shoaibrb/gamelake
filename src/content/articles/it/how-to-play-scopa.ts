import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "come-si-gioca-a-scopa",
  "source": "how-to-play-scopa",
  "game": "scopa",
  "title": "Come si gioca a Scopa: carte date e prime mani",
  "seoTitle": "Come si gioca a Scopa: carte e prime mani | GameLake",
  "description": "Come si gioca a scopa passo dopo passo: quante carte si danno, come si prende dal tavolo, cos'è una scopa e come giocare online o in coppia.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**A Scopa si danno 3 carte a testa da un mazzo di 40 e 4 carte vengono scoperte sul tavolo.** Al tuo turno giochi una carta: se sul tavolo ce n'è una dello stesso valore devi prenderla, altrimenti prendi le carte del tavolo che sommate fanno il suo valore, altrimenti la tua carta resta sul tavolo. **Libera il tavolo per fare scopa e segna punti per le carte, i denari, il settebello e la primiera.**",
  "sections": [
    {
      "heading": "Quante carte si danno a Scopa?",
      "blocks": [
        {
          "type": "p",
          "text": "**3 a testa**, dal mazzo italiano da 40 carte, più **4 scoperte** sul tavolo. Quando le mani sono finite, se ne danno altre 3 a testa, finché il mazzo non finisce. In quattro si gioca a coppie, 2 contro 2, con il compagno seduto di fronte."
        }
      ]
    },
    {
      "heading": "I tuoi primi turni",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Guarda il tavolo e somma quello che puoi prendere.",
            "Se una carta della tua mano è uguale a una del tavolo, prendila: è la **presa più semplice** (ed è obbligata).",
            "Se no, cerca le **somme**: un 7 prende un 3 e un 4.",
            "Se non funziona niente, **posa la carta** che aiuta meno l'avversario: una carta bassa che non sia un denaro o un 7."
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
          "alt": "Un 7 di spade prende il 3 di bastoni e il 4 di coppe.",
          "caption": "3 + 4 = 7: una presa con la somma."
        }
      ]
    },
    {
      "heading": "Come si prendono le carte",
      "blocks": [
        {
          "type": "p",
          "text": "Prendi sempre con la carta che hai giocato, e la tua carta e quelle che hai preso vanno nel tuo mazzetto **a faccia in giù**. Le figure si sommano come 8, 9 e 10, quindi un **Re (10) può prendere un 3 e un 7**, oppure un Fante e un 2, oltre a un altro Re."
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
          "alt": "Un 7 di spade deve prendere il 7 di coppe invece del 3 e del 4.",
          "caption": "Se c'è una carta uguale, devi prenderla."
        }
      ]
    },
    {
      "heading": "Cos'è una scopa?",
      "blocks": [
        {
          "type": "p",
          "text": "Se prendi **tutto quello che c'è sul tavolo**, hai fatto **scopa** e segni 1 punto. Non vale quando giochi l'ultima carta della smazzata. Attento all'avversario: lasciare poche carte sul tavolo gli dà l'occasione di fare scopa."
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
          "alt": "Un 7 di denari prende il 3 e il 4, le ultime carte sul tavolo.",
          "caption": "Una scopa."
        }
      ]
    },
    {
      "heading": "Giocare a Scopa online",
      "blocks": [
        {
          "type": "p",
          "text": "In [Scopa su GameLake](/it/giochi/scopa/) puoi giocare contro Hops in modalità Facile, Media o Difficile, oppure aprire un **tavolo online** per sfidare un amico (2 giocatori) o giocare in 4 a coppie: condividi il link d'invito e Hops occupa i posti vuoti. Tocca una carta per giocarla; se può prendere in più modi, tocca le carte del tavolo che vuoi. Premi **Insegnami** per vedere la mossa migliore e il perché. Per i dettagli leggi le [regole](/it/guide/regole-scopa/)."
        }
      ]
    },
    {
      "heading": "Errori comuni",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Lasciare sul tavolo un totale di 10 o meno, che regala una scopa.",
            "Posare un 7 o un denaro, che l'avversario prende.",
            "Dimenticare che una carta dello stesso valore va presa."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante carte si danno a Scopa?",
      "3 a ogni giocatore, più 4 scoperte sul tavolo, da un mazzo di 40 carte. Quando le mani sono finite se ne danno altre 3 a testa."
    ],
    [
      "Chi comincia a Scopa?",
      "Contro Hops cominci tu la prima smazzata, poi il primo turno si alterna nelle smazzate successive."
    ],
    [
      "Posso giocare a Scopa online gratis?",
      "Sì. Su GameLake puoi giocare a Scopa contro Hops o a un tavolo online con un amico."
    ],
    [
      "In quanti si gioca a Scopa?",
      "In due, oppure in quattro divisi in due coppie."
    ],
    [
      "A Scopa si è obbligati a prendere?",
      "Sì: se la tua carta può prendere qualcosa, devi prendere, non puoi posarla. Se ci sono più prese possibili scegli tu, ma una carta dello stesso valore va presa per prima."
    ]
  ],
  "related": [
    "scopa-rules",
    "scopa-strategy"
  ]
};

export default article;
