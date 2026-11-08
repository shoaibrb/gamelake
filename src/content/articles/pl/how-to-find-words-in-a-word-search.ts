import type { TranslatedArticle } from "../types";

/** Trudna łamigłówka w stylu GameLake (motyw: Życie nad jeziorem). */
const grid = [
  "ŁRYBAŁSEOIET",
  "NŁIDAODRWIJA",
  "DSĄENDOWITYJ",
  "JPTŚYIHONZYO",
  "ODMTZGEZRBAA",
  "LRŁENOCTKTKW",
  "OEJYAKDĘWAAE",
  "MYŁOADOWJTKO",
  "ŁPIASEKAHHDA",
  "OŁSOIWKŁĄTÓĄ",
  "EĘŻAGLEEWOŁŁ",
  "OKŚTEZLZEIII",
];

const article: TranslatedArticle = {
  source: "how-to-find-words-in-a-word-search",
  slug: "jak-rozwiazywac-wykreslanki",
  game: "wordsearch",
  title: "Jak rozwiązywać wykreślanki: 6 sposobów na szybkie znajdowanie słów",
  seoTitle: "Jak rozwiązywać wykreślanki: szybkie sposoby | GameLake",
  description:
    "Sprawdzone sposoby na wykreślanki: szukaj rzadkiej litery i podwójnych liter, przeglądaj siatkę rząd po rzędzie i sprawdzaj osiem kierunków.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby szybko znaleźć słowa w wykreślance, nie czytaj siatki litera po literze dla każdego słowa. Wybierz z hasła **najrzadszą literę** (np. Ż, Ź, Ć, Ń, Ł lub Ó) albo **charakterystyczną parę** liter, na przykład podwójną, przeleć po siatce wzrokiem i sprawdź **osiem kierunków** wokół każdego trafienia. Zaczynaj od długich słów i skreślaj każde znalezione.",
  sections: [
    {
      heading: "Najpierw sprawdź, w którą stronę mogą biec słowa",
      blocks: [
        {
          type: "p",
          text: "Ukryte słowo to zawsze prosta linia stykających się liter, ale może biec na osiem sposobów: poziomo, pionowo, po dwóch skosach i każdym z tych czterech kierunków wspak. To, ile z nich wykorzystuje łamigłówka, decyduje o jej trudności, więc sprawdź to, zanim zaczniesz.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: ["PSAZC", "TŁOKA", "ŁYMGS", "AIDEP", "PRAAC"],
            compass: "2,2",
          },
          alt: "Kwadrat 5 na 5 liter z ośmioma strzałkami wychodzącymi ze środkowej litery: w górę, w dół, w lewo, w prawo i na cztery skosy.",
          caption: "Z każdej litery słowo może biec w maksymalnie ośmiu kierunkach.",
        },
        {
          type: "table",
          head: ["Poziom w GameLake", "Siatka", "Słowa", "Kierunki"],
          rows: [
            ["Łatwy", "8×8", "6", "Poziomo i pionowo"],
            [
              "Średni (i łamigłówka dnia)",
              "10×10",
              "8",
              "Poziomo, pionowo i po skosie w dół w prawo oraz w górę w prawo",
            ],
            ["Trudny", "12×12", "11", "Wszystkie osiem, także wspak"],
          ],
        },
      ],
    },
    {
      heading: "Sposób 1: Zacznij od najrzadszej litery",
      blocks: [
        {
          type: "p",
          text: "Szukanie pierwszej litery idzie wolno, gdy jest to popularna litera jak A, E czy O, bo widać ją wszędzie. Zamiast tego szukaj **najrzadszej litery w słowie**. Takie litery jak Ż, Ź, Ć, Ń, Ł, Ó, Ę czy Ą pojawiają się o wiele rzadziej, więc masz do sprawdzenia tylko kilka miejsc.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            focus: ["10,2"],
            found: [["10,2", "10,6"]],
          },
          alt: "Siatka 12 na 12 liter. Jedyne Ż w całej siatce, w drugim rzędzie od dołu, jest zakreślone na limonkowo, a słowo ŻAGLE biegnie od niego poziomo w prawo.",
          caption:
            "Szukasz słowa ŻAGLE? W tej siatce jest tylko jedno Ż, więc ŻAGLE musi zaczynać się właśnie tam. Biegnie poziomo, w prawo.",
        },
        {
          type: "p",
          text: "Gdy znajdziesz rzadką literę, spójrz na jej osiem sąsiadek w poszukiwaniu litery, która w słowie występuje przed nią lub po niej, i idź wzdłuż tej linii. Dwie pasujące litery z rzędu zdradzają kierunek, a reszta to już tylko sprawdzanie.",
        },
      ],
    },
    {
      heading: "Sposób 2: Szukaj par liter i liter podwójnych",
      blocks: [
        {
          type: "p",
          text: "Jeśli w słowie nie ma rzadkiej litery, szukaj pary. **Podwójne litery** rzucają się w oczy: NN w słowie WANNA, SS w KASSA, LL w BALLADA. Dobrze działają też nietypowe zbitki, jak SZ, CZ, RZ czy DZ. Oko znacznie szybciej wyłapuje dwie litery obok siebie niż jedną wśród 144.",
        },
        {
          type: "tip",
          text: "Uważaj na pułapki. Litery uzupełniające są losowe, więc para może pojawić się przypadkiem. Zawsze sprawdź całe słowo, zanim je zaznaczysz.",
        },
      ],
    },
    {
      heading: "Sposób 3: Przeglądaj siatkę po kolei",
      blocks: [
        {
          type: "p",
          text: "Rozglądanie się na chybił trafił sprawia, że wkółko patrzysz na te same miejsca. Przeglądaj siatkę systematycznie: przesuwaj wzrok (albo palec) po każdym rzędzie od lewej do prawej, od góry do dołu, szukając tylko jednej litery lub pary. Potem przejrzyj kolumny od góry do dołu, żeby wyłapać słowa pionowe. Wydaje się to wolniejsze, ale żadnego miejsca nie pominiesz.",
        },
        {
          type: "p",
          text: "Szybsza wersja dla wprawionych: trzymaj w głowie **całą listę słów** i zatrzymuj się, gdy zobaczysz rzadką literę któregokolwiek z nich.",
        },
      ],
    },
    {
      heading: "Sposób 4: Najpierw długie słowa",
      blocks: [
        {
          type: "p",
          text: "Długie słowo ma znacznie mniej miejsc, w których może się zmieścić, a zwykle zawiera przynajmniej jedną charakterystyczną literę. Znalezienie go na początku pomaga też później: jego litery często wspólnie należą do krótszych słów, które je przecinają, a gdy długie słowa są już zakreślone, siatka robi się mniej gęsta. Słowa trzy- i czteroliterowe zostaw na koniec.",
        },
      ],
    },
    {
      heading: "Sposób 5: Słowa wspak czytaj od końca",
      blocks: [
        {
          type: "p",
          text: "Na poziomie trudnym słowa mogą biec od prawej do lewej i od dołu do góry. Mózg jest przyzwyczajony do czytania od lewej do prawej, więc słowo wspak łatwo przeoczyć. Pomagają dwa triki:",
        },
        {
          type: "ul",
          items: [
            "Przeliteruj słowo od tyłu w głowie (ŻAGLE to ELGAŻ) i szukaj tego ciągu w rzędach.",
            "Zacznij od **ostatniej** litery: jeśli słowo kończy się nietypową literą, znajdź ją i czytaj stamtąd wspak.",
          ],
        },
      ],
    },
    {
      heading: "Sposób 6: Skreślaj na bieżąco",
      blocks: [
        {
          type: "p",
          text: "Zaznaczaj każde znalezione słowo, zarówno w siatce, jak i na liście, żeby nie szukać go drugi raz. W GameLake znalezione słowa są zakreślane zakreślaczem i same skreślają się z listy. Zakreślenia pokazują też, które litery są już wykorzystane, co pomaga wypatrzyć luki, w których chowają się ostatnie słowa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            found: [
              ["10,2", "10,6"],
              ["6,2", "0,8"],
              ["8,1", "8,6"],
              ["9,5", "9,0"],
              ["6,8", "6,4"],
              ["10,10", "6,10"],
              ["4,9", "4,5"],
              ["5,10", "9,6"],
              ["7,0", "4,0"],
              ["0,1", "0,4"],
              ["7,7", "7,4"],
            ],
          },
          alt: "Ta sama siatka 12 na 12 liter z zaznaczonymi na różne kolory wszystkimi 11 słowami, biegnącymi poziomo, pionowo, po skosie i wspak.",
          caption:
            "Rozwiązane: wszystkie 11 słów zakreślonych. Część z nich biegnie wspak.",
        },
      ],
    },
    {
      heading: "Gdy utkniesz",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zmień sposób.** Jeśli szukanie pierwszej litery nie działa, przełącz się na najrzadszą literę albo parę.",
            "**Sprawdź kierunki, które pomijasz**, zwykle te wspak i skosy.",
            "**Odwróć na chwilę wzrok.** Świeże spojrzenie często znajduje słowo, obok którego się patrzyło.",
            "**Użyj podpowiedzi.** GameLake daje trzy na łamigłówkę; każda wskazuje pierwszą literę jednego z nieznalezionych słów.",
          ],
        },
        {
          type: "p",
          text: "Liczy się też tempo. Trzy gwiazdki dostajesz za rozwiązanie **bez podpowiedzi** w czasie wzorcowym (1,5 minuty na łatwym, 3 na średnim, 5 na trudnym), a dwie gwiazdki za zmieszczenie się w dwukrotności tego czasu.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak najszybciej rozwiązać wykreślankę?",
      "Szukaj najrzadszej litery lub podwójnej litery zamiast pierwszej litery słowa, sprawdzaj osiem kierunków wokół każdego trafienia i zaczynaj od długich słów.",
    ],
    [
      "W jakich kierunkach mogą biec słowa w wykreślance?",
      "Poziomo, pionowo i po skosie, a w trudniejszych łamigłówkach także wspak w każdym z tych kierunków: razem osiem. W GameLake poziom łatwy używa kierunków poziomo i pionowo, średni dodaje dwa skosy, a trudny wszystkie osiem.",
    ],
    [
      "Czy warto szukać pierwszej litery słowa?",
      "Tylko jeśli jest rzadka. Popularne litery jak A, E czy O są wszędzie w siatce, więc rzadka litera albo para liter jest szybsza do znalezienia.",
    ],
    [
      "Czy słowa w wykreślance mogą się krzyżować?",
      "Tak. Dwa słowa mogą dzielić literę w miejscu przecięcia, więc już zakreślona litera może należeć też do innego słowa.",
    ],
    [
      "Jak działają podpowiedzi w wykreślance GameLake?",
      "Masz trzy podpowiedzi na łamigłówkę. Każda zakreśla pierwszą literę jednego z nieznalezionych słów. Trzy gwiazdki dostajesz tylko za rozwiązanie bez podpowiedzi.",
    ],
  ],
  related: [
    "word-search-for-kids",
    "how-to-do-a-crossword-puzzle",
    "best-starting-words",
  ],
};

export default article;
