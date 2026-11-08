import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "come-si-gioca-a-scala-40",
  "source": "how-to-play-scala-40",
  "game": "scala40",
  "title": "Come si gioca a Scala 40: guida per principianti",
  "seoTitle": "Come si gioca a Scala 40: guida facile | GameLake",
  "description": "Come si gioca a Scala 40 passo dopo passo: quante carte si danno, il primo turno, come aprire con 40 punti e come giocare online contro Hops o con gli amici.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**A Scala 40 si danno 13 carte a testa da un mazzo di 108 e si cerca di restare senza carte.** A ogni turno peschi, cali tris e scale e scarti una carta. Non puoi calare nulla finché non apri con combinazioni da **40 punti o più** in un colpo solo; poi puoi attaccare a qualsiasi combinazione. Chi finisce per primo le carte vince la mano, e chi arriva a 101 punti di penalità è eliminato.",
  "sections": [
    {
      "heading": "Quante carte si danno?",
      "blocks": [
        {
          "type": "p",
          "text": "**13 a testa**, da due mazzi più quattro jolly (108 carte). La carta successiva si gira come primo scarto e le altre formano il tallone. Si può giocare in 2, 3 o 4."
        }
      ]
    },
    {
      "heading": "Il primo turno",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Cerca **tris** (tre carte uguali) e **scale** (tre in fila dello stesso seme).",
            "Pesca una carta dal tallone.",
            "Se le tue combinazioni valgono **40 o più**, cala tutto; altrimenti scarta una carta e aspetta."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "K♣",
                  "K♥",
                  "K♦"
                ]
              },
              {
                "up": [
                  "Q♠",
                  "Q♥",
                  "Q♦"
                ]
              },
              {
                "up": [
                  "A♣",
                  "A♥",
                  "A♦",
                  "A♠"
                ]
              }
            ]
          },
          "alt": "Tre re, tre donne e quattro assi.",
          "caption": "Un'apertura veloce: tris di K, Q e A."
        }
      ]
    },
    {
      "heading": "Arrivare a 40",
      "blocks": [
        {
          "type": "p",
          "text": "Gli assi valgono 11, figure e dieci 10, le altre il loro numero. Tre re (30) più tre assi (33) bastano per aprire. Il jolly vale la carta che sostituisce: usalo per completare una combinazione alta."
        }
      ]
    },
    {
      "heading": "Dopo l'apertura",
      "blocks": [
        {
          "type": "p",
          "text": "Ora puoi attaccare carte a **qualsiasi** combinazione sul tavolo, tua o degli avversari, calare combinazioni nuove e sostituire i jolly. Cerca di restare senza carte: l'ultima è uno scarto o fa parte di una combinazione."
        }
      ]
    },
    {
      "heading": "Scala 40 online",
      "blocks": [
        {
          "type": "p",
          "text": "Con [Scala 40 su GameLake](/it/giochi/scala-40/) puoi giocare contro Hops, Shelly e Pip, oppure aprire un **tavolo online** fino a 4 amici: condividi il link d'invito e i posti vuoti li occupa Hops. Premi **Insegnami** per un consiglio con la spiegazione, e leggi le [regole](/it/guide/regole-scala-40/) per i dettagli."
        }
      ]
    },
    {
      "heading": "Errori comuni",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Usare il jolly in una combinazione che potresti completare con carte naturali.",
            "Scartare una carta che si attacca al tavolo.",
            "Tenere troppo a lungo le carte alte: costano se qualcuno chiude."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante carte si danno alla Scala 40?",
      "13 a ciascun giocatore, da un mazzo di 108 carte (due mazzi e quattro jolly)."
    ],
    [
      "Come si apre alla Scala 40?",
      "Con combinazioni da almeno 40 punti in un solo turno."
    ],
    [
      "Posso giocare a Scala 40 online gratis?",
      "Sì. Puoi giocare a Scala 40 su GameLake contro Hops o a un tavolo online con gli amici."
    ],
    [
      "In quanti si gioca a Scala 40?",
      "Da 2 a 4 giocatori."
    ],
    [
      "L'asso vale 1 o 11?",
      "Entrambi, ma non nella stessa scala: A-2-3 e Q-K-A vanno bene, K-A-2 no."
    ]
  ],
  "related": [
    "scala-40-rules",
    "scala-40-strategy"
  ]
};

export default article;
