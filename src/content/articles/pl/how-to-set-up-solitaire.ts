import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-set-up-solitaire",
  slug: "jak-rozlozyc-pasjansa",
  game: "solitaire",
  title: "Jak rozłożyć pasjansa prawdziwymi kartami",
  seoTitle: "Jak rozłożyć pasjansa kartami (Klondike) | GameLake",
  description:
    "Rozłóż klasycznego pasjansa talią kart: 7 kolumn, 28 kart, wierzchnie odkryte, 24 w talii zapasowej. Krok po kroku, ze schematem układu i zasadami.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Przetasuj standardową talię 52 kart i rozłóż **siedem kolumn** od lewej do prawej: 1 karta w pierwszej, 2 w drugiej, aż do 7 w ostatniej, razem **28 kart**. Odkryta jest tylko wierzchnia karta każdej kolumny. Pozostałe **24 karty** odkładasz zakryte jako talię zapasową, a nad kolumnami zostawiasz miejsce na cztery stosy końcowe.",
  sections: [
    {
      heading: "Czego potrzebujesz",
      blocks: [
        {
          type: "p",
          text: "Gra, którą zwykle nazywamy pasjansem, to **Klondike**, czyli wersja znana większości z komputera. Potrzebujesz jednej standardowej talii 52 kart bez jokerów oraz stołu, na którym zmieści się rząd siedmiu kart i drugi rząd nad nim. To wszystko.",
        },
      ],
    },
    {
      heading: "Jak rozłożyć pasjansa krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "**Przetasuj** dokładnie talię. Po skończonej grze karty leżą posortowane kolorami, więc przetasuj je kilka razy.",
            "**Pierwsze rozdanie:** połóż jedną kartę **odkrytą**, to początek pierwszej kolumny po lewej. Potem połóż po jednej karcie **zakrytej** na każdym z sześciu miejsc po jej prawej stronie. Masz teraz siedem kolumn po jednej karcie.",
            "**Drugie rozdanie:** pomiń pierwszą kolumnę. Połóż jedną kartę **odkrytą** na drugiej kolumnie, a potem po jednej **zakrytej** na kolumnach od trzeciej do siódmej.",
            "**Rozkładaj dalej:** każde kolejne rozdanie zaczyna się o jedną kolumnę dalej w prawo, pierwsza karta odkryta, reszta zakryta. W siódmym rozdaniu kładziesz tylko jedną odkrytą kartę na siódmej kolumnie.",
            "**Sprawdź:** w kolumnach powinno być 1, 2, 3, 4, 5, 6 i 7 kart, a w każdej dokładnie jedna odkryta karta na wierzchu. Razem 28 kart.",
            "**Talia zapasowa:** pozostałe 24 karty połóż zakryte nad pierwszą kolumną. Obok zostaw miejsce na stos odrzuconych kart (te, które odwracasz).",
            "**Stosy końcowe:** zostaw cztery miejsca nad kolumnami po prawej, po jednym na każdy kolor. Na początku są puste.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "setup" },
          alt: "Układ pasjansa. Górny rząd: talia zapasowa z 24 zakrytych kart, pusty stos odrzuconych i cztery puste miejsca na stosy końcowe. Niżej: siedem kolumn po 1 do 7 kart od lewej do prawej, w każdej odkryta tylko wierzchnia karta.",
          caption:
            "Świeże rozdanie: siedem kolumn po 1 do 7 kart (odkryta tylko wierzchnia), talia zapasowa 24 kart w lewym górnym rogu i cztery puste stosy końcowe w prawym górnym.",
        },
        {
          type: "tip",
          text: "Rozdawanie po jednej karcie na kolumnę w każdej turze to metoda tradycyjna. Jeśli wolisz układać każdą kolumnę od razu w całości, nic się nie stanie przy dobrze przetasowanej talii: kładź karty zakryte, a na końcu odwróć wierzchnią.",
        },
      ],
    },
    {
      heading: "Nazwy poszczególnych części",
      blocks: [
        {
          type: "table",
          head: ["Część", "Gdzie", "Do czego służy"],
          rows: [
            [
              "Kolumny",
              "Siedem kolumn",
              "Tu toczy się większość gry. Układasz je malejąco, na zmianę kolorami.",
            ],
            [
              "Talia zapasowa",
              "Zakryty stos, lewy górny róg",
              "24 nierozdane karty. Odwracasz je, gdy kończą ci się ruchy.",
            ],
            [
              "Stos odrzuconych",
              "Obok talii zapasowej",
              "Karty odwrócone z talii. Jego wierzchnia karta jest dostępna do zagrania.",
            ],
            [
              "Stosy końcowe",
              "Cztery miejsca, prawy górny róg",
              "Po jednym na kolor, budowane rosnąco od asa do króla. Wypełnij wszystkie cztery, żeby wygrać.",
            ],
          ],
        },
        {
          type: "p",
          text: "Jeśli ktoś pyta, **ile rzędów jest w pasjansie**, odpowiedź brzmi: **siedem kolumn** (niektórzy nazywają je rzędami albo stosami), a nad nimi talia zapasowa, stos odrzuconych i cztery stosy końcowe.",
        },
      ],
    },
    {
      heading: "Jak grać po rozłożeniu",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cel:** przenieść wszystkie 52 karty na cztery stosy końcowe, każdy kolor od asa do króla.",
            "**Układanie w kolumnach:** kładź kartę na odkrytej karcie o jedną wyższej, w **przeciwnym kolorze**. Czerwona dziewiątka idzie na czarną dziesiątkę, a czarna szóstka na czerwoną siódemkę.",
            "**Przenoszenie sekwencji:** możesz przenieść całą odkrytą sekwencję naraz, jeśli jej dolna karta pasuje do miejsca docelowego.",
            "**Odkrywanie kart:** gdy zabierzesz z kolumny ostatnią odkrytą kartę, odwróć leżącą pod nią zakrytą.",
            "**Puste kolumny:** na puste miejsce możesz położyć tylko króla albo sekwencję zaczynającą się od króla.",
            "**Talia zapasowa:** odwracaj karty z talii na stos odrzuconych. Wierzchnią kartę stosu możesz zagrać na kolumnę lub stos końcowy. Gdy talia się skończy, odwróć stos odrzuconych i zrób z niego nową talię.",
          ],
        },
        {
          type: "h3",
          text: "Dobieranie po 1 czy po 3 karty?",
        },
        {
          type: "p",
          text: "Przy **dobieraniu po 1** odwracasz jedną kartę naraz i w każdym przejściu przez talię zobaczysz wszystkie. Przy **dobieraniu po 3** odwracasz trzy naraz, a zagrać możesz tylko wierzchnią, więc część kart zostaje zakryta, dopóki kolejność się nie zmieni. Dobieranie po 1 jest łatwiejsze i lepsze na naukę. Niektóre zasady domowe i systemy punktacji, jak Vegas, ograniczają też liczbę przejść przez talię.",
        },
      ],
    },
    {
      heading: "Częste błędy przy rozkładaniu",
      blocks: [
        {
          type: "ul",
          items: [
            "**Za dużo kart odkrytych.** Na początku odkryta jest tylko wierzchnia karta każdej kolumny.",
            "**Zła liczba kart.** Jeśli talia zapasowa nie ma 24 kart, to któraś kolumna ma złą liczbę. Przelicz jeszcze raz: od 1 do 7.",
            "**Kolumny ułożone odwrotnie.** Kolumna z jedną kartą jest po lewej, a z siedmioma po prawej (odbicie lustrzane nie zmienia gry, ale tak wygląda standardowy układ, który wszyscy opisują).",
            "**Zostawione jokery.** Klasyczny pasjans gra się 52 kartami.",
          ],
        },
        {
          type: "p",
          text: "Nie chce ci się tasować? GameLake rozdaje za ciebie: dobieranie po 1 na poziomie łatwym i w łamigłówce dnia, po 3 na średnim i trudnym, a każde rozdanie sprawdza solver, więc da się je wygrać. Gdy będziesz gotowy na strategię, przeczytaj, [jak wygrać w pasjansa](/pl/poradniki/jak-wygrac-w-pasjansa/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Ile kart rozdaje się w pasjansie?",
      "28 kart na siedem kolumn (po 1, 2, 3, 4, 5, 6 i 7 kart), z odkrytą wierzchnią kartą każdej kolumny. Pozostałe 24 karty tworzą talię zapasową.",
    ],
    [
      "Ile rzędów jest w pasjansie?",
      "Siedem kolumn, czasem nazywanych rzędami lub stosami. Nad nimi leżą talia zapasowa, stos odrzuconych i cztery miejsca na stosy końcowe.",
    ],
    [
      "Które karty są odkryte w pasjansie?",
      "Na początku tylko wierzchnia karta każdej z siedmiu kolumn. Kolejną odkrywasz za każdym razem, gdy odkryte karty kolumny zostaną przeniesione.",
    ],
    [
      "Ile kart jest w talii zapasowej?",
      "24. To talia 52 kart minus 28 kart rozłożonych w kolumnach.",
    ],
    [
      "Czy można grać w pasjansa dwiema taliami?",
      "Klasyczny Klondike gra się jedną talią. Popularną grą na dwie talie jest [Pasjans Pająk](/pl/gry/pasjans-pajak/), z dziesięcioma kolumnami.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-win-solitaire",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
