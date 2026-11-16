import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-chinese-checkers",
  slug: "kinaschack-regler",
  game: "chinesecheckers",
  title: "Så spelar du kinaschack: regler och uppställning",
  seoTitle: "Så spelar du kinaschack: regler och start | GameLake",
  description:
    "Regler för kinaschack för 2–6 spelare: uppställning, steg och hopp, hoppkedjor, målhörnet, blockerade mål och hur du vinner.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Kinaschack spelas på en **sexuddig stjärna** av **2, 3, 4 eller 6 spelare**, som var och en har **10 kulor** i en udde av stjärnan. På din tur flyttar du en kula: antingen **ett steg** till ett tomt hål bredvid, eller ett **hopp** över en enda kula (av vilken färg som helst) till det tomma hålet precis bakom, och du kan **hoppa i kedja** så länge du kan. Inget slås ut. Först med att **fylla triangeln mitt emot sin startudde** vinner.",
  sections: [
    {
      heading: "Brädet och uppställningen",
      blocks: [
        {
          type: "p",
          text: "Brädet är en stjärna med **121 hål**: en sexhörning i mitten med en triangel på 10 hål på var och en av de sex sidorna. Varje spelare väljer en färg och fyller en triangel med sina **10 kulor**. Ditt mål är triangeln **rakt mitt emot**.",
        },
        {
          type: "table",
          head: ["Spelare", "Starttrianglar"],
          rows: [
            ["2", "Två uddar mitt emot varandra"],
            ["3", "Var annan udde, så att ingen startar mitt emot någon"],
            ["4", "Två par av uddar mitt emot varandra"],
            ["6", "Alla sex uddar"],
          ],
          caption: "Fem spelare går inte att spela rättvist: en av dem skulle sakna motståndare mitt emot.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            tint: [
              { camp: 3, color: 0 },
              { camp: 0, color: 1 },
            ],
          },
          alt: "Ett stjärnbräde med tio rosa kulor i den nedre udden och tio limegröna kulor i den övre udden. Varje spelares måludde är färgad i spelarens färg: rosa upptill, lime nedtill.",
          caption: "Ett spel för två: rosa startar nedtill och tävlar mot toppen, lime gör tvärtom.",
        },
      ],
    },
    {
      heading: "Förflyttning: steg och hopp",
      blocks: [
        {
          type: "p",
          text: "Spelarna turas om att flytta **en kula** per tur. Ett drag är antingen:",
        },
        {
          type: "ul",
          items: [
            "**Ett steg:** flytta till något av de sex hålen precis intill kulan, om det är tomt.",
            "**Ett hopp:** hoppa över **en** angränsande kula, din egen eller någon annans, till det tomma hålet rakt bakom.",
          ],
        },
        {
          type: "p",
          text: "Efter ett hopp får du **hoppa igen** från platsen där du landade, i vilken riktning du vill och så många gånger du kan. Den här kedjan är spelets hjärta: en bra kedja kan ta dig över halva brädet på en enda tur. Du kan inte blanda steg och hopp: ett steg avslutar din tur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            marbles: ["-3,4:0", "-2,2:1"],
            path: ["-3,5", "-3,3", "-1,1"],
          },
          alt: "Stjärnbrädet. En rosa kula i främsta raden av den nedre udden hoppar över en rosa kula strax framför, sedan över en limegrön kula, och landar två hål längre fram. Det visas med en streckad linje som slutar i en limegrön ring.",
          caption: "Två hopp på en tur: över din egen kula och sedan över en motståndares. Inget slås ut, båda ligger kvar.",
        },
      ],
    },
    {
      heading: "Inget slås ut",
      blocks: [
        {
          type: "p",
          text: "Till skillnad från dam **ligger kulorna kvar på brädet** när du hoppat över dem. Andras kulor är bara språngbrädor, och det är dina egna också. Därför blir mitten av brädet trång och livlig när ni är fler som spelar.",
        },
      ],
    },
    {
      heading: "Att nå målhörnet",
      blocks: [
        {
          type: "p",
          text: "När en kula har nått din måltriangel får den röra sig **inuti** den, men inte lämna den igen. Först med att fylla **alla 10 hål** i sitt mål vinner.",
        },
        {
          type: "p",
          text: "**Blockeringsregeln:** en motståndare kan lämna en kula kvar i ditt mål för att stoppa dig. Enligt den vanliga moderna regeln, som används på GameLake, vinner du så fort **alla hål i ditt mål är fyllda** och **minst en** av kulorna där är din. Det lönar sig alltså aldrig att slå sig ner i någon annans triangel.",
        },
      ],
    },
    {
      heading: "Spela på GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "Spela [kinaschack](/games/chinese-checkers/) mot sköldpaddan Hops på **Lätt, Medel eller Svår**, med hans kompisar från dammen vid större bord.",
            "Välj **På samma telefon** för att skicka enheten runt, eller **Spela mot en vän** och skicka en länk: 2, 3, 4 eller 6 spelare.",
            "Tryck på en kula (eller dra den) och sedan på ett lysande hål: en liten prick är ett steg, en ring är ett hopp.",
            "Kört fast? **Lär mig** visar ett bra drag och förklarar varför.",
          ],
        },
        {
          type: "p",
          text: "Vill du ha taktik som stegar och hur du undviker eftersläntrare? Läs vår [strategiguide för kinaschack](/guides/chinese-checkers-strategy/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur många kulor har varje spelare i kinaschack?",
      "Tio, som fyller en udde av stjärnan.",
    ],
    [
      "Får man hoppa över sina egna kulor i kinaschack?",
      "Ja. Du kan hoppa över vilken enskild kula som helst, din egen eller en motståndares, så länge hålet precis bakom är tomt.",
    ],
    [
      "Får man hoppa mer än en gång i kinaschack?",
      "Ja. Efter ett hopp kan du fortsätta hoppa från där du landar, i vilken riktning som helst, så länge varje hopp är giltigt.",
    ],
    [
      "Kan fem personer spela kinaschack?",
      "Inte rättvist: en spelare skulle sakna motståndare mitt emot. Spelet spelas av 2, 3, 4 eller 6.",
    ],
    [
      "Vad händer om någon lämnar kulor i min triangel?",
      "Enligt den moderna regeln vinner du så fort alla hål i ditt mål är fyllda och minst en kula där är din.",
    ],
    [
      "Kommer kinaschack från Kina?",
      "Nej. Spelet uppfanns i Tyskland 1892 under namnet Stern-Halma. Namnet Chinese Checkers kom från amerikanska försäljare i slutet av 1920-talet.",
    ],
  ],
  related: ["chinese-checkers-strategy", "how-to-play-checkers", "checkers-rules-jumps-kings", "how-to-play-reversi"],
};

export default article;
