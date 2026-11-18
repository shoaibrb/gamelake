import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mahjong-solitaire",
  slug: "jak-grac-w-mahjong",
  game: "mahjong",
  title: "Jak grać w Mahjong: zasady krok po kroku",
  seoTitle: "Jak grać w Mahjong: zasady i kostki | GameLake",
  description:
    "Zasady Mahjonga pasjansowego: łącz pary wolnych kostek, aż plansza będzie pusta. Kiedy kostka jest wolna i jakie pasują do siebie.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Mahjong to gra dla jednej osoby: czyścisz ułożoną w stosy planszę, zabierając **pary identycznych kostek**. Możesz wziąć tylko kostkę **wolną**, czyli taką, która ma **nic na wierzchu** i **otwartą lewą lub prawą stronę**. Każdy kwiat pasuje do każdego kwiatu, a każda pora roku do każdej pory roku. Gra używa kostek mahjongowych, ale nie ma nic wspólnego z zasadami klasycznego Mahjonga dla czterech osób.",
  sections: [
    {
      heading: "Mahjong online to nie klasyczny Mahjong",
      blocks: [
        {
          type: "p",
          text: "Nazwy sprawiają sporo zamieszania. **Mahjong** to gra dla czterech osób, która ukształtowała się w Chinach w XIX wieku: dobierasz i odrzucasz kostki, żeby ułożyć wygrywający układ, trochę jak w rummy. W pasjansowym **Mahjongu** pożyczone są tylko kostki. Grasz sam, nie ma żadnych układów, a cała zabawa polega na wypatrywaniu par.",
        },
        {
          type: "p",
          text: "To także gra znacznie młodsza. Pierwszą wersją była gra komputerowa Mah-Jongg, napisana przez Brodiego Lockarda w 1981 roku na system PLATO, a sławę przyniosło jej wydanie jako Shanghai przez Activision w 1986 roku. Dziś zwykle mówi się po prostu „Mahjong”, dlatego w GameLake znajdziesz ją pod nazwą Mahjong.",
        },
      ],
    },
    {
      heading: "Zasady",
      blocks: [
        {
          type: "ol",
          items: [
            "Kostki na początku leżą w stosach, ułożone w kilku warstwach.",
            "Wybierz **dwie pasujące kostki**, które są obie **wolne**. Znikają z planszy.",
            "Łącz kolejne pary, aż plansza będzie pusta. Wtedy wygrywasz.",
            "Jeśli nie zostanie żadna wolna para, utknąłeś. W najsurowszych wersjach to koniec gry; w wielu, także w GameLake, możesz **Przetasować** pozostałe kostki.",
          ],
        },
        {
          type: "p",
          text: "Nie ma limitu czasu ani kolejności, której trzeba się trzymać, więc jedyną zasadą do opanowania jest to, kiedy kostka jest wolna.",
        },
      ],
    },
    {
      heading: "Kiedy kostka jest wolna?",
      blocks: [
        {
          type: "p",
          text: "Kostka jest wolna, gdy spełnione są oba warunki:",
        },
        {
          type: "ul",
          items: [
            "**Nic na niej nie leży**, nawet częściowo.",
            "**Jej lewa lub prawa strona jest otwarta**: z co najmniej jednej z tych dwóch stron nie przylega do niej żadna kostka. Kostki nad nią i pod nią na obrazku się nie liczą.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 P2 K3 L4 P5", "F3 L6 G1 K7 F1"],
              [". . S1 . .", ". . . . ."],
            ],
            pick: ["0,1,0", "4,1,0"],
          },
          alt: "Dwa rzędy po pięć kostek, a na środku górnego rzędu leży jedna kostka, wiosna. Kostki na końcach obu rzędów i ta leżąca na górze są jasne, kostki ze środka są przyciemnione. Dwa kwiaty na końcach dolnego rzędu są otoczone limonkową obwódką.",
          caption:
            "Jasne kostki są wolne: końce rzędów i kostka na górze. Dwa kwiaty na końcach dolnego rzędu tworzą parę, choć to różne kwiaty.",
        },
        {
          type: "p",
          text: "Na obrazku bambus 3 ze środka górnego rzędu jest zablokowany podwójnie: leży na nim kostka, a obie jego strony są zasłonięte. Kostki obok niego, jak koło 2, blokują tylko sąsiedzi: zabierz znak 1 z końca rzędu, a koło 2 stanie się wolne.",
        },
        {
          type: "tip",
          text: "Na poziomie łatwym w GameLake zablokowane kostki są przyciemnione dokładnie tak jak tutaj, więc od razu widać, co można ruszyć. Na średnim i trudnym musisz to ocenić sam.",
        },
      ],
    },
    {
      heading: "Które kostki do siebie pasują?",
      blocks: [
        {
          type: "p",
          text: "Większość kostek pasuje tylko do **dokładnego bliźniaka**: ten sam obrazek, ta sama liczba. Wyjątkiem są kostki bonusowe: **wszystkie cztery kwiaty pasują do siebie nawzajem**, i **wszystkie cztery pory roku** też.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              [
                "L1 L2 L3 L4 L5 L6 L7 L8 L9",
                "P1 P2 P3 P4 P5 P6 P7 P8 P9",
                "K1 K2 K3 K4 K5 K6 K7 K8 K9",
                "WN WE WS WW G1 G2 G3 . .",
                "F1 F2 F3 F4 S1 S2 S3 S4 .",
              ],
            ],
            dim: false,
          },
          alt: "Wszystkie rodzaje kostek mahjonga w GameLake: znaki od 1 do 9, koła od 1 do 9, bambusy od 1 do 9, cztery wiatry, trzy smoki (czerwony, zielony, biały), cztery kwiaty i cztery pory roku.",
          caption:
            "Kostki w GameLake, malowane jak biało-niebieska porcelana: trzy kolory po dziewięć kostek (znaki, koła, bambusy), cztery wiatry, trzy smoki, cztery kwiaty i cztery pory roku.",
        },
        {
          type: "table",
          head: ["Grupa", "Zestaw klasyczny", "GameLake", "Pasuje do"],
          rows: [
            [
              "Kolory",
              "Kółka, bambusy, znaki, 1–9",
              "Znaki, koła, bambusy, 1–9, z małą liczbą w rogu",
              "Ten sam kolor i liczba",
            ],
            [
              "Wiatry",
              "Wschód, południe, zachód, północ",
              "Cztery wiatry",
              "Ten sam wiatr",
            ],
            [
              "Smoki",
              "Czerwony, zielony, biały",
              "Czerwony 中, zielony 發, biała ramka",
              "Ten sam smok",
            ],
            ["Kwiaty", "Cztery kwiaty", "Cztery kwiaty", "Dowolny kwiat"],
            [
              "Pory roku",
              "Cztery pory roku",
              "Cztery pory roku",
              "Dowolna pora roku",
            ],
          ],
          caption:
            "Pełny zestaw to 144 kostki: po cztery z każdego koloru, wiatru i smoka oraz po jednej z każdego kwiatu i pory roku.",
        },
      ],
    },
    {
      heading: "Układy i poziomy",
      blocks: [
        {
          type: "p",
          text: "Klasyczny układ to **żółw**: wszystkie 144 kostki w szerokim kształcie o kilku warstwach. GameLake używa wyższych i węższych piramid, które mieszczą się na ekranie telefonu:",
        },
        {
          type: "table",
          head: ["Poziom", "Kostki", "Warstwy", "Pomoc"],
          rows: [
            ["Łatwy", "72", "2", "Zablokowane kostki przyciemnione"],
            ["Średni (i Łamigłówka dnia)", "108", "3", "Bez przyciemniania"],
            ["Trudny", "144", "3", "Bez przyciemniania"],
          ],
        },
        {
          type: "p",
          text: "Trudny używa pełnego zestawu, więc każda kostka ma na planszy dokładnie trzy bliźniaki. Łatwy i średni używają części zestawu, więc niektóre kostki występują tylko dwa razy. Każda plansza w GameLake powstaje przez rozegranie gry od końca, więc zawsze da się ją rozwiązać.",
        },
      ],
    },
    {
      heading: "Twoja pierwsza plansza",
      blocks: [
        {
          type: "p",
          text: "Zacznij od poziomu łatwego, gdzie przyciemnienie pokazuje, co jest wolne. Przed każdą parą spójrz na **wszystkie** wolne kostki, zamiast łapać pierwszą pasującą, i wybieraj te, które leżą na szczycie stosu albo na końcu długiego rzędu: ich zabranie odsłania najwięcej nowych kostek. Jeśli naraz wolne są trzy lub cztery pasujące kostki, zatrzymaj się i wybierz dwie, które odsłonią najwięcej.",
        },
        {
          type: "p",
          text: "Gdy plansza wygląda na zakleszczoną, sprawdź jeszcze raz najwyższą warstwę i końce każdego rzędu. Para często chowa się na widoku, a gra da ci znać, jeśli naprawdę żadnej nie ma.",
        },
      ],
    },
    {
      heading: "Tasowanie, Cofnij, Naucz mnie i punkty",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tasowanie** miesza pozostałe kostki w nowy układ, który nadal da się dokończyć. Użyj go, gdy nie zostały żadne pary; kosztuje 50 punktów i trzecią gwiazdkę.",
            "**Cofnij** wycofuje ostatnią parę (do 40 z rzędu) za 10 punktów.",
            "**Naucz mnie**: Hops podświetla parę i tłumaczy, czemu to dobry wybór, po szybkim sprawdzeniu, że nie zablokuje planszy.",
            "**Kombinacje:** każda para jest warta 10 punktów, a pary zebrane w ciągu czterech sekund od siebie mnożą ten wynik, nawet pięciokrotnie.",
          ],
        },
        {
          type: "p",
          text: "Chcesz czyścić plansze szybciej i bez tasowania? Przeczytaj [strategię Mahjonga](/pl/poradniki/mahjong-strategia/). Lubisz łamigłówki z dopasowywaniem? [Wskazówki do Water Sort](/guides/water-sort-puzzle-tips/) i [jak wygrać w Sapera](/pl/poradniki/jak-wygrac-w-sapera/) to dobre kolejne przystanki.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jakie są zasady Mahjonga pasjansowego?",
      "Zabierz wszystkie kostki, łącząc pary identycznych wolnych kostek. Kostka jest wolna, gdy nic na niej nie leży, a jej lewa lub prawa strona jest otwarta. Kwiat pasuje do każdego kwiatu, a pora roku do każdej pory roku.",
    ],
    [
      "Czy Mahjong pasjansowy to to samo co Mahjong?",
      "Nie. Mahjong to gra dla czterech osób, w której dobiera się i odrzuca kostki, żeby ułożyć wygrywający układ. Mahjong pasjansowy to łamigłówka dla jednej osoby, która tylko korzysta z tych samych kostek.",
    ],
    [
      "Dlaczego nie mogę wybrać kostki w Mahjongu?",
      "Bo nie jest wolna. Albo leży na niej inna kostka, albo z obu jej stron, lewej i prawej, przylegają kostki. Najpierw zabierz jedną z nich.",
    ],
    [
      "Czy kwiaty i pory roku muszą pasować dokładnie?",
      "Nie. Każdy kwiat pasuje do każdego innego kwiatu, a każda pora roku do każdej innej pory roku.",
    ],
    [
      "Czy każdą grę w Mahjonga da się wygrać?",
      "Nie przy losowym rozdaniu: niektórych plansz nie da się rozwiązać. Każda plansza w GameLake jest zbudowana tak, żeby dało się ją rozwiązać, a Tasowanie to zachowuje.",
    ],
  ],
  related: [
    "mahjong-solitaire-strategy",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
