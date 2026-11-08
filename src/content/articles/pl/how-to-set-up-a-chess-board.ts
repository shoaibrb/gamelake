import type { TranslatedArticle } from "../types";

export const START_POSITION = [
  "Ra1",
  "Nb1",
  "Bc1",
  "Qd1",
  "Ke1",
  "Bf1",
  "Ng1",
  "Rh1",
  ..."abcdefgh".split("").map((f) => `P${f}2`),
  "ra8",
  "nb8",
  "bc8",
  "qd8",
  "ke8",
  "bf8",
  "ng8",
  "rh8",
  ..."abcdefgh".split("").map((f) => `p${f}7`),
];

const article: TranslatedArticle = {
  source: "how-to-set-up-a-chess-board",
  slug: "jak-ustawic-szachownice",
  game: "chess",
  title: "Jak ustawić szachownicę: ustawienie początkowe z diagramami",
  seoTitle: "Jak ustawić szachownicę krok po kroku | GameLake",
  description:
    "Obróć planszę jasnym polem w prawym rogu, wieże w narożnikach, hetman na swoim kolorze. Do tego: kto zaczyna i ile jest pól na szachownicy.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Ustaw planszę tak, żeby każdy z graczy miał **jasne pole w prawym dolnym rogu**. Drugi rząd zapełnij pionkami. W pierwszym rzędzie postaw wieże w narożnikach, obok skoczki, potem gońce, a **hetmana na polu własnego koloru** (biały hetman na jasnym, czarny na ciemnym). Ostatnie pole zajmuje król. Zawsze zaczynają białe.",
  sections: [
    {
      heading: "Krok 1: Obróć szachownicę we właściwą stronę",
      blocks: [
        {
          type: "p",
          text: "Szachownica ma 8 rzędów i 8 kolumn na przemian jasnych i ciemnych pól. Zanim postawisz figury, obróć ją tak, żeby każdy gracz miał **jasne pole w prawym rogu** po swojej stronie. Łatwo to zapamiętać: „jasne po prawej”. Po angielsku szachownica to chess board, ale w polskich szachach mówimy po prostu o szachownicy.",
        },
        {
          type: "p",
          text: "To najczęstszy błąd przy ustawianiu i naprawdę ma znaczenie: przy obróconej planszy król i hetman lądują na złych polach, a każde debiutowe ustawienie, które poznasz, będzie wyglądać dziwnie.",
        },
      ],
    },
    {
      heading: "Krok 2: Ustaw pionki",
      blocks: [
        {
          type: "p",
          text: "Każdy gracz ma osiem pionków. Stawiasz je w drugim rzędzie od swojej strony: **drugi rząd** dla białych i siódmy rząd dla czarnych (licząc od strony białych). Pionki tworzą mur przed ważniejszymi figurami.",
        },
      ],
    },
    {
      heading: "Krok 3: Ustaw pierwszy rząd figur",
      blocks: [
        {
          type: "p",
          text: "Pierwszy rząd jest taki sam dla obu graczy. Zaczynasz od narożników i idziesz do środka:",
        },
        {
          type: "ol",
          items: [
            "**Wieże** stawiasz w obu narożnikach.",
            "**Skoczki** (konie) stawiasz obok wież.",
            "**Gońce** stawiasz obok skoczków. Jeden stanie na jasnym, drugi na ciemnym polu.",
            "**Hetman** (królowa) staje na jednym z dwóch środkowych pól: tym, które pasuje do jego koloru. Biały hetman zaczyna na polu jasnym, czarny na ciemnym. Zapamiętaj: „hetman na swoim kolorze”.",
            "**Król** zajmuje ostatnie wolne pole, obok hetmana.",
          ],
        },
        {
          type: "p",
          text: "Jeśli wszystko zrobisz dobrze, oba króle staną naprzeciw siebie w jednej kolumnie, tak samo jak oba hetmany.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: START_POSITION },
          alt: "Ustawienie początkowe w szachach. Białe w rzędach 1 i 2: wieże a1 i h1, skoczki b1 i g1, gońce c1 i f1, hetman d1, król e1, pionki w rzędzie 2. Czarne ustawione symetrycznie w rzędach 8 i 7, z hetmanem na d8 i królem na e8.",
          caption:
            "Pozycja początkowa. Biały hetman stoi na d1 (jasne pole), czarny na d8 (ciemne pole). Króle stoją naprzeciw siebie w kolumnie e.",
        },
      ],
    },
    {
      heading: "Gdzie zaczyna każda figura (ściąga)",
      blocks: [
        {
          type: "p",
          text: "Szachiści nazywają pola literą kolumny (od a do h, licząc od lewej strony białych) i cyfrą rzędu (od 1 do 8, od strony białych). W tym zapisie ustawienie wygląda tak:",
        },
        {
          type: "table",
          head: ["Figura", "Ile u gracza", "Białe zaczynają na", "Czarne zaczynają na"],
          rows: [
            ["Król", "1", "e1", "e8"],
            ["Hetman", "1", "d1", "d8"],
            ["Wieże", "2", "a1, h1", "a8, h8"],
            ["Gońce", "2", "c1, f1", "c8, f8"],
            ["Skoczki", "2", "b1, g1", "b8, g8"],
            ["Pionki", "8", "od a2 do h2", "od a7 do h7"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ra1", "Nb1", "Bc1", "Qd1", "Ke1", "Bf1", "Ng1", "Rh1"],
            ranks: [1],
            highlight: ["d1", "h1"],
          },
          alt: "Pierwszy rząd białych od a1 do h1: wieża, skoczek, goniec, hetman, król, goniec, skoczek, wieża. Pole hetmana d1 i narożnik h1 są zaznaczone, oba to jasne pola.",
          caption:
            "Pierwszy rząd białych. Dwie rzeczy do sprawdzenia: h1 (prawy narożnik) jest jasne, a hetman stoi na jasnym polu.",
        },
      ],
    },
    {
      heading: "Kto zaczyna w szachach?",
      blocks: [
        {
          type: "p",
          text: "**Zawsze zaczynają białe.** Potem gracze wykonują ruchy na zmianę, po jednym. W grze towarzyskiej możesz rzucić monetą albo schować w dłoniach po jednym pionku, żeby wylosować, kto gra białymi, a w następnej partii zamienić się kolorami. W turniejach decydują organizatorzy i starają się, żeby każdy zagrał podobną liczbę partii białymi.",
        },
        {
          type: "p",
          text: "Pierwszy ruch to niewielka przewaga, dlatego w serii partii gracze zmieniają kolory.",
        },
      ],
    },
    {
      heading: "Ile jest pól i figur?",
      blocks: [
        {
          type: "ul",
          items: [
            "**64 pola:** 8 rzędów po 8, w tym 32 jasne i 32 ciemne.",
            "**32 figury:** po 16 dla każdego gracza, czyli 1 król, 1 hetman, 2 wieże, 2 gońce, 2 skoczki i 8 pionków.",
            "**204 kwadraty** to odpowiedź na wersję zagadkową pytania. Jeśli policzysz wszystkie kwadraty każdej wielkości, jakie da się znaleźć na szachownicy (64 o rozmiarze 1×1, 49 o rozmiarze 2×2 i tak dalej, aż do jednego 8×8), wyjdzie 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204.",
          ],
        },
      ],
    },
    {
      heading: "Szybka lista kontrolna",
      blocks: [
        {
          type: "ul",
          items: [
            "Jasne pole w twoim prawym rogu.",
            "Pionki w drugim rzędzie.",
            "Wieża, skoczek, goniec od każdego narożnika do środka.",
            "Hetman na swoim kolorze, król obok niego.",
            "Król naprzeciw króla, hetman naprzeciw hetmana.",
            "Pierwszy ruch mają białe.",
          ],
        },
        {
          type: "p",
          text: "Kiedy figury już stoją na miejscu, czas nauczyć się, [jak poruszają się figury szachowe](/pl/poradniki/jak-poruszaja-sie-figury-szachowe/). Jeśli chcesz po prostu zagrać, GameLake ustawia planszę za ciebie: możesz zacząć partię z żółwiem Hopsem na poziomie łatwym, średnim lub trudnym albo zagrać ze znajomym na jednym ekranie.",
        },
      ],
    },
  ],
  faq: [
    [
      "Jak ustawić szachownicę, żeby była dobrze obrócona?",
      "Obróć ją tak, żeby każdy gracz miał jasne pole w prawym dolnym rogu. Zasada jest prosta: „jasne po prawej”.",
    ],
    [
      "Czy hetman stoi po lewej, czy po prawej stronie króla?",
      "To zależy od koloru. Hetman zawsze zaczyna na polu własnego koloru: biały na jasnym polu d1, po lewej stronie króla z perspektywy białych; czarny na ciemnym polu d8, po prawej stronie króla z perspektywy czarnych.",
    ],
    [
      "Kto zaczyna w szachach, białe czy czarne?",
      "Zawsze zaczynają białe. Gracze zwykle zamieniają się kolorami po każdej partii.",
    ],
    [
      "Ile pól ma szachownica?",
      "64 pola, 32 jasne i 32 ciemne. Jeśli liczyć kwadraty każdej wielkości (2×2, 3×3 i tak dalej), jest ich 204.",
    ],
    [
      "Ile figur jest w szachach?",
      "W sumie 32, po 16 na gracza: 8 pionków, 2 wieże, 2 skoczki, 2 gońce, 1 hetman i 1 król.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
