import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "watermelon-game-tips",
  "slug": "gra-w-arbuza-porady",
  "game": "fruitmerge",
  "title": "Gra w arbuza: porady, jak zrobić arbuza",
  "seoTitle": "Gra w arbuza: porady, jak zrobić arbuza | GameLake",
  "description": "Porady do gry w arbuza: największy owoc w rogu, rząd od największego do najmniejszego, nigdy nie zakopuj małych owoców i patrz na następny.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Żeby zrobić arbuza, **trzymaj największy owoc w dolnym rogu**, układaj obok pozostałe **od największego do najmniejszego** i **nigdy nie upuszczaj małego owocu tam, gdzie przykryje go duży**. Patrz na owoc **Następny** i upuszczaj każdy **na jego bliźniaka** albo w najniższą lukę, żeby łączenia działy się wzdłuż twojego rzędu, a nie na górze skrzynki.",
  "sections": [
    {
      "heading": "Jak działa gra w arbuza",
      "blocks": [
        {
          "type": "p",
          "text": "Upuszczasz owoce do skrzynki. Gdy dwa takie same się dotkną, łączą się w następny, większy owoc, który znowu może się połączyć. Celem jest największy owoc, **arbuz**. Gra kończy się, gdy owoc zostaje nad czerwoną linią przez 2 sekundy."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Jedenaście owoców w rzędzie od najmniejszego do największego: wiśnia, truskawka, winogrono, cytryna, pomarańcza, jabłko, gruszka, brzoskwinia, ananas, melon, arbuz.",
          "caption": "11 owoców od najmniejszego do największego. Dwa takie same dają następny."
        },
        {
          "type": "p",
          "text": "Upuszczasz tylko pięć najmniejszych owoców (od wiśni do pomarańczy), więc arbuz wymaga mnóstwa połączeń: jest wart **1024 wiśnie**."
        }
      ]
    },
    {
      "heading": "1. Duży owoc w rogu, potem od największego do najmniejszego",
      "blocks": [
        {
          "type": "p",
          "text": "Wybierz dolny róg na największy owoc i trzymaj go tam. Obok układaj kolejne rozmiary malejąco, jak schodki. Wtedy każde połączenie przesuwa się w stronę rogu: dwie brzoskwinie dają ananasa tuż obok twojego ananasa."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                8,
                16,
                116
              ],
              [
                7,
                45.7,
                118.2
              ],
              [
                6,
                71.7,
                119.8
              ],
              [
                5,
                89.4,
                105.5
              ],
              [
                4,
                91.2,
                86.2
              ],
              [
                2,
                60.7,
                105
              ],
              [
                1,
                33.2,
                104.4
              ],
              [
                0,
                3.6,
                100.8
              ]
            ]
          },
          "alt": "Skrzynka z ananasem w lewym dolnym rogu, a dalej brzoskwinią, gruszką i jabłkiem na dnie, coraz mniejszymi w prawo, z małymi owocami na górze.",
          "caption": "Dobra skrzynka: największy owoc w rogu, reszta coraz mniejsza wzdłuż dna."
        },
        {
          "type": "tip",
          "text": "To ten sam pomysł, co trzymanie największego kafelka w rogu w [2048](/pl/poradniki/jak-wygrac-w-2048/)."
        }
      ]
    },
    {
      "heading": "2. Nigdy nie zakopuj małych owoców",
      "blocks": [
        {
          "type": "p",
          "text": "Wiśnia pod gruszką utknie tam, aż gruszka się połączy, i przez całą grę zajmuje miejsce. Upuszczaj małe owoce **na szczyt stosu albo na bliźniaka**, nigdy w lukę, w którą spadnie duży owoc."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                1,
                50,
                127.2
              ],
              [
                6,
                22,
                119.8
              ],
              [
                7,
                74,
                118.2
              ],
              [
                0,
                50,
                118.9
              ],
              [
                5,
                50,
                104.7
              ]
            ],
            "ring": [
              0,
              3
            ]
          },
          "alt": "Skrzynka, w której mała truskawka i wiśnia utknęły na dnie między gruszką a brzoskwinią, pod jabłkiem; uwięzione owoce są otoczone czerwonym kółkiem.",
          "caption": "Źle: truskawka i wiśnia utknęły pod jabłkiem."
        }
      ]
    },
    {
      "heading": "3. Korzystaj z następnego owocu",
      "blocks": [
        {
          "type": "p",
          "text": "Okienko **Następny** pokazuje, co przyjdzie po tym rzucie. Jeśli to bliźniak owocu na górze, zostaw mu wolne miejsce. Jeśli to wiśnia, zaplanuj parę wiśni, a nie samotną wiśnię na środku."
        }
      ]
    },
    {
      "heading": "4. Drobne sztuczki, które pomagają",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Upuść owoc **obok** bliźniaka, a nie na inny owoc między nimi: same się do siebie stoczą.",
            "Połączenie może **trącić** sąsiednie owoce, więc pomyśl o reakcji łańcuchowej, zanim upuścisz.",
            "Trzymaj **środek** wolny: jabłko na środku dzieli skrzynkę na dwie części.",
            "Bez pośpiechu: między owocami jest krótka przerwa, ale nie ma limitu czasu."
          ]
        }
      ]
    },
    {
      "heading": "Ćwicz za darmo",
      "blocks": [
        {
          "type": "p",
          "text": "[Gra w Arbuza](/pl/gry/gra-w-arbuza/) to darmowa wersja od GameLake: **Naucz mnie** pokazuje najlepszy rzut według Hopsa (połączenie, najniższą lukę albo brzeg) i wyjaśnia dlaczego. **Skrzynka dnia** daje wszystkim te same owoce na jedną próbę."
        }
      ]
    }
  ],
  "faq": [
    [
      "Jak zrobić arbuza w grze w arbuza?",
      "Łącząc dwa melony. Żeby tam dojść, trzymaj największy owoc w rogu i buduj rząd od największego do najmniejszego, żeby każde połączenie karmiło następne."
    ],
    [
      "Jaka jest kolejność owoców w grze w arbuza?",
      "W Grze w Arbuza: wiśnia, truskawka, winogrono, cytryna, pomarańcza, jabłko, gruszka, brzoskwinia, ananas, melon, arbuz. Zobacz [pełną kolejność owoców](/pl/poradniki/kolejnosc-owocow-gra-w-arbuza/)."
    ],
    [
      "Co się dzieje, gdy dwa arbuzy się dotkną?",
      "Pękają i znikają ze skrzynki: 66 punktów i dużo wolnego miejsca."
    ],
    [
      "Kiedy kończy się gra?",
      "Gdy owoc zostaje nad czerwoną linią przez 2 sekundy."
    ]
  ],
  "related": [
    "fruit-merge-fruit-order",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
