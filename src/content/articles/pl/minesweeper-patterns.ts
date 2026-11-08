import type { TranslatedArticle } from "../types";

/*
 * Every diagram here was checked by brute force: all mine arrangements that agree with the
 * ringed numbers were listed, and each orange marker is a mine (and each tick safe) in all of them.
 * Unless a caption says otherwise, the picture is a stretch of a longer border.
 */

const article: TranslatedArticle = {
  source: "minesweeper-patterns",
  slug: "saper-wzory",
  game: "minesweeper",
  title: "Wzory w Saperze: 1-2-1, 1-2-2-1 i inne",
  seoTitle: "Saper: wzory 1-2-1, 1-2-2-1 i inne | GameLake",
  description:
    "Ściąga ze wzorami w Saperze z rysunkami: 1-2, 1-2-1, 1-2-2-1, 1-1 od ściany, odejmowanie flag i pułapka 1-2-2-2-1.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Wzory w Saperze to skróty do czytania sąsiednich liczb wzdłuż prostej linii zakrytych pól. **1-2-1** oznacza miny przy obu jedynkach i bezpieczne pole przy dwójce; **1-2-2-1** oznacza miny przy obu dwójkach i bezpieczne pola przy jedynkach. Najpierw odejmij od liczby oflagowane miny, a wiele trudnych granic zamieni się w jeden z tych wzorów.",
  sections: [
    {
      heading: "Jak korzystać z tej ściągi",
      blocks: [
        {
          type: "p",
          text: "Wzory czyta się wzdłuż **granicy**: prostego rzędu liczb i prostej linii zakrytych pól obok niego. Na każdym rysunku poniżej liczby w kółku to te, które dowodzą wyniku, pomarańczowy kolczasty znacznik oznacza pole, które **na pewno** jest miną, a zielony ptaszek pole, które na pewno jest bezpieczne. O ile podpis nie mówi inaczej, rysunek pokazuje krótki fragment dłuższej granicy, więc plansza ciągnie się dalej po obu stronach.",
        },
        {
          type: "p",
          text: "Jeśli dopiero uczysz się czytać liczby, stawiać flagi i używać akordu, zacznij od poradnika [Jak wygrać w Sapera](/pl/poradniki/jak-wygrac-w-sapera/). Ta strona to ściąga, którą warto mieć otwartą obok planszy.",
        },
        {
          type: "table",
          head: ["Wzór", "Co z niego wynika"],
          rows: [
            [
              "1-2",
              "Pole, którego dotyka tylko dwójka, to mina; pole, którego dotyka tylko jedynka, jest bezpieczne.",
            ],
            [
              "1-2-1",
              "Miny przy obu jedynkach, pole przy dwójce jest bezpieczne.",
            ],
            [
              "1-2-2-1",
              "Miny przy obu dwójkach, pola przy jedynkach są bezpieczne.",
            ],
            [
              "1-1 od ściany",
              "Zaczynając od krawędzi planszy, trzecie pole jest bezpieczne.",
            ],
            [
              "Najpierw flagi",
              "Odejmij oflagowane miny: 2-3-2 obok flagi może być przebranym 1-2-1.",
            ],
            [
              "1-2-2-2-1",
              "Pewne jest tylko środkowe pole (mina); resztę trzeba ustalić z innych liczb.",
            ],
          ],
          caption:
            "Każdy wzór działa też obrócony na bok lub do góry nogami, o ile granica jest prosta.",
        },
      ],
    },
    {
      heading: "1-2: zasada stojąca za każdym wzorem",
      blocks: [
        {
          type: "p",
          text: "Weź jedynkę i dwójkę obok siebie wzdłuż granicy. Każda dotyka trzech zakrytych pól, a **dwa z nich są wspólne**. Jedynka dopuszcza najwyżej jedną minę w tych wspólnych polach, więc dwójka musi znaleźć drugą minę w polu, którego dotyka tylko ona. Ta sama jedynka ma swoją jedyną minę gdzieś we wspólnej parze, więc pole, którego dotyka tylko jedynka, jest bezpieczne.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S##M#", "1111211", "......."],
            focus: ["1,3", "1,4"],
          },
          alt: "Granica zakrytych pól nad liczbami 1, 1, 1, 1, 2, 1, 1. Jedynka i dwójka w kółku mają dwa wspólne zakryte pola. Pole z prawej strony dwójki jest oznaczone jako mina, a pole z lewej strony jedynki jako bezpieczne.",
          caption:
            "Odczytaj 1-2 w kółku: dalsze pole dwójki to mina, a dalsze pole jedynki jest bezpieczne.",
        },
        {
          type: "p",
          text: "Każdy inny wzór na tej stronie to to samo porównanie zrobione dwa razy, raz z każdego końca. Gdy trafisz na układ, którego nie ma na żadnej liście, zrób to samo: weź dwie sąsiednie liczby, znajdź pola, których dotyka tylko jedna z nich, i zastanów się, ile min może się w nich mieścić.",
        },
      ],
    },
    {
      heading: "1-2-1: miny przy jedynkach",
      blocks: [
        {
          type: "p",
          text: "Przeczytaj zasadę 1-2 od lewej, a potem od prawej. Każda para 1-2 stawia minę po dalszej stronie dwójki, więc miny lądują przy dwóch jedynkach. Dwójka ma już obie miny, więc pole tuż obok niej jest bezpieczne, a każda jedynka jest spełniona, więc skrajne pola też są bezpieczne.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SMSMS#", "1112111", "......."],
            focus: ["1,2", "1,3", "1,4"],
          },
          alt: "Granica zakrytych pól nad liczbami 1, 1, 1, 2, 1, 1, 1. Wokół 1-2-1 w kółku pola przy każdej jedynce to miny, a pola przy dwójce i tuż za wzorem są bezpieczne.",
          caption:
            "1-2-1 rozwiązane: dwie miny i trzy bezpieczne pola z trzech liczb.",
        },
      ],
    },
    {
      heading: "1-2-2-1: miny przy dwójkach",
      blocks: [
        {
          type: "p",
          text: "Dodaj jeszcze jedną dwójkę, a odpowiedź się odwraca. Lewa para 1-2 stawia minę przy drugiej dwójce, prawa przy pierwszej. Zatem **obie miny leżą przy dwójkach**, a jedynki, już spełnione, robią bezpieczne pola obok siebie.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11122111", "........"],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Granica zakrytych pól nad liczbami 1, 1, 1, 2, 2, 1, 1, 1. Wokół 1-2-2-1 w kółku dwa pola przy dwójkach to miny, a dwa pola po każdej stronie są bezpieczne.",
          caption:
            "1-2-2-1 rozwiązane: miny przy dwójkach i cztery bezpieczne pola wokół nich.",
        },
        {
          type: "tip",
          text: "Łatwo zapamiętać oba wzory: w 1-2-1 miny są przy **jedynkach**, w 1-2-2-1 przy **dwójkach**.",
        },
      ],
    },
    {
      heading: "1-1 od ściany",
      blocks: [
        {
          type: "p",
          text: "Liczba przy krawędzi planszy dotyka mniej pól, więc jest bardzo mocna. Jedynka na samym końcu dotyka tylko dwóch zakrytych pól. Sąsiednia jedynka dotyka tych samych dwóch i jeszcze jednego. Jej mina jest już w pierwszych dwóch, więc **trzecie pole dalej jest bezpieczne**. Otwórz je, a nowa liczba zwykle rozstrzygnie cały róg.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S###", "111111", "......"],
            focus: ["1,0", "1,1"],
          },
          alt: "Lewa krawędź planszy. Wzdłuż góry biegną zakryte pola nad rzędem jedynek. Dwie pierwsze jedynki są w kółku, a trzecie zakryte pole od krawędzi jest oznaczone jako bezpieczne.",
          caption:
            "Lewa strona tego rysunku to krawędź planszy: 1-1 przy niej robi trzecie pole bezpiecznym.",
        },
        {
          type: "p",
          text: "To samo dzieje się obok każdego odkrytego pola, nie tylko przy krawędzi planszy: liczy się to, że pierwsza liczba dotyka tylko dwóch zakrytych pól.",
        },
      ],
    },
    {
      heading: "Najpierw flagi: wzory w przebraniu",
      blocks: [
        {
          type: "p",
          text: "Prawdziwe plansze są bardziej bałaganiarskie niż ściągi. Liczby wzdłuż granicy często dotykają też miny, którą już znalazłeś po drugiej stronie. Zanim zaczniesz szukać wzoru, **odejmij flagi**: trójka dotykająca jednej flagi jest dla pozostałych pól w rzeczywistości dwójką. To często nazywa się **redukcją** i ciągle odsłania ukryte wzory.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##SMSMS##", "111232111", "...1F1..."],
            focus: ["1,3", "1,4", "1,5"],
          },
          alt: "Granica zakrytych pól nad liczbami 1, 1, 1, 2, 3, 2, 1, 1, 1, z oflagowaną miną tuż pod trójką. Wszystkie trzy liczby 2-3-2 w kółku dotykają flagi; po jej odjęciu czytają się jako 1-2-1, więc pola nad dwójkami to miny, a pola nad trójką i po bokach są bezpieczne.",
          caption:
            "Liczby 2-3-2 w kółku dotykają flagi poniżej. Odejmij ją, a przeczytasz je jako 1-2-1.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11233111", "..1F1..."],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Granica nad liczbami 1, 1, 2, 3, 3, 1, 1, 1, z oflagowaną miną pod pierwszą trójką. W 2-3-3-1 w kółku pierwsze trzy liczby dotykają flagi, więc czytają się jako 1-2-2-1, co stawia miny przy trójkach.",
          caption:
            "Tu flaga dotyka dwójki i obu trójek, ale nie ostatniej jedynki: 2-3-3-1 zamienia się w 1-2-2-1.",
        },
        {
          type: "p",
          text: "Sprawdź, których liczb flaga naprawdę dotyka. Na drugim rysunku ostatnia jedynka jest za daleko, więc zachowuje swoją wartość; tylko pierwsze trzy liczby spadają o jeden.",
        },
      ],
    },
    {
      heading: "1-2-2-2-1: wzór, który rozwiązuje tylko połowę",
      blocks: [
        {
          type: "p",
          text: "Nie każdy układ daje pełną odpowiedź. Wzór 1-2-2-2-1 wzdłuż prostej granicy ma dokładnie dwa sposoby rozmieszczenia min i zgadzają się one tylko w trzech polach: pole przy **środkowej dwójce jest zawsze miną**, a pola za każdym końcem wzoru są zawsze bezpieczne. Pozostałe cztery pola łączą się w pary: albo miny są w drugim i piątym, albo w trzecim i szóstym.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["S##M##S", "1122211", "......."],
            focus: ["1,1", "1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Granica zakrytych pól nad liczbami 1, 1, 2, 2, 2, 1, 1. Wokół 1-2-2-2-1 w kółku pole przy środkowej dwójce to mina, dwa pola tuż za wzorem są bezpieczne, a cztery pola pośrodku zostają zakryte, bo na razie nie da się ich rozstrzygnąć.",
          caption:
            "Pewne są tylko środkowa mina i dwa skrajne bezpieczne pola. Cztery zakryte pola wymagają pomocy z innych miejsc.",
        },
        {
          type: "p",
          text: "Weź więc to, co pewne (oflaguj środkową minę, otwórz dwa bezpieczne pola) i pozwól nowym liczbom rozstrzygnąć resztę. Wniosek wykracza poza ten jeden układ: wzór jest wzorem tylko wtedy, gdy wymusza odpowiedź. Gdy układ wygląda znajomo, ale potrafisz narysować dwa różne rozmieszczenia min, które oba pasują, szukaj dalej gdzie indziej.",
        },
      ],
    },
    {
      heading: "Ćwicz wzory",
      blocks: [
        {
          type: "p",
          text: "W GameLake każda plansza jest tak generowana, żeby dało się ją rozwiązać logiką od pierwszego kliknięcia, więc to dobre miejsce do ćwiczenia tych układów: gdy utkniesz, jakieś wnioskowanie zawsze czeka. Kliknij **Naucz mnie**, a Hops obrysuje liczby do odczytania i pola, które rozstrzygają, a potem prostymi słowami wyjaśni dlaczego, tak jak robią to rysunki na tej stronie.",
        },
        {
          type: "ol",
          items: [
            "Graj na poziomie **Łatwy** (9×9, 10 min), aż zaczniesz widzieć 1-2-1 i 1-2-2-1 bez liczenia.",
            "Przejdź na **Średni** (14×10, 21 min) i zrób z odejmowania flag nawyk przed każdym szukaniem wzoru.",
            "Na poziomie **Trudny** (18×12, 36 min) szukaj najpierw par 1-2: są najczęstsze i odblokowują resztę.",
          ],
        },
        {
          type: "p",
          text: "Pełne zasady i historię gry znajdziesz w poradniku [Saper: zasady i historia](/pl/poradniki/saper-zasady-i-historia/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Co oznacza 1-2-1 w Saperze?",
      "Wzdłuż prostej linii zakrytych pól miny są przy obu jedynkach, a pole przy dwójce jest bezpieczne.",
    ],
    [
      "Co oznacza 1-2-2-1 w Saperze?",
      "Wzdłuż prostej linii zakrytych pól dwie miny są przy dwójkach, a pola przy jedynkach są bezpieczne.",
    ],
    [
      "Czym jest redukcja w Saperze?",
      "Odejmowaniem od każdej liczby min, o których już wiesz. Trójka dotykająca jednej flagi zachowuje się dla swoich pozostałych pól jak dwójka, co często odsłania znajomy wzór.",
    ],
    [
      "Czy wzory w Saperze działają w pionie?",
      "Tak. Wzory działają w każdym kierunku wzdłuż prostej granicy: w wierszach, kolumnach i przy krawędzi planszy.",
    ],
    [
      "Czy każdy wzór rozwiązuje wszystko do końca?",
      "Nie. Na przykład 1-2-2-2-1 dowodzi tylko środkowej miny i pól za jego końcami. Pozostałe pola wymagają informacji z innych liczb.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "minesweeper-rules-and-history",
    "nonogram-techniques",
  ],
};

export default article;
