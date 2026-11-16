import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-oh-hell",
  slug: "boerenbridge-regels",
  game: "plump",
  title: "Boerenbridge spelregels: bieden, slagen en puntentelling",
  seoTitle: "Boerenbridge spelregels en puntentelling | GameLake",
  description:
    "De spelregels van Boerenbridge: van 1 tot 10 kaarten en terug, gedraaide troef, precies bieden, de regel voor de deler, kleur bekennen en de puntentelling.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Boerenbridge is een slagenspel voor 3 tot 8 spelers waarbij je **precies voorspelt hoeveel slagen je haalt**. Elke ronde krijgt iedereen een ander aantal kaarten, meestal **van 1 tot 10 en weer terug**. Een gedraaide kaart bepaalt de **troef**, iedereen biedt en **de deler mag het totaal niet laten uitkomen**. Zit je precies goed, dan krijg je **10 punten plus 2 per slag**; zit je ernaast, dan **min 2 per slag verschil**.",
  sections: [
    {
      heading: "Kaarten, spelers en rondes",
      blocks: [
        {
          type: "p",
          text: "Je speelt met een gewoon spel van 52 kaarten waarin de aas het hoogst is, en iedereen speelt voor zichzelf. In de eerste ronde krijgt iedereen 1 kaart, dan 2, en zo verder tot 10, en daarna weer terug naar 1. Hoeveel rondes je speelt, hangt af van het aantal spelers. Alle regels hieronder kun je uitproberen in [Boerenbridge op GameLake](/nl/spelletjes/boerenbridge/) tegen Pip, Hops en Shelly.",
        },
      ],
    },
    {
      heading: "Troef en bieden",
      blocks: [
        {
          type: "ul",
          items: [
            "Na het delen wordt de **volgende kaart van de stapel omgedraaid**: die kleur is deze ronde troef.",
            "Links van de deler begint iedereen te zeggen hoeveel slagen hij haalt, van 0 tot het aantal kaarten.",
            "De **deler biedt als laatste** en mag niet het getal kiezen waarmee alle biedingen samen precies het aantal slagen zijn. Zo zit er altijd iemand mis.",
          ],
        },
      ],
    },
    {
      heading: "De slagen spelen",
      blocks: [
        {
          type: "p",
          text: "De speler links van de deler komt uit. **Beken kleur** als je kunt; kun je dat niet, dan mag je elke kaart spelen en hoef je niet te troeven. De hoogste troef wint de slag, en zonder troef de hoogste kaart van de gevraagde kleur. Wie de slag haalt, komt uit in de volgende.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", trick: ["Ks", "Qs", "2h", "As"], lead: 1, winner: 2, ring: ["2h"] },
          alt: "Pip kwam uit met schoppenvrouw, Shelly speelde de aas, jij de heer en Hops, zonder schoppen, harten twee. Harten is troef en Hops haalt de slag.",
          caption: "Harten is troef. Hops heeft geen schoppen en speelt harten twee: de laagste troef gaat over de schoppenaas.",
        },
      ],
    },
    {
      heading: "Puntentelling",
      blocks: [
        {
          type: "ul",
          items: [
            "**Precies goed:** 10 punten plus 2 per slag. Een goed bod van 0 levert 10 punten op.",
            "**Mis:** min 2 punten voor elke slag te veel of te weinig. Bied je 1 en haal je er 3, dan krijg je −4.",
            "Na de laatste ronde wint de speler met de meeste punten.",
          ],
        },
        {
          type: "p",
          text: "Er bestaan veel huisregels: sommigen geven 3 of 5 punten per slag, spelen een ronde zonder troef of een blinde ronde. Spreek ze vooraf af.",
        },
      ],
    },
    {
      heading: "Plump en Oh Hell",
      blocks: [
        {
          type: "p",
          text: "Hetzelfde spel heet in Zweden **Plump** (zonder troef, 10 plus het aantal slagen, een gemist bod is een plump) en in Engeland **Oh Hell** (gedraaide troef, 10 plus het aantal slagen, 0 punten bij een mis). Op GameLake kies je de regels voor elk spel.",
        },
      ],
    },
  ],
  faq: [
    ["Moet je troeven bij Boerenbridge?", "Nee. Je moet kleur bekennen als je kunt, maar anders mag je elke kaart spelen."],
    ["Wat mag de deler niet bieden?", "Het getal waardoor alle biedingen samen precies het aantal slagen worden. Zo zit er elke ronde minstens één speler mis."],
    ["Hoeveel punten krijg je bij Boerenbridge?", "Precies goed: 10 plus 2 per slag. Ernaast: min 2 per slag verschil."],
    ["Met hoeveel mensen speel je Boerenbridge?", "Het leukst met 4 tot 6. Op GameLake speel je met Hops en zijn vrienden, of online met 1 tot 3 vrienden."],
  ],
  related: ["how-to-play-toepen"],
};

export default article;
