import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-nine-mens-morris",
  "slug": "regole-mulino",
  "game": "morris",
  "title": "Come si gioca a Mulino: regole e tavoliere",
  "seoTitle": "Come si gioca a Mulino: le regole | GameLake",
  "description": "Regole del Mulino per principianti: il tavoliere, posare e muovere le pedine, fare un mulino, mangiare, volare con tre pedine e come si vince.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "Nel Mulino ogni giocatore ha **9 pedine**. Prima, a turno, le **posi** sui 24 punti del tavoliere; poi le **fai scorrere** lungo le linee fino a un punto vicino libero. Tre tue pedine in fila lungo una linea formano un **mulino**, e ti permettono di **mangiare una pedina dell'avversario**. Vinci quando l'avversario resta con **due pedine** o **non può muovere**.",
  "sections": [
    {
      "heading": "Il tavoliere",
      "blocks": [
        {
          "type": "p",
          "text": "Il tavoliere è fatto di tre quadrati uno dentro l'altro, uniti da quattro linee che passano per la metà dei lati: in tutto **24 punti** dove si appoggiano le pedine. I punti a metà dei lati sono collegati fino a quattro vicini; gli angoli ne hanno solo due."
        },
        {
          "type": "ul",
          "items": [
            "Due giocatori: Bianco e Nero, 9 pedine a testa.",
            "Il Bianco muove per primo.",
            "[Gioca a Mulino online](/it/giochi/mulino/) contro Hops o contro un amico."
          ]
        }
      ]
    },
    {
      "heading": "Fase 1: posare le pedine",
      "blocks": [
        {
          "type": "p",
          "text": "A turno, appoggia una pedina su un punto libero qualsiasi, finché tutte le 18 pedine non sono sul tavoliere. Anche mentre posi, tre pedine in fila fanno un mulino."
        }
      ]
    },
    {
      "heading": "Fase 2: muovere le pedine",
      "blocks": [
        {
          "type": "p",
          "text": "Adesso, a turno, fai scorrere una tua pedina lungo una linea fino a un **punto vicino libero**. Non si può saltare sopra le altre pedine. Se al tuo turno non hai nessuna mossa possibile, perdi."
        }
      ]
    },
    {
      "heading": "I mulini e come si mangia",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Un **mulino** sono tre tue pedine in fila lungo una stessa linea (in orizzontale o in verticale, mai in diagonale).",
            "Quando **chiudi** un mulino, togli dal tavoliere una pedina dell'avversario.",
            "Non puoi mangiare una pedina che fa parte di **un mulino**, a meno che tutte le sue pedine siano in mulini.",
            "Se apri un mulino e lo richiudi con una mossa successiva, conta come un mulino nuovo."
          ]
        }
      ]
    },
    {
      "heading": "Il volo",
      "blocks": [
        {
          "type": "p",
          "text": "Quando a un giocatore restano **tre pedine**, può **volare**: sposta una pedina su qualsiasi punto libero, non solo su uno vicino. Il volo rende il finale molto più difficile da vincere, quindi è una regola da casa molto diffusa giocare senza (su GameLake c'è l'interruttore per disattivare il volo)."
        }
      ]
    },
    {
      "heading": "Come finisce la partita",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Fine partita",
            "Risultato"
          ],
          "rows": [
            [
              "L'avversario ha 2 pedine",
              "Hai vinto"
            ],
            [
              "L'avversario non ha mosse possibili",
              "Hai vinto"
            ],
            [
              "La stessa posizione per tre volte",
              "Pareggio"
            ],
            [
              "50 mosse senza fare un mulino",
              "Pareggio"
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante pedine ha ogni giocatore?",
      "Nove a testa, ed è da qui che nasce il nome inglese del gioco. Il Mulino a dodici pedine usa invece dodici pedine su un tavoliere con le diagonali."
    ],
    [
      "Si può mangiare una pedina che fa parte di un mulino?",
      "Solo se tutte le pedine dell'avversario sono in mulini."
    ],
    [
      "Cos'è il volo nel Mulino?",
      "Quando restano solo tre pedine, il giocatore può spostarne una su qualsiasi punto libero. Molti giocatori lo disattivano."
    ],
    [
      "Chi muove per primo?",
      "Il Bianco. Su GameLake giochi con il Bianco contro Hops; online i colori si scambiano a ogni partita."
    ]
  ],
  "related": [
    "nine-mens-morris-strategy",
    "how-to-play-checkers",
    "how-to-win-connect-4"
  ]
};

export default article;
