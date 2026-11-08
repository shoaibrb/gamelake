import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "strategia-scopa",
  "source": "scopa-strategy",
  "game": "scopa",
  "title": "Come vincere a Scopa: consigli di strategia",
  "seoTitle": "Come vincere a Scopa: 6 consigli di strategia | GameLake",
  "description": "Come vincere a scopa: prendi il settebello, evita le scope facili, conta i sette e i denari e scegli le prese che portano primiera e carte.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Per vincere a Scopa prendi il settebello e i sette, raccogli i denari e non lasciare mai un tavolo che una sola carta può spazzare.** Tieni sul tavolo un totale sopra 10, posa carte basse che non siano denari e preferisci le prese con sette e denari a quelle con più carte. Conta cosa è uscito, soprattutto sette e denari, per vincere la primiera e il punto dei denari.",
  "sections": [
    {
      "heading": "1. Prendi il settebello",
      "blocks": [
        {
          "type": "p",
          "text": "Il **sette di denari** è un punto da solo e vale 21 per la primiera. Se puoi prenderlo, prendilo. Se ce l'hai in mano, non posarlo: tienilo per una presa."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "ring": "lime",
                "tag": "settebello"
              }
            ],
            "note": "Il sette di denari vale un punto da solo"
          },
          "alt": "Il sette di denari, il settebello.",
          "caption": "La carta più preziosa del mazzo."
        }
      ]
    },
    {
      "heading": "2. Non lasciare una scopa facile",
      "blocks": [
        {
          "type": "p",
          "text": "Se le carte rimaste sul tavolo sommano **10 o meno**, una sola carta di quel valore le spazza. Cerca di lasciare un totale **sopra 10**, o almeno un totale che l'avversario difficilmente ha in mano."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "4c",
                "tag": "tavolo"
              },
              {
                "code": "3b",
                "tag": "tavolo"
              },
              {
                "code": "7s",
                "tag": "il 7 spazza"
              }
            ],
            "note": "Lasciare 4 + 3 sul tavolo (7 o meno) permette a un 7 di fare scopa"
          },
          "alt": "Un 4 e un 3 sul tavolo, con un 7 che li spazzerebbe.",
          "caption": "Lasciare 4 + 3 sul tavolo permette a qualsiasi 7 di fare scopa."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "4c",
                "tag": "tavolo"
              },
              {
                "code": "9s",
                "tag": "tavolo"
              },
              {
                "code": "10b",
                "tag": "posa un Re"
              }
            ],
            "note": "Lascia più di 10 sul tavolo e nessuna carta da sola può fare scopa"
          },
          "alt": "Un 4 di coppe e un 9 di spade sul tavolo, con un Re di bastoni da posare.",
          "caption": "Con più di 10 sul tavolo, nessuna carta da sola può fare scopa."
        }
      ]
    },
    {
      "heading": "3. Posa carte di poco valore",
      "blocks": [
        {
          "type": "p",
          "text": "Quando non puoi prendere, posa una **carta bassa che non sia un denaro o un 7**. Un 10 o una figura sono spesso la scelta migliore, perché poche combinazioni li prendono. Non lasciare mai in giro un 7 o un denaro."
        }
      ]
    },
    {
      "heading": "4. Prendi per denari e sette, non per numero",
      "blocks": [
        {
          "type": "p",
          "text": "Quando puoi prendere in più modi, scegli il gruppo con **più denari e più sette**, anche se ha meno carte. Il punto delle carte è **uno**, ma i denari, il settebello e la primiera sono **altri tre**."
        }
      ]
    },
    {
      "heading": "5. Conta quello che è uscito",
      "blocks": [
        {
          "type": "p",
          "text": "I **4 sette**, i **4 sei** e i **10 denari** decidono la maggior parte delle smazzate. Guardare quali sono usciti ti dice cosa può avere l'avversario, soprattutto verso la fine, quando l'ultima presa porta via il tavolo."
        }
      ]
    },
    {
      "heading": "6. Pensa alle ultime carte",
      "blocks": [
        {
          "type": "p",
          "text": "Chi **prende per ultimo** prende le carte rimaste sul tavolo, quindi negli ultimi turni cerca di essere tu a prendere. Conta le carte rimaste e non puntare a una scopa che non vale: con l'ultima carta non si segna."
        },
        {
          "type": "p",
          "text": "Allenati a [Scopa](/it/giochi/scopa/) con **Insegnami** e ripassa prima le [regole](/it/guide/regole-scopa/) o [come si gioca](/it/guide/come-si-gioca-a-scopa/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Come si vince a Scopa?",
      "Prendi il settebello e i sette, raccogli i denari, evita di lasciare 10 o meno sul tavolo e conta le carte uscite."
    ],
    [
      "Qual è la carta migliore da posare?",
      "Una carta bassa che non sia un denaro o un 7: una figura o un 10 sono spesso la scelta migliore, perché poche combinazioni li prendono."
    ],
    [
      "Come evito che l'avversario faccia scopa?",
      "Lascia sul tavolo più di 10 in totale, oppure un totale la cui carta sai che è già uscita."
    ],
    [
      "Conviene prendere tante carte o quelle giuste?",
      "Quelle giuste: il settebello, i sette e i denari valgono più punti di qualche carta in più."
    ],
    [
      "Si possono contare le carte a Scopa?",
      "Sì, ed è consigliato: ci sono poche carte che contano davvero, cioè i sette, i sei e i denari."
    ]
  ],
  "related": [
    "scopa-rules",
    "how-to-play-scopa"
  ]
};

export default article;
