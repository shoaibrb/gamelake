import type { TranslatedArticle } from "../types";

const pad = (rows: string[]) => rows.join("").padEnd(81, ".");

const article: TranslatedArticle = {
  source: "sudoku-when-stuck",
  slug: "sudoku-tips",
  game: "sudoku",
  title: "Vast in een sudoku? 6 technieken om verder te komen",
  seoTitle: "Sudoku oplossen als je vastzit: 6 technieken | GameLake",
  description:
    "Vast in een gemiddelde of moeilijke sudoku? Scan op singles, noteer kandidaten en gebruik naakte paren, verborgen paren en wijzende paren.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Geeft je sudoku geen makkelijke cijfers meer? **Noteer dan alle kandidaten** voor de lege vakjes en zoek patronen in je notities: een **verborgen single** (een cijfer dat in een rij, kolom of blok maar in één vakje past), een **naakt paar** (twee vakjes die alleen maar dezelfde twee cijfers kunnen zijn), een **verborgen paar** of een **wijzend paar** (een cijfer dat binnen een blok maar op één lijn kan staan). Elke techniek haalt kandidaten weg, tot er één overblijft.",
  sections: [
    {
      heading: "Eerst: weet je zeker dat je vastzit?",
      blocks: [
        {
          type: "p",
          text: "Bij de meeste ‘vastzitmomenten’ heb je gewoon een makkelijke zet gemist. Doe eerst één zorgvuldige ronde voordat je naar geavanceerde technieken grijpt:",
        },
        {
          type: "ol",
          items: [
            "**Loop elk cijfer van 1 tot 9 langs** in alle negen blokken. Je slaat snel een cijfer over dat je eerder al had gecheckt, maar elk nieuw cijfer op het bord verandert de situatie.",
            "**Check rijen, kolommen en blokken met twee of drie lege vakjes.** Zet op een rijtje wat er ontbreekt en test elk vakje.",
            "**Kijk naar het cijfer dat je het vaakst hebt ingevuld.** Staan er al acht vieren op het bord, dan vind je de negende meestal snel.",
          ],
        },
        {
          type: "p",
          text: "Speel je op papier? Check dan ook op fouten: één fout cijfer eerder in de puzzel kan het hele raster onmogelijk laten lijken. Ben je nieuw met de basis (scannen en singles)? Begin dan met [hoe speel je sudoku](/guides/how-to-play-sudoku/).",
        },
      ],
    },
    {
      heading: "1. Noteer de kandidaten",
      blocks: [
        {
          type: "p",
          text: "Kandidaten (ook wel potloodnotities of notities genoemd) zijn de kleine cijfertjes die aangeven wat een leeg vakje nog kan zijn. Schrijf bij elk leeg vakje alle cijfers op die nog niet in de rij, kolom of het blok staan. Dat voelt langzaam, maar bij gemiddelde en moeilijke puzzels werkt bijna elke techniek door patronen in deze notities te spotten.",
        },
        {
          type: "ul",
          items: [
            "Schrijf de notities steeds op dezelfde plek in het vakje (1 linksboven, 9 rechtsonder), dan zie je patronen veel makkelijker.",
            "Vul je een cijfer in? Haal het dan **meteen** weg uit de notities van alle vakjes in dezelfde rij, kolom en hetzelfde blok. Verouderde notities zorgen voor de meeste fouten.",
            "Op GameLake zet je **Notities** aan om kandidaten in te vullen.",
          ],
        },
      ],
    },
    {
      heading: "2. Verborgen singles in de notities",
      blocks: [
        {
          type: "p",
          text: "Heb je je notities klaar? Zoek dan in elke rij, kolom en elk blok naar een cijfer dat in **de notities van maar één vakje** staat. Dat cijfer moet daar komen, ook als het vakje nog andere kandidaten heeft. Verborgen singles zijn zonder notities vaak onzichtbaar en met notities juist heel duidelijk.",
        },
      ],
    },
    {
      heading: "3. Naakte paren",
      blocks: [
        {
          type: "p",
          text: "Hebben twee vakjes in dezelfde rij, kolom of hetzelfde blok allebei **precies dezelfde twee kandidaten**, bijvoorbeeld 2 en 7? Dan moeten die twee cijfers in die twee vakjes staan, één per vakje. Je weet nog niet welke waar komt, maar je weet wel dat **geen enkel ander vakje in die rij een 2 of 7 kan zijn**. Streep ze overal elders in de rij door.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["1..5.8..9"]),
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: {
              "0,1": "27",
              "0,2": "27",
              "0,4": "2346",
              "0,6": "367",
              "0,7": "3467",
            },
            strike: { "0,4": "2", "0,6": "7", "0,7": "7" },
            highlight: ["0,1", "0,2"],
          },
          alt: "Een rij van een sudoku met kandidaten. Twee gemarkeerde vakjes kunnen alleen een 2 of een 7 zijn. In de andere lege vakjes van de rij zijn de 2 en de 7 doorgestreept.",
          caption:
            "De twee gemarkeerde vakjes bevatten samen de 2 en de 7, dus die twee cijfers gaan weg uit de rest van de rij (oranje doorgestreept).",
        },
        {
          type: "p",
          text: "Dezelfde logica werkt voor drie vakjes die drie kandidaten delen (een **naakt drietal**), bijvoorbeeld {3,4}, {4,7} en {3,7}: samen gebruiken ze de 3, de 4 en de 7 op.",
        },
      ],
    },
    {
      heading: "4. Verborgen paren",
      blocks: [
        {
          type: "p",
          text: "Een verborgen paar is het spiegelbeeld. Staan twee cijfers in een rij, kolom of blok in de notities van **alleen dezelfde twee vakjes**? Dan moeten die vakjes die twee cijfers bevatten, en kun je **alle andere kandidaten wissen** uit die twee vakjes.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["8.2......", ".5.......", "..9......"]),
            window: { r: 0, c: 0, h: 3, w: 3 },
            notes: {
              "0,1": "1367",
              "1,0": "347",
              "1,2": "347",
              "2,0": "347",
              "2,1": "1467",
            },
            strike: { "0,1": "37", "2,1": "47" },
            highlight: ["0,1", "2,1"],
          },
          alt: "Een blok van 3×3 met vijf lege vakjes. De cijfers 1 en 6 komen alleen voor in twee gemarkeerde vakjes, dus hun andere kandidaten (3, 7 en 4, 7) zijn doorgestreept. In elk van die vakjes blijven 1 en 6 over.",
          caption:
            "In dit blok kunnen de 1 en de 6 alleen in de twee gemarkeerde vakjes staan, dus die vakjes kunnen niets anders meer zijn.",
        },
      ],
    },
    {
      heading: "5. Wijzende paren (blok en lijn)",
      blocks: [
        {
          type: "p",
          text: "Kijk binnen één blok waar een bepaald cijfer kan staan. Liggen alle mogelijke vakjes in **dezelfde rij** (of dezelfde kolom)? Dan moet dat cijfer binnen dit blok in die rij staan, en **kan het buiten het blok nergens anders in die rij voorkomen**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["9..3..1..", ".6..8..2.", ".57...9.."]),
            window: { r: 0, c: 0, h: 3, w: 9 },
            notes: {
              "0,1": "48",
              "0,2": "248",
              "1,0": "13",
              "1,2": "13",
              "2,0": "28",
              "0,4": "456",
              "0,5": "457",
              "0,7": "458",
              "0,8": "5678",
            },
            strike: { "0,4": "4", "0,5": "4", "0,7": "4" },
            highlight: ["0,1", "0,2"],
          },
          alt: "De bovenste drie rijen van een sudoku met kandidaten. In het linkerblok is 4 alleen een kandidaat in twee vakjes van de bovenste rij. Daarom is de 4 doorgestreept in de andere vakjes van de bovenste rij in het middelste en rechterblok.",
          caption:
            "In het linkerblok kan de 4 alleen in de bovenste rij staan. De 4 van die rij zit dus in dat blok, en elke andere 4 in de bovenste rij kun je doorstrepen.",
        },
        {
          type: "p",
          text: "Het werkt ook andersom (soms **claimen** of blok-lijnreductie genoemd): vallen alle kandidaten van een cijfer in een **rij** binnen één blok? Haal dat cijfer dan weg uit de rest van het blok.",
        },
      ],
    },
    {
      heading: "6. Een vaste aanpak voor moeilijke puzzels",
      blocks: [
        {
          type: "ol",
          items: [
            "Vul eerst alle makkelijke cijfers in, zonder notities.",
            "Noteer de kandidaten voor elk leeg vakje.",
            "Zoek naar verborgen en naakte singles in de notities.",
            "Zoek naar naakte paren en daarna naar verborgen paren in elke rij, kolom en elk blok.",
            "Zoek per cijfer naar wijzende paren en blok-lijnclaims.",
            "Telkens als je iets wegstreept, ga je terug naar stap 3: wegstrepen levert meestal nieuwe singles op.",
          ],
        },
        {
          type: "p",
          text: "Heel moeilijke puzzels hebben soms geavanceerdere patronen nodig, zoals de **X-Wing** (een cijfer dat in twee verschillende rijen maar in dezelfde twee kolommen kan staan). Beheers eerst de technieken hierboven: die gebruik je bij bijna elke gemiddelde en moeilijke puzzel.",
        },
        {
          type: "tip",
          text: "Neem even pauze. Na een paar minuten zie je een gemiste single vaak ineens wel, omdat je niet meer steeds dezelfde vakjes in dezelfde volgorde bekijkt.",
        },
        {
          type: "p",
          text: "Op GameLake zijn Gemiddeld-puzzels zo gemaakt dat je paren nodig hebt, en Moeilijk-puzzels zo dat je blok-lijntechnieken zoals hierboven nodig hebt. Zo oefen je elke stap op het juiste niveau. Zit je echt vast? De **Hint**-knop legt de volgende logische stap uit, in plaats van alleen een cijfer in te vullen.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wat doe je als je vastzit in een sudoku?",
      "Scan alle cijfers van 1 tot 9 opnieuw, noteer dan de kandidaten en zoek naar verborgen singles, naakte paren, verborgen paren en wijzende paren. Elke techniek haalt opties weg tot een vakje er nog maar één heeft.",
    ],
    [
      "Moet je gokken in sudoku als je vastzit?",
      "Liever niet. Een goede sudoku heeft één oplossing die je met logica kunt vinden. Als je gokt, riskeer je een fout die je pas veel later merkt.",
    ],
    [
      "Wat is een naakt paar in sudoku?",
      "Twee vakjes in dezelfde rij, kolom of hetzelfde blok met dezelfde twee kandidaten en verder niets. Die twee cijfers kun je uit alle andere vakjes van die eenheid wissen.",
    ],
    [
      "Wat is een wijzend paar?",
      "Liggen alle mogelijke vakjes van een cijfer in een blok op één rij of kolom? Dan moet het cijfer daar staan, en kun je het buiten het blok uit de rest van die rij of kolom wissen.",
    ],
    [
      "Hoe los je moeilijke sudoku’s op?",
      "Gebruik volledige potloodnotities en werk systematisch door paren, wijzende paren en blok-lijnreducties heen. Check na elke eliminatie opnieuw op singles.",
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "how-to-win-solitaire",
  ],
};

export default article;
