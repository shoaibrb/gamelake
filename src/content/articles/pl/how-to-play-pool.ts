import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-pool",
  "slug": "bilard-zasady",
  "game": "pool",
  "title": "Bilard zasady: jak grać w ósemkę",
  "seoTitle": "Bilard zasady: gra w ósemkę krok po kroku | GameLake",
  "description": "Zasady bilarda w ósemkę: ustawienie bil, rozbicie, całe i połówki, zapowiedź ósemki, wbicie białej i wszystkie faule, prosto i z rysunkami.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "W ósemce jeden gracz ma **bile całe (1–7)**, a drugi **połówki (9–15)**. Grasz dalej, dopóki wbijasz swoje bile. Gdy wbijesz całą swoją grupę, zapowiadasz łuzę i wbijasz do niej **ósemkę**, żeby wygrać. Jeśli wbijesz ósemkę za wcześnie, do złej łuzy albo z faulem, przegrywasz.",
  "sections": [
    {
      "heading": "Co warto wiedzieć na start",
      "blocks": [
        {
          "type": "p",
          "text": "W bilard gra się na stole z **sześcioma łuzami**: cztery są w rogach, a dwie na środku długich band. Jest 15 numerowanych bil i jedna **biała bila**, jedyna, w którą uderzasz kijem. Bile od 1 do 7 są całe, od 9 do 15 mają kolorowy pasek, a czarna ósemka rozstrzyga grę."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "pool",
            "kitchen": true,
            "spots": true,
            "rack": [
              1,
              11,
              5,
              2,
              8,
              10,
              9,
              7,
              14,
              4,
              6,
              15,
              13,
              3,
              12
            ],
            "balls": [
              [
                0,
                18,
                25
              ]
            ],
            "labels": [
              {
                "x": 12.5,
                "y": 46,
                "text": "Pole startowe"
              },
              {
                "x": 25,
                "y": 4.5,
                "text": "Linia startowa"
              },
              {
                "x": 75,
                "y": 4.5,
                "text": "Punkt dolny"
              }
            ]
          },
          "alt": "Stół bilardowy z góry: po lewej zacienione pole startowe za linią startową z białą bilą, po prawej 15 bil w trójkącie na punkcie dolnym.",
          "caption": "Gotowe do rozbicia: biała w polu startowym, trójkąt na punkcie dolnym."
        },
        {
          "type": "ul",
          "items": [
            "**Pole startowe**: koniec stołu za linią startową. Stąd rozbijasz.",
            "**Punkt dolny**: tu stoi przednia bila trójkąta.",
            "[Zagraj w bilard online](/pl/gry/bilard/) z Hopsem, ze znajomym na jednym urządzeniu albo z kimś online i wypróbuj każdą zasadę."
          ]
        }
      ]
    },
    {
      "heading": "Rozbicie",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Ustaw bile w ciasny trójkąt: ósemka na środku trzeciego rzędu, w tylnych rogach jedna cała i jedna połówka.",
            "Połóż białą w dowolnym miejscu pola startowego.",
            "Uderz przednią bilę tak mocno i prosto, jak potrafisz kontrolować. Dobre rozbicie rozprowadza bile i często coś wbija."
          ]
        },
        {
          "type": "p",
          "text": "Jeśli przy rozbiciu wbijesz bilę, grasz dalej. **Po rozbiciu stół jest wciąż otwarty**: wbicie całej przy rozbiciu nie daje ci jeszcze całych. Jeśli przy rozbiciu wpadnie ósemka, wraca na punkt dolny i gra toczy się dalej."
        }
      ]
    },
    {
      "heading": "Całe czy połówki: twoja grupa",
      "blocks": [
        {
          "type": "p",
          "text": "Przy otwartym stole możesz zagrać dowolną bilę. **Pierwsza bila wbita prawidłowo po rozbiciu wyznacza twoją grupę**: wbijasz 3, masz całe, a przeciwnik połówki. Od tej chwili w każdym uderzeniu musisz najpierw trafić swoją bilę."
        },
        {
          "type": "table",
          "head": [
            "Grupa",
            "Bile"
          ],
          "rows": [
            [
              "Całe",
              "1, 2, 3, 4, 5, 6, 7"
            ],
            [
              "Połówki",
              "9, 10, 11, 12, 13, 14, 15"
            ],
            [
              "Niczyja",
              "8, ostatnia bila tego, kto pierwszy wbije swoją grupę"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Czyja kolej?",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Wbijasz swoją bilę bez faulu: **grasz dalej**.",
            "Pudłujesz albo wbijasz tylko bilę przeciwnika: **kolej przechodzi**.",
            "Bila przeciwnika wbita razem z twoją się liczy: grasz dalej, a jego bila zostaje w łuzie."
          ]
        }
      ]
    },
    {
      "heading": "Faule i bila z ręki",
      "blocks": [
        {
          "type": "p",
          "text": "Faul kończy twoją kolejkę, a przeciwnik dostaje **bilę z ręki**: przed uderzeniem może położyć białą w dowolnym miejscu stołu. Faule to:"
        },
        {
          "type": "table",
          "head": [
            "Faul",
            "Co się stało"
          ],
          "rows": [
            [
              "Wbita biała",
              "Biała bila wpadła do łuzy."
            ],
            [
              "Brak trafienia",
              "Biała nie dotknęła żadnej bili."
            ],
            [
              "Zła bila najpierw",
              "Pierwsza trafiona bila nie była twoja (albo była to ósemka przed wbiciem twojej grupy)."
            ],
            [
              "Brak bandy",
              "Nic nie wpadło i po zetknięciu żadna bila nie dotknęła bandy."
            ],
            [
              "Bila poza stołem",
              "Bila wyskoczyła ze stołu."
            ]
          ]
        },
        {
          "type": "tip",
          "text": "**Wbicie białej** przy zwykłym uderzeniu to tylko faul (bila z ręki dla przeciwnika). Przy uderzeniu, które wbija ósemkę, przegrywasz partię."
        }
      ]
    },
    {
      "heading": "Wygrana ósemką",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy wszystkie siedem twoich bil jest w łuzach, ósemka należy do ciebie. **Zapowiedz łuzę**, w którą celujesz, i wbij tam ósemkę, żeby wygrać."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "pool",
            "balls": [
              [
                0,
                58,
                32
              ],
              [
                8,
                80,
                14
              ],
              [
                11,
                30,
                40
              ],
              [
                14,
                42,
                10
              ]
            ],
            "lines": [
              {
                "from": [
                  58,
                  32
                ],
                "to": [
                  78.2,
                  15.2
                ],
                "ghost": true
              },
              {
                "from": [
                  81.5,
                  12.8
                ],
                "to": [
                  98,
                  1.5
                ]
              }
            ],
            "pocket": 2
          },
          "alt": "Biała celuje w ósemkę, która toczy się do zaznaczonej prawej górnej łuzy narożnej; na stole zostały dwie połówki.",
          "caption": "Zapowiedz łuzę i wbij do niej ósemkę."
        },
        {
          "type": "p",
          "text": "**Przegrywasz**, jeśli:"
        },
        {
          "type": "ul",
          "items": [
            "wbijesz ósemkę przed wbiciem swojej grupy,",
            "wbijesz ósemkę do łuzy, której nie zapowiedziałeś,",
            "przy uderzeniu na ósemkę wbijesz białą albo popełnisz inny faul."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Co jeśli biała wpadnie razem z ósemką?",
      "Przegrywasz. Każdy faul przy uderzeniu, które wbija ósemkę, to porażka, nawet jeśli ósemka wpadła do dobrej łuzy."
    ],
    [
      "Czy ósemka może wpaść przy rozbiciu?",
      "Tak. Wraca na punkt dolny i gra toczy się dalej."
    ],
    [
      "Czy trzeba zapowiadać każde uderzenie?",
      "W grze towarzyskiej i online, także na GameLake, zapowiadasz tylko łuzę dla ósemki. Niektóre ligi wymagają zapowiedzi każdej bili."
    ],
    [
      "Co to jest otwarty stół?",
      "Nikt nie ma jeszcze grupy, więc możesz najpierw trafić całą albo połówkę. Stół pozostaje otwarty po rozbiciu, dopóki ktoś prawidłowo nie wbije bili."
    ],
    [
      "Co to jest bila z ręki?",
      "Po faulu przeciwnik może przed uderzeniem położyć białą w dowolnym miejscu stołu."
    ]
  ],
  "related": [
    "how-to-rack-pool-balls",
    "air-hockey-tips",
    "how-to-play-dominoes"
  ]
};

export default article;
