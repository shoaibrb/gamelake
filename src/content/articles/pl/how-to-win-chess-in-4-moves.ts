import type { TranslatedArticle } from "../types";
import { START_POSITION } from "./how-to-set-up-a-chess-board";

/** Replace pieces in the start position: moves like ["Pe2", "Pe4"]. */
function after(moves: [string, string][], removed: string[] = []) {
  let pos = START_POSITION.filter((p) => !removed.includes(p));
  for (const [from, to] of moves) pos = pos.map((p) => (p === from ? to : p));
  return pos;
}

const afterQh5 = after([
  ["Pe2", "Pe4"],
  ["pe7", "pe5"],
  ["Bf1", "Bc4"],
  ["nb8", "nc6"],
  ["Qd1", "Qh5"],
]);

const mate = after(
  [
    ["Pe2", "Pe4"],
    ["pe7", "pe5"],
    ["Bf1", "Bc4"],
    ["nb8", "nc6"],
    ["Qd1", "Qf7"],
    ["ng8", "nf6"],
  ],
  ["pf7"],
);

const defended = after([
  ["Pe2", "Pe4"],
  ["pe7", "pe5"],
  ["Bf1", "Bc4"],
  ["nb8", "nc6"],
  ["Qd1", "Qh5"],
  ["pg7", "pg6"],
]);

