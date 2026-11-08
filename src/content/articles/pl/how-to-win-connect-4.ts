import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-connect-4",
  slug: "cztery-w-rzedzie-jak-wygrac",
  game: "connect4",
  title: "Cztery w rzędzie: jak wygrać? Strategia, która naprawdę działa",
  seoTitle: "Cztery w rzędzie: jak wygrać, strategia | GameLake",
  description:
    "Zacznij od środka, buduj zagrożenia jedno nad drugim, nie wrzucaj krążka pod pole rywala i wykorzystaj nieparzyste i parzyste rzędy.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby wygrać w Cztery w rzędzie (Connect 4), **zagraj wcześnie w środkową kolumnę**, bo należy do największej liczby możliwych czwórek. Od razu blokuj każdą trójkę przeciwnika, nigdy nie wrzucaj krążka **bezpośrednio pod** pole, którego on potrzebuje, i buduj dwa zagrożenia naraz, najlepiej **jedno nad drugim**, żeby rywal nie zablokował obu. Przy idealnej grze zawsze wygrywa gracz zaczynający, o ile zacznie od środka.",
  sections: [
    {
      heading: "Czy w Cztery w rzędzie zawsze da się wygrać?",
      blocks: [
        {
          type: "p",
          text: "Na standardowej planszy 7 kolumn na 6 rzędów tak, jeśli zaczynasz i grasz idealnie. Komputery rozwiązały Cztery w rzędzie w 1988 roku, niezależnie od siebie: James Dow Allen i Victor Allis. Okazało się, że **gracz zaczynający wymusza wygraną, jeśli zacznie od środkowej kolumny**. Gdy zacznie w kolumnie obok środka, idealna gra kończy się remisem, a gdy w jednej z czterech kolumn skrajnych, wygraną może wymusić drugi gracz.",
        },
        {
          type: "p",
          text: "„Idealna gra” to sekwencja sprawdzona przez komputer, o wiele za długa, żeby ją zapamiętać. W prawdziwych partiach z ludźmi (albo z Hopsem) wygrywa więc ten, kto robi mniej błędów. Zasady poniżej pomagają ich unikać.",
        },
      ],
    },
    {
      heading: "1. Zacznij od środka",
      blocks: [
        {
          type: "p",
          text: "Środkowa kolumna należy do większej liczby możliwych czwórek niż każda inna. Jeśli policzysz wszystkie poziome, pionowe i ukośne linie po cztery pola, pole w środkowej kolumnie leży na 7–13 liniach, a pole w kolumnie skrajnej tylko na 3–5.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              ".......",
              "...G...",
            ],
            arrows: [3],
          },
          alt: "Pusta plansza Cztery w rzędzie z jednym zielonym krążkiem na dole środkowej kolumny i strzałką nad tą kolumną.",
          caption: "Najmocniejszy pierwszy ruch: dół środkowej kolumny.",
        },
        {
          type: "table",
          caption:
            "Przez ile możliwych czwórek przechodzi każde pole (najpierw górny rząd planszy).",
          head: ["Rząd", "1", "2", "3", "4", "5", "6", "7"],
          rows: [
            ["6 (góra)", "3", "4", "5", "7", "5", "4", "3"],
            ["5", "4", "6", "8", "10", "8", "6", "4"],
            ["4", "5", "8", "11", "13", "11", "8", "5"],
            ["3", "5", "8", "11", "13", "11", "8", "5"],
            ["2", "4", "6", "8", "10", "8", "6", "4"],
            ["1 (dół)", "3", "4", "5", "7", "5", "4", "3"],
          ],
        },
        {
          type: "p",
          text: "W otwarciu zajmuj centralne pola, zwłaszcza w kolumnach 3, 4 i 5. Krążki na brzegach pomagają tylko w kilku liniach.",
        },
      ],
    },
    {
      heading: "2. Zawsze najpierw sprawdź zagrożenia",
      blocks: [
        {
          type: "p",
          text: "Przed każdym ruchem zadaj sobie dwa pytania, w tej kolejności:",
        },
        {
          type: "ol",
          items: [
            "**Czy mogę wygrać od razu?** Szukaj trzech swoich krążków w linii z wolnym polem, w które da się wrzucić krążek.",
            "**Czy przeciwnik może wygrać w następnym ruchu?** Jeśli tak, zablokuj go, cokolwiek miałeś w planach.",
          ],
        },
        {
          type: "p",
          text: "Pamiętaj o ukośnych. W zwykłych partiach większość przegapionych wygranych i zablokowanych za późno zagrożeń to właśnie ukośne, bo najtrudniej je zauważyć.",
        },
      ],
    },
    {
      heading: "3. Nigdy nie graj pod polem, które daje wygraną rywalowi",
      blocks: [
        {
          type: "p",
          text: "Zagrożenie nie musi być jeszcze możliwe do zagrania. Jeśli rywal ma trzy w linii, a czwarte pole wisi rząd wyżej, pole **pod nim** jest zatrute: kto je zapełni, oddaje drugiemu pole nad nim. Omijaj tę kolumnę i staraj się doprowadzić do tego, żeby to przeciwnik musiał tam zagrać.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              ".GOOOo.",
              "GOGGO.G",
            ],
          },
          alt: "Plansza Cztery w rzędzie. Pomarańczowy ma trzy krążki w rzędzie w drugim rzędzie od dołu, a czwarte pole (oznaczone) leży nad pustym dolnym polem w kolumnie 6. Jeśli zielony zagra w kolumnę 6, pomarańczowy dokończy czwórkę w następnym ruchu.",
          caption:
            "Pomarańczowy potrzebuje oznaczonego pola w kolumnie 6. Jeśli zielony wrzuci teraz krążek do kolumny 6, pomarańczowy zagra na wierzch i wygra.",
        },
      ],
    },
    {
      heading: "4. Buduj dwa zagrożenia naraz",
      blocks: [
        {
          type: "p",
          text: "Pojedyncze zagrożenie zostanie po prostu zablokowane. Wygrywasz, gdy robisz **dwa zagrożenia, których rywal nie zatrzyma jednym krążkiem**. Są dwa rodzaje:",
        },
        {
          type: "ul",
          items: [
            "**Obok siebie:** dwa różne pola, w które da się zagrać od razu, na przykład otwarta trójka w dolnym rzędzie (wolne pole z obu stron). Przeciwnik zablokuje jedno, a ty weźmiesz drugie.",
            "**Jedno nad drugim:** dwa twoje pola wygrywające, jedno bezpośrednio nad drugim w tej samej kolumnie. Gdy ktokolwiek zagra pod nimi, dostajesz niższe pole, a jeśli rywal je zablokuje, wyższe staje się dostępne i tam wygrywasz.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              "G.O....",
              "OGGGg..",
              "OGGGg.O",
              "OOGO.OG",
            ],
            arrows: [4],
            rowNumbers: true,
          },
          alt: "Plansza Cztery w rzędzie, na której zielony ma dwie trójki w rzędach 2 i 3, obie potrzebujące kolumny 5. Dwa pola wygrywające leżą jedno nad drugim, a kolumna 5 jest pusta.",
          caption:
            "Dwa zielone pola wygrywające leżą jedno nad drugim w kolumnie 5 (rzędy 2 i 3). Jeśli pomarańczowy tam zagra, zielony bierze rząd 2. Jeśli zagra zielony, pomarańczowy musi zablokować rząd 2, a zielony wygrywa w rzędzie 3.",
        },
      ],
    },
    {
      heading: "5. Rzędy nieparzyste i parzyste (pomysł dla zaawansowanych)",
      blocks: [
        {
          type: "p",
          text: "Ponumeruj rzędy od 1 do 6, od dołu. Pod koniec partii plansza często zapełnia się kolumna po kolumnie, a obaj gracze unikają zatrutych pól. Ponieważ plansza ma parzystą liczbę pól (42), przy dopełnianiu ostatniej wolnej kolumny od dołu **pierwszy gracz zwykle dostaje pola w rzędach nieparzystych** (1, 3, 5), a **drugi w parzystych** (2, 4, 6).",
        },
        {
          type: "p",
          text: "Z teorii gry wynika z tego przydatna reguła kciuka:",
        },
        {
          type: "ul",
          items: [
            "**Jeśli zaczynałeś,** celuj w zagrożenia w rzędach **nieparzystych**, zwłaszcza 3 lub 5.",
            "**Jeśli zaczynał rywal,** celuj w zagrożenia w rzędach **parzystych** (2, 4 lub 6).",
          ],
        },
        {
          type: "p",
          text: "Zagrożenie w „twoim” rzędzie bywa warte więcej, niż się wydaje, bo przeciwnik może w końcu zostać zmuszony do zagrania pod nim, gdy skończą mu się bezpieczne ruchy. To wskazówka, a nie gwarancja (kilka zagrożeń w różnych kolumnach wpływa na siebie w skomplikowany sposób), ale wyjaśnia, czemu niektóre partie, które wyglądają na wyrównane, są już rozstrzygnięte.",
        },
      ],
    },
    {
      heading: "Najczęstsze błędy",
      blocks: [
        {
          type: "ul",
          items: [
            "**Budowanie tylko jednej linii naraz.** Rywal ją zablokuje. Rób ruchy, które pomagają dwóm liniom.",
            "**Ignorowanie ukośnych,** zarówno w ataku, jak i w obronie.",
            "**Zapełnianie kolumny bez myślenia, co wejdzie na wierzch.** Każdy wrzucony krążek odsłania pole nad nim dla przeciwnika.",
            "**Zaczynanie na brzegu.** Oddajesz środek, którego potrzebuje gracz zaczynający.",
          ],
        },
        {
          type: "p",
          text: "Poćwicz z żółwiem Hopsem na GameLake: na poziomie łatwym patrzy kilka ruchów w przód, na średnim cztery, a na trudnym sześć, więc każdy poziom sprawdza powyższe zasady trochę mocniej. Możesz też zagrać ze znajomym na jednym urządzeniu. Kolejność zaczynania zmienia się po każdym rewanżu, więc przećwiczysz plan pierwszego i drugiego gracza. Jeśli lubisz takie myślenie, sprawdź [jak wygrać w kółko i krzyżyk](/pl/poradniki/jak-wygrac-w-kolko-i-krzyzyk/), gdzie też chodzi o podwójne zagrożenia.",
        },
      ],
    },
  ],
  faq: [
    [
      "Czy jest sposób, żeby zawsze wygrać w Cztery w rzędzie?",
      "Tylko dla gracza zaczynającego przy idealnej grze, czyli od środkowej kolumny. W praktyce graj centralnie, blokuj zagrożenia, unikaj gry pod polami wygrywającymi rywala i buduj dwa zagrożenia naraz.",
    ],
    [
      "Czy gracz zaczynający zawsze wygrywa w Cztery w rzędzie?",
      "Przy idealnej grze na standardowej planszy 7×6 tak: zaczynający wymusza wygraną, jeśli zacznie od środkowej kolumny. Ludzie rzadko grają idealnie, więc wygrać może każdy.",
    ],
    [
      "Jaki jest najlepszy pierwszy ruch w Cztery w rzędzie?",
      "Dół środkowej kolumny. To jedyny pierwszy ruch, który wygrywa przeciwko idealnej obronie.",
    ],
    [
      "Kiedy rozwiązano Cztery w rzędzie?",
      "W 1988 roku, najpierw James Dow Allen, a niezależnie od niego kilka tygodni później Victor Allis.",
    ],
    [
      "Czym jest zagrożenie jedno nad drugim w Cztery w rzędzie?",
      "To dwa twoje pola wygrywające bezpośrednio nad sobą w tej samej kolumnie. Kto zagra pod nimi, oddaje ci niższe, a zablokowanie go daje ci wyższe.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-win-chess-in-4-moves",
    "how-to-win-at-reversi",
  ],
};

export default article;
