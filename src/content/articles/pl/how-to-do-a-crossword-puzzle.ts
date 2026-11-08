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
      heading: "Jak rozwiązywać codzienną minikrzyżówkę GameLake",
      blocks: [
        {
          type: "p",
          text: "Krzyżówka w GameLake to przyjazna minikrzyżówka o swobodnym układzie: słowa krzyżują się na otwartej siatce, a definicje to zwykłe opisy i uzupełnienia, bez szarad. Tak wygląda gra:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossword",
            rows: [
              "##ŻABA##",
              "####R###",
              "##KOZA##",
              "##O#E###",
              "##R#G###",
              "##A#####",
            ],
            active: ["0,4", "1,4", "2,4", "3,4", "4,4"],
            cursor: "0,4",
            wrong: ["3,2"],
          },
          alt: "Swobodna siatka krzyżówki. ŻABA biegnie u góry, a KOZA w środku. Kratki hasła 2 pionowo, które schodzi z litery B w ŻABA i krzyżuje się z literą Z w KOZA, są podświetlone, a jego górna kratka jest zaznaczona. W haśle 3 pionowo wpisano litery K, O, R, A, a O jest oznaczone na czerwono jako błędne.",
          caption:
            "Zaznaczona jest definicja 2 pionowo („Skraj jeziora, gdzie kończy się woda”), a litera Z z hasła KOZA jest już na miejscu. Sprawdzenie wskazało O w haśle 3 pionowo: ptak, który znosi jaja, to KURA, nie KORA.",
        },
        {
          type: "ul",
          items: [
            "**Stuknij kratkę i pisz.** Stuknij tę samą kratkę ponownie, żeby przełączyć między poziomem a pionem. Aktualna definicja widnieje nad klawiaturą.",
            "**Przechodź między definicjami** strzałkami obok definicji albo klawiszami Tab i Enter na klawiaturze.",
            "**Sprawdź** zaznacza błędne litery na czerwono, nie zdradzając odpowiedzi. Użyj tego przed opcją Odkryj.",
            "**Odkryj** wpisuje jedną poprawną literę. Na jedną krzyżówkę masz trzy takie podpowiedzi.",
            "**Rozmiary:** Łatwy mieści 5 haseł w siatce do 7×7, Średni 8 haseł do 9×9, a Trudny 12 haseł do 11×11. **Codzienna** to krzyżówka na poziomie średnim, taka sama dla wszystkich, zmieniająca się o północy.",
            "**Gwiazdki:** trzy za rozwiązanie bez odkrywania liter w czasie wzorcowym (1:30 na poziomie łatwym, 3:20 na średnim, 6:00 na trudnym); dwie za najwyżej dwie odkryte litery w czasie do dwukrotności wzorcowego.",
          ],
        },
        {
          type: "p",
          text: "Definicje powstają osobno dla każdego z sześciu języków GameLake, więc polska krzyżówka to osobna łamigłówka, a nie tłumaczenie.",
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
      "Tak. Codzienna minikrzyżówka jest darmowa, zmienia się o północy i jest taka sama dla wszystkich graczy. Możesz też grać bez limitu w łatwe, średnie i trudne krzyżówki.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