const article: TranslatedArticle = {
  source: "how-to-win-chess-in-4-moves",
  slug: "mat-w-4-ruchach",
  game: "chess",
  title: "Mat w 4 ruchach: jak go dać i jak się przed nim obronić",
  seoTitle: "Mat w 4 ruchach w szachach: mat szewski | GameLake",
  description:
    "Mat szewski krok po kroku: cztery ruchy, dlaczego f7 to słaby punkt, jak obronić się jednym ruchem i co naprawdę wygrywa partie szachowe.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Mat w 4 ruchach to **mat szewski**: 1. e4 e5 2. Gc4 Sc6 3. Hh5 Sf6?? 4. Hxf7#. Hetman i goniec białych atakują pole f7, które broni tylko czarny król. Pułapka działa tylko wtedy, gdy przeciwnik zlekceważy zagrożenie. Obrona wymaga jednego ruchu, na przykład 3...g6 albo 3...He7.",
  sections: [
    {
      heading: "Cztery ruchy krok po kroku",
      blocks: [
        {
          type: "p",
          text: 'Ruchy w szachach zapisuje się literą figury (K król, H hetman, W wieża, G goniec, S skoczek, pionek bez litery) i polem, na które idzie. „x” oznacza bicie, a „#” mata. Jeśli to dla ciebie nowość, nazwy pól znajdziesz w poradniku [jak ustawić szachownicę](/pl/poradniki/jak-ustawic-szachownice/). W wersji angielskiej ten mat nazywa się Scholar\'s Mate.',
        },
        {
          type: "ol",
          items: [
            "**1. e4 e5.** Obie strony wysuwają pionek królewski o dwa pola. Otwiera to przekątną dla gońca białych i drogę dla hetmana.",
            "**2. Gc4 Sc6.** Goniec białych staje na c4 i celuje prosto w f7. Czarne wyprowadzają skoczka.",
            "**3. Hh5 Sf6??** Hetman białych wychodzi na h5. Teraz hetman i goniec atakują f7, a hetman patrzy też na pionek e5. Czarne atakują hetmana skoczkiem, ale to nie broni f7. To błąd, który przegrywa partię.",
            "**4. Hxf7#.** Hetman bije pionek f7 z szachem. Chroni go goniec z c4, więc król nie może go zbić, a nie ma też bezpiecznego pola. Mat.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: afterQh5,
            arrows: [
              ["h5", "f7"],
              ["c4", "f7"],
            ],
            captures: ["f7"],
          },
          alt: "Pozycja po 1. e4 e5 2. Gc4 Sc6 3. Hh5. Strzałki pokazują, że biały hetman z h5 i biały goniec z c4 atakują czarny pionek na f7.",
          caption:
            "Po 3. Hh5: hetman i goniec atakują f7 (zakreślone). Czarne muszą się teraz bronić.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: mate, highlight: ["f7", "e8"] },
          alt: "Pozycja końcowa maty szewskiego. Biały hetman na f7, chroniony przez gońca z c4, szachuje czarnego króla na e8. Król nie może zbić hetmana ani uciec na bezpieczne pole: mat.",
          caption:
            "4. Hxf7#. Król nie może zbić hetmana (chroni go goniec z c4), a pola d7, d8 i f8 zajmują własne figury czarnych.",
        },
      ],
    },
    {
      heading: "Dlaczego celem jest f7",
      blocks: [
        {
          type: "p",
          text: "Na początku partii pionek na f7 (u białych f2) to najsłabszy punkt pozycji. Każdy inny pionek w drugim rzędzie ma obrońcę poza królem, ale f7 broni **wyłącznie król**. Dwóch atakujących na jednego obrońcę oznacza, że pionek padnie. A gdy pada z szachem tuż przy królu, często nie ma ucieczki, bo król jest zablokowany własnymi figurami.",
        },
        {
          type: "p",
          text: "Ten sam pomysł pojawia się z hetmanem na f3 zamiast h5 (1. e4 e5 2. Gc4 Gc5 3. Hf3, z groźbą Hxf7#). Odpowiedź jest taka sama: osłonić f7 lub zablokować linię, na przykład 3...Sf6.",
        },
      ],
    },
    {
      heading: "Jak obronić się przed matem w 4 ruchach",
      blocks: [
        {
          type: "p",
          text: "Obrona jest łatwa, gdy tylko o niej pomyślisz. Po 1. e4 e5 2. Gc4 Sc6 3. Hh5 czarne są bezpieczne po każdym z tych ruchów:",
        },
        {
          type: "ul",
          items: [
            "**3...g6.** Pionek zasłania hetmanowi przekątną do f7 i atakuje hetmana, który musi znów się ruszyć. Jeśli pójdzie na f3, by ponowić groźbę, 4...Sf6 blokuje również tę linię.",
            "**3...He7.** Hetman broni jednocześnie f7 i pionka e5. To solidne rozwiązanie, choć na jakiś czas blokuje gońca f8.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: defended,
            highlight: ["g6"],
            captures: ["h5"],
          },
          alt: "Pozycja po 3...g6. Czarny pionek na g6 zasłania drogę hetmana do f7 i atakuje białego hetmana na h5.",
          caption:
            "3...g6 zamyka przekątną h5-f7 i atakuje hetmana (zakreślony). Białe muszą stracić kolejny ruch na jego ratowanie.",
        },
        {
          type: "tip",
          text: "Uważaj z 3...g6, gdy pionek e5 jest niebroniony (na przykład po 2...Gc5 zamiast 2...Sc6). Wtedy Hxe5+ wygrywa pionka z szachem i atakuje wieżę na h8. Ze skoczkiem na c6, który broni e5, ruch g6 jest bezpieczny.",
        },
        {
          type: "p",
          text: "Ogólny nawyk, który chroni przed tą i wieloma innymi pułapkami: **po każdym ruchu przeciwnika zapytaj, co on atakuje.** Gdy hetman i goniec ustawiają się na jednym polu przy twoim królu, policz atakujących i obrońców, zanim zrobisz cokolwiek innego.",
        },
      ],
    },
    {
      heading: "Czy mat szewski to dobry sposób na wygraną?",
      blocks: [
        {
          type: "p",
          text: "Z zupełnymi początkującymi działa zaskakująco często, dlatego warto go znać. Z kimś, kto broni się poprawnie, obraca się przeciwko tobie: wcześnie wyprowadzony hetman jest ścigany, a czarne rozwijają figury z tempem, więc białe zostają w tyle z rozwojem. Traktuj go jako lekcję tego, czego trzeba pilnować, a nie jako główny plan.",
        },
        {
          type: "p",
          text: "Dla porządku: najszybszy możliwy mat w szachach to **mat błazna**, w dwóch ruchach: 1. f3 e5 2. g4 Hh4#. Zdarza się tylko wtedy, gdy białe osłabią przekątną króla dwoma kiepskimi ruchami pionkami.",
        },
      ],
    },
    {
      heading: "Co naprawdę wygrywa partie szachowe",
      blocks: [
        {
          type: "p",
          text: "Szybkie maty są fajne, ale większość partii początkujących rozstrzygają prostsze rzeczy:",
        },
        {
          type: "ol",
          items: [
            "**Nie oddawaj figur za darmo.** Przed każdym ruchem sprawdź, czy figurę, którą ruszasz, albo figurę przez nią chronioną, można zbić bez strat.",
            "**Szukaj szachów, bić i groźb** dla obu stron, w każdym ruchu.",
            "**Kontroluj centrum** pionkami na e4/d4 (e5/d5 dla czarnych) i szybko wyprowadzaj skoczki oraz gońce.",
            "**Roszuj wcześnie**, żeby wyprowadzić króla ze środka (zobacz [roszada, bicie w przelocie i pat](/pl/poradniki/roszada-bicie-w-przelocie-pat/)).",
            "**Wymieniaj, gdy masz przewagę.** Jeśli masz więcej materiału, wymiany podkreślają twoją przewagę, a końcówka robi się łatwiejsza do wygrania.",
          ],
        },
        {
          type: "p",
          text: "Możesz wypróbować mata szewskiego z Hopsem na poziomie Łatwym, a potem zobaczyć, jak karzą go boty na Średnim i Trudnym. Cofanie ruchu jest dostępne na Łatwym i Średnim, więc możesz też wrócić i przećwiczyć obronę.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak nazywa się mat w 4 ruchach?",
      "Mat szewski. Ruchy to 1. e4 e5 2. Gc4 Sc6 3. Hh5 Sf6 4. Hxf7#, gdzie hetman i goniec atakują pole f7.",
    ],
    [
      "Jak obronić się przed matem szewskim?",
      "Obroń f7 lub zablokuj atak, zanim hetman zbije pionka. Po 3. Hh5 zarówno 3...g6, jak i 3...He7 powstrzymują mata.",
    ],
    [
      "Jaki jest najszybszy mat w szachach?",
      "Mat błazna, w dwóch ruchach: 1. f3 e5 2. g4 Hh4#. Wymaga, żeby białe wykonały dwa osłabiające ruchy pionkami.",
    ],
    [
      "Czy mat szewski działa na dobrych graczy?",
      "Nie. Gracz, który zauważy groźbę, broni się jednym ruchem, a wczesna wycieczka hetmana kosztuje białe czas.",
    ],
    [
      "Czy czarne też mogą dać mata szewskiego?",
      "Tak, ten sam pomysł działa na pole f2, jeśli białe go zlekceważą. Czarne są jednak o ruch w tyle, więc obrona jest jeszcze łatwiejsza.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-set-up-a-chess-board",
  ],
};

export default article;
