import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-rules",
  slug: "zasady-burraco",
  game: "burraco",
  title: "Zasady Burraco: układy, dzikie karty, stos i kończenie rozdania",
  seoTitle: "Zasady Burraco: układy, dzikie karty, koniec | GameLake",
  description:
    "Pełne zasady Burraco dla dwóch graczy: rozdanie, sekwencje i trójki, jokery i dwójki, branie stosu odrzuconych, pozzetto i koniec rozdania.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Burraco gra się 108 kartami (dwie talie i cztery jokery).** Każdy gracz dostaje 13 kart i pozzetto z 11. W swoim ruchu dobierasz albo bierzesz stos odrzuconych, możesz wyłożyć układy i musisz odrzucić kartę. Układy to trójki tej samej figury albo sekwencje jednego koloru, **co najmniej 3 karty i najwyżej jedna dzika** (jokery i dwójki). Skończyć możesz dopiero po wzięciu pozzetto i z burraco (7+ kart) na stole.",
  sections: [
    {
      heading: "Rozdanie",
      blocks: [
        {
          type: "p",
          text: "Przetasuj razem obie talie i cztery jokery. Rozdaj **po 13 kart każdemu graczowi**, potem dwa osobne stosy po **11 kart** (pozzetti). Odkryj jedną kartę, by otworzyć stos odrzuconych. Reszta tworzy talię. Zaczyna gracz, który nie rozdawał.",
        },
      ],
    },
    {
      heading: "Ruch",
      blocks: [
        {
          type: "ol",
          items: [
            "**Dobierz** jedną kartę z talii albo weź cały stos odrzuconych.",
            "**Wyłóż** tyle, ile chcesz, albo nic.",
            "**Odrzuć** dokładnie jedną kartę (chyba że to była twoja ostatnia karta i kończysz).",
          ],
        },
        {
          type: "p",
          text: "Jeśli talia się skończy, a wierzchniej odrzuconej karty nie da się użyć, rozdanie się kończy i jest liczone.",
        },
      ],
    },
    {
      heading: "Prawidłowe układy",
      blocks: [
        {
          type: "table",
          head: ["Układ", "Zasada", "Przykład"],
          rows: [
            ["Trójka", "3 lub więcej kart tej samej figury, dowolne kolory", "7♠ 7♥ 7♦"],
            [
              "Sekwencja",
              "3 lub więcej kart jednego koloru po kolei; as niski (A-2-3) albo wysoki (Q-K-A), nie oba naraz",
              "8♣ 9♣ 10♣ J♣",
            ],
            [
              "Dzika karta",
              "Joker albo dwójka może zastąpić dowolną kartę; tylko jedna w układzie",
              "9♥ 10♥ 2♠ Q♥",
            ],
          ],
          caption: "Dwójka na swoim miejscu w sekwencji własnego koloru to zwykła karta.",
        },
        {
          type: "p",
          text: "Do własnych układów możesz dokładać karty w dowolnej chwili swojego ruchu. Do układów przeciwnika dokładać nie możesz. Sekwencja może urosnąć do 14 kart.",
        },
      ],
    },
    {
      heading: "Branie stosu odrzuconych",
      blocks: [
        {
          type: "p",
          text: "Cały stos możesz wziąć **tylko wtedy, gdy jego wierzchnią kartę da się użyć od razu**: dołożyć do układu, który już masz, albo wyłożyć razem z dwiema kartami z ręki. Ten układ musisz zrobić w tym samym ruchu. Jeśli wierzchnia karta jest dzika, nadal musi trafić do prawidłowego układu.",
        },
        {
          type: "tip",
          text: "Duży stos to dużo kart, ale wzięcie go daje przeciwnikowi świeży start na odrzuconych. Zanim go zgarniesz, sprawdź, ile kart zyskujesz.",
        },
      ],
    },
    {
      heading: "Burraco",
      blocks: [
        {
          type: "p",
          text: "Układ z **7 lub więcej kart to burraco**. Bez dzikiej karty jest to **czyste burraco**, z jedną to **brudne burraco**. Premie znajdziesz w poradniku [Punktacja w Burraco](/pl/poradniki/punktacja-burraco/).",
        },
      ],
    },
    {
      heading: "Pozzetto",
      blocks: [
        {
          type: "p",
          text: "Każda strona ma jedno pozzetto. Gdy po raz pierwszy opróżnisz rękę (wykładając albo odrzucając ostatnią kartę), bierzesz je i grasz dalej. Jeśli rozdanie się skończy, a nie wziąłeś pozzetto, tracisz **100 punktów**.",
        },
      ],
    },
    {
      heading: "Kończenie rozdania",
      blocks: [
        {
          type: "p",
          text: "Aby zakończyć rozdanie, musisz mieć **wzięte pozzetto** i **co najmniej jedno burraco** na stole. Wyłóż albo odrzuć ostatnią kartę, żeby skończyć. Dopóki nie masz burraco, nie możesz opróżnić ręki: gra nie pozwoli wyłożyć ani odrzucić tak, żebyś został bez karty do odrzucenia.",
        },
        {
          type: "p",
          text: "Gdy rozdanie się kończy, każdy liczy swoje układy, dodaje premie i odejmuje karty zostające w ręce. Wygrywa pierwszy, kto osiągnie cel (2005 albo 1005 w szybkiej grze). Sprawdź to z Hopsem w [Burraco](/pl/gry/burraco/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Ile kart ma talia do Burraco?",
      "108: dwie standardowe talie po 52 karty plus cztery jokery.",
    ],
    [
      "Czy układ może mieć dwie dzikie karty?",
      "Nie. Każdy układ może zawierać najwyżej jednego jokera albo jedną dwójkę w roli dzikiej karty.",
    ],
    [
      "Czy mogę dokładać karty do układów przeciwnika?",
      "Nie. W tej wersji dokładasz tylko do własnych układów.",
    ],
    [
      "Czy as może być w jednej sekwencji niski i wysoki?",
      "Nie. Sekwencja może używać asa jako niskiego (A-2-3) albo wysokiego (Q-K-A), ale nie może „przejść” przez króla.",
    ],
    [
      "Kiedy kończy się rozdanie?",
      "Gdy gracz skończy z burraco i wziętym pozzetto albo gdy talia jest pusta, a wierzchniej odrzuconej karty nie da się użyć.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-scoring", "burraco-strategy"],
};

export default article;
