import type { TranslatedArticle, CardsDiagram } from "../types";

/** Klasyczne rozdanie nr 1, kolumna po kolumnie od ostatniej karty do pierwszej (sprawdzone silnikiem gry). */
const DEAL_1 = [
  ["J♦", "K♦", "2♠", "4♣", "3♠", "6♦", "6♠"],
  ["2♦", "K♣", "K♠", "5♣", "10♦", "8♠", "9♣"],
  ["9♥", "9♠", "9♦", "10♠", "4♠", "8♦", "2♥"],
  ["J♣", "5♠", "Q♦", "Q♥", "10♥", "Q♠", "6♥"],
  ["5♦", "A♦", "J♠", "4♥", "8♥", "6♣"],
  ["7♥", "Q♣", "A♠", "A♣", "2♣", "3♦"],
  ["7♣", "K♥", "A♥", "4♦", "J♥", "8♣"],
  ["5♥", "3♥", "3♣", "7♠", "7♦", "10♣"],
];

const table: Pick<CardsDiagram, "top" | "topLabels"> = {
  top: [
    {},
    {},
    {},
    {},
    { text: "♠" },
    { text: "♥" },
    { text: "♦" },
    { text: "♣" },
  ],
  topLabels: [
    { from: 0, to: 3, text: "Wolne pola" },
    { from: 4, to: 7, text: "Stosy końcowe" },
  ],
};

