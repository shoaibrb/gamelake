import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-do-a-jigsaw-puzzle",
  slug: "jak-uklada-sie-puzzle",
  game: "jigsaw",
  title: "Jak układa się puzzle: poradnik dla początkujących",
  seoTitle: "Jak układać puzzle: poradnik dla początkujących | GameLake",
  description:
    "Pierwszy raz z puzzlami? Dowiedz się, od ilu elementów zacząć, jak się przygotować i w jakiej kolejności układać, żeby skończyć każdy obrazek.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby ułożyć puzzle, odwróć wszystkie elementy obrazkiem do góry, **znajdź rogi i elementy z prostym brzegiem i zbuduj ramkę**, potem **posortuj resztę według kolorów** i wypełniaj obrazek kawałek po kawałku, zaczynając od najbardziej charakterystycznych miejsc. Na początek najlepiej wziąć niewielki obrazek, dobrze oświetlony płaski stół i mieć pod ręką wzór z pudełka (albo z ekranu).",
  sections: [
    {
      heading: "Czym są puzzle?",
      blocks: [
        {
          type: "p",
          text: "Puzzle to obrazek pocięty na małe, pasujące do siebie elementy, które trzeba z powrotem złożyć w całość. Większość elementów łączy się z sąsiadami za pomocą zaokrąglonych **wypustek** (to, co wystaje) i **wgłębień** (miejsc, w które wchodzą wypustki). Każdy element pasuje tylko w jedno miejsce, więc puzzle są gotowe, gdy obrazek znów jest cały.",
        },
        {
          type: "diagram",
          diagram: { kind: "jigsaw", layout: "kinds" },
          alt: "Trzy elementy puzzli obok siebie: element narożny z dwoma prostymi bokami, element brzegowy z jednym prostym bokiem i element ze środka z wypustkami i wgłębieniami po wszystkich czterech stronach. Proste boki są zaznaczone na limonkowo.",
          caption:
            "Trzy rodzaje elementów. Proste boki to pierwsza wskazówka, gdzie dany element pasuje.",
        },
        {
          type: "p",
          text: "Angielska nazwa „jigsaw” pochodzi od cienkich piłek, którymi dawniej wycinano drewniane układanki. Pierwsze powstały w Londynie około 1760 roku i były to pocięte mapy, które miały uczyć geografii. Dziś większość puzzli to nadrukowany karton, a coraz więcej osób układa je na ekranie, na przykład w darmowych puzzlach online na GameLake.",
        },
      ],
    },
    {
      heading: "Jak wybrać pierwsze puzzle",
      blocks: [
        {
          type: "p",
          text: "Najważniejsza jest liczba elementów, ale to nie jedyna rzecz, która decyduje o trudności. Wyraźny obrazek z mnóstwem kolorów i różnych przedmiotów jest dużo łatwiejszy niż taki z wielkimi jednolitymi plamami nieba, morza czy śniegu, bo przy jednolitych fragmentach pozostaje ci tylko kształt elementów.",
        },
        {
          type: "ul",
          items: [
            "**Zacznij od małych.** Na papierze komfortowy pierwszy projekt to kilkaset elementów, a online dobry na pierwsze podejście jest tuzin do kilkudziesięciu.",
            "**Wybierz bogaty, kolorowy obrazek** z wyraźnymi obiektami: zwierzęta, budynki, łodzie, kwiaty.",
            "**Omijaj duże jednolite plamy, gradienty i powtarzalne wzory,** dopóki nie masz za sobą kilku układanek.",
            "**Zwiększaj trudność stopniowo.** Gdy puzzle zaczynają być łatwe, następne weź z mniej więcej dwa razy większą liczbą elementów.",
          ],
        },
        {
          type: "p",
          text: "Tryby w GameLake działają według tej samej drabinki. Każdy obrazek to szeroka ilustrowana scena pocięta na siatkę elementów:",
        },
        {
          type: "table",
          head: ["Tryb", "Siatka", "Elementy", "Elementy brzegowe", "Podgląd obrazka"],
          rows: [
            ["Łatwy", "4 × 3", "12", "10", "Włączony"],
            ["Codziennie", "6 × 5", "30", "18", "Opcjonalny"],
            ["Średni", "7 × 5", "35", "20", "Opcjonalny"],
            ["Trudny", "9 × 7", "63", "28", "Brak"],
          ],
          caption:
            "Elementy brzegowe to cztery rogi plus brzegi. Na małej planszy większość elementów jest brzegowa, na dużej większość to elementy ze środka.",
        },
      ],
    },
    {
      heading: "Przygotuj miejsce do układania",
      blocks: [
        {
          type: "p",
          text: "Przy układaniu na stole odrobina przygotowania oszczędza potem mnóstwo szukania:",
        },
        {
          type: "ul",
          items: [
            "**Płaska powierzchnia większa niż gotowy obrazek,** z miejscem naokoło na posortowane kupki.",
            "**Dobre, równe światło.** Cienie i odblaski sprawiają, że podobne kolory wyglądają tak samo.",
            "**Wieczko od pudełka albo wzór obrazka** w miejscu, które widać bez przesuwania elementów.",
            "**Kilka tacek, talerzyków albo wieczek,** żeby trzymać grupy kolorów osobno.",
            "Jeśli puzzle trzeba przenieść przed końcem, podkładka albo rolowana mata pod spodem pozwala je podnieść bez rozsypywania.",
          ],
        },
        {
          type: "p",
          text: "Na telefonie lub komputerze wszystko jest już gotowe. W GameLake plansza dopasowuje się do ekranu, luźne elementy czekają w tacce, którą możesz przewijać, a wzór jest o jedno dotknięcie dalej pod przyciskiem **Duch**, który pokazuje blady obrazek na samej planszy.",
        },
      ],
    },
    {
      heading: "Krok po kroku: jak ułożyć puzzle",
      blocks: [
        {
          type: "ol",
          items: [
            "**Odwróć wszystkie elementy obrazkiem do góry.** Nie posortujesz tego, czego nie widzisz. Na ekranie elementy od razu leżą obrazkiem do góry i we właściwym ustawieniu.",
            "**Znajdź rogi.** Mają dwa proste boki, a jest ich tylko cztery.",
            "**Zbierz elementy brzegowe** (jeden prosty bok) i połącz je w ramkę. Ramka pokazuje rozmiar obrazka i daje wszystkim pozostałym elementom coś, do czego można je przyłożyć.",
            "**Posortuj elementy ze środka według koloru** na luźne grupy: niebo, woda, trawa, jaskrawe szczegóły.",
            "**Najpierw układaj charakterystyczne miejsca:** twarze, napisy, wyraźne kontury i mocne kolory, korzystając ze wzoru jak z mapy.",
            "**Buduj od tego, co już leży.** Lukę z sąsiadami z dwóch lub trzech stron wypełnia się o wiele łatwiej niż puste pole.",
            "**Jednolite fragmenty zostaw na koniec** i sortuj te elementy według kształtu: policz wypustki i wgłębienia po każdej stronie.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "jigsaw",
            layout: "board",
            cols: 7,
            rows: 5,
            placed: "frame",
            highlight: [8, 12],
          },
          alt: "Plansza puzzli 7 na 5 z całą ramką z 20 elementów brzegowych na miejscu: niebo wzdłuż góry, woda po bokach i trawa wzdłuż dołu. 15 środkowych pól jest pustych, a dwa wewnętrzne rogi u góry są obrysowane na limonkowo.",
          caption:
            "Plansza w rozmiarze Średnim z gotową ramką. Obrysowane luki w wewnętrznych rogach sąsiadują z dwoma ułożonymi elementami, więc to najłatwiejsze miejsca na następne elementy.",
        },
        {
          type: "tip",
          text: "Dwa luźne elementy, które ewidentnie do siebie pasują, możesz połączyć, zanim wiesz, gdzie je położyć. W GameLake wystarczy upuścić jeden obok drugiego: zaskoczą i będą się przesuwać razem.",
        },
      ],
    },
    {
      heading: "Gdy utkniesz",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zmień metodę.** Jeśli szukasz elementu pasującego do luki, spróbuj odwrotnie: weź element i poszukaj dla niego miejsca.",
            "**Patrz na kształt, nie tylko na kolor.** Luka z wgłębieniami po obu stronach potrzebuje elementu z wypustkami po obu tych stronach.",
            "**Zrób krótką przerwę.** Świeże spojrzenie często wystarcza.",
            "**Skorzystaj ze wzoru.** W GameLake włącz Ducha (w trybie Łatwym działa zawsze), dotknij **Brzegi**, żeby zobaczyć tylko elementy z prostym bokiem, albo wybierz **Naucz mnie**, żeby Hops podświetlił element i pokazał, gdzie pasuje.",
          ],
        },
        {
          type: "p",
          text: "Gdy podstawy przestaną sprawiać kłopot, czas na tempo. W poradniku [Jak szybciej układać puzzle](/guides/how-to-do-a-jigsaw-puzzle-faster/) znajdziesz na to dziesięć wskazówek, a w GameLake szybkie ukończenie bez Naucz mnie daje trzy gwiazdki: około 6 sekund na element w Łatwym, 7 w Średnim i w trybie Codziennie oraz 8 w Trudnym.",
        },
      ],
    },
  ],
  faq: [
    [
      "Czym są puzzle?",
      "To obrazek pocięty na wiele pasujących do siebie elementów, które składasz z powrotem. Elementy łączą się zaokrąglonymi wypustkami, które wchodzą w pasujące wgłębienia na sąsiednich elementach.",
    ],
    [
      "Od czego zacząć układanie puzzli?",
      "Odwróć wszystkie elementy obrazkiem do góry, potem znajdź cztery rogi i elementy z prostym brzegiem i zbuduj ramkę.",
    ],
    [
      "Od ilu elementów powinien zacząć początkujący?",
      "Od czegoś, co da się skończyć w jedno lub dwa posiedzenia: kilkaset elementów na papierze albo od 12 do 35 online. Kolorowy, bogaty obrazek ułatwia układanie przy każdym rozmiarze.",
    ],
    [
      "Skąd się wzięła angielska nazwa puzzli, „jigsaw”?",
      "Od cienkich piłek, którymi wycinano drewniane układanki. Najstarsze, z około 1760 roku, były to mapy przyklejone do drewna i pocięte wzdłuż granic.",
    ],
    [
      "Czy w puzzlach GameLake trzeba obracać elementy?",
      "Nie. Każdy element jest już ustawiony właściwą stroną do góry, więc wystarczy znaleźć dla niego miejsce.",
    ],
  ],
  related: [
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
