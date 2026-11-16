import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-toepen",
  slug: "toepen-regels",
  game: "toepen",
  title: "Toepen regels: zo werkt toepen, met vuile was en strafpunten",
  seoTitle: "Toepen regels en spelregels uitgelegd | GameLake",
  description:
    "De spelregels van toepen stap voor stap: vier kaarten, alleen de laatste slag telt, volgorde 10 9 8 7 A H V B, toepen, meegaan of passen, vuile was en strafpunten.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Toepen is een Nederlands kaartspel met bluf voor 2 tot 8 spelers en 32 kaarten. Iedereen krijgt **vier kaarten** en speelt vier slagen, maar **alleen de laatste slag telt**: wie die haalt, wint de hand en de rest krijgt strafpunten. Als je aan de beurt bent mag je **toepen** om de inzet te verhogen; de anderen **gaan mee of passen**. Heb je **10 strafpunten**, dan ben je af; wie als laatste overblijft, wint.",
  sections: [
    {
      heading: "Kaarten en spelers",
      blocks: [
        {
          type: "p",
          text: "Je speelt met 32 kaarten, de 7 tot en met de aas van elke kleur, en meestal met vier spelers die elk voor zichzelf spelen. De volgorde is bijzonder: in elke kleur is de **10 de hoogste kaart**, daarna 9, 8, 7, aas, heer, vrouw en **boer (de laagste)**. Er is geen troef. Alle regels hieronder kun je uitproberen in het [Toepen-spel van GameLake](/nl/spelletjes/toepen/), tegen Pip, Hops en Shelly.",
        },
      ],
    },
    {
      heading: "Een hand spelen",
      blocks: [
        {
          type: "ul",
          items: [
            "Iedereen krijgt **vier kaarten**. Wie de vorige hand won, komt uit in de eerste slag.",
            "**Beken kleur** als je kunt, anders mag je elke kaart spelen.",
            "De hoogste kaart van de gevraagde kleur wint de slag, en die speler komt uit in de volgende.",
            "Alleen de **vierde slag** telt. Wie die haalt, wint de hand; iedereen die nog meedoet krijgt strafpunten ter waarde van de inzet (eerst 1).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", trick: ["10h", "Ah", "Kh", "9h"], lead: 1, winner: 0, ring: ["10h"] },
          alt: "De laatste slag: Pip kwam uit met hartenaas, Hops speelde de heer, Shelly de negen en jij harten tien. Een pijl wijst naar jou.",
          caption: "De laatste slag. De 10 is de hoogste kaart bij toepen, dus jouw harten tien gaat over de aas en wint de hand.",
        },
      ],
    },
    {
      heading: "Toepen: meegaan of passen",
      blocks: [
        {
          type: "p",
          text: "Toepen maakt het spel spannend. Als je aan de beurt bent, mag je voordat je een kaart speelt **toepen** (op tafel kloppen): de inzet gaat één omhoog. Iedere andere speler beslist dan:",
        },
        {
          type: "ul",
          items: [
            "**Mee:** je speelt door voor de hogere inzet.",
            "**Passen:** je stapt nu uit en krijgt de inzet van voor de toep.",
          ],
        },
        {
          type: "p",
          text: "Je mag niet twee keer achter elkaar toepen; er moet eerst iemand anders getoept hebben. Je mag ook niet toepen als je daarmee over de grens zou kunnen gaan. Past iedereen, dan wint degene die toepte de hand. Omdat niemand je kaarten ziet, kun je ook met slechte kaarten toepen en hopen dat de rest past: dat is bluffen.",
        },
      ],
    },
    {
      heading: "Vuile was",
      blocks: [
        {
          type: "p",
          text: "Een hand met alleen azen, heren, vrouwen en boeren heet **vuile was**: de vier zwakste soorten kaarten. Voordat de eerste kaart gespeeld wordt, mag je die laten zien en vier nieuwe kaarten pakken. In sommige groepen mag je het ook zonder laten zien zeggen en mogen anderen het controleren; op GameLake laat je het altijd zien.",
        },
      ],
    },
    {
      heading: "Strafpunten en winnen",
      blocks: [
        {
          type: "p",
          text: "Strafpunten worden meestal met streepjes op een bierviltje bijgehouden. Heb je **10 strafpunten** (sommigen spelen tot 15), dan ben je af. Er wordt doorgespeeld tot er nog één speler over is: de winnaar.",
        },
      ],
    },
  ],
  faq: [
    ["Hoeveel kaarten krijg je bij toepen?", "Vier. Je speelt vier slagen en alleen de laatste beslist de hand."],
    ["Wat is de hoogste kaart bij toepen?", "De 10, daarna 9, 8, 7, aas, heer, vrouw en boer."],
    ["Wat gebeurt er als je past?", "Je doet niet meer mee aan die hand en krijgt strafpunten ter waarde van de inzet van voor de laatste toep."],
    ["Met hoeveel mensen kun je toepen?", "Met 2 tot ongeveer 8; met z'n vieren is het meest gebruikelijk. Op GameLake speel je met Hops en zijn vrienden, of online met 1 tot 3 vrienden."],
  ],
  related: ["how-to-play-klaverjassen"],
};

export default article;
