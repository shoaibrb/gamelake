import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-strategy",
  slug: "jak-wygrac-w-burraco",
  game: "burraco",
  title: "Jak wygrać w Burraco: wskazówki i strategia",
  seoTitle: "Jak wygrać w Burraco: 7 wskazówek | GameLake",
  description:
    "Jak wygrać w Burraco: kiedy brać stos odrzuconych, jak zrobić czyste burraco, kiedy wziąć pozzetto, co odrzucać i jak skończyć rozdanie pierwszy.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Żeby wygrać w Burraco, zrób wcześnie czyste burraco, bierz stos odrzuconych, gdy wydłuża układ, i weź pozzetto przed końcem rozdania.** Czyste burraco jest warte 200, dwa razy tyle co brudne. Jokery i dwójki zachowaj na luki, których nie wypełnisz inaczej, odrzucaj karty, które nie pomagają Hopsowi, i wyłóż wysokie karty, zanim skończysz.",
  sections: [
    {
      heading: "1. Celuj w czyste burraco",
      blocks: [
        {
          type: "p",
          text: "Czyste burraco (bez dzikiej karty) daje **+200**, brudne +100. Zacznij sekwencję jednego koloru i dokładaj zwykłe karty. Dzikiej karty użyj tylko do luki, na którą nie możesz czekać, i zastanów się dwa razy, zanim włożysz ją do sekwencji, która ma już 6 kart.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["5♠", "6♠", "7♠", "8♠", "9♠", "10♠", "J♠"],
              },
            ],
          },
          alt: "Sekwencja siedmiu pików od piątki do waleta.",
          caption: "Siedem zwykłych pików: czyste burraco.",
        },
      ],
    },
    {
      heading: "2. Bierz stos, gdy się opłaca",
      blocks: [
        {
          type: "p",
          text: "Duży stos odrzuconych to dodatkowe karty i punkty. Weź go, gdy jego wierzchnia karta **wydłuża układ**, który już masz, albo tworzy nowy z dwiema kartami z ręki. Uważaj na małe stosy, które dają ci tylko jedną niewygodną kartę.",
        },
        {
          type: "tip",
          text: "Hops zwykle bierze stos, gdy wierzchnia karta pasuje do któregoś z jego układów. Nie odrzucaj kart, które pasują do jego układów.",
        },
      ],
    },
    {
      heading: "3. Nie rzucaj tego, co pomaga Hopsowi",
      blocks: [
        {
          type: "p",
          text: "Zanim odrzucisz kartę, spójrz na układy po jego stronie. Karta, która wydłuża któryś z nich, to prezent. Odrzuć kartę, która nie pasuje do niczego na stole i nie ma pary w twojej ręce. Dzikiej karty nie odrzucaj, chyba że naprawdę musisz: oddajesz wtedy cały układ.",
        },
      ],
    },
    {
      heading: "4. Weź pozzetto wcześnie",
      blocks: [
        {
          type: "p",
          text: "Opróżnienie ręki raz daje ci 11 świeżych kart. Zrób to **zanim** rozdanie dobiegnie końca, bo **tracisz 100 punktów**, jeśli się skończy, a ty go nie wziąłeś. To też więcej materiału na burraco.",
        },
      ],
    },
    {
      heading: "5. Zaplanuj, jak skończysz",
      blocks: [
        {
          type: "p",
          text: "Potrzebujesz burraco na stole i wziętego pozzetto. Policz karty w ręce: gdy burraco już leży, możesz wyłożyć wszystko oprócz jednej karty i ją odrzucić, żeby skończyć za **+100**. Bez burraco trzymaj w ręce co najmniej dwie karty.",
        },
      ],
    },
    {
      heading: "6. Pozbywaj się wysokich kart",
      blocks: [
        {
          type: "p",
          text: "Każda karta w ręce liczy się przeciw tobie według swojej wartości: joker kosztuje 30, dwójka 20, as 15. Gdy przeciwnik wygląda na bliskiego skończenia, najpierw wyłóż asy, jokery i figury, nawet w małych układach.",
        },
      ],
    },
    {
      heading: "7. Użyj Naucz mnie",
      blocks: [
        {
          type: "p",
          text: "Trenuj z Hopsem na poziomie trudnym w [Burraco](/pl/gry/burraco/) i naciśnij **Naucz mnie**, by zobaczyć, czy dobrać, czy wziąć stos, które karty wyłożyć i co odrzucić, z powodem w jednej linijce. Dopiero zaczynasz? Zacznij od poradników [jak grać w Burraco](/pl/poradniki/jak-grac-w-burraco/) i [punktacja w Burraco](/pl/poradniki/punktacja-burraco/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak wygrać w Burraco?",
      "Zrób czyste burraco, weź wcześnie pozzetto, bierz stos odrzuconych, gdy wydłuża układ, i skończ przed przeciwnikiem.",
    ],
    [
      "Kiedy powinienem wziąć stos odrzuconych?",
      "Gdy jego wierzchnia karta pasuje do istniejącego układu albo tworzy nowy, zwłaszcza gdy stos jest duży.",
    ],
    [
      "Czy używać jokerów i dwójek od razu?",
      "Zwykle nie. Zachowaj je na luki, których nie wypełnisz zwykłymi kartami, żeby burraco zostało czyste.",
    ],
    [
      "Które karty odrzucać?",
      "Takie, które nie pasują do niczego w twojej ręce ani do układów przeciwnika. Unikaj odrzucania dzikich kart.",
    ],
    [
      "Czy warto szybko kończyć?",
      "Tak, jeśli masz burraco: skończenie daje +100, a przeciwnikowi zostają w ręce karty, które liczą się przeciw niemu.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-rules", "burraco-scoring"],
};

export default article;
