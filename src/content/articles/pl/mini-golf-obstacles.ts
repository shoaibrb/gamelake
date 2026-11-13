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
          diagram: { kind: "lakegolf", course: "canyon", hole: 13, crop: [-2, 36], shots: [{ angle: 94, power: 88 }] },
          alt: "Dołek 13 na Kanionowych Płaskowyżach, Misa, z góry: szerokie zielone pole z bandami z piaskowca, strzałki pokazują, że teren opada do środka, na lewo od środka stoi okrągły skalny słup, a wokół dołka są małe czerwone odbijacze. Limonkowa kropkowana linia biegnie od startu na dole przez przyspieszacz, po lewej stronie skały i skręca do dołka.",
          caption: "Misa na Kanionowych Płaskowyżach: pole opada do dołka, więc wystarczy, że piłka dotrze do zagłębienia.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, crop: [12, 44] },
          alt: "Dołek 6 na Kanionowych Płaskowyżach, Koło wozu, z góry: drewniane koło z czterema szprychami obraca się na środku pola przed dołkiem, po obu stronach stoi skała, są też cztery małe czerwone odbijacze.",
          caption: "Koło wozu: cztery szprychy obracają się przed dołkiem. Popatrz na jeden obrót, a potem uderz tak, żeby piłka dotarła do koła tuż po przejściu szprychy.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 12, crop: [-2, 32], tick: 515, shots: [{ angle: 89, power: 86, tick: 0, tone: "bad" }] },
          alt: "Dołek 12 na Kanionowych Płaskowyżach, Wagonik kopalniany, z góry: dwa wagoniki na torach przejeżdżają przez pole z boku na bok. Pomarańczowa kropkowana linia biegnie prosto w górę od startu i spotyka dalszy wagonik dokładnie wtedy, gdy przecina linię.",
          caption: "Zły moment: drugi wagonik dojeżdża razem z piłką. Uderzenie sekundę wcześniej albo później ją przepuści.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, crop: [-2, 30], shots: [{ angle: 86, power: 100 }] },
          alt: "Dołek 8 na Kanionowych Płaskowyżach, Wyschnięta rzeka, z góry: dwa pasy brązowego żwiru przecinają zielone pole po skosie. Limonkowa kropkowana linia biegnie od startu na małą drewnianą skocznię, przelatuje nad pierwszym pasem żwiru i ląduje na trawie za nim.",
          caption: "Wyschnięta rzeka: skocznia przy starcie przerzuca uderzenie z pełną siłą czysto nad pierwszym korytem żwiru.",
        },
      ],
    },
    {
      heading: "6. Woda, spadki i przepaście",
      blocks: [
        {
          type: "p",
          text: "Pułapki to jedyne przeszkody, które kosztują uderzenie. W [Minigolfie](/pl/gry/minigolf/) na GameLake piłka, która wpadnie do stawu albo w przepaść, wraca tam, skąd uderzałeś, plus jedno uderzenie. Przepaście na Kanionowych Płaskowyżach nie mają bandy, więc piłka, która zboczy z linii, po prostu spada.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 90, power: 100 }] },
              alt: "Dołek 3 na Kanionowych Płaskowyżach, Most linowy, z góry: ciemna przepaść przecina pole, nad nią most z desek, na prawym końcu przejście po trawie, a przed nią skocznia. Limonkowa kropkowana linia biegnie prosto przez most i zatrzymuje się na trawie po drugiej stronie.",
              caption: "Prosto środkiem mostu: bezpiecznie.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 84, power: 100, tone: "bad" }] },
              alt: "Ten sam dołek. Pomarańczowa kropkowana linia rusza z tego samego miejsca trochę w prawo, mija bok mostu i kończy się w przepaści, gdzie pomarańczowe kółko oznacza piłkę.",
              caption: "Kilka stopni obok: piłka mija deski i spada.",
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
          text: "Skocznia wyrzuca szybką piłkę w powietrze, nad spadkami, ścianami i wolnym podłożem. Wolna piłka po prostu po niej przejeżdża, więc skocznia to sprawdzian siły: za słabo i piłka wyląduje za krótko, może w tej samej przepaści, nad którą chciałeś przelecieć; za mocno i może przelecieć miejsce lądowania.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 77, power: 92 }] },
              alt: "Dołek 16 na Kanionowych Płaskowyżach, Dwa mosty, z góry: dwie ciemne przepaście przecinają pole, każda z jednym mostem z desek, a blisko startu stoi skocznia z przyspieszaczem przed nią. Limonkowa kropkowana linia biegnie przez przyspieszacz, wjeżdża na skocznię, przelatuje nad pierwszą przepaścią i toczy się dalej przez drugi most.",
              caption: "Zdecydowanie przez przyspieszacz i na skocznię: piłka przelatuje nad pierwszą przepaścią i toczy się dalej przez drugi most.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 73, power: 60, tone: "bad" }] },
              alt: "Ten sam dołek. Pomarańczowa kropkowana linia wjeżdża na skocznię za wolno i kończy się w pierwszej przepaści, oznaczona pomarańczowym kółkiem.",
              caption: "Za słabo: piłka odlatuje, ale ląduje w przepaści.",
            },
          ],
        },
        {
          type: "p",
          text: "Przyspieszacze przed skocznią są po to, żeby pomóc: przejedź przez nie prosto w stronę rampy. Jeśli nie masz pewności, czy starczy siły, zawsze zostaje most.",
        },
      ],
    },
    {
      heading: "Wypróbuj je wszystkie na Kanionowych Płaskowyżach",
      blocks: [
        {
          type: "p",
          text: "Wszystkie przeszkody z tego poradnika znajdziesz w [Minigolfie](/pl/gry/minigolf/) na GameLake, za darmo w przeglądarce. Wybierz pod grą **Kanionowe Płaskowyże**: 18 dużych dołków na płaskowyżach z czerwonej skały ze skoczniami, przepaściami, mostami linowymi, wagonikami i głazami, albo Jezioro Lilii z wiatrakami, pustymi pniami i stawami. Naciśnij **Naucz mnie**, a Hops zaplanuje uderzenie z prawdziwą fizyką gry i narysuje je na polu.",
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
      "W większości minigolfów piłka w wodzie albo poza polem kosztuje jedno uderzenie i grasz ponownie z miejsca, z którego uderzałeś. Na Kanionowych Płaskowyżach w GameLake tak samo jest, gdy piłka wpadnie w przepaść.",
    ],
    [
      "Jak korzystać ze skoczni w minigolfie?",
      "Uderz zdecydowanie i prosto w stronę skoczni: wystartuje tylko szybka piłka. Wykorzystaj przyspieszacz przed nią, a jeśli brakuje ci siły, idź przez most albo dłuższą drogą.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
