import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "fruit-merge-fruit-order",
  "slug": "ordine-frutta-gioco-anguria",
  "game": "fruitmerge",
  "title": "Ordine della frutta nel gioco dell'anguria: tutti gli 11 frutti",
  "seoTitle": "Ordine della frutta nel gioco dell'anguria | GameLake",
  "description": "L'ordine dei frutti nel gioco dell'anguria, dalla ciliegia all'anguria, con i punti di ogni fusione e i frutti che puoi far cadere.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Nel gioco dell'anguria di GameLake l'ordine dei frutti, dal più piccolo al più grande, è: **ciliegia, fragola, uva, limone, arancia, mela, pera, pesca, ananas, melone, anguria**. Due frutti uguali si fondono nel successivo. Fai cadere solo i primi cinque (dalla ciliegia all'arancia); tutti i più grandi nascono dalle fusioni.",
  "sections": [
    {
      "heading": "Gli 11 frutti in ordine",
      "blocks": [
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Gli undici frutti in fila, numerati da 1 a 11, dalla ciliegia all'anguria.",
          "caption": "1 ciliegia → 11 anguria."
        },
        {
          "type": "table",
          "head": [
            "#",
            "Frutto",
            "Punti quando si forma"
          ],
          "rows": [
            [
              "1",
              "Ciliegia",
              "1 (si fa cadere)"
            ],
            [
              "2",
              "Fragola",
              "3"
            ],
            [
              "3",
              "Uva",
              "6"
            ],
            [
              "4",
              "Limone",
              "10"
            ],
            [
              "5",
              "Arancia",
              "15"
            ],
            [
              "6",
              "Mela",
              "21"
            ],
            [
              "7",
              "Pera",
              "28"
            ],
            [
              "8",
              "Pesca",
              "36"
            ],
            [
              "9",
              "Ananas",
              "45"
            ],
            [
              "10",
              "Melone",
              "55"
            ],
            [
              "11",
              "Anguria",
              "66"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Quali frutti cadono nella cassetta",
      "blocks": [
        {
          "type": "p",
          "text": "Il frutto che fai cadere è sempre uno dei **cinque più piccoli**: ciliegia, fragola, uva, limone o arancia (i piccoli escono più spesso). La mela e tutti quelli sopra compaiono solo con le fusioni."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain",
            "from": 0,
            "to": 4
          },
          "alt": "I cinque frutti che puoi far cadere: ciliegia, fragola, uva, limone e arancia.",
          "caption": "I cinque frutti che possono cadere."
        }
      ]
    },
    {
      "heading": "Quante fusioni servono per un'anguria?",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni frutto vale due del precedente, quindi un'anguria sono **2 meloni**, 4 ananas, 8 pesche… **1024 ciliegie**. Per questo i [trucchi per fare l'anguria](/it/guide/gioco-dell-anguria-trucchi/) parlano tutti di tenere una fila ordinata."
        }
      ]
    },
    {
      "heading": "Altre versioni, altri frutti",
      "blocks": [
        {
          "type": "p",
          "text": "L'idea nasce da un gioco cinese per browser ed è diventata famosa come il giapponese **Suika Game**, il cui ordine ha un dekopon (un agrume) e un caco al posto del limone e dell'arancia di GameLake. La regola è la stessa ovunque: due uguali formano il successivo. Gioca gratis alla versione di GameLake, il [Gioco dell'Anguria](/it/giochi/gioco-dell-anguria/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Cosa viene dopo la pesca?",
      "L'ananas, poi il melone, poi l'anguria."
    ],
    [
      "Qual è il frutto più grande del gioco dell'anguria?",
      "L'anguria, il numero 11. Due angurie che si toccano scoppiano ed escono dalla cassetta invece di crescere."
    ],
    [
      "Quali frutti puoi far cadere?",
      "Solo ciliegia, fragola, uva, limone e arancia."
    ]
  ],
  "related": [
    "watermelon-game-tips",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
