import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-solve-star-battle",
  "slug": "jak-rozwiazac-star-battle",
  "game": "starbattle",
  "title": "Jak rozwiązać Star Battle: zasady i 5 technik",
  "seoTitle": "Jak rozwiązać Star Battle: zasady i techniki | GameLake",
  "description": "Zasady Star Battle i pięć technik, które rozwiązują każdą łamigłówkę: pewniaki, stykające się gwiazdy, ścisk i trik z liniami, z rysunkami.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Żeby rozwiązać Star Battle, postaw **jedną gwiazdę w każdym wierszu, każdej kolumnie i każdym kolorowym obszarze** i nigdy nie pozwól, by dwie gwiazdy się **stykały**, nawet rogiem. Zacznij od **najmniejszego obszaru**, oznacz kropką każde pole, które wyklucza gwiazda, i szukaj grup z **tylko jednym wolnym polem**. Gdy to się skończy, znajdź pole, które **zablokowałoby każde wolne pole obszaru**, i postaw na nim kropkę.",
  "sections": [
    {
      "heading": "Zasady",
      "blocks": [
        {
          "type": "p",
          "text": "Star Battle to plansza podzielona na kolorowe obszary. Na planszach GameLake (6×6 na poziomie **Łatwy**, 8×8 na **Średni**, 10×10 na **Trudny**) stawiasz jedną gwiazdę:"
        },
        {
          "type": "ul",
          "items": [
            "w każdym **wierszu**,",
            "w każdej **kolumnie**,",
            "w każdym **obszarze** (każdym kolorze),",
            "a żadne dwie gwiazdy nie mogą się **stykać**, ani bokiem, ani po skosie."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0",
              "2,2",
              "3,4",
              "4,1",
              "5,3"
            ]
          },
          "alt": "Rozwiązana plansza Star Battle 6 na 6 w sześciu kolorach witrażu, z jedną złotą gwiazdą w każdym wierszu, kolumnie i obszarze; żadne dwie gwiazdy się nie stykają.",
          "caption": "Rozwiązana plansza 6×6: jedna gwiazda na wiersz, kolumnę i kolor, żadna się nie styka."
        },
        {
          "type": "p",
          "text": "Każda łamigłówka ma dokładnie jedno rozwiązanie i da się ją rozwiązać samą logiką, więc nigdy nie musisz zgadywać. Dotknij pola raz, by postawić **kropkę** (tu nie ma gwiazdy), dwa razy, by postawić **gwiazdę**; przeciągnij, by namalować kropki."
        }
      ]
    },
    {
      "heading": "1. Zacznij od najmniejszego obszaru",
      "blocks": [
        {
          "type": "p",
          "text": "Obszar z jednym polem musi zawierać gwiazdę. Obszar z dwóch lub trzech pól w jednej linii zostawia bardzo mało wyborów. Małe obszary to miejsca, od których zaczyna się każda łamigłówka."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "ring": [
              "0,5"
            ],
            "focus": "a"
          },
          "alt": "Ta sama plansza, na której podświetlony jest tylko jednopolowy obszar w prawym górnym rogu; to pole jest obwiedzione złotem.",
          "caption": "Obszar w prawym górnym rogu to jedno pole, więc gwiazda staje właśnie tam."
        }
      ]
    },
    {
      "heading": "2. Kropki wokół każdej gwiazdy",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy tylko postawisz gwiazdę, zaznacz kropkami **jej wiersz, jej kolumnę, jej obszar i osiem pól dookoła**. Od tego kroku biorą się najczęstsze błędy, więc rób go za każdym razem: to właśnie kropki sprawiają, że pojawia się następna gwiazda."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,4",
              "1,5",
              "2,5",
              "3,5",
              "4,5",
              "5,5"
            ]
          },
          "alt": "Gwiazda w prawym górnym rogu z kropkami wzdłuż całego górnego wiersza, całej prawej kolumny i pól obok gwiazdy.",
          "caption": "Jedna gwiazda wyklucza swój wiersz, swoją kolumnę i swoich sąsiadów."
        }
      ]
    },
    {
      "heading": "3. Szukaj pewniaków",
      "blocks": [
        {
          "type": "p",
          "text": "Po kropkach przejrzyj każdy wiersz, kolumnę i obszar: jeśli któryś **nie ma gwiazdy i ma tylko jedno wolne pole**, gwiazda idzie właśnie tam. Na łatwych planszach większość łamigłówki to po prostu kropki i pewniaki, jedne po drugich."
        }
      ]
    },
    {
      "heading": "4. Ścisk: pola, które blokuje każda opcja",
      "blocks": [
        {
          "type": "p",
          "text": "Jeśli każde wolne pole obszaru (albo wiersza, albo kolumny) **styka się z tym samym polem na zewnątrz**, to pole nie może być gwiazdą: gdziekolwiek stanie gwiazda, dotykałaby go. Postaw na nim kropkę."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,1",
              "1,2",
              "1,3",
              "1,4",
              "1,5",
              "2,0",
              "2,1",
              "2,5",
              "3,0",
              "3,5",
              "4,0",
              "4,5",
              "5,0",
              "5,5"
            ],
            "ring": [
              "4,2"
            ],
            "lines": [
              "c1"
            ]
          },
          "alt": "W drugiej kolumnie zostały trzy wolne pola w dolnej połowie; pole po ich prawej stronie w piątym wierszu jest obwiedzione złotem, bo wszystkie trzy się z nim stykają.",
          "caption": "Kolumna 2 ma trzy wolne pola i wszystkie stykają się z obwiedzionym polem, więc dostaje ono kropkę."
        },
        {
          "type": "tip",
          "text": "Ścisk najczęściej zdarza się obok długich, wąskich obszarów i przy ostatnich wolnych polach wiersza: sprawdzaj je w pierwszej kolejności."
        }
      ]
    },
    {
      "heading": "5. Trik z liniami: k obszarów w k wierszach",
      "blocks": [
        {
          "type": "p",
          "text": "Jeśli dwa obszary mieszczą się w całości w **tych samych dwóch wierszach**, to gwiazdy z tych dwóch wierszy muszą do nich należeć. Każde inne pole w tych wierszach to więc kropka. Tak samo działa to z trzema obszarami w trzech wierszach i z kolumnami."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbaaaaa",
              "bbbbbada",
              "cbbeeadd",
              "eeeeeeed",
              "ffeeeeeh",
              "gfffeeeh",
              "ggfffffh",
              "gggfffhh"
            ],
            "stars": [
              "2,0"
            ],
            "dots": [
              "0,0",
              "0,3",
              "0,7",
              "1,0",
              "1,1",
              "1,7",
              "2,1",
              "2,2",
              "2,3",
              "2,4",
              "2,5",
              "2,6",
              "2,7",
              "3,0",
              "3,1",
              "3,6",
              "4,0",
              "4,6",
              "5,0",
              "6,0",
              "6,2",
              "7,0"
            ],
            "ring": [
              "1,6"
            ],
            "focus": "ab",
            "lines": [
              "r0",
              "r1"
            ]
          },
          "alt": "Plansza 8 na 8, na której dwa obszary leżą tylko w górnych dwóch wierszach; te wiersze są podświetlone, a pole innego obszaru w drugim wierszu jest obwiedzione.",
          "caption": "Obszary a i b sięgają tylko górnych dwóch wierszy, więc obwiedzione pole innego obszaru to kropka."
        },
        {
          "type": "p",
          "text": "To technika, która otwiera większość plansz na poziomach **Średni** i **Trudny**. Policz wolne wiersze obszarów przy krawędzi; gdy liczby się zgadzają, wykropkuj resztę."
        }
      ]
    },
    {
      "heading": "Utknąłeś? Użyj «Naucz mnie»",
      "blocks": [
        {
          "type": "p",
          "text": "W [Star Battle](/pl/gry/star-battle/) Hops potrafi wskazać następny logiczny krok: dotknij **«Naucz mnie»**, a pola podświetlą się razem z uzasadnieniem (pewniak, ścisk albo trik z liniami). Co dzień pojawia się nowa plansza **dnia**."
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile gwiazd idzie w każdy wiersz w Star Battle?",
      "Na planszach GameLake po jednej gwieździe na wiersz, kolumnę i obszar. Większe plansze turniejowe (10×10 i więcej) często mają po dwie gwiazdy na wiersz, kolumnę i obszar, przy tych samych zasadach."
    ],
    [
      "Czy gwiazdy mogą się stykać po skosie?",
      "Nie. Dwie gwiazdy nie mogą stać obok siebie w żadnym kierunku, łącznie ze skosami."
    ],
    [
      "Czy kiedykolwiek trzeba zgadywać?",
      "Nie. Każda łamigłówka ma jedno rozwiązanie, do którego dochodzi się samą logiką: pewniakami, kropkami wokół gwiazd, ściskiem i trikiem z liniami."
    ],
    [
      "Jaki jest najtrudniejszy rozmiar Star Battle?",
      "W GameLake poziom Trudny to 10×10 z dziesięcioma obszarami. Większe plansze wymagają triku z liniami z trzema lub czterema obszarami naraz."
    ]
  ],
  "related": [
    "logic-puzzles-for-adults",
    "how-to-solve-nonograms",
    "sudoku-when-stuck"
  ]
};

export default article;
