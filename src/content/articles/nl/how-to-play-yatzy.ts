import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-yatzy",
  slug: "yatzy-regels",
  game: "yatzy",
  title: "Yatzy spelen: regels en puntentelling",
  seoTitle: "Yatzy regels: puntentelling en full house | GameLake",
  description: "Yatzy regels in gewone taal: vijf dobbelstenen, drie worpen, alle vakjes op het scoreblad, de bonus van 63 punten, full house en straten.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Bij Yatzy gooi je in je beurt **maximaal drie keer met vijf dobbelstenen**. Tussendoor bewaar je de dobbelstenen die je wilt houden. Daarna **schrijf je de uitkomst in één leeg vakje** van je scoreblad. Elk vakje gebruik je maar één keer, dus na 13 beurten (15 bij Scandinavisch Yatzy) is het blad vol en **wint de hoogste totaalscore**. Haal je **63 punten of meer in het bovenste deel**, dan krijg je een bonus. Vijf dezelfde, een **Yatzy, is 50 punten waard**.",
  sections: [
    {
      heading: "Wat heb je nodig?",
      blocks: [
        {
          type: "p",
          text: "Vijf dobbelstenen, een scoreblad per speler en een potlood. Je kunt het met zoveel mensen spelen als je wilt. Yatzy is een oud familiespel waar ook Yahtzee, de versie met merknaam, op is gebaseerd. De regels lijken er sterk op. [Speel Yatzy online](/games/yatzy/) en de dobbelstenen, het scoreblad en het optellen gaan vanzelf.",
        },
      ],
    },
    {
      heading: "Een beurt, stap voor stap",
      blocks: [
        {
          type: "ol",
          items: [
            "Gooi alle vijf de dobbelstenen.",
            "Leg de dobbelstenen opzij die je wilt houden en gooi de rest opnieuw. Je mag van gedachten veranderen: dobbelstenen die je na de eerste worp bewaarde, mag je bij de derde worp weer gooien.",
            "Gooi een derde keer als je dat wilt. Stop zodra je tevreden bent.",
            "Kies **één leeg vakje** en schrijf de score op. Past er niets, dan moet je toch een vakje invullen: je scoort 0 (en streept het door).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Worp 1", dice: [4, 4, 2, 6, 4], keep: [0, 1, 4] },
              { label: "Worp 2", dice: [4, 4, 3, 2, 4], keep: [0, 1, 4] },
              { label: "Worp 3", dice: [4, 4, 4, 4, 4], keep: [0, 1, 2, 3, 4], pts: "Yatzy! 50" },
            ],
          },
          alt: "Drie worpen met vijf dobbelstenen. Worp 1: 4, 4, 2, 6, 4 en je bewaart de drie vieren. Worp 2: 4, 4, 3, 2, 4 en je bewaart de vieren weer. Worp 3: vijf vieren, goed voor een Yatzy van 50 punten.",
          caption: "Bewaar de drie vieren en gooi de andere twee dobbelstenen opnieuw: met de derde worp heb je een Yatzy.",
        },
      ],
    },
    {
      heading: "Het scoreblad (klassiek Yatzy)",
      blocks: [
        {
          type: "table",
          head: ["Vakje", "Wat heb je nodig?", "Score"],
          rows: [
            ["Enen t/m zessen", "Elke worp", "Tel alleen de dobbelstenen van dat getal op (drie vijven bij Vijven = 15)"],
            ["Bonus bovenste deel", "63+ bij Enen t/m zessen", "35"],
            ["Drie gelijke", "Minstens drie dezelfde", "Alle vijf de dobbelstenen opgeteld"],
            ["Vier gelijke", "Minstens vier dezelfde", "Alle vijf de dobbelstenen opgeteld"],
            ["Full house", "Drie van het ene getal en twee van een ander", "25"],
            ["Kleine straat", "Vier op een rij (1-2-3-4, 2-3-4-5 of 3-4-5-6)", "30"],
            ["Grote straat", "Vijf op een rij (1-2-3-4-5 of 2-3-4-5-6)", "40"],
            ["Yatzy", "Vijf dezelfde", "50"],
            ["Chance", "Alles mag", "Alle vijf de dobbelstenen opgeteld"],
          ],
          caption: "Elke extra Yatzy nadat je al 50 punten hebt gescoord, levert +100 op en telt als joker.",
        },
      ],
    },
    {
      heading: "Wat is een full house bij Yatzy?",
      blocks: [
        {
          type: "p",
          text: "Een **full house is drie dobbelstenen van het ene getal en twee van een ander**, zoals 3-3-3-6-6. Bij klassiek Yatzy levert het altijd **25** punten op, welke getallen het ook zijn. Vijf dezelfde telt in de meeste regels niet als full house (er is geen tweede getal), tenzij je het als joker speelt.",
        },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Full house", dice: [3, 3, 3, 6, 6], keep: [0, 1, 2, 3, 4], pts: "25" }] },
          alt: "Vijf dobbelstenen: 3, 3, 3, 6, 6. Een full house van 25 punten.",
          caption: "Drie drieën en twee zessen: een full house.",
        },
      ],
    },
    {
      heading: "De bonus voor het bovenste deel",
      blocks: [
        {
          type: "p",
          text: "Tel Enen t/m zessen bij elkaar op. Is het totaal **63 of meer**, dan krijg je een **bonus van 35** (50 bij Scandinavisch Yatzy). 63 is precies **drie van elk getal** (3 + 6 + 9 + 12 + 15 + 18). Mik dus op minstens drie dobbelstenen in elk vakje van het bovenste deel. Vier vijven of zessen maken een zwak vakje elders goed.",
        },
      ],
    },
    {
      heading: "Scandinavisch Yatzy",
      blocks: [
        {
          type: "p",
          text: "In Denemarken, Zweden, Noorwegen en Finland heeft Yatzy 15 vakjes, en alleen de dobbelstenen die de combinatie vormen tellen mee:",
        },
        {
          type: "table",
          head: ["Vakje", "Score"],
          rows: [
            ["Een paar / Twee paren", "Alleen de dobbelstenen van het paar (twee zessen = 12)"],
            ["Drie / Vier gelijke", "Alleen de dobbelstenen die gelijk zijn"],
            ["Kleine straat 1-2-3-4-5", "15"],
            ["Grote straat 2-3-4-5-6", "20"],
            ["Full house", "Alle vijf de dobbelstenen opgeteld"],
            ["Chance", "Alle vijf de dobbelstenen opgeteld"],
            ["Yatzy", "50"],
            ["Bonus (63+ in het bovenste deel)", "50"],
          ],
          caption: "Bij het Scandinavische spel zijn er geen jokers en geen extra Yatzy-bonus.",
        },
        {
          type: "tip",
          text: "Het [Yatzy-spel van GameLake](/games/yatzy/) heeft beide scorebladen: kies Klassiek of Scandinavisch voordat je begint. De open vakjes laten altijd zien wat je dobbelstenen opleveren, dus je hoeft nooit zelf op te tellen. Wil je meer? Lees onze [Yatzy-strategie](/guides/yatzy-strategy/).",
        },
      ],
    },
  ],
  faq: [
    ["Hoeveel dobbelstenen gebruik je bij Yatzy?", "Vijf dobbelstenen. Je gooit ze alle vijf, en daarna mag je er in je beurt nog twee keer een aantal van opnieuw gooien."],
    ["Hoe vaak mag je gooien bij Yatzy?", "Maximaal drie keer per beurt: de eerste worp en twee keer opnieuw gooien. Je mag na elke worp stoppen."],
    ["Wat is een full house bij Yatzy?", "Drie van het ene getal en twee van een ander, zoals 2-2-2-5-5. Bij klassiek Yatzy levert het 25 punten op, bij Scandinavisch Yatzy het totaal van de dobbelstenen."],
    ["Wat is een kleine straat bij Yatzy?", "Vier dobbelstenen op een rij (1-2-3-4, 2-3-4-5 of 3-4-5-6), goed voor 30 punten bij klassiek Yatzy. Bij Scandinavisch Yatzy moet het precies 1-2-3-4-5 zijn, voor 15 punten."],
    ["Moet je elke beurt een vakje invullen?", "Ja. Past er niets, kies dan een vakje waar je 0 scoort. Neem een vakje dat voor jou weinig waard is, zoals Enen."],
  ],
  related: ["yatzy-strategy", "farkle-rules", "how-to-play-shut-the-box"],
};

export default article;
