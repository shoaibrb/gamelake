import type { TranslatedArticle } from "../types";

const EMPTY = Array.from({ length: 10 }, () => "..........");

/** Every square where row + column is even: the checkerboard every boat must touch. */
const CHECKER = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 2 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Every third diagonal: enough once the smallest boat left is 3 long. */
const EVERY_THIRD = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 3 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Rows with some squares replaced: [row, col, char]. */
function mark(marks: [number, number, string][]) {
  const rows = EMPTY.map((r) => r.split(""));
  for (const [r, c, ch] of marks) rows[r][c] = ch;
  return rows.map((r) => r.join(""));
}

const article: TranslatedArticle = {
  source: "sea-battle-strategy",
  slug: "statki-strategia",
  game: "battleship",
  title: "Statki: strategia, czyli gdzie strzelać i jak ukryć flotę",
  seoTitle: "Statki: strategia, najlepsze strzały i ustawienie | GameLake",
  description:
    "Wygrywaj częściej w statki: poluj w szachownicę, celuj w środek, szybko dobijaj okręty i korzystaj z zakazu stykania się. Plus: jak ukryć flotę.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby wygrywać w statki, **strzelaj w szachownicę**: każdy okręt ma co najmniej dwa pola, więc wystarczy strzelać co drugie pole, żeby znaleźć wszystkie. Zacznij od **środka**, bo tam nakłada się najwięcej możliwych ustawień okrętów. Po trafieniu strzelaj w cztery pola dookoła, a potem **idź wzdłuż linii**. W GameLake okręty nigdy się nie stykają, więc pomijaj pola wokół zatopionego okrętu.",
  sections: [
    {
      heading: "Zasady, które wyznaczają strategię",
      blocks: [
        {
          type: "p",
          text: "Statki to klasyczna gra w zgadywanie na morzu, znana też jako Bitwa morska (po angielsku Battleship). W GameLake ty i Hops ukrywacie po pięć okrętów na mapie morskiej 10×10: wiersze od A do J, kolumny od 1 do 10:",
        },
        {
          type: "table",
          head: ["Okręt", "Długość"],
          rows: [
            ["Prom", "5"],
            ["Holownik", "4"],
            ["Żaglówka", "3"],
            ["Łódka wiosłowa", "3"],
            ["Kajak", "2"],
          ],
          caption: "17 pól okrętów na 100 pól planszy.",
        },
        {
          type: "p",
          text: "Dwie zasady mają największy wpływ na strategię. **Okręty nigdy się nie stykają**, nawet rogami, więc wokół każdego zawsze jest pierścień pustej wody. A **trafienie lub zatopienie daje kolejny strzał**, więc szybkie dobicie okrętu pozwala ci dalej prowadzić ruch.",
        },
      ],
    },
    {
      heading: "Polowanie: strzelaj w szachownicę",
      blocks: [
        {
          type: "p",
          text: "Wyobraź sobie mapę morską jak szachownicę. Okręt o długości dwóch lub więcej pól, ułożony poziomo albo pionowo, zawsze zajmuje co najmniej jedno ciemne **i** jedno jasne pole. Jeśli więc strzelasz tylko w ciemne pola, na pewno trafisz każdy okręt przynajmniej raz, i to najwyżej w **50 strzałach zamiast 100**.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: CHECKER },
          alt: "Siatka 10 na 10, w której co drugie pole jest zabarwione na morski kolor w szachownicę, razem 50 pól.",
          caption:
            "50 morskich pól: każdy okręt na mapie musi dotykać co najmniej jednego z nich.",
        },
        {
          type: "p",
          text: "Gdy kajak pójdzie na dno, najmniejszy okręt ma już trzy pola i możesz strzelać jeszcze rzadziej: wystarczy co **trzecia** przekątna, czyli tylko 34 pola.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: EVERY_THIRD },
          alt: "Siatka 10 na 10 z ukośnymi liniami zabarwionych pól, co trzecia przekątna, razem 34 pola.",
          caption:
            "Gdy zostały tylko okręty o długości 3 lub więcej, te 34 pola wystarczą, żeby znaleźć wszystkie.",
        },
      ],
    },
    {
      heading: "Najpierw celuj w środek",
      blocks: [
        {
          type: "p",
          text: "Nie każde pole jest tak samo prawdopodobne. Policz, na ile sposobów każdy okręt może przykryć dane pole, a środek wygrywa bez trudu: pole w rogu mogą zająć pięć okrętów na zaledwie 10 sposobów, pole w centrum na 34. Brzegi są mniej prawdopodobne po prostu dlatego, że okręty przy nich mają mniej możliwości ułożenia.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            heat: true,
            numbers: true,
          },
          alt: "Mapa cieplna pustej mapy morskiej 10 na 10. Każde pole pokazuje, na ile sposobów mogłoby je zająć pięć okrętów: od 10 w rogach do 34 na czterech środkowych polach.",
          caption:
            "Na pustej mapie: na ile sposobów pięć okrętów może leżeć na każdym polu. Ciemniejszy pomarańcz oznacza większe prawdopodobieństwo.",
        },
        {
          type: "p",
          text: "Zacznij więc szachownicę od środka i przesuwaj się ku brzegom. Gdy przybywa pudeł, przeliczaj w głowie: pole zamknięte pudłami nie pomieści już promu, więc najlepszym celem stają się otwarte połacie wody. Dokładnie tak liczy Hops na poziomie **Trudnym**.",
        },
      ],
    },
    {
      heading: "Dobijanie: co robić po trafieniu",
      blocks: [
        {
          type: "p",
          text: "Trafienie mówi ci, że okręt tam jest, ale nie którędy leży. Strzelaj w **cztery sąsiednie pola** (góra, dół, lewo, prawo), nigdy po przekątnej: okręty się nie zakrzywiają. Gdy drugie trafienie pokaże kierunek, idź dalej wzdłuż tej linii aż do pudła, a potem wróć i spróbuj z drugiej strony.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [3, 4, "*"],
                  [5, 4, "*"],
                  [4, 3, "*"],
                  [4, 5, "*"],
                ]),
              },
              alt: "Trafienie w E5, a na czterech sąsiednich polach, D5, F5, E4 i E6, limonkowe kółka celownicze.",
              caption: "Jedno trafienie w E5: sprawdź cztery pola dookoła.",
            },
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [4, 5, "x"],
                  [3, 4, "o"],
                  [4, 3, "*"],
                  [4, 6, "*"],
                ]),
              },
              alt: "Trafienia w E5 i E6 oraz pudło w D5. Limonkowe kółka celownicze na E4 i E7, czyli na końcach linii.",
              caption:
                "Drugie trafienie w E6: okręt leży poziomo, więc strzelaj w końce, E4 i E7.",
            },
          ],
        },
        {
          type: "tip",
          text: "Skoro trafienie daje kolejny strzał, dobrze rozegrana faza dobijania potrafi zatopić cały okręt w jednej turze.",
        },
      ],
    },
    {
      heading: "Wykorzystaj zakaz stykania się",
      blocks: [
        {
          type: "p",
          text: "Gdy okręt tonie, każde pole, które go dotyka, także rogami, musi być pustą wodą. Skreśl te pola i nie marnuj na nie ani jednego strzału. Wokół zatopionego promu na otwartej wodzie to nawet 16 pól, w które nigdy nie musisz strzelać.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: mark([
              [2, 3, "x"],
              [2, 4, "x"],
              [2, 5, "x"],
              [1, 2, "-"],
              [1, 3, "-"],
              [1, 4, "-"],
              [1, 5, "-"],
              [1, 6, "-"],
              [2, 2, "-"],
              [2, 6, "-"],
              [3, 2, "-"],
              [3, 3, "-"],
              [3, 4, "-"],
              [3, 5, "-"],
              [3, 6, "-"],
            ]),
            boats: [{ r: 2, c: 3, len: 3 }],
          },
          alt: "Zatopiony okręt o trzech polach na C4–C6 z trafieniami na każdym polu. Dwanaście pól wokół niego, od B3 do D7, jest skreślonych jako pusta woda.",
          caption:
            "Zatopiona żaglówka na C4–C6: 12 skreślonych pól dookoła nie pomieści żadnego okrętu.",
        },
        {
          type: "p",
          text: "Ta sama zasada pomaga też podczas polowania. Pole wciśnięte między pierścień zatopionego okrętu a brzeg planszy bywa za małe dla jakiegokolwiek okrętu, który jeszcze pływa, więc i je możesz pominąć.",
        },
      ],
    },
    {
      heading: "Gdzie ukryć okręty",
      blocks: [
        {
          type: "p",
          text: "W GameLake nie przeciągasz okrętów po planszy: naciskasz **Wymieszaj okręty**, aż spodoba ci się ustawienie, a każde ustawienie przestrzega zakazu stykania się. Pytanie brzmi więc, które wymieszanie zostawić.",
        },
        {
          type: "ul",
          items: [
            "**Przeciwko Hopsowi na Trudnym stawiaj na brzegi.** Trudny celuje tam, gdzie okręty najchętniej się mieszczą, czyli w środek. W 3000 gier testowych, rozegranych na kodzie samej gry, flota z co najmniej połową pól na brzegu wytrzymywała średnio o około cztery strzały dłużej niż flota z mniej niż jedną piątą pól na brzegu.",
            "**Na Łatwym i Średnim to prawie bez znaczenia.** Łatwy strzela losowo, a Średni poluje w szachownicę, więc żadne ustawienie nie jest dużo bezpieczniejsze od innego. W naszych grach testowych różnica wynosiła około jednego strzału.",
            "**Przeciwko ludziom unikaj schematów.** Pięć okrętów w jednym rzędzie albo to samo ustawienie w każdej grze szybko zostanie wykryte. Mieszaj brzegi i otwartą wodę, poziomo i pionowo.",
            "**Dobrze ukryj kajak.** Przy dwóch polach to najtrudniejszy okręt do znalezienia: przeciwko Trudnemu był ostatnim okrętem na wodzie w ponad połowie naszych gier testowych, a okręt, który jeszcze pływa, oznacza grę, która nie jest jeszcze przegrana.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            boats: [
              { r: 9, c: 2, len: 5 },
              { r: 1, c: 9, len: 4, vertical: true },
              { r: 0, c: 1, len: 3 },
              { r: 4, c: 0, len: 3, vertical: true },
              { r: 5, c: 5, len: 2, vertical: true },
            ],
          },
          alt: "Flota rozstawiona głównie wzdłuż brzegów: prom na J3–J7, holownik w dół od B10 do E10, okręt o trzech polach na A2–A4, drugi w dół od E1 do G1 i kajak na otwartej wodzie na F6 i G6.",
          caption:
            "Ustawienie dobre na Trudnego: cztery okręty na brzegach, żaden się nie styka, a kajak na otwartej wodzie, żeby schemat nie był zbyt oczywisty.",
        },
      ],
    },
    {
      heading: "Jak gra Hops",
      blocks: [
        {
          type: "table",
          head: ["Poziom", "Jak poluje Hops", "Po trafieniu"],
          rows: [
            ["Łatwy", "Losowe pola", "Dobija okręt"],
            [
              "Średni",
              "Losowe pola w szachownicę, z pominięciem wody wokół zatopionych okrętów",
              "Dobija okręt",
            ],
            [
              "Trudny",
              "Pole, w którym mieści się najwięcej ustawień okrętów, przeliczane po każdym strzale",
              "Dobija okręt",
            ],
          ],
        },
        {
          type: "p",
          text: "Żeby pokonać Trudnego, musisz polować co najmniej tak dobrze jak on, czyli połączyć szachownicę, środek najpierw i zakaz stykania się. Jeśli lubisz gry oparte na logice i prawdopodobieństwie, [jak wygrać w Sapera](/pl/poradniki/jak-wygrac-w-sapera/) korzysta z podobnego myślenia, a [jak wygrać w warcaby](/pl/poradniki/jak-wygrac-w-warcaby/) i [jak wygrać w Cztery w rzędzie](/pl/poradniki/cztery-w-rzedzie-jak-wygrac/) to dobre kolejne wyzwania z Hopsem.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jaka jest najlepsza strategia w statki?",
      "Poluj w szachownicę, zaczynając od środka, po trafieniu strzelaj w cztery sąsiednie pola i idź wzdłuż linii, a każde pole stykające się z zatopionym okrętem pomijaj.",
    ],
    [
      "Gdzie najlepiej ustawić okręty?",
      "Nie ma pola, które zawsze jest bezpieczne, ale przeciwko przeciwnikowi liczącemu prawdopodobieństwa, jak Hops na Trudnym, okręty przy brzegach wytrzymują trochę dłużej, bo środek jest przeszukiwany najpierw. Przeciwko ludziom unikaj przewidywalnych schematów.",
    ],
    [
      "Jaki jest najlepszy pierwszy strzał?",
      "Jedno z czterech środkowych pól (E5, E6, F5 lub F6). Może je zająć więcej ustawień okrętów niż jakiekolwiek inne pole.",
    ],
    [
      "Czy okręty mogą się stykać w statkach?",
      "W GameLake nie: okręty nigdy się nie stykają, nawet rogami. Niektóre zasady gry na papierze to dopuszczają, więc przed grą ze znajomymi ustalcie to między sobą.",
    ],
    [
      "Czy po trafieniu dostajesz kolejny ruch?",
      "W GameLake tak: trafienie lub zatopienie pozwala strzelać dalej. Po pudle ruch ma drugi gracz.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-checkers",
  ],
};

export default article;
