import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "yatzy-strategy",
  slug: "yatzy-strategia",
  game: "yatzy",
  title: "Yatzy strategia: jakie kości zostawiać i gdzie wpisywać wynik",
  seoTitle: "Yatzy strategia: jakie kości zostawiać | GameLake",
  description: "Strategia w Yatzy, która działa: jak zdobyć premię za 63 punkty, jakie kości zostawiać, kiedy gonić strity i Yatzy oraz które pole poświęcić.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Najlepsza strategia w Yatzy to **najpierw gonić premię górną**: zbierz trzy lub więcej kości każdego numeru w polach od Jedynek do Szóstek, a 35 punktów zwykle rozstrzyga grę. **Zostawiaj pary i trójki wysokich numerów**, goń strity tylko od **czwórki po kolei otwartej z obu stron** (2-3-4-5), zachowaj **Szansę** na zły późny rzut, a gdy musisz wpisać 0, **poświęć Jedynki albo, późno w grze, Yatzy**.",
  sections: [
    {
      heading: "1. Najpierw premia górna",
      blocks: [
        {
          type: "p",
          text: "Premia 35 punktów za 63+ w polach od Jedynek do Szóstek jest warta więcej niż Full. **63 to dokładnie po trzy kości każdego numeru**, więc traktuj każde górne pole jak „trójkę lub lepiej”. Cztery kości jednego numeru to kredyt, który możesz wydać na słabsze pole: cztery szóstki (24) to 6 ponad normę, tyle co potrzeba, żeby pokryć 0 w Jedynkach.",
        },
        {
          type: "table",
          head: ["Pole", "Norma (trzy kości)", "Cztery kości to"],
          rows: [
            ["Jedynki", "3", "+1"],
            ["Dwójki", "6", "+2"],
            ["Trójki", "9", "+3"],
            ["Czwórki", "12", "+4"],
            ["Piątki", "15", "+5"],
            ["Szóstki", "18", "+6"],
          ],
          caption: "Prowadź bieżący bilans „powyżej lub poniżej normy”: jeśli gdy górna część jest pełna, jesteś na normie lub powyżej, premia jest twoja.",
        },
      ],
    },
    {
      heading: "2. Co zostawić po pierwszym rzucie",
      blocks: [
        {
          type: "ol",
          items: [
            "**Trzy lub cztery takie same:** zostaw je. Szukaj kolejnych takich samych; wynik pasuje do górnego pola, Trójki, Czwórki lub Yatzy.",
            "**Cztery po kolei, otwarte z obu stron** (2-3-4-5): zostaw je. Jedynka albo szóstka daje duży strit, szansa około 56% w dwóch rzutach.",
            "**Dwie pary:** zostaw je na Full: około 56% w dwóch rzutach.",
            "**Jedna para:** zostaw parę (najpierw wyższe numery) i rzuć trzema kośćmi.",
            "**Nic:** zostaw najwyższą kość albo krótką sekwencję i rzuć resztą, albo wpisz Szansę późno w grze.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Zostaw sekwencję", dice: [2, 3, 4, 5, 5], keep: [0, 1, 2, 3], dim: [4], pts: "1 lub 6" },
              { label: "Zostaw parę", dice: [6, 6, 1, 3, 4], keep: [0, 1], dim: [2, 3, 4], pts: "Szóstki" },
            ],
          },
          alt: "Dwa przykładowe rzuty. Pierwszy: 2, 3, 4, 5, 5, z zostawioną sekwencją 2-3-4-5 i jedną piątką do przerzucenia w nadziei na 1 lub 6. Drugi: 6, 6, 1, 3, 4, z zostawionymi dwiema szóstkami.",
          caption: "U góry: otwarta czwórka po kolei, zostaw ją. Na dole: jedna para i krótka sekwencja; na początku gry szóstki są warte więcej.",
        },
      ],
    },
    {
      heading: "3. Strity: goń te otwarte",
      blocks: [
        {
          type: "p",
          text: "Sekwencja **otwarta z obu stron** (2-3-4-5) ma dwa sposoby dokończenia. Zamknięta (1-2-3-4 lub 3-4-5-6) ma tylko jeden, czyli około 31% szansy w dwóch rzutach. Nigdy nie rozbijaj pary szóstek dla trzykartowej sekwencji na początku gry.",
        },
        {
          type: "tip",
          text: "Mały i Duży strit dają tyle samo punktów bez względu na numery, więc wpisuj je w chwili, gdy je wyrzucisz.",
        },
      ],
    },
    {
      heading: "4. Gonienie Yatzy",
      blocks: [
        {
          type: "p",
          text: "Jeśli w każdym rzucie zostawiasz najczęstszy numer, Yatzy wypada w **około 4,6% kolejek**, czyli mniej więcej raz na 22 próby. W całej grze szanse na co najmniej jedno Yatzy są lepsze, niż myślisz, bo rzuty z trójką i czwórką takich samych dają dodatkowe okazje. W klasycznym Yatzy każde kolejne Yatzy to +100, więc pole warto gonić, gdy górna część jest bezpieczna.",
        },
      ],
    },
    {
      heading: "5. Gdzie wpisać zero",
      blocks: [
        {
          type: "ul",
          items: [
            "**Najpierw Jedynki.** Przy normie warte są tylko 3, więc 0 tam ledwo szkodzi premii.",
            "**Yatzy, późno w grze.** Gdy zostały dwie lub trzy kolejki, szansa na kolejne Yatzy jest mała.",
            "**Nie Szansa.** Szansa to twoja siatka bezpieczeństwa na wysoki rzut, który nigdzie indziej nie pasuje; użycie jej wcześnie za 14 punktów to marnotrawstwo.",
            "**Mały strit przed Dużym** w Yatzy skandynawskim, gdzie są warte tylko 15 i 20.",
          ],
        },
        {
          type: "tip",
          text: "Poćwicz w [grze Yatzy na GameLake](/pl/gry/yatzy/): Naucz mnie podpowie, które kości zostawić albo które pole wypełnić, wraz z uzasadnieniem. Hops na poziomie Trudny gra według wartości oczekiwanej, więc jeśli go pokonasz, grasz dobrze. Dopiero zaczynasz? Zacznij od [zasad Yatzy](/pl/poradniki/jak-grac-w-yatzy/).",
        },
      ],
    },
  ],
  faq: [
    ["Jaka jest najlepsza strategia w Yatzy?", "Celuj w premię górną, zdobywając co najmniej trzy kości każdego numeru w polach od Jedynek do Szóstek, zostawiaj wysokie pary i trójki, goń tylko otwarte strity, zachowaj Szansę na awaryjne sytuacje, a zera wpisuj w Jedynkach albo, pod koniec, w Yatzy."],
    ["Jaki wynik w Yatzy jest dobry?", "W klasycznym Yatzy 200 punktów to solidna gra, a 250 to bardzo dobry wynik. Doskonała gra daje średnio nieco ponad 250 punktów."],
    ["Jakie są szanse na wyrzucenie Yatzy?", "Około 1 na 1296 przy jednym rzucie pięcioma kośćmi i około 4,6% w całej kolejce z trzema rzutami, gdy zostawiasz najczęstszy numer."],
    ["Lepiej gonić strit czy parę?", "Na początku gry zostaw wysoką parę zamiast trzykartowej sekwencji. Czwórkę po kolei otwartą z obu stron (jak 2-3-4-5) zostaw: kończy się w około 56% przypadków w dwóch rzutach."],
    ["Kiedy użyć Szansy w Yatzy?", "Późno w grze, przy wysokim rzucie (20 lub więcej), który nie pasuje do żadnego wolnego pola. Użycie jej wcześnie na mały wynik marnuje twoją siatkę bezpieczeństwa."],
  ],
  related: ["how-to-play-yatzy", "farkle-strategy", "shut-the-box-strategy"],
};

export default article;
