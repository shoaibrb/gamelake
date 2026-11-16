import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-set-up-backgammon",
  slug: "backgammon-uppstallning",
  game: "backgammon",
  title: "Så ställer du upp ett backgammonbräde",
  seoTitle: "Backgammon: så ställer du upp brädet | GameLake",
  description:
    "Backgammon uppställning i fyra steg: 2 brickor på 24, 5 på 13, 3 på 8 och 5 på 6. Med bild och minnestrick så sätter du upp brädet rätt.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "För att ställa upp backgammon placerar varje spelare sina **15 brickor** så här, räknat från den egna sidan: **2 på punkt 24, 5 på punkt 13, 3 på punkt 8 och 5 på punkt 6**. Motståndarens brickor är en spegelbild av dina. Ditt **hemmabräde** (punkt 1 till 6) ligger till höger om du går moturs, och de två sidornas brickor rör sig åt motsatta håll.",
  sections: [
    {
      heading: "Startuppställningen i överblick",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, ring: [24, 13, 8, 6] },
          alt: "Ett backgammonbräde uppställt för start. Dina gröna brickor står på fyra punkter med limegrön ton: 2 på punkt 24, 5 på punkt 13, 3 på punkt 8 och 5 på punkt 6. Hops bruna brickor speglar dem på punkt 1, 12, 17 och 19.",
          caption: "Grönt (du): 2 på 24, 5 på 13, 3 på 8, 5 på 6. Brunt är spegelbilden.",
        },
        {
          type: "table",
          head: ["Punkt (från din sida)", "Dina brickor", "Namn"],
          rows: [
            ["24", "2", "Bakre brickor (löpare), djupt inne i motståndarens hemmabräde"],
            ["13", "5", "Mittpunkten, i motståndarens ytterbräde"],
            ["8", "3", "I ditt ytterbräde, bredvid baren"],
            ["6", "5", "I ditt hemmabräde"],
          ],
          caption: "2 + 5 + 3 + 5 = 15 brickor.",
        },
      ],
    },
    {
      heading: "Uppställning steg för steg",
      blocks: [
        {
          type: "ol",
          items: [
            "**Sitt mitt emot varandra** med brädet emellan er. Bestäm vilket håll du ska gå åt: vanligast är att ditt hemmabräde ligger till höger.",
            "**Numrera punkterna** i huvudet från 1 (ditt högra hörn, närmast dig) till 24 (ditt högra hörn längst bort), runt hela brädet.",
            "**Lägg 5 brickor på din punkt 6**, den sjätte punkten från ditt hörn, bredvid baren.",
            "**Lägg 3 brickor på din punkt 8**, precis på andra sidan baren.",
            "**Lägg 5 brickor på din punkt 13**, längst bort på brädet till vänster.",
            "**Lägg 2 brickor på din punkt 24**, det bortre hörnet till höger.",
            "Din motståndare gör likadant från sin sida. Kontrollera att varje hög står **rakt mittemot** en av motståndarens.",
          ],
        },
      ],
    },
    {
      heading: "Ett minnestrick: 2-5-3-5",
      blocks: [
        {
          type: "p",
          text: "Läs högarna från det bortre hörnet tillbaka mot ditt hemmabräde: **2, 5, 3, 5** på punkterna **24, 13, 8, 6**. Du kan också tänka så här: halvan av brädet närmast dig innehåller **8** av dina brickor (5 och 3, på var sida om baren) och den bortre halvan innehåller **7** (5 och 2). De flesta kommer ihåg det efter en eller två uppställningar.",
        },
        {
          type: "tip",
          text: "Snabbkoll: på ett korrekt bräde står varje hög av dina brickor rakt emot en av motståndarens, och båda spelarnas femhögar ligger på olika sidor av brädet.",
        },
      ],
    },
    {
      heading: "Åt vilket håll går brickorna?",
      blocks: [
        {
          type: "p",
          text: "Du flyttar dina brickor från din punkt 24 ner till din punkt 1, i en hästsko runt brädet, och sedan tar du av dem. Motståndaren går åt andra hållet. Ditt hemmabräde kan ligga till höger eller vänster, så länge de två spelarna är varandras spegelbilder. På GameLake ligger ditt hemmabräde alltid nere till höger.",
        },
      ],
    },
    {
      heading: "Vanliga misstag vid uppställningen",
      blocks: [
        {
          type: "ul",
          items: [
            "**Att byta plats på trean och femman** nära ditt hemmabräde: det ska vara 5 på punkt 6 och 3 på punkt 8.",
            "**Att lägga båda spelarnas femhögar på samma punkt**: högarna står mitt emot varandra över brädet, de delar aldrig punkt.",
            "**Fel håll**: om dina 2 bakre brickor står i **ditt** hemmabräde är brädet uppställt för motsatt riktning.",
          ],
        },
        {
          type: "p",
          text: "I [Backgammon hos GameLake](/games/backgammon/) ställer brädet upp sig självt, så du kan börja spela direkt. Reglerna hittar du i [så spelar du backgammon](/guides/how-to-play-backgammon/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur många brickor ligger på varje punkt i backgammon?",
      "2 på punkt 24, 5 på punkt 13, 3 på punkt 8 och 5 på punkt 6, räknat från din egen sida: 15 brickor totalt.",
    ],
    [
      "Var ligger hemmabrädet i backgammon?",
      "Oftast till höger, närmast dig. Det kan ligga till vänster om båda spelarna speglar det. Det viktiga är att du går mot det.",
    ],
    [
      "Ställer båda spelarna upp på samma sätt?",
      "Ja, var och en från sin egen sida, så de två uppställningarna blir spegelbilder och varje hög står mittemot en av motståndarens.",
    ],
    [
      "Hur kommer man ihåg uppställningen i backgammon?",
      "2-5-3-5 på punkt 24, 13, 8 och 6, om du läser från det bortre hörnet tillbaka mot ditt hemmabräde.",
    ],
  ],
  related: ["how-to-play-backgammon", "backgammon-strategy", "how-to-set-up-a-chess-board", "how-to-set-up-solitaire"],
};

export default article;
