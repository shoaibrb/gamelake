import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-play-backgammon",
  slug: "backgammon-regels",
  game: "backgammon",
  title: "Backgammon spelen: de regels voor beginners",
  seoTitle: "Backgammon regels: zo speel je het spel | GameLake",
  description:
    "Backgammon regels stap voor stap: het bord, zetten met de dobbelstenen, dubbele worpen, blots slaan, de bar, uitspelen, gammon en de verdubbelingskubus.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Backgammon is een race voor twee spelers: ieder heeft **15 stenen** en verplaatst die met de worp van **twee dobbelstenen** naar het eigen **thuisbord**. Elke dobbelsteen is een aparte zet en **een dubbele worp speel je vier keer**. Je mag niet landen op een punt met **twee of meer** stenen van de tegenstander, maar landen op een **enkele** steen (een blot) **slaat** die naar de bar. Die steen moet eerst weer binnenkomen voordat de eigenaar iets anders mag doen. Staan al je stenen thuis, dan **speel je ze uit**. Wie als eerste alle 15 stenen uitspeelt, wint.",
  sections: [
    {
      heading: "Het bord en de beginopstelling",
      blocks: [
        {
          type: "p",
          text: "Het bord heeft **24 smalle driehoeken**, punten genoemd, verdeeld over vier kwartieren van zes. De middenstrook is de **bar**. Iedere speler begint met 15 stenen: **2 op punt 24, 5 op punt 13, 3 op punt 8 en 5 op punt 6**, geteld vanaf je eigen kant. Je **thuisbord** zijn de punten 1 tot en met 6.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START },
          alt: "Een backgammonbord in de beginopstelling. Jouw groene stenen: 2 op punt 24, 5 op punt 13, 3 op punt 8 en 5 op punt 6. De bruine stenen van Hops staan er spiegelbeeldig tegenover: 2 op punt 1, 5 op punt 12, 3 op punt 17 en 5 op punt 19.",
          caption: "De beginopstelling vanaf jouw kant: groen loopt van 24 naar 1, bruin de andere kant op.",
        },
        {
          type: "p",
          text: "Zet je een echt bord klaar? In onze [uitleg over het opstellen van backgammon](/guides/how-to-set-up-backgammon/) doorloop je het steen voor steen.",
        },
      ],
    },
    {
      heading: "Wie begint?",
      blocks: [
        {
          type: "p",
          text: "Iedere speler gooit met **één dobbelsteen**. Het hoogste getal begint en speelt **allebei de gegooide getallen** als eerste zet. Bij gelijk spel gooi je opnieuw.",
        },
      ],
    },
    {
      heading: "De stenen verplaatsen",
      blocks: [
        {
          type: "ul",
          items: [
            "Elke dobbelsteen is **één zet**: met een 5 en een 3 verplaats je één steen 5 punten en een andere steen 3 punten, of één steen eerst 5 en dan 3 (samen 8).",
            "Je beweegt naar je thuisbord toe: van punt 24 naar beneden tot punt 1.",
            "Een steen mag landen op een **leeg punt**, op een punt dat **al van jou is**, of op een punt met **één** steen van de tegenstander. Op een punt met **twee of meer** stenen van de tegenstander mag je niet landen.",
            "**Dubbele worpen** speel je vier keer: dubbel 4 betekent vier zetten van 4.",
            "Je moet **beide dobbelstenen** gebruiken als dat kan. Kan er maar één gespeeld worden, dan moet je de **hoogste** spelen als dat mogelijk is.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, dice: [3, 1], arrows: [[8, 5], [6, 5]], ring: [5] },
          alt: "De beginopstelling met een worp van 3 en 1. Pijlen tonen een steen die van punt 8 naar punt 5 gaat en een andere van punt 6 naar punt 5, dat limoengroen gekleurd is.",
          caption: "De beste openingsworp 3-1: één steen van 8 naar 5 en één van 6 naar 5. Met twee stenen op een punt is het punt van jou.",
        },
      ],
    },
    {
      heading: "Blots, slaan en de bar",
      blocks: [
        {
          type: "p",
          text: "Een enkele steen op een punt is een **blot**. Landt je tegenstander erop, dan is hij **geslagen** en gaat naar de **bar**. In je volgende beurt moet je hem terugbrengen **voordat je iets anders doet**: hij komt binnen op het thuisbord van je tegenstander, op het punt dat bij een dobbelsteen hoort (met een 3 kom je binnen op hun punt 3, dat is jouw punt 22). Zijn bij beide dobbelstenen de punten geblokkeerd, dan sla je je beurt over.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "backgammon",
            you: { 13: 4, 8: 3, 6: 5, 24: 2, 9: 1 },
            opp: { 1: 2, 12: 5, 17: 3, 19: 4, 15: 1 },
            dice: [6, 4],
            arrows: [[13, 9]],
            warn: [15],
          },
          alt: "Midden in het spel: je hebt een enkele steen op punt 9, die net van punt 13 komt. Hops heeft ook een enkele bruine steen, een blot, op punt 15, oranje gekleurd.",
          caption: "Blots zijn riskant: twee stenen op een punt zijn veilig, een enkele steen kan geslagen en naar de bar gestuurd worden.",
        },
      ],
    },
    {
      heading: "Uitspelen",
      blocks: [
        {
          type: "p",
          text: "Staan **alle 15** stenen op je thuisbord, dan mag je beginnen met **uitspelen**: een dobbelsteen haalt een steen van het bijbehorende punt (met een 4 speel je een steen uit van punt 4). Staat daar geen steen, dan moet je een steen van een hoger punt verzetten. Staat er ook hoger niets, dan mag je uitspelen van het hoogste punt waar je nog een steen hebt. Wordt een steen van jou tijdens het uitspelen geslagen, dan moet hij eerst helemaal terug naar huis voordat je verder mag.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 6: 2, 5: 3, 4: 2, 2: 3, 1: 1 }, opp: { 19: 3, 20: 4, 22: 2 }, dice: [5, 3], arrows: [[5, 0], [6, 3]] },
          alt: "Al je stenen staan op je thuisbord, punt 1 tot en met 6. Met een worp van 5 en 3 wordt een steen van punt 5 uitgespeeld en gaat een andere van punt 6 naar punt 3.",
          caption: "Met een 5 speel je uit van punt 5. Met de 3 had je van punt 3 kunnen uitspelen; staat daar niets, dan verzet je een steen naar beneden.",
        },
      ],
    },
    {
      heading: "Winnen: gewoon spel, gammon en backgammon",
      blocks: [
        {
          type: "table",
          head: ["Uitslag", "Wanneer", "Punten"],
          rows: [
            ["Gewoon spel", "De verliezer heeft minstens één steen uitgespeeld", "1"],
            ["Gammon", "De verliezer heeft nog geen enkele steen uitgespeeld", "2"],
            ["Backgammon", "De verliezer heeft niets uitgespeeld en heeft nog een steen op de bar of op het thuisbord van de winnaar", "3"],
          ],
          caption: "De punten worden vermenigvuldigd met de verdubbelingskubus.",
        },
      ],
    },
    {
      heading: "De verdubbelingskubus en matches",
      blocks: [
        {
          type: "p",
          text: "De meeste partijen worden gespeeld als **match** tot een vast aantal punten (op GameLake: 1, 3 of 5). Voor het gooien mag een speler de inzet **verdubbelen** met de verdubbelingskubus. De tegenstander **neemt** de verdubbeling aan (het spel is nu twee keer zoveel waard en hij krijgt de kubus) of **past** (en verliest het spel tegen de huidige waarde). Heeft een speler nog één punt nodig om de match te winnen, dan is het volgende spel het **Crawford-spel**: in dat spel mag niet worden verdubbeld.",
        },
        {
          type: "p",
          text: "Zin om te spelen? Bij [Backgammon op GameLake](/games/backgammon/) speel je tegen schildpad Hops op drie niveaus, geef je de telefoon door aan een vriend of speel je online met dobbelstenen die de server gooit. **Leer het me** stelt een zet voor en legt uit waarom. Bekijk daarna onze [backgammonstrategie](/guides/backgammon-strategy/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hoeveel stenen heeft elke speler bij backgammon?",
      "Vijftien. Ze beginnen op vier punten: 2 op je punt 24, 5 op punt 13, 3 op punt 8 en 5 op punt 6.",
    ],
    [
      "Wat gebeurt er als je dubbel gooit bij backgammon?",
      "Je speelt het getal vier keer. Dubbel 3 betekent vier zetten van 3, die je naar believen over je stenen mag verdelen.",
    ],
    [
      "Mag je landen op een punt met één steen van de tegenstander?",
      "Ja. Die steen is een blot: als je erop landt, sla je hem en gaat hij naar de bar.",
    ],
    [
      "Wat als je niet kunt zetten bij backgammon?",
      "Is er geen enkele zet mogelijk, dan sla je je beurt over. Kan er maar één dobbelsteen gespeeld worden, dan moet je die spelen (de hoogste als dat kan).",
    ],
    [
      "Wat is een gammon bij backgammon?",
      "Winnen voordat je tegenstander een enkele steen heeft uitgespeeld. Het is 2 punten waard, een backgammon 3.",
    ],
    [
      "Is tavla hetzelfde als backgammon?",
      "Ja. Tavla is de Turkse naam en het basisspel is hetzelfde. In Turkse theehuizen wordt de verdubbelingskubus vaak weggelaten.",
    ],
  ],
  related: ["how-to-set-up-backgammon", "backgammon-strategy", "how-to-play-checkers", "how-to-play-ludo"],
};

export default article;
