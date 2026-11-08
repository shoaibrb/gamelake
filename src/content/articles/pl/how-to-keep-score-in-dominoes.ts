import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-keep-score-in-dominoes",
  slug: "domino-punktacja",
  game: "dominoes",
  title: "Domino: punktacja. Jak liczyć punkty krok po kroku",
  seoTitle: "Domino punktacja: jak liczyć punkty w grze | GameLake",
  description:
    "Jak liczyć punkty w dominie: oczka w ręce, kto punktuje przy zablokowanej partii, zaokrąglanie do piątek i zwykłe limity 100 lub 61 punktów.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W klasycznym dominie z dobieraniem i w dominie blokowanym punktuje tylko zwycięzca rundy: dostaje sumę **oczek, które zostały w rękach pozostałych graczy**. Jeśli runda się zablokuje, wygrywa gracz z **najlżejszą ręką** i zapisuje oczka pozostałych rąk (albo, w niektórych zasadach, samą różnicę). Prowadź sumę punktów każdego gracza; pierwszy, kto dobije do celu, zwykle **100** punktów przy dwóch graczach lub **61** przy trzech czy czterech, wygrywa partię.",
  sections: [
    {
      heading: "Krok 1: policz oczka",
      blocks: [
        {
          type: "p",
          text: "Każda kostka jest warta tyle, ile wynosi suma oczek na obu połówkach. Pusta połówka to 0, więc kostka 6-0 jest warta 6, a podwójne puste nie jest warte nic. Gdy runda się kończy, każdy gracz, który ma jeszcze kostki, odkrywa je i dodaje oczka.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 4],
              [5, 5],
              [2, 0],
            ],
            handLabel: "10 + 10 + 2 = 22 oczka",
          },
          alt: "Trzy kostki domina w ręce: 6-4, 5-5 i 2-0, które razem dają 22 oczka.",
          caption:
            "Ręka z kostkami 6-4, 5-5 i 2-0 to 22 oczka. Dublety liczą obie połówki: 5-5 jest warte 10.",
        },
        {
          type: "tip",
          text: "Licz dziesiątkami. Wyszukaj kostki, które razem dają 10, na przykład samo 6-4 albo 3-2 razem z 4-1, a potem dodaj resztę. Nawet duża ręka liczy się w ten sposób szybko.",
        },
      ],
    },
    {
      heading: "Krok 2: zapisz punkty za rundę",
      blocks: [
        {
          type: "h3",
          text: "Gdy ktoś wyłoży wszystkie kostki",
        },
        {
          type: "p",
          text: 'Gracz, który wyłoży ostatnią kostkę (wołając „domino!”), wygrywa rundę i zapisuje oczka z **wszystkich** pozostałych rąk. Przy dwóch graczach to jedna ręka. Przy trzech lub czterech dodajesz wszystkie przegrane ręce. Partnerzy w grze drużynowej na czterech mają wspólny wynik.',
        },
        {
          type: "h3",
          text: "Gdy runda się zablokuje",
        },
        {
          type: "p",
          text: "Runda się blokuje, gdy nikt nie może wyłożyć kostki, a w odmianie z dobieraniem nie pomaga już talia. Wszyscy liczą swoje ręce i **wygrywa najniższa suma**. To, ile dostaje zwycięzca, zależy od przyjętych zasad:",
        },
        {
          type: "table",
          head: ["Zasada", "Najlżejsza ręka zapisuje…", "Przykład: ty 8, Hops 19"],
          rows: [
            [
              "**Wszystkie pozostałe ręce**",
              "sumę wszystkich pozostałych rąk",
              "Zapisujesz 19",
            ],
            [
              "**Różnicę**",
              "pozostałe ręce minus własne oczka",
              "Zapisujesz 11",
            ],
          ],
          caption:
            "Obie zasady są popularne. Wybierzcie jedną przed rozpoczęciem gry. Jeśli najniższe sumy się zrównają, zwykle nikt nie dostaje punktów.",
        },
        {
          type: "p",
          text: "W niektórych zasadach różnicę liczy się w każdej rundzie, nawet gdy ktoś wyłożył wszystkie kostki. Wtedy nie ma to znaczenia, bo gracz, który skończył, ma w ręce 0 oczek.",
        },
      ],
    },
    {
      heading: "Krok 3: prowadź sumę punktów",
      blocks: [
        {
          type: "p",
          text: "Wypisz na górze kartki imię każdego gracza i dopisuj punkty z każdej rundy pod właściwym imieniem. W jednej rundzie zmienia się tylko kolumna zwycięzcy. Oto krótka partia do 50 punktów, czyli cel na poziomie Łatwym w GameLake, według zasady „wszystkie pozostałe ręce”:",
        },
        {
          type: "table",
          head: ["Runda", "Co się stało", "Ty", "Hops"],
          rows: [
            ["1", "Kończysz ty; Hops ma 14", "14", "0"],
            ["2", "Kończy Hops; ty masz 9", "14", "9"],
            ["3", "Blokada: ty 12, Hops 21", "35", "9"],
            ["4", "Kończy Hops; ty masz 23", "35", "32"],
            ["5", "Kończysz ty; Hops ma 17", "**52**", "32"],
          ],
          caption:
            "Sumy punktów po każdej rundzie. W rundzie 5 przekraczasz 50 i wygrywasz partię.",
        },
      ],
    },
    {
      heading: "Do ilu punktów się gra?",
      blocks: [
        {
          type: "ul",
          items: [
            "**100 punktów** to zwykły cel dla dwóch graczy i dla gier w parach.",
            "**61 punktów** to częsty cel przy trzech lub czterech graczach. To dokładnie jedno okrążenie planszy do cribbage'a, więc można jej użyć do liczenia punktów.",
            "**Krótsze partie**: 50 punktów sprawdza się z dziećmi albo na szybką grę. Tyle ustawiliśmy w GameLake na poziomie Łatwym.",
          ],
        },
        {
          type: "p",
          text: "Ile to trwa? W naszych symulacjach z dwoma dobrymi graczami partia do 100 trwała około **10 rund** w dominie z dobieraniem i około **17** w dominie blokowanym, w którym częściej zdarzają się blokady i mniejsze zdobycze.",
        },
      ],
    },
    {
      heading: "Zaokrąglanie do piątek",
      blocks: [
        {
          type: "p",
          text: "Niektóre grupy punktują tylko wielokrotnościami piątki. Rachunki są wtedy proste i dobrze pasują do planszy do cribbage'a (jeden otwór na każde pięć punktów). Zwykle zaokrągla się do najbliższej piątki:",
        },
        {
          type: "table",
          head: ["Policzone oczka", "Zdobyte punkty"],
          rows: [
            ["0–2", "0"],
            ["3–7", "5"],
            ["8–12", "10"],
            ["13–17", "15"],
            ["…i tak dalej", "najbliższa wielokrotność 5"],
          ],
        },
        {
          type: "p",
          text: "Ręka z 22 oczkami daje więc 20 punktów, a ręka z 23 oczkami daje 25. Zaokrąglanie to standard w grach „piątkowych” opisanych niżej; w zwykłym dominie z dobieraniem lub blokowanym to reguła domowa, więc uzgodnijcie ją na początku.",
        },
      ],
    },
    {
      heading: "Punktacja w Piątkach w skrócie",
      blocks: [
        {
          type: "p",
          text: "Piątki (po angielsku All Fives, Muggins lub Fives) dodają punktowanie **w trakcie** gry. Ilekroć po twoim ruchu suma oczek na otwartych końcach jest wielokrotnością piątki, zapisujesz ją od razu: 5, 10, 15 i tak dalej. W większości zasad dublet położony w poprzek na końcu liczy obie połówki.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 2],
              [2, 6],
            ],
            ends: true,
          },
          alt: "Dwie kostki w rzędzie: 4-2 i 2-6. Otwarte końce są opisane jako 4 i 6.",
          caption:
            "Kostka 2-6 zostawia końce 4 i 6. Razem dają 10, więc w Piątkach ten ruch daje 10 punktów.",
        },
        {
          type: "p",
          text: "Na koniec rundy gracz, który skończył, zapisuje też pozostałe ręce, zaokrąglone do najbliższej piątki. Ponieważ punkty zbiera się tu szybko, Piątki zwykle gra się do 200 (niektóre grupy wybierają 150 lub 250). W GameLake nie ma Piątek: nasze domino to klasyczne odmiany z dobieraniem i blokowana, punktowane oczkami, które zostały w ręce.",
        },
      ],
    },
    {
      heading: "Jak punkty liczy GameLake",
      blocks: [
        {
          type: "p",
          text: "[Domino w GameLake](/pl/gry/domino/) liczy za ciebie według zasad opisanych wyżej:",
        },
        {
          type: "ul",
          items: [
            "Skończysz pierwszy: zapisujesz oczka z ręki Hopsa.",
            "W zablokowanej rundzie wygrywa lżejsza ręka i zapisuje **wszystkie** oczka z ręki przeciwnika. Równe ręce nie dają punktów.",
            "Bez zaokrąglania: liczy się każde oczko.",
            "Partia toczy się do **100** na poziomach Średnim i Trudnym oraz do **50** na Łatwym. Tablica wyników pokazuje obie sumy na tle celu.",
          ],
        },
        {
          type: "p",
          text: "Chcesz, żeby punkty szły w twoją stronę? Nasz [poradnik o strategii w dominie](/pl/poradniki/domino-strategia/) pokazuje, jak trzymać lekką rękę i zostawić Hopsowi ciężkie kostki.",
        },
      ],
    },
    {
      heading: "W Mexican Train punkty liczy się odwrotnie",
      blocks: [
        {
          type: "p",
          text: "W Mexican Train **własne** oczka, które ci zostały, to punkty karne, gracz, który skończył, dostaje 0, a po wszystkich rundach wygrywa **najniższa** suma. W niektórych zasadach podwójne puste jest tam warte 50. Pełne zasady znajdziesz w poradniku [jak grać w Mexican Train](/guides/how-to-play-mexican-train-dominoes/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak liczy się punkty w dominie?",
      "Dodaj oczka z obu połówek wszystkich kostek, które zostały w ręce. Gracz, który skończył, albo najlżejsza ręka w zablokowanej rundzie zapisuje sumy pozostałych graczy.",
    ],
    [
      "Kto dostaje punkty, gdy gra w domino się zablokuje?",
      "Rundę wygrywa gracz z najmniejszą liczbą oczek w ręce. W zależności od zasad zapisuje wszystkie pozostałe ręce albo pozostałe ręce minus własne oczka. Jeśli najlżejsze ręce są równe, zwykle nikt nie dostaje punktów.",
    ],
    [
      "Czy puste połówki liczą się w dominie?",
      "Pusta połówka jest warta 0, więc w klasycznych odmianach podwójne puste nie jest warte nic. W kilku zasadach Mexican Train to 50 punktów karnych.",
    ],
    [
      "Do ilu punktów gra się w domino?",
      "Zwykle do 100 punktów w grze dwóch graczy lub drużyn i do 61 przy trzech lub czterech graczach. Piątki często gra się do 200. W GameLake jest to 100 punktów, a na poziomie Łatwym 50.",
    ],
    [
      "Czy w dominie zaokrągla się punkty?",
      "Tylko jeśli tak mówią wasze zasady. W Piątkach sumy rąk zaokrągla się do najbliższej piątki (3–7 daje 5, 8–12 daje 10). W klasycznym dominie z dobieraniem i blokowanym zwykle liczy się każde oczko.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "dominoes-strategy",
    "how-to-play-mexican-train-dominoes",
  ],
};

export default article;
