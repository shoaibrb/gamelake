import type { TranslatedArticle } from "../types";

/*
 * Diagrams checked with the game engine (src/games/blockpuzzle/engine.ts): the green piece is a
 * real game shape, the cream blocks are exactly the lines it completes, the points match
 * clearPoints, and in the game-over board none of the three tray pieces fits anywhere.
 */

const article: TranslatedArticle = {
  source: "how-to-play-block-puzzle",
  slug: "jak-grac-w-klocki",
  game: "blockpuzzle",
  title: "Jak grać w Klocki: zasady dla początkujących",
  seoTitle: "Jak grać w Klocki: zasady dla początkujących | GameLake",
  description:
    "Zasady Klocków dla początkujących: układanie figur, czyszczenie rzędów, kolumn i kwadratów 3×3, punktacja, serie i moment, w którym gra się kończy.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W Klockach przeciągasz figury na planszę 9×9. Wypełnij cały **rząd**, **kolumnę** lub **kwadrat 3×3**, a zniknie i zrobi miejsce. Dostajesz po trzy figury naraz, nie możesz ich obracać, a gra kończy się, gdy **żadna figura z twojej tacki nigdzie się nie mieści**. Najwięcej punktów dają kilka linii naraz oraz czyszczenie ruch po ruchu.",
  sections: [
    {
      heading: "Plansza i figury",
      blocks: [
        {
          type: "p",
          text: "Plansza to siatka 9×9, podzielona grubszymi liniami na dziewięć kwadratów 3×3, tak jak w sudoku. Pod nią leży tacka z **trzema figurami**. Każda figura ma stały kształt i składa się z 1 do 5 klocków: są pojedyncze klocki, krótkie i długie belki, małe i duże narożniki, kwadraty, kształty T, L, P, S i plus, litera U, a nawet dwa klocki stykające się tylko rogami.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
            ],
            tray: [["###"], ["##", "##"], ["#..", "#..", "###"]],
          },
          alt: "Pusta plansza Klocków 9×9 podzielona na dziewięć kwadratów 3×3. Pod nią na tacce leżą trzy figury: belka z trzech klocków, kwadrat 2×2 i duży narożnik w kształcie litery L.",
          caption: "Nowa gra: pusta plansza i trzy figury na tacce.",
        },
        {
          type: "p",
          text: "Figur **nie da się obracać ani odbijać**. Belka ułożona poziomo zostaje pozioma, więc ten sam kształt w różnych ułożeniach pojawia się jako osobne figury. To spora część wyzwania: dla każdej figury musisz znaleźć miejsce dokładnie w takiej postaci, w jakiej przyszła.",
        },
      ],
    },
    {
      heading: "Jak położyć figurę",
      blocks: [
        {
          type: "ol",
          items: [
            "**Przeciągnij** figurę z tacki na planszę. Cień pokazuje, gdzie wyląduje.",
            "**Puść ją** tam, gdzie cień pasuje. Jeśli którekolwiek pole pod nią jest zajęte, figura wraca na tackę.",
            "**Połóż wszystkie trzy** figury, w dowolnej kolejności, a pojawią się trzy nowe.",
          ],
        },
        {
          type: "p",
          text: "Możesz też stuknąć figurę, żeby ją podnieść, a potem stuknąć miejsce na planszy, w którym ma wylądować. Na komputerze wybierz figurę klawiszem 1, 2 lub 3, przesuń ją strzałkami i upuść klawiszem Enter.",
        },
      ],
    },
    {
      heading: "Czyszczenie linii",
      blocks: [
        {
          type: "p",
          text: "**Linia** to pełny rząd, pełna kolumna lub pełny kwadrat 3×3. W chwili gdy figura ją dopełni, wszystkie klocki w niej znikają. Nic potem nie spada: reszta planszy zostaje dokładnie tam, gdzie była.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              "...2.....",
              ".........",
              ".........",
              "....3....",
              "...33....",
              "1.......2",
              "ccccccppp",
            ],
          },
          alt: "Prawie pusta plansza. Belka z trzech klocków, w kolorze jasnozielonym, właśnie wypełniła ostatnie trzy pola dolnego rzędu, a cały dolny rząd jest podświetlony, bo za chwilę zniknie.",
          caption:
            "Belka z trzech klocków (jasnozielona) domyka dolny rząd, który znika: 3 punkty za klocki plus 20 za linię.",
        },
        {
          type: "p",
          text: "Rzędy, kolumny i kwadraty 3×3 mogą znikać razem. Jeśli jedną figurą dopełnisz więcej niż jedną linię, wychodzi **kombo**, które daje dużo więcej niż te same linie czyszczone osobno.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".......4.",
              ".......44",
              ".........",
              "....5....",
              "...555...",
              "ccc......",
              "ccp..4...",
              "ccpcccccc",
            ],
          },
          alt: "Plansza, na której pionowa belka z dwóch klocków, w kolorze jasnozielonym, wypełnia ostatnie luki zarówno dolnego rzędu, jak i dolnego lewego kwadratu 3×3. Oba są podświetlone, bo znikną razem.",
          caption:
            "Jedna mała belka dopełnia dolny rząd i dolny lewy kwadrat: dwie linie, 50 punktów plus 2 za klocki.",
        },
      ],
    },
    {
      heading: "Punktacja i serie",
      blocks: [
        {
          type: "p",
          text: "Każdy położony klocek daje 1 punkt. Czyszczenie linii daje znacznie więcej, a jeszcze więcej, gdy znikają razem:",
        },
        {
          type: "table",
          head: ["Linie wyczyszczone jedną figurą", "Punkty"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
        },
        {
          type: "p",
          text: "Jeśli czyścisz linie w kilku ruchach z rzędu, budujesz **serię**. Drugi ruch z czyszczeniem daje ×1,5, trzeci ×2, a mnożnik rośnie za każdym razem o połowę, aż do ×4. Seria trochę wybacza: między czyszczeniami możesz położyć do **dwóch figur, które nic nie czyszczą**, ale trzecia taka figura ją przerywa.",
        },
      ],
    },
    {
      heading: "Kiedy gra się kończy",
      blocks: [
        {
          type: "p",
          text: "Nie ma zegara ani limitu ruchów. Gra kończy się dopiero wtedy, gdy **żadna z figur, które zostały na tacce, nigdzie się nie mieści**. Wystarczy jedna pasująca figura, żebyś grał dalej, więc jedno puste pole może cię uratować, jeśli czeka na ciebie figura z jednego klocka.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "234.51.46",
              ".44646..5",
              "1.164..26",
              "16.6..6..",
              "...11..35",
              ".4434.4..",
              "..55..54.",
              "3..2.6.41",
              "66.231..4",
            ],
            tray: [["#####"], ["##", "##"], [".#.", "###", ".#."]],
          },
          alt: "Zapchana plansza z klockami rozsianymi wszędzie i tylko niewielkimi lukami między nimi. Na tacce leżą belka z pięciu klocków, kwadrat 2×2 i figura plus, a żadna z nich nie mieści się w żadnej luce.",
          caption:
            "Koniec gry: mnóstwo pustych pól, ale nie ma prostego odcinka z pięciu, wolnego kwadratu 2×2 ani miejsca na plus.",
        },
        {
          type: "p",
          text: "Właśnie dlatego rozproszone klocki są groźne. Ta plansza jest zapełniona dopiero w nieco ponad połowie, a mimo to nic się nie mieści. Na poziomie Łatwym, jeśli masz jeszcze cofnięcie, gra zatrzymuje się i pozwala ci cofnąć ostatni ruch, zanim naprawdę się skończy.",
        },
      ],
    },
    {
      heading: "Twoja pierwsza gra: prosty plan",
      blocks: [
        {
          type: "ol",
          items: [
            "**Zanim ruszysz, obejrzyj wszystkie trzy figury.** Zastanów się, gdzie pójdzie każda z nich, a nie tylko pierwsza.",
            "**Zacznij w rogu albo przy krawędzi.** Figury dosunięte do ściany zostawiają otwarty środek na duże kształty później.",
            "**Duże figury kładź najpierw,** dopóki jest dla nich miejsce, a małe zachowaj do wypełniania luk.",
            "**Celuj w linie, które da się szybko domknąć.** Rząd albo kwadrat 3×3 z jedną lub dwiema lukami to czyszczenie, które tylko czeka.",
            "**Unikaj pojedynczych, zamkniętych dziur.** Pole z klockami po wszystkich czterech stronach wypełni tylko figura z jednego klocka.",
          ],
        },
        {
          type: "p",
          text: "Trzymanie klocków razem przy krawędziach, z otwartym środkiem, to sedno każdej dobrej strategii. Gdy będziesz gotowy na kombinacje, serie i wysokie wyniki, przeczytaj [wskazówki do Klocków](/guides/block-puzzle-tips/).",
        },
      ],
    },
    {
      heading: "Tryby w GameLake",
      blocks: [
        {
          type: "table",
          head: ["Tryb", "Figury", "Pomoc", "Cel"],
          rows: [
            [
              "Łatwy",
              "Głównie małe; gra stara się rozdawać tacki, w których wszystko się mieści",
              "Jedno cofnięcie",
              "1000",
            ],
            [
              "Średni",
              "Większe; gra stara się, żeby przynajmniej jedna się mieściła",
              "Brak",
              "1500",
            ],
            ["Trudny", "Więcej kłopotliwych kształtów, co najmniej jeden pasuje", "Brak", "1200"],
            ["Codziennie", "Te same figury dla wszystkich", "Brak", "1200"],
          ],
          caption:
            "Osiągnij cel, żeby wygrać; podwój go na dwie gwiazdki, potrój na trzy. Naucz mnie działa w każdym trybie.",
        },
        {
          type: "p",
          text: "Pomysł będzie ci znajomy, jeśli grałeś w Block Blast albo inne gry z układaniem klocków: kładziesz kształty, wypełniasz linie, robisz miejsce. Wersja w GameLake ma planszę 9×9, na której kwadraty 3×3 też liczą się jako linie. Jeśli nie wiesz, gdzie położyć figurę, stuknij **Naucz mnie**: Hops podświetli miejsce i wyjaśni, dlaczego jest dobre: czy czyści linię, przybliża ją do wyczyszczenia, czy chowa dużą figurę, póki jest jeszcze miejsce.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak grać w Klocki?",
      "Przeciągaj trzy figury z tacki na planszę 9×9. Wypełnij rząd, kolumnę lub kwadrat 3×3, żeby go wyczyścić. Gra kończy się, gdy żadna z twoich figur się nie mieści.",
    ],
    [
      "Czy w Klockach można obracać figury?",
      "Nie. Figury zachowują kształt i ułożenie, w jakim przychodzą, więc musisz znaleźć dla nich miejsce w takiej postaci, w jakiej są.",
    ],
    [
      "Czy klocki spadają w dół po wyczyszczeniu linii?",
      "Nie. Znika tylko wyczyszczona linia, a wszystkie inne klocki zostają tam, gdzie były.",
    ],
    [
      "Jak działa punktacja w Klockach?",
      "1 punkt za każdy położony klocek, 20 punktów za jedną linię, 50 za dwie naraz, 90 za trzy i 140 za cztery, pomnożone przez premię za serię.",
    ],
    [
      "Kiedy kończy się gra w Klocki?",
      "Gdy żadna z figur, które zostały na tacce, nigdzie się nie mieści na planszy. Nie ma zegara.",
    ],
    [
      "Co liczy się jako linia?",
      "Pełny rząd, pełna kolumna lub pełny kwadrat 3×3. Wszystkie trzy czyszczą się tak samo.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