const article: TranslatedArticle = {
  source: "how-to-play-freecell",
  slug: "jak-grac-w-freecell",
  game: "freecell",
  title: "Jak grać w FreeCell: zasady krok po kroku",
  seoTitle: "Jak grać w FreeCell: zasady i rozkładanie | GameLake",
  description:
    "Zasady FreeCell dla początkujących: 52 karty odkryte w 8 kolumnach, 4 wolne pola, układanie w dół na przemian kolorami i zbieranie kolorów na stosach.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "FreeCell to pasjans, w którym wszystkie 52 karty rozkładasz **odkryte w ośmiu kolumnach**. Wygrywasz, gdy przeniesiesz każdą kartę na **cztery stosy końcowe**, po jednym na kolor, od asa do króla. W kolumnach układasz karty **w dół, na przemian kolorami**, a pojedyncze karty możesz odkładać na **cztery wolne pola**, gdy robisz porządek. Skoro nic nie jest zakryte, prawie każde rozdanie da się wygrać.",
  sections: [
    {
      heading: "Jak rozłożyć FreeCell",
      blocks: [
        {
          type: "ol",
          items: [
            "Weź jedną standardową talię 52 kart, bez jokerów, i dobrze ją przetasuj.",
            "Rozłóż wszystkie karty **odkryte** w **ośmiu kolumnach**, od lewej do prawej, po jednej karcie na kolumnę. Pierwsze cztery kolumny dostają **po 7 kart**, a ostatnie cztery **po 6**.",
            "Karty w kolumnach nakładaj tak, żeby każdą było widać.",
            "Nad kolumnami zostaw miejsce na **cztery wolne pola** (po lewej) i **cztery stosy końcowe** (po prawej). Na początku wszystkie są puste.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...table,
            columns: DEAL_1.map((up) => ({ up })),
            numbers: true,
          },
          alt: "Rozdanie FreeCell numer 1. Cztery puste wolne pola i cztery puste stosy końcowe nad ośmioma kolumnami odkrytych kart: cztery kolumny po siedem kart i cztery po sześć.",
          caption:
            "Klasyczne rozdanie nr 1: wszystkie karty odkryte, po 7 kart w kolumnach 1-4 i po 6 w kolumnach 5-8.",
        },
        {
          type: "p",
          text: "Wersje komputerowe numerują rozdania. Numeracja, którą zna większość graczy, pochodzi z FreeCella dołączanego do Windowsa od 1995 roku. GameLake używa tych samych numerów, więc rozdanie nr 1 jest tu dokładnie takie samo, jak to, w które mogłeś grać wtedy.",
        },
      ],
    },
    {
      heading: "Zasady gry",
      blocks: [
        {
          type: "table",
          head: ["Gdzie", "Co możesz zrobić"],
          rows: [
            [
              "Kolumny",
              "Przenieś ostatnią kartę kolumny na kartę **o jedną wyższą** i **w przeciwnym kolorze**: czarną siódemkę na czerwoną ósemkę.",
            ],
            [
              "Wolne pola",
              "Odłóż **dowolną jedną kartę** na puste wolne pole. Na każdym polu mieści się jedna karta i możesz ją wyłożyć z powrotem, gdy tylko gdzieś pasuje.",
            ],
            [
              "Puste kolumny",
              "Na pustą kolumnę możesz położyć **dowolną kartę**, nie tylko króla.",
            ],
            [
              "Stosy końcowe",
              "Każdy zaczynasz od asa swojego koloru i dokładasz karty tego samego koloru aż do króla. Zapełnij wszystkie cztery, żeby wygrać.",
            ],
          ],
          caption:
            "Ruszać można tylko ostatnią (dolną) kartę każdej kolumny oraz karty z wolnych pól.",
        },
        {
          type: "h3",
          text: "Przenoszenie kilku kart naraz",
        },
        {
          type: "p",
          text: "Ściśle rzecz biorąc, przenosisz jedną kartę naraz. Ale jeśli kolumna kończy się uporządkowanym ciągiem (np. 9♠ 8♥ 7♣), możesz przenieść go jednym ruchem, o ile masz dość wolnego miejsca, żeby zrobić to kartę po karcie. Większość wersji komputerowych, w tym GameLake, robi to za ciebie. Limit to **(wolne pola + 1) × 2 za każdą pustą kolumnę**:",
        },
        {
          type: "table",
          head: [
            "Puste wolne pola",
            "Brak pustej kolumny",
            "1 pusta kolumna",
            "2 puste kolumny",
          ],
          rows: [
            ["0", "1 karta", "2 karty", "4 karty"],
            ["1", "2 karty", "4 karty", "8 kart"],
            ["2", "3 karty", "6 kart", "12 kart"],
            ["3", "4 karty", "8 kart", "16 kart"],
            ["4", "5 kart", "10 kart", "20 kart"],
          ],
          caption:
            "Najdłuższy ciąg, jaki możesz przenieść na inną kartę. Gdy przenosisz ciąg na pustą kolumnę, ta kolumna nie liczy się jako pusta, więc limit spada o połowę.",
        },
      ],
    },
    {
      heading: "Pierwsze ruchy w rozdaniu nr 1",
      blocks: [
        {
          type: "p",
          text: "Spójrz na kolumnę 6: kończy się trójką karo i dwójką trefl, a tuż pod nimi leżą **dwa asy**. Dwa ruchy wystarczą, żeby oba odkopać:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...table,
            columns: DEAL_1.map((up) => ({ up })),
            ring: ["c5.2", "c5.3"],
            arrows: [
              ["c5", "t3"],
              ["c5.4", "t2"],
            ],
            numbers: true,
          },
          alt: "Znowu rozdanie numer 1. Strzałki przenoszą trójkę karo i dwójkę trefl z kolumny 6 na dwa wolne pola. As pik i as trefl pod nimi są zaznaczone limonkową obwódką.",
          caption:
            "3♦ i 2♣ idą na wolne pola, odsłaniając A♣ i leżącego pod nim A♠.",
        },
        {
          type: "ol",
          items: [
            "Odłóż **3♦** na wolne pole. Nic innego jeszcze jej nie przyjmie: potrzebna jest czarna czwórka, a obie są zakopane.",
            "Odłóż **2♣** na drugie wolne pole. Teraz **A♣** jest wolny i idzie na stos końcowy.",
            "Za nim na stos idzie **2♣** z wolnego pola, a potem także **A♠** leżący pod spodem.",
          ],
        },
        {
          type: "p",
          text: "Dwa ruchy, trzy karty na stosach i tylko jedno wolne pole nadal zajęte (3♦). W GameLake ostatnie trzy ruchy dzieją się same, bo karty, które nie mogą się już przydać na stole, trafiają na stosy automatycznie. Solver GameLake otwiera to rozdanie dokładnie tymi samymi dwoma ruchami.",
        },
      ],
    },
    {
      heading: "Skąd wziął się FreeCell",
      blocks: [
        {
          type: "p",
          text: "FreeCell wywodzi się ze starszego pasjansa o nazwie **Baker's Game**, w którym kolumny układa się według koloru, a nie na przemian kolorami. Paul Alfille zmienił tę zasadę i w 1978 roku napisał pierwszą wersję komputerową na systemie PLATO na Uniwersytecie Illinois. Gra zyskała światową sławę, gdy Microsoft dołączył ją do Windowsa.",
        },
      ],
    },
    {
      heading: "FreeCell w GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "**Poziomy:** Łatwy, Średni i Trudny korzystają ze zbioru klasycznych rozdań, które solver ocenił pod względem trudności. Rozdanie dnia jest na poziomie Średnim i tego samego dnia jest takie samo dla wszystkich.",
            "**Stuknij, żeby przenieść:** stuknij kartę, a trafi w najlepsze miejsce: na stos końcowy, jeśli może, potem na kolumnę, potem na pustą kolumnę, na końcu na wolne pole. Karty możesz też przeciągać.",
            "**Automatyczne zbieranie:** asy i dwójki lecą na stosy same, tak samo każda karta, gdy obie karty o jeden niższe w przeciwnym kolorze są już na stosach, bo nic nie mogłoby już jej potrzebować jako podkładu.",
            "**Cofnij i Naucz mnie:** możesz cofnąć do 60 ruchów albo poprosić Hopsa, żeby podświetlił dobry ruch i wyjaśnił, dlaczego jest dobry, np. którą niską kartę odkopuje.",
          ],
        },
        {
          type: "p",
          text: "Gdy zasady staną się jasne, [strategia FreeCell](/pl/poradniki/freecell-strategia/) pokaże, jak zaplanować całą partię. Dopiero zaczynasz z pasjansami karcianymi? [Jak grać w pasjansa](/pl/poradniki/jak-grac-w-pasjansa/) opisuje klasyczną grę.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak rozłożyć FreeCell?",
      "Przetasuj jedną talię i rozłóż wszystkie karty odkryte w ośmiu kolumnach: po 7 kart w pierwszych czterech i po 6 w ostatnich czterech. Nad kolumnami zostaw miejsce na cztery wolne pola i cztery stosy końcowe.",
    ],
    [
      "Do czego służą wolne pola?",
      "Na każdym wolnym polu może leżeć dowolna pojedyncza karta tak długo, jak chcesz. Dają ci miejsce na usuwanie kart z drogi, ale zapełniają się szybko, więc korzystaj z nich oszczędnie.",
    ],
    [
      "Czy w FreeCell można położyć dowolną kartę na pustej kolumnie?",
      "Tak. W przeciwieństwie do klasycznego pasjansa na pustą kolumnę możesz położyć dowolną kartę albo uporządkowany ciąg.",
    ],
    [
      "Ile kart można przenieść naraz we FreeCell?",
      "Tyle, ile dałoby się przenieść pojedynczo przy wolnym miejscu, które masz: (puste wolne pola + 1), podwojone za każdą pustą kolumnę. Przy 4 wolnych polach i bez pustej kolumny to 5 kart.",
    ],
    [
      "Czym FreeCell różni się od zwykłego pasjansa?",
      "We FreeCell wszystkie karty są odkryte od początku, nie ma talii do dobierania, a do dyspozycji masz cztery wolne pola. Klasyczny pasjans (Klondike) ukrywa większość kart zakrytych i dodaje talię do dobierania, więc więcej zależy od szczęścia.",
    ],
  ],
  related: [
    "freecell-strategy",
    "how-to-play-solitaire",
    "how-to-play-spider-solitaire",
  ],
};

export default article;
