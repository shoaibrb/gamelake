import type { TranslatedArticle } from "../types";

const rook = [
  "d1",
  "d2",
  "d3",
  "d5",
  "d6",
  "d7",
  "d8",
  "a4",
  "b4",
  "c4",
  "e4",
  "f4",
  "g4",
  "h4",
];
const bishop = [
  "a1",
  "b2",
  "c3",
  "e5",
  "f6",
  "g7",
  "h8",
  "a7",
  "b6",
  "c5",
  "e3",
  "f2",
  "g1",
];

const article: TranslatedArticle = {
  source: "how-chess-pieces-move",
  slug: "jak-poruszaja-sie-figury-szachowe",
  game: "chess",
  title: "Jak poruszają się figury szachowe: poradnik dla początkujących",
  seoTitle: "Jak poruszają się figury szachowe: ruchy | GameLake",
  description:
    "Jak chodzą i biją król, hetman, wieża, goniec, skoczek i pionek: diagram dla każdej figury, a do tego liczba figur i ich wartość.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Każda figura szachowa porusza się po swojemu. **Wieża** chodzi po liniach prostych, **goniec** po przekątnych, **hetman** po dowolnej prostej lub przekątnej, a **król** o jedno pole w każdą stronę. **Skoczek** skacze literą L nad innymi figurami, a **pionek** idzie do przodu o jedno pole (na pierwszym ruchu może o dwa), ale bije po skosie.",
  sections: [
    {
      heading: "Podstawy, które dotyczą każdej figury",
      blocks: [
        {
          type: "ul",
          items: [
            "W jednej turze ruszasz jedną figurę. Pierwsze ruch wykonują białe.",
            "Żadna figura poza skoczkiem nie może przeskakiwać nad innymi. Jeśli coś stoi na drodze, linia się tam kończy.",
            "**Bijesz**, stając na polu zajętym przez figurę przeciwnika, a ta znika z szachownicy. Na własną figurę nigdy nie wejdziesz.",
            "Wszystkie figury poza pionkiem biją tak samo, jak się poruszają.",
            "Nie wolno wykonać ruchu, po którym twój własny król stałby w szachu.",
          ],
        },
        {
          type: "p",
          text: "Każdy gracz zaczyna z **16 figurami** (razem 32): 1 królem, 1 hetmanem, 2 wieżami, 2 gońcami, 2 skoczkami i 8 pionkami. Jeśli jeszcze nie ustawiłeś szachownicy, zobacz [jak ustawić szachownicę](/pl/poradniki/jak-ustawic-szachownice/).",
        },
        {
          type: "p",
          text: "Na diagramach zielone kropki pokazują, dokąd figura może pójść z danego pola.",
        },
      ],
    },
    {
      heading: "Wieża",
      blocks: [
        {
          type: "p",
          text: "Wieża porusza się o dowolną liczbę pól po linii prostej: do przodu, do tyłu, w lewo lub w prawo. Po przekątnej nie chodzi. Wieże są najsilniejsze na otwartych liniach pionowych (kolumnach), na których nie stoją pionki, a dwie wieże na tym samym rzędzie lub kolumnie to potężny duet.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "Wieża na d4 może pójść na każde pole kolumny d i czwartego rzędu: razem 14 pól.",
          caption: "Wieża na d4 sięga 14 pól w swoim rzędzie i kolumnie.",
        },
      ],
    },
    {
      heading: "Goniec",
      blocks: [
        {
          type: "p",
          text: "Goniec porusza się o dowolną liczbę pól po przekątnej. Ponieważ chodzi tylko po skosie, przez całą partię zostaje na polach tego samego koloru: każda strona ma jednego gońca jasnopolowego i jednego ciemnopolowego.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "Goniec na d4 może iść po obu przekątnych przechodzących przez d4, od a1 do h8 i od a7 do g1: razem 13 pól.",
          caption:
            "Goniec na d4 kontroluje obie przekątne, czyli 13 pól, wszystkie ciemne, tak jak jego własne.",
        },
      ],
    },
    {
      heading: "Hetman",
      blocks: [
        {
          type: "p",
          text: "Hetman łączy ruchy wieży i gońca: porusza się o dowolną liczbę pól po linii prostej lub po przekątnej. To najpotężniejsza figura na szachownicy. Początkujący często wyprowadzają hetmana za wcześnie, ale łatwo go wtedy przeganiać, więc zwykle lepiej najpierw rozwinąć skoczki i gońce.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "Hetman na d4 może iść po kolumnie d, czwartym rzędzie i obu przekątnych: razem 27 pól.",
          caption: "Hetman w centrum kontroluje 27 pól.",
        },
      ],
    },
    {
      heading: "Król",
      blocks: [
        {
          type: "p",
          text: "Król porusza się o jedno pole w dowolnym kierunku. To najważniejsza figura: jeśli twój król stoi w szachu i nie ma ucieczki, to **mat** i koniec partii. Król nie może wejść na pole atakowane przez figurę przeciwnika, więc dwa króle nigdy nie mogą stać obok siebie.",
        },
        {
          type: "p",
          text: "Raz w partii król może też wykonać **roszadę**: przesuwa się o dwa pola w stronę wieży, a wieża przeskakuje nad nim. Warunki wyjaśniamy w poradniku [roszada, bicie w przelocie i pat](/pl/poradniki/roszada-bicie-w-przelocie-pat/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "Król na e4 może pójść na każde z ośmiu otaczających go pól: d3, d4, d5, e3, e5, f3, f4 i f5.",
          caption:
            "Król idzie o jedno pole w dowolną stronę: ze środka szachownicy ma osiem pól do wyboru.",
        },
      ],
    },
    {
      heading: "Skoczek",
      blocks: [
        {
          type: "p",
          text: "Skoczek porusza się **literą L**: dwa pola w linii prostej, a potem jedno w bok (albo jedno, a potem dwa). To jedyna figura, która może **przeskakiwać** nad innymi, więc nie ma znaczenia, co stoi po drodze. Liczy się tylko to, żeby pole docelowe nie było zajęte przez twoją własną figurę.",
        },
        {
          type: "p",
          text: "Przydatna prawidłowość: skoczek zawsze ląduje na polu przeciwnego koloru niż to, z którego wystartował. Najsilniejsze są skoczki w środku szachownicy, gdzie mają osiem pól do wyboru; w rogu mają tylko dwa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "Skoczek na d4, otoczony pionkami na c3, d3, e3, c5, d5 i e5, nadal może skoczyć na b3, b5, c2, c6, e2, e6, f3 i f5.",
          caption:
            "Figury wokół skoczka mu nie przeszkadzają: z d4 skacze na każde z ośmiu pól.",
        },
      ],
    },
    {
      heading: "Pionek",
      blocks: [
        {
          type: "p",
          text: "Pionek to najprostsza figura z największą liczbą szczególnych zasad:",
        },
        {
          type: "ul",
          items: [
            "Idzie **prosto do przodu o jedno pole**, nigdy do tyłu ani w bok.",
            "**Tylko na pierwszym ruchu** może pójść o dwa pola do przodu.",
            "**Bije po skosie**, o jedno pole do przodu w lewo lub w prawo. Prosto przed siebie bić nie może, więc pionek zablokowany figurą tuż przed nim stoi w miejscu.",
            "Gdy pionek dojdzie do przeciwległego końca szachownicy, następuje **promocja**: zamieniasz go na hetmana, wieżę, gońca lub skoczka w swoim kolorze (prawie zawsze na hetmana). Możesz to zrobić, nawet jeśli masz jeszcze swojego pierwotnego hetmana.",
            "Jest jeszcze jedno szczególne bicie, **bicie w przelocie**, opisane w [poradniku o roszadzie, biciu w przelocie i pacie](/pl/poradniki/roszada-bicie-w-przelocie-pat/).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe2", "Pc4", "pc5", "pd5"],
            dots: ["e3", "e4"],
            captures: ["d5"],
            highlight: ["e2", "c4"],
          },
          alt: "Biały pionek na e2 może pójść na e3 lub e4. Biały pionek na c4 jest zablokowany przez czarnego pionka na c5, ale może zbić po skosie czarnego pionka na d5.",
          caption:
            "Pionek z e2 może iść o jedno lub dwa pola. Pionek z c4 jest zablokowany z przodu, ale może bić na d5.",
        },
      ],
    },
    {
      heading: "Ile jest warta każda figura",
      blocks: [
        {
          type: "p",
          text: "Do oceny wymian gracze używają przybliżonej skali punktowej. To wskazówka, a nie zasada (dobrze ustawiony skoczek bywa wart więcej niż zamurowana wieża), ale chroni cię przed przypadkowym oddaniem wieży za gońca.",
        },
        {
          type: "table",
          head: ["Figura", "Ruch", "Zwykła wartość"],
          rows: [
            [
              "Pionek",
              "Do przodu o 1 (o 2 na pierwszym ruchu), bije po skosie",
              "1",
            ],
            ["Skoczek", "Litera L, przeskakuje nad figurami", "3"],
            ["Goniec", "Dowolna odległość po przekątnej", "3"],
            ["Wieża", "Dowolna odległość po linii prostej", "5"],
            ["Hetman", "Dowolna odległość, po prostej lub po przekątnej", "9"],
            [
              "Król",
              "Jedno pole w dowolną stronę",
              "Nie podlega wymianie: jego strata oznacza przegraną",
            ],
          ],
        },
      ],
    },
    {
      heading: "Szach, mat i jak się wygrywa",
      blocks: [
        {
          type: "p",
          text: "Gdy figura atakuje króla przeciwnika, król jest **w szachu**, a gracz musi w następnym ruchu wyjść z szacha: przesunąć króla, zasłonić go albo zbić atakującą figurę. Jeśli nie ma na to sposobu, to **mat** i atakujący wygrywa. Króla nigdy nie zbija się naprawdę.",
        },
        {
          type: "p",
          text: "Gotowy na próbę? W GameLake klikasz figurę i podświetlają się jej dozwolone ruchy, a to szybki sposób, żeby nauczyć się ruchów w praktyce. Szybki mat zobaczysz w poradniku [jak wygrać w szachy w 4 ruchach](/pl/poradniki/mat-w-4-ruchach/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Ile figur jest w szachach?",
      "Razem 32. Każdy gracz ma 16: 8 pionków, 2 wieże, 2 skoczki, 2 gońce, 1 hetmana i 1 króla.",
    ],
    [
      "Która figura szachowa jest najsilniejsza?",
      "Hetman, bo może iść o dowolną liczbę pól po prostej lub po przekątnej. Najważniejszy jest natomiast król, bo jego strata oznacza przegraną.",
    ],
    [
      "Czy skoczek może przeskakiwać nad figurami?",
      "Tak. Skoczek to jedyna figura, która może przeskakiwać nad innymi, zarówno własnymi, jak i przeciwnika.",
    ],
    [
      "Czy pionek może cofać się do tyłu?",
      "Nie. Pionki chodzą tylko do przodu. Biją po skosie do przodu, a gdy dojdą do ostatniego rzędu, zamieniają się w inną figurę.",
    ],
    [
      "Czy król może bić?",
      "Tak, król może zbić figurę przeciwnika na dowolnym sąsiednim polu, o ile ta figura nie jest chroniona, bo król nie może wejść w szacha.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
