import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-pangram",
  "slug": "pangramma",
  "game": "wordhive",
  "title": "Cos'è un pangramma? Esempi e pangrammi nei giochi di parole",
  "seoTitle": "Cos'è un pangramma? Significato ed esempi | GameLake",
  "description": "Un pangramma è una frase che usa tutte le lettere dell'alfabeto. Esempi famosi in italiano e cos'è un pangramma nei giochi ad alveare.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Un **pangramma** è una frase che usa **tutte le lettere dell'alfabeto** almeno una volta, come **«Pranzo d'acqua fa volti sghembi»**. Nei giochi in cui formi parole con sette lettere (come [Alveare di parole](/it/giochi/alveare-di-parole/)), un pangramma è una **parola che usa tutte e sette le lettere**, ed è quella che vale di più.",
  "sections": [
    {
      "heading": "Pangrammi famosi in italiano",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Pranzo d'acqua fa volti sghembi**: il più celebre, usa le 21 lettere dell'alfabeto italiano in pochissimo spazio.",
            "**Quel vituperabile xenofobo zelante assaggia il whisky ed esclama: alleluja!**: contiene anche J, K, W, X e Y.",
            "**Ma la volpe, col suo balzo, ha raggiunto il quieto Fido**: un classico delle tipografie.",
            "**O templi, quarzi, vigne, fidi boschi!**: breve ed elegante."
          ]
        },
        {
          "type": "p",
          "text": "La parola viene dal greco **pan gramma**, «tutte le lettere». Un **pangramma perfetto** usa ogni lettera una sola volta; esiste solo con parole rarissime, quindi quasi tutti i pangrammi ripetono qualche lettera."
        }
      ]
    },
    {
      "heading": "Cos'è un pangramma in un gioco ad alveare?",
      "blocks": [
        {
          "type": "p",
          "text": "Nei giochi ad alveare hai **sette lettere**, una al centro, e ogni parola deve contenere la lettera centrale. Qui un **pangramma** è una parola che usa **tutte e sette le lettere** (possono ripetersi). Ogni alveare ne ha almeno uno."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "ZACELMN",
            "word": "CLEMENZA",
            "pangram": true
          },
          "alt": "Un favo di sette lettere con la Z al centro dorato e A, C, E, L, M, N intorno; sotto, la parola CLEMENZA in oro usa tutte e sette.",
          "caption": "CLEMENZA usa tutte e sette le lettere: è il pangramma."
        }
      ]
    },
    {
      "heading": "Quanto vale un pangramma in Alveare di parole",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Parole di 4 lettere: **1 punto**.",
            "Parole più lunghe: **1 punto per lettera**.",
            "Un pangramma: la sua lunghezza **più 7 punti bonus**. CLEMENZA vale 8 + 7 = **15**."
          ]
        },
        {
          "type": "p",
          "text": "Un pangramma vale quindi quanto quindici parole brevi. Trovarlo presto è il modo più rapido per salire da **Appena arrivata** a **Regina dell'alveare**."
        }
      ]
    },
    {
      "heading": "Come trovare il pangramma",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Metti insieme prima le **lettere rare** (qui Z e C): -NZA, CL, ZE.",
            "Prova le desinenze comuni: **-ANZA, -ENZA, -ANE, -E**, oppure il plurale.",
            "Tocca **Mescola**: vedere le lettere in un altro ordine spesso fa saltare fuori la parola.",
            "Le parole che usano già molte lettere, come MEZZA o MANCANZA, sono spesso a un passo."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "ZACELMN",
            "word": "MEZZA"
          },
          "alt": "Lo stesso favo con la parola MEZZA sotto; le lettere M, E, Z, A sono accese e le altre spente.",
          "caption": "MEZZA vale 5: quattro delle sette lettere accese."
        },
        {
          "type": "tip",
          "text": "Altri modi per trovare parole nei [trucchi di Alveare di parole](/it/guide/alveare-di-parole-trucchi/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Qual è il pangramma più corto in italiano?",
      "Con sole 21 lettere, l'italiano ha pangrammi cortissimi: «Pranzo d'acqua fa volti sghembi» ne usa 26 in tutto, ed è il più famoso."
    ],
    [
      "Cos'è un pangramma in Spelling Bee?",
      "Nei giochi ad alveare come lo Spelling Bee del New York Times o Alveare di parole di GameLake, un pangramma è una parola che usa tutte e sette le lettere almeno una volta."
    ],
    [
      "Cos'è un pangramma perfetto?",
      "Un pangramma che usa ogni lettera esattamente una volta, quindi lungo quanto l'alfabeto."
    ],
    [
      "Perché «Pranzo d'acqua fa volti sghembi» è così usato?",
      "È breve, facile da leggere e contiene tutte le lettere dell'alfabeto italiano, quindi chi disegna caratteri o prova tastiere lo usa per mostrarle tutte."
    ]
  ],
  "related": [
    "word-hive-tips",
    "how-to-unscramble-words",
    "best-starting-words"
  ]
};

export default article;
