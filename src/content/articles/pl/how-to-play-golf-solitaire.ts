import type { TranslatedArticle, CardsDiagram } from "../types";

/** A Golf deal, column by column from the top card to the bottom (playable) one. */
const DEAL = [
  ["K♠", "4♦", "9♣", "2♥", "7♣"],
  ["3♣", "J♥", "6♠", "Q♦", "5♥"],
  ["8♦", "A♠", "10♣", "4♥", "9♦"],
  ["6♦", "Q♣", "2♠", "J♣", "8♠"],
  ["A♥", "7♦", "K♣", "3♥", "10♠"],
  ["5♣", "9♠", "4♣", "7♥", "J♦"],
  ["10♥", "2♣", "8♣", "A♦", "6♥"],
];

const piles: Pick<CardsDiagram, "top" | "topLabels"> = {
  top: [{ backs: 16 }, { card: "6♣" }, null, null, null, null, null],
  topLabels: [
    { from: 0, to: 0, text: "Talia" },
    { from: 1, to: 1, text: "Stos" },
  ],
};

const article: TranslatedArticle = {
  source: "how-to-play-golf-solitaire",
  slug: "pasjans-golf-zasady",
  game: "golf",
  title: "Pasjans Golf: zasady, punktacja i par",
  seoTitle: "Pasjans Golf: zasady gry i punktacja | GameLake",
  description:
    "Zasady pasjansa Golf prostymi słowami: siedem kolumn po pięć kart, karta o oczko wyższa lub niższa na stos, talia, króle i asy, par i dziewięć dołków.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W pasjansie Golf układasz **35 kart odkrytych w siedmiu kolumnach po pięć** i zbierasz je na jednym stosie. Dolną kartę dowolnej kolumny możesz położyć na stosie, gdy jest **o jedną wyższa lub o jedną niższa** od wierzchniej karty stosu, bez względu na kolor: siódemka pasuje do szóstki i ósemki. Gdy nic nie pasuje, odkrywasz nową kartę z talii. Tak jak w prawdziwym golfie, **im mniej punktów, tym lepiej**: za każdy dołek liczą się karty, które zostały na stole.",
  sections: [
    {
      heading: "Rozkład kart",
      blocks: [
        {
          type: "p",
          text: "Do Golfa wystarczy jedna talia 52 kart. Rozłóż **siedem kolumn po pięć kart**, wszystkie odkryte i zachodzące na siebie tak, żebyś widział każdą kartę: razem 35 kart. Pozostałe **17 kart** to talia. Odkryj jej pierwszą kartę, żeby zacząć **stos** (inaczej odkład), a w talii zostaje 16 kart.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", ...piles, columns: DEAL.map((up) => ({ up })), numbers: true },
          alt: "Rozkład pasjansa Golf: siedem kolumn po pięć odkrytych kart. Nad nimi zakryta talia i stos z szóstką trefl na wierzchu.",
          caption: "Świeże rozdanie: siedem kolumn po pięć kart, talia i 6♣, od której zaczyna się stos.",
        },
        {
          type: "p",
          text: "W GameLake talia i stos leżą pod kolumnami, a mała plakietka na talii pokazuje, ile kart jeszcze w niej zostało.",
        },
      ],
    },
    {
      heading: "Zasada: o jedną wyżej lub o jedną niżej",
      blocks: [
        {
          type: "p",
          text: "Ruszać można tylko **dolną kartę każdej kolumny** (tę, której nic nie zakrywa). Pasuje na stos, gdy jest **dokładnie o jedną wyższa lub niższa** od wierzchniej karty stosu. Kolor i znak nie mają znaczenia. Potem staje się nową wierzchnią kartą, a następna musi pasować do niej.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...piles,
            columns: DEAL.map((up) => ({ up })),
            ring: ["c0", "c1"],
            arrows: [["c1", "t1"]],
            numbers: true,
          },
          alt: "To samo rozdanie. Siódemka trefl na dole kolumny 1 i piątka kier na dole kolumny 2 są obwiedzione na limonkowo, a strzałka przenosi piątkę kier na szóstkę trefl na stosie.",
          caption: "Na 6♣ możesz położyć 7♣ albo 5♥. Każda zagrana karta odsłania tę, która leżała nad nią.",
        },
        {
          type: "p",
          text: "Możesz więc iść w górę i w dół, jak chcesz: 6, 5, 6, 7, 8, 7… Każda zagrana karta to o jedną kartę mniej na stole, a długi ciąg zagrań bez sięgania po talię nazywa się **serią**. Stuknij wolną kartę, żeby ją zagrać, albo przeciągnij ją na stos. Na poziomie **Łatwy** karty, które pasują, podświetlają się.",
        },
      ],
    },
    {
      heading: "Króle i asy na każdym poziomie",
      blocks: [
        {
          type: "p",
          text: "Na końcach talii przepisy Golfa różnią się od stołu do stołu najbardziej. GameLake stosuje na każdym poziomie inną zasadę dla króla, od najżyczliwszej po najbardziej tradycyjną i surową:",
        },
        {
          type: "table",
          head: ["Poziom", "Na króla", "Na asa", "Zasada"],
          rows: [
            ["Łatwy", "Dama lub as", "2 lub król", "Króle i asy sąsiadują ze sobą (Q–K–A–2)"],
            ["Średni", "Dama", "2", "Nic się nie zawija"],
            ["Trudny", "Nic", "2", "Król na stosie kończy twoją serię"],
          ],
          caption: "Dołek dnia gra według zasad poziomu Średni. Króla zawsze możesz położyć na damie.",
        },
        {
          type: "tip",
          text: "Na poziomie Trudny król na stosie oznacza, że następnie musisz odkryć kartę z talii. Króle i tak zagrywaj dopiero, gdy nic innego nie pasuje.",
        },
      ],
    },
    {
      heading: "Talia",
      blocks: [
        {
          type: "p",
          text: "Gdy żadna dolna karta nie pasuje, stuknij talię: jej wierzchnia karta ląduje odkryta na stosie i staje się kartą, na którą grasz. Talię przechodzisz **tylko raz**, nie ma ponownego rozdania. Kartę z talii możesz też odkryć, gdy coś jeszcze pasuje, co czasem jest sprytnym ruchem (zobacz [poradnik ze strategią](/pl/poradniki/pasjans-golf-strategia/)).",
        },
        {
          type: "p",
          text: "Dołek kończy się, gdy kolumny są puste albo gdy talia się skończy i żadna dolna karta nie pasuje do stosu.",
        },
      ],
    },
    {
      heading: "Punktacja dołka",
      blocks: [
        {
          type: "p",
          text: "Golf liczy się jak golf: **im mniej, tym lepiej**. Dołek daje **jeden punkt za każdą kartę, która została w kolumnach**. Jeśli uprzątniesz wszystkie 35, dostajesz **minus jeden punkt za każdą kartę z talii, która nie była ci potrzebna**.",
        },
        {
          type: "table",
          head: ["Jak skończył się dołek", "Wynik"],
          rows: [
            ["4 karty zostały w kolumnach", "4"],
            ["1 karta została w kolumnach", "1"],
            ["Kolumny uprzątnięte ostatnią kartą z talii", "0"],
            ["Kolumny uprzątnięte, 5 kart z talii zostało", "−5"],
          ],
          caption: "Najlepszy możliwy dołek to −16: wszystkie karty uprzątnięte bez odkrycia ani jednej karty z talii.",
        },
        {
          type: "p",
          text: "Każdy dołek ma też **par równy 3, 4 lub 5**: mniej więcej tyle punktów robi równy gracz na tym rozdaniu. Pokonaj go o jeden punkt, a gra nazwie to **Birdie**, o dwa: **Eagle**; jeden punkt ponad par to **Bogey**, dwa to **Double bogey**.",
        },
      ],
    },
    {
      heading: "Runda dziewięciu dołków",
      blocks: [
        {
          type: "p",
          text: "Runda to **dziewięć dołków**, każdy z innym rozdaniem. Pasek nad stołem pokazuje **Dołek** (1/9, 2/9…), jego **Par** i twój dotychczasowy wynik względem paru (E oznacza równo). **Karta wyników** pod stołem wypełnia się dołek po dołku: dołki poniżej paru są w kółku, powyżej paru w ramce, a na końcu widać twoją **Sumę**. Po każdym dołku naciśnij **Następny dołek**.",
        },
        {
          type: "ul",
          items: [
            "Skończ rundę **na pa­rze lub poniżej**, żeby ją wygrać. Wynik powyżej paru też liczy się jako ukończona runda.",
            "**Cofnij** cofa ruchy w trakcie dołka. Jeśli na dołku skończą ci się ruchy, nadal możesz cofnąć i spróbować inaczej; dołek, który uprzątnąłeś, jest zapisany.",
            "**Nowa runda** rozdaje dziewięć nowych dołków.",
          ],
        },
      ],
    },
    {
      heading: "Poziomy, dołek dnia i Naucz mnie",
      blocks: [
        {
          type: "table",
          head: ["Tryb", "Zasada króla", "Rozdania"],
          rows: [
            ["Łatwy", "Króle i asy się zawijają", "Najżyczliwsze rozdania; pasujące karty się podświetlają"],
            ["Średni", "Dama może leżeć na królu", "Każde rozdanie, które solver potrafi uprzątnąć"],
            ["Trudny", "Nic na króla", "Trudniejsze rozdania, par 4 lub 5"],
            ["Codziennie", "Jak Średni", "Jeden dołek, taki sam dla wszystkich każdego dnia"],
          ],
        },
        {
          type: "p",
          text: "Mnóstwo losowych rozdań Golfa w ogóle nie da się uprzątnąć. Każde rozdanie w GameLake zostało **sprawdzone przez solver** według zasad swojego poziomu, więc zawsze da się zagrać wszystkie 35 kart. **Dołek dnia** liczy się jako ukończony dopiero, gdy uprzątniesz każdą kartę; jeśli ci się nie uda, spróbuj dołka jeszcze raz albo cofnij kilka ruchów.",
        },
        {
          type: "p",
          text: "Utknąłeś? Naciśnij **Naucz mnie**. Hops pyta solver o ruch, po którym stół nadal da się uprzątnąć, podświetla go i w jednym zdaniu mówi dlaczego, na przykład że zaczyna dłuższą serię albo odsłania przydatną kartę. Jeśli uprzątnięcie wszystkiego nie jest już możliwe, pokazuje ruch, po którym zostaje najmniej kart.",
        },
      ],
    },
    {
      heading: "Pierwszy dołek krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "Spójrz na wierzchnią kartę stosu i znajdź wszystkie dolne karty o jedną wyższe lub niższe.",
            "Zanim stukniesz, sprawdź każdy wybór o kilka kart do przodu: który pozwoli utrzymać dłuższą serię?",
            "Graj serię, aż nic nie będzie pasować.",
            "Odkryj jedną kartę z talii i rozejrzyj się jeszcze raz.",
            "Powtarzaj, aż kolumny będą puste albo talia się skończy, potem naciśnij **Następny dołek**.",
          ],
        },
        {
          type: "p",
          text: "Chcesz więcej? [Poradnik ze strategią do pasjansa Golf](/pl/poradniki/pasjans-golf-strategia/) pokazuje, jak planować długie serie i kiedy odkrywać talię. Jeśli lubisz takie gry, [Pasjans TriPeaks](/pl/poradniki/pasjans-tripeaks-zasady/) opiera się na tej samej zasadzie „oczko w górę, oczko w dół”, tylko na trzech szczytach, a [Pasjans Piramida](/pl/poradniki/pasjans-piramida-zasady/) łączy karty, które razem dają 13. Albo po prostu [zagraj w Pasjansa Golf](/pl/gry/pasjans-golf/) od razu.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak grać w pasjansa Golf?",
      "Rozłóż siedem kolumn po pięć odkrytych kart i odkryj jedną kartę z talii na stos. Dolną kartę dowolnej kolumny przekładaj na stos, gdy jest o jedną wyższa lub niższa od wierzchniej karty, bez względu na kolor. Gdy nic nie pasuje, odkryj nową kartę z talii. Uprzątnij kolumny, żeby zdobyć najlepszy wynik.",
    ],
    [
      "Jak liczy się punkty w pasjansie Golf?",
      "Im mniej, tym lepiej. Dołek daje jeden punkt za każdą kartę, która została w kolumnach. Jeśli uprzątniesz wszystkie, każda nieużyta karta z talii liczy się jako minus jeden. Runda w GameLake to dziewięć dołków, każdy z parem 3, 4 lub 5.",
    ],
    [
      "Czy w pasjansie Golf można położyć króla na asie?",
      "Tylko na poziomie Łatwy, gdzie króle i asy sąsiadują ze sobą. Na poziomie Średni (i w dołku dnia) nic się nie zawija, ale dama może leżeć na królu. Na poziomie Trudny na króla nie pasuje nic.",
    ],
    [
      "Czy w pasjansie Golf kolory mają znaczenie?",
      "Nie. Liczy się tylko wartość karty: każda ósemka pasuje do dowolnej siódemki lub dziewiątki.",
    ],
    [
      "Czy talię można przechodzić więcej niż raz?",
      "Nie. W Golfie każdą kartę z talii odkrywasz raz. Gdy talia jest pusta, a żadna dolna karta nie pasuje, dołek się kończy.",
    ],
    [
      "Czy każdą grę w pasjansa Golf da się wygrać?",
      "Nie każde losowe rozdanie, zwłaszcza przy surowych zasadach dla króla. Każde rozdanie w GameLake zostało sprawdzone przez solver według zasad swojego poziomu, więc da się uprzątnąć każdą kartę.",
    ],
  ],
  related: ["golf-solitaire-strategy", "how-to-play-tripeaks-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-solitaire"],
};

export default article;
