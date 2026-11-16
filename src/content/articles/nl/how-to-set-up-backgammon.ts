import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-set-up-backgammon",
  slug: "backgammon-opstelling",
  game: "backgammon",
  title: "Backgammon opstellen: zo zet je het bord klaar",
  seoTitle: "Backgammon opstellen: zo zet je het bord klaar | GameLake",
  description:
    "Backgammon opstellen in vier stappen: 2 schijven op punt 24, 5 op 13, 3 op 8 en 5 op 6. Met plaatje en ezelsbruggetje om het te onthouden.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Om backgammon op te stellen zet elke speler zijn **15 schijven** zo neer, waarbij je de punten telt vanaf je eigen kant: **2 op punt 24, 5 op punt 13, 3 op punt 8 en 5 op punt 6**. De schijven van je tegenstander zijn het spiegelbeeld van die van jou. Je **thuisbord** (punt 1 tot en met 6) ligt rechts van je als je tegen de klok in speelt, en de twee kleuren lopen in tegengestelde richting.",
  sections: [
    {
      heading: "De beginopstelling in één oogopslag",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, ring: [24, 13, 8, 6] },
          alt: "Een backgammonbord klaar voor het begin. Jouw groene schijven staan op vier limegroen gekleurde punten: 2 op punt 24, 5 op punt 13, 3 op punt 8 en 5 op punt 6. De bruine schijven van Hops staan er spiegelbeeldig tegenover op punt 1, 12, 17 en 19.",
          caption: "Groen (jij): 2 op 24, 5 op 13, 3 op 8, 5 op 6. Bruin is het spiegelbeeld.",
        },
        {
          type: "table",
          head: ["Punt (vanaf jouw kant)", "Jouw schijven", "Naam"],
          rows: [
            ["24", "2", "Achterste schijven (runners), diep in het thuisbord van je tegenstander"],
            ["13", "5", "Het middenpunt, in het buitenbord van je tegenstander"],
            ["8", "3", "In je buitenbord, naast de bar"],
            ["6", "5", "In je thuisbord"],
          ],
          caption: "2 + 5 + 3 + 5 = 15 schijven.",
        },
      ],
    },
    {
      heading: "Opstellen, stap voor stap",
      blocks: [
        {
          type: "ol",
          items: [
            "**Ga tegenover elkaar zitten** met het bord tussen jullie in. Bepaal in welke richting je speelt: normaal ligt je thuisbord rechts van je.",
            "**Nummer de punten** in gedachten van 1 (je rechterhoek, het dichtst bij jou) tot 24 (je rechterhoek, het verst weg), rond het bord heen.",
            "**Zet 5 schijven op je 6-punt**, het zesde punt vanaf je hoek, naast de bar.",
            "**Zet 3 schijven op je 8-punt**, net aan de andere kant van de bar.",
            "**Zet 5 schijven op je 13-punt**, aan het verre uiteinde van het bord aan je linkerkant.",
            "**Zet 2 schijven op je 24-punt**, de verre hoek aan je rechterkant.",
            "Je tegenstander doet hetzelfde vanaf zijn kant. Controleer dat elke stapel van jou **recht tegenover** een stapel van hem staat.",
          ],
        },
      ],
    },
    {
      heading: "Een ezelsbruggetje: 2-5-3-5",
      blocks: [
        {
          type: "p",
          text: "Lees de stapels van de verre hoek terug naar je thuisbord: **2, 5, 3, 5** op punt **24, 13, 8, 6**. Je kunt het ook zo zien: de helft van het bord die het dichtst bij je ligt, heeft **8** van jouw schijven (5 en 3, aan weerszijden van de bar), en de verre helft heeft er **7** (5 en 2). De meeste spelers onthouden het na een of twee keer opstellen.",
        },
        {
          type: "tip",
          text: "Snelle check: op een goed opgesteld bord staat elke stapel van jou recht tegenover een stapel van je tegenstander, en staan de twee stapels van 5 van elke speler aan verschillende kanten van het bord.",
        },
      ],
    },
    {
      heading: "In welke richting lopen de schijven?",
      blocks: [
        {
          type: "p",
          text: "Je verplaatst je schijven van je 24-punt naar beneden tot je 1-punt, in een hoefijzervorm rond het bord, en daarna speel je ze uit. Je tegenstander loopt de andere kant op. Je thuisbord mag rechts of links liggen, zolang de twee spelers elkaars spiegelbeeld zijn. Bij GameLake ligt jouw thuisbord altijd rechtsonder.",
        },
      ],
    },
    {
      heading: "Veelgemaakte fouten bij het opstellen",
      blocks: [
        {
          type: "ul",
          items: [
            "**De 3 en de 5 omwisselen** bij je thuisbord: het zijn 5 schijven op het 6-punt en 3 op het 8-punt.",
            "**De stapels van 5 van beide spelers op hetzelfde punt zetten**: stapels staan tegenover elkaar op het bord, ze delen nooit een punt.",
            "**Verkeerde richting**: als je 2 achterste schijven in jouw eigen thuisbord staan, is het bord voor de andere richting opgesteld.",
          ],
        },
        {
          type: "p",
          text: "Bij [Backgammon op GameLake](/games/backgammon/) zet het bord zichzelf klaar, dus je kunt meteen beginnen met spelen. Voor de regels lees je [hoe je backgammon speelt](/guides/how-to-play-backgammon/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hoeveel schijven staan er op elk punt bij backgammon?",
      "2 op punt 24, 5 op punt 13, 3 op punt 8 en 5 op punt 6, geteld vanaf je eigen kant: samen 15.",
    ],
    [
      "Waar ligt het thuisbord bij backgammon?",
      "Meestal rechts van je, het dichtst bij jou. Het mag ook links liggen als beide spelers elkaar spiegelen. Wat telt, is dat je ernaartoe beweegt.",
    ],
    [
      "Stellen beide spelers het bord op dezelfde manier op?",
      "Ja, allebei vanaf hun eigen kant. De twee opstellingen zijn dus elkaars spiegelbeeld en elke stapel staat tegenover een stapel van de tegenstander.",
    ],
    [
      "Hoe onthoud je de opstelling van backgammon?",
      "2-5-3-5 op punt 24, 13, 8 en 6, gelezen van de verre hoek terug naar je thuisbord.",
    ],
  ],
  related: ["how-to-play-backgammon", "backgammon-strategy", "how-to-set-up-a-chess-board", "how-to-set-up-solitaire"],
};

export default article;
