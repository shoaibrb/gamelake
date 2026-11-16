import type { TranslatedArticle } from "../types";

/** A real puzzle with one solution, used for the examples. */
const PUZZLE =
  "54.263...7.1...4....2.......9..2..6.31.4.8.92.5..7..1.......8....4...2.3...794.51";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};
const empty = (r: number, c: number) => PUZZLE[r * 9 + c] === ".";

const article: TranslatedArticle = {
  source: "how-to-play-sudoku",
  slug: "sudoku-uitleg",
  game: "sudoku",
  title: "Sudoku uitleg: zo speel je Sudoku als beginner",
  seoTitle: "Sudoku leren spelen: uitleg voor beginners | GameLake",
  description:
    "De Sudoku-regels in één zin, plus twee technieken die makkelijke puzzels oplossen: scannen en singles. Met voorbeelden en tips om beter te worden.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Sudoku is een raster van 9×9 hokjes, verdeeld in negen blokken van 3×3. Vul de lege hokjes zo in dat **elke rij, elke kolom en elk blok van 3×3 de cijfers 1 tot en met 9 precies één keer bevat**. Je hoeft niet te rekenen en niet te gokken: elk cijfer is af te leiden uit de cijfers die er al staan, te beginnen bij de rijen, kolommen en blokken die het meest gevuld zijn.",
  sections: [
    {
      heading: "De regels van Sudoku",
      blocks: [
        {
          type: "p",
          text: "Meer regels zijn er niet. Een paar woorden die je in elke uitleg tegenkomt:",
        },
        {
          type: "table",
          head: ["Woord", "Betekenis"],
          rows: [
            ["Hokje", "Eén vakje van het raster. Er zijn er 81."],
            ["Rij / kolom", "Een horizontale / verticale lijn van 9 hokjes."],
            ["Blok", "Een van de negen blokken van 3×3, afgebakend met dikkere lijnen."],
            [
              "Voorgedrukte cijfers",
              "De cijfers die al bij de start staan. Die kun je niet veranderen.",
            ],
            [
              "Kandidaten (notities)",
              "Kleine potloodcijfertjes voor de cijfers die een hokje nog kan zijn.",
            ],
          ],
        },
        {
          type: "p",
          text: "Een goede Sudoku heeft **precies één oplossing**, en daarom hoef je nooit te gokken. De cijfers zijn gewoon symbolen: je zou ook met negen letters of kleuren kunnen spelen en er zou niets veranderen.",
        },
        {
          type: "diagram",
          diagram: { kind: "sudoku", grid: PUZZLE },
          alt: "Een Sudoku-puzzel van 9×9 met 30 voorgedrukte cijfers. Dikkere lijnen verdelen hem in negen blokken van 3×3.",
          caption:
            "De voorbeeldpuzzel uit deze uitleg. In elke rij, kolom en elk blok moeten uiteindelijk de cijfers 1 tot en met 9 één keer staan.",
        },
      ],
    },
    {
      heading: "Techniek 1: scan een blok op één cijfer",
      blocks: [
        {
          type: "p",
          text: "Met deze techniek los je de meeste makkelijke puzzels op. Je noemt het **scannen** (of kruisen). Kies een cijfer en een blok waar dat cijfer nog niet in staat. Kijk dan langs de rijen en kolommen die door het blok lopen: overal waar dat cijfer al staat, valt de hele lijn af. Blijft er in het blok nog maar één leeg hokje over, dan hoort het cijfer daar.",
        },
        {
          type: "p",
          text: "Neem het middelste blok bovenaan en het cijfer 7. In rij 2 staat al een 7 (uiterst links), dus de 7 kan niet in die rij van het blok. In de middelste kolom staat verderop een 7, en onderaan de linkerkolom van het blok staat er nog een. Daarmee vallen alle lege hokjes af, op één na.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells((r, c) => r < 3 && c >= 3 && c < 6 && empty(r, c)),
            lines: [
              ["1,0", "1,5"],
              ["5,4", "2,4"],
              ["8,3", "2,3"],
            ],
            highlight: ["2,5"],
            answer: { "2,5": "7" },
          },
          alt: "Het middelste blok bovenaan is gearceerd. Lijnen vanaf de zevens in rij 2, kolom 5 en kolom 4 sluiten alle lege hokjes van dat blok uit, behalve het hokje rechtsonder, waar een groene 7 staat.",
          caption:
            "Scannen op 7 in het middelste blok bovenaan: drie bestaande zevens (stippellijnen) laten één hokje over, dus daar komt de 7.",
        },
        {
          type: "tip",
          text: "Loop de cijfers op volgorde af, van 1 tot 9, en scan bij elk cijfer alle blokken. Doe het daarna nog een keer: elk cijfer dat je invult, kan weer een nieuw cijfer ontgrendelen.",
        },
      ],
    },
    {
      heading: "Techniek 2: het enige cijfer dat nog past in een hokje",
      blocks: [
        {
          type: "p",
          text: "Soms is het makkelijker om bij een hokje te beginnen in plaats van bij een cijfer. Kijk naar alles wat in de rij, de kolom en het blok van dat hokje staat. Zie je daar al acht verschillende cijfers, dan is het negende het enige dat past. Dit heet een **naakte single**.",
        },
        {
          type: "p",
          text: "Het middelste hokje van de puzzel is een mooi voorbeeld. In de rij staan 1, 2, 3, 4, 8 en 9. De kolom voegt 6 en 7 toe. Alleen de 5 ontbreekt, dus het middelste hokje is een 5.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "De rij, kolom en het blok van het middelste hokje zijn gearceerd. Samen bevatten ze elk cijfer behalve 5, dus in het midden komt een groene 5.",
          caption:
            "Het middelste hokje ziet 1, 2, 3, 4, 6, 7, 8 en 9 in zijn rij, kolom en blok. Alleen de 5 past er nog.",
        },
      ],
    },
    {
      heading: "Techniek 3: wat ontbreekt er in een rij?",
      blocks: [
        {
          type: "p",
          text: "Als een rij, kolom of blok nog maar een paar lege hokjes heeft, schrijf je op wat er ontbreekt en check je elk hokje. In de bovenste rij van het voorbeeld ontbreken de cijfers 1, 7, 8 en 9. Noteer in potlood wat elk leeg hokje kan zijn, en je ziet dat **de 1 in maar één van de hokjes past**. Daar komt hij dus, ook al kan dat hokje nog andere cijfers zijn. Dit heet een **verborgen single**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: { "0,2": "89", "0,6": "179", "0,7": "78", "0,8": "789" },
            highlight: ["0,6"],
          },
          alt: "De bovenste rij van de puzzel met kandidaten in potlood: 8 of 9 in het derde hokje, 1, 7 of 9 in het zevende, 7 of 8 in het achtste en 7, 8 of 9 in het laatste. Alleen het zevende hokje kan een 1 bevatten.",
          caption:
            "De bovenste rij heeft 1, 7, 8 en 9 nodig. Alleen het gemarkeerde hokje kan de 1 krijgen.",
        },
      ],
    },
    {
      heading: "Een stappenplan voor beginners",
      blocks: [
        {
          type: "ol",
          items: [
            "**Begin waar het het drukst is.** Zoek de rij, kolom of het blok met de meeste voorgedrukte cijfers. Minder lege hokjes betekent minder mogelijkheden.",
            "**Scan de cijfers 1 tot 9** in alle negen blokken (techniek 1). Vul elk cijfer in waar je zeker van bent.",
            "**Check bijna volle lijnen.** Schrijf bij elke rij, kolom of elk blok met twee of drie lege hokjes op wat er ontbreekt (techniek 3).",
            "**Check losse hokjes** in drukke gebieden (techniek 2).",
            "**Herhaal.** Elk cijfer dat je invult geeft nieuwe informatie, dus ga nog een keer rond.",
            "**Kom je niet meer verder?** Noteer dan kandidaten en zoek naar paren. Daar gaat [wat te doen als je vastzit](/guides/sudoku-when-stuck/) verder.",
          ],
        },
      ],
    },
    {
      heading: "Zo word je beter in Sudoku",
      blocks: [
        {
          type: "ul",
          items: [
            "**Gok nooit.** Kun je een cijfer niet bewijzen, laat het hokje dan leeg. Een gok die fout blijkt, kan de rest van het raster verpesten zonder dat je het doorhebt.",
            "**Gebruik notities bij moeilijkere puzzels,** maar pas als de makkelijke cijfers erin staan. Te vroeg bij elk hokje noteren is traag en verbergt de voor de hand liggende zetten.",
            "**Houd je notities netjes.** Haal elke keer dat je een cijfer invult dat cijfer weg uit de notities in zijn rij, kolom en blok.",
            "**Speel elke dag een beetje.** Een dagelijkse puzzel is een fijne gewoonte: de Dagelijkse Sudoku van GameLake is voor iedereen hetzelfde, met een reeks die groeit voor elke dag dat je hem oplost.",
            "**Ga een niveau omhoog als Makkelijk snel gaat.** Op GameLake los je Makkelijk op met singles, heb je bij Gemiddeld paren nodig en bij Moeilijk technieken met vakken en lijnen. Zo leer je op elk niveau een nieuw idee.",
            "**Gebruik hints om te leren, niet om te finishen.** De Hints van GameLake leggen de volgende logische stap uit in plaats van zomaar een cijfer in te vullen.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Wat zijn de basisregels van Sudoku?",
      "Vul het raster van 9×9 zo in dat elke rij, elke kolom en elk blok van 3×3 de cijfers 1 tot en met 9 precies één keer bevat.",
    ],
    [
      "Moet je goed zijn in rekenen om Sudoku te kunnen?",
      "Nee. Bij Sudoku zijn cijfers alleen symbolen. Je hoeft niets op te tellen; het is pure logica.",
    ],
    [
      "Waar begin je als beginner bij Sudoku?",
      "Bij de rij, kolom of het blok dat het meest gevuld is. Scan elk cijfer van 1 tot 9 over de blokken en vul in wat maar op één plek kan.",
    ],
    [
      "Hoeveel cijfers heb je nodig om een Sudoku één oplossing te geven?",
      "Minstens 17 voorgedrukte cijfers. Een computeronderzoek dat in 2012 werd afgerond, bewees dat geen enkele standaard Sudoku met 16 of minder voorgedrukte cijfers een unieke oplossing heeft. De meeste puzzels die je tegenkomt hebben er een flink aantal meer.",
    ],
    [
      "Mag je gokken bij Sudoku?",
      "Probeer het niet te doen. Een goed gemaakte Sudoku kun je altijd met logica oplossen, en een verkeerde gok kan het raster bederven. Op GameLake kost een fout cijfer ook nog eens een van je drie levens.",
    ],
  ],
  related: [
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
    "how-to-solve-nonograms",
  ],
};

export default article;
