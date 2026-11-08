import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-nine-mens-morris",
  slug: "jak-grac-w-mlynek",
  "game": "morris",
  "title": "Jak grać w młynek: zasady i plansza",
  "seoTitle": "Jak grać w młynek: zasady gry | GameLake",
  "description": "Zasady młynka dla początkujących: plansza, stawianie i przesuwanie pionków, młynki, zbijanie, latanie przy trzech pionkach i jak wygrać.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "W młynku każdy gracz ma **9 pionków**. Najpierw na zmianę **stawiacie** je na 24 punktach planszy, a potem **przesuwacie** po liniach na sąsiednie wolne pole. Trzy twoje pionki w jednej linii to **młynek**, który pozwala **zbić jeden pionek przeciwnika**. Wygrywasz, gdy przeciwnikowi zostaną **dwa pionki** albo **nie może wykonać ruchu**.",
  "sections": [
    {
      "heading": "Plansza",
      "blocks": [
        {
          "type": "p",
          "text": "Plansza to trzy kwadraty wpisane jeden w drugi, połączone czterema liniami biegnącymi przez środki ich boków: razem **24 punkty**, na których stoją pionki. Punkty pośrodku boków łączą się z maksymalnie czterema sąsiadami, a narożniki tylko z dwoma."
        },
        {
          "type": "ul",
          "items": [
            "Gra dla dwóch osób: białe i czarne, po 9 pionków.",
            "Pierwsze ruszają białe.",
            "[Zagraj w młynka online](/pl/gry/mlynek/) z Hopsem albo ze znajomym."
          ]
        }
      ]
    },
    {
      "heading": "Faza 1: stawianie pionków",
      "blocks": [
        {
          "type": "p",
          "text": "Na zmianę kładziecie po jednym pionku na dowolny wolny punkt, aż wszystkie 18 pionków znajdzie się na planszy. Młynek możesz zrobić już podczas stawiania, wystarczą trzy pionki w jednej linii."
        }
      ]
    },
    {
      "heading": "Faza 2: przesuwanie pionków",
      "blocks": [
        {
          "type": "p",
          "text": "Teraz na zmianę przesuwacie jeden ze swoich pionków po linii na **sąsiedni wolny punkt**. Nie wolno przeskakiwać przez inne pionki. Jeśli w swojej turze nie masz żadnego dozwolonego ruchu, przegrywasz."
        }
      ]
    },
    {
      "heading": "Młynki i zbijanie pionków",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Młynek** to trzy twoje pionki w jednej linii prostej (poziomo lub pionowo, nie po skosie).",
            "Gdy **zamkniesz** młynek, zdejmujesz z planszy jeden pionek przeciwnika.",
            "Nie wolno zbić pionka, który **stoi w młynku**, chyba że wszystkie pionki przeciwnika są w młynkach.",
            "Jeśli otworzysz młynek i w którymś z kolejnych ruchów zamkniesz go ponownie, liczy się to jako nowy młynek."
          ]
        }
      ]
    },
    {
      "heading": "Latanie",
      "blocks": [
        {
          "type": "p",
          "text": "Gdy graczowi zostaną **trzy pionki**, może **latać**: przenosi pionek na dowolny wolny punkt, nie tylko na sąsiedni. Przez latanie końcówkę dużo trudniej wygrać, dlatego często gra się bez niego (w GameLake jest przełącznik „Bez latania”)."
        }
      ]
    },
    {
      "heading": "Jak kończy się partia",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Zakończenie",
            "Wynik"
          ],
          "rows": [
            [
              "Przeciwnik ma 2 pionki",
              "Wygrywasz"
            ],
            [
              "Przeciwnik nie ma dozwolonego ruchu",
              "Wygrywasz"
            ],
            [
              "Trzykrotne powtórzenie tej samej pozycji",
              "Remis"
            ],
            [
              "50 ruchów bez młynka",
              "Remis"
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Ile pionków ma każdy gracz?",
      "Po dziewięć, stąd nazwa gry. W młynku na dwanaście pionków gra się na planszy z przekątnymi."
    ],
    [
      "Czy można zbić pionek z młynka?",
      "Tylko wtedy, gdy wszystkie pionki przeciwnika stoją w młynkach."
    ],
    [
      "Co to jest latanie w młynku?",
      "Gdy graczowi zostaną tylko trzy pionki, może przenieść pionek na dowolny wolny punkt. Wielu graczy wyłącza tę opcję."
    ],
    [
      "Kto zaczyna?",
      "Białe. W GameLake grasz białymi przeciwko Hopsowi, a online kolory zmieniają się co partię."
    ]
  ],
  "related": [
    "nine-mens-morris-strategy",
    "how-to-play-checkers",
    "how-to-win-connect-4"
  ]
};

export default article;
