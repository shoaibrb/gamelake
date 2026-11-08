import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "air-hockey-tips",
  slug: "cymbergaj-wskazowki",
  game: "airhockey",
  title: "Cymbergaj: wskazówki, jak wygrywać częściej",
  seoTitle: "Cymbergaj: wskazówki i strategia, jak wygrać | GameLake",
  description:
    "Wskazówki do cymbergaja, które wygrywają mecze: broń z dobrego miejsca, opanuj krążek przed strzałem, mierz w wolną stronę i używaj odbić od bandy.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby wygrywać w cymbergaja, **najpierw broń**: trzymaj odbijak na linii między krążkiem a środkiem swojej bramki, trochę przed nią. Potem **opanuj krążek, zanim uderzysz**, i mierz w tę stronę bramki, której przeciwnik nie zasłania, albo **odbij krążek od bandy**, gdy blokuje środek. Po strzale od razu wracaj na swoje miejsce w obronie.",
  sections: [
    {
      heading: "1. Broń z dobrego miejsca",
      blocks: [
        {
          type: "p",
          text: "Większość goli w luźnym cymbergaju pada dlatego, że odbijak stoi w złym miejscu, a nie dlatego, że strzał był nie do obrony. Dobrzy gracze większość meczu spędzają w jednym punkcie: **na linii od środka swojej bramki do krążka**, mniej więcej jedną czy dwie szerokości odbijaka przed bramką. Stamtąd prosty strzał trafia w twój odbijak, a do odbicia od bandy wystarczy lekko się przesunąć.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [276, 688],
            hop: [400, 214],
            puck: [372, 270],
            guardLine: true,
            spots: [[276, 688]],
            window: [160, 800],
            maxWidth: 320,
          },
          alt: "Hops zaraz uderzy z prawej strony. Przerywana linia biegnie od środka twojej bramki do perły, a twój limonkowy odbijak czeka na tej linii, trochę przed bramką.",
          caption:
            "Gdy krążek się przesuwa, przesuwaj się razem z nim, żeby zostać na linii między krążkiem a środkiem swojej bramki.",
        },
        {
          type: "ul",
          items: [
            "**Rusz się razem z krążkiem.** Gdy ucieka w lewo, przesuń się w lewo: linia przesuwa się razem z nim.",
            "**Nie stój na linii bramkowej.** Zbyt głęboko i nie zdążysz zareagować; zbyt daleko do przodu i odbicie od bandy prześlizgnie się za tobą.",
            "**Blokuj, nie wymachuj, gdy leci szybki strzał.** Nieruchomy odbijak w dobrym miejscu zatrzymuje więcej strzałów niż dzikie machnięcie.",
          ],
        },
      ],
    },
    {
      heading: "2. Opanuj krążek, potem strzelaj",
      blocks: [
        {
          type: "p",
          text: "Uderzanie w każdy krążek w chwili, gdy do ciebie dotrze, sprawia wrażenie ruchu, ale rzadko daje gole. Krążek, który szybko wraca od odbijaka, leci tam, gdzie poniesie go odbicie. Zamiast tego **pozwól mu zwolnić po swojej stronie**, ustaw się za nim i strzel z zamiarem. W oficjalnych zasadach masz siedem sekund na odesłanie krążka na drugą połowę, więc czasu jest dużo.",
        },
        {
          type: "p",
          text: "Żeby się ustawić, przesuń odbijak na przeciwną stronę krążka niż ta, w którą chcesz go posłać, a potem przeprowadź uderzenie przez krążek w stronę celu. Krążek przejmuje prędkość i kierunek twojego odbijaka, więc prosty, szybki zamach daje prosty, szybki strzał.",
        },
      ],
    },
    {
      heading: "3. Mierz w wolną stronę bramki",
      blocks: [
        {
          type: "p",
          text: "Przeciwnik nie zasłoni całej bramki. Zobacz, gdzie stoi jego odbijak, i strzelaj **obok strony, na której go nie ma**. Prosty strzał to najszybsza droga do bramki, więc to najlepszy wybór, gdy droga jest wolna.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [168, 640],
            hop: [318, 112],
            puck: [184, 570],
            shot: { aim: [205, 0], speed: 1300 },
            window: [0, 700],
            maxWidth: 320,
          },
          alt: "Hops broni prawej strony swojej bramki. Kropkowana limonkowa linia biegnie prosto od perły po twojej stronie w lewą część bramki Hopsa.",
          caption:
            "Tor policzony według fizyki gry: Hops stoi po prawej, więc prosty strzał w lewą stronę wpada do bramki.",
        },
      ],
    },
    {
      heading: "4. Odbijaj od bandy, gdy środek jest zablokowany",
      blocks: [
        {
          type: "p",
          text: "Gdy przeciwnik siedzi tuż przed swoją bramką, odbij krążek od **bocznej bandy**. Wtedy leci na bramkę pod kątem i z boku, a taki strzał jest dużo trudniej zablokować niż prosty środkiem.",
        },
        {
          type: "p",
          text: "Oto sztuczka, jak to wycelować: wyobraź sobie bramkę **odbitą po drugiej stronie bandy**, jak w lustrze. Mierz w tę lustrzaną bramkę, a krążek odbije się od bandy do prawdziwej. (Na prawdziwym stole banda trochę łagodzi odbicie, więc mierz odrobinę za środek lustrzanej bramki.)",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [232, 640],
            hop: [250, 116],
            puck: [250, 560],
            shot: { aim: [706, 0], speed: 1300 },
            mirror: "right",
            window: [-30, 700],
            maxWidth: 420,
          },
          alt: "Hops blokuje środek swojej bramki. Przerywana kremowa linia biegnie od perły do kopii bramki narysowanej za prawą bandą. Kropkowany limonkowy tor perły uderza w prawą bandę w połowie stołu i odbija się do prawdziwej bramki Hopsa, mijając jego różowy odbijak.",
          caption:
            "Mierz w lustrzane odbicie bramki za bandą: odbicie wprowadza krążek do prawdziwej bramki (tor policzony według fizyki gry).",
        },
        {
          type: "tip",
          text: "Odbicia od bandy są wolniejsze niż proste strzały, bo krążek pokonuje dłuższą drogę, więc dobry bramkarz potrafi je wyczytać. Mieszaj jedne z drugimi: kilka strzałów z bandy wyciągnie przeciwnika na bok, a wtedy prosty strzał będzie wolny.",
        },
      ],
    },
    {
      heading: "5. Podkręcaj krążek, żeby leciał łukiem",
      blocks: [
        {
          type: "p",
          text: "Na prawdziwym stole podkręcony krążek prawie nie skręca, ale w [cymbergaju na GameLake](/pl/gry/cymbergaj/) podkręcenie to broń. **Uderz ruchem w bok**, a ten ruch wprawi perłę w obrót i poleci ona łukiem. Strzał, który leci prosto na odbijak rywala, może go ominąć i wpaść do bramki.",
        },
        {
          type: "ul",
          items: [
            "**Strzelaj z bliższa.** Podkręcenie słabnie w trakcie lotu perły, więc łuk jest najmocniejszy tuż po uderzeniu.",
            "**Bandy zabierają podkręcenie.** Odbicie od bandy jest proste; po bandzie perła nie leci już łukiem.",
            "**Uderzaj w poprzek, nie tylko do przodu.** Im bardziej w bok porusza się odbijak w chwili uderzenia, tym mocniejsze podkręcenie.",
            "**Mieszaj strzały.** Bramkarz, który widział dwa proste strzały, przechyla się w złą stronę, gdy trzeci poleci łukiem.",
          ],
        },
      ],
    },
    {
      heading: "6. Mocne strzały zostaw na wolny róg",
      blocks: [
        {
          type: "p",
          text: "Uderz perłę naprawdę mocno, a zmieni się w **mocny strzał**: świeci na bursztynowo, zostawia smugę, a jej prędkość pojawia się w km/h, podczas gdy wskaźnik na prawej bandzie pokazuje siłę uderzenia. Mocne strzały bardzo trudno zatrzymać, ale jest haczyk: jeśli taki strzał trafi w odbijak rywala, wraca do ciebie równie szybko.",
        },
        {
          type: "ul",
          items: [
            "**Strzelaj mocno, gdy droga jest wolna**, w tę stronę bramki, której rywal nie zasłania.",
            "**Strzelaj z kontrolą, gdy rywal stoi na drodze.** Spokojniejsze odbicie od bandy albo łuk są lepsze niż rakieta prosto w jego odbijak.",
            "**Wracaj po mocnym uderzeniu.** Im szybszy strzał, tym szybciej odbita perła dotrze do twojej bramki.",
          ],
        },
        {
          type: "tip",
          text: "Żeby wyczuć, jak mocno trzeba uderzyć, patrz przy uderzeniu na wskaźnik prędkości na prawej bandzie: gdy jest prawie pełny, perła rozbłyska jako mocny strzał.",
        },
      ],
    },
    {
      heading: "7. Nie rzucaj się za bardzo do przodu",
      blocks: [
        {
          type: "p",
          text: "Po strzale krążek może wrócić od razu. Najczęstszy sposób na stratę gola to pójście za własnym strzałem w głąb stołu i zostawienie pustej bramki. **Strzel i od razu wróć** na swoje miejsce w obronie, zanim krążek wróci.",
        },
        {
          type: "p",
          text: "Nigdy też nie popychaj krążka z przodu w stronę własnej bramki. Jeśli znalazł się za twoim odbijakiem, najpierw go obejdź. Wiele goli samobójczych pada, gdy ktoś próbuje zagarnąć krążek, który leży między nim a jego bramką.",
        },
      ],
    },
    {
      heading: "8. Ćwicz z Hopsem",
      blocks: [
        {
          type: "p",
          text: "[Cymbergaj w GameLake](/pl/gry/cymbergaj/) to dobre miejsce do ćwiczenia tych nawyków. Hops gra inaczej na każdym poziomie:",
        },
        {
          type: "table",
          head: ["Poziom", "Jak gra Hops", "Co go pokonuje"],
          rows: [
            [
              "Łatwy",
              "Wolny, zawsze o chwilę spóźniony, nie czyta odbić od bandy",
              "Równe strzały w wolną stronę; każde odbicie od bandy",
            ],
            [
              "Średni",
              "Szybszy, czyta jedno odbicie, lepiej celuje",
              "Kontrolowane strzały i dobrze wycelowane odbicia",
            ],
            [
              "Trudny",
              "Szybki, czyta odbicia i sam ich używa",
              "Najpierw dobra obrona, potem mieszanie prostych strzałów i odbić",
            ],
          ],
          caption:
            "Jak gra żółw Hops na każdym poziomie cymbergaja w GameLake.",
        },
        {
          type: "p",
          text: "Włącz **Naucz mnie**, a Hops podczas gry pokaże ci, gdzie stanąć i jaki strzał wybrać, prosty czy z bandy, z kropkowaną linią dla perły i zdaniem wyjaśniającym dlaczego. Gra trochę zwalnia, gdy Hops uczy, a mecze z podpowiedziami to trening, więc nie liczą się do twojego rekordu.",
        },
        {
          type: "p",
          text: "Gdy zechcesz innego wyzwania, spróbuj trybu **Impreza**, w którym żetony z bonusami na stole dają ci drugą perłę, szerszą bramkę do strzelania albo tarczę dla twojej, albo wybierz **Online**, żeby zagrać z inną osobą w czasie rzeczywistym.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jaka jest najlepsza strategia w cymbergaju?",
      "Najpierw broń, potem strzelaj z kontrolą. Trzymaj odbijak na linii między krążkiem a środkiem swojej bramki, pozwól krążkowi zwolnić po swojej stronie, a potem uderz w tę stronę bramki, której przeciwnik nie zasłania, albo odbij krążek od bandy.",
    ],
    [
      "Jak wykonać odbicie od bandy w cymbergaju?",
      "Uderz krążek w boczną bandę, żeby odbił się do bramki. Żeby wycelować, wyobraź sobie bramkę odbitą po drugiej stronie bandy i mierz w to odbicie: po odbiciu krążek wpadnie do prawdziwej bramki.",
    ],
    [
      "Gdzie trzymać odbijak podczas obrony?",
      "Na linii od środka swojej bramki do krążka, trochę przed bramką. Przesuwaj się razem z krążkiem, żeby cały czas stać na tej linii.",
    ],
    [
      "Jak uderzyć krążek mocniej?",
      "Przeprowadź zamach przez krążek. Krążek przejmuje prędkość odbijaka, więc szybki, prosty ruch przez środek krążka daje szybki strzał, a delikatne dotknięcie tylko go trąca.",
    ],
    [
      "Dlaczego ciągle strzelam samobóje?",
      "Zwykle dlatego, że krążek znalazł się za twoim odbijakiem, a ty pchnąłeś go z przodu. Gdy krążek leży między tobą a twoją bramką, najpierw go obejdź, a dopiero potem uderz.",
    ],
    [
      "Jak podkręcić krążek w cymbergaju?",
      "Przesuń odbijak w bok w chwili uderzenia. W grze GameLake to podkręca perłę i leci ona łukiem. Podkręcenie słabnie z odległością, a banda zabiera prawie całe, więc strzały po łuku najlepiej działają z bliska.",
    ],
    [
      "Co to jest mocny strzał?",
      "Uderzenie bliskie maksymalnej prędkości. Perła świeci na bursztynowo, zostawia smugę i pokazuje prędkość w km/h. Bardzo trudno go zatrzymać, ale odbija się równie szybko, gdy trafi w odbijak, więc zostaw go na wolny róg.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-history",
    "brick-breaker-tips",
    "mini-golf-tips",
  ],
};

export default article;
