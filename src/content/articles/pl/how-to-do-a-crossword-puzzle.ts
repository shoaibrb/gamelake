import type { TranslatedArticle } from "../types";

const mini = ["KOT#", "A#A#", "W#M#", "ATAK"];

const article: TranslatedArticle = {
  source: "how-to-do-a-crossword-puzzle",
  slug: "jak-rozwiazywac-krzyzowki",
  game: "crossword",
  title: "Jak rozwiązywać krzyżówki: poradnik dla początkujących",
  seoTitle: "Jak rozwiązywać krzyżówki: poradnik | GameLake",
  description:
    "Jak rozwiązywać krzyżówki: jak działa numerowana siatka, hasła poziome i pionowe, rodzaje definicji, popularne skróty i metoda krok po kroku.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby rozwiązać krzyżówkę, przeczytaj definicję, policz kratki hasła i wpisz po jednej literze w kratkę, **poziomo** (od lewej do prawej) albo **pionowo** (z góry na dół), zaczynając od ponumerowanej kratki. Zacznij od haseł, których jesteś pewien, zwłaszcza krótkich, i od **uzupełnień cytatów**, a potem wykorzystaj wpisane litery, żeby odgadnąć hasła, które je krzyżują.",
  sections: [
    {
      heading: "Jak działa siatka krzyżówki",
      blocks: [
        {
          type: "ul",
          items: [
            "**Białe kratki** mieszczą po jednej literze. **Czarne kratki** (albo przerwy) oddzielają słowa.",
            "**Numery** oznaczają pierwszą kratkę każdego hasła. Lista definicji jest podzielona na **Poziomo** i **Pionowo**, a każda definicja zaczyna się od numeru swojej pierwszej kratki.",
            "Hasła **poziome** czyta się od lewej do prawej, a **pionowe** z góry na dół. Nigdy nie biegną wstecz ani po przekątnej.",
            "**Większość kratek należy do dwóch haseł**: jednego poziomego i jednego pionowego. To sedno rozwiązywania: każde odgadnięte hasło daje litery w hasłach, które je przecinają.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "crossword",
                rows: mini.map((r) => r.replace(/[A-Z]/g, ".")),
                blocks: true,
              },
              alt: "Pusta siatka krzyżówki 4 na 4 z czarnymi kratkami w prawym górnym rogu i w środku. Kratki są ponumerowane: 1 i 2 w górnym rzędzie (1 w pierwszej kratce, 2 w trzeciej) oraz 3 na początku dolnego rzędu.",
              caption:
                "Pusta siatka: numer wskazuje, gdzie zaczyna się każde hasło.",
            },
            {
              diagram: { kind: "crossword", rows: mini, blocks: true },
              alt: "Ta sama siatka rozwiązana. Poziomo: KOT, ATAK. Pionowo: KAWA, TAMA.",
              caption: "Rozwiązana. Kratka 1 zaczyna zarówno 1 poziomo, jak i 1 pionowo.",
            },
          ],
        },
        {
          type: "table",
          head: ["Poziomo", "Pionowo"],
          rows: [
            ["**1** Domowy pupil, który mruczy (3)", "**1** Czarny napój na pobudzenie (4)"],
            ["**3** Uderzenie na przeciwnika (4)", "**2** Zapora na rzece (4)"],
          ],
          caption:
            "Definicje do powyższej miniaturki. Liczba w nawiasie to długość hasła, zwyczaj znany z krzyżówek panoramicznych.",
        },
        {
          type: "p",
          text: "Zobacz, jak działają numery. Kratka 1 zaczyna hasło poziome i pionowe, więc dostaje jeden numer dla obu. Kratka 2 zaczyna tylko hasło pionowe, a kratka 3 tylko poziome. Numery idą po prostu w kolejności czytania, od lewej do prawej i z góry na dół.",
        },
      ],
    },
    {
      heading: "Metoda krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "**Przeczytaj wszystkie definicje jeden raz**, bez zatrzymywania się. Od razu wpisz każde hasło, które znasz.",
            "**Zacznij od uzupełnień.** Definicje w rodzaju „Sto lat, sto ___” to najłatwiejsze wejście do krzyżówki.",
            "**Policz kratki.** Długość wyklucza większość błędnych strzałów. Do definicji „Duży kot z grzywą” w trzech kratkach pasuje LEW, a TYGRYS (6 liter) odpada od razu.",
            "**Pracuj na literach, które masz.** Przejdź do definicji, które krzyżują się z pierwszymi hasłami. Słowo z dwiema czy trzema wpisanymi literami jest dużo łatwiejsze.",
            "**Wpisuj domysły lekko** (ołówkiem na papierze). Jeśli krzyżujące się słowa nie pasują, przemyśl jedno z nich.",
            "**Najtrudniejsze definicje zostaw na koniec** i wróć do nich później. Świeże spojrzenie i kilka dodatkowych liter z krzyżówek często sprawia, że hasło staje się oczywiste.",
          ],
        },
      ],
    },
    {
      heading: "Główne rodzaje definicji w krzyżówkach",
      blocks: [
        {
          type: "table",
          head: ["Rodzaj definicji", "Przykład", "Hasło"],
          rows: [
            ["Zwykła definicja", "Ptak, który kwacze", "KACZKA"],
            ["Uzupełnienie", "Sto lat, sto ___", "LAT"],
            ["Skrót", "Doktor, w skrócie", "DR"],
            ["Liczba mnoga", "Rudy wydobywane z kopalni", "RUDY"],
            ["Czas przeszły", "Biegł szybko", "PĘDZIŁ"],
            ["Gra słów (ze znakiem ?)", "Coś z klawiszami, ale bez zamków?", "PIANINO"],
            ["Wyraz obcy", "Przyjaciel po francusku", "AMI"],
          ],
        },
        {
          type: "p",
          text: "Złota zasada: **hasło pasuje gramatycznie do definicji**. Definicja w liczbie mnogiej ma hasło w liczbie mnogiej, definicja w czasie przeszłym ma hasło w czasie przeszłym, a definicja będąca przymiotnikiem ma za hasło przymiotnik. Jeśli w zdaniu można zamienić definicję na hasło, pewnie trafiłeś.",
        },
      ],
    },
    {
      heading: "Wskazówki ukryte w definicji",
      blocks: [
        {
          type: "ul",
          items: [
            "**„w skrócie”, „skrót” lub „skr.”** oznacza, że hasło też jest skrócone: „Ulica, w skrócie” to UL.",
            "**Znak zapytania** na końcu ostrzega przed kalamburem lub żartobliwym znaczeniem. Nie czytaj go dosłownie.",
            "**Cudzysłów** wokół definicji oznacza, że hasło to coś, co ludzie mówią: „Do zobaczenia!” może być PA.",
            "**„po francusku”, „po hiszpańsku”** i podobne każą podać słowo w danym języku.",
            "**„np.” lub „na przykład”** oznacza, że definicja jest przykładem, a hasło to grupa: „Rudzik, na przykład” to PTAK.",
          ],
        },
      ],
    },
    {
      heading: "Krótkie hasła, które zna każdy rozwiązujący",
      blocks: [
        {
          type: "p",
          text: "Krótkie słowa pełne samogłosek przydają się autorom krzyżówek, więc wracają raz po raz. Naucz się ich, a rogi wielu siatek same się wypełnią:",
        },
        {
          type: "table",
          head: ["Definicja", "Hasło"],
          rows: [
            ["Długi okres w dziejach", "ERA"],
            ["Skała zawierająca metal", "RUDA"],
            ["Duży nielotny ptak z Australii", "EMU"],
            ["Roślina o kojącym żelu", "ALOES"],
            ["Papuga z Ameryki Południowej (3 litery)", "ARA"],
            ["Litera greckiego alfabetu (3 litery)", "ETA, RHO lub PSI"],
            ["Duży jeleń z łopatowatym porożem (3 litery)", "ŁOŚ"],
            ["Jednostka powierzchni równa 100 arom", "HEKTAR"],
          ],
        },
      ],
    },
    {
      heading: "Jak rozwiązywać codzienną krzyżówkę GameLake",
      blocks: [
        {
          type: "p",
          text: "Krzyżówka GameLake to zawsze pełna siatka 9×9, taka, jaką znają miłośnicy krzyżówek: każde białe pole należy do hasła poziomego i pionowego, a definicje są proste lub do uzupełnienia, bez zagadkowych sztuczek. Tak się w nią gra:",
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: ["NASZ#LAT#", "AKT.#UP..", "STE.#DA..", "##R..#R..", "##OS...##", "..W#..T##", "..EP#.URA", "..NA#.RAN", "#SYN#TAKI"], active: ["4,2", "4,3", "4,4", "4,5", "4,6"], cursor: "4,4", wrong: ["6,2"] },
          alt: "Siatka krzyżówki 9×9 z czarnymi polami, częściowo wypełniona. Jedno hasło poziome jest zaznaczone na żółto, a następne puste pole na różowo; jedna litera w innym haśle jest czerwona i ma czerwony znaczek w rogu.",
          caption: "Żółte pola to hasło, w którym jesteś, a różowe to miejsce na następną literę. Sprawdź oznaczyło jedną literę jako błędną: robi się czerwona i dostaje znaczek w rogu.",
        },
        {
          type: "ul",
          items: [
            "**Dotknij pola i pisz.** Dotknij tego samego pola jeszcze raz, by przejść z poziomu do pionu. Bieżąca definicja jest nad siatką, a na komputerze obok niej.",
            "**Przechodź między definicjami** strzałkami obok definicji albo klawiszami Tab i Enter.",
            "**Sprawdź** zaznacza na czerwono błędne litery, nie zdradzając odpowiedzi. Użyj go przed Odkryj.",
            "**Odkryj** wypełnia pole, na którym jesteś, a **Ołówek** wpisuje litery na szaro, gdy nie masz pewności.",
            "**Poziomy:** Łatwy, Średni i Trudny używają tej samej pełnej siatki 9×9; na trudniejszych poziomach są tylko rzadsze słowa i podchwytliwsze definicje. **Krzyżówka dnia** to siatka na poziomie Średnim, taka sama dla wszystkich, zmienia się o północy.",
            "**Gwiazdki:** trzy za rozwiązanie bez odkrywania w czasie bazowym (5:00 na Łatwym, 8:00 na Średnim, 12:00 na Trudnym); dwie za najwyżej dwa odkrycia w podwójnym czasie bazowym.",
            "**Ze znajomym:** Zagraj ze znajomym daje ci kod pokoju. W Wyzwaniu ścigacie się na tej samej siatce, a w trybie Razem wypełniacie jedną siatkę wspólnie.",
          ],
        },
        {
          type: "p",
          text: "Definicje powstają osobno dla każdego z dwunastu języków GameLake, więc polska krzyżówka to osobna łamigłówka, a nie tłumaczenie.",
        },
      ],
    },
    {
      heading: "Skąd wzięły się krzyżówki",
      blocks: [
        {
          type: "p",
          text: "Pierwszą krzyżówkę zwykle przypisuje się **Arthurowi Wynne’owi**, którego diamentowa łamigłówka „Word-Cross” ukazała się w gazecie New York World **21 grudnia 1913 roku**. W latach 20. krzyżówki szybko rozeszły się po gazetach i od tamtej pory są codziennym nawykiem milionów ludzi.",
        },
        {
          type: "p",
          text: "Lubisz łamigłówki słowne? Zajrzyj teraz do naszych [wskazówek do wykreślanki](/pl/poradniki/jak-rozwiazywac-wykreslanki/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak czytać krzyżówkę?",
      "Każda definicja ma numer odpowiadający ponumerowanej kratce w siatce. Hasła poziome biegną od tej kratki w prawo, a pionowe w dół.",
    ],
    [
      "Od czego początkujący powinien zacząć krzyżówkę?",
      "Od uzupełnień i krótkich haseł, których jest pewien. Ich litery pomogą potem w definicjach, które się z nimi krzyżują.",
    ],
    [
      "Co oznacza znak zapytania na końcu definicji?",
      "Że definicja jest żartobliwa: to kalambur albo nieoczywiste znaczenie. Nie bierz jej dosłownie.",
    ],
    [
      "Co znaczy skr. w definicji krzyżówki?",
      "Oznacza skrót: hasło jest formą skróconą, jak UL od ulicy. „W skrócie” znaczy to samo.",
    ],
    [
      "Czy w GameLake jest darmowa codzienna krzyżówka?",
      "Tak. Krzyżówka dnia jest darmowa, zmienia się o północy i jest taka sama dla wszystkich graczy. Możesz też grać bez limitu w łatwe, średnie i trudne siatki.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
