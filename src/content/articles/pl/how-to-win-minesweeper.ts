import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-minesweeper",
  slug: "jak-wygrac-w-sapera",
  game: "minesweeper",
  title: "Jak wygrać w sapera: wzory, flagi i chording",
  seoTitle: "Jak wygrać w sapera: wzory i wskazówki | GameLake",
  description:
    "Czytaj liczby, poznaj wzory 1-1, 1-2, 1-2-1 i 1-2-2-1, stawiaj flagi i używaj chordingu, żeby grać szybciej. Sprawdź, kiedy trzeba zgadywać.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Saper to głównie logika. Każda liczba mówi, ile min styka się z danym polem, więc porównuj sąsiednie liczby, żeby znaleźć pola, które **na pewno** są minami albo **na pewno** są bezpieczne. Naucz się typowych wzorów (1-1, 1-2, 1-2-1, 1-2-2-1), oznaczaj flagami miny, których jesteś pewien, i używaj **chordingu** (kliknij liczbę, która ma komplet flag), żeby szybko otwierać bezpieczne pola.",
  sections: [
    {
      heading: "Jak czytać liczby",
      blocks: [
        {
          type: "p",
          text: "Liczba pokazuje, ile min jest na **ośmiu polach wokół niej**, razem z ukośnymi. Każda dedukcja w saperze wynika z dwóch prostych pytań o liczbę:",
        },
        {
          type: "ul",
          items: [
            "**Czy ma dokładnie tyle zakrytych sąsiadów, ile wynosi jej wartość?** Wtedy każdy z nich jest miną. Jedynka z jednym zakrytym polem obok znalazła swoją minę.",
            "**Czy ma już tyle flag, ile wynosi jej wartość?** Wtedy wszystkie pozostałe zakryte pola wokół są bezpieczne.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["M1.", "11.", "..."],
            focus: ["0,1"],
          },
          alt: "Narożnik planszy 3 na 3. Lewe górne pole jest zakryte, wszystkie pozostałe są otwarte. Jedynka obok ma tylko jednego zakrytego sąsiada, więc to mina.",
          caption:
            "Zakreślona jedynka styka się tylko z jednym zakrytym polem, więc to pole jest miną.",
        },
        {
          type: "p",
          text: "Wzory to po prostu skróty tych dwóch pytań zastosowanych do dwóch lub trzech liczb w rzędzie. Na diagramach pomarańczowe kolczaste znaczniki to pola, które na pewno są minami, a zielone ptaszki to pola na pewno bezpieczne.",
        },
      ],
    },
    {
      heading: "Wzór 1-1: zacznij od ściany",
      blocks: [
        {
          type: "p",
          text: "Gdy rząd liczb biegnie wzdłuż linii zakrytych pól, a pierwsza liczba stoi przy **krawędzi planszy**, spójrz na pierwsze dwie liczby. Jeśli obie to jedynki, mina pierwszej jedynki jest na jednym z jej dwóch pól, a oba te pola styka też druga jedynka. To wyczerpuje drugą jedynkę, więc **trzecie pole w rzędzie jest bezpieczne**.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["####", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Rząd czterech zakrytych pól nad czterema jedynkami, a pod nimi otwarty obszar, między lewą i prawą krawędzią planszy.",
              caption: "Rząd jedynek między dwiema ścianami.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["MSSM", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Ten sam rząd po rozwiązaniu: od lewej ściany trzecie zakryte pole jest bezpieczne, od prawej drugie jest bezpieczne, więc miny są na dwóch skrajnych polach.",
              caption:
                "1-1 od każdej ściany: dwa środkowe pola są bezpieczne, więc miny są na końcach.",
            },
          ],
        },
      ],
    },
    {
      heading: "Wzór 1-2: dalekie pole dwójki to mina",
      blocks: [
        {
          type: "p",
          text: "Gdy jedynka i dwójka stoją obok siebie wzdłuż linii zakrytych pól, dwójka styka się z jednym polem, którego jedynka nie dotyka (po dalszej stronie). Jedynka dopuszcza najwyżej jedną minę na wspólnych polach, więc dwójka musi mieć drugą minę właśnie na tym **dalekim polu**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["###M#", "11211", "....."],
            focus: ["1,1", "1,2"],
          },
          alt: "Zakryte pola nad liczbami 1, 1, 2, 1, 1. Zakreślona jest para: druga jedynka i dwójka. Zakryte pole na prawo od dwójki w górnym rzędzie, którego jedynka nie dotyka, jest oznaczone jako mina.",
          caption:
            "Czytaj zakreślone 1-2: jedynka dzieli z dwójką dwa pola, więc trzecie pole dwójki to mina.",
        },
      ],
    },
    {
      heading: "Wzór 1-2-1: miny pod jedynkami",
      blocks: [
        {
          type: "p",
          text: "To najsłynniejszy wzór. Wzdłuż prostej linii zakrytych pól 1-2-1 zawsze oznacza: **miny przy jedynkach, bezpiecznie przy dwójce.** Możesz to sprawdzić regułą 1-2 z obu stron: każda para 1-2 wymusza minę po dalszej stronie dwójki.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["#####", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Pięć zakrytych pól nad liczbami 1, 1, 2, 1, 1. Środkowe 1-2-1 jest zakreślone.",
              caption: "Wzór 1-2-1 wzdłuż ściany zakrytych pól.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["SMSMS", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Po rozwiązaniu: pola nad każdą jedynką ze wzoru 1-2-1 to miny, pole nad dwójką jest bezpieczne, a skrajne pola też są bezpieczne.",
              caption:
                "Rozwiązane: miny nad jedynkami, pole nad dwójką jest bezpieczne.",
            },
          ],
        },
      ],
    },
    {
      heading: "Wzór 1-2-2-1: miny pod dwójkami",
      blocks: [
        {
          type: "p",
          text: "Wydłuż wzór o jedno pole, a odpowiedź się odwraca: wzdłuż prostej linii **1-2-2-1 daje dwie miny przy dwójkach**, a pola przy jedynkach są bezpieczne. To znowu dwa odczyty 1-2, po jednym z każdego końca.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["########", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Rząd ośmiu zakrytych pól nad liczbami 1, 1, 1, 2, 2, 1, 1, 1, ze środkowym wzorem 1-2-2-1 zakreślonym.",
              caption: "Wzór 1-2-2-1 w środku dłuższego rzędu.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["##SMMS##", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Po rozwiązaniu: dwa pola nad dwójkami to miny, a pola nad jedynkami po obu ich stronach są bezpieczne.",
              caption: "Rozwiązane: miny nad dwójkami, bezpiecznie nad jedynkami.",
            },
          ],
        },
      ],
    },
    {
      heading: "Flagi i chording",
      blocks: [
        {
          type: "p",
          text: "**Flaga** oznacza pole, o którym wiesz, że jest miną. Na komputerze zwykle stawia się ją prawym przyciskiem myszy; w GameLake możesz też przytrzymać pole albo przełączyć przycisk trybu na Flagę. Flagi są opcjonalne (wygrywasz, otwierając wszystkie bezpieczne pola, a nie oflagowując wszystkie miny), ale umożliwiają kolejny krok.",
        },
        {
          type: "p",
          text: "**Chording** otwiera wszystkich pozostałych sąsiadów liczby jednym ruchem. Gdy liczba ma już wokół siebie tyle flag, ile wynosi jej wartość, kliknij ją (albo dotknij w GameLake), a wszystkie pozostałe zakryte pola wokół otworzą się naraz. Tak szybcy gracze czyszczą plansze, ale chording w pełni ufa twoim flagom: jedna błędna flaga i otwierasz minę.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["FSF", "S2S", "SSS"],
            focus: ["1,1"],
          },
          alt: "Dwójka otoczona ośmioma zakrytymi polami, z których dwa są oflagowane. Ponieważ dwójka ma już dwie flagi, pozostałe sześć pól jest bezpiecznych i oznaczono je ptaszkami.",
          caption:
            "Dwójka ma swoje dwie flagi, więc dotknięcie jej otwiera naraz pozostałe sześć pól.",
        },
      ],
    },
    {
      heading: "Czy saper to loteria? Kiedy zgadywanie jest naprawdę konieczne",
      blocks: [
        {
          type: "p",
          text: "W klasycznym saperze w większości nie, ale czasem tak. Plansza jest generowana losowo i czasem liczby nie podpowiadają, gdzie jest mina. Klasyczny przypadek to dwa zakryte pola z identycznymi liczbami wokół i jedną miną między nimi: prawdziwe 50 na 50. Żadna logika ich nie rozdzieli.",
        },
        {
          type: "p",
          text: "Zanim zgodzisz się na zgadywanie, upewnij się, że naprawdę nie ma innego wyjścia:",
        },
        {
          type: "ol",
          items: [
            "Sprawdź wszystkie liczby na granicy, a nie tylko tę, na którą patrzysz. Dedukcja z innego miejsca często sięga dalej.",
            "Użyj **licznika min**. Pod koniec gry liczba pozostałych min może rozstrzygnąć obszar, którego same liczby nie rozstrzygną.",
            "Jeśli musisz zgadywać, zgaduj wcześniej, a nie później, i wybierz pole, które po otwarciu da najwięcej informacji.",
          ],
        },
        {
          type: "p",
          text: "W GameLake nigdy nie musisz zgadywać. Każda plansza jest generowana tak, żeby dało się ją rozwiązać logiką od pierwszego dotknięcia, więc jeśli utkniesz, zawsze jest jakaś dedukcja do znalezienia. Kliknij **Naucz mnie**, a żółw Hops podświetli liczby do odczytania i pola, które rozstrzygają, i prostymi słowami wyjaśni dlaczego. Dostajesz też koniczynę na szczęście, która raz na grę uratuje cię przed miną.",
        },
      ],
    },
    {
      heading: "Schemat działania na każdej planszy",
      blocks: [
        {
          type: "ol",
          items: [
            "Zacznij na środku planszy; w GameLake pierwsze dotknięcie jest zawsze bezpieczne i zwykle otwiera spory obszar.",
            "Obchodź brzegi otwartego obszaru i szukaj jedynek z jednym zakrytym sąsiadem.",
            "Oflaguj to, czego jesteś pewien, a potem użyj chordingu na kompletnych liczbach.",
            "Skanuj proste granice w poszukiwaniu 1-1, 1-2, 1-2-1 i 1-2-2-1. Nasza ściąga [wzory w saperze](/pl/poradniki/saper-wzory/) pokazuje więcej, także wzory ukryte za flagami.",
            "Dalej utknąłeś? Porównaj dwie sąsiednie liczby i zapytaj, które pola styka tylko jedna z nich. Na tym opiera się każdy wzór.",
          ],
        },
        {
          type: "p",
          text: "Chcesz poznać pełne zasady i historię gry? Przeczytaj [zasady i historię sapera](/pl/poradniki/saper-zasady-i-historia/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Czy saper to gra losowa?",
      "W większości to logika. Klasyczne losowe plansze czasem wymuszają zgadywanie 50 na 50, ale zdecydowana część gry to dedukcja. Plansze w GameLake nigdy nie wymagają zgadywania.",
    ],
    [
      "Jak postawić flagę w saperze?",
      "Na komputerze kliknij pole prawym przyciskiem myszy. W GameLake możesz też przytrzymać pole albo przełączyć przycisk trybu na Flagę i dotknąć pola.",
    ],
    [
      "Co oznacza wzór 1-2-1 w saperze?",
      "Wzdłuż prostej linii zakrytych pól miny są przy dwóch jedynkach, a pole przy dwójce jest bezpieczne.",
    ],
    [
      "Czym jest chording w saperze?",
      "To kliknięcie liczby, która ma już wokół siebie właściwą liczbę flag, co otwiera wszystkich jej pozostałych sąsiadów naraz.",
    ],
    [
      "Czy trzeba oflagować wszystkie miny, żeby wygrać?",
      "Nie. Wygrywasz, otwierając wszystkie pola, które nie są minami. Flagi tylko pomagają się orientować i pozwalają używać chordingu.",
    ],
  ],
  related: [
    "minesweeper-patterns",
    "minesweeper-rules-and-history",
    "sudoku-when-stuck",
  ],
};

export default article;
