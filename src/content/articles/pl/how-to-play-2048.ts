import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-2048",
  slug: "jak-grac-w-2048",
  game: "2048",
  title: "Jak grać w 2048: zasady dla początkujących",
  seoTitle: "Jak grać w 2048: zasady dla początkujących | GameLake",
  description:
    "Zasady 2048 po ludzku: jak kafelki się przesuwają i łączą, jak liczy się wynik, kiedy kończy się gra i prosty plan na pierwszą wygraną.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "2048 rozgrywa się na planszy 4×4 z numerowanymi kafelkami. Przesuń palcem (albo naciśnij strzałkę), a **wszystkie kafelki przesuną się** w tę stronę, aż do samego końca; dwa kafelki z **taką samą liczbą**, które się zderzą, łączą się w jeden o wartości ich sumy. Po każdym ruchu pojawia się nowa 2 lub 4. Zrób kafelek **2048**, żeby wygrać; gra kończy się, gdy plansza jest pełna i nic już nie da się połączyć.",
  sections: [
    {
      heading: "Zasady 2048 krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "**Plansza** zaczyna się od dwóch kafelków, każdy to 2 albo 4, na siatce 4×4.",
            "**Przesuń** palcem w górę, w dół, w lewo lub w prawo. Wszystkie kafelki na planszy jadą w tę stronę, aż trafią na brzeg albo na inny kafelek.",
            "**Łączenie:** gdy zderzą się dwa kafelki z tą samą liczbą, powstaje jeden kafelek o podwójnej wartości. 2 i 2 dają 4, 4 i 4 dają 8, i tak aż do 2048.",
            "**Nowy kafelek** (2, a czasem 4) pojawia się na losowym pustym polu po każdym ruchu, który coś zmienia na planszy. Ruch, który niczego nie przesuwa, się nie liczy.",
            "**Wygrywasz**, gdy zrobisz kafelek 2048. Możesz grać dalej o większy kafelek i wyższy wynik.",
            "**Przegrywasz**, gdy każde pole jest zajęte i żadne dwa sąsiednie kafelki się nie zgadzają, więc żaden ruch niczego nie zmieni.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 0, 0, 2],
              [0, 0, 0, 0],
              [0, 4, 0, 0],
              [0, 0, 0, 4],
            ],
            good: ["0,0", "0,3"],
          },
          alt: "Plansza 4 na 4 z dwójką w każdym górnym rogu i dwiema czwórkami niżej. Obie dwójki są obramowane.",
          caption:
            "Przesuń tu w lewo albo w prawo, a obie dwójki zjadą się i połączą w czwórkę.",
        },
      ],
    },
    {
      heading: "Jak kafelki się przesuwają i łączą",
      blocks: [
        {
          type: "p",
          text: "Podstawową ideę większość początkujących łapie od razu. Na tych trzech szczegółach wpada jednak najwięcej osób:",
        },
        {
          type: "ul",
          items: [
            "**Kafelek łączy się tylko raz na ruch.** Cztery dwójki w rzędzie dają dwie czwórki, a nie jedną ósemkę. Dwie nowe czwórki połączą się przy następnym ruchu.",
            "**Najpierw łączą się kafelki najbliżej ściany, w którą przesuwasz.** W rzędzie trzech ósemek przesuniętym w lewo łączą się dwie lewe ósemki, a trzecia dosuwa się obok nich.",
            "**Połączony kafelek nie łączy się ponownie w tym samym ruchu,** nawet jeśli wyląduje obok równego sobie. Rząd 2, 2, 4 przesunięty w lewo daje 4, 4, a nie 8.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [2, 2, 2, 2],
                  [4, 0, 4, 8],
                  [2, 2, 4, 0],
                  [0, 8, 8, 8],
                ],
                swipe: "left",
              },
              alt: "Przed ruchem. Rząd pierwszy: 2, 2, 2, 2. Rząd drugi: 4, puste, 4, 8. Rząd trzeci: 2, 2, 4, puste. Rząd czwarty: puste, 8, 8, 8.",
              caption: "Cztery rzędy przed przesunięciem w lewo...",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [4, 4, 0, 0],
                  [8, 8, 0, 0],
                  [4, 4, 0, 0],
                  [16, 8, 0, 0],
                ],
              },
              alt: "Po ruchu. Rząd pierwszy: 4, 4. Rząd drugi: 8, 8. Rząd trzeci: 4, 4. Rząd czwarty: 16, 8.",
              caption:
                "...i po (zanim pojawi się nowy kafelek). Każdy kafelek połączył się najwyżej raz.",
            },
          ],
        },
      ],
    },
    {
      heading: "Jak liczy się wynik",
      blocks: [
        {
          type: "p",
          text: "Każde połączenie dodaje do wyniku wartość nowego kafelka. Dwie dwójki dają 4 punkty, dwie 64 dają 128, a ostatnia para 1024 daje 2048. Samo przesuwanie bez łączenia nie daje nic. Ponieważ każdy duży kafelek powstaje z wielu mniejszych połączeń, kafelek 2048 zrobiony z dwójek daje po drodze około 20 000 punktów.",
        },
        {
          type: "p",
          text: "GameLake zapamiętuje twój **rekord** w każdym trybie, więc widzisz, czy robisz postępy.",
        },
      ],
    },
    {
      heading: "Kiedy kończy się gra?",
      blocks: [
        {
          type: "p",
          text: "Gra nie kończy się tylko dlatego, że plansza jest pełna. Dopóki dwa stykające się kafelki (obok siebie albo jeden nad drugim) mają tę samą liczbę, ruch może je połączyć i zwolnić pole. Koniec następuje dopiero wtedy, gdy plansza jest pełna **i** żadni sąsiedzi się nie zgadzają.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 4, 2, 4],
              [4, 2, 4, 2],
              [2, 4, 2, 4],
              [4, 2, 4, 2],
            ],
          },
          alt: "Pełna plansza, na której dwójki i czwórki układają się na przemian jak szachownica, więc żadne dwa stykające się kafelki nie są równe.",
          caption:
            "Koniec gry: każde pole jest zajęte i żadne dwa stykające się kafelki się nie zgadzają, więc nic nie ruszy.",
        },
      ],
    },
    {
      heading: "Prosty plan na pierwszą wygraną",
      blocks: [
        {
          type: "p",
          text: "Przesuwanie na chybił trafił zwykle kończy się największym kafelkiem 128 albo 256. Ten plan dla początkujących zaprowadzi większość osób znacznie dalej:",
        },
        {
          type: "ol",
          items: [
            "**Wybierz róg** (na przykład lewy dolny) i staraj się trzymać w nim największy kafelek przez całą grę.",
            "**Przesuwaj głównie w dwóch kierunkach**, w dół i w lewo dla tego rogu. Użyj prawej strony, gdy utkniesz, a góry tylko wtedy, gdy nic innego się nie rusza.",
            "**Trzymaj dolny rząd pełny**, żeby duże kafelki nie wyjechały z miejsca.",
            "**Układaj kafelki po kolei** od rogu: 256, 128, 64, 32... żeby jedno połączenie na końcu uruchomiło całą lawinę łączeń.",
          ],
        },
        {
          type: "p",
          text: "Tak w skrócie wygląda strategia rogu. Nasz pełny poradnik, [jak wygrać w 2048](/pl/poradniki/jak-wygrac-w-2048/), pokazuje łańcuch węża, ruchy, których unikać, i to, jak się pozbierać, gdy duży kafelek zostanie wyciągnięty z rogu.",
        },
      ],
    },
    {
      heading: "Typowe błędy początkujących",
      blocks: [
        {
          type: "ul",
          items: [
            "**Łączenie wszystkiego, co widać.** Połączenie na środku planszy daje satysfakcję, ale często rozrzuca kafelki. Zapytaj siebie, czy pomaga to twojemu rogowi.",
            "**Używanie wszystkich czterech kierunków po równo.** Wtedy największy kafelek wędruje po planszy, a nowe kafelki zostają uwięzione za nim.",
            "**Zapominanie, że nowe kafelki wypełniają luki.** Każdy ruch dodaje kafelek, więc ruch, który robi lukę obok dużego kafelka, zaprasza tam dwójkę.",
            "**Pośpiech.** Plansza potrafi wyglądać spokojnie, a po kilku ruchach się zapełnić. Zwolnij, gdy zajętych jest więcej niż pół pól.",
          ],
        },
      ],
    },
    {
      heading: "Gra w 2048 na GameLake",
      blocks: [
        {
          type: "table",
          head: ["Tryb", "Plansza", "Cofnij"],
          rows: [
            ["Łatwy", "5×5", "Tak, ostatni ruch"],
            ["Średni", "4×4 (klasyczny rozmiar)", "Tak, ostatni ruch"],
            ["Trudny", "4×4", "Nie"],
            ["Codziennie", "4×4", "Nie"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Sterowanie:** na telefonie lub tablecie przesuwaj palcem; na komputerze użyj strzałek albo W, A, S, D.",
            "**Codziennie:** wszyscy dostają te same nowe kafelki w tych samych miejscach, więc dzienne wyniki to uczciwy wyścig. Zmienia się o północy.",
            "**Graj dalej:** po zrobieniu 2048 możesz grać o 4096 albo zacząć nową grę.",
          ],
        },
      ],
    },
    {
      heading: "Skąd wzięła się gra 2048",
      blocks: [
        {
          type: "p",
          text: "2048 napisał włoski programista **Gabriele Cirulli** i udostępnił za darmo w sieci w **marcu 2014 roku**. Była to odmiana wcześniejszych łamigłówek z przesuwanymi liczbami, a ponieważ jej kod był otwarty, powstało mnóstwo kolejnych wersji. Siatka 4×4, dwójki i czwórki oraz cel 2048 pochodzą właśnie z tego oryginału.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jaki jest cel gry 2048?",
      "Przesuwać i łączyć pasujące kafelki, aż powstanie kafelek o wartości 2048. Potem możesz grać dalej o wyższy wynik.",
    ],
    [
      "Jak łączą się kafelki w 2048?",
      "Gdy podczas ruchu zderzą się dwa kafelki z tą samą liczbą, łączą się w jeden o wartości ich sumy. Każdy kafelek może się połączyć tylko raz na ruch.",
    ],
    [
      "Dlaczego pojawiła się czwórka zamiast dwójki?",
      "Nowe kafelki to zwykle dwójki, ale czasem trafia się czwórka. Na GameLake to mniej więcej jeden nowy kafelek na dziesięć.",
    ],
    [
      "Kiedy w 2048 jest koniec gry?",
      "Gdy każde pole jest zajęte i żadne dwa stykające się kafelki nie mają tej samej liczby, więc żaden ruch nie zmieni planszy.",
    ],
    [
      "Czy 2048 to gra losowa, czy umiejętności?",
      "Jedno i drugie. Miejsca pojawiania się nowych kafelków są losowe, ale o większości partii decyduje to, jak układasz planszę. Spokojna strategia rogu wygrywa znacznie częściej niż przesuwanie na oślep.",
    ],
  ],
  related: ["how-to-win-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
