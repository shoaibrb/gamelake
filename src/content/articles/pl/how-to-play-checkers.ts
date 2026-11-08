import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-checkers",
  slug: "jak-grac-w-warcaby",
  game: "checkers",
  title: "Jak grać w warcaby: zasady, ustawienie i damki",
  seoTitle: "Jak grać w warcaby: zasady i ustawienie | GameLake",
  description:
    "Naucz się warcabów w 5 minut: jak ustawić planszę po 12 pionów, jak pionki chodzą i biją, jak działają damki i jak wygrać. Z diagramami.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Warcaby rozgrywa się na planszy 8×8, a każdy z dwóch graczy ma **12 pionów** ustawionych na ciemnych polach trzech rzędów najbliższych sobie. Pion rusza się **o jedno pole po przekątnej do przodu**, a bije, **przeskakując** przez pion przeciwnika na wolne pole za nim. Jeśli możesz bić, musisz. Gdy dojdziesz na drugą stronę planszy, pion zamienia się w **damkę**, która może chodzić także do tyłu. Wygrywasz, gdy przeciwnik nie ma już pionów albo nie może się ruszyć.",
  sections: [
    {
      heading: "Czego potrzebujesz",
      blocks: [
        {
          type: "p",
          text: "Do warcabów służy ta sama plansza co do szachów: 64 pola w 8 rzędach po 8, na przemian ciemne i jasne. Używa się wyłącznie **32 ciemnych pól**. Każdy gracz ma 12 płaskich, okrągłych pionów w swoim kolorze, czyli razem jest **24 piony**. W tradycyjnych zestawach bywają białe i czarne; na GameLake grasz turkusowymi pionami, Hops gra w kolorze kości słoniowej, a piony stoją na ciemnych, śliwkowych polach.",
        },
        {
          type: "p",
          text: "Zwykły pion to po prostu **pion** (albo „pionek”). Pion, który dojdzie na drugą stronę planszy, zmienia się w **damkę**. W Polsce gra się najczęściej w warcaby klasyczne na planszy 8×8 (to wersja, którą tu opisujemy, znana też jako angielska) albo w warcaby międzynarodowe na planszy 10×10.",
        },
      ],
    },
    {
      heading: "Jak ustawić planszę do warcabów",
      blocks: [
        {
          type: "ol",
          items: [
            "**Obróć planszę we właściwą stronę.** Każdy gracz powinien mieć **ciemne pole w lewym dolnym rogu** (a jasne w prawym dolnym).",
            "**Ustaw swoje 12 pionów** na ciemnych polach trzech rzędów najbliższych tobie: po 4 piony w rzędzie.",
            "**Przeciwnik robi to samo** po swojej stronie.",
            "**Zostaw puste dwa środkowe rzędy.** To tam rozgrywają się pierwsze ruchy.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w.w.w.w",
              "w.w.w.w.",
              ".w.w.w.w",
              "........",
              "........",
              "g.g.g.g.",
              ".g.g.g.g",
              "g.g.g.g.",
            ],
            sides: true,
          },
          alt: "Plansza do warcabów na początku partii. Dwanaście pionów w kolorze kości słoniowej zajmuje ciemne pola trzech górnych rzędów, a dwanaście turkusowych ciemne pola trzech dolnych rzędów. Dwa środkowe rzędy są puste, a pole w lewym dolnym rogu jest ciemne.",
          caption:
            "Pozycja startowa: po 12 pionów na ciemnych polach, dwa puste rzędy pośrodku i ciemne pole w lewym dolnym rogu każdego gracza.",
        },
        {
          type: "tip",
          text: "Szybki test: jeśli narożne pole po twojej prawej stronie jest ciemne, plansza leży odwrotnie. Wystarczy pamiętać: jasne pole w prawym rogu.",
        },
        {
          type: "h3",
          text: "Kto zaczyna?",
        },
        {
          type: "p",
          text: "Według oficjalnych zasad zaczyna gracz grający **ciemniejszymi pionami**. W luźnych partiach często wybiera się kolor albo rzuca monetą, a potem gra na zmianę. Na GameLake zawsze zaczyna turkus, a ze znajomym możesz zagrać rewanż tyle razy, ile chcesz.",
        },
      ],
    },
    {
      heading: "Jak chodzą pionki",
      blocks: [
        {
          type: "p",
          text: "Gracze ruszają się na zmianę, każdy jednym pionem. Pion przesuwa się **o jedno pole po przekątnej do przodu**, na wolne ciemne pole. Nie może iść prosto, na boki ani (dopóki nie jest damką) do tyłu, i nie może stanąć na innym pionie.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "...w....",
                  "........",
                  "........",
                  "..g.....",
                  "........",
                  "........",
                ],
                highlight: ["5,2"],
                dots: ["4,1", "4,3"],
              },
              alt: "Turkusowy pion z dwiema limonkowymi kropkami na dwóch ciemnych polach po przekątnej przed nim.",
              caption:
                "Pion ma najwyżej dwa ruchy: o jedno pole po przekątnej do przodu, w lewo lub w prawo.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...w....",
                  "..g.....",
                  "........",
                  "........",
                ],
                paths: [["5,2", "3,4"]],
                captures: ["4,3"],
              },
              alt: "Turkusowy pion przeskakuje po przekątnej przez pion w kolorze kości słoniowej, który stoi tuż przed nim, i ląduje na wolnym polu za nim. Przeskoczony pion jest otoczony pomarańczową obwódką.",
              caption:
                "Bicie: przeskocz przez pion przeciwnika na wolne pole tuż za nim. Zbity pion znika z planszy.",
            },
          ],
        },
      ],
    },
    {
      heading: "Jak bić (przeskakiwanie)",
      blocks: [
        {
          type: "p",
          text: "Jeśli pion przeciwnika stoi po przekątnej tuż obok twojego, a pole **bezpośrednio za nim** jest wolne, możesz go przeskoczyć i zdjąć z planszy. Trzy zasady sprawiają, że warcaby są właśnie takie, jakie są:",
        },
        {
          type: "ul",
          items: [
            "**Bicie jest obowiązkowe.** Jeśli możesz bić, musisz, nawet jeśli to pułapka. Gdy masz kilka bić do wyboru, sam decydujesz, które wykonasz.",
            "**Bij dalej, dopóki możesz.** Jeśli pion po przeskoku może z nowego pola bić jeszcze raz, musi to zrobić. To podwójne bicie (albo potrójne, i tak dalej).",
            "**Piony biją tylko do przodu.** Do tyłu mogą bić wyłącznie damki.",
          ],
        },
        {
          type: "p",
          text: "Te zasady zaskakują początkujących najczęściej, dlatego każdą z nich pokazaliśmy na diagramach w [zasadach warcabów: bicie, damki i ruch do tyłu](/pl/poradniki/zasady-warcabow/).",
        },
      ],
    },
    {
      heading: "Damki",
      blocks: [
        {
          type: "p",
          text: "Gdy jeden z twoich pionów dojdzie do rzędu po drugiej stronie planszy, zostaje **ukoronowany**: w prawdziwym zestawie przeciwnik kładzie na nim jeden z twoich zbitych pionów, a na GameLake dostaje on złotą koronkę. Koronacja kończy ruch, nawet jeśli pion dotarł tam w trakcie serii bić.",
        },
        {
          type: "p",
          text: "Damka rusza się i bije **po przekątnej do przodu lub do tyłu**, w tej wersji wciąż o jedno pole naraz (w warcabach 8×8 damka nie przesuwa się przez całą planszę jak goniec w szachach). Ta swoboda sprawia, że damka jest warta dużo więcej niż zwykły pion.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "..g.....",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["1,2", "0,1"]],
              },
              alt: "Turkusowy pion o rząd od drugiej strony planszy przesuwa się po przekątnej na górny rząd.",
              caption: "Dojdź do ostatniego rzędu, a twój pion zostanie damką.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...G....",
                  "........",
                  "........",
                  "........",
                ],
                dots: ["3,2", "3,4", "5,2", "5,4"],
              },
              alt: "Turkusowa damka pośrodku planszy z limonkowymi kropkami na wszystkich czterech polach po przekątnych wokół niej.",
              caption:
                "Damka rusza się o jedno pole w każdym z czterech kierunków po przekątnej.",
            },
          ],
        },
      ],
    },
    {
      heading: "Jak wygrać (i kiedy jest remis)",
      blocks: [
        {
          type: "p",
          text: "Wygrywasz, gdy przeciwnik **nie może wykonać ruchu** w swojej kolejce. Dzieje się tak, gdy zbijesz wszystkie jego piony albo gdy każdy pozostały pion jest zablokowany.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "......w.",
              ".....g.g",
              "....g...",
              "........",
              "........",
              ".g......",
              "........",
            ],
            highlight: ["1,6"],
          },
          alt: "Przeciwnik ma jeden pion w kolorze kości słoniowej w prawym górnym rogu. Oba pola przed nim zajmują turkusowe piony, a pole, na które mógłby skoczyć, też jest zajęte, więc nie może się ruszyć.",
          caption:
            "Ruch ma kość słoniowa, ale jej ostatni pion jest zablokowany: oba pola przed nim są zajęte i nie może też bić. Wygrywa turkus.",
        },
        {
          type: "p",
          text: "Partia może się też skończyć **remisem**: gdy obaj gracze się na to zgodzą albo gdy żadna ze stron nie może poczynić postępów. Przepisy turniejowe ograniczają, jak długo wolno grać bez bicia. Na GameLake remisem kończy się partia, w której przez 40 ruchów każdego gracza nie było bicia ani ruchu zwykłego piona, albo gdy ta sama pozycja pojawi się trzy razy.",
        },
      ],
    },
    {
      heading: "Warcaby dla początkujących i dzieci: zasady w sześciu punktach",
      blocks: [
        {
          type: "ol",
          items: [
            "Po 12 pionów, na ciemnych polach trzech pierwszych rzędów.",
            "Ruszaj się o jedno pole po przekątnej do przodu, na wolne pole.",
            "Przeskocz pion przeciwnika, żeby go zbić, i bij dalej, jeśli możesz.",
            "Jeśli możesz bić, musisz.",
            "Dojdź na drugą stronę planszy, żeby dostać damkę, która chodzi też do tyłu.",
            "Zbij wszystkie piony przeciwnika albo zablokuj je, żeby wygrać.",
          ],
        },
        {
          type: "p",
          text: "Najszybciej nauczysz się, rozgrywając kilka partii. Na GameLake poziom **Łatwy** Hopsa robi błędy celowo, gra pokazuje wszystkie dozwolone ruchy, gdy podniesiesz pion, piony, które muszą bić, dostają przerywaną pomarańczową obwódkę, a tryb **Naucz mnie** podświetla dobry ruch i prostymi słowami tłumaczy, dlaczego. Gdy będziesz gotowy zacząć wygrywać, przeczytaj [jak wygrywać w warcaby](/pl/poradniki/jak-wygrac-w-warcaby/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Ile pionów jest w warcabach?",
      "Razem 24: po 12 na gracza. Na początku stoją na ciemnych polach trzech rzędów najbliższych każdemu z graczy.",
    ],
    [
      "Jak ustawić planszę do warcabów?",
      "Obróć planszę tak, żeby każdy gracz miał ciemne pole w lewym dolnym rogu. Ustaw 12 swoich pionów na ciemnych polach trzech pierwszych rzędów, a dwa środkowe rzędy zostaw puste.",
    ],
    [
      "Kto zaczyna w warcabach?",
      "Według oficjalnych zasad zaczyna gracz ciemniejszymi pionami (zwykle czarnymi). Przy luźnej grze często się umawia albo rzuca monetą. Na GameLake zaczyna turkus.",
    ],
    [
      "Czy pionki w warcabach mogą chodzić do tyłu?",
      "Tylko damki. Zwykły pion może się ruszać i bić wyłącznie po przekątnej do przodu. Po koronacji chodzi w obie strony.",
    ],
    [
      "Co się dzieje, gdy pion dojdzie na drugą stronę planszy?",
      "Zostaje damką, a jego ruch się tam kończy. Damka może chodzić i bić po przekątnej do przodu i do tyłu.",
    ],
    [
      "Czy warcaby to to samo co dama?",
      "Tak, „dama” to potoczna nazwa warcabów, a pion po koronacji nazywa się damką. Grę na planszy 8×8 nazywa się też warcabami angielskimi, a na planszy 10×10 warcabami międzynarodowymi.",
    ],
  ],
  related: [
    "checkers-rules-jumps-kings",
    "how-to-win-checkers",
    "how-to-play-ludo",
    "how-to-play-dominoes",
  ],
};

export default article;
