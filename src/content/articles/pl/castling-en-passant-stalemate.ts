import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "castling-en-passant-stalemate",
  slug: "roszada-bicie-w-przelocie-pat",
  game: "chess",
  title: "Roszada, bicie w przelocie i pat: zasady szachów wyjaśnione",
  seoTitle: "Roszada, bicie w przelocie i pat w szachach | GameLake",
  description:
    "Trzy zasady szachów, o które kłócą się początkujący: jak i kiedy wykonać roszadę, jak działa bicie w przelocie i dlaczego pat to remis, a nie wygrana.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Roszada** polega na przesunięciu króla o dwa pola w stronę wieży, a wieża przeskakuje na pole, które król minął. **Bicie w przelocie** pozwala pionkowi zbić pionek przeciwnika, który właśnie przeszedł o dwa pola i stanął obok niego, tak jakby ruszył się tylko o jedno. **Pat** to sytuacja, gdy gracz na ruchu nie ma szacha, ale też nie ma żadnego legalnego ruchu: partia kończy się remisem.",
  sections: [
    {
      heading: "Czym jest roszada?",
      blocks: [
        {
          type: "p",
          text: "Roszada to jedyny ruch w szachach, w którym przesuwasz dwie figury naraz: króla i jedną z wież. Za jednym razem załatwiasz dwie ważne sprawy: chowasz króla za pionkami i ustawiasz wieżę bliżej środka planszy.",
        },
        {
          type: "h3",
          text: "Jak wykonać roszadę",
        },
        {
          type: "ul",
          items: [
            "**Roszada krótka (po stronie króla):** król idzie o dwa pola w stronę wieży h (e1 na g1 u białych), a wieża przeskakuje na pole obok niego (h1 na f1). Zapisujesz ją jako **O-O**.",
            "**Roszada długa (po stronie hetmana):** król idzie o dwa pola w stronę wieży a (e1 na c1), a wieża przeskakuje na d1. Zapis: **O-O-O**.",
          ],
        },
        {
          type: "p",
          text: "Czarne roszują tak samo, tylko na ósmym rzędzie: król ląduje na g8 lub c8, wieża na f8 lub d8. W grze turniejowej najpierw ruszasz króla, potem wieżę, i to jedną ręką.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Ke1", "Rh1"],
                ranks: [1],
              },
              alt: "Pierwsza linia białych przed roszadą: wieża na a1, król na e1, wieża na h1, a pola pomiędzy nimi są puste.",
              caption:
                "Przed roszadą: król na e1, wieże na a1 i h1, nic pomiędzy nimi.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Kg1", "Rf1"],
                ranks: [1],
                highlight: ["e1", "h1"],
              },
              alt: "Pierwsza linia białych po roszadzie krótkiej: król na g1, wieża na f1, druga wieża nadal na a1. Pola startowe e1 i h1 są podświetlone.",
              caption:
                "Po roszadzie krótkiej (O-O): król z e1 na g1, wieża z h1 na f1. Pola startowe podświetlone.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Kc1", "Rd1", "Rh1"],
                ranks: [1],
                highlight: ["a1", "e1"],
              },
              alt: "Pierwsza linia białych po roszadzie długiej: król na c1, wieża na d1, druga wieża nadal na h1. Pola startowe a1 i e1 są podświetlone.",
              caption:
                "Po roszadzie długiej (O-O-O): król z e1 na c1, wieża z a1 na d1.",
            },
          ],
        },
        {
          type: "h3",
          text: "Kiedy nie możesz zrobić roszady",
        },
        {
          type: "p",
          text: "Roszadę możesz wykonać tylko wtedy, gdy spełnione są **wszystkie** te warunki:",
        },
        {
          type: "ol",
          items: [
            "Twój król **jeszcze się nie ruszył** w tej partii.",
            "Wieża, z którą roszujesz, **jeszcze się nie ruszyła**.",
            "Między królem a tą wieżą **nie ma żadnych figur**.",
            "Twój król **nie stoi teraz pod szachem**.",
            "Król **nie przechodzi** przez pole atakowane przez figurę przeciwnika.",
            "Król **nie kończy ruchu pod szachem**.",
          ],
        },
        {
          type: "p",
          text: "Są rzeczy, które wiele osób uważa za zakazane, a wcale takie nie są: **wieża** może być atakowana, a przy roszadzie długiej może przejść przez atakowane pole (b1 lub b8), bo liczy się tylko droga króla. Możesz też zrobić roszadę później, nawet jeśli wcześniej miałeś szacha, o ile wyszedłeś z niego bez ruszania króla.",
        },
      ],
    },
    {
      heading: "Czym jest bicie w przelocie?",
      blocks: [
        {
          type: "p",
          text: "Bicie w przelocie (po francusku en passant) istnieje dzięki temu, że pionek może na początku ruszyć o dwa pola. Bez tej zasady pionek mógłby prześliznąć się obok pionka przeciwnika, który zbiłby go, gdyby ruszył się tylko o jedno pole.",
        },
        {
          type: "p",
          text: "Zasada jest taka. Jeśli pionek przeciwnika przejdzie **o dwa pola** z pozycji wyjściowej i stanie **tuż obok** twojego pionka, możesz go zbić **tak, jakby przeszedł tylko o jedno pole**: przesuwasz się po skosie na pole, które ominął, a pionek przeciwnika znika z planszy.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe5", "pd5"],
            files: "abcdefgh",
            ranks: [4, 5, 6, 7],
            arrows: [["d7", "d5"]],
            dots: ["d6"],
            captures: ["d5"],
          },
          alt: "Pionek czarnych właśnie przeszedł z d7 na d5 i stanął obok białego pionka na e5. Białe mogą zbić w przelocie, przesuwając pionek z e5 na d6 i usuwając czarny pionek z d5.",
          caption:
            "Czarne właśnie zagrały d7-d5. Biały pionek z e5 może go zbić w przelocie, idąc na d6 (kropka); pionek na d5 (obwiedziony) znika.",
        },
        {
          type: "ul",
          items: [
            "W przelocie bić mogą tylko **pionki** i tylko **pionki** można tak zbić.",
            "Twój pionek musi stać na **piątym rzędzie** (rząd 5 u białych, rząd 4 u czarnych).",
            "Musisz to zrobić **od razu**, w następnym ruchu. Jeśli zagrasz coś innego, okazja przepada.",
            "Bicie jest nieobowiązkowe, chyba że to twój jedyny legalny ruch. Wtedy musisz je zagrać jak każdy inny ruch.",
          ],
        },
      ],
    },
    {
      heading: "Czym jest pat?",
      blocks: [
        {
          type: "p",
          text: "Pat zdarza się wtedy, gdy gracz na ruchu **nie ma żadnego legalnego ruchu**, a jego król **nie stoi pod szachem**. Partia kończy się natychmiast **remisem**. Nikt nie wygrywa, bez względu na to, ile figur ma jedna ze stron.",
        },
        {
          type: "p",
          text: "Na to łapie się mnóstwo początkujących, którzy wygrywają bez problemu: zbijają wszystkie figury przeciwnika, po czym przypadkiem zostawiają samotnego króla bez żadnego ruchu. Oto klasyczny przykład:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["kh8", "Qg6", "Kf6"],
            files: "defgh",
            ranks: [5, 6, 7, 8],
            highlight: ["g6"],
          },
          alt: "Czarny król na h8, biały hetman na g6, biały król na f6. Ruch czarnych. Czarny król nie ma szacha, ale pola g8, g7 i h7 są atakowane, więc czarne nie mają legalnego ruchu: to pat.",
          caption:
            "Ruch czarnych: król na h8 nie stoi pod szachem, ale pola g8, g7 i h7 są kontrolowane. Brak legalnego ruchu, więc to pat i remis. Hetman na g7 zamiast na g6 dałby mata.",
        },
        {
          type: "table",
          head: ["", "Król pod szachem?", "Jest legalny ruch?", "Wynik"],
          rows: [
            ["Szach", "Tak", "Tak", "Gra trwa; musisz wyjść spod szacha"],
            ["Mat", "Tak", "Nie", "Wygrywa atakujący"],
            ["Pat", "Nie", "Nie", "Remis"],
          ],
        },
        {
          type: "tip",
          text: "Gdy masz dużą przewagę, przed każdym ruchem zapytaj siebie: „Czy po tym ruchu przeciwnik będzie miał legalny ruch?”. Jeśli nie i jego król nie stoi pod szachem, poszukaj innego ruchu.",
        },
      ],
    },
    {
      heading: "Inne sposoby na remis w szachach",
      blocks: [
        {
          type: "p",
          text: "Pat to tylko jeden z kilku sposobów zakończenia partii remisem. Inne, które spotkasz:",
        },
        {
          type: "ul",
          items: [
            "**Trzykrotne powtórzenie pozycji:** ta sama pozycja pojawia się trzy razy, przy tym samym graczu na ruchu.",
            "**Reguła 50 posunięć:** 50 ruchów każdego z graczy bez bicia i bez ruchu pionkiem.",
            "**Brak materiału do mata:** żadna ze stron nie może dać mata, na przykład król kontra król albo król i goniec kontra król.",
            "**Zgoda graczy:** obaj gracze ustalają remis.",
          ],
        },
        {
          type: "p",
          text: "Szachy w GameLake obsługują wszystkie te zasady, w tym roszadę, bicie w przelocie i promocję pionka, więc możesz poćwiczyć z Hopsem albo ze znajomym. Dopiero zaczynasz i nie znasz jeszcze figur? Zacznij od tekstu [jak poruszają się figury szachowe](/pl/poradniki/jak-poruszaja-sie-figury-szachowe/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Czy można zrobić roszadę, gdy król stoi pod szachem?",
      "Nie. Nie możesz roszować, gdy twój król jest pod szachem, a król nie może przechodzić przez atakowane pole ani na nim lądować. Roszadę możesz zrobić później, jeśli wyszedłeś spod szacha bez ruszania króla.",
    ],
    [
      "Czy można zrobić roszadę, gdy wieża jest atakowana?",
      "Tak. Bezpieczne muszą być tylko: pole startowe króla, pole, przez które przechodzi, i pole, na którym ląduje.",
    ],
    [
      "Czy bicie w przelocie jest obowiązkowe?",
      "Nie, jest dobrowolne i możliwe tylko w ruchu następującym zaraz po dwupolowym ruchu pionka przeciwnika. Staje się obowiązkowe jedynie wtedy, gdy to twój jedyny legalny ruch.",
    ],
    [
      "Czy pat to wygrana, czy remis?",
      "Remis. Jeśli gracz na ruchu nie ma legalnego ruchu i nie stoi pod szachem, partia kończy się remisem, nawet jeśli druga strona ma o wiele więcej figur.",
    ],
    [
      "Czym różni się mat od pata?",
      "Przy macie król stoi pod szachem i nie może uciec, więc wygrywa atakujący. Przy pacie król nie ma szacha, ale gracz nie ma legalnego ruchu, więc partia kończy się remisem.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "how-to-set-up-a-chess-board",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
