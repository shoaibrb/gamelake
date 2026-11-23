import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-chinese-checkers",
  slug: "jak-grac-w-chinskie-warcaby",
  game: "chinesecheckers",
  title: "Jak grać w chińskie warcaby: zasady i ustawienie",
  seoTitle: "Jak grać w chińskie warcaby: zasady i ustawienie | GameLake",
  description:
    "Zasady chińskich warcabów dla 2–6 graczy: ustawienie gwiazdy, kroki i skoki, łańcuchy skoków, trójkąt docelowy, zablokowany cel i jak wygrać.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W chińskie warcaby gra się na **sześcioramiennej gwieździe** w **2, 3, 4 lub 6 osób**, a każdy gracz ma **10 kulek** w jednym ramieniu gwiazdy. W swojej kolejce ruszasz jedną kulką: albo **o jedno pole** do sąsiedniego wolnego dołka, albo **skokiem** nad jedną kulką (dowolnego koloru) na puste pole tuż za nią, a skoki możesz **łączyć w łańcuch**, dopóki się da. Nic się nie zbija. Wygrywa ten, kto pierwszy **zapełni trójkąt naprzeciwko swojego startu**.",
  sections: [
    {
      heading: "Plansza i ustawienie",
      blocks: [
        {
          type: "p",
          text: "Plansza to gwiazda z **121 dołków**: sześciokąt na środku i trójkąt z 10 dołków przy każdym z jego sześciu boków. Każdy gracz wybiera kolor i zapełnia jeden trójkąt swoimi **10 kulkami**. Twoim celem jest trójkąt **dokładnie naprzeciwko**.",
        },
        {
          type: "table",
          head: ["Liczba graczy", "Trójkąty startowe"],
          rows: [
            ["2", "Dwa przeciwległe ramiona"],
            ["3", "Co drugie ramię, więc nikt nie startuje naprzeciwko nikogo"],
            ["4", "Dwie pary przeciwległych ramion"],
            ["6", "Wszystkie sześć ramion"],
          ],
          caption: "W pięć osób nie da się zagrać uczciwie: jeden gracz nie miałby nikogo naprzeciwko.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            tint: [
              { camp: 3, color: 0 },
              { camp: 0, color: 1 },
            ],
          },
          alt: "Sześcioramienna plansza w kształcie gwiazdy: dziesięć czerwonych kulek w dolnym ramieniu i dziesięć niebieskich w górnym. Ramię docelowe każdego gracza jest podświetlone jego kolorem: czerwone u góry, niebieskie na dole.",
          caption: "Gra dla dwóch osób: czerwony startuje na dole i ściga się na górę, niebieski robi odwrotnie.",
        },
      ],
    },
    {
      heading: "Ruchy: kroki i skoki",
      blocks: [
        {
          type: "p",
          text: "Gracze ruszają się na zmianę, jedną **kulką** w kolejce. Ruch to albo:",
        },
        {
          type: "ul",
          items: [
            "**Krok:** przesunięcie kulki na dowolne z sześciu sąsiednich pól, jeśli jest wolne.",
            "**Skok:** przeskoczenie nad **jedną** sąsiednią kulką, swoją lub cudzą, na puste pole tuż za nią.",
          ],
        },
        {
          type: "p",
          text: "Po skoku możesz **skakać dalej** z miejsca, w którym wylądowałeś, w dowolnym kierunku, tyle razy, ile się da. Taki łańcuch to serce gry: dobra seria potrafi przenieść kulkę przez pół planszy w jednej kolejce. Kroku i skoków nie wolno łączyć: krok kończy twoją kolejkę.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            marbles: ["-3,4:0", "-2,2:1"],
            path: ["-3,5", "-3,3", "-1,1"],
          },
          alt: "Plansza w kształcie gwiazdy. Czerwona kulka z przedniego rzędu dolnego ramienia skacze nad czerwoną kulką tuż przed nią, a potem nad niebieską, lądując dwa pola dalej. Pokazuje to przerywana linia kończąca się limonkowym kółkiem.",
          caption: "Dwa skoki w jednej kolejce: nad własną kulką, potem nad kulką rywala. Nic się nie zbija, obie zostają na miejscu.",
        },
      ],
    },
    {
      heading: "Nic się nie zbija",
      blocks: [
        {
          type: "p",
          text: "W przeciwieństwie do zwykłych warcabów przeskoczone kulki **zostają na planszy**. Kulki innych graczy to po prostu kamienie do przeskakiwania, tak samo jak twoje. Dlatego w grze w więcej osób środek planszy robi się tłoczny i pełen życia.",
        },
      ],
    },
    {
      heading: "Dojście do trójkąta docelowego",
      blocks: [
        {
          type: "p",
          text: "Gdy kulka dotrze do twojego trójkąta docelowego, może się w nim **poruszać**, ale nie może go już opuścić. Wygrywa ten, kto pierwszy zapełni **wszystkie 10 dołków** swojego celu.",
        },
        {
          type: "p",
          text: "**Zasada blokady:** rywal może zostawić kulkę w twoim celu, żeby cię zatrzymać. Według popularnej nowoczesnej zasady, stosowanej w GameLake, wygrywasz, gdy **każdy dołek celu jest zajęty** i **choć jedna** z tych kulek jest twoja. Więc zalegać w cudzym trójkącie po prostu się nie opłaca.",
        },
      ],
    },
    {
      heading: "Gra w GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "Zagraj w [chińskie warcaby](/pl/gry/chinskie-warcaby/) z żółwiem Hopsem na poziomie **łatwym, średnim lub trudnym**, a przy większych stołach także z jego przyjaciółmi.",
            "Wybierz **Znajomi**, żeby podawać sobie jedno urządzenie, albo **Online** i wyślij link: 2, 3, 4 lub 6 graczy.",
            "Stuknij kulkę (albo ją przeciągnij), potem świecący dołek: mała kropka to krok, kółko to skok.",
            "Utknąłeś? **Naucz mnie** pokaże dobry ruch i wyjaśni dlaczego.",
          ],
        },
        {
          type: "p",
          text: "Taktykę, czyli drabinki i unikanie maruderów, znajdziesz w naszym [poradniku strategii do chińskich warcabów](/pl/poradniki/chinskie-warcaby-strategia/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Ile kulek ma każdy gracz w chińskich warcabach?",
      "Dziesięć, które zapełniają jedno ramię gwiazdy.",
    ],
    [
      "Czy w chińskich warcabach można przeskakiwać własne kulki?",
      "Tak. Możesz przeskoczyć nad dowolną pojedynczą kulką, swoją lub rywala, o ile pole tuż za nią jest puste.",
    ],
    [
      "Czy w chińskich warcabach można skakać więcej niż raz?",
      "Tak. Po skoku możesz skakać dalej z miejsca lądowania, w dowolnym kierunku, dopóki każdy skok jest dozwolony.",
    ],
    [
      "Czy w chińskie warcaby może grać 5 osób?",
      "Nie da się uczciwie: jeden gracz nie miałby nikogo naprzeciwko. Gra się w 2, 3, 4 lub 6 osób.",
    ],
    [
      "Co, jeśli ktoś zostawi kulki w moim trójkącie?",
      "Według nowoczesnej zasady wygrywasz, gdy każdy dołek twojego celu jest zajęty i choć jedna kulka tam jest twoja.",
    ],
    [
      "Czy chińskie warcaby pochodzą z Chin?",
      "Nie. Wymyślono je w Niemczech w 1892 roku jako Stern-Halma. Nazwa „chińskie warcaby” pojawiła się u amerykańskich sprzedawców pod koniec lat 20. XX wieku.",
    ],
  ],
  related: ["chinese-checkers-strategy", "how-to-play-checkers", "checkers-rules-jumps-kings", "how-to-play-reversi"],
};

export default article;
