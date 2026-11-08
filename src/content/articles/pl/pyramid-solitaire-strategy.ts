import type { TranslatedArticle } from "../types";

const DEAL = [
  ["Qh"],
  ["3s", "8c"],
  ["Kd", "6h", "Jc"],
  ["2d", "10c", "5h", "Ah"],
  ["7s", "4h", "Qs", "9d", "3c"],
  ["Jd", "6c", "9s", "8h", "2c", "10d"],
  ["Kc", "5d", "4s", "7d", "Ad", "Js", "6s"],
];

const article: TranslatedArticle = {
  source: "pyramid-solitaire-strategy",
  slug: "pasjans-piramida-strategia",
  game: "pyramid",
  title: "Pasjans Piramida: strategia i 8 wskazówek, jak wygrywać częściej",
  seoTitle: "Pasjans Piramida: strategia i wskazówki | GameLake",
  description:
    "Wygrywaj częściej w pasjansie Piramida: łącz karty w piramidzie przed talią, czyść dolne rzędy, planuj pary, wypatruj blokad i oszczędzaj przejścia.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Klucz do wygrywania w pasjansie Piramida to **łączenie kart w piramidzie, zanim sięgniesz po talię**. Karty ze stosu odpadów wracają przy kolejnym przejściu, ale karty z piramidy znikają tylko wtedy, gdy je w parę połączysz. Czyść **dolne rzędy w pierwszej kolejności**, bo każda niska karta zasłania dwie nad sobą. Zanim zdejmiesz parę, sprawdź, **co odkrywa**, i wypatruj **zablokowanych par**, na przykład czwórki leżącej na jedynej dziewiątce, która mogłaby ją wyczyścić.",
  sections: [
    {
      heading: "1. Najpierw łącz karty z piramidy między sobą",
      blocks: [
        {
          type: "p",
          text: "Każda karta z talii wraca przy kolejnym przejściu (o ile masz jeszcze przejścia), ale karta z piramidy znika tylko wtedy, gdy ją sparujesz. Dlatego gdy odkryta karta z piramidy pasuje do **innej karty z piramidy**, zwykle jest to najlepszy ruch na stole. Talię zostaw na karty, które w piramidzie nie mają pary.",
        },
      ],
    },
    {
      heading: "2. Pracuj od dołu do góry",
      blocks: [
        {
          type: "p",
          text: "Każdą kartę w piramidzie zasłaniają dwie karty z rzędu niżej. Wyczyszczenie dolnego rzędu odkrywa najwięcej nowych kart, a zdjęcie karty blisko wierzchołka nie odkrywa nic. Jeśli masz do wyboru dwie równie dobre pary, weź tę, która leży niżej.",
        },
      ],
    },
    {
      heading: "3. Patrz, co odkrywa para",
      blocks: [
        {
          type: "p",
          text: "Zanim zdejmiesz parę, sprawdź, jakie karty uwolni. Najlepsze pary **odkrywają nowe pary** dla kart, do których już masz dostęp.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: DEAL,
            stock: 20,
            waste: "Qc",
            labels: ["Talia", "Odpady"],
            ring: ["7d", "6s", "Ad", "Qc", "8h", "5d"],
            pairs: [
              ["7d", "6s"],
              ["Ad", "Qc"],
            ],
          },
          alt: "Rozdanie w piramidzie z damą trefl na stosie odpadów. Siódemka karo i szóstka pik w dolnym rzędzie są połączone przerywaną limonkową linią, tak samo as karo i dama trefl na odpadach. Ósemka kier nad nimi i piątka karo w dolnym rzędzie są obwiedzione limonkowym kółkiem.",
          caption: "Weź 7 + 6 i as + damę: razem odkrywają ósemkę kier, która pasuje do wolnej już piątki.",
        },
        {
          type: "tip",
          text: "Para, która nic nie odkrywa, jest w porządku, gdy nie masz nic lepszego. Ale para, która odkrywa kartę do natychmiastowego zagrania, jest warta dwa ruchy.",
        },
      ],
    },
    {
      heading: "4. Wcześnie wypatruj zablokowanych par",
      blocks: [
        {
          type: "p",
          text: "Najczęstszy powód porażki: karta leży na karcie, z którą by się parowała. Czwórka zasłaniająca dziewiątkę nigdy nie połączy się z tą dziewiątką, bo dziewiątka odkryje się dopiero po zdjęciu czwórki. Każda z nich potrzebuje **innego** partnera, więc musisz zachować pozostałe czwórki i dziewiątki.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: DEAL,
            warn: ["4s", "9s"],
            note: "Czwórka pik leży na dziewiątce pik",
          },
          alt: "Rozdanie w piramidzie z czwórką pik w dolnym rzędzie i dziewiątką pik tuż nad nią, obie obwiedzione na pomarańczowo.",
          caption: "Czwórka pik zasłania dziewiątkę pik. Zachowaj inną dziewiątkę dla czwórki i inną czwórkę dla dziewiątki.",
        },
        {
          type: "p",
          text: "Z królem jest inaczej: nigdy niczego nie blokuje, bo schodzi sam, więc króle w piramidzie nie są problemem. Ale damę zasłaniającą asa, waleta zasłaniającego dwójkę i podobne układy warto wychwycić już na pierwszy rzut oka.",
        },
      ],
    },
    {
      heading: "5. Licz, ilu partnerów ci zostało",
      blocks: [
        {
          type: "p",
          text: "Każdej figury i każdej wartości są cztery karty. Jeśli trzy dziewiątki już zeszły, a dwie czwórki wciąż tkwią w piramidzie, jedna czwórka nigdy nie zostanie zdjęta i gry nie da się wygrać. Przybliżone liczenie par (zwłaszcza 6–7, 5–8 i 4–9, które łatwo zmarnować na talii) podpowiada, kiedy **się wstrzymać** z użyciem partnera z odpadów.",
        },
      ],
    },
    {
      heading: "6. Używaj kart z odpadów, gdy brakuje przejść",
      blocks: [
        {
          type: "p",
          text: "Przy nieograniczonej liczbie przejść (poziom Łatwy w GameLake) nie ma pośpiechu: puść kartę z odpadów, jeśli piramida może jej później potrzebować. Na poziomach **Średnim i Trudnym** liczy się każde przejście, więc pasującą kartę z odpadów zwykle warto zagrać, szczególnie w ostatnim przejściu, kiedy już nie wróci.",
        },
      ],
    },
    {
      heading: "7. Nie wydawaj karty, której potrzebuje piramida",
      blocks: [
        {
          type: "p",
          text: "Sparowanie karty z odpadów z inną kartą z odpadów lub z talii ją usuwa, ale zabiera też partnera, którego mogła potrzebować piramida. Jeśli w piramidzie zostało dużo szóstek i siódemek, zastanów się dwa razy, zanim wyrzucisz razem szóstkę i siódemkę z talii.",
        },
      ],
    },
    {
      heading: "8. Gdy utkniesz, cofnij i spójrz jeszcze raz",
      blocks: [
        {
          type: "p",
          text: "Większość przegranych partii da się sprowadzić do jednej pary zdjętej kilka ruchów za wcześnie. W GameLake możesz cofać ruchy, a **Naucz mnie** prosi solver o ruch, po którym rozdanie nadal da się wygrać: Hops go podświetla i mówi dlaczego. Jeśli nie ma już drogi do wygranej, podpowie, żeby cofnąć kilka ruchów.",
        },
        {
          type: "p",
          text: "Dopiero zaczynasz? Zacznij od [jak grać w pasjansa Piramida](/pl/poradniki/pasjans-piramida-zasady/), a potem [zagraj rozdanie](/pl/gry/pasjans-piramida/). Każde rozdanie da się wygrać.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jaka jest najlepsza strategia w pasjansie Piramida?",
      "Łącz karty z piramidy między sobą, zanim sięgniesz po talię, czyść dolne rzędy w pierwszej kolejności i patrz, co odkrywa każda para, zanim ją zdejmiesz.",
    ],
    [
      "Dlaczego nie mogę wygrać w pasjansa Piramida?",
      "Często dlatego, że karta leży na swoim jedynym partnerze albo partnerzy poszli na talię. Poza tym wiele losowych rozdań w ogóle nie da się wygrać. GameLake rozdaje tylko takie, które da się wygrać.",
    ],
    [
      "Jaki procent partii pasjansa Piramida da się wygrać?",
      "Przy losowych rozdaniach i ograniczonej liczbie przejść wygrać da się tylko mniejszość. Więcej przejść przez talię mocno podnosi szanse.",
    ],
    [
      "Czy króle zdejmować od razu?",
      "Tak. Król schodzi sam i nie potrzebuje pary, więc zdjęcie go zaraz po odkryciu nic nie kosztuje.",
    ],
  ],
  related: ["how-to-play-pyramid-solitaire", "how-to-win-solitaire", "freecell-strategy", "spider-solitaire-strategy"],
};

export default article;
