import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-solitaire",
  slug: "lagga-patiens",
  game: "solitaire",
  title: "Lägga patiens: så spelar du, regler för nybörjare",
  seoTitle: "Lägga patiens: regler för nybörjare | GameLake",
  description:
    "Lär dig reglerna i klassisk patiens (Klondike) och följ ett riktigt första spel drag för drag: grundhögar, kolumner, talongen och tomma kolumner.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "I patiens ska du flytta alla 52 korten till **fyra grundhögar**, en per färg, från **ess till kung**. I de sju kolumnerna bygger du **nedåt i växlande färger** (en röd 6:a på en svart 7:a), vänder upp varje nedvänt kort du frilägger och lägger bara en **kung** i en tom kolumn. När du inte har några drag kvar vänder du kort från talongen.",
  sections: [
    {
      heading: "Det här försöker du göra",
      blocks: [
        {
          type: "p",
          text: "Kortspelet som de flesta i Sverige bara kallar patiens heter egentligen **Klondike**. Du spelar ensam med en vanlig kortlek på 52 kort. Du vinner när alla kort ligger sorterade på de fyra grundhögarna: alla spader från ess till kung på en hög, alla hjärter på en annan, och så vidare.",
        },
        {
          type: "p",
          text: "I början delas 28 kort ut i sju kolumner (**spelytan**). Bara det översta kortet i varje kolumn ligger med framsidan upp, och de övriga 24 korten väntar nedvända i **talongen**. Spelar du med riktiga kort visar [så lägger du upp patiens](/guides/how-to-set-up-solitaire/) utdelningen steg för steg. Den här guiden handlar om vad som händer sedan: reglerna och ett första spel som vi spelar drag för drag.",
        },
      ],
    },
    {
      heading: "Reglerna i patiens",
      blocks: [
        {
          type: "table",
          head: ["Var", "Vad du kan göra"],
          rows: [
            [
              "Grundhögar",
              "Börja varje hög med ett ess och lägg sedan på 2, 3, 4… i **samma färg**, upp till kungen.",
            ],
            [
              "Kolumner",
              "Lägg ett kort på ett uppvänt kort som är **en nivå högre** och har **motsatt färg**: en svart 9:a på en röd 10:a.",
            ],
            [
              "Följder",
              "Flytta en följd av uppvända kort tillsammans, så länge dess översta kort passar där det ska läggas.",
            ],
            [
              "Nedvända kort",
              "När det sista uppvända kortet lämnar en kolumn vänder du upp kortet under.",
            ],
            [
              "Tomma kolumner",
              "Bara en kung, eller en följd som börjar med en kung, får läggas där.",
            ],
            [
              "Talong och kasthög",
              "Vänd kort från talongen till kasthögen. Bara det översta kortet i kasthögen kan spelas.",
            ],
          ],
          caption: "De sex reglerna som täcker hela spelet.",
        },
        {
          type: "p",
          text: "Två detaljer förvirrar nybörjare. För det första **växlar färgen, men klöver, ruter och så vidare spelar ingen roll** i kolumnerna: både hjärter 8 och ruter 8 kan läggas på klöver 9. För det andra är ordningen fast: dam på kung, knekt på dam, och inget kort läggs på ett ess i kolumnerna. Essen hör hemma i grundhögarna. I spelet visas ess som A, dam som Q och knekt som J.",
        },
        {
          type: "p",
          text: "När talongen är slut vänder du kasthögen och då blir den talong igen. I det klassiska spelet, och på GameLake, får du gå igenom talongen hur många gånger du vill. Vissa poängsystem, som Vegas-poäng, begränsar antalet varv.",
        },
      ],
    },
    {
      heading: "Ditt första spel, drag för drag",
      blocks: [
        {
          type: "p",
          text: "Här är en riktig giv från nivån Lätt på GameLake, där du drar ett kort i taget från talongen. Varje drag nedan är kontrollerat mot spelets egna regler, så du kan följa med med en kortlek eller bara läsa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 24 },
              {},
              null,
              { text: "A" },
              { text: "A" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Talong" },
              { from: 1, to: 1, text: "Kasthög" },
              { from: 3, to: 6, text: "Grundhögar" },
            ],
            columns: [
              { up: ["K♠"] },
              { down: 1, up: ["7♠"] },
              { down: 2, up: ["A♠"] },
              { down: 3, up: ["J♥"] },
              { down: 4, up: ["J♣"] },
              { down: 5, up: ["Q♦"] },
              { down: 6, up: ["A♣"] },
            ],
            arrows: [
              ["c2", "t3"],
              ["c6", "t4"],
              ["c5", "c0+"],
            ],
            numbers: true,
          },
          alt: "En ny patiensgiv. Kolumn 1 till 7 visar K♠, 7♠, A♠, J♥, J♣, Q♦ och A♣ med framsidan upp. Pilar skickar spader ess och klöver ess till grundhögarna och ruter dam på spader kung.",
          caption:
            "Startläget. Båda essen går direkt hem, och den röda damen passar på den svarta kungen.",
        },
        {
          type: "ol",
          items: [
            "**A♠ till en grundhög.** Ess går alltid upp med en gång. Kolumn 3 vänder upp en 5♥.",
            "**A♣ till en grundhög.** Kolumn 7 vänder upp en 8♦.",
            "**Q♦ på K♠.** Röd dam på svart kung. Kolumn 6 vänder upp en K♣.",
            "**J♣ på Q♦.** Svart knekt på röd dam, så följden i kolumn 1 växer. Kolumn 5 vänder upp en 6♦.",
            "**7♠ på 8♦.** Kolumn 2 förlorar sitt enda nedvända kort och visar en 6♠.",
            "**6♦ på 7♠.** Följden i kolumn 7 blir 8♦ 7♠ 6♦, och kolumn 5 vänder upp en 6♣.",
            "**5♥ på 6♠.** Kolumn 3 vänder upp sitt sista dolda kort, en J♠.",
          ],
        },
        {
          type: "p",
          text: "Sju drag, sju dolda kort uppvända, och talongen är orörd. Det är en vana värd att skaffa sig: **titta på kolumnerna först**, och dra bara kort när de inte har något mer att ge.",
        },
        {
          type: "p",
          text: "Nu finns inget nyttigt kvar på spelytan (Q♦ och J♣ skulle kunna flyttas till K♣, men då skyfflar du dem bara runt), så det är dags för talongen. Det första kortet är 7♥, som inte har någonstans att ta vägen: det behöver en svart 8:a, och ingen syns. Nästa är 5♠, som går på 6♦. Sedan kommer 2♥, som får vänta på sitt ess, och 4♠, som går på 5♥.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 20 },
              { card: "2♥" },
              null,
              { card: "A♠" },
              { card: "A♣" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Talong" },
              { from: 1, to: 1, text: "Kasthög" },
              { from: 3, to: 6, text: "Grundhögar" },
            ],
            columns: [
              { up: ["K♠", "Q♦", "J♣"] },
              { up: ["6♠", "5♥", "4♠"] },
              { up: ["J♠"] },
              { down: 3, up: ["J♥"] },
              { down: 2, up: ["6♣"] },
              { down: 4, up: ["K♣"] },
              { down: 5, up: ["8♦", "7♠", "6♦", "5♠"] },
            ],
            ring: ["t1", "c6.0-"],
            numbers: true,
          },
          alt: "Samma spel några drag senare. Spader ess och klöver ess ligger på grundhögarna, hjärter 2 ligger i kasthögen, kolumn 1 har K♠ Q♦ J♣, kolumn 2 har 6♠ 5♥ 4♠, och kolumn 7 har fem nedvända kort under följden 8♦ 7♠ 6♦ 5♠.",
          caption:
            "Nio drag och fyra dragningar in. Hjärter 2 väntar på sitt ess, och kolumn 7 döljer fortfarande fem kort, så dit ska du gräva härnäst.",
        },
        {
          type: "p",
          text: "Härifrån fortsätter spelet på samma sätt: fortsätt vända kort från talongen, spela det som passar, och varje gång ett dolt kort dyker upp tittar du på hela bordet igen. Den här givan går att vinna, precis som varje giv på GameLake.",
        },
      ],
    },
    {
      heading: "Så slutar ett spel",
      blocks: [
        {
          type: "ul",
          items: [
            "**Du vinner** när alla 52 kort ligger i grundhögarna. När varje kort är uppvänt och talongen är tom är resten en formalitet: på GameLake dyker en knapp upp som skickar hem alla kort åt dig.",
            "**Du har kört fast** när du gått igenom hela talongen utan att kunna spela ett enda kort. Med riktiga kort är spelet då slut. På GameLake kan du ångra drag och prova en annan väg.",
          ],
        },
        {
          type: "tip",
          text: "Har du flyttat ett kort till en grundhög för tidigt? På GameLake kan du dra tillbaka det ner på en kolumn, vilket många nybörjare inte vet. Det är ofta draget som får ett fastkört spel att lossna.",
        },
      ],
    },
    {
      heading: "Lägga patiens med riktiga kort",
      blocks: [
        {
          type: "p",
          text: "Reglerna är exakt desamma med en vanlig kortlek. Några saker gör det smidigare:",
        },
        {
          type: "ul",
          items: [
            "**Lägg kolumnerna överlappande** nedåt så att du kan läsa varje uppvänt kort. De nedvända korten kan ligga nästan ovanpå varandra.",
            "**Håll talongen i handen** och vänd kort till kasthögen ett i taget (eller tre i taget i den svårare versionen).",
            "**Bestäm husregler med dig själv** innan du börjar: dra 1 eller dra 3, och hur många varv genom talongen du tillåter. Båda funkar, men ändra dem inte mitt i spelet.",
            "**Ingen ångra-knapp.** Med riktiga kort är varje drag slutgiltigt, så stanna upp innan drag som inte går att ta tillbaka, som att skicka ett kort till en grundhög.",
          ],
        },
        {
          type: "p",
          text: "Inte varje blandad giv går att vinna, ens med perfekt spel, så ett förlorat spel med riktiga kort är inte alltid ditt fel. Online på GameLake kontrolleras varje giv av en lösare först.",
        },
      ],
    },
    {
      heading: "Nybörjarmisstag att undvika",
      blocks: [
        {
          type: "ul",
          items: [
            "**Att dra kort innan du tittat på kolumnerna.** Först kolumnerna, sedan talongen.",
            "**Att bygga i samma färg.** En röd 5:a kan inte läggas på en röd 6:a, hur frestande det än är.",
            "**Att tömma en kolumn utan någon kung att fylla den med.** Bara en kung kan använda platsen.",
            "**Att glömma kolumnerna till höger.** De gömmer flest kort, upp till sex i kolumn 7.",
          ],
        },
        {
          type: "p",
          text: "Redo för mer? [Så vinner du patiens](/guides/how-to-win-solitaire/) har tio strategier, från att välja rätt kung till när du ska hålla inne kort från grundhögarna. Vill du ha ett svårare kortspel? Prova [Harpan](/guides/how-to-play-spider-solitaire/) eller [FreeCell](/guides/how-to-play-freecell/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur spelar man patiens steg för steg?",
      "Lägg ut sju kolumner (1 till 7 kort, översta kortet uppvänt) och behåll 24 kort som talong. Flytta essen till grundhögarna, bygg kolumnerna nedåt i växlande färger, vänd upp dolda kort när du frilägger dem och dra från talongen när du inte har fler drag. Sortera varje färg från ess till kung för att vinna.",
    ],
    [
      "Kan man lägga vilket kort som helst i en tom kolumn i patiens?",
      "Nej. I klassisk Klondike får bara en kung, eller en följd av kort som börjar med en kung, läggas i en tom kolumn.",
    ],
    [
      "Spelar färgen roll när man bygger kolumner?",
      "Bara färgen röd eller svart spelar roll. Du bygger nedåt i växlande färger, så både hjärter 8 och ruter 8 kan läggas på en svart 9:a. Kortens färg (hjärter, ruter, klöver, spader) har bara betydelse i grundhögarna.",
    ],
    [
      "Hur många gånger får man gå igenom kortleken i patiens?",
      "I klassisk patiens, och på GameLake, så många gånger du vill. Vissa poängsystem som Vegas begränsar dig till ett eller tre varv.",
    ],
    [
      "Kan man flytta tillbaka kort från en grundhög?",
      "Många versioner tillåter det, och det gör GameLake: dra det översta kortet i en grundhög tillbaka till en kolumn där det passar. Vissa strikta husregler tillåter det inte med riktiga kort.",
    ],
  ],
  related: [
    "how-to-set-up-solitaire",
    "how-to-win-solitaire",
    "how-to-play-spider-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
