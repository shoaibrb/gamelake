import type { TranslatedArticle } from "../types";

const fleet = [
  { r: 1, c: 1, len: 5 },
  { r: 3, c: 8, len: 4, vertical: true },
  { r: 4, c: 1, len: 3 },
  { r: 6, c: 4, len: 3, vertical: true },
  { r: 9, c: 7, len: 2 },
];

const article: TranslatedArticle = {
  source: "how-to-play-sea-battle",
  slug: "sanka-skepp-regler",
  game: "battleship",
  title: "Så spelar du Sänka skepp: regler och uppställning",
  seoTitle: "Sänka skepp: regler och hur du spelar | GameLake",
  description:
    "Regler för Sänka skepp för nybörjare: rutnätet 10×10, flottan med fem skepp, placering, skott, träff och miss, sänkta skepp och hur du vinner.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "I Sänka skepp gömmer två spelare var sin flotta på ett **rutnät på 10×10 rutor**. Sedan turas ni om att ropa upp rutor och skjuta på motståndarens rutnät. Försvararen svarar **träff** eller **miss**, och ett skepp är **sänkt** när alla dess rutor har blivit träffade. Den som först sänker hela motståndarens flotta vinner.",
  sections: [
    {
      heading: "Det här behöver du",
      blocks: [
        {
          type: "p",
          text: "Sänka skepp är ett gissningsspel för två som har spelats med penna och papper i generationer. Varje spelare behöver två rutnät på 10×10: ett för sina egna skepp och ett för att skriva upp skotten mot motståndaren. Kolumnerna brukar märkas **A till J** och raderna numreras **1 till 10**, så varje ruta får ett namn som B2 eller I7.",
        },
        {
          type: "p",
          text: "När du spelar online slipper du hålla reda på allt själv. På GameLake spelar du mot **sköldpaddan Hops**: ditt hav visas med dina skepp, Hops hav är dolt, och varje träff och miss markeras automatiskt.",
        },
      ],
    },
    {
      heading: "Flottan",
      blocks: [
        {
          type: "table",
          head: ["Skeppets längd", "Antal", "Rutor"],
          rows: [
            ["5 rutor", "1", "5"],
            ["4 rutor", "1", "4"],
            ["3 rutor", "2", "6"],
            ["2 rutor", "1", "2"],
            ["**Totalt**", "**5 skepp**", "**17**"],
          ],
          caption: "GameLakes flotta, likadan för båda sidor.",
        },
        {
          type: "p",
          text: "Det här är den vanligaste flottan, och den betyder att 17 av de 100 rutorna gömmer ett skepp. Vissa pappersversioner använder fler, mindre skepp, så bestäm flottan tillsammans innan ni börjar.",
        },
      ],
    },
    {
      heading: "Placera dina skepp",
      blocks: [
        {
          type: "ol",
          items: [
            "Placera varje skepp i **rak linje**, vågrätt eller lodrätt. Inga diagonala skepp.",
            "Alla rutor i ett skepp måste ligga **inom rutnätet**, och skepp får inte överlappa varandra.",
            "På GameLake **rör skeppen aldrig vid varandra**, inte ens i hörnen: det finns alltid minst en ruta vatten runt varje skepp. Många som spelar på papper använder samma regel.",
            "Håll din uppställning hemlig. På papper ska du sitta så att motståndaren inte ser ditt rutnät.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: Array(10).fill(".........."),
            boats: fleet,
          },
          alt: "Ett rutnät på 10 gånger 10 med bokstäverna A till J längs överkanten och siffrorna 1 till 10 längs sidan. Ett skepp på 5 rutor ligger vågrätt från B2 till F2. Ett skepp på 4 rutor går lodrätt från I4 till I7. Ett skepp på 3 rutor ligger vågrätt från B5 till D5, ett annat går lodrätt från E7 till E9, och ett skepp på 2 rutor ligger vågrätt från H10 till I10. Inga skepp rör vid varandra.",
          caption:
            "En tillåten flotta: fem raka skepp som inte rör vid varandra, inte ens diagonalt.",
        },
        {
          type: "p",
          text: "På GameLake drar du inte skeppen ett och ett. Tryck på **Blanda skepp** tills du gillar uppställningen och sedan på **Starta striden**. Varje blandning följer reglerna ovan.",
        },
      ],
    },
    {
      heading: "Turas om: så fungerar skotten",
      blocks: [
        {
          type: "ol",
          items: [
            "När det är din tur **ropar du upp en ruta** på motståndarens rutnät (på GameLake trycker du på den).",
            "Motståndaren svarar **miss** om det är vatten eller **träff** om en del av ett skepp ligger där. Markera resultatet: GameLake visar en träff som en orange markering och en miss som en vit ring.",
            "När alla rutor i ett skepp har blivit träffade säger försvararen **sänkt**. GameLake avslöjar det sänkta skeppet på rutnätet.",
            "På GameLake ger en **träff eller ett sänkt skepp ett skott till**. Efter en miss är det Hops tur att skjuta mot ditt hav.",
            "Du skjuter först. Spelet fortsätter tills en flotta är helt borta.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: [
              "....o.....",
              ".......o..",
              "..o.......",
              "eeeee...t.",
              "exxxe...x.",
              "eeeee...x.",
              "......o.t.",
              ".o........",
              "......o...",
              ".........o",
            ],
            boats: [{ r: 4, c: 1, len: 3, sunk: true }],
          },
          alt: "Hops hav en bit in i ett spel. Ett sänkt skepp på 3 rutor ligger vågrätt från B5 till D5, och rutorna runt det är överkryssade som tomma. Två träffar står i rad vid I5 och I6, och rutorna ovanför och under, I4 och I7, är ringade som nästa skott. Vita ringar markerar missar på andra ställen.",
          caption:
            "Mitt i spelet: ett skepp är sänkt (de överkryssade rutorna runt det måste vara vatten) och två träffar ligger i en kolumn. Skjut på I4 eller I7 härnäst.",
        },
      ],
    },
    {
      heading: "Håll koll på papper",
      blocks: [
        {
          type: "p",
          text: "Spelar du med penna och papper undviker du käbbel genom att föra noggranna anteckningar. Markera dina skott på ditt andra rutnät: ett kryss för träff och en prick för miss. Markera motståndarens skott på ditt eget rutnät på samma sätt, så att ni båda alltid vet vilka rutor som redan har ropats upp. Skriv gärna en lista över flottan och bocka av varje skepp som sänks.",
        },
        {
          type: "p",
          text: "Säg varje skott högt med bokstav och siffra (”C7”), och svara ärligt och direkt. Spelet fungerar bara om båda litar på svaren, och det är en anledning till att det är smidigt att spela online mot Hops: datorn kan inte fuska.",
        },
      ],
    },
    {
      heading: "Så vinner du",
      blocks: [
        {
          type: "p",
          text: "Sänk alla fem av motståndarens skepp, alltså alla 17 rutor, innan motståndaren sänker dina. På GameLake visar slutskärmen hur många skott du behövde och hur träffsäker du var, så att du kan försöka vinna med färre skott nästa gång.",
        },
      ],
    },
    {
      heading: "Regelskillnader du kan stöta på",
      blocks: [
        {
          type: "p",
          text: "Sänka skepp har spelats med papper och penna länge, så familjer och länder spelar det lite olika. Det här är de vanligaste skillnaderna:",
        },
        {
          type: "table",
          head: ["Regel", "GameLake", "Vanligt alternativ"],
          rows: [
            [
              "Efter en träff",
              "Du skjuter igen",
              "Ett skott per tur, oavsett träff eller miss (vanlig regel i brädspelet)",
            ],
            [
              "Skepp som rör vid varandra",
              "Inte tillåtet, inte ens diagonalt",
              "Tillåtet, så länge skeppen inte överlappar",
            ],
            [
              "Att tala om vilket skepp som sänktes",
              "Det sänkta skeppet visas på rutnätet",
              "Försvararen säger ”sänkt” och nämner ofta skeppet",
            ],
            [
              "Skott per tur",
              "Ett i taget",
              "Salvo-variant: ett skott för varje skepp du har kvar",
            ],
          ],
        },
        {
          type: "p",
          text: "Regeln att skepp inte får röra vid varandra gör spelet mer av ett pussel: så fort ett skepp sänks vet du att alla rutor runt det är tomma.",
        },
      ],
    },
    {
      heading: "Tre tips för nybörjare",
      blocks: [
        {
          type: "ul",
          items: [
            "**Sök i schackmönster.** Det minsta skeppet är två rutor långt, så det täcker alltid en ruta av varje färg. Skjuter du bara på den ena färgen hittar du alla skepp med hälften så många skott.",
            "**Prova de fyra rutorna runt en träff.** När du har två träffar på rad fortsätter du längs den linjen tills skeppet är sänkt.",
            "**Hoppa över vattnet runt sänkta skepp.** Skeppen rör aldrig vid varandra på GameLake, så de rutorna är alltid tomma.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            rows: [
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
            ],
            boats: fleet,
          },
          alt: "Samma flotta med prickar på varannan ruta i ett schackmönster. Varje skepp täcker minst en prick.",
          caption:
            "Prickar på hälften av rutorna, och varje skepp ligger på minst en av dem.",
        },
        {
          type: "p",
          text: "Hops tre nivåer spelar också olika. På **Lätt** skjuter han på måfå men gör slut på skepp han har träffat. På **Medel** jagar han i schackmönster. På **Svår** räknar han ut var dina skepp mest sannolikt får plats.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur många skepp finns det i Sänka skepp?",
      "På GameLake fem: ett på 5 rutor, ett på 4, två på 3 och ett på 2, alltså 17 rutor totalt. Pappersversioner använder ibland en annan flotta.",
    ],
    [
      "Får skepp röra vid varandra i Sänka skepp?",
      "Inte på GameLake: varje skepp har minst en ruta vatten runt sig, diagonaler inräknade. Vissa pappers- och brädspelsversioner tillåter att skepp ligger intill varandra.",
    ],
    [
      "Får man skjuta igen efter en träff?",
      "På GameLake ja: en träff eller ett sänkt skepp ger dig ett skott till. I vissa versioner, bland annat enligt den vanliga regeln i brädspelet, skjuter varje spelare bara en gång per tur vad som än händer.",
    ],
    [
      "Är Sänka skepp samma sak som Battleship?",
      "Det är samma klassiska sjökrigsspel som många känner under brädspelets engelska namn, här spelat på ett sjökort med träbåtar. Rutnätet, flottan och idén är desamma, men några små regler skiljer sig.",
    ],
    [
      "Vem börjar i Sänka skepp?",
      "På GameLake skjuter du alltid först. På papper brukar man singla slant eller turas om att börja.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
