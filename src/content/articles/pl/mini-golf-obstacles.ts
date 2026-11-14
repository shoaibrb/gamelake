import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-obstacles",
  slug: "przeszkody-w-minigolfie",
  game: "minigolf",
  title: "Przeszkody w minigolfie: wszystkie rodzaje i jak je pokonać",
  seoTitle: "Przeszkody w minigolfie i jak je pokonać | GameLake",
  description:
    "Przeszkody w minigolfie i sposoby na nie: zbocza, odbijacze, wiatraki, obrotowe drągi, wagoniki, piasek, żwir, woda, przepaście, mosty i skocznie.",
  published: "2026-11-14",
  updated: "2026-11-14",
  answer:
    "Przeszkody w minigolfie dzielą się na kilka rodzin: **zbocza i rampy**, które przyspieszają albo hamują piłkę, **odbijacze i ściany**, od których się odbija, **rzeczy, które się obracają**, jak wiatraki i drągi, **rzeczy, które się ruszają**, jak pnie i wagoniki, **wolne podłoże**, jak piasek i żwir, oraz **pułapki**, jak woda i przepaście, które kosztują uderzenie. Na każdą jest prosty sposób: najpierw przyjrzyj się przeszkodzie, potem dobierz siłę.",
  sections: [
    {
      heading: "1. Zbocza, pagórki i rampy",
      blocks: [
        {
          type: "p",
          text: "Zbocze to najczęstsza przeszkoda i najłatwiej je źle ocenić. Pod górę piłka traci prędkość, z górki ją zyskuje i nigdy nie zatrzymuje się na pochyłości: uderzenie, które stanie w połowie podjazdu, stoczy się na sam dół. Misa opadająca do dołka działa odwrotnie i ściąga wszystko do środka.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "frost", hole: 1, shots: [{ angle: 90.125, power: 94.9 }] },
          alt: "Dołek 1 Mroźnego Szczytu, Pierwsze ślady, z góry: długa śnieżna trasa w dół od startu do dołka, z przyspieszaczem tuż za startem. Limonkowa kropkowana linia przechodzi przez przyspieszacz, zjeżdża trasą i zatrzymuje się obok dołka.",
          caption: "Pierwsze ślady na Mroźnym Szczycie: trasa opada w stronę dołka, więc uderzenie, które wygląda na za słabe, po drodze nabiera prędkości.",
        },
        {
          type: "tip",
          text: "Pod górę uderzaj mocniej, niż ci się wydaje, a z górki delikatniej. Jeśli rampa prowadzi na wyższy teren, upewnij się, że piłka wjedzie na górę: jeśli stanie na rampie, wróci ci pod nogi.",
        },
      ],
    },
    {
      heading: "2. Odbijacze, słupki i ściany",
      blocks: [
        {
          type: "p",
          text: "Ściany i bandy odbijają piłkę mniej więcej pod tym samym kątem, pod jakim w nie trafia, jak lustro, dlatego przydają się do uderzeń od bandy na zakrętach. Odbijacze działają inaczej: wyrzucają piłkę szybciej, niż przyleciała, więc nawet delikatne uderzenie blisko nich może polecieć w drugą stronę.",
        },
        {
          type: "ul",
          items: [
            "**Bandy:** celuj w punkt, który odbije piłkę w stronę dołka, i dodaj trochę siły za każde odbicie.",
            "**Odbijacze:** trzymaj się od nich z daleka, chyba że chcesz ich kopa, i nigdy nie uderzaj mocno prosto w żaden z nich.",
            "**Ściany w poprzek pola:** znajdź przerwę i graj przez nią; zygzak ścian to zwykle dwa albo trzy łatwe uderzenia, a nie jedno trudne.",
          ],
        },
      ],
    },
    {
      heading: "3. Wiatraki i obrotowe drągi",
      blocks: [
        {
          type: "p",
          text: "Obracające się przeszkody zamykają drogę przez część czasu. Skrzydła wiatraka co jakiś czas zasłaniają tunel; ramiona obrotowego drąga zataczają koło i odbijają piłkę, mocniej na końcach niż przy środku.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "neon", hole: 8 },
          alt: "Dołek 8 Neonowego Miasta, Bramka obrotowa, z góry: dwie ściany przecinają pole, każda z przejściem pośrodku, w którym obraca się belka, i odbijaczami po bokach. Dołek jest za drugą ścianą.",
          caption: "Bramka obrotowa w Neonowym Mieście: w każdym przejściu obraca się belka. Popatrz, jak robi jeden obrót, i uderz tak, żeby piłka dotarła do przejścia tuż po ramieniu.",
        },
        {
          type: "p",
          text: "Zanim uderzysz, popatrz na cały obrót przeszkody. Piłka potrzebuje chwili, żeby tam dotrzeć, więc puść ją trochę przed otwarciem przejścia. Jeśli da się ominąć przeszkodę, na przykład wolną trawą obok drąga, to często bezpieczniejszy wybór.",
        },
      ],
    },
    {
      heading: "4. Ruchome przeszkody",
      blocks: [
        {
          type: "p",
          text: "Przesuwane pnie, wagoniki kopalniane, biegacze stepowe i toczące się głazy przecinają pole po stałej trasie i w stałym rytmie. Nie kosztują uderzenia, ale jeśli trafią w piłkę, zepchną ją z linii, czasem daleko.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 4, tick: 191, shots: [{ angle: 342, power: 95, tone: "bad", tick: 0 }] },
          alt: "Dołek 4 Kanionowych Płaskowyżów, Przejazd wagoników, z góry: rampa załadunkowa po stronie startu z przerwą w krawężniku i dwa wagoniki jeżdżące tam i z powrotem po torach na dolnym poziomie. Pomarańczowa kropkowana linia spada z rampy, trafia na wagonik na torze i odbija się do tyłu.",
          caption: "Zły moment: wagonik dojeżdża razem z piłką. Popatrz, jak oba raz przejeżdżają, i uderz w przerwę.",
        },
        {
          type: "p",
          text: "Sztuczka jest taka sama jak przy wiatraku, tylko z boku: patrz, gdzie przeszkoda będzie, kiedy dotrze tam twoja piłka, a nie gdzie jest teraz. Gdy dwie przeszkody jadą z różną prędkością, zgraj się z dalszą i przepuść najpierw bliższą.",
        },
      ],
    },
    {
      heading: "5. Piasek, żwir i inne wolne podłoże",
      blocks: [
        {
          type: "p",
          text: "Piasek szybko zatrzymuje piłkę, a żwir mocno ją hamuje. Jedno i drugie może zamienić dobre uderzenie w za krótkie, więc albo je omiń, albo uderz na tyle mocno, żeby przez nie przejechać. Nigdy nie próbuj zatrzymać piłki tuż przed bunkrem: jeśli poleci trochę za daleko, zostanie w piasku, a następne uderzenie będzie wymagało dużo siły.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 2 },
          alt: "Dołek 2 Kanionowych Płaskowyżów, Serpentyny, z góry: trzy długie poziomy schodzące stopniami, z przerwami w krawężnikach na zmianę na obu końcach, i pas brązowego żwiru na dolnym poziomie w drodze do dołka.",
          caption: "Serpentyny: żwir na dolnym poziomie leży dokładnie na linii do dołka. Omiń go albo uderz na tyle mocno, żeby przejechać prosto.",
        },
      ],
    },
    {
      heading: "6. Woda, spadki i przepaście",
      blocks: [
        {
          type: "p",
          text: "Pułapki to jedyne przeszkody, które kosztują uderzenie. W [Minigolfie](/pl/gry/minigolf/) na GameLake piłka, która wpadnie do stawu albo w przepaść, wraca tam, skąd uderzałeś, plus jedno uderzenie. Przepaście na Kanionowych Płaskowyżach nie mają bandy, więc piłka, która zboczy z linii, po prostu spada. Spadek na niższy poziom to co innego: nie ma kary, a grasz dalej tam, gdzie wyląduje piłka, co bywa skrótem albo długą drogą dookoła.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 1, power: 100 }] },
              alt: "Dołek 3 Kanionowych Płaskowyżów, Bliźniacze łuki, z góry: ciemna przepaść pośrodku pola z mostem z desek nad nią. Jasnozielona kropkowana linia biegnie prosto od startu przez most i zatrzymuje się na trawie po drugiej stronie.",
              caption: "Prosto środkiem mostu: bezpiecznie.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 5, power: 100, tone: "bad" }] },
              alt: "Ten sam dołek. Pomarańczowa kropkowana linia wychodzi od startu o kilka stopni w bok, mija deski i kończy się w przepaści, gdzie pomarańczowy pierścień oznacza piłkę.",
              caption: "Kilka stopni w bok: piłka mija deski i spada.",
            },
          ],
        },
        {
          type: "tip",
          text: "Na wąskich mostach liczy się celowanie, nie siła. Przed puszczeniem ustaw uderzenie równo z deskami, a jeśli linia jest ryzykowna, dwa bezpieczne uderzenia dookoła pułapki są lepsze niż jedno, które kończy się karą.",
        },
      ],
    },
    {
      heading: "7. Skocznie",
      blocks: [
        {
          type: "p",
          text: "Skocznia wyrzuca szybką piłkę w powietrze, nad przerwami, ścianami i wolnym podłożem. Wolna piłka po prostu po niej przejeżdża, więc skocznia to sprawdzian siły: za słabo i piłka wyląduje za krótko, może na niższym poziomie daleko od dołka; za mocno i może przelecieć miejsce lądowania.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 90 }] },
              alt: "Dołek 6 Kanionowych Płaskowyżów, Skok z płaskowyżu, z góry: kanion przecina płaskowyż na dwie części, z wąskim mostkiem z desek na końcu, a przy krawędzi po stronie startu przyspieszacz i skocznia. Limonkowa linia przechodzi przez przyspieszacz i skocznię, przelatuje kanion długimi kreskami i ląduje po drugiej stronie.",
              caption: "Pełna siła przez przyspieszacz i skocznię: piłka przelatuje kanion i ląduje po drugiej stronie.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 76, tone: "bad" }] },
              alt: "Ten sam dołek. Pomarańczowa linia wjeżdża na skocznię za wolno, nie doskakuje i wpada do kanionu, oznaczona pomarańczowym pierścieniem.",
              caption: "Za słabo: piłka wpada do kanionu i grasz jeszcze raz od startu z doliczonym uderzeniem.",
            },
          ],
        },
        {
          type: "p",
          text: "Przyspieszacze przed skocznią są po to, żeby pomóc: przejedź przez nie prosto w stronę rampy. Jeśli nie masz pewności, czy starczy siły, zawsze zostaje wąski mostek przez kanion.",
        },
      ],
    },
    {
      heading: "Wypróbuj je wszystkie na Kanionowych Płaskowyżach",
      blocks: [
        {
          type: "p",
          text: "Wszystkie przeszkody z tego poradnika znajdziesz w [Minigolfie](/pl/gry/minigolf/) na GameLake, za darmo w przeglądarce. Wybierz **Kanionowe Płaskowyże**: 9 dołków-łamigłówek na piętrowych płaskowyżach z czerwonej skały z uskokami, skoczniami, dziurami, obrotowymi belkami, wagonikami i odbijaczami, Neonowe Miasto z obrotowymi belkami albo Jezioro Lilii z wiatrakami, pustymi pniami i stawami. Naciśnij **Naucz mnie**, a Hops zaplanuje uderzenie z prawdziwą fizyką gry i narysuje je na polu.",
        },
        {
          type: "p",
          text: "Dopiero zaczynasz? Zagraj najpierw na poziomie Łatwy, czyli pierwsze 9 dołków, a potem przejdź na Średni i Trudny z wszystkimi 18.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak nazywają się przeszkody w minigolfie?",
      "Najczęstsze to zbocza albo pagórki, rampy, odbijacze, ściany, wiatraki, obrotowe drągi, tunele, mosty, ruchome przeszkody, takie jak przesuwane pnie, bunkry z piaskiem i przeszkody wodne. Większe pola dokładają skocznie i przepaście.",
    ],
    [
      "Jaka jest najtrudniejsza przeszkoda w minigolfie?",
      "Zwykle pułapka, która kosztuje uderzenie, jak woda albo spadek bez bandy, na wąskiej linii. Przeszkody na wyczucie czasu, jak wiatraki, na początku wydają się trudne, ale stają się łatwe, gdy przed uderzeniem popatrzysz na jeden obrót.",
    ],
    [
      "Jak ominąć wiatrak albo obrotowy drąg w minigolfie?",
      "Popatrz na jeden obrót, a potem uderz tak, żeby piłka dotarła akurat wtedy, gdy otwiera się przejście, albo tuż po przejściu ramienia. Piłka potrzebuje chwili, żeby tam dotrzeć, więc puść ją trochę wcześniej.",
    ],
    [
      "Co się dzieje, gdy piłka wypadnie z pola?",
      "W większości minigolfów piłka w wodzie albo poza polem kosztuje jedno uderzenie i grasz ponownie z miejsca, z którego uderzałeś. Na Kanionowych Płaskowyżach w GameLake tak samo jest w przepaści, ale spadek z krawędzi na niższy poziom nic nie kosztuje: grasz dalej tam, gdzie wyląduje piłka.",
    ],
    [
      "Jak korzystać ze skoczni w minigolfie?",
      "Uderz zdecydowanie i prosto w stronę skoczni: wystartuje tylko szybka piłka. Wykorzystaj przyspieszacz przed nią, a jeśli brakuje ci siły, idź przez most albo dłuższą drogą.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
