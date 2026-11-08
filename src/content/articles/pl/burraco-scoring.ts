import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-scoring",
  slug: "punktacja-burraco",
  game: "burraco",
  title: "Punktacja w Burraco: wartości kart, premie i kary",
  seoTitle: "Punktacja w Burraco: wartości kart i premie | GameLake",
  description:
    "Jak liczy się punkty w Burraco: wartości kart, +200 za czyste i +100 za brudne burraco, +100 za skończenie, kara 100 za brak pozzetto i suma rozdania.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**W Burraco dostajesz wartość każdej karty w swoich układach, plus premie, minus karty zostające w ręce.** Karty są warte: **as 15, dwójka 20, joker 30, od 8 do króla 10, od 3 do 7 pięć**. Czyste burraco dodaje **200**, brudne **100**, skończenie rozdania **100**, a **tracisz 100, jeśli nie wziąłeś pozzetto**. Wygrywa pierwszy, kto osiągnie 2005 (1005 w szybkiej grze).",
  sections: [
    {
      heading: "Wartości kart",
      blocks: [
        {
          type: "table",
          head: ["Karta", "Punkty"],
          rows: [
            ["Joker", "30"],
            ["2", "20"],
            ["As", "15"],
            ["Król, dama, walet, 10, 9, 8", "10"],
            ["7, 6, 5, 4, 3", "5"],
          ],
          caption: "Te same wartości liczą się na twoją korzyść w układzie i przeciw tobie w ręce.",
        },
      ],
    },
    {
      heading: "Premie i kary",
      blocks: [
        {
          type: "table",
          head: ["Zdarzenie", "Punkty"],
          rows: [
            ["Czyste burraco (7+ kart, bez dzikiej)", "+200"],
            ["Brudne burraco (7+ kart z dziką)", "+100"],
            ["Skończenie (zamknięcie rozdania)", "+100"],
            ["Nie wzięte pozzetto", "−100"],
            ["Każda karta w ręce", "− jej wartość"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["4♥", "5♥", "6♥", "7♥", "8♥", "9♥", "10♥"],
              },
            ],
          },
          alt: "Sekwencja siedmiu kierów od czwórki do dziesiątki.",
          caption: "Czyste burraco: 5+5+5+5+10+10+10 = 50 za karty, plus 200 = 250.",
        },
      ],
    },
    {
      heading: "Rozdanie krok po kroku",
      blocks: [
        {
          type: "p",
          text: "Załóżmy, że skończyłeś z czystym burraco (250 jak wyżej), trójką króli (30) i jednym dodatkowym układem 8♠ 9♠ 10♠ (30). Wziąłeś też pozzetto i nie masz już kart.",
        },
        {
          type: "ul",
          items: [
            "Karty w układach: 50 + 30 + 30 = **110**",
            "Premia za czyste burraco: **+200**",
            "Skończenie: **+100**",
            "Razem: **410**",
          ],
        },
        {
          type: "p",
          text: "Przeciwnik dodaje własne układy i premie, a potem odejmuje każdą kartę, która została mu w ręce. Pełna ręka figur i jokerów może go sporo kosztować.",
        },
      ],
    },
    {
      heading: "Wygrana w grze",
      blocks: [
        {
          type: "p",
          text: "Wyniki przechodzą z rozdania na rozdanie. Mecz kończy się, gdy ktoś osiągnie **2005** (albo **1005** w szybkiej grze); wygrywa wyższy wynik. Zagraj w [Burraco](/pl/gry/burraco/), a w poradniku [jak wygrać w Burraco](/pl/poradniki/jak-wygrac-w-burraco/) znajdziesz sposoby na szybsze zdobywanie punktów.",
        },
      ],
    },
  ],
  faq: [
    [
      "Ile jest warte burraco?",
      "Czyste burraco daje +200, a brudne +100, do wartości jego kart.",
    ],
    [
      "Ile jest wart joker w Burraco?",
      "30 punktów, to najcenniejsza karta. Dwójka jest warta 20, a as 15.",
    ],
    [
      "Co się stanie, jeśli nie wezmę pozzetto?",
      "Na koniec rozdania tracisz 100 punktów.",
    ],
    [
      "Czy karty w ręce liczą się przeciw mnie?",
      "Tak, według swojej wartości. Dlatego wysokie karty warto wyłożyć, zanim rozdanie się skończy.",
    ],
    [
      "Do ilu punktów się gra?",
      "Do 2005 w pełnej grze albo do 1005 w szybkiej.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-rules", "burraco-strategy"],
};

export default article;
