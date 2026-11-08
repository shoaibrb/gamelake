import type { TranslatedArticle } from "../types";

/** A real puzzle with one solution, used for the examples. */
export const PUZZLE =
  "54.263...7.1...4....2.......9..2..6.31.4.8.92.5..7..1.......8....4...2.3...794.51";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};
const empty = (r: number, c: number) => PUZZLE[r * 9 + c] === ".";

const article: TranslatedArticle = {
  source: "how-to-play-sudoku",
  slug: "jak-grac-w-sudoku",
  game: "sudoku",
  title: "Jak grać w sudoku: poradnik dla początkujących",
  seoTitle: "Jak grać w sudoku: zasady krok po kroku | GameLake",
  description:
    "Zasady sudoku w jednym zdaniu, a potem dwie metody, które rozwiązują łatwe plansze: skanowanie i pojedyncze liczby. Z przykładami.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Sudoku to plansza 9×9 podzielona na dziewięć kwadratów 3×3. Wpisz liczby w puste pola tak, żeby **w każdym wierszu, każdej kolumnie i każdym kwadracie 3×3 znalazły się cyfry od 1 do 9, każda dokładnie raz**. Nie trzeba nic liczyć ani zgadywać: każdą cyfrę da się wydedukować z tych, które już są na planszy. Zacznij od wierszy, kolumn i kwadratów, w których brakuje najmniej liczb.",
  sections: [
    {
      heading: "Zasady sudoku",
      blocks: [
        {
          type: "p",
          text: "To cała zasada, nic więcej. Kilka słów, które pojawiają się w każdym poradniku:",
        },
        {
          type: "table",
          head: ["Słowo", "Znaczenie"],
          rows: [
            ["Pole", "Jedno małe kwadratowe pole planszy. Jest ich 81."],
            ["Wiersz / kolumna", "Pozioma / pionowa linia złożona z 9 pól."],
            [
              "Kwadrat",
              "Jeden z dziewięciu bloków 3×3, oddzielonych grubszymi liniami.",
            ],
            [
              "Cyfry startowe",
              "Liczby wpisane na początku gry. Nie możesz ich zmieniać.",
            ],
            [
              "Kandydaci (notatki)",
              "Małe cyfry ołówkiem: liczby, które nadal mogą pasować do pola.",
            ],
          ],
        },
        {
          type: "p",
          text: "Dobre sudoku ma **dokładnie jedno rozwiązanie**, dlatego nigdy nie musisz zgadywać. Cyfry to tylko symbole: równie dobrze można by grać na dziewięciu literach albo kolorach i nic by się nie zmieniło.",
        },
        {
          type: "diagram",
          diagram: { kind: "sudoku", grid: PUZZLE },
          alt: "Plansza sudoku 9×9 z 30 cyframi startowymi. Grubsze linie dzielą ją na dziewięć kwadratów 3×3.",
          caption:
            "Przykładowa plansza z tego poradnika. W każdym wierszu, kolumnie i kwadracie muszą się znaleźć cyfry od 1 do 9, po jednej.",
        },
      ],
    },
    {
      heading: "Metoda 1: skanowanie kwadratu pod kątem jednej cyfry",
      blocks: [
        {
          type: "p",
          text: "Ta metoda rozwiązuje większość łatwych plansz. Nazywa się **skanowaniem** (albo „cross-hatching”). Wybierz cyfrę i kwadrat, w którym jej jeszcze nie ma. Potem spójrz na wiersze i kolumny, które przechodzą przez ten kwadrat: tam, gdzie ta cyfra już stoi, wykreślasz całą linię. Jeśli w kwadracie zostanie tylko jedno wolne pole, to właśnie tam trafia ta cyfra.",
        },
        {
          type: "p",
          text: "Weźmy górny środkowy kwadrat i siódemkę. Siódemka stoi już w drugim wierszu (z lewej strony), więc w tym wierszu kwadratu jej nie wpiszesz. Kolejna jest w środkowej kolumnie niżej, a jeszcze jedna na dole lewej kolumny kwadratu. W ten sposób odpadają wszystkie puste pola poza jednym.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells((r, c) => r < 3 && c >= 3 && c < 6 && empty(r, c)),
            lines: [
              ["1,0", "1,5"],
              ["5,4", "2,4"],
              ["8,3", "2,3"],
            ],
            highlight: ["2,5"],
            answer: { "2,5": "7" },
          },
          alt: "Zacieniony górny środkowy kwadrat. Linie od siódemek z drugiego wiersza, piątej i czwartej kolumny wykluczają wszystkie puste pola kwadratu poza prawym dolnym, w którym stoi zielona siódemka.",
          caption:
            "Skanowanie siódemki w górnym środkowym kwadracie: trzy istniejące siódemki (linie przerywane) zostawiają jedno pole, więc siódemka trafia właśnie tam.",
        },
        {
          type: "tip",
          text: "Przechodź przez cyfry po kolei, od 1 do 9, i skanuj każdy kwadrat. Potem zrób to jeszcze raz: każda wpisana cyfra może odblokować następną.",
        },
      ],
    },
    {
      heading: "Metoda 2: ostatnia cyfra, która pasuje do pola",
      blocks: [
        {
          type: "p",
          text: "Czasem łatwiej zacząć od pola, a nie od cyfry. Spójrz na wszystko, co jest w jego wierszu, kolumnie i kwadracie. Jeśli osiem różnych cyfr już tam stoi, pasuje tylko dziewiąta. To tak zwana **naga jedynka** (po angielsku „naked single”).",
        },
        {
          type: "p",
          text: "Dobrym przykładem jest środkowe pole planszy. W jego wierszu są 1, 2, 3, 4, 8 i 9. W kolumnie dochodzą 6 i 7. Brakuje tylko 5, więc w środku stoi piątka.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "Zacieniony wiersz, kolumna i kwadrat środkowego pola. Razem zawierają wszystkie cyfry poza 5, więc w środku stoi zielona piątka.",
          caption:
            "Środkowe pole widzi w swoim wierszu, kolumnie i kwadracie cyfry 1, 2, 3, 4, 6, 7, 8 i 9. Pasuje tylko 5.",
        },
      ],
    },
    {
      heading: "Metoda 3: czego brakuje w wierszu",
      blocks: [
        {
          type: "p",
          text: "Gdy w wierszu, kolumnie albo kwadracie zostało tylko kilka luk, wypisz, czego brakuje, i sprawdź każde puste pole. W górnym wierszu przykładu brakuje cyfr 1, 7, 8 i 9. Wpisz ołówkiem, co może pasować do każdego pola, a zobaczysz, że **jedynka pasuje tylko do jednego z nich**. Wstawiasz ją tam, mimo że to pole ma też inne opcje. To tak zwana **ukryta jedynka** (po angielsku „hidden single”).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: { "0,2": "89", "0,6": "179", "0,7": "78", "0,8": "789" },
            highlight: ["0,6"],
          },
          alt: "Górny wiersz planszy z wpisanymi kandydatami: 8 lub 9 w trzecim polu, 1, 7 lub 9 w siódmym, 7 lub 8 w ósmym oraz 7, 8 lub 9 w ostatnim. Jedynka pasuje tylko do siódmego pola.",
          caption:
            "W górnym wierszu brakuje cyfr 1, 7, 8 i 9. Tylko podświetlone pole może przyjąć jedynkę.",
        },
      ],
    },
    {
      heading: "Metoda krok po kroku dla początkujących",
      blocks: [
        {
          type: "ol",
          items: [
            "**Zacznij tam, gdzie jest najwięcej cyfr.** Znajdź wiersz, kolumnę albo kwadrat z największą liczbą cyfr startowych. Mniej luk to mniej możliwości.",
            "**Skanuj cyfry od 1 do 9** we wszystkich dziewięciu kwadratach (metoda 1). Wpisz każdą cyfrę, której jesteś pewny.",
            "**Sprawdź prawie pełne linie.** W każdym wierszu, kolumnie i kwadracie z dwiema lub trzema lukami wypisz, czego brakuje (metoda 3).",
            "**Sprawdź pojedyncze pola** w zatłoczonych miejscach (metoda 2).",
            "**Powtórz.** Każda wpisana cyfra daje nowe informacje, więc przejdź całość jeszcze raz.",
            "**Gdy nic już nie widać,** wpisz kandydatów i szukaj par. Tu zaczyna się poradnik [co robić, gdy utkniesz w sudoku](/pl/poradniki/sudoku-jak-rozwiazywac/).",
          ],
        },
      ],
    },
    {
      heading: "Jak grać w sudoku coraz lepiej",
      blocks: [
        {
          type: "ul",
          items: [
            "**Nigdy nie zgaduj.** Jeśli nie umiesz uzasadnić cyfry, zostaw pole puste. Zła zgadywanka potrafi zepsuć resztę planszy, zanim zauważysz błąd.",
            "**Używaj notatek na trudniejszych planszach,** ale dopiero wtedy, gdy łatwe cyfry są już wpisane. Zapisywanie kandydatów w każdym polu zbyt wcześnie jest wolne i zasłania oczywiste ruchy.",
            "**Dbaj o porządek w notatkach.** Po każdej wpisanej cyfrze usuń ją z notatek w jej wierszu, kolumnie i kwadracie.",
            "**Graj trochę codziennie.** Łamigłówka dnia to dobry nawyk: sudoku dnia na GameLake jest takie samo dla wszystkich, a seria rośnie z każdym dniem, w którym je rozwiążesz.",
            "**Przejdź wyżej, gdy poziom łatwy idzie szybko.** Na GameLake poziom łatwy rozwiążesz pojedynczymi cyframi, średni wymaga par, a trudny technik z liniami w kwadratach, więc każdy poziom uczy kolejnego pomysłu.",
            "**Używaj podpowiedzi, żeby się uczyć, a nie kończyć grę.** Podpowiedzi w GameLake tłumaczą następny logiczny krok, zamiast po prostu wpisywać cyfrę.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Jakie są podstawowe zasady sudoku?",
      "Wypełnij planszę 9×9 tak, żeby w każdym wierszu, każdej kolumnie i każdym kwadracie 3×3 znalazły się cyfry od 1 do 9, każda dokładnie raz.",
    ],
    [
      "Czy trzeba być dobrym z matematyki, żeby grać w sudoku?",
      "Nie. W sudoku cyfry to tylko symbole. Nic się nie dodaje: to czysta logika.",
    ],
    [
      "Od czego powinien zacząć początkujący w sudoku?",
      "Od najbardziej zapełnionego wiersza, kolumny albo kwadratu. Skanuj cyfry od 1 do 9 we wszystkich kwadratach i wpisuj te, które pasują tylko do jednego pola.",
    ],
    [
      "Ile cyfr startowych potrzeba, żeby sudoku miało jedno rozwiązanie?",
      "Co najmniej 17. Komputerowe przeszukiwanie zakończone w 2012 roku wykazało, że żadne standardowe sudoku z 16 lub mniejszą liczbą cyfr startowych nie ma jednego rozwiązania. Większość plansz, które spotkasz, ma ich znacznie więcej.",
    ],
    [
      "Czy w sudoku można zgadywać?",
      "Lepiej nie. Dobrze zrobione sudoku zawsze da się rozwiązać logicznie, a błędna zgadywanka może zepsuć planszę. Na GameLake zła cyfra kosztuje też jedno z trzech żyć.",
    ],
  ],
  related: [
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
    "how-to-solve-nonograms",
  ],
};

export default article;
