import type { TranslatedArticle } from "../types";

const heartRows = ["1 1", "5", "5", "3", "1"];
const heartCols = ["2", "4", "4", "4", "2"];

const article: TranslatedArticle = {
  source: "how-to-solve-nonograms",
  slug: "jak-rozwiazywac-nonogramy",
  game: "nonograms",
  title: "Jak rozwiązywać nonogramy: poradnik dla początkujących",
  seoTitle: "Jak rozwiązywać nonogramy: poradnik | GameLake",
  description:
    "Naucz się rozwiązywać nonogramy krok po kroku: jak działają liczby, sztuczka z nakładaniem, pełne linie, pola poza zasięgiem i skończone linie.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby rozwiązać nonogram, zajmuj się jednym wierszem lub kolumną naraz i zaznaczaj tylko te pola, które możesz udowodnić. Zacznij od linii, w których liczby wypełniają całą długość, potem użyj **nakładania**: przesuń każdy blok maksymalnie w lewo i maksymalnie w prawo, a pola pokryte w obu przypadkach zamaluj. Przekreśl pola, do których żaden blok nie sięga, i przechodź między wierszami a kolumnami, aż pojawi się obrazek.",
  sections: [
    {
      heading: "Jak działają liczby w nonogramie",
      blocks: [
        {
          type: "p",
          text: 'Nonogram to siatka z liczbami przy każdym wierszu i nad każdą kolumną. Każda liczba oznacza **blok** zamalowanych pól w tej linii, w podanej kolejności. „3 1” znaczy: blok 3 pól, potem co najmniej jedno puste pole, potem blok 1 pola. Zero oznacza, że cała linia jest pusta. Wypełnij każdą linię tak, żeby pasowała do swoich liczb, a pojawi się obrazek z pikseli.',
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.#.", "#####", "#####", ".###.", "..#.."],
            rowClues: heartRows,
            colClues: heartCols,
          },
          alt: "Rozwiązany nonogram 5 na 5 przedstawiający serce. Liczby przy wierszach od góry: 1 1, 5, 5, 3, 1. Liczby nad kolumnami od lewej: 2, 4, 4, 4, 2.",
          caption:
            "Rozwiązany nonogram 5×5: liczby opisują serce. Rozwiążemy go krok po kroku na końcu.",
        },
        {
          type: "p",
          text: 'Te łamigłówki wymyślono w Japonii pod koniec lat 80. Niezależnie od siebie stworzyli je Non Ishida i autor łamigłówek Tetsuya Nishio. Nazwa nonogram pochodzi od „Non” i „diagram”. Spotkasz też nazwy griddlers, hanjie, paint by numbers albo picross.',
        },
      ],
    },
    {
      heading: "Technika 1: linie, w których liczby wypełniają całą długość",
      blocks: [
        {
          type: "p",
          text: "Dodaj liczby z opisu i po jednym pustym polu między każdą parą bloków. Jeśli suma równa się długości linii, da się ją ułożyć tylko na jeden sposób i możesz od razu wypełnić całą linię. Najprostszy przypadek to liczba równa długości linii (np. 5 w wierszu z 5 pól).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["++++*+++++"],
            rowClues: ["4 5"],
          },
          alt: "Wiersz z 10 pól i liczbami 4 5: pierwsze cztery pola są zamalowane, piąte jest przekreślone, a ostatnie pięć zamalowanych.",
          caption:
            "4 + 1 przerwa + 5 = 10, więc ten wiersz z 10 pól znasz od razu.",
        },
      ],
    },
    {
      heading: "Technika 2: nakładanie (proste bloki)",
      blocks: [
        {
          type: "p",
          text: "To najprzydatniejsza sztuczka w nonogramach. Przesuń blok maksymalnie w jedną stronę, potem maksymalnie w drugą. Każde pole pokryte **w obu przypadkach** musi być zamalowane, niezależnie od tego, gdzie blok naprawdę stoi.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaaaaaa...", "...aaaaaaa", "...++++..."],
            rowClues: ["lewo", "prawo", "7"],
          },
          alt: "Trzy wiersze po 10 pól. W pierwszym blok 7 przesunięty w lewo, w drugim ten sam blok przesunięty w prawo, w trzecim zamalowane środkowe 4 pola, pokryte w obu przypadkach.",
          caption:
            "Siódemka w wierszu z 10 pól: przesunięta w lewo czy w prawo, zawsze pokrywa środkowe 4 pola.",
        },
        {
          type: "p",
          text: "Szybki sposób na policzenie: nakładanie to liczba z opisu minus zapas wolnego miejsca. Tu 10 − 7 = 3 pola zapasu, więc 7 − 3 = 4 pola są pewne. Każdy blok dłuższy niż połowa linii daje ci coś nawet w pustej linii.",
        },
        {
          type: "p",
          text: "Działa to też przy kilku blokach. Ułóż je wszystkie jak najbardziej w lewo, z jedną przerwą między nimi, potem wszystkie jak najbardziej w prawo i porównaj każdy blok z samym sobą:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaa.aaaa..", "..aaa.aaaa", "..+...++.."],
            rowClues: ["lewo", "prawo", "3 4"],
          },
          alt: "Trzy wiersze po 10 pól. Bloki 3 i 4 ułożone najpierw w lewo, potem w prawo. W wyniku zamalowane jest pole 3 (pokryte przez trójkę w obu układach) oraz pola 7 i 8 (pokryte przez czwórkę w obu układach).",
          caption:
            "Opis 3 4 w wierszu z 10 pól: trójka zawsze pokrywa pole 3, a czwórka zawsze pola 7 i 8.",
        },
        {
          type: "tip",
          text: "Porównuj blok tylko z **samym sobą**. Tam, gdzie trójka przesunięta w prawo nakłada się na czwórkę przesuniętą w lewo, nic nie jest udowodnione, bo to różne bloki.",
        },
      ],
    },
    {
      heading: "Technika 3: przekreślaj pola poza zasięgiem bloków",
      blocks: [
        {
          type: "p",
          text: "Gdy w linii są już jakieś zamalowane pola, bloki nie mogą się dowolnie przesuwać. Sprawdź, jak daleko sięga każdy blok; każde pole poza zasięgiem wszystkich bloków musi być puste, więc je przekreśl (to tzw. **proste przerwy**).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*...#...**"],
            rowClues: ["4"],
          },
          alt: "Wiersz z 10 pól i liczbą 4. Pole 5 jest już zamalowane. Pole 1 oraz pola 9 i 10 są przekreślone, a po cztery pola z każdej strony pola 5 pozostają otwarte.",
          caption:
            "Jedyna czwórka musi obejmować zamalowane pole, więc sięga co najwyżej 3 pola w każdą stronę. Pola 1, 9 i 10 odpadają.",
        },
      ],
    },
    {
      heading: "Technika 4: wymuszanie od brzegu",
      blocks: [
        {
          type: "p",
          text: "Zamalowane pole na brzegu siatki (albo tuż obok przekreślonego pola) może być tylko **początkiem pierwszego bloku**. Cały blok jest więc ustalony, a pole po nim musi być puste.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["#++*......"],
            rowClues: ["3 2"],
          },
          alt: "Wiersz z 10 pól i liczbami 3 2. Pierwsze pole jest zamalowane, więc pola 2 i 3 są zamalowane, żeby dokończyć trójkę, a pole 4 jest przekreślone.",
          caption:
            "Pierwsze pole jest zamalowane, więc trójka musi się tu zaczynać: zamaluj jeszcze dwa pola i przekreśl następne.",
        },
        {
          type: "p",
          text: "Zamalowane pole blisko brzegu działa podobnie. W wierszu, w którym pierwsza liczba to 3, zamalowane drugie pole oznacza, że trójka musi pokryć także trzecie pole, bo blok nie może zacząć się dalej w lewo niż brzeg.",
        },
      ],
    },
    {
      heading: "Technika 5: skończone bloki i skończone linie",
      blocks: [
        {
          type: "ul",
          items: [
            "**Skończony blok dostaje krzyżyk z obu stron.** Jeśli blok ma już tyle pól, ile mówi liczba, pola tuż przed nim i tuż za nim muszą być puste.",
            "**Skończoną linię przekreślasz do końca.** Gdy wszystkie bloki w linii są narysowane, każde inne pole w niej jest puste. W GameLake włącz **Auto ✕**, a gra przekreśli je za ciebie.",
            "**Zero czyści całą linię.** Przekreśl każde pole.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**#**##***"],
            rowClues: ["1 2"],
          },
          alt: "Wiersz z 10 pól i liczbami 1 2. Jedynka i dwójka są już zamalowane, więc wszystkie pozostałe pola są przekreślone.",
          caption:
            "Jedynka i dwójka są już narysowane, więc reszta wiersza jest pusta.",
        },
        {
          type: "p",
          text: "Krzyżyki są tak samo ważne jak zamalowane pola. Każdy krzyżyk skraca miejsce, w którym może się przesuwać blok, a to wraca prosto do nakładania i zasięgu w liniach, które go przecinają.",
        },
      ],
    },
    {
      heading: "Wszystko razem: rozwiązujemy serce 5×5",
      blocks: [
        {
          type: "p",
          text: "Oto serce z początku poradnika, rozwiązane wyłącznie technikami z tego tekstu, z przechodzeniem między wierszami a kolumnami:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: [".....", "+++++", "+++++", "..+..", "....."],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [1, 2, 3],
              },
              alt: "Krok 1: wiersze 2 i 3 są całkowicie zamalowane, a środkowe pole wiersza 4 też.",
              caption:
                "1. Wiersze: dwie piątki wypełniają swoje wiersze, a nakładanie trójki daje środkowe pole wiersza 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["*...*", "#####", "#####", "*+#+*", "*...*"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [0, 1, 3, 4],
              },
              alt: "Krok 2: skrajne kolumny są skończone, więc ich pozostałe pola są przekreślone. Czwórki w kolumnach 2 i 4 zamalowują wiersz 4.",
              caption:
                "2. Kolumny: skrajne dwójki są skończone, więc przekreśl resztę. Czwórki w kolumnach 2 i 4 muszą pokryć wiersz 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x+*+x", "#####", "#####", "x###x", "x...x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [0],
              },
              alt: "Krok 3: w górnym wierszu, z przekreślonymi obiema krawędziami, 1 1 musi trafić w pola 2 i 4 z przerwą pośrodku.",
              caption:
                "3. Wiersze: w górnym wierszu zostały tylko trzy pola na 1 1, więc musi być: zamalowane, przerwa, zamalowane.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x#x#x", "#####", "#####", "x###x", "x*+*x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [1, 2, 3],
              },
              alt: "Krok 4: czwórka w środkowej kolumnie musi sięgać dolnego wiersza, a dolne pola kolumn 2 i 4 są przekreślone. Serce jest gotowe.",
              caption:
                "4. Kolumny: środkowa czwórka musi sięgać dolnego wiersza, kolumny 2 i 4 są skończone. Rozwiązane!",
            },
          ],
        },
      ],
    },
    {
      heading: "Nonogramy w GameLake",
      blocks: [
        {
          type: "p",
          text: "Każdy nonogram w GameLake sprawdził solver: ma jedno rozwiązanie, do którego dojdziesz **linia po linii**, używając tylko takiego rozumowania jak w tym poradniku, więc nigdy nie musisz zgadywać. Wybierz **Łatwy** (od 5×5 do 8×8), **Średni** (10×10), **Trudny** (15×15) albo obrazek **Codziennie** w rozmiarze 10×10.",
        },
        {
          type: "ul",
          items: [
            "Stuknij pole, żeby je zamalować, albo przeciągnij wzdłuż linii, żeby zamalować kilka naraz. Przełącz na ✕ albo przytrzymaj pole, żeby je przekreślić.",
            "Łatwy, Średni i Codziennie od razu pokazują błędne pole; Średni i Codziennie dają trzy życia. Trudny nic nie sprawdza, dopóki obrazek nie jest dobry, więc krzyżykami pilnuj kolejności.",
            "Utknąłeś? **Naucz mnie** podświetla kolejne pola, które możesz wyliczyć, i mówi dlaczego, tak jak w tym tekście: linia, w której liczby wypełniają całą długość, nakładanie (dla siódemki w wierszu z 10 pól: „gdziekolwiek zaczyna, środkowe 4 pola muszą być zamalowane”), pola poza zasięgiem bloków, blok, który może stać tylko w jednym miejscu, albo skończona linia do przekreślenia.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Jak rozwiązać nonogram?",
      "Zajmuj się jedną linią naraz. Wypełniaj linie, w których liczby dają pełną długość, stosuj nakładanie przy dużych liczbach, przekreślaj pola poza zasięgiem bloków i ciągle przechodź między wierszami a kolumnami.",
    ],
    [
      "Od czego zacząć nonogram?",
      "Od największych liczb i linii, w których suma wypełnia całą długość, np. 5 w wierszu z 5 pól albo 4 5 w wierszu z 10 pól. Dają ci pola w pustej siatce.",
    ],
    [
      "Czy w nonogramach trzeba zgadywać?",
      "W dobrze zrobionej łamigłówce nie. Każdy nonogram w GameLake da się rozwiązać logicznie, linia po linii, i ma jedno rozwiązanie.",
    ],
    [
      "Co oznacza 0 w nonogramie?",
      "Że w tej linii nie ma ani jednego zamalowanego pola, więc możesz przekreślić każde jej pole.",
    ],
    [
      "Jak jeszcze nazywają się nonogramy?",
      "Griddlers, hanjie, paint by numbers i picross to inne nazwy tego samego rodzaju obrazkowych łamigłówek logicznych.",
    ],
    [
      "Kto wymyślił nonogramy?",
      'Non Ishida i Tetsuya Nishio, niezależnie od siebie, w Japonii pod koniec lat 80. Nazwa pochodzi od „Non” i „diagram”.',
    ],
  ],
  related: [
    "nonogram-techniques",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
