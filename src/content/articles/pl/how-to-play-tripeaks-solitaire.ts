import type { TranslatedArticle } from "../types";

/** One of the three peaks: its top card, then 2, 3 and 4 cards (the last row is part of the bottom row of ten). */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "8c", "7s", "3d"]];
const AFTER = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "", "3d"]];

const article: TranslatedArticle = {
  source: "how-to-play-tripeaks-solitaire",
  slug: "pasjans-tripeaks-zasady",
  game: "tripeaks",
  title: "Pasjans TriPeaks: zasady gry i punktacja",
  seoTitle: "Pasjans TriPeaks: zasady gry i punktacja | GameLake",
  description:
    "Zasady pasjansa TriPeaks po ludzku: trzy szczyty, zakryte karty, o jeden wyżej lub niżej na stos, króle i asy, talia i punkty za serie.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W pasjansie TriPeaks **28 kart tworzy trzy nakładające się szczyty**, które zbierasz na jeden stos. Każdą odkrytą kartę, której nic nie zakrywa, możesz położyć na stos, gdy jest o **jeden stopień wyższa lub niższa** od wierzchniej karty stosu, niezależnie od koloru. Karta odkrywa się, gdy tylko przestanie być zakryta, a gdy nic nie pasuje, dobierasz kartę z talii. **Zbierz wszystkie trzy szczyty, żeby wygrać**; najwięcej punktów dają długie serie kart.",
  sections: [
    {
      heading: "Układ kart",
      blocks: [
        {
          type: "p",
          text: "TriPeaks gra się jedną talią 52 kart. **Układ 28 kart** składa się z czterech rzędów: **trzech wierzchołków szczytów**, potem **6** kart, potem **9**, wszystkie zakryte, a na końcu **dolnego rzędu z 10** odkrytych kart. Każda karta jest do połowy zakryta przez dwie karty pod nią, więc układ wygląda jak trzy góry stojące obok siebie i dzielące dolny rząd.",
        },
        {
          type: "p",
          text: "Pozostałe **24 karty** to talia. Jej pierwsza karta jest odkrywana i zaczyna **stos**, więc do dobrania zostaje 23.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", labels: ["Talia", "Stos"] },
          alt: "Jeden szczyt układu TriPeaks: król na samej górze, niżej dwie, trzy i cztery karty, zakryte karty są przyciemnione. Pod nim zakryta talia i dziewiątka trefl na stosie.",
          caption: "Jeden z trzech szczytów. Tylko dolny rząd jest na początku odkryty; przyciemnione karty w grze leżą zakryte, dopóki ich nie odsłonisz.",
        },
      ],
    },
    {
      heading: "Zagrywanie kart na stos",
      blocks: [
        {
          type: "p",
          text: "Kartę możesz zagrać, gdy jest **odkryta i nic jej nie przykrywa**. Kładziesz ją na stos, gdy jest **dokładnie o jeden stopień wyższa lub niższa** od wierzchniej karty: ósemka pasuje do siódemki i do dziewiątki. Kolory nie mają znaczenia. Stuknij kartę albo przeciągnij ją na stos; na poziomie **Łatwy** pasujące karty się podświetlają.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", ring: ["8c", "9c"], maxWidth: 300 },
              alt: "Szczyt z dziewiątką trefl na stosie. Ósemka trefl w dolnym rzędzie i dziewiątka trefl są otoczone limonkową obwódką.",
              caption: "Ósemka ♣ pasuje do dziewiątki ♣.",
            },
            {
              diagram: { kind: "pyramid", rows: AFTER, stock: 23, waste: "7s", ring: ["6d", "7s"], maxWidth: 300 },
              alt: "Ten sam szczyt po zagraniu ósemki trefl i siódemki pik. Oba miejsca w dolnym rzędzie są puste, a szóstka karo nad nimi jest odsłonięta i otoczona limonkową obwódką, tak samo jak siódemka pik na stosie.",
              caption: "Potem siódemka ♠ na ósemkę ♣. Szóstka ♦ jest teraz odsłonięta, odkrywa się i też pasuje.",
            },
          ],
        },
        {
          type: "p",
          text: "Zakryta karta **odkrywa się, gdy znikną obie karty, które ją zasłaniały**. Wcześniej jej nie widzisz, więc każda nowa karta to niespodzianka, która może przedłużyć twoją serię.",
        },
      ],
    },
    {
      heading: "Króle i asy",
      blocks: [
        {
          type: "table",
          head: ["Poziom", "Króle i asy", "Przykład"],
          rows: [
            ["Łatwy", "Sąsiadują (D–K–A–2)", "Król pasuje do asa i do damy"],
            ["Średni i Codziennie", "Sąsiadują (D–K–A–2)", "As pasuje do króla i do dwójki"],
            ["Trudny", "Nie sąsiadują", "Król pasuje tylko do damy, as tylko do dwójki"],
          ],
          caption: "W większości wersji TriPeaks stopnie zawijają się w kółko. Trudny poziom gra bez tego.",
        },
      ],
    },
    {
      heading: "Talia",
      blocks: [
        {
          type: "p",
          text: "Gdy nic nie pasuje, stuknij talię: jej wierzchnia karta trafia odkryta na stos i to na nią grasz dalej. Znaczek na talii pokazuje, ile kart zostało. Talię przechodzisz **tylko raz**. Dobranie karty kończy też twoją bieżącą serię, więc najpierw zagraj wszystko, co ma sens.",
        },
      ],
    },
    {
      heading: "Jak działa punktacja",
      blocks: [
        {
          type: "p",
          text: "Każda karta zagrana ze szczytów wydłuża twoją **serię**. Pierwsza karta serii daje **10** punktów, druga **20**, trzecia **30** i tak dalej, więc długie serie są warte znacznie więcej niż krótkie. Dobranie karty z talii zaczyna nową serię. Licznik **Seria** nad stołem pokazuje, jak długa jest twoja obecna seria.",
        },
        {
          type: "table",
          head: ["Długość serii", "Punkty za serię"],
          rows: [
            ["1 karta", "10"],
            ["3 karty", "60"],
            ["5 kart", "150"],
            ["10 kart", "550"],
          ],
          caption: "Jedna seria z 10 kart daje 550 punktów; dwie serie po 5 kart tylko 300.",
        },
        {
          type: "ul",
          items: [
            "**Wierzchołki szczytów**: po +150 za każdy i **+500** za ostatni, który kończy grę zwycięstwem.",
            "**Zapasowe karty z talii**: +25 za każdą kartę, która została w talii, gdy wygrywasz.",
            "**Tempo**: bonus czasowy, jeśli wygrasz w 4 minuty na poziomie Łatwy, w 6 na Średnim i w grze codziennej albo w 8 na Trudnym.",
            "**Poziom**: wynik jest podwajany na poziomie Średni i w grze codziennej, a potrajany na Trudnym.",
          ],
        },
        {
          type: "p",
          text: "Gwiazdki zależą od talii: wygraj z co najmniej 3 kartami w zapasie na dwie gwiazdki, z co najmniej 8 na trzy. Na ekranie końcowym zobaczysz też swoją **najdłuższą serię**.",
        },
      ],
    },
    {
      heading: "Wygrana, przegrana i Cofnij",
      blocks: [
        {
          type: "p",
          text: "Wygrywasz, gdy **zbierzesz wszystkie trzy szczyty**, czyli wszystkie 28 kart. Jeśli talia jest pusta i żadna odkryta karta nie pasuje, nie masz już ruchów. Nie każde losowe rozdanie TriPeaks da się rozwiązać, ale każde rozdanie w GameLake zostało **sprawdzone przez solver** według zasad swojego poziomu, więc zawsze można je wygrać. **Cofnij** wycofuje ruchy (razem z wynikiem i serią), a **Spróbuj jeszcze raz** zaczyna to samo rozdanie od nowa.",
        },
      ],
    },
    {
      heading: "Poziomy, gra codzienna i Naucz mnie",
      blocks: [
        {
          type: "table",
          head: ["Tryb", "Króle i asy", "Rozdania"],
          rows: [
            ["Łatwy", "Sąsiadują", "Najprzyjaźniejsze rozdania; pasujące karty się podświetlają"],
            ["Średni", "Sąsiadują", "Trudniejsze rozdania"],
            ["Trudny", "Nie sąsiadują", "Rozdania, które rzadko udaje się zebrać zwykłemu graczowi"],
            ["Codziennie", "Sąsiadują", "Jedno rozdanie dla wszystkich, każdego dnia to samo"],
          ],
        },
        {
          type: "p",
          text: "Utknąłeś? Naciśnij **Naucz mnie**. Hops pyta solver o ruch, po którym rozdanie nadal da się wygrać, podświetla go i w jednym zdaniu mówi, dlaczego, na przykład że odkrywa zakrytą kartę albo zaczyna długą serię. Nigdy nie zdradza zakrytych kart. Jeśli szczytów nie da się już zebrać, podpowie, żebyś cofnął kilka ruchów.",
        },
      ],
    },
    {
      heading: "Pierwsza gra krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "Spójrz na wierzchnią kartę stosu i znajdź wszystkie odkryte karty o jeden wyższe lub niższe.",
            "Wybieraj karty, które **odkrywają** zakrytą kartę.",
            "Przedłużaj serię, jak tylko się da; każda karta daje więcej punktów niż poprzednia.",
            "Gdy nic nie pasuje, odkryj jedną kartę z talii i zacznij nową serię.",
            "Graj tak długo, aż znikną wszystkie trzy wierzchołki szczytów.",
          ],
        },
        {
          type: "p",
          text: "O taktyce przeczytasz w [poradniku strategii do pasjansa TriPeaks](/pl/poradniki/pasjans-tripeaks-strategia/). [Pasjans Golf](/pl/poradniki/pasjans-golf-zasady/) gra się według tej samej zasady o jeden wyżej lub niżej, tyle że w rundzie na dziewięć dołków, a [Pasjans Pająk](/pl/poradniki/jak-grac-w-pasjansa-pajaka/) i [Pasjans Piramida](/pl/poradniki/pasjans-piramida-zasady/) to dobre kolejne kroki. Albo od razu [zagraj w pasjansa TriPeaks](/pl/gry/pasjans-tripeaks/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak grać w pasjansa TriPeaks?",
      "Odkrytą kartę, której nic nie zakrywa, zagrywasz na stos, gdy jest o jeden stopień wyższa lub niższa od wierzchniej karty, niezależnie od koloru. Karty odkrywają się, gdy przestają być zakryte. Gdy nic nie pasuje, dobierasz kartę z talii. Zbierz wszystkie trzy szczyty, żeby wygrać.",
    ],
    [
      "Ile kart jest w każdym rzędzie TriPeaks?",
      "Trzy wierzchołki szczytów, potem 6, potem 9, a na końcu dolny rząd z 10 kart: razem 28 kart. Tylko dolny rząd jest na początku odkryty. Pozostałe 24 karty to talia.",
    ],
    [
      "Czy w TriPeaks król pasuje do asa?",
      "Na poziomach Łatwy, Średni i w grze codziennej tak: króle i asy sąsiadują, więc król pasuje do asa i do damy. Na poziomie Trudny stopnie się nie zawijają.",
    ],
    [
      "Jak działa punktacja w TriPeaks?",
      "Każda karta w serii daje o 10 punktów więcej niż poprzednia (10, 20, 30…), a dobranie z talii zaczyna nową serię. Wierzchołki szczytów dodają po 150 (ostatni 500), zapasowe karty z talii po 25, a szybka wygrana daje bonus czasowy.",
    ],
    [
      "Kto wymyślił TriPeaks?",
      "TriPeaks stworzył Robert Hogue w 1989 roku. To bliski krewny starszego pasjansa Golf, rozgrywany na trzech szczytach zamiast siedmiu kolumn.",
    ],
  ],
  related: ["tripeaks-solitaire-strategy", "how-to-play-golf-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-spider-solitaire"],
};

export default article;
