import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-set-up-backgammon",
  slug: "jak-ustawic-tryktraka",
  game: "backgammon",
  title: "Jak ustawić tryktraka: rozstawienie pionów krok po kroku",
  seoTitle: "Tryktrak: jak ustawić planszę i piony | GameLake",
  description:
    "Ustawienie tryktraka w czterech krokach: 2 piony na polu 24, 5 na 13, 3 na 8 i 5 na 6. Z rysunkiem i sposobem, żeby to zapamiętać.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby ustawić tryktraka, każdy gracz rozkłada swoje **15 pionów** tak (pola liczysz od własnej strony): **2 na polu 24, 5 na polu 13, 3 na polu 8 i 5 na polu 6**. Piony przeciwnika są lustrzanym odbiciem twoich. Twój **dom** (pola od 1 do 6) leży po prawej stronie, jeśli poruszasz się w kierunku przeciwnym do ruchu wskazówek zegara, a piony obu graczy idą w przeciwne strony.",
  sections: [
    {
      heading: "Pozycja startowa w skrócie",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, ring: [24, 13, 8, 6] },
          alt: "Plansza do tryktraka ustawiona na start. Twoje zielone piony stoją na czterech polach podświetlonych na limonkowo: 2 na polu 24, 5 na polu 13, 3 na polu 8 i 5 na polu 6. Brązowe piony Hopsa odbijają je lustrzanie na polach 1, 12, 17 i 19.",
          caption: "Zielone (ty): 2 na polu 24, 5 na 13, 3 na 8, 5 na 6. Brązowe to lustrzane odbicie.",
        },
        {
          type: "table",
          head: ["Pole (od twojej strony)", "Twoje piony", "Nazwa"],
          rows: [
            ["24", "2", "Piony tylne (biegacze), głęboko w domu przeciwnika"],
            ["13", "5", "Środek planszy, na zewnętrznej części przeciwnika"],
            ["8", "3", "W twojej części zewnętrznej, tuż przy bandzie"],
            ["6", "5", "W twoim domu"],
          ],
          caption: "2 + 5 + 3 + 5 = 15 pionów.",
        },
      ],
    },
    {
      heading: "Ustawianie krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "**Usiądźcie naprzeciw siebie**, z planszą pośrodku. Ustalcie, w którą stronę będziesz się poruszać: w typowym ustawieniu twój dom jest po prawej.",
            "**Ponumeruj pola w myślach** od 1 (twój prawy róg, najbliżej ciebie) do 24 (prawy róg, najdalej od ciebie), idąc dookoła planszy.",
            "**Połóż 5 pionów na swoim polu 6**, czyli szóstym od rogu, tuż przy bandzie.",
            "**Połóż 3 piony na swoim polu 8**, zaraz za bandą.",
            "**Połóż 5 pionów na swoim polu 13**, na drugim końcu planszy po lewej stronie.",
            "**Połóż 2 piony na swoim polu 24**, w dalekim rogu po prawej.",
            "Przeciwnik robi to samo ze swojej strony. Sprawdź, czy każdy twój stos stoi **dokładnie naprzeciw** jednego z jego stosów.",
          ],
        },
      ],
    },
    {
      heading: "Jak to zapamiętać: 2-5-3-5",
      blocks: [
        {
          type: "p",
          text: "Czytaj stosy od dalekiego rogu w stronę swojego domu: **2, 5, 3, 5** na polach **24, 13, 8, 6**. Można to sobie wyobrazić też tak: połowa planszy najbliżej ciebie ma **8** twoich pionów (5 i 3, po obu stronach bandy), a dalsza połowa **7** (5 i 2). Większość graczy zapamiętuje to po jednym czy dwóch ustawieniach.",
        },
        {
          type: "tip",
          text: "Szybka kontrola: na poprawnie ustawionej planszy każdy twój stos stoi dokładnie naprzeciw stosu przeciwnika, a oba stosy po 5 pionów każdego gracza są po różnych stronach planszy.",
        },
      ],
    },
    {
      heading: "W którą stronę idą piony?",
      blocks: [
        {
          type: "p",
          text: "Swoje piony prowadzisz z pola 24 w dół do pola 1, dookoła planszy w kształcie podkowy, a potem je zbierasz. Przeciwnik porusza się w przeciwną stronę. Twój dom może być po prawej albo po lewej, byle obaj gracze byli swoim lustrzanym odbiciem. W GameLake twój dom jest zawsze w prawym dolnym rogu.",
        },
      ],
    },
    {
      heading: "Najczęstsze błędy przy ustawianiu",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zamiana 3 i 5** koło domu: na polu 6 stoi 5 pionów, a na polu 8 stoją 3.",
            "**Oba stosy po 5 pionów obu graczy na tym samym polu**: stosy stoją naprzeciw siebie, nigdy nie dzielą pola.",
            "**Zły kierunek**: jeśli twoje 2 piony tylne stoją w *twoim* domu, plansza jest ustawiona pod drugą stronę.",
          ],
        },
        {
          type: "p",
          text: "W [Tryktraku w GameLake](/pl/gry/tryktrak/) plansza ustawia się sama, więc możesz od razu zacząć grać. Zasady znajdziesz w poradniku [jak grać w tryktraka](/pl/poradniki/jak-grac-w-tryktraka/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Ile pionów stoi na każdym polu na początku tryktraka?",
      "2 na polu 24, 5 na polu 13, 3 na polu 8 i 5 na polu 6, licząc od własnej strony: razem 15 pionów.",
    ],
    [
      "Gdzie jest dom w tryktraku?",
      "Zwykle po twojej prawej stronie, najbliżej ciebie. Może być też po lewej, jeśli obaj gracze ustawią się lustrzanie. Ważne, żebyś szedł w jego stronę.",
    ],
    [
      "Czy obaj gracze ustawiają piony tak samo?",
      "Tak, każdy ze swojej strony, więc obie pozycje są lustrzanym odbiciem, a każdy stos stoi naprzeciw stosu przeciwnika.",
    ],
    [
      "Jak zapamiętać ustawienie tryktraka?",
      "2-5-3-5 na polach 24, 13, 8 i 6, czytając od dalekiego rogu w stronę swojego domu.",
    ],
  ],
  related: ["how-to-play-backgammon", "backgammon-strategy", "how-to-set-up-a-chess-board", "how-to-set-up-solitaire"],
};

export default article;
