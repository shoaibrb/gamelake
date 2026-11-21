import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "tic-tac-toe-strategy",
  slug: "kolko-i-krzyzyk-strategia",
  game: "tictactoe",
  title: "Kółko i krzyżyk: strategia i wszystkie otwarcia",
  seoTitle: "Kółko i krzyżyk: strategia i wszystkie otwarcia | GameLake",
  description:
    "Róg, środek czy bok: każdy pierwszy ruch w kółko i krzyżyk, odpowiedzi, które się bronią, i te, które przegrywają. Do tego widełki.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W kółko i krzyżyk są trzy rodzaje pierwszego ruchu: **róg**, **środek** albo **bok**. Przy bezbłędnej grze każdy z nich kończy się remisem, ale różnią się tym, ile odpowiedzi przegrywa. Na róg aż 7 z 8 odpowiedzi przegrywa i broni się tylko środek. Na środek przegrywają 4 odpowiedzi na bokach. Na bok przegrywa 4 z 8 odpowiedzi. Każda wygrana bierze się z **widełek**, a każda bezpieczna obrona zatrzymuje je, zanim powstaną.",
  sections: [
    {
      heading: "Trzy otwarcia w skrócie",
      blocks: [
        {
          type: "p",
          text: "Ze względu na symetrię są tylko trzy różne pierwsze ruchy: cztery rogi to ten sam ruch obrócony, tak samo cztery boki. Sprawdziliśmy każdą odpowiedź na każdy z nich programem minimax, takim samym pełnym przeszukiwaniem, jakiego używa żółw Hops na poziomie Trudny, i podzieliliśmy odpowiedzi na te, które utrzymują remis, i te, które przegrywają z poprawną grą.",
        },
        {
          type: "table",
          head: [
            "X otwiera na…",
            "Odpowiedzi O, które dają remis",
            "Odpowiedzi O, które przegrywają",
          ],
          rows: [
            ["**Rogu**", "Środek (1 z 8)", "Wszystkie 7 pozostałych"],
            ["**Środku**", "Dowolny róg (4 z 8)", "Dowolny bok (4)"],
            [
              "**Boku**",
              "Środek, dwa rogi przy X albo przeciwległy bok (4 z 8)",
              "Dwa boki przy X albo dwa dalekie rogi (4)",
            ],
          ],
          caption:
            "Sprawdzone komputerowo na każdej pozycji. X zawsze zaczyna.",
        },
        {
          type: "p",
          text: "Dlatego róg to najlepsze otwarcie w praktyce: jest tak samo bezpieczne jak środek, a przeciwnikowi zostawia najwęższą ścieżkę. Jeśli grasz jako drugi, tabela to cały twój plan obrony w trzech linijkach. Ten poradnik omawia po kolei każde otwarcie. Wersję skróconą znajdziesz w poradniku [jak wygrywać w kółko i krzyżyk za każdym razem](/pl/poradniki/jak-wygrac-w-kolko-i-krzyzyk/).",
        },
      ],
    },
    {
      heading: "Otwarcie w rogu: jak przegrywają złe odpowiedzi",
      blocks: [
        {
          type: "p",
          text: "Każda przegrywająca odpowiedź na róg kończy się tak samo: X robi zagrożenie, O musi zablokować, a kolejny ruch X grozi dwiema liniami naraz. Dwa przykłady, których nie znajdziesz w większości poradników:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "O2", "O4", "", "", "X3", "", "X5"],
                highlight: [4, 7],
              },
              alt: "X1 w lewym górnym rogu, O2 w prawym górnym, X3 w lewym dolnym, O4 w środku po lewej, X5 w prawym dolnym. Środek i dolne środkowe pole są zakreślone jako dwa wygrywające pola X.",
              caption:
                "O zajmuje **drugi róg** po tej samej stronie. X3 grozi lewą kolumną, O4 blokuje, a X5 robi widełki: dolny rząd i przekątna.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "X5", "", "X3", "O2", "", "", "O4"],
                highlight: [1, 6],
              },
              alt: "X1 w lewym górnym rogu, O2 w środku po prawej, X3 na środku, O4 w prawym dolnym rogu, X5 w prawym górnym. Górne środkowe i lewe dolne pole są zakreślone jako dwa wygrywające pola X.",
              caption:
                "O zajmuje **dalszy bok**. X3 na środku grozi przekątną, O4 blokuje, a X5 robi widełki: górny rząd i druga przekątna.",
            },
          ],
        },
        {
          type: "p",
          text: "Pozostałe przegrywające odpowiedzi działają tak samo. Na przeciwległy róg X zajmuje trzeci róg, wymusza blokadę na boku pomiędzy i robi widełki ostatnim rogiem. Na bok obok X zajmuje środek, wymusza blokadę w dalekim rogu i robi widełki wzdłuż krawędzi.",
        },
        {
          type: "tip",
          text: "Jako O na otwarcie w rogu masz prostą zasadę: **zawsze bierz środek**. Jeśli potem X zajmie przeciwległy róg, odpowiedz bokiem, nigdy rogiem.",
        },
      ],
    },
    {
      heading: "Otwarcie na środku: odpowiedź w rogu i pułapka w lustrzanym odbiciu",
      blocks: [
        {
          type: "p",
          text: "Jeśli X zaczyna na środku, O musi odpowiedzieć w rogu i to daje remis. Najtrudniejsza kontynuacja X to **przeciwległy róg**. Wtedy rada się odwraca: w tej pozycji O musi zająć **kolejny róg**. Każdy bok przegrywa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "O4", "X5", "", "X1", "", "", "", "X3"],
            highlight: [5, 6],
          },
          alt: "X1 na środku, O2 w lewym górnym rogu, X3 w prawym dolnym, O4 na górnym boku, X5 w prawym górnym rogu. Środkowe prawe i lewe dolne pole są zakreślone jako dwa wygrywające pola X.",
          caption:
            "O4 na boku grozi górnym rzędem, ale X5 blokuje go i jednym ruchem robi widełki: prawa kolumna i przekątna.",
        },
        {
          type: "p",
          text: "Porównaj to z otwarciem w rogu, gdzie O siedzi na środku między dwoma rogami X i musi zagrać bokiem. Pozycje wyglądają podobnie, ale o poprawnej odpowiedzi decyduje to, kto ma środek. Test jest w obu przypadkach ten sam: czy po moim ruchu X może zagrać tak, że **zablokuje mnie i** zrobi dwa zagrożenia? Jeśli tak, wybierz inne pole.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "", "", "", "X1", "", "", "", "X3"],
            highlight: [2, 6],
            warn: [1, 3, 5, 7],
          },
          alt: "X1 na środku, O2 w lewym górnym rogu, X3 w prawym dolnym. Dwa puste rogi są zakreślone na zielono jako bezpieczne, cztery boki na pomarańczowo jako przegrywające.",
          caption:
            "Ruch O po układzie środek, róg, przeciwległy róg. Każdy z wolnych rogów (zielone) broni się. Każdy bok (pomarańczowe) przegrywa.",
        },
      ],
    },
    {
      heading: "Otwarcie na boku: rzadkie, i na tym polega niebezpieczeństwo",
      blocks: [
        {
          type: "p",
          text: "Prawie nikt nie zaczyna od boku, więc prawie nikt nie zna odpowiedzi. Połowa odpowiedzi O jest bezpieczna: środek, któryś z rogów przy znaku X albo bok dokładnie naprzeciwko. Druga połowa przegrywa, a wśród nich są dwie, które wydają się najbardziej naturalne: boki tuż obok X.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["", "X1", "", "", "", "", "", "", ""],
                highlight: [0, 2, 4, 7],
                warn: [3, 5, 6, 8],
              },
              alt: "X1 na górnym środkowym boku. Zielone kółka na górnych rogach, na środku i na dolnym środkowym boku, pomarańczowe na bocznych polach środkowego rzędu i na obu dolnych rogach.",
              caption:
                "Na otwarcie na górnym boku zielone odpowiedzi dają remis, a pomarańczowe przegrywają.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X3", "X1", "O4", "O2", "X5", "", "", "", ""],
                highlight: [7, 8],
              },
              alt: "X1 na górnym środku, O2 na środku po lewej, X3 w lewym górnym rogu, O4 w prawym górnym, X5 na środku. Dolne środkowe i prawe dolne pole są zakreślone jako dwa wygrywające pola X.",
              caption:
                "O2 na boku obok X przegrywa: X3 grozi górnym rzędem, O4 blokuje, a X5 robi widełki: środkowa kolumna i przekątna.",
            },
          ],
        },
        {
          type: "p",
          text: "Te same trzy ruchy (róg, wymuszona blokada, środek) pokonują też odpowiedź w którymkolwiek z dalekich rogów. Warto o tym pamiętać jako X: otwarcie na boku to niezła niespodzianka wobec kogoś, kto zna tylko zasady dla rogu i środka.",
        },
      ],
    },
    {
      heading: "Widełki: z nich bierze się każda wygrana",
      blocks: [
        {
          type: "p",
          text: "Widełki to jeden ruch, po którym masz dwie linie, którym brakuje po jednym znaku. Przeciwnik zablokuje jedną, a ty dokończysz drugą. W grze dwóch uważnych graczy widełki to jedyny sposób na wygraną.",
        },
        {
          type: "p",
          text: "Widełki powstają na polach leżących na wielu liniach. Środek leży na 4 z 8 linii, każdy róg na 3, a każdy bok tylko na 2, dlatego prawie każde widełki wykorzystują środek albo dwa rogi. Spójrz jeszcze raz na diagramy: każde wygrywające X5 stoi tam, gdzie krzyżują się dwie linie X.",
        },
        {
          type: "p",
          text: "Drugi składnik to **ruch wymuszający**. Do widełek trzeba dwóch swobodnych ruchów, a przeciwnik w międzyczasie też ma swoją kolej. Zagrożenie rozwiązuje ten problem: odpowiedź przeciwnika jest z góry wiadoma i jego znak ląduje na polu, które nie psuje twojego planu.",
        },
      ],
    },
    {
      heading: "Jak zatrzymać widełki, zanim powstaną",
      blocks: [
        {
          type: "p",
          text: "Zablokowanie linii z dwoma znakami łatwo zapamiętać. Prawdziwa umiejętność obronna to zauważyć widełki o jeden ruch wcześniej. Gdy przeciwnik mógłby zrobić widełki w następnym ruchu, masz dwa wyjścia:",
        },
        {
          type: "ol",
          items: [
            "**Zajmij pole widełek samemu**, jeśli jest tylko jedno.",
            "**Zrób własne zagrożenie**, które zmusi go do blokady na polu, które **nie** jest dla niego polem widełek.",
          ],
        },
        {
          type: "p",
          text: "Drugie wyjście ma haczyk. W pozycji róg, środek, przeciwległy róg zajęcie rogu przez O robi zagrożenie, ale wymuszona blokada X ląduje w ostatnim rogu, czyli dokładnie na polu widełek. X blokuje i robi widełki jednym ruchem. Zagrożenie z boku zmusza za to X do ruchu na bok, gdzie nic nie daje.",
        },
      ],
    },
    {
      heading: "Lista kontrolna, która nigdy nie przegrywa",
      blocks: [
        {
          type: "p",
          text: "Przejdź tę listę przed każdym ruchem i wybierz pierwszy pasujący punkt. Sprawdziliśmy ją na każdym możliwym ciągu ruchów przeciwnika, grając pierwszym i drugim, i ani razu nie przegrała.",
        },
        {
          type: "ol",
          items: [
            "**Wygraj**: dokończ własną linię z trzech.",
            "**Zablokuj**: zatrzymaj ich linię z dwóch.",
            "**Widełki**: zrób dwa zagrożenia naraz.",
            "**Zatrzymaj ich widełki**: zajmij pole widełek albo zrób zagrożenie, którego blokada nie jest dla nich polem widełek.",
            "**Środek**, jeśli jest wolny.",
            "**Róg naprzeciwko** któregoś z ich rogów.",
            "**Dowolny wolny róg.**",
            "**Dowolny wolny bok.**",
          ],
        },
      ],
    },
    {
      heading: "Przećwicz otwarcia z Hopsem",
      blocks: [
        {
          type: "p",
          text: "W [kółku i krzyżyku na GameLake](/pl/gry/kolko-i-krzyzyk/) grasz białym kredowym X, a Hops żółtym kredowym O, i po każdej grze pierwszy ruch się zmienia, więc ćwiczysz obie strony każdego otwarcia. Na poziomie **Łatwy** Hops częściej niż nie robi losowy ruch, a na **Średnim** mniej więcej co czwarty ruch jest losowy, więc na tych poziomach pułapki z tego poradnika się opłacają. **Trudny** przeszukuje każdą pozycję, więc remis na nim oznacza, że obroniłeś się bezbłędnie. Możesz też wybrać **2 graczy** i wypróbować otwarcie na boku na znajomym.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jakie jest najlepsze otwarcie w kółko i krzyżyk?",
      "Róg. Przy bezbłędnej grze daje remis jak każde otwarcie, ale 7 z 8 odpowiedzi przegrywa, więc przeciwnik ma najwięcej okazji do błędu.",
    ],
    [
      "Co zrobić, gdy przeciwnik zaczyna w rogu?",
      "Zajmij środek. To jedyna odpowiedź, która nie przegrywa. Jeśli potem zajmie przeciwległy róg, zagraj na bok, nie w róg.",
    ],
    [
      "Co zrobić, gdy przeciwnik zaczyna na środku?",
      "Zajmij róg, każdy bok przegrywa. Jeśli potem zajmie róg naprzeciwko twojego, weź jeden z dwóch pozostałych rogów.",
    ],
    [
      "A jeśli pierwszy gracz zaczyna od boku?",
      "Zajmij środek, róg przy jego znaku albo bok dokładnie naprzeciwko. Dwa boki obok jego znaku i dwa dalekie rogi przegrywają.",
    ],
    [
      "Ile jest możliwych partii w kółko i krzyżyk?",
      "255 168 różnych partii, jeśli liczyć każdą kolejność ruchów i kończyć, gdy ktoś wygra. Obroty i odbicia mocno to zmniejszają, a przy bezbłędnej grze każde z trzech otwarć kończy się remisem.",
    ],
    [
      "Czy drugi gracz może wygrać w kółko i krzyżyk?",
      "Tylko jeśli pierwszy gracz popełni błąd. Pierwszy gracz zawsze może wymusić co najmniej remis, drugi też.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-play-four-in-a-row",
    "how-to-win-connect-4",
  ],
};

export default article;
