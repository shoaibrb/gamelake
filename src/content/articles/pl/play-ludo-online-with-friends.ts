import type { TranslatedArticle, LudoDiagram } from "../types";

const yard = (seat: number) => [-1, -1, -1, -1].map((p) => ({ seat, p }));

/** Czterech graczy przy jednym stole: każdy zaczyna w swoim domku. */
export const LUDO_FOUR: LudoDiagram = {
  kind: "ludo",
  tokens: [...yard(0), ...yard(1), ...yard(2), ...yard(3)],
};

/** Pola bezpieczne: gwiazdki i pola startowe. */
export const LUDO_SAFE: LudoDiagram = {
  kind: "ludo",
  tokens: [{ seat: 0, p: 8 }, { seat: 2, p: 34 }, { seat: 1, p: 4 }, ...yard(3)],
  showSafe: true,
};

const article: TranslatedArticle = {
  source: "play-ludo-online-with-friends",
  slug: "chinczyk-online-ze-znajomymi",
  game: "ludo",
  title: "Chińczyk online ze znajomymi: jak zagrać we 2–4 osoby",
  seoTitle: "Chińczyk online ze znajomymi: jak zagrać | GameLake",
  description:
    "Zagraj w Chińczyka online z 2–4 znajomymi: wyślij jeden link, zacznij, kiedy chcesz, a puste miejsca zajmie Hops. Za darmo, bez aplikacji i konta.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby zagrać w Chińczyka online ze znajomymi, otwórz [Chińczyka](/pl/gry/chinczyk/) na GameLake, kliknij **Online**, wybierz **Zagraj ze znajomym**, ustaw **2, 3 lub 4 graczy** i wyślij wszystkim ten sam link. Gra rusza, gdy zajęte są wszystkie miejsca, albo możesz kliknąć **Zacznij teraz z Hopsem**, a żółw Hops zajmie puste miejsca. Jest za darmo, działa w przeglądarce na każdym telefonie i komputerze, bez pobierania aplikacji i zakładania konta.",
  sections: [
    {
      heading: "Jak założyć grę ze znajomymi",
      blocks: [
        {
          type: "ol",
          items: [
            "Otwórz [Chińczyka](/pl/gry/chinczyk/) i kliknij **Online** obok poziomów Łatwy, Średni, Trudny i opcji Znajomi.",
            "Wybierz **Zagraj ze znajomym**, a potem liczbę graczy: **2, 3 lub 4**.",
            "Kliknij **Udostępnij**, żeby wysłać link na rodzinną grupę lub czat, albo **Kopiuj link**. Podgląd wygląda mniej więcej tak: „Ripple318 zaprasza cię do gry w Chińczyka”.",
            "Każdy znajomy, który kliknie link, zajmuje kolejne wolne miejsce. Ekran pokazuje, ilu graczy siedzi już przy stole, np. „Przy stole: 2 z 4”.",
            "Gdy wszystkie miejsca są zajęte, gra rusza sama. Jeśli ktoś nie może dołączyć, gospodarz może kliknąć **Zacznij teraz z Hopsem**, gdy dołączy co najmniej jeden znajomy, a Hops zagra za puste miejsca.",
          ],
        },
        {
          type: "diagram",
          diagram: LUDO_FOUR,
          alt: "Plansza Chińczyka z czterema kolorowymi domkami w rogach, w każdym po cztery pionki: czerwony w lewym dolnym rogu, zielony w lewym górnym, żółty w prawym górnym i niebieski w prawym dolnym.",
          caption: "Do czterech graczy przy jednym stole online, każdy w swoim kolorze.",
        },
        {
          type: "tip",
          text: "Siedzicie w jednym pokoju? Wybierz **Znajomi** zamiast Online i podawajcie sobie jeden telefon: 2–4 graczy na jednym ekranie.",
        },
      ],
    },
    {
      heading: "Jak działa Chińczyk online",
      blocks: [
        {
          type: "p",
          text: "Zasady są klasyczne, takie jak przy planszy: żeby wyjść z domku, musisz wyrzucić **szóstkę**, szóstka daje dodatkowy rzut, ale **trzy szóstki z rzędu** kończą kolejkę, wejście na pole rywala odsyła jego pionek do domu, gwiazdki i pola startowe są bezpieczne, a do mety trzeba dojść **dokładną liczbą oczek**. Online kostką rzuca serwer GameLake, więc nikt nie oszuka przy rzucie.",
        },
        {
          type: "table",
          head: ["", "Chińczyk online"],
          rows: [
            ["Gracze", "2, 3 lub 4 (puste miejsca może zająć Hops)"],
            ["Czas na ruch", "20 sekund"],
            ["Koniec czasu", "3–4 graczy: ruch za ciebie robi Hops. 2 graczy: przegrywasz grę"],
            ["Ktoś wychodzi", "W grze na 3 lub 4 osoby jego pionki przejmuje Hops"],
            ["Utrata połączenia", "30 sekund na powrót"],
            ["Kto zaczyna", "Za każdym razem ktoś inny"],
          ],
          caption: "Stoły online dbają o tempo gry, więc nikt nie czeka na gracza, który odszedł od ekranu.",
        },
        {
          type: "diagram",
          diagram: LUDO_SAFE,
          alt: "Plansza Chińczyka z ośmioma polami obwiedzionymi na limonkowo: czterema kolorowymi polami startowymi i czterema gwiazdkami. Czerwony i żółty pionek stoją na jednej gwiazdce.",
          caption: "Pola bezpieczne (obwiedzione): cztery pola startowe i cztery gwiazdki. Nikt nie może tam zostać zbity.",
        },
      ],
    },
    {
      heading: "Szybka gra: zagraj z kimś nowym",
      blocks: [
        {
          type: "p",
          text: "Chcesz zagrać od razu? **Szybka gra** łączy cię z kolejną osobą szukającą partii Chińczyka, w pojedynku dla dwóch graczy. Jeśli nikt się nie pojawi w ciągu **20 sekund**, miejsce zajmie Hops. Wygrane z prawdziwymi ludźmi trafiają na kartę **Online** w rankingu pod grą.",
        },
      ],
    },
    {
      heading: "Jak pokonać znajomych",
      blocks: [
        {
          type: "ul",
          items: [
            "**Wyprowadzaj pionki wcześnie.** Im więcej pionków na planszy, tym więcej możliwości przy każdym rzucie.",
            "**Nie zatrzymuj się od jednego do sześciu pól przed rywalem.** Właśnie tam trafi go dowolny rzut.",
            "**Korzystaj z gwiazdek.** Pionka na gwiazdce lub polu startowym nie da się odesłać do domu.",
            "**Zbijaj pionek, który zaszedł najdalej.** To najbardziej boli znajomego.",
            "**Pilnuj 20-sekundowego zegara.** Decyduj szybko: przy większym stole po upływie czasu ruch zrobi za ciebie Hops, a w grze dla dwóch osób przekroczenie czasu oznacza przegraną.",
          ],
        },
        {
          type: "p",
          text: "Pełne zasady znajdziesz w poradniku [jak grać w Chińczyka](/pl/poradniki/jak-grac-w-chinczyka/), a [strategia w Chińczyka](/pl/poradniki/chinczyk-strategia/) podpowie, kiedy uciekać, kiedy czekać, a kiedy gonić.",
        },
      ],
    },
    {
      heading: "Za darmo, bez aplikacji i konta",
      blocks: [
        {
          type: "p",
          text: "Chińczyk na GameLake działa w przeglądarce, więc nie musisz niczego instalować ani płacić. Przy pierwszej grze dostajesz automatycznie nazwę gościa, np. Ripple318. Nie ma otwartego czatu, tylko sześć miłych emotek, takich jak „👋 Cześć!” i „🤝 Dobra gra!”, więc to spokojna gra dla rodzin i dzieci. Konto możesz założyć później, jeśli chcesz zachować postępy na innym urządzeniu.",
        },
      ],
    },
  ],
  faq: [
    [
      "Czy mogę zagrać w Chińczyka online ze znajomymi za darmo?",
      "Tak. Otwórz Chińczyka na GameLake, wybierz Online, potem Zagraj ze znajomym, ustaw 2, 3 lub 4 graczy i wyślij link. Jest za darmo, bez pobierania aplikacji.",
    ],
    [
      "Ilu graczy może grać w Chińczyka online?",
      "Od dwóch do czterech. Jeśli dołączy mniej znajomych, niż ustawiłeś, gospodarz może kliknąć Zacznij teraz z Hopsem, a Hops zagra za puste miejsca.",
    ],
    [
      "Czy moi znajomi muszą mieć konto?",
      "Nie. Każdy dostaje nazwę gościa automatycznie. Konto jest opcjonalne i służy do zachowania postępów na innym urządzeniu.",
    ],
    [
      "Co się stanie, jeśli ktoś wyjdzie w trakcie gry?",
      "W grze na trzy lub cztery osoby jego pionki przejmuje Hops i gra toczy się dalej. W grze dla dwóch osób wygrywa ten, kto został.",
    ],
    [
      "Czy możemy zagrać w Chińczyka na jednym telefonie?",
      "Tak. Wybierz Znajomi zamiast Online i podawajcie sobie telefon: 2–4 graczy na jednym ekranie.",
    ],
  ],
  related: ["how-to-play-ludo", "ludo-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
