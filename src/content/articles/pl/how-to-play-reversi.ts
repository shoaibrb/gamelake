import type { TranslatedArticle } from "../types";

const before = [
  "........",
  "........",
  "..GGG...",
  "...PP...",
  "..PPPG..",
  "...GP...",
  "....P...",
  "........",
];

const after = [
  "........",
  "........",
  "..GGG...",
  "...GP...",
  "..PPGG..",
  "...GGG..",
  "....P...",
  "........",
];

const pass = [
  "..PPP...",
  ".G.P....",
  "..GG....",
  "...GG...",
  "...GG...",
  "....G...",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-play-reversi",
  slug: "jak-grac-w-reversi",
  game: "reversi",
  title: "Jak grać w Reversi: zasady dla początkujących",
  seoTitle: "Jak grać w Reversi: zasady dla początkujących | GameLake",
  description:
    "Zasady Reversi w prostych słowach: cztery pionki na starcie, jak okrążać i przewracać, pasowanie, koniec gry i liczenie wyniku. Z czytelnymi diagramami.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Reversi gra się na planszy 8×8, na której na starcie leżą **cztery pionki na środku**, po dwa w każdym kolorze. Gracze kładą na zmianę po jednym pionku tak, żeby **okrążyć prostą linię** pionków przeciwnika między nowym pionkiem a swoim własnym; każdy okrążony pionek zmienia kolor na twój. Jeśli nie możesz nic okrążyć, pasujesz. Gdy żaden z graczy nie ma ruchu, wygrywa ten, kto ma **więcej pionków**.",
  sections: [
    {
      heading: "Plansza i start",
      blocks: [
        {
          type: "p",
          text: "Potrzebujesz planszy 8×8 (64 pola) i 64 pionków, które z każdej strony mają inny kolor. Kolumny oznaczamy literami od a do h, a rzędy cyframi od 1 do 8, więc każde pole ma swoją nazwę, na przykład d3.",
        },
        {
          type: "p",
          text: "Gra zaczyna się od czterech pionków na czterech środkowych polach, ułożonych po przekątnej: dwa pionki każdego gracza stykają się tylko rogami. Pierwszy ruch należy do ciemniejszego koloru. W [Reversi na GameLake](/pl/gry/reversi/) grasz czarnymi i zaczynasz pierwszy, a białymi gra żółw Hops.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "Pozycja startowa w Reversi: białe pionki na d4 i e5, czarne na e4 i d5. Kropki oznaczają cztery dozwolone pierwsze ruchy czarnych: d3, c4, f5 i e6.",
          caption:
            "Pozycja startowa. Cztery możliwe pierwsze ruchy czarnych są oznaczone kropkami, a każdy przewraca jeden biały pionek.",
        },
      ],
    },
    {
      heading: "Jak wygląda ruch",
      blocks: [
        {
          type: "p",
          text: "W swojej turze kładziesz jeden pionek na puste pole. Ruch jest dozwolony tylko wtedy, gdy **okrąża** co najmniej jeden pionek przeciwnika:",
        },
        {
          type: "ul",
          items: [
            "Spójrz w osiem kierunków od nowego pionka: w lewo, w prawo, w górę, w dół i po czterech przekątnych.",
            "Linia jest okrążona, gdy jeden lub więcej pionków przeciwnika stoi bez przerwy między twoim nowym pionkiem a innym twoim pionkiem.",
            "Bez dziur: puste pole w środku przerywa linię.",
          ],
        },
        {
          type: "p",
          text: "Każdy okrążony pionek zmienia kolor na twój, i to **we wszystkich kierunkach naraz**. Nie możesz wybrać, że przewrócisz tylko część z nich.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "reversi",
                rows: before,
                dots: ["b4", "f4", "b5", "b6", "d7", "e8", "f8"],
                good: ["f6"],
              },
              alt: "Pozycja w środku partii Reversi, ruch mają czarne. Kropki oznaczają dozwolone ruchy czarnych, a pole f6 jest obwiedzione na limonkowo.",
              caption:
                "Ruch czarnych. Kropki to wszystkie dozwolone ruchy, a my zagramy f6 (obwiedzone).",
            },
            {
              diagram: {
                kind: "reversi",
                rows: after,
                flips: ["d4", "e5", "e6"],
              },
              alt: "Ta sama pozycja po ruchu czarnych na f6. Trzy pionki, które właśnie zmieniły kolor na czarny, są obwiedzione: d4 i e5 na przekątnej oraz e6 obok nowego pionka.",
              caption:
                "f6 okrąża dwie linie: e5 i d4 na przekątnej aż do c3 oraz e6 w rzędzie do d6. Wszystkie trzy pionki się przewracają.",
            },
          ],
        },
        {
          type: "p",
          text: "Przewrócenia nie tworzą reakcji łańcuchowej. Liczą się tylko linie wychodzące od pionka, który właśnie położyłeś, więc pionek, który się przewrócił, niczego już nie okrąża, nawet jeśli teraz zamyka własną linię.",
        },
      ],
    },
    {
      heading: "Gdy nie masz ruchu: pasowanie",
      blocks: [
        {
          type: "p",
          text: "Jeśli żadne puste pole nie pozwala ci okrążyć pionka, **pasujesz** i ruch ma znowu przeciwnik. Pasowanie nie jest wyborem: jeśli masz dozwolony ruch, musisz go zagrać. Na GameLake kropki pokazują twoje dozwolone ruchy, a gdy ich nie ma, gra pasuje za ciebie.",
        },
        {
          type: "diagram",
          diagram: { kind: "reversi", rows: pass, dots: ["a3", "b4", "d6"] },
          alt: "Pozycja w Reversi z ośmioma czarnymi i czterema białymi pionkami. Kropki oznaczają trzy pola, a3, b4 i d6, które są dozwolonymi ruchami białych.",
          caption:
            "Czarne mają dwa razy więcej pionków, ale nie mają dozwolonego ruchu, bo żadne puste pole nie okrąża białego pionka. Czarne pasują, a białe grają jedno z pól oznaczonych kropką.",
        },
        {
          type: "p",
          text: "Ta pozycja to dobra lekcja sama w sobie: więcej pionków nie znaczy, że wygrywasz. Liczy się to, żeby mieć **ruchy**. Na tym pomyśle opiera się nasz [poradnik, jak wygrywać w Reversi](/pl/poradniki/reversi-jak-wygrac/).",
        },
      ],
    },
    {
      heading: "Koniec gry i kto wygrywa",
      blocks: [
        {
          type: "p",
          text: "Gra kończy się, gdy **żaden z graczy nie może wykonać ruchu**. Zwykle dzieje się tak, bo wszystkie 64 pola są zajęte, ale może się to zdarzyć wcześniej, na przykład gdy jeden z graczy straci wszystkie pionki (tzw. wyczyszczenie planszy).",
        },
        {
          type: "p",
          text: "Policz pionki każdego koloru. Wygrywa gracz, który ma ich więcej, a 32:32 to remis. W turniejach puste pola, które zostały na końcu, doliczane są zwycięzcy. GameLake po prostu liczy pionki na planszy.",
        },
      ],
    },
    {
      heading: "Zasady w skrócie",
      blocks: [
        {
          type: "table",
          head: ["Zasada", "Co oznacza"],
          rows: [
            [
              "Start",
              "Cztery pionki na środku, ułożone po przekątnej. Pierwszy rusza ciemniejszy kolor (na GameLake też czarny).",
            ],
            [
              "Dozwolony ruch",
              "Musi okrążyć co najmniej jedną prostą linię pionków przeciwnika.",
            ],
            [
              "Przewracanie",
              "Przewraca się każdy okrążony pionek w każdym kierunku. Bez wybierania i bez reakcji łańcuchowych.",
            ],
            [
              "Pasowanie",
              "Tylko gdy nie masz dozwolonego ruchu. Wtedy ruch ma znowu przeciwnik.",
            ],
            [
              "Koniec",
              "Gdy żaden z graczy nie może wykonać ruchu, zwykle przy pełnej planszy.",
            ],
            ["Zwycięzca", "Kto ma więcej pionków. Równa liczba to remis."],
          ],
        },
      ],
    },
    {
      heading: "Reversi dawniej i dziś",
      blocks: [
        {
          type: "p",
          text: "Reversi pochodzi z wiktoriańskiej Anglii, gdzie w latach 80. XIX wieku dwóch panów, Lewis Waterman i John W. Mollett, twierdziło, że to właśnie oni ją wymyślili. We wczesnych wersjach plansza zaczynała pusta, a pierwsze pionki gracze układali na czterech środkowych polach sami. Stałe ułożenie po przekątnej, którego używa się dziś, pochodzi z wersji wprowadzonej w Japonii w latach 70. pod marką Othello. Zasady na GameLake to standardowe, współczesne zasady.",
        },
      ],
    },
    {
      heading: "Gra w Reversi na GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "**Stuknij kropkę**, żeby położyć pionek. Kropki zawsze pokazują wszystkie dozwolone ruchy.",
            "**Łatwy, Średni albo Trudny.** Łatwy popełnia mnóstwo błędów i często oddaje rogi, Średni patrzy dwa ruchy do przodu, a Trudny patrzy pięć ruchów naprzód i ostatnie dziesięć pól gra bezbłędnie.",
            "**2 graczy.** Podawajcie sobie urządzenie między turami, żeby zagrać ze znajomym.",
            "**Naucz mnie.** Wciśnij, żeby dostać podpowiedź: Hops zaznacza dobry ruch i prostymi słowami tłumaczy, dlaczego jest dobry.",
          ],
        },
      ],
    },
    {
      heading: "Trzy wskazówki na pierwsze partie",
      blocks: [
        {
          type: "ol",
          items: [
            "**Zajmuj rogi.** Pionka w rogu nie da się już przewrócić.",
            "**Trzymaj się z dala od pól obok pustego rogu**, zwłaszcza tego po przekątnej. Często oddają róg przeciwnikowi.",
            "**Nie przewracaj jak najwięcej.** Duże przewrócenia na początku zwykle dają przeciwnikowi więcej ruchów. Lepiej ogranicz mu wybór.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Jak grać w Reversi?",
      "Zacznij od czterech pionków na środku. Kładźcie na zmianę pionek, który okrąża prostą linię pionków przeciwnika względem twojego pionka; okrążone pionki zmieniają kolor na twój. Gdy żaden z graczy nie ma ruchu, wygrywa ten, kto ma więcej pionków.",
    ],
    [
      "Kto zaczyna w Reversi?",
      "Ciemniejszy kolor, tradycyjnie czarny. Na GameLake czarne też zaczynają.",
    ],
    [
      "Czy w Reversi można pasować?",
      "Tylko wtedy, gdy nie masz dozwolonego ruchu. Jeśli jakikolwiek ruch okrąża pionek, musisz go zagrać.",
    ],
    [
      "Czy trzeba przewrócić każdy okrążony pionek?",
      "Tak. Przewraca się każdy okrążony pionek w każdym kierunku. Nie możesz wybierać.",
    ],
    [
      "Co się dzieje, gdy żaden z graczy nie może wykonać ruchu?",
      "Gra się kończy, nawet jeśli zostały puste pola. Policz pionki; wygrywa ten, kto ma ich więcej.",
    ],
    [
      "Czy Reversi zawsze zaczynało się od czterech pionków na środku?",
      "Nie. W najstarszych wersjach plansza zaczynała pusta, a pierwsze pionki gracze układali na czterech środkowych polach sami. Stałe ułożenie po przekątnej pojawiło się później i dziś jest standardem, także na GameLake.",
    ],
  ],
  related: [
    "how-to-win-at-reversi",
    "how-to-play-four-in-a-row",
    "tic-tac-toe-strategy",
  ],
};

export default article;
