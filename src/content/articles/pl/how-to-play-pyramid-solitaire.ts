import type { TranslatedArticle } from "../types";

const PYRAMID = [
  ["Kh"],
  ["4c", "9s"],
  ["Qd", "7c", "2h"],
  ["5s", "Jd", "8h", "3c"],
  ["10s", "6d", "Ac", "9h", "Ks"],
  ["2s", "7h", "4d", "Qc", "10h", "6c"],
  ["8d", "5c", "Jh", "3d", "9c", "Ah", "Qs"],
];

const article: TranslatedArticle = {
  source: "how-to-play-pyramid-solitaire",
  slug: "pasjans-piramida-zasady",
  game: "pyramid",
  title: "Pasjans Piramida: zasady gry krok po kroku",
  seoTitle: "Pasjans Piramida: zasady gry krok po kroku | GameLake",
  description:
    "Zasady pasjansa Piramida prostym językiem: układ 28 kart, pary dające 13, króle, talia i stos odrzuconych, rozdania od nowa oraz jak wygrać.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W pasjansie Piramida układasz **28 kart odkrytych w piramidę z siedmiu rzędów** i usuwasz je, zbierając **pary odkrytych kart, które razem dają 13**. As liczy się jako 1, walet jako 11, a dama jako 12, więc pary to as + dama, 2 + walet, 3 + 10, 4 + 9, 5 + 8 oraz 6 + 7, a **króla (13) zbierasz samego**. Pozostałe 24 karty tworzą talię, z której odkrywasz po jednej karcie, szukając nowych par. Wygrywasz, gdy zbierzesz wszystkie 28 kart z piramidy.",
  sections: [
    {
      heading: "Jak układa się piramidę",
      blocks: [
        {
          type: "p",
          text: "Do gry potrzebujesz jednej talii 52 kart. Rozdaj **jedną kartę w górnym rzędzie, dwie w kolejnym, potem trzy** i tak dalej, aż do **siedmiu kart w dolnym rzędzie**: razem 28 kart, wszystkie odkryte. Każdy rząd zachodzi na ten nad nim, więc każda karta jest do połowy przykryta przez dwie karty z rzędu niżej. Pozostałe **24 karty** połóż **zakryte** jako talię.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 24,
            labels: ["Talia", "Odrzucone"],
          },
          alt: "Rozdanie w pasjansie Piramida: siedem rzędów odkrytych kart, od jednego króla na górze do siedmiu kart na dole, przy czym zakryte karty są przyciemnione. Pod piramidą zakryta talia i pusty stos odrzuconych.",
          caption: "Rozdanie: 28 kart w siedmiu rzędach. Na początku odkryty jest tylko dolny rząd (jasne karty); przyciemnione karty są zakryte.",
        },
      ],
    },
    {
      heading: "Wartości kart i pary dające 13",
      blocks: [
        {
          type: "table",
          head: ["Karta", "Wartość", "Pasuje do"],
          rows: [
            ["As", "1", "Dama"],
            ["2", "2", "Walet"],
            ["3", "3", "10"],
            ["4", "4", "9"],
            ["5", "5", "8"],
            ["6", "6", "7"],
            ["Król", "13", "Zbierasz sam"],
          ],
          caption: "Kolory nie mają znaczenia: każda piątka pasuje do każdej ósemki.",
        },
        {
          type: "tip",
          text: "Prosty sposób, żeby to zapamiętać: partner każdej karty to 13 minus jej wartość. A król nie potrzebuje nikogo.",
        },
      ],
    },
    {
      heading: "Z których kart możesz korzystać?",
      blocks: [
        {
          type: "p",
          text: "Karta w piramidzie jest **odkryta** (można nią grać), gdy nie leży na niej żadna inna, czyli gdy obie karty z niższego rzędu, które ją przykrywają, zostały już zebrane. Na początku odkrytych jest tylko siedem kart z dolnego rzędu. Każda zebrana para może odkryć kolejną kartę lub dwie nad nią.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 23,
            waste: "2c",
            labels: ["Talia", "Odrzucone"],
            ring: ["8d", "5c", "Ah", "Qs", "Jh", "2c"],
            pairs: [
              ["8d", "5c"],
              ["Ah", "Qs"],
              ["Jh", "2c"],
            ],
          },
          alt: "Ta sama piramida z trzema parami połączonymi przerywanymi zielonymi liniami: ósemka i piątka po lewej na dole, as i dama po prawej na dole oraz walet kier z dolnego rzędu razem z dwójką trefl ze stosu odrzuconych.",
          caption: "Trzy gotowe pary: 8 + 5, as + dama oraz walet z dwójką, którą właśnie odkryto na stosie odrzuconych.",
        },
      ],
    },
    {
      heading: "Talia i stos odrzuconych",
      blocks: [
        {
          type: "p",
          text: "Gdy potrzebujesz nowej karty, odkryj wierzchnią kartę z talii i połóż ją na **stosie odrzuconych**. Wierzchnia karta tego stosu jest zawsze dostępna: zestaw ją z odkrytą kartą z piramidy albo zbierz samą, jeśli to król.",
        },
        {
          type: "p",
          text: "Gdy talia się skończy, możesz odwrócić stos odrzuconych i zrobić z niego nową talię, a potem przejść ją jeszcze raz. Ile razy, zależy od zasad: w klasycznej Piramidzie często wolno to zrobić tylko raz lub dwa razy. W GameLake na poziomie **Łatwym** możesz przechodzić talię bez ograniczeń, na **Średnim** i w grze **Codziennie** masz dwa dodatkowe przejścia, a na **Trudnym** jedno.",
        },
      ],
    },
    {
      heading: "Jak wygrać",
      blocks: [
        {
          type: "p",
          text: "Wygrywasz, gdy **wszystkie 28 kart z piramidy znikną**. Karty, które zostały w talii lub na stosie odrzuconych, nie mają znaczenia. Jeśli skończą ci się przejścia przez talię, a w piramidzie nadal stoją karty, przegrywasz.",
        },
        {
          type: "p",
          text: "Wiele losowych rozdań Piramidy w ogóle nie da się wygrać, dlatego ta gra ma opinię trudnej. Każde rozdanie w GameLake **sprawdził solver** według zasad danego poziomu, więc każde da się rozwiązać przy dobrych ruchach.",
        },
      ],
    },
    {
      heading: "Pierwsza partia krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "Zbierz wszystkie odkryte **króle**. Nic cię to nie kosztuje.",
            "Przejrzyj dolny rząd w poszukiwaniu **par w samej piramidzie**: to najcenniejsze ruchy.",
            "Odkryj kartę z talii. Jeśli pasuje do odkrytej karty, zbierz parę; jeśli nie, odkrywaj dalej.",
            "Po każdej parze sprawdź, co się **odkryło**: nowa karta może pasować do czegoś, co już jest wolne.",
            "Gdy talia się skończy, odwróć stos odrzuconych i graj dalej, o ile pozwalają na to przejścia.",
          ],
        },
        {
          type: "p",
          text: "Chcesz poznać taktykę? Nasz [poradnik strategii do pasjansa Piramida](/pl/poradniki/pasjans-piramida-strategia/) podpowiada, którą parę zebrać najpierw i jak nie zablokować sobie gry. Możesz też od razu [zagrać w pasjansa Piramida](/pl/gry/pasjans-piramida/) i kliknąć **Naucz mnie**, gdy utkniesz.",
        },
      ],
    },
  ],
  faq: [
    [
      "Co daje 13 w pasjansie Piramida?",
      "As + dama, 2 + walet, 3 + 10, 4 + 9, 5 + 8 oraz 6 + 7. Król ma wartość 13 sam w sobie i zbierasz go osobno.",
    ],
    [
      "Ile kart jest w piramidzie?",
      "28, ułożonych w siedmiu rzędach, od jednej karty na górze do siedmiu na dole. Pozostałe 24 karty tworzą talię.",
    ],
    [
      "Czy można zestawić kartę z tą, którą przykrywa?",
      "Nie. Obie karty muszą być odkryte w tym samym momencie, a karta jest odkryta dopiero wtedy, gdy obie karty pod nią zostały zebrane.",
    ],
    [
      "Ile razy można przejść talię w pasjansie Piramida?",
      "To zależy od zasad. W klasycznych wersjach wolno przejść talię od jednego do trzech razy. W GameLake poziom Łatwy nie ma limitu, Średni i gra Codziennie dają dwa dodatkowe przejścia, a Trudny jedno.",
    ],
    [
      "Czy pasjansa Piramida trudno wygrać?",
      "Przy losowych rozdaniach większości partii nie da się wygrać. GameLake rozdaje tylko takie gry, które solver uznał za możliwe do rozwiązania, więc każda partia jest wygrywalna.",
    ],
  ],
  related: ["pyramid-solitaire-strategy", "how-to-play-solitaire", "how-to-win-solitaire", "how-to-play-freecell"],
};

export default article;
