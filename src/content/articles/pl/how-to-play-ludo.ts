import type { TranslatedArticle } from "../types";

const pond = (seat: number) => [-1, -1, -1, -1].map((p) => ({ seat, p }));

const article: TranslatedArticle = {
  source: "how-to-play-ludo",
  slug: "jak-grac-w-chinczyka",
  game: "ludo",
  title: "Jak grać w Chińczyka: zasady i wskazówki, jak wygrywać",
  seoTitle: "Jak grać w Chińczyka: zasady i wskazówki | GameLake",
  description:
    "Zasady Chińczyka po ludzku: szóstka na start, bicie pionków, bezpieczne pola, trzy szóstki z rzędu i dokładny rzut do domku, plus proste porady.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "W Chińczyka gra od 2 do 4 osób. Każda ma cztery pionki, które muszą obejść całą planszę i wjechać swoim kolorowym torem do środka. Żeby wyprowadzić pionek z bazy, potrzebujesz **szóstki**. Za szóstkę rzucasz jeszcze raz (ale trzy szóstki z rzędu kończą twoją kolejkę). Jeśli staniesz na pionku rywala, wraca on do bazy, chyba że stoi na **gwieździe albo polu startowym**. Do domku wchodzisz tylko **dokładnym rzutem**. Wygrywa ten, kto pierwszy sprowadzi do domku wszystkie cztery pionki.",
  sections: [
    {
      heading: "Plansza i cel gry",
      blocks: [
        {
          type: "p",
          text: "Plansza to tor w kształcie krzyża z **52 polami**, który okrąża cztery kolorowe bazy (w GameLake to cztery stawy). Każda osoba ma cztery pionki czekające w bazie. Obok każdej bazy leży **pole startowe** danego koloru, a od brzegu planszy prowadzi pięciopolowy **tor domowy** w twoim kolorze, który kończy się trójkątem na środku.",
        },
        {
          type: "p",
          text: "Każdy pionek przechodzi tę samą drogę: wychodzi na swoje pole startowe, okrąża tor zgodnie z ruchem wskazówek zegara, potem skręca na swój tor domowy i wchodzi do środka. Licząc pole startowe, daje to 51 pól wspólnego toru, 5 pól toru domowego i ostatni krok do domku.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 0 },
              { seat: 0, p: -1 },
              { seat: 0, p: -1 },
              { seat: 0, p: -1 },
              ...pond(1),
              ...pond(2),
              ...pond(3),
            ],
            route: { seat: 0, from: 0, to: 55 },
          },
          alt: "Plansza Chińczyka z czterema kolorowymi stawami. Różowy pionek stoi na różowym polu startowym pod środkiem planszy, a limonkowe kropki pokazują jego trasę: w górę i zgodnie z ruchem wskazówek zegara dookoła całego toru, a potem różowym torem domowym do środka.",
          caption:
            "Droga różowego: od pola startowego zgodnie z ruchem wskazówek zegara dookoła planszy, a potem różowym torem do środka.",
        },
      ],
    },
    {
      heading: "Zasady Chińczyka krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "**Wyjście z bazy.** W swojej kolejce rzucasz kostką. Żeby wyprowadzić pionek z bazy na pole startowe, potrzebujesz **szóstki**.",
            "**Ruch.** Przesuwasz jeden pionek o tyle pól, ile wypadło na kostce. Nie możesz podzielić rzutu między dwa pionki. Jeśli żaden pionek nie może się ruszyć, kolejka przechodzi dalej.",
            "**Szóstka.** Po ruchu za szóstkę rzucasz jeszcze raz. Ale jeśli wyrzucisz **trzy szóstki z rzędu**, twoja kolejka kończy się od razu, a trzecia szóstka nie jest rozgrywana.",
            "**Bicie.** Jeśli twój pionek zakończy ruch na polu z pionkiem rywala, ten wraca do bazy i musi znów wyrzucić szóstkę, żeby wyjść. Jeśli staniesz na dwóch pionkach rywala tego samego koloru, wracają oba.",
            "**Bezpieczne pola.** Pionków stojących na **gwieździe** lub na dowolnym **polu startowym** nie można zbić. Pionki różnych kolorów mogą dzielić te pola.",
            "**Wejście do domku.** Po okrążeniu planszy skręcasz na swój tor domowy. Nikt inny nie może na niego wejść, więc stojące tam pionki są bezpieczne. Do środka wchodzisz tylko **dokładnym rzutem**: jeśli wypadło za dużo, ruszasz innym pionkiem.",
            "**Wygrana.** Wygrywa osoba, która pierwsza sprowadzi do domku wszystkie cztery pionki.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 8 },
              { seat: 2, p: 34 },
              { seat: 1, p: 4 },
              ...pond(3),
            ],
            showSafe: true,
          },
          alt: "Plansza Chińczyka z ośmioma polami obwiedzionymi na limonkowo: czterema kolorowymi polami startowymi i czterema gwiazdami. Różowy i żółty pionek dzielą gwiazdę na lewym ramieniu planszy.",
          caption:
            "Osiem bezpiecznych pól: cztery startowe i cztery z gwiazdą. Różowy i żółty mogą dzielić gwiazdę i żaden nie może tam zostać zbity.",
        },
      ],
    },
    {
      heading: "Jak działa Chińczyk w GameLake",
      blocks: [
        {
          type: "p",
          text: "GameLake gra według powyższych zasad **bez blokad**: dwa twoje pionki na jednym polu nie zatrzymują nikogo, a rywal, który tam stanie (poza bezpiecznym polem), odsyła oba do bazy. Bicie ani wejście do domku nie daje dodatkowego rzutu, tylko szóstka.",
        },
        {
          type: "p",
          text: "Wybierz poziom **Łatwy**, **Średni** albo **Trudny**, żeby zagrać z jednym do trzech botów (żółw Hops, kaczka Pip i ślimak Shelly), albo tryb **Ze znajomymi**, żeby przekazywać jedno urządzenie między dwiema do czterema osobami. Stuknij kostkę, żeby rzucić, i stuknij świecący pionek, żeby go ruszyć. Jeśli możliwy jest tylko jeden ruch, wykona się sam. Włącz **Naucz mnie**, a Hops w każdej kolejce wskaże dobry ruch i powie dlaczego, na przykład że prowadzi do domku, bije albo ratuje pionek z opresji.",
        },
      ],
    },
    {
      heading: "Wskazówki, jak wygrywać",
      blocks: [
        {
          type: "h3",
          text: "1. Wyprowadzaj pionki wcześnie",
        },
        {
          type: "p",
          text: "Gdy wypadnie szóstka, wyprowadzenie nowego pionka to często najlepsze jej użycie, zwłaszcza na początku. Im więcej pionków na torze, tym więcej wyborów przy każdym kolejnym rzucie i tym mniejsza szansa, że zostaniesz zmuszony do złego ruchu.",
        },
        {
          type: "h3",
          text: "2. Trzymaj się z dala od strefy zagrożenia",
        },
        {
          type: "p",
          text: "Rywal może cię zbić tylko wtedy, gdy stanie dokładnie na twoim polu, więc niebezpieczne są **sześć pól przed każdym pionkiem rywala**. Zanim ruszysz, spójrz za pole, na którym chcesz stanąć. Jeśli rywal stoi od jednego do sześciu pól za nim, ma realną szansę wyrzucić potrzebną liczbę.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 3, p: 16 },
              { seat: 0, p: 7 },
            ],
            danger: { seat: 3, p: [17, 18, 19, 20, 22] },
            route: { seat: 0, from: 7, to: 8 },
            window: { c: 0, r: 5, w: 9, h: 7 },
          },
          alt: "Fragment planszy Chińczyka. Niebieski pionek stoi na torze, a pięć zwykłych pól przed nim jest obwiedzionych na pomarańczowo. Na jednym z nich stoi różowy pionek, a tuż przed nim limonkowa obwódka oznacza gwiazdę.",
          caption:
            "Niebieski dosięgnie pomarańczowych pól jednym rzutem, więc różowy jest w niebezpieczeństwie. Jedynka przeniosłaby różowego na gwiazdę (limonkowa obwódka), gdzie niebieski go nie ruszy.",
        },
        {
          type: "h3",
          text: "3. Traktuj bezpieczne pola jak przystanki",
        },
        {
          type: "p",
          text: "Gwiazdy i pola startowe to darmowe schronienie. Jeśli rzut pozwala stanąć na jednym z nich, często jest to lepsze niż większy krok, który zostawia pionek na widoku. Uważaj tuż za polem startowym rywala, dopóki ma jeszcze pionki w bazie: jedna szóstka wyprowadza mu pionek tuż za twoimi plecami.",
        },
        {
          type: "h3",
          text: "4. Bij pionek, który zaszedł najdalej",
        },
        {
          type: "p",
          text: "Jeśli możesz wybierać między biciami, zbij pionek rywala, który jest najbliżej swojego toru domowego. Odesłanie go kosztuje właściciela całe okrążenie i nową szóstkę na wyjście. Zbicie pionka, który dopiero co opuścił bazę, boli dużo mniej.",
        },
        {
          type: "h3",
          text: "5. Rozkładaj ryzyko, a potem poganiaj maruderów",
        },
        {
          type: "p",
          text: "Pionki na torze domowym są całkowicie bezpieczne, więc nie spiesz się z ich dokończeniem. Rzuty wykorzystuj na pionki, które nadal są na torze, zwłaszcza te z rywalami z tyłu, a bezpieczne niech poczekają na dokładną liczbę.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 53 },
              { seat: 0, p: 45 },
            ],
            route: { seat: 0, from: 53, to: 56 },
            window: { c: 3, r: 6, w: 9, h: 9 },
          },
          alt: "Dolna część planszy Chińczyka. Różowy pionek stoi dwa pola w górę różowego toru domowego, a limonkowe kropki i obwódka pokazują ostatnie trzy kroki do środka.",
          caption:
            "Ten pionek potrzebuje dokładnie 3, żeby wejść do domku. Każdy inny rzut lepiej wykorzystać na pionek, który wciąż jest na torze.",
        },
      ],
    },
    {
      heading: "Popularne warianty Chińczyka",
      blocks: [
        {
          type: "p",
          text: "Chińczyk wywodzi się z indyjskiej gry Pachisi, a w Anglii sprzedawano go jako Ludo od lat 90. XIX wieku, więc zasady domowe bardzo się różnią. Jeśli grasz w domu, ustalcie to przed startem:",
        },
        {
          type: "ul",
          items: [
            "**Dodatkowy rzut** za zbicie pionka lub wprowadzenie jednego do domku.",
            "**Blokady**: dwa pionki tego samego koloru na jednym polu nie mogą zostać ominięte ani zbite.",
            "**Wyjście z bazy** na jedynkę lub szóstkę albo wejście na szóstkę i przesunięcie się od razu o kilka pól.",
            "**Granie dalej** po wyłonieniu zwycięzcy, żeby ustalić drugie i trzecie miejsce.",
          ],
        },
        {
          type: "p",
          text: "Żaden z tych wariantów nie obowiązuje w GameLake, który trzyma się prostych zasad opisanych wyżej.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak wyprowadzić pionek z bazy w Chińczyku?",
      "Musisz wyrzucić szóstkę. Pionek przechodzi z bazy na twoje pole startowe, a że wypadła szóstka, rzucasz jeszcze raz.",
    ],
    [
      "Co się dzieje, gdy wyrzucisz trzy szóstki z rzędu?",
      "Twoja kolejka kończy się od razu, a trzecia szóstka nie jest rozgrywana. Ruchy wykonane za pierwsze dwie szóstki zostają.",
    ],
    [
      "Czy w Chińczyku można zostać zbitym na gwieździe?",
      "Nie. Gwiazdy i cztery kolorowe pola startowe są bezpieczne: stojące tam pionki nie mogą zostać odesłane do bazy, a pionki różnych kolorów mogą dzielić te pola.",
    ],
    [
      "Czy w Chińczyku do domku trzeba wejść dokładnym rzutem?",
      "Tak. Pionek wchodzi do środka tylko na dokładną liczbę oczek. Jeśli wypadło za dużo, ruszasz innym pionkiem albo pasujesz, gdy żaden nie może się ruszyć.",
    ],
    [
      "Czy za bicie w Chińczyku dostaje się dodatkowy rzut?",
      "W niektórych zasadach domowych tak, ale nie w GameLake. U nas dodatkowy rzut daje tylko szóstka.",
    ],
    [
      "Ile osób może grać w Chińczyka?",
      "Od dwóch do czterech. W GameLake możesz zagrać z jednym, dwoma lub trzema botami albo przekazywać jedno urządzenie między dwiema do czterema osobami.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "how-to-win-connect-4",
    "how-to-win-at-reversi",
    "how-to-play-dominoes",
  ],
};

export default article;
