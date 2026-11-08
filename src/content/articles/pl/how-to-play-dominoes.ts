import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dominoes",
  slug: "jak-grac-w-domino",
  game: "dominoes",
  title: "Jak grać w domino: zasady dla początkujących",
  seoTitle: "Jak grać w domino: zasady dla początkujących | GameLake",
  description:
    "Jak grać w domino: po 7 kostek, dokładanie pasujących końców, dublety, dobieranie ze stosu, liczenie oczek i gra do 100 punktów.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby zagrać w domino, przetasuj 28 kostek zestawu „do szóstki” zakryte i weź **po 7** (przy dwóch graczach). Zaczyna ten, kto ma najwyższy dublet, a potem gracze po kolei dokładają kostkę, której liczba **pasuje do jednego z wolnych końców** rzędu. Jeśli nie masz pasującej kostki, dobierasz ze stosu (w grze blokowanej po prostu pasujesz). Kto pierwszy pozbędzie się wszystkich kostek, dostaje **oczka z rąk przeciwników**, a wygrywa ten, kto pierwszy zdobędzie **100 punktów**.",
  sections: [
    {
      heading: "Co jest potrzebne: zestaw do szóstki",
      blocks: [
        {
          type: "p",
          text: "Klasyczny zestaw to **domino do szóstki**: 28 prostokątnych kostek, a każda ma dwie połówki z liczbą od 0 do 6 oczek. Każda para liczb występuje dokładnie raz, od 0-0 (podwójna pustka) do 6-6. Siedem kostek to **dublety**, czyli te z taką samą liczbą po obu stronach. Wszystkie kostki razem mają 168 oczek.",
        },
        {
          type: "p",
          text: "Kilka słów, które będą się często przewijać:",
        },
        {
          type: "ul",
          items: [
            "**Stos** (ang. boneyard): zakryte kostki, których nikt jeszcze nie wziął.",
            "**Rząd**: łańcuszek kostek leżących na stole.",
            "**Wolne końce**: dwie liczby na końcach rzędu. Tylko tam możesz dokładać kostki.",
            "**Domino!**: tak mówisz, gdy zagrasz ostatnią kostkę.",
          ],
        },
      ],
    },
    {
      heading: "Przygotowanie: ile kostek bierze każdy gracz",
      blocks: [
        {
          type: "p",
          text: "Połóż wszystkie 28 kostek zakryte i dobrze przemieszaj. Każdy gracz bierze swoje kostki i ustawia je na brzegu, tak żeby oczka widział tylko on. To, co zostanie, tworzy stos.",
        },
        {
          type: "table",
          head: ["Gracze", "Kostki na gracza", "Zostaje na stosie"],
          rows: [
            ["2", "7", "14"],
            ["3", "5 (zwykle)", "13"],
            ["4", "5 (zwykle)", "8"],
          ],
          caption:
            "Po 7 kostek to standard dla dwóch graczy. Przy trzech lub czterech zasady bywają różne, czasem rozdaje się po 6 albo 7, więc ustalcie to przed grą.",
        },
        {
          type: "p",
          text: "Czterech graczy może też zagrać w dwóch drużynach po dwie osoby, z partnerami siedzącymi naprzeciw siebie. Wszystko poniżej działa tak samo.",
        },
      ],
    },
    {
      heading: "Kto zaczyna",
      blocks: [
        {
          type: "p",
          text: "Zaczyna gracz z **najwyższym dubletem**: kładzie go odkryty na środku stołu. To 6-6, a jeśli nikt go nie ma, to 5-5, potem 4-4 i tak dalej. Dalej gra toczy się w lewo.",
        },
        {
          type: "p",
          text: "Przy dwóch graczach 14 kostek zostaje na stosie, więc czasem nikt nie ma dubletu. Domowe zasady różnie to rozwiązują: jedni tasują od nowa, inni pozwalają zacząć najcięższą kostką, a jeszcze inni losują, dobierając po kostce. W GameLake zaczyna najcięższa kostka.",
        },
      ],
    },
    {
      heading: "Jak się gra: dopasowywanie końców",
      blocks: [
        {
          type: "p",
          text: "W swojej turze zagraj **jedną kostkę**, która ma liczbę pasującą do któregoś z dwóch wolnych końców. Przyłóż ją tak, żeby pasujące połówki się stykały. Druga połówka kostki staje się nowym wolnym końcem.",
        },
        {
          type: "p",
          text: "**Dublety kładzie się w poprzek**, czyli prostopadle do rzędu. Dublet nie zmienia liczby na danym końcu: jeśli położysz 2-2 na dwójce, ten koniec nadal pokazuje 2.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 6],
              [6, 6],
              [6, 2],
              [2, 2],
              [2, 5],
            ],
            ends: true,
            hand: [
              [5, 1],
              [4, 0],
              [3, 1],
            ],
            fits: [0, 1],
            handLabel: "Twoja ręka",
          },
          alt: "Rząd kostek domina: 4-6, dublet 6-6 położony w poprzek, 6-2, dublet 2-2 położony w poprzek, a na końcu 2-5. Limonkowe kółka oznaczają wolne końce: 4 po lewej i 5 po prawej. Niżej ręka z trzema kostkami: 5-1 i 4-0 są obwiedzione limonkowo, 3-1 nie.",
          caption:
            "Gra zaczęła się od 6-6 i wszystkie stykające się połówki pasują. Wolne końce to 4 i 5, więc 5-1 pasuje z prawej, a 4-0 z lewej. Kostki 3-1 na razie nie da się zagrać.",
        },
      ],
    },
    {
      heading: "Gdy nie masz ruchu: gra z dobieraniem albo blokowana",
      blocks: [
        {
          type: "p",
          text: "Prędzej czy później nie będziesz mieć kostki pasującej do żadnego z końców. Co wtedy, zależy od odmiany gry.",
        },
        {
          type: "ul",
          items: [
            "**Gra z dobieraniem**: dobierasz kostki ze stosu po jednej, aż trafisz taką, którą możesz zagrać, i ją kładziesz. Jeśli stos jest pusty, pasujesz. (W niektórych zasadach dwie ostatnie kostki zostają na stosie i się ich nie dobiera.)",
            "**Gra blokowana**: w ogóle nie dobierasz. Stos leży zakryty przez całą rundę, a jeśli nie masz ruchu, po prostu pasujesz.",
          ],
        },
        {
          type: "p",
          text: "Dla początkujących wygodniejsza jest gra z dobieraniem, bo rzadko długo stoisz w miejscu. Gra blokowana jest ostrzejsza: każdy twój pas to darmowy ruch dla przeciwnika, więc odcinanie mu liczb ma dużo większe znaczenie.",
        },
      ],
    },
    {
      heading: "Punktacja i wygrana",
      blocks: [
        {
          type: "p",
          text: "Runda kończy się na jeden z dwóch sposobów:",
        },
        {
          type: "ol",
          items: [
            "**Ktoś wyszedł z ręki.** Pierwszy gracz, który zagra ostatnią kostkę, wygrywa rundę i dostaje sumę oczek z rąk pozostałych graczy.",
            "**Gra się zablokowała.** Nikt nie może zagrać (a w grze z dobieraniem nie pomoże już stos). Każdy liczy oczka w swojej ręce i wygrywa ten, kto ma **najmniej**. Jeśli najniższe sumy są takie same, nikt nie dostaje punktów za tę rundę.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 5],
              [3, 1],
              [2, 0],
            ],
            handLabel: "Ręka Hopsa: 11 + 4 + 2 = 17 oczek",
          },
          alt: "Trzy kostki domina w ręce: 6-5, 3-1 i 2-0, razem 17 oczek.",
          caption:
            "Ty wyszedłeś pierwszy, a Hops został z tymi trzema kostkami, więc dostajesz 17 punktów. Większość z tego to 6-5, której nie zdążył się pozbyć.",
        },
        {
          type: "p",
          text: "Graj kolejne rundy i dodawaj punkty. Zwykły cel to **100 punktów** przy dwóch graczach. Szczegóły bywają różne: w niektórych zasadach zwycięzca zablokowanej rundy dostaje różnicę między dwiema rękami, a nie całą rękę przegranego, a gry w trzy lub cztery osoby często toczą się do 61.",
        },
      ],
    },
    {
      heading: "Jak grać w domino we dwoje w GameLake",
      blocks: [
        {
          type: "p",
          text: "[Domino w GameLake](/pl/gry/domino/) to gra dla dwóch osób: ty kontra żółw Hops. Każde z was dostaje 7 kostek z zestawu do szóstki, a pozostałe 14 tworzy stos. Zaczyna najwyższy dublet, a jeśli żadne z was go nie ma, najcięższa kostka.",
        },
        {
          type: "ul",
          items: [
            "**Dobieranie albo blokowanie.** Domyślnie włączone jest dobieranie. Kliknij przycisk zasad, żeby przełączyć na grę blokowaną, w której zamiast dobierać, pasujesz.",
            "**Łatwy, średni albo trudny.** Na łatwym gra się do 50 punktów, na średnim i trudnym do 100. Trudny Hops pamięta, do jakich liczb nie miałeś ruchu.",
            "**Zagrywanie kostki.** Kostki, które pasują, unoszą się w twojej ręce. Kliknij jedną albo przeciągnij ją na koniec rzędu; jeśli pasuje do obu końców, wybierz ten, który chcesz.",
            "**Punkty.** Jeśli wyjdziesz pierwszy, dostajesz oczka z ręki Hopsa. W zablokowanej rundzie wygrywa lżejsza ręka i dostaje oczka drugiej ręki, a remis nie daje nic.",
            "**Naucz mnie.** Utknąłeś? Naciśnij Naucz mnie, a Hops podświetli dobrą kostkę i wytłumaczy dlaczego, na przykład że pozbywasz się ciężkiej kostki albo zostawiasz mu liczbę, do której nie ma ruchu.",
          ],
        },
      ],
    },
    {
      heading: "Wskazówki dla początkujących",
      blocks: [
        {
          type: "h3",
          text: "1. Pozbywaj się ciężkich kostek jak najwcześniej",
        },
        {
          type: "p",
          text: "Jeśli przeciwnik wyjdzie pierwszy, każde oczko w twojej ręce liczy się dla niego. Kostki takie jak 6-6, 6-5 i 5-5 są drogie w trzymaniu, więc przy innych równych warunkach zagrywaj je, póki możesz.",
        },
        {
          type: "h3",
          text: "2. Nie trzymaj dubletów na później",
        },
        {
          type: "p",
          text: "Zwykła kostka pasuje do dwóch różnych liczb, a dublet tylko do jednej. Przez to właśnie dublety najłatwiej utkwią w ręce. Zagrywaj je, gdy tylko pojawi się okazja.",
        },
        {
          type: "h3",
          text: "3. Miej w ręce mieszankę liczb",
        },
        {
          type: "p",
          text: "Im więcej różnych liczb masz, tym większa szansa, że dopasujesz się do każdego końca, który zostawi przeciwnik. Jeśli możesz wybrać z dwóch kostek, pomyśl, co każda z nich zostawia w twojej ręce, a nie tylko co kładzie na stół.",
        },
        {
          type: "h3",
          text: "4. Zostawiaj na końcach swoje liczby",
        },
        {
          type: "p",
          text: "Jeśli masz trzy albo cztery kostki z trójką, spróbuj zostawić trójkę na wolnym końcu. Będziesz mógł ją dalej obsługiwać, a przeciwnik rzadziej ją będzie miał.",
        },
        {
          type: "h3",
          text: "5. Patrz, kiedy przeciwnik dobiera albo pasuje",
        },
        {
          type: "tip",
          text: "Gdy przeciwnik dobiera albo pasuje, to znaczy, że w tamtej chwili **nie miał kostki pasującej do żadnego końca**. Spróbuj znowu zostawić te liczby otwarte, żeby musiał dobierać albo pasować jeszcze raz.",
        },
      ],
    },
    {
      heading: "Inne gry w domino",
      blocks: [
        {
          type: "p",
          text: "Gra z dobieraniem i gra blokowana to klasyczny początek, ale te same kostki służą do wielu innych gier. **Mexican Train** korzysta z większych zestawów i daje każdemu graczowi własny pociąg z kostek, a w **All Fives** (zwanym też Muggins) zdobywasz punkty już w trakcie gry, gdy suma końców dzieli się przez pięć. Gdy opanujesz dopasowywanie końców i liczenie oczek, łatwo je podłapiesz.",
        },
      ],
    },
  ],
  faq: [
    [
      "Ile kostek domina dostaje każdy gracz?",
      "Przy dwóch graczach każdy bierze 7 kostek z zestawu do szóstki, a pozostałe 14 tworzy stos. Przy trzech lub czterech graczach większość zasad przewiduje po 5, choć czasem rozdaje się po 6 albo 7, więc ustalcie to przed grą.",
    ],
    [
      "Kto zaczyna w domino?",
      "Zaczyna gracz z najwyższym dubletem, najpierw sprawdza się 6-6. Jeśli nikt nie ma dubletu, domowe zasady są różne; w GameLake zaczyna najcięższa kostka.",
    ],
    [
      "Co zrobić, gdy nie mam kostki do zagrania w domino?",
      "W grze z dobieraniem dobierasz kostki ze stosu, aż jedna pasuje, i pasujesz dopiero wtedy, gdy stos jest pusty. W grze blokowanej po prostu pasujesz.",
    ],
    [
      "Jak liczy się punkty w domino?",
      "Gracz, który wyjdzie pierwszy, dostaje oczka z rąk pozostałych graczy. Jeśli gra się zablokuje, rundę wygrywa najlżejsza ręka. Wygrywa ten, kto pierwszy osiągnie cel, zwykle 100 punktów.",
    ],
    [
      "Jak zagrywa się dublety w domino?",
      "Dublety kładzie się w poprzek rzędu. Nie zmieniają liczby na danym końcu, więc po 4-4 wolny koniec nadal pokazuje czwórkę.",
    ],
    [
      "Czy można grać w domino we dwoje?",
      "Tak. Dwóch graczy to klasyczna wersja: po 7 kostek, 14 na stosie, gra do 100. W GameLake możesz za darmo zagrać jeden na jednego z żółwiem Hopsem.",
    ],
  ],
  related: ["how-to-play-ludo", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
