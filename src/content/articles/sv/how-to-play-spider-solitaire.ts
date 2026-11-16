import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-spider-solitaire",
  slug: "harpan-regler",
  game: "spider",
  title: "Så spelar du Harpan (Spider Solitaire)",
  seoTitle: "Harpan: regler och uppställning | GameLake",
  description:
    "Regler och uppställning för Harpan: två kortlekar, tio kolumner, 1, 2 eller 4 färger. Så delar du, bygger, flyttar sviter och vinner, med bilder.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Harpan (Spider Solitaire) spelas med **två kortlekar** (104 kort). Lägg ut **54 kort i tio kolumner**, sex i var och en av de fyra första och fem i de sex andra, och vänd bara det översta kortet upp. De övriga **50** blir talongen. Bygg nedåt i valör oavsett färg, men bara **sviter i samma färg** kan flyttas ihop. En hel svit från **kung till ess i en färg** försvinner från bordet, och när alla åtta sviter är borta har du vunnit.",
  sections: [
    {
      heading: "Det här behöver du",
      blocks: [
        {
          type: "p",
          text: "Harpan spelas med två vanliga kortlekar på 52 kort som blandas ihop, utan jokrar. Spelet finns i tre varianter, uppkallade efter hur många färger som används:",
        },
        {
          type: "ul",
          items: [
            "**1 färg:** alla 104 kort är spader (åtta uppsättningar från ess till kung). Den lättaste varianten.",
            "**2 färger:** spader och hjärter, fyra uppsättningar av vardera.",
            "**4 färger:** två hela kortlekar, två uppsättningar av varje färg. Klassikern, och mycket svårare.",
          ],
        },
        {
          type: "p",
          text: "Med riktiga kort spelar du nästan alltid med 4 färger, eftersom de andra varianterna kräver åtta uppsättningar spader. På skärmen kan du välja fritt: på GameLake är **Lätt** 1 färg, **Medel** 2 färger och **Svår** 4 färger.",
        },
      ],
    },
    {
      heading: "Så ställer du upp Harpan",
      blocks: [
        {
          type: "ol",
          items: [
            "Blanda båda kortlekarna ordentligt tillsammans.",
            "Lägg ut **tio kolumner** från vänster till höger, alla med baksidan upp. Gå varv efter varv längs raden tills du har lagt ut **54 kort**. De fyra första kolumnerna får **6 kort** och de sex andra **5**.",
            "Vänd det **översta kortet** i varje kolumn med framsidan upp.",
            "Lägg de återstående **50 korten** med baksidan upp som talong. De delas ut i **fem omgångar om tio**, ett kort på varje kolumn.",
            "Lämna plats för de färdiga sviterna. Det finns inga grundhögar att bygga upp: kompletta svitar från kung till ess försvinner helt enkelt från bordet.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 50 }],
            topLabels: [
              { from: 0, to: 3, text: "Talong: 50 kort = 5 givar à 10" },
            ],
            columns: [
              { down: 5, up: ["Q♠"] },
              { down: 5, up: ["8♠"] },
              { down: 5, up: ["6♠"] },
              { down: 5, up: ["Q♠"] },
              { down: 4, up: ["J♠"] },
              { down: 4, up: ["7♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["10♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["5♠"] },
            ],
            numbers: true,
          },
          alt: "En given Harpan: talongen med 50 kort uppe till vänster och tio kolumner under. Kolumn 1 till 4 har fem nedvända kort och ett uppvänt kort, kolumn 5 till 10 har fyra nedvända kort och ett uppvänt kort. De uppvända korten är dam, 8, 6, dam, knekt, 7, 4, 10, 4 och 5 i spader.",
          caption:
            "En riktig giv med 1 färg från GameLake: 6 kort i var och en av de fyra första kolumnerna, 5 i resten, 54 kort totalt.",
        },
        {
          type: "tip",
          text: "Snabbkoll: 4 × 6 + 6 × 5 = 54 kort på bordet, och 104 − 54 = 50 i talongen. Om din talong inte är 50 kort är någon kolumn för kort.",
        },
      ],
    },
    {
      heading: "Reglerna",
      blocks: [
        {
          type: "h3",
          text: "Bygga nedåt",
        },
        {
          type: "p",
          text: "Du kan lägga ett uppvänt kort på vilket kort som helst som är **en valör högre**, oavsett färg: en hjärter 7 på en spader 8 är helt okej. Inget kan läggas på ett ess, och en kung kan bara läggas i en tom kolumn.",
        },
        {
          type: "h3",
          text: "Flytta sviter: bara i samma färg",
        },
        {
          type: "p",
          text: "Det är den här regeln som gör Harpan annorlunda. Du kan lyfta en grupp kort och flytta den i ett drag, men **bara om den är en svit i en och samma färg**, till exempel 8♠ 7♠ 6♠. En blandad svit som 9♥ 8♠ kan ligga kvar i en kolumn, men kan inte flyttas som grupp: du måste flytta 8♠ först.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 2, up: ["10♠", "9♥", "8♠", "7♠"] },
              { down: 3, up: ["9♠"] },
            ],
            ring: ["c0.2-"],
            warn: ["c0.1"],
            arrows: [["c0.2", "c1+"]],
            note: "8♠ 7♠ flyttas ihop; 9♥ bryter sviten",
          },
          alt: "Kolumn 1 har två nedvända kort under spader 10, hjärter 9, spader 8 och spader 7. Spader 8 och 7 är ringade i limegrönt, och en pil flyttar dem till spader 9 i kolumn 2. Hjärter 9 är ringad i orange.",
          caption:
            "Spader 8 och 7 har samma färg, så de flyttas som ett par till spader 9. Hjärter 9 har en annan färg och kan inte följa med.",
        },
        {
          type: "h3",
          text: "Vända kort och tomma kolumner",
        },
        {
          type: "p",
          text: "När du flyttar bort det sista uppvända kortet i en kolumn vänds kortet under det upp. När en kolumn är helt tom kan **vilket kort som helst** eller vilken svit i samma färg som helst läggas dit, inte bara en kung som i vanlig patiens. Tomma kolumner är det mest användbara du kan ha i spelet.",
        },
        {
          type: "h3",
          text: "Dela ut från talongen",
        },
        {
          type: "p",
          text: "När du inte har fler bra drag delar du ut tio kort från talongen, **ett uppvänt kort på varje kolumn**. Du kan inte dela ut så länge någon kolumn är tom, så fyll luckorna först. (Det enda undantaget på GameLake är precis i slutet, när det ligger färre än tio kort på bordet.) Efter fem givar är talongen slut.",
        },
        {
          type: "h3",
          text: "Fullborda en svit",
        },
        {
          type: "p",
          text: "Så fort en kolumn slutar med **alla tretton kort i en färg, från kung ner till ess**, försvinner sviten från bordet. På GameLake flyger den iväg av sig själv. Gör det åtta gånger (8 × 13 = 104 kort) och du har vunnit.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                down: 1,
                up: ["K♥", "Q♥", "J♥", "10♥", "9♥", "8♥", "7♥", "6♥"],
              },
              { down: 2, up: ["5♥", "4♥", "3♥", "2♥", "A♥"] },
            ],
            ring: ["c0.0-"],
            arrows: [["c1.0", "c0+"]],
            note: "K till A i en färg: sviten försvinner från bordet",
          },
          alt: "Kolumn 1 innehåller en hjärtersvit från kung ner till 6 ovanpå ett nedvänt kort. Kolumn 2 innehåller hjärter 5, 4, 3, 2 och ess, och en pil flyttar dem till hjärter 6.",
          caption:
            "När du flyttar hjärter 5 till ess till hjärter 6 blir sviten kung till ess i hjärter komplett. Då försvinner alla tretton kort och det nedvända kortet vänds upp.",
        },
      ],
    },
    {
      heading: "1, 2 eller 4 färger: vilken ska du spela?",
      blocks: [
        {
          type: "table",
          head: ["Färger", "På GameLake", "Så känns det"],
          rows: [
            [
              "1 färg",
              "Lätt",
              "Alla sviter har samma färg, så alla sviter kan flyttas. Det bästa stället att lära sig dragen.",
            ],
            [
              "2 färger",
              "Medel och Dagligen",
              "Du måste hålla spader och hjärter isär för att kunna flytta långa sviter. Steget som många tycker är mest tillfredsställande.",
            ],
            [
              "4 färger",
              "Svår",
              "Långa sviter i samma färg är sällsynta, så tomma kolumner och Ångra betyder mycket. Många givar går inte att vinna ens med noggrant spel.",
            ],
          ],
        },
        {
          type: "p",
          text: "Harpan har spelats med riktiga kort sedan åtminstone mitten av 1900-talet, och blev enormt populärt när Microsoft levererade det till Windows (första gången i paketet Plus! 98), med samma nivåer med 1, 2 och 4 färger. Om du är ny: börja med 1 färg. Reglerna är desamma, det är bara mindre att reda ut.",
        },
      ],
    },
    {
      heading: "Så tar spelet slut",
      blocks: [
        {
          type: "ul",
          items: [
            "**Du vinner** när alla åtta sviter har lämnat bordet.",
            "**Du har kört fast** när talongen är slut och inget drag hjälper. Med riktiga kort är det slutet. På GameLake kan du Ångra upp till 40 drag och pröva en annan väg.",
          ],
        },
        {
          type: "p",
          text: "På GameLake trycker du på ett kort för att skicka det till det bästa stället (ett kort i samma färg först), eller så drar du det. Med **Lär mig** markerar Hops ett bra drag och förklarar varför, till exempel att det vänder upp ett dolt kort eller tömmer en kolumn. När du kan reglerna kan du läsa [strategi för Harpan](/guides/spider-solitaire-strategy/) för att vinna fler spel.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur ställer man upp Harpan?",
      "Blanda två kortlekar och lägg ut 54 kort i tio kolumner: 6 kort i var och en av de fyra första, 5 i de sex andra. Vänd det översta kortet i varje kolumn med framsidan upp och spara de andra 50 korten som talong, som delas ut tio åt gången.",
    ],
    [
      "Kan man flytta vilken svit som helst i Harpan?",
      "Nej. Du kan lägga vilket kort som helst på ett kort som är en valör högre, men bara sviter i samma färg kan flyttas ihop. Sviter med blandade färger måste tas isär ett kort i taget.",
    ],
    [
      "Vad kan läggas i en tom kolumn i Harpan?",
      "Vilket kort eller vilken svit i samma färg som helst. Till skillnad från vanlig patiens behöver det inte vara en kung.",
    ],
    [
      "Varför kan jag inte dela ut nya kort i Harpan?",
      "Varje kolumn måste ha minst ett kort innan du delar ut. Flytta först ett kort eller en svit till den tomma kolumnen och dela sedan ut.",
    ],
    [
      "Är Harpan svårare än vanlig patiens?",
      "Med 1 färg är det ofta lättare. Med 2 eller 4 färger är det svårare, eftersom bara sviter i samma färg flyttas ihop och du inte kan se vad de fem givarna för med sig.",
    ],
  ],
  related: [
    "spider-solitaire-strategy",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
