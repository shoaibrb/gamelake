import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-spider-solitaire",
  slug: "jak-grac-w-pasjansa-pajaka",
  game: "spider",
  title: "Jak grać w Pasjansa Pająka: zasady i rozkładanie kart",
  seoTitle: "Jak grać w Pasjansa Pająka: zasady i rozkład | GameLake",
  description:
    "Zasady Pasjansa Pająka i rozkład kart: dwie talie, dziesięć kolumn, 1, 2 lub 4 kolory. Jak rozdawać, układać, przenosić sekwencje i wygrać, z rysunkami.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Pasjans Pająk rozgrywa się **dwiema taliami** (104 karty). Rozdaj **54 karty na dziesięć kolumn**: po sześć w pierwszych czterech i po pięć w pozostałych sześciu, a odkryta ma być tylko wierzchnia karta. Pozostałe **50** tworzy talon. Układasz malejąco, na dowolnym kolorze, ale razem przenosisz tylko **sekwencje w jednym kolorze**. Pełna sekwencja **od króla do asa w jednym kolorze** znika ze stołu, a wygrywasz, gdy zbierzesz wszystkie osiem.",
  sections: [
    {
      heading: "Czego potrzebujesz",
      blocks: [
        {
          type: "p",
          text: "Do Pająka potrzebne są dwie standardowe talie po 52 karty, potasowane razem, bez jokerów. Gra ma trzy wersje, nazwane od liczby kolorów:",
        },
        {
          type: "ul",
          items: [
            "**1 kolor:** wszystkie 104 karty to piki (osiem kompletów od asa do króla). Najłatwiejsza wersja.",
            "**2 kolory:** piki i kiery, po cztery komplety każdego.",
            "**4 kolory:** dwie pełne talie, po dwa komplety każdego koloru. Klasyk i znacznie trudniejsza wersja.",
          ],
        },
        {
          type: "p",
          text: "Prawdziwymi kartami gra się prawie zawsze w 4 kolory, bo pozostałe wersje wymagają ośmiu kompletów pików. Na ekranie możesz wybrać dowolną: w GameLake **Łatwy** to 1 kolor, **Średni** to 2 kolory, a **Trudny** to 4 kolory.",
        },
      ],
    },
    {
      heading: "Jak rozłożyć Pasjansa Pająka",
      blocks: [
        {
          type: "ol",
          items: [
            "Dobrze potasuj obie talie razem.",
            "Rozdaj **dziesięć kolumn** od lewej do prawej, wszystkie zakryte, obchodząc rząd raz za razem, aż rozdasz **54 karty**. W pierwszych czterech kolumnach będzie po **6 kart**, w pozostałych sześciu po **5**.",
            "Odkryj **wierzchnią kartę** w każdej kolumnie.",
            "Pozostałe **50 kart** połóż zakryte jako talon. Rozdasz je w **pięciu rundach po dziesięć**, po jednej karcie na każdą kolumnę.",
            "Zostaw miejsce na ukończone sekwencje. Nie ma stosów, na których buduje się od asa w górę: skompletowane sekwencje od króla do asa po prostu znikają ze stołu.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 50 }],
            topLabels: [
              { from: 0, to: 3, text: "Talon: 50 kart = 5 rozdań po 10" },
            ],
            columns: [
              { down: 5, up: ["Q♠"] },
              { down: 5, up: ["8♠"] },
              { down: 5, up: ["6♠"] },
              { down: 5, up: ["Q♠"] },
              { down: 4, up: ["J♠"] },
              { down: 4, up: ["7♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["10♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["5♠"] },
            ],
            numbers: true,
          },
          alt: "Rozkład Pasjansa Pająka: talon z 50 kartami w lewym górnym rogu i dziesięć kolumn poniżej. Kolumny od 1 do 4 mają po pięć kart zakrytych i jedną odkrytą, kolumny od 6 do 10 po cztery zakryte i jedną odkrytą. Odkryte karty to Q, 8, 6, Q, J, 7, 4, 10, 4 i 5 pik.",
          caption:
            "Prawdziwy rozkład na 1 kolor z GameLake: po 6 kart w pierwszych czterech kolumnach, po 5 w pozostałych, razem 54.",
        },
        {
          type: "tip",
          text: "Szybki test: 4 × 6 + 6 × 5 = 54 karty na stole i 104 − 54 = 50 w talonie. Jeśli w talonie jest inna liczba, w którejś kolumnie brakuje karty.",
        },
      ],
    },
    {
      heading: "Zasady gry",
      blocks: [
        {
          type: "h3",
          text: "Układanie w dół",
        },
        {
          type: "p",
          text: "Odkrytą kartę możesz położyć na dowolnej karcie **o jedną rangę wyższej**, bez względu na kolor czy barwę: siódemkę kier na ósemce pik jak najbardziej. Na asa nic się nie kładzie, a króla można położyć tylko w pustej kolumnie.",
        },
        {
          type: "h3",
          text: "Przenoszenie sekwencji: tylko w jednym kolorze",
        },
        {
          type: "p",
          text: "To zasada, która odróżnia Pająka od innych pasjansów. Możesz podnieść kilka kart i przenieść je naraz, ale **tylko jeśli to sekwencja w jednym kolorze**, jak 8♠ 7♠ 6♠. Mieszana sekwencja, np. 9♥ 8♠, może leżeć w kolumnie, ale nie da się jej przenieść razem: najpierw musisz ruszyć 8♠.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 2, up: ["10♠", "9♥", "8♠", "7♠"] },
              { down: 3, up: ["9♠"] },
            ],
            ring: ["c0.2-"],
            warn: ["c0.1"],
            arrows: [["c0.2", "c1+"]],
            note: "8♠ 7♠ przenosisz razem; 9♥ przerywa sekwencję",
          },
          alt: "W kolumnie 1 leżą dwie karty zakryte, a na nich 10♠, 9♥, 8♠ i 7♠. 8♠ i 7♠ są otoczone limonkową obwódką, a strzałka przenosi je na 9♠ w kolumnie 2. 9♥ ma pomarańczową obwódkę.",
          caption:
            "8♠ 7♠ są w jednym kolorze, więc jako para przejdą na 9♠. 9♥ ma inny kolor, więc nie może jechać razem z nimi.",
        },
        {
          type: "h3",
          text: "Odkrywanie kart i puste kolumny",
        },
        {
          type: "p",
          text: "Gdy zabierzesz z kolumny ostatnią odkrytą kartę, zakryta karta pod nią zostanie odwrócona. Gdy kolumna jest całkiem pusta, możesz w niej położyć **dowolną** kartę lub sekwencję w jednym kolorze, nie tylko króla jak w klasycznym pasjansie. Puste kolumny to najcenniejsza rzecz w tej grze.",
        },
        {
          type: "h3",
          text: "Rozdawanie z talonu",
        },
        {
          type: "p",
          text: "Gdy skończą ci się sensowne ruchy, rozdaj dziesięć kart z talonu, **po jednej odkrytej na każdą kolumnę**. Nie rozdasz, jeśli któraś kolumna jest pusta, więc najpierw wypełnij luki. (Jedyny wyjątek w GameLake to sam koniec gry, gdy na stole zostało mniej niż dziesięć kart.) Pięć rozdań i talon się kończy.",
        },
        {
          type: "h3",
          text: "Kompletowanie sekwencji",
        },
        {
          type: "p",
          text: "Gdy tylko kolumna kończy się **wszystkimi trzynastoma kartami jednego koloru, od króla do asa**, ta sekwencja znika ze stołu. W GameLake odlatuje sama. Zrób to osiem razy (8 × 13 = 104 karty) i wygrywasz.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                down: 1,
                up: ["K♥", "Q♥", "J♥", "10♥", "9♥", "8♥", "7♥", "6♥"],
              },
              { down: 2, up: ["5♥", "4♥", "3♥", "2♥", "A♥"] },
            ],
            ring: ["c0.0-"],
            arrows: [["c1.0", "c0+"]],
            note: "Od K do A w jednym kolorze: sekwencja znika ze stołu",
          },
          alt: "Kolumna 1 zawiera sekwencję kierów od króla do szóstki, pod którą leży jedna karta zakryta. Kolumna 2 zawiera 5, 4, 3, 2 i asa kier, a strzałka przenosi je na szóstkę kier.",
          caption:
            "Przeniesienie 5♥ do A♥ na 6♥ kompletuje sekwencję od króla do asa kier, więc wszystkie trzynaście kart znika, a zakryta karta zostaje odwrócona.",
        },
      ],
    },
    {
      heading: "1, 2 czy 4 kolory: w którą wersję grać?",
      blocks: [
        {
          type: "table",
          head: ["Kolory", "W GameLake", "Jaka to gra"],
          rows: [
            [
              "1 kolor",
              "Łatwy",
              "Każda sekwencja jest w jednym kolorze, więc każdą da się przenieść. Najlepsze miejsce, żeby poznać ruchy.",
            ],
            [
              "2 kolory",
              "Średni i Łamigłówka dnia",
              "Żeby przenosić długie sekwencje, musisz trzymać piki i kiery osobno. Wersja, która większości graczy daje najwięcej frajdy.",
            ],
            [
              "4 kolory",
              "Trudny",
              "Długie sekwencje w jednym kolorze zdarzają się rzadko, więc ogromne znaczenie mają puste kolumny i Cofnij. Wiele rozdań przegrywa się nawet przy ostrożnej grze.",
            ],
          ],
        },
        {
          type: "p",
          text: "W Pająka gra się prawdziwymi kartami co najmniej od połowy XX wieku, a ogromną popularność zyskał, gdy Microsoft dołączył go do Windowsa (po raz pierwszy w pakiecie Plus! 98), z tymi samymi poziomami 1, 2 i 4 kolorów. Jeśli dopiero zaczynasz, graj w 1 kolor: zasady są te same, tylko jest mniej do rozplątywania.",
        },
      ],
    },
    {
      heading: "Jak kończy się gra",
      blocks: [
        {
          type: "ul",
          items: [
            "**Wygrywasz**, gdy wszystkie osiem sekwencji zniknie ze stołu.",
            "**Utkniesz**, gdy talon jest pusty i żaden ruch nie pomaga. Przy prawdziwych kartach to koniec; w GameLake możesz cofnąć do 40 ruchów i spróbować innego wariantu.",
          ],
        },
        {
          type: "p",
          text: "W GameLake dotknij karty, żeby wysłać ją w najlepsze miejsce (najpierw na kartę w tym samym kolorze), albo ją przeciągnij. Tryb **Naucz mnie** pokazuje dobry ruch z Hopsem i tłumaczy, dlaczego jest dobry, np. że odkrywa ukrytą kartę albo opróżnia kolumnę. Gdy znasz już zasady, przeczytaj [strategię w Pasjansie Pająk](/pl/poradniki/pasjans-pajak-jak-wygrac/), żeby wygrywać częściej.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak rozłożyć Pasjansa Pająka?",
      "Potasuj razem dwie talie i rozdaj 54 karty na dziesięć kolumn: po 6 kart w pierwszych czterech, po 5 w pozostałych sześciu. Odkryj wierzchnią kartę w każdej kolumnie, a pozostałe 50 kart zostaw jako talon, który rozdasz po dziesięć naraz.",
    ],
    [
      "Czy w Pasjansie Pająk można przenosić każdą sekwencję?",
      "Nie. Dowolną kartę możesz położyć na karcie o jedną rangę wyższej, ale razem przenosi się tylko sekwencje w jednym kolorze. Sekwencje z mieszanych kolorów trzeba rozbierać po jednej karcie.",
    ],
    [
      "Co można położyć w pustej kolumnie w Pająku?",
      "Dowolną kartę lub sekwencję w jednym kolorze. W przeciwieństwie do klasycznego pasjansa nie musi to być król.",
    ],
    [
      "Dlaczego nie mogę rozdać nowych kart w Pasjansie Pająk?",
      "Przed rozdaniem w każdej kolumnie musi leżeć co najmniej jedna karta. Najpierw przenieś kartę lub sekwencję do pustej kolumny, a potem rozdaj.",
    ],
    [
      "Czy Pasjans Pająk jest trudniejszy od zwykłego pasjansa?",
      "W wersji na 1 kolor często jest łatwiejszy. Na 2 lub 4 kolory jest trudniejszy, bo razem przenosi się tylko sekwencje w jednym kolorze, a nie wiesz, co przyniosą kolejne pięć rozdań.",
    ],
  ],
  related: [
    "spider-solitaire-strategy",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
