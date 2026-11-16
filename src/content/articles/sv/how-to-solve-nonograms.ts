import type { TranslatedArticle } from "../types";

const heartRows = ["1 1", "5", "5", "3", "1"];
const heartCols = ["2", "4", "4", "4", "2"];

const article: TranslatedArticle = {
  source: "how-to-solve-nonograms",
  slug: "nonogram",
  game: "nonograms",
  title: "Så löser du nonogram: Guide för nybörjare",
  seoTitle: "Så löser du nonogram: Guide för nybörjare | GameLake",
  description:
    "Lär dig lösa nonogram steg för steg: ledtrådar, överlappning, fyllda rader, onåbara rutor, kantlogik och färdiga rader, med diagram.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Lös ett nonogram genom att ta en rad eller kolumn i taget och bara markera rutor du kan bevisa. Börja med linjer där siffrorna tillsammans fyller hela linjen. Använd sedan **överlappningen**: skjut varje block så långt åt vänster och så långt åt höger det går, och fyll de rutor som blocket täcker i båda lägena. Kryssa över rutor som inget block når, och växla mellan rader och kolumner tills bilden dyker upp.",
  sections: [
    {
      heading: "Så fungerar ledtrådarna i nonogram",
      blocks: [
        {
          type: "p",
          text: "Ett nonogram är ett rutnät med siffror vid varje rad och ovanför varje kolumn. Varje siffra är ett **block** med fyllda rutor på den linjen, i ordning. ”3 1” betyder ett block på 3, minst en tom ruta och sedan ett block på 1. En 0 betyder att hela linjen är tom. Fyll varje linje så att den stämmer med sina siffror, så växer en pixelbild fram.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.#.", "#####", "#####", ".###.", "..#.."],
            rowClues: heartRows,
            colClues: heartCols,
          },
          alt: "Ett löst nonogram på 5 gånger 5 som visar ett hjärta. Radsiffror uppifrån: 1 1, 5, 5, 3, 1. Kolumnsiffror från vänster: 2, 4, 4, 4, 2.",
          caption:
            "Ett löst nonogram på 5×5: siffrorna beskriver ett hjärta. Vi löser det steg för steg i slutet av guiden.",
        },
        {
          type: "p",
          text: "Pusslen uppfanns i Japan i slutet av 1980-talet, av Non Ishida och, oberoende av honom, av pusselkonstruktören Tetsuya Nishio. Namnet nonogram kommer från ”Non” plus ”diagram”, och du ser dem också kallas griddlers, hanjie, picross eller måla efter siffror.",
        },
      ],
    },
    {
      heading: "Teknik 1: Linjer som går jämnt upp",
      blocks: [
        {
          type: "p",
          text: "Lägg ihop siffrorna och räkna med en lucka mellan varje par av block. Om summan är lika lång som linjen finns det bara ett sätt att placera blocken, och då kan du fylla hela linjen direkt. En siffra som är lika stor som linjen (som en 5 på en rad med 5 rutor) är det enklaste fallet.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["++++*+++++"],
            rowClues: ["4 5"],
          },
          alt: "En rad med 10 rutor och ledtråden 4 5: de fyra första rutorna är fyllda, den femte är överkryssad och de fem sista är fyllda.",
          caption:
            "4 + 1 lucka + 5 = 10, så den här raden på 10 rutor är klar på en gång.",
        },
      ],
    },
    {
      heading: "Teknik 2: Överlappningen (enkla rutor)",
      blocks: [
        {
          type: "p",
          text: "Det här är det mest användbara tricket i nonogram. Skjut ett block så långt det går åt ena hållet och sedan så långt det går åt andra hållet. Varje ruta som täcks **i båda lägena** måste vara fylld, oavsett var blocket egentligen ligger.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaaaaaa...", "...aaaaaaa", "...++++..."],
            rowClues: ["vänster", "höger", "7"],
          },
          alt: "Tre rader med 10 rutor. Den första visar ett block på 7 skjutet åt vänster, den andra samma block skjutet åt höger, och den tredje visar de fyra mittersta rutorna, som täcks i båda lägena, ifyllda.",
          caption:
            "En 7 på en rad med 10 rutor: skjuten åt vänster eller höger täcker den alltid de fyra mittersta rutorna.",
        },
        {
          type: "p",
          text: "Så räknar du snabbt: överlappningen är siffran minus det lediga utrymmet. Här är 10 − 7 = 3 lediga rutor, så 7 − 3 = 4 rutor är säkra. Alla block som är större än halva linjen ger dig något, även på en tom linje.",
        },
        {
          type: "p",
          text: "Det fungerar med flera block också. Packa ihop dem åt vänster med en lucka mellan varje, sedan åt höger, och jämför varje block med sig självt:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaa.aaaa..", "..aaa.aaaa", "..+...++.."],
            rowClues: ["vänster", "höger", "3 4"],
          },
          alt: "Tre rader med 10 rutor. Block på 3 och 4 packade åt vänster och sedan åt höger. I resultatet är ruta 3 (som 3:an täcker i båda lägena) och ruta 7 och 8 (som 4:an täcker i båda lägena) ifyllda.",
          caption:
            "Ledtråden 3 4 på en rad med 10 rutor: 3:an täcker alltid ruta 3, och 4:an täcker alltid ruta 7 och 8.",
        },
        {
          type: "tip",
          text: "Jämför bara ett block med **sig självt**. Där 3:an skjuten åt höger överlappar 4:an skjuten åt vänster är ingenting bevisat, eftersom det är olika block.",
        },
      ],
    },
    {
      heading: "Teknik 3: Kryssa över rutor som inget block når",
      blocks: [
        {
          type: "p",
          text: "När en linje väl har några fyllda rutor kan blocken inte glida lika fritt. Räkna ut hur långt varje block fortfarande kan nå. Varje ruta utanför alla blocks räckvidd måste vara tom, så kryssa över den (det kallas ibland **enkla mellanrum**).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*...#...**"],
            rowClues: ["4"],
          },
          alt: "En rad med 10 rutor och ledtråden 4. Ruta 5 är redan fylld. Ruta 1 samt ruta 9 och 10 är överkryssade; de fyra rutorna på var sida om ruta 5 är fortfarande öppna.",
          caption:
            "Den enda 4:an måste täcka den fyllda rutan, så den når högst 3 rutor åt vardera hållet. Ruta 1, 9 och 10 är uteslutna.",
        },
      ],
    },
    {
      heading: "Teknik 4: Tvinga fram från kanten",
      blocks: [
        {
          type: "p",
          text: "En fylld ruta i kanten av rutnätet (eller precis intill en överkryssad ruta) kan bara vara **början på det första blocket**. Då ligger hela blocket fast, och rutan efter det måste vara tom.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["#++*......"],
            rowClues: ["3 2"],
          },
          alt: "En rad med 10 rutor och ledtråden 3 2. Den första rutan är fylld, så ruta 2 och 3 fylls för att göra 3:an komplett, och ruta 4 kryssas över.",
          caption:
            "Den första rutan är fylld, så 3:an måste börja där: fyll två rutor till och kryssa över nästa.",
        },
        {
          type: "p",
          text: "En fylld ruta nära kanten fungerar på liknande sätt. På en rad där den första siffran är 3 betyder en fylld andra ruta att 3:an också måste täcka den tredje rutan, eftersom blocket inte kan börja längre åt vänster än kanten.",
        },
      ],
    },
    {
      heading: "Teknik 5: Färdiga block och färdiga linjer",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ett komplett block får ett kryss på varje sida.** Om ett block redan är lika långt som sin siffra måste rutorna precis före och efter det vara tomma.",
            "**En färdig linje kryssas över.** När alla blocken på en linje är ritade är alla andra rutor på den tomma. På GameLake slår du på **Auto ✕**, så sätter spelet ut kryssen åt dig.",
            "**En 0 rensar hela linjen.** Kryssa över varje ruta.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**#**##***"],
            rowClues: ["1 2"],
          },
          alt: "En rad med 10 rutor och ledtråden 1 2. Både 1:an och 2:an är redan ifyllda, så alla andra rutor är överkryssade.",
          caption:
            "Både 1:an och 2:an är ritade, så resten av raden är tom.",
        },
        {
          type: "p",
          text: "Kryss är lika viktiga som fyllda rutor. Varje kryss krymper utrymmet där ett block kan glida, vilket direkt hjälper överlappningen och räckviddsteknikerna på de linjer som korsar den.",
        },
      ],
    },
    {
      heading: "Allt tillsammans: lös ett hjärta på 5×5",
      blocks: [
        {
          type: "p",
          text: "Här är hjärtat från början av guiden, löst med inget annat än teknikerna ovan, där vi växlar mellan rader och kolumner:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: [".....", "+++++", "+++++", "..+..", "....."],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [1, 2, 3],
              },
              alt: "Steg 1: rad 2 och 3 är helt fyllda, och mittenrutan på rad 4 är fylld.",
              caption:
                "1. Rader: de två 5:orna fyller sina rader, och överlappningen för 3:an ger mittenrutan på rad 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["*...*", "#####", "#####", "*+#+*", "*...*"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [0, 1, 3, 4],
              },
              alt: "Steg 2: de yttre kolumnerna är kompletta, så deras andra rutor är överkryssade. 4:orna i kolumn 2 och 4 fyller rad 4.",
              caption:
                "2. Kolumner: de yttre 2:orna är färdiga, så kryssa över resten. 4:orna i kolumn 2 och 4 måste täcka rad 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x+*+x", "#####", "#####", "x###x", "x...x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [0],
              },
              alt: "Steg 3: på översta raden, med båda ändarna överkryssade, måste 1 1 ligga i ruta 2 och 4 med en lucka i mitten.",
              caption:
                "3. Rader: det finns bara tre rutor kvar på översta raden för 1 1, så den måste bli fylld, lucka, fylld.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x#x#x", "#####", "#####", "x###x", "x*+*x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [1, 2, 3],
              },
              alt: "Steg 4: 4:an i mittenkolumnen måste nå understa raden, och de understa rutorna i kolumn 2 och 4 är överkryssade. Hjärtat är klart.",
              caption:
                "4. Kolumner: mittenkolumnens 4 måste nå understa raden; kolumn 2 och 4 är klara. Löst!",
            },
          ],
        },
      ],
    },
    {
      heading: "Lös nonogram på GameLake",
      blocks: [
        {
          type: "p",
          text: "Varje nonogram på GameLake har kontrollerats av en lösare, så att det har en enda lösning som du kan nå **en linje i taget**, med bara den sortens resonemang som finns i den här guiden. Du behöver alltså aldrig gissa. Välj **Lätt** (5×5 till 8×8), **Medel** (10×10), **Svår** (15×15) eller dagsbilden **Dagligen**, som är 10×10.",
        },
        {
          type: "ul",
          items: [
            "Tryck på en ruta för att fylla den, eller dra längs en linje för att fylla flera. Byt till ✕, eller tryck och håll nere, för att kryssa över rutor.",
            "Lätt, Medel och Dagligen visar en felaktig ruta direkt; Medel och Dagligen ger dig tre liv. Svår kontrollerar ingenting förrän bilden är rätt, så använd kryss för att hålla reda på läget.",
            "Kört? **Lär mig** markerar de nästa rutorna du kan räkna ut och förklarar varför, med samma begrepp som ovan: en linje som går jämnt upp, överlappningen (för en 7 på en rad med 10: ”oavsett var den börjar måste de mellersta 4 rutorna vara fyllda”), rutor som inget block når, ett block som bara kan ligga på ett ställe eller en färdig linje att kryssa över.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Hur löser man ett nonogram?",
      "Ta en linje i taget. Fyll linjer där siffrorna tillsammans fyller hela längden, använd överlappningstricket på stora siffror, kryssa över rutor som inget block når och växla hela tiden mellan rader och kolumner.",
    ],
    [
      "Var ska jag börja i ett nonogram?",
      "Med de största siffrorna och linjerna som går jämnt upp, till exempel en 5 på en rad med 5 rutor eller 4 5 på en rad med 10. De ger dig rutor redan i ett tomt rutnät.",
    ],
    [
      "Måste man gissa i nonogram?",
      "Inte i ett välgjort pussel. Varje nonogram på GameLake går att lösa med logik, en linje i taget, och har en enda lösning.",
    ],
    [
      "Vad betyder en 0 i ett nonogram?",
      "Att linjen inte har några fyllda rutor alls, så du kan kryssa över varje ruta på den.",
    ],
    [
      "Vad kallas nonogram också?",
      "Griddlers, hanjie, picross och måla efter siffror är andra namn på samma sorts logikpussel med bilder.",
    ],
    [
      "Vem uppfann nonogram?",
      "Non Ishida och Tetsuya Nishio, oberoende av varandra, i Japan i slutet av 1980-talet. Namnet kommer från ”Non” och ”diagram”.",
    ],
  ],
  related: [
    "nonogram-techniques",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
