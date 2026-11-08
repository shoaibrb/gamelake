import type { TranslatedArticle } from "../types";

/** Twoje dołki, każdy o krok dalej od magazynu, potrzebują o jeden kamyk więcej, żeby dać dodatkowy ruch. */
const distances = { 0: "6", 1: "5", 2: "4", 3: "3", 4: "2", 5: "1" };

const article: TranslatedArticle = {
  source: "mancala-strategy",
  slug: "mancala-strategia",
  game: "mancala",
  title: "Jak wygrać w Mancalę: 8 wskazówek strategicznych",
  seoTitle: "Jak wygrać w Mancalę: 8 wskazówek strategicznych | GameLake",
  description:
    "Strategia w Mancali: łącz dodatkowe ruchy, graj najpierw dołkiem najbliżej magazynu, szykuj bicia, chroń duże stosy i licz do 25. Z diagramami.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby wygrać w Mancalę, **łącz dodatkowe ruchy**: graj dołkami, których kamyki kończą dokładnie w twoim magazynie, zaczynając od dołka **najbliżej magazynu**. Szykuj **bicia** za pomocą pustych dołków i nigdy nie zostawiaj dużego stosu naprzeciwko pustego dołka przeciwnika. Pilnuj liczenia: przy 48 kamykach w grze **25 w twoim magazynie daje wygraną**.",
  sections: [
    {
      heading: "1. Policz odległość każdego dołka od magazynu",
      blocks: [
        {
          type: "p",
          text: "W Mancali wszystko zaczyna się od jednego prostego liczenia. Twoje dołki są oddalone od magazynu o 1 do 6 kroków, licząc od prawej: dołek obok magazynu jest o 1 krok, najdalszy o 6. **Dołek, w którym jest tyle kamyków, ile wynosi jego odległość, kończy dokładnie w twoim magazynie**, a to darmowy dodatkowy ruch. Przed każdym ruchem przejrzyj swoje sześć dołków pod kątem takich trafień.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            labels: distances,
            good: [2, 4, 5],
          },
          alt: "Plansza z liczbą kroków do magazynu wpisaną pod każdym z twoich dołków: 6, 5, 4, 3, 2, 1 od lewej do prawej. Trzy dołki są zakreślone na limonkowo, bo liczba kamyków się zgadza: trzeci dołek (4 kamyki), piąty (2) i szósty (1).",
          caption:
            "Limonkowe liczby to kroki do twojego magazynu. Trzy dołki zgadzają się co do sztuki (zakreślone), więc każdy z nich to dodatkowy ruch.",
        },
        {
          type: "p",
          text: "Dołki z **większą** liczbą kamyków niż ich odległość przelewają się na stronę przeciwnika, co daje mu kamyki. Dołki z **mniejszą** liczbą kończą na twojej stronie, co może przygotować bicie. Żadne z tych rozwiązań nie jest złe, ale to dokładne trafienia dają darmowe ruchy.",
        },
      ],
    },
    {
      heading: "2. Łącz dodatkowe ruchy od prawej",
      blocks: [
        {
          type: "p",
          text: "Gdy gotowych jest kilka dołków, liczy się **kolejność**. Każdy dołek, który rozsiewasz, wrzuca kamyk do każdego dołka po swojej prawej, co zmienia ich zawartość. Dlatego graj najpierw gotowym dołkiem **najbliżej magazynu**: nie rusza on żadnego z pozostałych. Potem następnym i tak dalej.",
        },
        {
          type: "p",
          text: "Na planszy powyżej gra od prawej do lewej daje ci **pięć ruchów z rzędu**: dołek z 1 kamykiem, potem dołek z 2 kamykami (który uzupełnia pierwszy dokładnie jednym kamykiem), znów dołek z 1 kamykiem, potem dołek z 4 kamykami (który wrzuca 1 z powrotem do ostatniego dołka) i jeszcze raz ostatni dołek. To 5 kamyków w magazynie, zanim zrobisz zwykły ruch.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            sow: 2,
            bad: [4, 5],
          },
          alt: "Ta sama plansza po rozsianiu najpierw trzeciego dołka. Jego 4 kamyki lądują w kolejnych trzech dołkach i w magazynie, więc piąty dołek ma teraz 3, a szósty 2: żaden nie daje już dodatkowego ruchu (zakreślone na pomarańczowo).",
          caption:
            "Zagraj najpierw dołkiem z 4 kamykami, a nadal dostaniesz jeden dodatkowy ruch, ale dołożysz kamyk do dwóch gotowych dołków po prawej i oba zepsujesz.",
        },
      ],
    },
    {
      heading: "3. Otwieraj trzecim dołkiem, potem szóstym",
      blocks: [
        {
          type: "p",
          text: "Na starcie każdy dołek ma 4 kamyki, a jedyny dołek oddalony od magazynu o 4 kroki to twój **trzeci dołek od lewej**. Gdy nim zagrasz, ostatni kamyk ląduje w magazynie, więc ruszasz jeszcze raz z jednym kamykiem już w banku. Mocną kontynuacją jest **szósty dołek** (ten obok magazynu), który ma teraz 5: wrzuca kolejny kamyk do magazynu, a cztery wysyła na stronę przeciwnika, z dala od twoich dołków. Przeszukiwanie Hopsa na poziomie Trudnym potwierdza to klasyczne otwarcie.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
            sow: 2,
          },
          alt: "Pozycja startowa po rozsianiu twojego trzeciego dołka: jego cztery kamyki lądują w dołkach czwartym, piątym i szóstym, a ostatni w twoim magazynie, który jest zakreślony na limonkowo jako dodatkowy ruch.",
          caption: "Najbardziej znany pierwszy ruch: 4 kamyki, 4 kroki, dodatkowy ruch.",
        },
      ],
    },
    {
      heading: "4. Szykuj bicia za pomocą pustych dołków",
      blocks: [
        {
          type: "p",
          text: "Bicie zdarza się, gdy twój ostatni kamyk ląduje w **pustym dołku po twojej stronie**, a dołek naprzeciwko ma kamyki. Najlepsze bicia są zaplanowane: pusty dołek naprzeciwko **dużego stosu** i dołek po jego lewej z dokładnie tyloma kamykami, żeby tam trafić.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [2, 1, 0, 3, 2, 1, 12, 2, 1, 0, 5, 3, 2, 14],
            sow: 0,
          },
          alt: "Twój pierwszy dołek ma 2 kamyki, a trzeci dołek jest pusty, naprzeciwko dołka Hopsa z 5 kamykami. Rozsianie pierwszego dołka kładzie ostatni kamyk w pustym trzecim dołku, a pomarańczowe strzałki przenoszą 5 kamyków z przeciwka i twój kamyk do twojego magazynu.",
          caption:
            "2 kamyki, 2 kroki, do pustego dołka naprzeciwko 5 kamyków: bicie za 6 kamyków.",
        },
        {
          type: "ul",
          items: [
            "Opróżnij dołek celowo, rozsiewając go, a w następnym ruchu wymierz w niego innym dołkiem.",
            "Dołek z **13 kamykami** okrąża całą planszę i ląduje z powrotem w sobie, teraz pustym: bicie z daleka wszystkiego, co urosło naprzeciwko.",
            "Bicie kończy twoją kolejkę, więc dodatkowe ruchy wykonuj **najpierw**, a biciem zagraj ostatni.",
          ],
        },
      ],
    },
    {
      heading: "5. Chroń swoje duże stosy",
      blocks: [
        {
          type: "p",
          text: "Przeciwnik szuka tych samych bić. Zanim zakończysz kolejkę, sprawdź każdy **pusty dołek po jego stronie**: czy naprzeciwko jest twój duży stos i czy któryś z jego dołków może tam dotrzeć? Jeśli tak, masz dwa rozwiązania.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 2, 0, 9, 3, 1, 8, 2, 1, 0, 3, 2, 2, 14],
            sow: 7,
            side: 1,
            bad: [3],
          },
          alt: "Dołek Hopsa po prawej stronie górnego rzędu ma 2 kamyki. Jego rozsianie kładzie ostatni kamyk w pustym dołku Hopsa naprzeciwko twojego dołka z 9 kamykami, a pomarańczowe strzałki niosą twoje 9 kamyków i jego 1 do magazynu Hopsa po lewej.",
          caption:
            "Zagrożenie: dołek Hopsa z 2 kamykami ląduje w jego pustym dołku, dokładnie naprzeciwko twoich 9 kamyków. Zostaw to, a zabierze 10.",
        },
        {
          type: "ol",
          items: [
            "**Przenieś stos.** Rozsianie 9 kamyków rozkłada je wzdłuż twojego rzędu i na stronę Hopsa, a jeden z nich wypełnia jego pusty dołek.",
            "**Zablokuj lądowanie.** Wrzuć kamyk do pustego dołka, którego potrzebuje (albo do dołka, z którego by zagrał, żeby przeleciał dalej). Niepusty dołek nie może bić.",
          ],
        },
        {
          type: "tip",
          text: "Gdy w GameLake klikniesz Naucz mnie, a twój stos jest zagrożony, Hops podświetla dołek do zagrania i mówi, czy przenosi stos w bezpieczne miejsce, czy blokuje lądowanie.",
        },
      ],
    },
    {
      heading: "6. Obserwuj dodatkowe ruchy przeciwnika",
      blocks: [
        {
          type: "p",
          text: "Sztuczka z liczeniem działa też dla przeciwnika. Jego dołki są oddalone od **jego** magazynu o 1 do 6 kroków, licząc od jego prawej (twojej lewej). Jeśli ma kilka dołków gotowych na dodatkowe ruchy, twój kamyk może zepsuć trafienie: rozsianie dołka, który sięga na jego stronę, dodaje 1 do każdego mijanego dołka, więc gotowa dwójka zmienia się w bezużyteczną trójkę.",
        },
      ],
    },
    {
      heading: "7. Gromadź kamyki pod koniec gry i licz do 25",
      blocks: [
        {
          type: "p",
          text: "Gdy jeden rząd jest pusty, gra się kończy, a kamyki, które zostały po każdej stronie, trafiają do jej właściciela. Dlatego pod koniec gry **kamyki po twojej stronie są prawie tak dobre jak te w magazynie**, a kamyki, które rozsiejesz na stronę przeciwnika, mogą skończyć u niego. Częsty plan to pozwolić stosowi rosnąć w jednym z lewych dołków, daleko od magazynu, i unikać ruchów, które karmią drugi rząd.",
        },
        {
          type: "p",
          text: "Prowadź bieżącą sumę. Kamyków jest 48, więc **25 w twoim magazynie to pewna wygrana**: gdy tam dojdziesz, graj bezpiecznie i po prostu nie pozwól przeciwnikowi bić. Jeśli przegrywasz, szukaj bicia albo długiego łańcucha dodatkowych ruchów; wolne ruchy cię nie dogonią.",
        },
      ],
    },
    {
      heading: "8. Patrz o ruch do przodu dla każdego dołka",
      blocks: [
        {
          type: "p",
          text: "Zanim się zdecydujesz, zadaj trzy pytania o dołek, którym chcesz zagrać: **Gdzie wyląduje ostatni kamyk?** (magazyn, pusty dołek czy gdzieś nieszkodliwie). **Co daję przeciwnikowi?** (kamyki na jego stronie, gotowy dołek, bicie). **Co zostawiam sobie na następną kolejkę?** (nowy gotowy dołek, nowy pusty dołek do celowania). Mocna gra to w dużej mierze robienie tego dla wszystkich sześciu dołków w każdej kolejce.",
        },
        {
          type: "p",
          text: "Na początku to dużo liczenia, dlatego [Mancala w GameLake](/pl/gry/mancala/) pokazuje liczbę kamyków w każdym dołku i limonkowy licznik kamyków, które masz jeszcze w ręku podczas rozsiewania. Zagraj z Hopsem na poziomie Łatwym, żeby poćwiczyć liczenie, użyj **Naucz mnie**, gdy się zawahasz, a potem przejdź na Trudny: Hops patrzy tam mniej więcej jedenaście ruchów w przód. Gdy opanujesz podstawy, Łamigłówka dnia daje ci codziennie nową końcówkę do wygrania.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jaki jest najlepszy pierwszy ruch w Mancali?",
      "Zagraj swoim trzecim dołkiem od lewej. Przy 4 kamykach i 4 krokach do magazynu jego ostatni kamyk ląduje w magazynie i ruszasz jeszcze raz. Częstą kontynuacją jest dołek obok magazynu.",
    ],
    [
      "Czy jest sposób, żeby zawsze wygrać w Mancalę?",
      "Żaden trik nie wygrywa każdej partii, ale zaczynanie pomaga: analiza komputerowa pokazuje, że pierwszy gracz w standardowej Mancali z 6 dołkami i 4 kamykami może wymusić wygraną przy idealnej grze. W praktyce łączenie dodatkowych ruchów i unikanie bić wygrywa większość partii z przeciętnymi graczami.",
    ],
    [
      "Czy w Mancali warto gromadzić kamyki?",
      "Pod koniec gry tak. Kamyki, które zostaną po twojej stronie, gdy rząd się opróżni, trafiają do twojego magazynu, więc duży stos może być sporo wart. Trzymaj go jednak z dala od pustych dołków przeciwnika, bo inaczej stanie się jego biciem.",
    ],
    [
      "Ile kamyków trzeba mieć, żeby wygrać w Mancalę?",
      "25. Wszystkich kamyków jest 48, więc 25 lub więcej w twoim magazynie to więcej, niż przeciwnik może zdobyć.",
    ],
    [
      "Jak powstrzymać drugiego gracza przed biciem?",
      "Przenieś stos, w który celuje, albo wrzuć kamyk do pustego dołka, w którym wylądowałby jego ostatni kamyk. Pusty dołek przestaje być zagrożeniem, gdy tylko pojawi się w nim kamyk.",
    ],
  ],
  related: [
    "how-to-play-mancala",
    "how-to-win-at-reversi",
    "how-to-win-checkers",
    "dominoes-strategy",
  ],
};

export default article;
