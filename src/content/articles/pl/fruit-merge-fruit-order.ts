import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "fruit-merge-fruit-order",
  "slug": "kolejnosc-owocow-gra-w-arbuza",
  "game": "fruitmerge",
  "title": "Kolejność owoców w grze w arbuza: wszystkie 11 owoców",
  "seoTitle": "Kolejność owoców w grze w arbuza | GameLake",
  "description": "Kolejność owoców w grze w arbuza, od wiśni do arbuza, z punktami za każde połączenie i owocami, które możesz upuszczać.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Kolejność owoców w grze w arbuza od GameLake, od najmniejszego do największego, to: **wiśnia, truskawka, winogrono, cytryna, pomarańcza, jabłko, gruszka, brzoskwinia, ananas, melon i arbuz**. Dwa takie same owoce łączą się w następny. Upuszczasz tylko pięć pierwszych (od wiśni do pomarańczy); wszystkie większe powstają z połączeń.",
  "sections": [
    {
      "heading": "Wszystkie 11 owoców po kolei",
      "blocks": [
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Jedenaście owoców w rzędzie, ponumerowanych od 1 do 11, od wiśni do arbuza.",
          "caption": "1 wiśnia → 11 arbuz."
        },
        {
          "type": "table",
          "head": [
            "#",
            "Owoc",
            "Punkty za zrobienie"
          ],
          "rows": [
            [
              "1",
              "Wiśnia",
              "1 (upuszczana)"
            ],
            [
              "2",
              "Truskawka",
              "3"
            ],
            [
              "3",
              "Winogrono",
              "6"
            ],
            [
              "4",
              "Cytryna",
              "10"
            ],
            [
              "5",
              "Pomarańcza",
              "15"
            ],
            [
              "6",
              "Jabłko",
              "21"
            ],
            [
              "7",
              "Gruszka",
              "28"
            ],
            [
              "8",
              "Brzoskwinia",
              "36"
            ],
            [
              "9",
              "Ananas",
              "45"
            ],
            [
              "10",
              "Melon",
              "55"
            ],
            [
              "11",
              "Arbuz",
              "66"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Które owoce spadają do skrzynki",
      "blocks": [
        {
          "type": "p",
          "text": "Owoc, który upuszczasz, to zawsze jeden z **pięciu najmniejszych**: wiśnia, truskawka, winogrono, cytryna lub pomarańcza (małe trafiają się częściej). Jabłko i wszystko powyżej pojawia się tylko z połączeń."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain",
            "from": 0,
            "to": 4
          },
          "alt": "Pięć owoców, które możesz upuszczać: wiśnia, truskawka, winogrono, cytryna i pomarańcza.",
          "caption": "Pięć owoców, które mogą spaść."
        }
      ]
    },
    {
      "heading": "Ile połączeń to jeden arbuz?",
      "blocks": [
        {
          "type": "p",
          "text": "Każdy owoc to dwa poprzednie, więc arbuz to **2 melony**, 4 ananasy, 8 brzoskwiń… **1024 wiśnie**. Dlatego [porady, jak zrobić arbuza](/pl/poradniki/gra-w-arbuza-porady/), dotyczą głównie porządnego rzędu."
        }
      ]
    },
    {
      "heading": "Inne wersje, inne owoce",
      "blocks": [
        {
          "type": "p",
          "text": "Pomysł wywodzi się z chińskiej gry przeglądarkowej, a sławę zdobył jako japońska **Suika Game**, w której kolejności zamiast cytryny i pomarańczy z GameLake jest dekopon (cytrus) i persymona. Zasada jest wszędzie ta sama: dwa takie same dają następny. Zagraj za darmo w wersję GameLake, [Grę w Arbuza](/pl/gry/gra-w-arbuza/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Co jest po brzoskwini?",
      "Ananas, potem melon, a potem arbuz."
    ],
    [
      "Jaki jest największy owoc w grze w arbuza?",
      "Arbuz, numer 11. Dwa arbuzy, które się dotkną, pękają i znikają ze skrzynki, zamiast rosnąć."
    ],
    [
      "Które owoce możesz upuszczać?",
      "Tylko wiśnię, truskawkę, winogrono, cytrynę i pomarańczę."
    ]
  ],
  "related": [
    "watermelon-game-tips",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
