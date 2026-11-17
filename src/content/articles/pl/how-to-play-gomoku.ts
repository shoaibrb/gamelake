import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-gomoku",
  "slug": "jak-grac-w-gomoku",
  "game": "gomoku",
  "title": "Jak grać w gomoku: zasady gry w pięć w rzędzie",
  "seoTitle": "Jak grać w gomoku: zasady dla początkujących | GameLake",
  "description": "Zasady gomoku dla początkujących: plansza 15×15, kto zaczyna, stawianie kamieni, co liczy się jako pięć w rzędzie, remisy i odmiany gry.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "W gomoku dwaj gracze na zmianę stawiają kamienie na punktach **planszy 15×15**; zaczynają czarne. Kamienie nie przesuwają się i nie są zbijane. Wygrywa ten, kto pierwszy ułoży **pięć kamieni w rzędzie bez przerwy**: poziomo, pionowo lub po skosie. Jeśli plansza się zapełni bez piątki, jest remis.",
  "sections": [
    {
      "heading": "Plansza i kamienie",
      "blocks": [
        {
          "type": "p",
          "text": "Gomoku (五目並べ, gomoku narabe, po japońsku „pięć kamieni w rzędzie”) gra się na **punktach, w których przecinają się linie**, a nie w polach, tak jak w go. Zwykła plansza ma 15 na 15 linii, czyli 225 punktów. Jeden gracz ma kamienie czarne, drugi białe; w GameLake białe są cynobrowe."
        },
        {
          "type": "ul",
          "items": [
            "Dwóch graczy: czarne i białe.",
            "**Zaczynają czarne.** Z Hops kolory zmieniają się po każdej partii, więc pierwszy ruch macie na zmianę.",
            "[Graj w gomoku online](/pl/gry/gomoku/) z Hops, ze znajomym na tym samym urządzeniu albo z kimś online."
          ]
        }
      ]
    },
    {
      "heading": "Jak wygląda ruch",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "W swoim ruchu postaw **jeden kamień** swojego koloru na dowolnym wolnym punkcie.",
            "Kamienie zostają na miejscu do końca: nie przesuwają się, nie skaczą i nie są zbijane.",
            "Potem ruch ma drugi gracz. Nie można pasować."
          ]
        },
        {
          "type": "tip",
          "text": "Na telefonie GameLake pokazuje kamień po pierwszym dotknięciu i stawia go po drugim, więc omsknięty palec nigdy nie postawi kamienia w złym miejscu."
        }
      ]
    },
    {
      "heading": "Wygrana: pięć w rzędzie",
      "blocks": [
        {
          "type": "p",
          "text": "Wygrywasz, gdy tylko masz **pięć swoich kamieni w linii bez przerwy**, w jednym z czterech kierunków: poziomo, pionowo albo po jednym z dwóch skosów. Przerwa psuje linię: cztery kamienie, wolny punkt i jeszcze jeden kamień to nie piątka."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".X.....",
              "..XO...",
              "..OX...",
              "...OX..",
              "...O.X.",
              "......."
            ],
            "line": [
              "1,1",
              "5,5"
            ]
          },
          "alt": "Fragment planszy do gomoku: pięć czarnych kamieni na skosie od lewego górnego rogu, połączonych czerwoną kropkowaną linią, wokół kilka czerwonych kamieni.",
          "caption": "Pięć czarnych kamieni na skosie: wygrywają czarne."
        },
        {
          "type": "p",
          "text": "GameLake gra w gomoku **wolne**: sześć i więcej w rzędzie („nadlinia”) też wygrywa. Niektóre turnieje grają w gomoku standardowe, gdzie liczy się tylko dokładnie pięć."
        }
      ]
    },
    {
      "heading": "Remisy",
      "blocks": [
        {
          "type": "p",
          "text": "Jeśli wszystkie 225 punktów jest zajętych i nikt nie ma piątki, partia kończy się remisem. U początkujących prawie się to nie zdarza: niemal zawsze ktoś ułoży piątkę długo przed zapełnieniem planszy."
        }
      ]
    },
    {
      "heading": "Odmiany gomoku",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Odmiana",
            "Co się zmienia"
          ],
          "rows": [
            [
              "Wolne (GameLake)",
              "Pięć lub więcej w rzędzie wygrywa. Bez ograniczeń."
            ],
            [
              "Gomoku standardowe",
              "Wygrywa tylko dokładnie pięć; sześć w rzędzie się nie liczy."
            ],
            [
              "Renju",
              "Czarne nie mogą zrobić podwójnej trójki, podwójnej czwórki ani nadlinii, by wyrównać przewagę pierwszego ruchu."
            ],
            [
              "Otwarcia z zamianą (Swap2)",
              "Jeden gracz stawia pierwsze kamienie, drugi wybiera kolor. Stosowane w turniejach."
            ],
            [
              "Pięć w rzędzie na papierze",
              "Gra się krzyżykami i kółkami na papierze w kratkę bez brzegów; znane też jako gobang."
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Kto zaczyna w gomoku?",
      "Zawsze zaczynają czarne. W wolnym gomoku pierwszy gracz ma realną przewagę, dlatego GameLake zmienia kolory po każdej partii."
    ],
    [
      "Gra się na polach czy na liniach?",
      "Na punktach, w których przecinają się linie, jak w go. Plansza 15×15 ma 225 punktów."
    ],
    [
      "Czy sześć w rzędzie wygrywa w gomoku?",
      "W wolnym gomoku, jak w GameLake, tak. W gomoku standardowym wygrywa tylko dokładnie pięć, a w renju czarnym nie wolno ułożyć sześciu w rzędzie."
    ],
    [
      "Czy w gomoku zbija się kamienie?",
      "Nie. Postawiony kamień zostaje na miejscu do końca partii."
    ]
  ],
  "related": [
    "how-to-win-gomoku",
    "how-to-win-connect-4",
    "how-to-play-nine-mens-morris"
  ]
};

export default article;
