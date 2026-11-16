import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mancala",
  slug: "kalaha-regler",
  game: "mancala",
  title: "Så spelar du kalaha: regler för nybörjare",
  seoTitle: "Så spelar du kalaha: regler för nybörjare | GameLake",
  description:
    "Lär dig kalaharegler på fem minuter: start, sådd, extra drag, fångst och slut, med brädbilder och ett gratis spel att öva i.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "I kalaha tar du alla stenar från en av de sex groparna på din sida och lägger dem **en i taget** i groparna som följer, moturs, även i ditt eget förråd men aldrig i motståndarens. Landar sista stenen i **ditt förråd får du spela igen**. Landar den i en **tom grop på din sida** fångar du den och stenarna mittemot. När ena sidan är tom tar spelet slut, och den som har flest stenar i sitt förråd vinner.",
  sections: [
    {
      heading: "Det här behöver du och så ställer du upp",
      blocks: [
        {
          type: "p",
          text: "Mancala är namnet på en hel familj av ”sådd”-spel som spelats i Afrika, Mellanöstern och Asien i hundratals år. Den version som de flesta i Sverige känner som **kalaha** heter egentligen Kalah: ett bräde med två rader om **sex gropar** och ett stort **förråd** (kallas också kalaha eller mancala) i varje ände, plus **48 stenar**. Spelet blev populärt i USA i mitten av 1900-talet, när William Julius Champion Jr. började tillverka och sälja Kalah-set.",
        },
        {
          type: "ul",
          items: [
            "Sitt mitt emot varandra med brädet emellan, med långsidan mot dig.",
            "De sex groparna närmast dig är dina. Ditt förråd är den stora gropen i din **högra** ände.",
            "Lägg **fyra stenar** i var och en av de tolv groparna. Båda förråden är tomma från början.",
            "Bestäm vem som börjar. (Mot Hops på GameLake gör du alltid första draget.)",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
          },
          alt: "Ett kalahabräde i startläget: två rader med sex gropar och 4 stenar i varje, och ett tomt förråd i varje ände. Dina gropar är nedre raden och ditt förråd ligger till höger. Hops förråd ligger till vänster.",
          caption:
            "Starten: 4 stenar i varje grop och tomma förråd. Du spelar på nedre raden och samlar i förrådet till höger.",
        },
      ],
    },
    {
      heading: "Så går ett drag: att så ut stenarna",
      blocks: [
        {
          type: "p",
          text: "På din tur väljer du **en av dina egna gropar som har stenar i sig** och tar upp alla stenar i den. Sedan **sår** du ut dem: du lägger en sten i varje grop som följer, åt höger längs din rad, in i ditt förråd och vidare längs motståndarens rad från höger till vänster. Det är moturs runt brädet.",
        },
        {
          type: "ol",
          items: [
            "Ta upp alla stenar från en av dina gropar. Du får inte välja en grop på motståndarens sida, och du får inte hoppa över någon sten.",
            "Lägg en sten i varje grop i tur och ordning, med början i gropen närmast efter.",
            "Lägg en sten i **ditt eget förråd** när du passerar det.",
            "**Hoppa över motståndarens förråd.** Har du så många stenar att du går hela varvet fortsätter du in på din egen rad igen.",
          ],
        },
        {
          type: "tip",
          text: "Räknetrick: en grop med lika många stenar som antalet steg till ditt förråd slutar precis i förrådet. Gropen närmast förrådet behöver 1 sten, den före 2, och den längst bort 6.",
        },
      ],
    },
    {
      heading: "Regel 1: landa i ditt förråd och spela igen",
      blocks: [
        {
          type: "p",
          text: "Om den **sista** stenen du sår hamnar i ditt eget förråd får du **ett drag till** direkt. Det finns ingen gräns: slutar nästa drag också i förrådet spelar du igen, och igen. Att kedja ihop de här extradragen är den viktigaste färdigheten i spelet.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
            sow: 2,
          },
          alt: "Startbrädet med din tredje grop ringad. Dess fyra stenar är numrerade 1 till 4 när de landar i de följande tre groparna och i ditt förråd. Förrådet har en limegrön ring eftersom sista stenen landade där.",
          caption:
            "Det klassiska första draget: tredje gropen har 4 stenar och ligger 4 steg från ditt förråd, så den sista hamnar i förrådet (4) och du spelar igen.",
        },
      ],
    },
    {
      heading: "Regel 2: landa i din tomma grop och fånga",
      blocks: [
        {
          type: "p",
          text: "Om sista stenen landar i en **tom grop på din egen sida**, och gropen rakt **mittemot** har stenar, **fångar** du: du tar stenarna från den motsatta gropen plus din egen sista sten och lägger allt i ditt förråd. Sedan är din tur slut.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [2, 1, 0, 3, 2, 1, 12, 2, 1, 0, 5, 3, 2, 14],
            sow: 0,
          },
          alt: "Din första grop har 2 stenar och din tredje grop är tom, med 5 stenar i Hops grop mittemot. När du sår första gropen hamnar stenar i andra och tredje gropen. Orangea pilar för de 5 stenarna mittemot och din sista sten till ditt förråd.",
          caption:
            "Din första grop har 2 stenar, så den sista landar i din tomma tredje grop. Hops 5 stenar mittemot plus din 1 går till ditt förråd: en fångst på 6.",
        },
        {
          type: "p",
          text: "Tre saker ger **ingen** fångst: att landa i en tom grop på **motståndarens** sida, att landa i din tomma grop när gropen mittemot **också är tom**, och att landa i en grop på din sida som redan hade stenar. I alla de fallen blir stenen liggande där den hamnade och turen går vidare.",
        },
        {
          type: "p",
          text: "En grop som sås ett helt varv kan också fånga. Med **13 stenar** i en grop går du ett varv runt brädet (12 gropar och ditt förråd, utan motståndarens förråd) och sista stenen hamnar i gropen du började från, som du just tömde.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [13, 2, 3, 1, 0, 4, 6, 3, 2, 1, 4, 2, 3, 4],
            sow: 0,
          },
          alt: "Din första grop har 13 stenar. Stenarna är numrerade från 1 i nästa grop hela vägen runt brädet till 13, som landar i första gropen igen. Hops förråd hoppas över. Orangea pilar visar fångsten av gropen mittemot.",
          caption:
            "13 stenar går hela varvet och den 13:e landar i gropen du tömde. Du fångar de 4 stenarna mittemot (plus din egen): 5 till ditt förråd.",
        },
      ],
    },
    {
      heading: "Så tar spelet slut och vem som vinner",
      blocks: [
        {
          type: "p",
          text: "Spelet slutar så fort **alla sex groparna på ena sidan är tomma**. Den andra spelaren flyttar då alla stenar som ligger kvar på sin sida till sitt eget förråd. Räkna förråden: den som har **flest stenar** vinner. Det finns 48 stenar totalt, så oavgjort 24–24 är möjligt, och den som kommer upp i **25** i sitt förråd har redan vunnit.",
        },
        {
          type: "table",
          head: ["Situation", "Vad som händer"],
          rows: [
            ["Sista stenen landar i ditt förråd", "Du får ett drag till"],
            [
              "Sista stenen landar i din tomma grop och gropen mittemot har stenar",
              "Du fångar båda till ditt förråd, turen är slut",
            ],
            ["Sista stenen landar någon annanstans", "Turen går till motståndaren"],
            ["Sådden passerar motståndarens förråd", "Hoppa över det"],
            [
              "En rad är helt tom",
              "Spelet är slut, stenarna på andra raden går till sin ägare",
            ],
            ["Fler än 24 stenar i ditt förråd", "Du kan inte förlora"],
          ],
          caption: "Hela kalaha på ett kort.",
        },
      ],
    },
    {
      heading: "Vanliga regelmissar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Lägger du en sten i motståndarens förråd?** Nej. Bara ditt eget förråd får stenar när du sår.",
            "**Kan du fånga från motståndarens tomma grop?** Nej. Bara tomma gropar på din egen sida fångar.",
            "**Får startgropen en sten när du går hela varvet?** Ja: med 13 stenar eller fler fortsätter du och lägger en sten även i den.",
            "**Vem får de stenar som blir över på slutet?** I Kalah behåller var och en stenarna på sin egen sida. Vissa husregler ger dem till den som tömde sin rad. GameLake följer standardregeln för Kalah.",
            "**Är det samma sak som Oware eller Mangala?** De är kusiner med andra regler. Oware (Awalé) har inga förråd på brädet och fångar gropar med 2 eller 3 stenar, och traditionell turkisk Mangala fångar också genom att göra motståndarens grop jämn. Reglerna på den här sidan gäller Kalah.",
          ],
        },
      ],
    },
    {
      heading: "Öva mot Hops",
      blocks: [
        {
          type: "p",
          text: "Det snabbaste sättet att lära sig är att spela några partier. I [Kalaha på GameLake](/games/mancala/) kan du möta sköldpaddan Hops på Lätt, Medel eller Svår, spela **På samma telefon** med en vän eller använda **Spela mot en vän** för att möta någon online. Stenarna läggs ut en i taget så att du kan följa varje drag, antalet syns på varje grop, och **Lär mig** lyser upp en bra grop och förklarar varför, oavsett om det är ett extradrag, en fångst eller en hög att skydda.",
        },
        {
          type: "p",
          text: "När reglerna sitter, läs [Så vinner du i kalaha](/guides/mancala-strategy/) för de drag som skickliga spelare letar efter. Prova sedan **Dagligen**: en slutspelsställning där du måste slå Hops perfekta spel.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur många stenar läggs i varje grop i kalaha?",
      "Fyra stenar i var och en av de 12 små groparna, 48 totalt. De två förråden är tomma från början. Vissa set spelas med 3 eller 6 per grop för ett kortare eller längre spel, men 4 är standard.",
    ],
    [
      "Åt vilket håll flyttar man i kalaha?",
      "Moturs: från gropen du väljer, åt höger längs din egen rad, in i ditt förråd i högra änden och sedan längs motståndarens rad från höger till vänster.",
    ],
    [
      "Får man spela igen om man landar i sitt förråd?",
      "Ja. Landar din sista sten i ditt eget förråd får du ett drag till, så många gånger i rad som du klarar.",
    ],
    [
      "Vad händer om sista stenen landar i en tom grop?",
      "Är det din egen grop och gropen mittemot har stenar fångar du de stenarna och din egen sista sten till ditt förråd. Annars händer ingenting och din tur är slut.",
    ],
    [
      "Hur slutar kalaha?",
      "När alla sex groparna på ena sidan är tomma. Var och en lägger stenarna som ligger kvar på sin egen sida i sitt förråd, och det största förrådet vinner.",
    ],
    [
      "Vem börjar i kalaha, och spelar det någon roll?",
      "Man singlar slant eller turas om. Att börja är en fördel: datoranalys av standardspelet med 6 gropar och 4 stenar visar att den som börjar kan tvinga fram vinst med perfekt spel.",
    ],
  ],
  related: [
    "mancala-strategy",
    "how-to-play-checkers",
    "how-to-play-reversi",
    "how-to-play-dominoes",
  ],
};

export default article;
