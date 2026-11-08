import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "checkers-rules-jumps-kings",
  slug: "zasady-warcabow",
  game: "checkers",
  title: "Zasady warcabów: bicie, damki i ruch do tyłu",
  seoTitle: "Zasady warcabów: bicie, damka, ruch do tyłu | GameLake",
  description:
    "Czy w warcabach trzeba bić? Czy można bić kilka razy z rzędu? Czy pionek cofa się do tyłu? Zasady oficjalne, domowe i inne odmiany gry.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W standardowych warcabach amerykańskich: **tak, można bić wielokrotnie**: podwójnie, potrójnie i dalej, dopóki ten sam pionek ma co zbić. **Tak, bicie jest obowiązkowe**, gdy tylko jest dostępne, ale możesz wybrać, które. **Nie, zwykły pionek nie porusza się ani nie bije do tyłu**; tylko damka. Pionek, który dojdzie do ostatniego rzędu, zostaje damką, a jego ruch się tam kończy.",
  sections: [
    {
      heading: "Czy w warcabach można bić kilka razy z rzędu?",
      blocks: [
        {
          type: "p",
          text: "Tak. Jeśli po biciu ten sam pionek może zbić kolejny pionek przeciwnika z pola, na którym wylądował, **musi bić dalej** w tym samym ruchu. Nie ma limitu: podwójne, potrójne albo jeszcze dłuższe bicie to jeden ruch, a pionek może po drodze zmieniać kierunek na przekątnej. Każdy zbity pionek zdejmujesz z planszy.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w...w..",
              "....w...",
              "........",
              "....w...",
              "........",
              "..w.....",
              ".g...g..",
              "g...g...",
            ],
            paths: [["6,1", "4,3", "2,5", "0,3"]],
            captures: ["5,2", "3,4", "1,4"],
          },
          alt: "Turkusowy pionek w lewym dolnym rogu bije po kolei trzy kremowe pionki: dwa razy w górę i w prawo, potem w górę i w lewo na ostatni rząd, gdzie zostaje damką.",
          caption:
            "Bicie potrójne. Turkusowy zbija trzy kremowe pionki jednym ruchem, w ostatnim skoku zmienia kierunek i staje na ostatnim rzędzie, żeby zostać damką.",
        },
        {
          type: "h3",
          text: "Czy można bić potrójnie w warcabach?",
        },
        {
          type: "p",
          text: "Tak, a przepisy traktują to dokładnie jak bicie podwójne: jeden pionek, jeden ruch, tyle bić, ile jest dostępnych. **Zwykły pionek** w trakcie takiej serii może bić tylko do przodu, a **damka** do przodu i do tyłu. Tego samego pionka przeciwnika nie można zbić dwa razy w jednym ruchu.",
        },
      ],
    },
    {
      heading: "Czy w warcabach trzeba bić?",
      blocks: [
        {
          type: "p",
          text: "Tak. W standardowych warcabach **bicie jest obowiązkowe**: jeśli któryś z twoich pionków może bić, musisz wykonać bicie zamiast zwykłego ruchu. Ta zasada sprawia, że warcaby są taktyczne, bo przeciwnik może podstawić ci pionek, wiedząc, że musisz go zbić.",
        },
        {
          type: "ul",
          items: [
            "**Sam wybierasz, które bicie.** Jeśli bić mogą dwa różne pionki albo jeden pionek w dwóch kierunkach, wybierasz dowolne.",
            "**Nie musisz bić jak najwięcej.** W warcabach amerykańskich możesz wybrać pojedyncze bicie, nawet jeśli gdzie indziej jest dostępne bicie podwójne.",
            "**Rozpoczętą serię musisz dokończyć.** Nie możesz zatrzymać się w połowie wielokrotnego bicia.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".....w.w",
              "w.w.....",
              "........",
              "........",
              ".w...w..",
              "..g...g.",
              "...g....",
              "........",
            ],
            must: ["5,2", "5,6"],
            paths: [
              ["5,2", "3,0"],
              ["5,6", "3,4"],
            ],
            crosses: ["5,4"],
          },
          alt: "Dwa turkusowe pionki mają przed sobą po ukosie kremowy pionek z wolnym polem za nim, więc oba mogą bić. Trzeci turkusowy pionek za nimi ma zwykły ruch oznaczony krzyżykiem, bo jest zabroniony.",
          caption:
            "Turkusowy może bić każdym z zaznaczonych pionków i sam wybiera którym. Zwykły ruch, jak ten z krzyżykiem, jest zabroniony, dopóki dostępne jest bicie.",
        },
        {
          type: "h3",
          text: "Co to jest dmuchanie?",
        },
        {
          type: "p",
          text: "W dawnych i domowych partiach, jeśli przeoczyłeś bicie, przeciwnik mógł cię „dmuchnąć”, czyli zdjąć z planszy pionek, który powinien był bić. Dmuchanie nie należy już do oficjalnych zasad. Dziś przeoczone bicie po prostu się cofa i wykonuje właściwy ruch. W GameLake gra nie pozwoli ci wykonać zwykłego ruchu, gdy jest dostępne bicie, więc nie przeoczysz go przez przypadek.",
        },
      ],
    },
    {
      heading: "Czy w warcabach można iść do tyłu?",
      blocks: [
        {
          type: "p",
          text: "**Zwykłym pionkiem nie.** W warcabach amerykańskich zwykły pionek porusza się i bije **tylko po przekątnej do przodu**, w stronę przeciwnika. Nie może się cofnąć ani zbić pionka stojącego za nim, nawet jeśli pole za tym pionkiem jest wolne.",
        },
        {
          type: "p",
          text: "**Damka może.** Gdy pionek zostanie damką, porusza się i bije po przekątnej we wszystkich czterech kierunkach, o jedno pole. Dlatego pierwsza damka często przesądza o losach partii.",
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
                  "........",
                  "....g...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                highlight: ["3,4"],
                dots: ["2,3", "2,5"],
                crosses: ["5,2"],
              },
              alt: "Turkusowy pionek z kremowym pionkiem po ukosie za sobą. Pionek może iść na dwa pola przed sobą, ale pole do bicia do tyłu jest przekreślone.",
              caption:
                "Zwykły pionek nie bije do tyłu: dozwolone są tylko dwa ruchy do przodu.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "....G...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,4", "5,2"]],
                captures: ["4,3"],
              },
              alt: "Ta sama pozycja, ale zamiast zwykłego pionka stoi turkusowa damka. Damka skacze do tyłu nad kremowym pionkiem i go zbija.",
              caption:
                "Damka może: ta sama pozycja, ale teraz bicie do tyłu jest możliwe (i obowiązkowe).",
            },
          ],
        },
      ],
    },
    {
      heading: "Damki i promocja: szczegóły",
      blocks: [
        {
          type: "ul",
          items: [
            "**Kiedy:** pionek zostaje damką, gdy tylko stanie na ostatnim rzędzie, czy to zwykłym ruchem, czy w trakcie bicia.",
            "**Promocja kończy ruch.** Jeśli pionek dojdzie do ostatniego rzędu w środku wielokrotnego bicia, zatrzymuje się tam, nawet gdyby jako damka mógł bić dalej. Zbije w następnym ruchu.",
            "**Jak daleko chodzi damka:** o jedno pole po przekątnej, do przodu lub do tyłu. W warcabach amerykańskich damki nie „latają” przez całą planszę.",
            "**Ile damek:** bez limitu. W prawdziwym zestawie damkę robi się, kładąc na pionku zbity pionek tego samego koloru.",
          ],
        },
      ],
    },
    {
      heading: "Popularne zasady domowe",
      blocks: [
        {
          type: "p",
          text: "Wielu ludzi uczy się warcabów w domu, według zasad, które z czasem się pozmieniały. Żadna z nich nie jest błędem w partii dla zabawy, ale to nie są zasady standardowe i mocno zmieniają strategię.",
        },
        {
          type: "table",
          head: ["Zasada", "Standardowe warcaby amerykańskie", "Popularna zasada domowa"],
          rows: [
            [
              "Bicie",
              "Obowiązkowe",
              "Dowolne albo „dmuchanie” pionka, który nie zbił",
            ],
            ["Bicie pionkami do tyłu", "Zabronione", "Czasem dozwolone"],
            [
              "Ruch damki",
              "O jedno pole",
              "Dowolna odległość po przekątnej",
            ],
            [
              "Dojście do ostatniego rzędu w trakcie bicia",
              "Ruch się kończy",
              "Nowa damka bije dalej",
            ],
            ["Kto zaczyna", "Ciemniejsze pionki", "Kogo wybierzecie"],
          ],
          caption:
            "Zasady standardowe w porównaniu z tymi, według których wiele rodzin gra w domu.",
        },
        {
          type: "p",
          text: "GameLake trzyma się standardowych zasad amerykańskich, więc te same nawyki sprawdzą się w grze z Hopsem i w każdej partii klubowej czy turniejowej.",
        },
      ],
    },
    {
      heading: "Warcaby polskie i inne odmiany",
      blocks: [
        {
          type: "p",
          text: "Warcaby to cała rodzina gier, a kilka z opisanych wyżej zasad to dokładnie te miejsca, w których odmiany się różnią. Jeśli grałeś gdzie indziej i zasady wydały ci się inne, pewnie dlatego.",
        },
        {
          type: "table",
          head: [
            "Odmiana",
            "Plansza i pionki",
            "Bicie pionkami do tyłu?",
            "Damki",
          ],
          rows: [
            [
              "Warcaby amerykańskie (angielskie)",
              "8×8, po 12 pionków",
              "Nie",
              "O jedno pole",
            ],
            [
              "Warcaby polskie (międzynarodowe)",
              "10×10, po 20 pionków",
              "Tak",
              "Dowolna odległość („latające”)",
            ],
            ["Warcaby rosyjskie", "8×8, po 12 pionków", "Tak", "Dowolna odległość"],
            ["Warcaby brazylijskie", "8×8, po 12 pionków", "Tak", "Dowolna odległość"],
          ],
          caption:
            "Czym różnią się główne odmiany w zasadach, o które pytają najczęściej.",
        },
        {
          type: "p",
          text: "W warcabach polskich obowiązuje też **zasada większości**: gdy masz do wyboru kilka bić, musisz wykonać to, które zbija najwięcej pionków, a zaczynają białe. W warcabach rosyjskich pionek, który dojdzie do ostatniego rzędu w środku bicia, od razu zostaje damką i bije dalej już jako damka.",
        },
      ],
    },
  ],
  faq: [
    [
      "Czy w warcabach można bić kilka razy z rzędu?",
      "Tak. Jeśli po biciu pionek może bić dalej, musi to zrobić w tym samym ruchu. Bicie podwójne, potrójne i dłuższe jest dozwolone.",
    ],
    [
      "Czy w warcabach można iść do tyłu?",
      "Tylko damką. Zwykłe pionki poruszają się i biją wyłącznie po przekątnej do przodu. Po promocji damka może też chodzić i bić do tyłu.",
    ],
    [
      "Czy w warcabach trzeba bić?",
      "Tak, według standardowych zasad. Jeśli możesz bić, musisz, ale gdy możliwości jest kilka, sam wybierasz które bicie wykonasz.",
    ],
    [
      "Czy w warcabach można bić potrójnie?",
      "Tak. Pionek bije dalej, dopóki ma pionki przeciwnika do zbicia z wolnymi polami za nimi, więc bicia potrójne i dłuższe są dozwolone.",
    ],
    [
      "Czy damka może bić do tyłu w warcabach?",
      "Tak. Damka bije we wszystkich czterech kierunkach po przekątnej i w jednym wielokrotnym biciu może łączyć skoki do przodu i do tyłu.",
    ],
    [
      "Czy promocja na damkę kończy ruch w warcabach?",
      "Tak. W warcabach amerykańskich pionek, który dojdzie do ostatniego rzędu, zostaje damką i zatrzymuje się, nawet w środku serii bić.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "how-to-win-checkers",
    "castling-en-passant-stalemate",
  ],
};

export default article;
