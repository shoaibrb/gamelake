import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mahjong-solitaire-strategy",
  slug: "mahjong-strategia",
  game: "mahjong",
  title: "Strategia w Mahjongu: jak oczyścić planszę",
  seoTitle: "Mahjong strategia: jak oczyścić planszę | GameLake",
  description:
    "Oczyść więcej plansz w Mahjongu: zwalniaj wysokie stosy i długie rzędy, wybieraj właściwe dwa z trzech kamieni i oszczędzaj tasowanie.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby oczyścić planszę w Mahjongu, wybieraj pary według tego, **co odsłaniają**, a nie tylko według tego, że pasują. Najpierw zabieraj kamienie leżące **na szczycie stosów** i na **końcach długich rzędów**. Gdy wolne są trzy takie same kamienie, zabierz te dwa, które odsłonią najwięcej, a kamień, który leży **na swoim bliźniaku**, zabieraj zawsze. Pamiętaj, co już zniknęło, a tasowanie zostaw na moment, gdy naprawdę utkniesz.",
  sections: [
    {
      heading: "Dlaczego plansze się blokują",
      blocks: [
        {
          type: "p",
          text: "Łączenie pierwszej pary, jaką zobaczysz, wydaje się produktywne, ale właśnie tak większość plansz kończy się brakiem ruchów. Plansza się blokuje, gdy kamienie, których potrzebujesz, leżą **pod albo obok** kamieni, których nie możesz zabrać. Każda para, którą zabierzesz, albo odsłania nowe kamienie, albo nie, a cała sztuka Mahjonga polega głównie na odróżnianiu jednego od drugiego. (Dopiero zaczynasz? Zacznij od [zasad Mahjonga](/pl/poradniki/jak-grac-w-mahjong/).)",
        },
      ],
    },
    {
      heading: "Strategie",
      blocks: [
        {
          type: "h3",
          text: "1. Przed każdą parą obejrzyj całą planszę",
        },
        {
          type: "p",
          text: "Poświęć chwilę, żeby znaleźć **wszystkie** wolne pary, a nie tylko pierwszą. Często są trzy albo cztery możliwości i nie wszystkie są równie dobre. Czas poświęcony na rozglądanie się łatwo odzyskasz, bo nie utkniesz.",
        },
        {
          type: "h3",
          text: "2. Najpierw zwalniaj wysokie stosy i długie rzędy",
        },
        {
          type: "p",
          text: "Kamienie ze środka długiego rzędu są zablokowane, dopóki rząd nie zostanie rozebrany od końca, a kamienie na dole stosu czekają, aż zniknie wszystko, co leży nad nimi. Kamień na szczycie stosu albo na końcu długiego rzędu **blokuje** więc więcej kamieni niż kamień na końcu krótkiego rzędu. Zabieraj je w pierwszej kolejności.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 K1 K2 K3 K4 K5 F2", "F4 L9 . . . . ."],
              ["F1 . . . . . .", ". . . . . . ."],
            ],
            pick: ["0,0,1", "6,0,0"],
            warn: ["0,1,0"],
          },
          alt: "Długi rząd siedmiu kamieni z kwiatem leżącym na jego pierwszym kamieniu, kwiatem na prawym końcu rzędu oraz krótki rząd poniżej, zaczynający się trzecim kwiatem. Kwiat na górze i kwiat na końcu długiego rzędu są otoczone limonkową obwódką, a kwiat w krótkim rzędzie pomarańczową.",
          caption:
            "Wolne są trzy kwiaty. Limonkowa para odsłania dwa kamienie (znak 1 pod górnym kwiatem i bambus 5 na końcu rzędu). Pomarańczowy nie odsłania nic, więc zostaw go dla czwartego kwiatu.",
        },
        {
          type: "h3",
          text: "3. Gdy wolne są trzy, wybierz właściwe dwa",
        },
        {
          type: "p",
          text: "Gdy wolne są trzy kamienie jednego rodzaju, czwarty wciąż leży gdzieś pod spodem. Zabierz te dwa, których zdjęcie odsłoni najwięcej, a trzeci zostaw w oczekiwaniu na ostatniego bliźniaka. Gdy wolne są **wszystkie cztery**, nie ma to znaczenia: zabierz obie pary.",
        },
        {
          type: "h3",
          text: "4. Nigdy nie zostawiaj kamienia na jego bliźniaku",
        },
        {
          type: "p",
          text: "To klasyczna pułapka. Jeśli kamień leży na swoim bliźniaku, ten pod spodem odsłoni się dopiero po zabraniu górnego. Połącz górny kamień **od razu**, dopóki jest jeszcze inny wolny bliźniak, z którym możesz go sparować. Jeśli najpierw zabierzesz te dwa pozostałe, ostatnie dwa nigdy się nie spotkają.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                warn: ["0,0,0", "2,1,0"],
              },
              alt: "Sześć kamieni w dwóch rzędach, z bambusem 5 leżącym na innym bambusie 5 po prawej stronie górnego rzędu. Dwa inne wolne bambusy 5, na lewym końcu górnego rzędu i na prawym końcu dolnego rzędu, są otoczone pomarańczową obwódką.",
              caption:
                "Pułapka: połącz te dwa, a górny bambus 5 zostanie na swoim jedynym bliźniaku.",
            },
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                pick: ["2,0,1", "0,0,0"],
              },
              alt: "Te same kamienie, z bambusem 5 na szczycie stosu i bambusem 5 na lewym końcu górnego rzędu otoczonymi limonkową obwódką.",
              caption:
                "Dobrze: zabierz górnego bambusa 5 od razu. Ten pod nim odsłoni się dla ostatniego bliźniaka.",
            },
          ],
        },
        {
          type: "h3",
          text: "5. Pilnuj, co już zniknęło",
        },
        {
          type: "p",
          text: "Na poziomie Trudny każdy kamień ma dokładnie cztery egzemplarze. Gdy znikną dwa znaki 7, pozostałe dwa to pewna para, gdy tylko oba są wolne, i możesz je zabrać w dowolnym momencie. To samo dotyczy każdego rodzaju, w którym wszystkie pozostałe kamienie są wolne: łączenie ich nigdy nie zaszkodzi. Na poziomach Łatwy i Średni używana jest tylko część zestawu, więc dany rodzaj może mieć tylko dwa kamienie.",
        },
        {
          type: "h3",
          text: "6. Nie spiesz się z łatwymi parami na brzegu",
        },
        {
          type: "p",
          text: "Dwa wolne kamienie na końcach krótkich rzędów będą wolne także później. Jeśli niczego nie odsłaniają, nie ma pośpiechu. Zabranie ich za wcześnie może nawet je zmarnować, bo jeden z nich mógł być jedynym partnerem dla kamienia, który za chwilę odkopiesz.",
        },
        {
          type: "h3",
          text: "7. Oszczędzaj tasowanie i korzystaj z cofania",
        },
        {
          type: "p",
          text: "Gdy nie zostaje żadna wolna para, tasowanie miesza pozostałe kamienie w planszę, którą nadal da się oczyścić. W GameLake kosztuje to 50 punktów i trzecią gwiazdkę, więc zanim potasujesz, spróbuj **Cofnij** (do 40 par wstecz, 10 punktów za każde): często jeden inny wybór kilka par wcześniej całkiem omija ślepy zaułek.",
        },
        {
          type: "h3",
          text: "8. Szybkość na końcu",
        },
        {
          type: "p",
          text: "Pary zabrane w odstępie do czterech sekund budują kombo warte do pięciokrotności punktów. Ale szybka błędna para kosztuje więcej niż powolna dobra. Zaplanuj kilka par naprzód, a potem zagraj je szybko jedna po drugiej.",
        },
      ],
    },
    {
      heading: "Lista kontrolna wyboru pary",
      blocks: [
        {
          type: "ol",
          items: [
            "Jeśli kamień leży na swoim bliźniaku, zabierz go z innym wolnym bliźniakiem.",
            "W przeciwnym razie zabierz parę, która odsłania najwięcej nowych kamieni.",
            "Jeśli żadna nic nie odsłania, zabierz parę, która blokuje najwięcej (szczyty stosów, końce długich rzędów).",
            "Jeśli wolne są trzy takie same, zostaw ten, który odsłania najmniej.",
            "Brak par? Najpierw cofnij kilka kroków; tasuj dopiero, gdy to nie pomoże.",
          ],
        },
        {
          type: "p",
          text: "Tak samo wybiera tryb **Naucz mnie** w GameLake: Hops podświetla parę, która odsłania najwięcej kamieni, i tłumaczy dlaczego, ostrzega przed bliźniakiem uwięzionym pod spodem i robi szybkie przeszukanie, żeby jego wybór nigdy nie zablokował planszy. Więcej łamigłówek, w których opłaca się myśleć o krok do przodu, znajdziesz we [wskazówkach do Water Sort](/guides/water-sort-puzzle-tips/) i w poradniku [jak wygrać w Sapera](/pl/poradniki/jak-wygrac-w-sapera/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Jaka jest najlepsza strategia w Mahjongu?",
      "Wybieraj pary według tego, co odsłaniają: najpierw kamienie na szczycie stosów i na końcach długich rzędów. Kamień leżący na swoim bliźniaku zabieraj przed wszystkim innym, a przy trzech wolnych kamieniach jednego rodzaju zostaw ten, który odsłania najmniej.",
    ],
    [
      "Które kamienie w Mahjongu usuwać najpierw?",
      "Kamienie na szczycie najwyższych stosów i na końcach najdłuższych rzędów, bo blokują najwięcej innych kamieni.",
    ],
    [
      "Co zrobić, gdy wolne są trzy takie same kamienie?",
      "Zabierz te dwa, które odsłonią najwięcej kamieni, a trzeci zostaw dla czwartego. Jeśli jeden z trzech leży na czwartym, musi być jednym z dwóch, które zabierasz.",
    ],
    [
      "Czy tasowanie w Mahjongu to zły pomysł?",
      "To ostateczność. Tasowanie pozwala ruszyć dalej, ale w GameLake kosztuje 50 punktów i trzecią gwiazdkę, więc najpierw spróbuj cofnąć ruch.",
    ],
    [
      "Czy każdą planszę Mahjonga da się oczyścić?",
      "Losowe plansze czasem się nie da. Każda plansza w GameLake powstaje przez zagranie partii od końca, więc zawsze da się ją oczyścić, a tasowanie to zachowuje.",
    ],
  ],
  related: [
    "how-to-play-mahjong-solitaire",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
