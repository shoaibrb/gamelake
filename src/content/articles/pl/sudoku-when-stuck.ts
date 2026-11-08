import type { TranslatedArticle } from "../types";

const pad = (rows: string[]) => rows.join("").padEnd(81, ".");

const article: TranslatedArticle = {
  source: "sudoku-when-stuck",
  slug: "sudoku-jak-rozwiazywac",
  game: "sudoku",
  title: "Utknąłeś w sudoku? 6 technik, które ruszą grę z miejsca",
  seoTitle: "Jak rozwiązywać sudoku, gdy utkniesz: 6 technik | GameLake",
  description:
    "Sudoku stoi w miejscu? Sprawdź pojedyncze liczby, wpisz kandydatów, a potem użyj par, ukrytych par i wskazujących par. Z diagramami.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Gdy sudoku przestaje dawać łatwe liczby, **wpisz ołówkiem wszystkich kandydatów** do pustych pól, a potem szukaj wzorców w notatkach: **ukrytej jedynki** (cyfry, która pasuje tylko do jednego pola w wierszu, kolumnie lub kwadracie), **jawnej pary** (dwóch pól, w których mogą być tylko te same dwie cyfry), **ukrytej pary** albo **wskazującej pary** (cyfry zamkniętej w jednej linii wewnątrz kwadratu). Każda z tych technik usuwa kandydatów, aż zostaje jedna możliwość.",
  sections: [
    {
      heading: "Najpierw sprawdź, czy naprawdę utknąłeś",
      blocks: [
        {
          type: "p",
          text: "Większość chwil, w których czujesz, że utknąłeś, to po prostu przeoczony łatwy ruch. Zanim sięgniesz po zaawansowane techniki, zrób jeden dokładny przegląd planszy:",
        },
        {
          type: "ol",
          items: [
            "**Przejrzyj każdą cyfrę od 1 do 9** we wszystkich dziewięciu kwadratach. Łatwo pominąć cyfrę, którą już sprawdzałeś, ale nowe wpisy zmieniają sytuację.",
            "**Sprawdź wiersze, kolumny i kwadraty z dwoma lub trzema brakami.** Wypisz, czego brakuje, i przetestuj każde puste pole.",
            "**Spójrz na cyfrę, której wpisałeś najwięcej.** Jeśli na planszy stoi już osiem czwórek, dziewiątą zwykle znajdziesz szybko.",
          ],
        },
        {
          type: "p",
          text: "Jeśli grasz na papierze, sprawdź też, czy nie ma błędu: jedna pomyłka na początku potrafi sprawić, że plansza wygląda na nierozwiązywalną. Jeśli dopiero uczysz się podstaw (skanowania i pojedynczych liczb), zacznij od [jak grać w sudoku](/pl/poradniki/jak-grac-w-sudoku/).",
        },
      ],
    },
    {
      heading: "1. Wpisz kandydatów ołówkiem",
      blocks: [
        {
          type: "p",
          text: "Kandydaci (zwani też notatkami lub znakami ołówkiem) to małe cyfry, które pokazują, czym może jeszcze być puste pole. W każdym pustym polu zapisz wszystkie cyfry, których nie ma jeszcze w jego wierszu, kolumnie ani kwadracie. Trwa to długo, ale na średnich i trudnych planszach prawie każda technika polega na wyłapywaniu wzorców w tych notatkach.",
        },
        {
          type: "ul",
          items: [
            "Zapisuj notatki zawsze w tym samym miejscu pola (1 w lewym górnym rogu, 9 w prawym dolnym), żeby łatwo było dostrzec wzorce.",
            "Gdy wpiszesz cyfrę, **od razu** wymaż ją z notatek wszystkich pól w jej wierszu, kolumnie i kwadracie. Nieaktualne notatki to przyczyna większości błędów.",
            "W GameLake włącz **Notatki**, żeby wpisywać kandydatów.",
          ],
        },
      ],
    },
    {
      heading: "2. Ukryte jedynki w notatkach",
      blocks: [
        {
          type: "p",
          text: "Gdy masz już notatki, przejrzyj każdy wiersz, kolumnę i kwadrat w poszukiwaniu cyfry, która występuje w notatkach **tylko jednego pola**. Ta cyfra musi tam stanąć, nawet jeśli pole ma też innych kandydatów. Ukryte jedynki bez notatek są niewidoczne, a z notatkami oczywiste.",
        },
      ],
    },
    {
      heading: "3. Jawne pary",
      blocks: [
        {
          type: "p",
          text: "Jeśli dwa pola w tym samym wierszu, kolumnie lub kwadracie mają **dokładnie tych samych dwóch kandydatów**, powiedzmy 2 i 7, to te dwie cyfry muszą stanąć w tych dwóch polach, po jednej. Nie wiesz jeszcze, która gdzie, ale wiesz, że **żadne inne pole w tym wierszu nie może być 2 ani 7**. Skreśl je wszędzie indziej w wierszu.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["1..5.8..9"]),
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: {
              "0,1": "27",
              "0,2": "27",
              "0,4": "2346",
              "0,6": "367",
              "0,7": "3467",
            },
            strike: { "0,4": "2", "0,6": "7", "0,7": "7" },
            highlight: ["0,1", "0,2"],
          },
          alt: "Wiersz sudoku z kandydatami. Dwa zaznaczone pola mogą być tylko 2 lub 7. W pozostałych pustych polach wiersza dwójki i siódemki są skreślone.",
          caption:
            "Dwa zaznaczone pola zajmują między sobą 2 i 7, więc te cyfry znikają z reszty wiersza (skreślone na pomarańczowo).",
        },
        {
          type: "p",
          text: "Ta sama logika działa dla trzech pól dzielących trzech kandydatów (**jawna trójka**), na przykład {3,4}, {4,7} i {3,7}: razem zużywają one 3, 4 i 7.",
        },
      ],
    },
    {
      heading: "4. Ukryte pary",
      blocks: [
        {
          type: "p",
          text: "Ukryta para to odbicie lustrzane jawnej pary. Jeśli dwie cyfry występują w notatkach **tylko w tych samych dwóch polach** wiersza, kolumny lub kwadratu, to właśnie te pola muszą zawierać te dwie cyfry, więc możesz **wymazać wszystkich pozostałych kandydatów** z tych dwóch pól.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["8.2......", ".5.......", "..9......"]),
            window: { r: 0, c: 0, h: 3, w: 3 },
            notes: {
              "0,1": "1367",
              "1,0": "347",
              "1,2": "347",
              "2,0": "347",
              "2,1": "1467",
            },
            strike: { "0,1": "37", "2,1": "47" },
            highlight: ["0,1", "2,1"],
          },
          alt: "Kwadrat 3×3 z pięcioma pustymi polami. Cyfry 1 i 6 występują tylko w dwóch zaznaczonych polach, więc ich pozostali kandydaci (3, 7 oraz 4, 7) są skreśleni i w każdym zostają 1 i 6.",
          caption:
            "W tym kwadracie 1 i 6 mogą stanąć tylko w dwóch zaznaczonych polach, więc te pola nie mogą być niczym innym.",
        },
      ],
    },
    {
      heading: "5. Wskazujące pary (kwadrat i linia)",
      blocks: [
        {
          type: "p",
          text: "Spójrz w obrębie jednego kwadratu, gdzie może stanąć dana cyfra. Jeśli wszystkie możliwe pola leżą w **tym samym wierszu** (albo w tej samej kolumnie), to ta cyfra musi być w tym wierszu właśnie w tym kwadracie, więc **nie może wystąpić nigdzie indziej w tym wierszu** poza kwadratem.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["9..3..1..", ".6..8..2.", ".57...9.."]),
            window: { r: 0, c: 0, h: 3, w: 9 },
            notes: {
              "0,1": "48",
              "0,2": "248",
              "1,0": "13",
              "1,2": "13",
              "2,0": "28",
              "0,4": "456",
              "0,5": "457",
              "0,7": "458",
              "0,8": "5678",
            },
            strike: { "0,4": "4", "0,5": "4", "0,7": "4" },
            highlight: ["0,1", "0,2"],
          },
          alt: "Trzy górne wiersze sudoku z kandydatami. W lewym kwadracie czwórka jest kandydatem tylko w dwóch polach górnego wiersza. Dlatego czwórka jest skreślona w pozostałych polach górnego wiersza w środkowym i prawym kwadracie.",
          caption:
            "W lewym kwadracie czwórka może stanąć tylko w górnym wierszu. Czwórka z tego wiersza jest więc w tym kwadracie i wszystkie inne czwórki w górnym wierszu można skreślić.",
        },
        {
          type: "p",
          text: "Działa to też w drugą stronę (czasem nazywa się to **redukcją linia-kwadrat**): jeśli wszyscy kandydaci danej cyfry w **wierszu** mieszczą się w jednym kwadracie, usuń tę cyfrę z reszty kwadratu.",
        },
      ],
    },
    {
      heading: "6. Rutyna na trudne plansze",
      blocks: [
        {
          type: "ol",
          items: [
            "Najpierw wpisz wszystkie łatwe cyfry, bez notatek.",
            "Wpisz kandydatów w każde puste pole.",
            "Szukaj ukrytych i jawnych jedynek w notatkach.",
            "Szukaj jawnych par, potem ukrytych par, w każdym wierszu, kolumnie i kwadracie.",
            "Szukaj wskazujących par i redukcji linia-kwadrat dla każdej cyfry.",
            "Za każdym razem, gdy coś usuniesz, wróć do kroku 3: eliminacje zwykle tworzą nowe jedynki.",
          ],
        },
        {
          type: "p",
          text: "Bardzo trudne plansze czasem wymagają bardziej zaawansowanych wzorców, takich jak **X-Wing** (cyfra zamknięta w tych samych dwóch kolumnach w dwóch różnych wierszach), ale najpierw opanuj powyższe techniki: używasz ich w prawie każdej planszy na średnim i trudnym poziomie.",
        },
        {
          type: "tip",
          text: "Zrób przerwę. Po kilku minutach przeoczona jedynka często sama rzuca się w oczy, bo przestajesz czytać te same pola w tej samej kolejności.",
        },
        {
          type: "p",
          text: "W GameLake plansze na poziomie Średnim wymagają par, a plansze Trudne technik linia-kwadrat, takich jak powyższe, więc każdy krok poćwiczysz na odpowiednim poziomie. Jeśli naprawdę utkniesz, przycisk **Podpowiedź** wyjaśni następny logiczny krok, zamiast po prostu wpisywać cyfrę.",
        },
      ],
    },
  ],
  faq: [
    [
      "Co robić, gdy utkniesz w sudoku?",
      "Jeszcze raz przejrzyj wszystkie cyfry od 1 do 9, a potem wpisz kandydatów i poszukaj ukrytych jedynek, jawnych par, ukrytych par i wskazujących par. Każda z tych technik usuwa możliwości, aż w polu zostaje jedna.",
    ],
    [
      "Czy w sudoku warto zgadywać, gdy się utknie?",
      "Lepiej nie. Poprawne sudoku ma jedno rozwiązanie, które da się znaleźć logiką. Zgadywanie grozi błędem, który zauważysz dopiero dużo później.",
    ],
    [
      "Czym jest jawna para w sudoku?",
      "To dwa pola w tym samym wierszu, kolumnie lub kwadracie, które mają tych samych dwóch kandydatów i nic więcej. Te dwie cyfry można usunąć ze wszystkich pozostałych pól w tej grupie.",
    ],
    [
      "Czym jest wskazująca para?",
      "Gdy wszystkie możliwe pola danej cyfry w kwadracie leżą w jednym wierszu lub kolumnie, cyfra musi stanąć właśnie tam, więc można ją usunąć z reszty tego wiersza lub kolumny poza kwadratem.",
    ],
    [
      "Jak rozwiązywać trudne sudoku?",
      "Używaj pełnych notatek i systematycznie szukaj par, wskazujących par i redukcji linia-kwadrat. Po każdej eliminacji sprawdź ponownie, czy nie pojawiły się nowe jedynki.",
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "how-to-win-solitaire",
  ],
};

export default article;
