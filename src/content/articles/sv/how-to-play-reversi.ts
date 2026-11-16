import type { TranslatedArticle } from "../types";

const before = [
  "........",
  "........",
  "..GGG...",
  "...PP...",
  "..PPPG..",
  "...GP...",
  "....P...",
  "........",
];

const after = [
  "........",
  "........",
  "..GGG...",
  "...GP...",
  "..PPGG..",
  "...GGG..",
  "....P...",
  "........",
];

const pass = [
  "..PPP...",
  ".G.P....",
  "..GG....",
  "...GG...",
  "...GG...",
  "....G...",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-play-reversi",
  slug: "reversi-regler",
  game: "reversi",
  title: "Så spelar du Reversi: regler för nybörjare",
  seoTitle: "Så spelar du Reversi: regler för nybörjare | GameLake",
  description:
    "Reversi-regler enkelt förklarade: startbrickorna, hur du fångar och vänder, passning, spelets slut och hur vinnaren räknas, med tydliga diagram.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Reversi spelas på en bräda med 8×8 rutor som börjar med **fyra brickor i mitten**, två av varje färg. Spelarna lägger turas om att lägga en bricka så att den **fångar in en rak rad** av motståndarens brickor mellan den nya brickan och en av dina egna. Alla infångade brickor vänds till din färg. Kan du inte fånga något måste du passa. När ingen av er kan göra ett drag vinner den som har **flest brickor**.",
  sections: [
    {
      heading: "Brädet och starten",
      blocks: [
        {
          type: "p",
          text: "Du behöver en bräda med 8×8 rutor (64 rutor) och 64 brickor som har olika färg på varje sida. Kolumnerna har bokstäverna a till h och raderna siffrorna 1 till 8, så varje ruta har ett namn som d3.",
        },
        {
          type: "p",
          text: "Spelet börjar med fyra brickor på de fyra rutorna i mitten, utlagda diagonalt: varje spelares två brickor rör bara vid varandra i ett hörn. Den mörkare färgen gör första draget. I [Reversi på GameLake](/games/reversi/) spelar du svart och börjar, och sköldpaddan Hops spelar vit.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "Startläget i Reversi: vita brickor på d4 och e5, svarta brickor på e4 och d5. Prickar markerar svarts fyra tillåtna första drag: d3, c4, f5 och e6.",
          caption:
            "Startläget. Svarts fyra möjliga första drag är markerade med prickar, och varje drag vänder en vit bricka.",
        },
      ],
    },
    {
      heading: "Så fungerar ett drag",
      blocks: [
        {
          type: "p",
          text: "När det är din tur lägger du en bricka på en tom ruta. Draget är bara tillåtet om det **fångar in** minst en av motståndarens brickor:",
        },
        {
          type: "ul",
          items: [
            "Titta åt alla åtta håll från den nya brickan: vänster, höger, uppåt, nedåt och de fyra diagonalerna.",
            "En rad är infångad när en eller flera av motståndarens brickor ligger i en obruten rad mellan din nya bricka och en annan av dina brickor.",
            "Inga luckor: en tom ruta mitt i raden bryter den.",
          ],
        },
        {
          type: "p",
          text: "Varje infångad bricka vänds till din färg, **åt alla håll samtidigt**. Du kan inte välja att bara vända några av dem.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "reversi",
                rows: before,
                dots: ["b4", "f4", "b5", "b6", "d7", "e8", "f8"],
                good: ["f6"],
              },
              alt: "Ett Reversi-läge mitt i spelet där det är svarts tur. Prickar markerar svarts tillåtna drag, och f6 är ringat i limegrönt.",
              caption:
                "Svart ska dra. Prickarna är alla tillåtna drag. Vi spelar f6 (ringat).",
            },
            {
              diagram: {
                kind: "reversi",
                rows: after,
                flips: ["d4", "e5", "e6"],
              },
              alt: "Samma läge efter att svart har spelat f6. Tre brickor som just vänts till svart är markerade: d4 och e5 på diagonalen, och e6 bredvid den nya brickan.",
              caption:
                "f6 fångar in två rader: e5 och d4 på diagonalen upp till c3, och e6 på raden till d6. Alla tre vänds.",
            },
          ],
        },
        {
          type: "p",
          text: "Vändningar går inte i kedja. Bara rader som utgår från brickan du just la räknas, så en bricka som vänds fångar inte in något mer, även om den nu skulle stänga in en rad på egen hand.",
        },
      ],
    },
    {
      heading: "När du inte kan dra: att passa",
      blocks: [
        {
          type: "p",
          text: "Om ingen tom ruta låter dig fånga in en bricka **passar** du, och din motståndare drar igen. Att passa är inget val: har du ett tillåtet drag måste du spela det. På GameLake visar prickarna dina tillåtna drag, och om du inte har något passar spelet åt dig.",
        },
        {
          type: "diagram",
          diagram: { kind: "reversi", rows: pass, dots: ["a3", "b4", "d6"] },
          alt: "Ett Reversi-läge med åtta svarta och fyra vita brickor. Prickar markerar tre rutor, a3, b4 och d6, som är vits tillåtna drag.",
          caption:
            "Svart har dubbelt så många brickor men inget tillåtet drag, eftersom ingen tom ruta fångar in en vit bricka. Svart passar, och vit spelar en av de prickade rutorna.",
        },
        {
          type: "p",
          text: "Det läget är en bra läxa i sig: fler brickor betyder inte att du leder. Det är **dragen** som räknas. Vår [strategiguide för Reversi](/guides/how-to-win-at-reversi/) bygger på just den tanken.",
        },
      ],
    },
    {
      heading: "Så tar spelet slut och vem som vinner",
      blocks: [
        {
          type: "p",
          text: "Spelet är slut när **ingen av spelarna kan dra**. Oftast beror det på att alla 64 rutor är fyllda, men det kan hända tidigare, till exempel när en spelare helt har förlorat alla sina brickor.",
        },
        {
          type: "p",
          text: "Räkna brickorna av varje färg. Den som har flest vinner, och 32–32 är oavgjort. I turneringsspel läggs eventuella tomma rutor som finns kvar till vinnarens poäng. GameLake räknar helt enkelt brickorna på brädet.",
        },
      ],
    },
    {
      heading: "Reglerna i korthet",
      blocks: [
        {
          type: "table",
          head: ["Regel", "Vad det betyder"],
          rows: [
            [
              "Start",
              "Fyra brickor i mitten, placerade diagonalt. Den mörkare färgen (svart även på GameLake) drar först.",
            ],
            [
              "Tillåtet drag",
              "Måste fånga in minst en rak rad av motståndarens brickor.",
            ],
            [
              "Vändning",
              "Alla infångade brickor åt alla håll vänds. Inget val och inga kedjereaktioner.",
            ],
            [
              "Passning",
              "Bara när du inte har något tillåtet drag. Då drar din motståndare igen.",
            ],
            [
              "Slut",
              "När ingen av spelarna kan dra, oftast med fullt bräde.",
            ],
            ["Vinnare", "Flest brickor. Lika antal är oavgjort."],
          ],
        },
      ],
    },
    {
      heading: "Reversi förr och nu",
      blocks: [
        {
          type: "p",
          text: "Reversi har sitt ursprung i viktorianska England, där två män, Lewis Waterman och John W. Mollett, båda sa sig ha uppfunnit spelet på 1880-talet. I de tidiga versionerna började brädet tomt och spelarna la själva ut sina första brickor på de fyra mittrutorna. Den fasta diagonala starten som används i dag kommer från versionen som lanserades i Japan på 1970-talet under varumärket Othello. Reglerna på GameLake är de vanliga moderna reglerna.",
        },
      ],
    },
    {
      heading: "Spela Reversi på GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tryck på en prick** för att lägga din bricka. Prickarna visar alltid alla tillåtna drag.",
            "**Lätt, Medel eller Svår.** Lätt gör många misstag och ger ofta bort hörnen, Medel tänker två drag framåt, och Svår tänker fem drag framåt och spelar de sista tio rutorna perfekt.",
            "**Spela mot en vän.** Välj På samma telefon och lämna över enheten mellan dragen.",
            "**Lär mig.** Tryck för att få ett tips: Hops markerar ett bra drag och förklarar varför med enkla ord.",
          ],
        },
      ],
    },
    {
      heading: "Tre tips för dina första partier",
      blocks: [
        {
          type: "ol",
          items: [
            "**Ta hörnen.** En bricka i ett hörn kan aldrig vändas tillbaka.",
            "**Håll dig borta från rutorna intill ett tomt hörn**, särskilt den diagonala. De ger ofta hörnet till din motståndare.",
            "**Vänd inte så många brickor du kan.** Stora vändningar tidigt i spelet ger oftast din motståndare fler drag. Håll i stället hens val få.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Hur spelar man Reversi?",
      "Börja med fyra brickor i mitten. Turas om att lägga en bricka som fångar in en rak rad av motståndarens brickor mot en av dina egna. De infångade brickorna vänds till din färg. När ingen av er kan dra vinner den som har flest brickor.",
    ],
    [
      "Vem börjar i Reversi?",
      "Den mörkare färgen, traditionellt svart. På GameLake drar svart också först.",
    ],
    [
      "Får man passa i Reversi?",
      "Bara när du inte har något tillåtet drag. Om något drag fångar in en bricka måste du spela det.",
    ],
    [
      "Måste man vända alla brickor man fångar in?",
      "Ja. Varje infångad bricka åt alla håll vänds. Du kan inte välja bort några.",
    ],
    [
      "Vad händer om ingen av spelarna kan dra?",
      "Spelet är slut, även om det finns tomma rutor kvar. Räkna brickorna. Den som har flest vinner.",
    ],
    [
      "Började Reversi alltid med fyra brickor i mitten?",
      "Nej. I de allra tidigaste versionerna började brädet tomt och spelarna la själva ut sina första brickor på de fyra mittrutorna. Den fasta diagonala starten kom senare och är nu standard, även på GameLake.",
    ],
  ],
  related: [
    "how-to-win-at-reversi",
    "how-to-play-four-in-a-row",
    "tic-tac-toe-strategy",
  ],
};

export default article;
