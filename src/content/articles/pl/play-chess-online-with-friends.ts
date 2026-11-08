import type { TranslatedArticle, ChessDiagram } from "../types";
import { START_POSITION } from "./how-to-set-up-a-chess-board";

/** The starting position, with the white king and queen picked out. */
export const CHESS_START: ChessDiagram = { kind: "chess", position: START_POSITION, highlight: ["d1", "e1"] };

/** After 1. e4 e5 2. Nf3 Nc6 3. Bc4: develop pieces toward the centre. */
export const CHESS_OPENING: ChessDiagram = {
  kind: "chess",
  position: START_POSITION.map((p) =>
    p === "Pe2" ? "Pe4" : p === "pe7" ? "pe5" : p === "Ng1" ? "Nf3" : p === "nb8" ? "nc6" : p === "Bf1" ? "Bc4" : p,
  ),
  highlight: ["e4", "f3", "c4"],
  arrows: [["c4", "f7"]],
};

const article: TranslatedArticle = {
  source: "play-chess-online-with-friends",
  slug: "szachy-online-ze-znajomym",
  game: "chess",
  title: "Jak zagrać w szachy online ze znajomym",
  seoTitle: "Szachy online ze znajomym: jak zagrać | GameLake",
  description:
    "Zagraj w szachy online ze znajomym za darmo: wyślij link, graj z zegarem 10 + 5 i zamieniajcie się kolorami co partię. Bez konta i bez pobierania.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Żeby zagrać w szachy online ze znajomym, otwórz [Szachy](/pl/gry/szachy/) na GameLake, kliknij **Online**, wybierz **Zagraj ze znajomym** i wyślij mu link. Partia zaczyna się, gdy tylko go otworzy. Każdy z was ma zegar na **10 minut**, który dodaje 5 sekund po każdym ruchu, kolory zamieniają się co partię, a wszystkich zasad (roszady, bicia w przelocie, promocji) pilnuje za was gra. Możecie też zaproponować remis albo się poddać. Jest za darmo i żadne z was nie potrzebuje konta.",
  sections: [
    {
      heading: "Zaproś znajomego krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "Otwórz [Szachy](/pl/gry/szachy/) i kliknij **Online** obok opcji Łatwy, Średni, Trudny i 2 graczy.",
            "Wybierz **Zagraj ze znajomym**. GameLake otworzy prywatny stolik i pokaże link.",
            "Kliknij **Udostępnij**, żeby wysłać go przez dowolny komunikator, albo **Kopiuj link**. W podglądzie zobaczysz coś w stylu „Comet562 zaprasza cię do gry w szachy”.",
            "Twój znajomy klika w link i trafia do waszego stolika w przeglądarce, na telefonie albo komputerze.",
            "Partia rusza od razu. Hops mówi ci, jakim kolorem grasz w tej partii, a szachownica obraca się tak, że twoje bierki są zawsze na dole.",
          ],
        },
        {
          type: "diagram",
          diagram: CHESS_START,
          alt: "Szachownica w ustawieniu początkowym, z zaznaczonym białym hetmanem na d1 i białym królem na e1.",
          caption: "Standardowy start: hetman na swoim kolorze (d1), obok niego król. Białe zaczynają.",
        },
      ],
    },
    {
      heading: "Jak działają szachy online",
      blocks: [
        {
          type: "table",
          head: ["", "Szachy online"],
          rows: [
            ["Zegar", "Po 10 minut dla każdego, plus 5 sekund za każdy ruch (10 + 5)"],
            ["Koniec czasu", "Partię wygrywa przeciwnik"],
            ["Kolory", "Zamieniają się co partię, więc rewanże są uczciwe"],
            ["Zasady", "Pełne zasady: roszada, bicie w przelocie, promocja, pat"],
            ["Remisy", "Pat, trzykrotne powtórzenie pozycji, zasada 50 posunięć, brak materiału do mata"],
            ["Remis / Poddanie się", "Przeciwnik przyjmuje lub odrzuca remis; poddanie się wymaga drugiego kliknięcia"],
            ["Utrata połączenia", "30 sekund na powrót"],
            ["Po partii", "Oboje klikacie Rewanż; stolik liczy punkty. Analiza partii ocenia każdy ruch"],
          ],
          caption: "To zegar na całą partię z bonusem: po 10 minut dla każdego, plus 5 sekund po każdym ruchu. Zegary ruszają po pierwszych ruchach obu graczy.",
        },
        {
          type: "p",
          text: "Nie masz teraz nikogo do gry? **Szybka gra** połączy cię z kolejną osobą, która szuka partii szachów. Jeśli przez **20 sekund** nikt się nie pojawi, miejsce zajmie żółw Hops, który sam odpowiada na propozycje remisu. Wygrane z prawdziwymi osobami trafiają na zakładkę **Online** rankingu pod szachownicą.",
        },
        {
          type: "tip",
          text: "Siedzicie przy jednym stole? Wybierz **2 graczy**: gracie na jednej szachownicy na jednym ekranie, a zegar jest opcjonalny (kliknij przycisk zegara na pasku gracza).",
        },
      ],
    },
    {
      heading: "Przyjazne otwarcie na początek",
      blocks: [
        {
          type: "p",
          text: "Jeśli ty i twój znajomy dopiero się uczycie, te pierwsze ruchy szybko wyprowadzają bierki i trudno w nich coś zepsuć: pionek na środek, skoczek w stronę centrum, a potem goniec, który celuje w słaby punkt f7.",
        },
        {
          type: "diagram",
          diagram: CHESS_OPENING,
          alt: "Szachownica po ruchach 1. e4 e5 2. Sf3 Sc6 3. Gc4. Zaznaczone są biały pionek na e4, skoczek na f3 i goniec na c4, ze strzałką od gońca na c4 do czarnego pionka na f7.",
          caption: "Po 1. e4 e5 2. Sf3 Sc6 3. Gc4: pionek, skoczek i goniec wyprowadzone, a goniec patrzy na f7.",
        },
        {
          type: "p",
          text: "Uważaj na czteroruchową pułapkę na f7 w [macie szewskim](/pl/poradniki/mat-w-4-ruchach/), a jeśli ktoś przy stole potrzebuje przypomnienia, zajrzyj do artykułu [jak chodzą bierki szachowe](/pl/poradniki/jak-poruszaja-sie-figury-szachowe/).",
        },
      ],
    },
    {
      heading: "Za darmo, bez konta i bezpiecznie dla dzieci",
      blocks: [
        {
          type: "p",
          text: "Szachy online na GameLake są darmowe i bez rejestracji: każdy gracz dostaje automatycznie nazwę gościa przy pierwszej grze. Nie ma otwartego czatu, tylko sześć przyjaznych emotek, takich jak „👋 Cześć!”, „👍 Ładny ruch!” i „🤝 Dobra gra!”, więc to bezpieczny sposób, żeby dziecko zagrało z babcią, dziadkiem albo kolegą ze szkoły. Konto możesz założyć później, żeby zachować postępy na innym urządzeniu.",
        },
      ],
    },
  ],
  faq: [
    [
      "Czy mogę zagrać w szachy online ze znajomym za darmo?",
      "Tak. Otwórz Szachy na GameLake, wybierz Online, potem Zagraj ze znajomym i wyślij link. Partia zaczyna się, gdy znajomy go otworzy.",
    ],
    [
      "Czy potrzebujemy konta?",
      "Nie. GameLake automatycznie nadaje każdemu graczowi nazwę gościa. Konto możesz założyć później, jeśli chcesz zachować postępy na innym urządzeniu.",
    ],
    [
      "Ile mam czasu na grę?",
      "Po 10 minut dla każdego, plus 5 sekund po każdym ruchu (10 + 5). Zegary ruszają po pierwszych ruchach obu graczy; jeśli twój się skończy, partię wygrywa przeciwnik.",
    ],
    [
      "Kto gra białymi?",
      "Kolory zamieniają się co partię. Hops mówi ci na początku, czy grasz białymi, czy czarnymi, a białe zawsze zaczynają.",
    ],
    [
      "Czy mogę cofnąć ruch w grze online?",
      "Nie. Cofanie ruchu jest dostępne tylko w grze z Hopsem na poziomach Łatwy i Średni. W grze z drugą osobą każdy ruch jest ostateczny, ale możecie zaproponować remis albo się poddać.",
    ],
  ],
  related: ["how-chess-pieces-move", "how-to-set-up-a-chess-board", "how-to-win-chess-in-4-moves"],
};

export default article;
