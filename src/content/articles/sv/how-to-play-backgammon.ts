import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-play-backgammon",
  slug: "backgammon-regler",
  game: "backgammon",
  title: "Backgammon regler: så spelar du för nybörjare",
  seoTitle: "Backgammon regler: så spelar du | GameLake",
  description:
    "Backgammonregler steg för steg: brädet, tärningarna, pasch, blottor och slag, barren, utslagning, gammon, backgammon och dubbelkuben.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Backgammon är ett kapplöpningsspel för två. Varje spelare har **15 brickor** och flyttar dem runt brädet med hjälp av **två tärningar** mot sitt eget **hemmabräde**. Varje tärning är ett eget drag, och **en pasch spelas fyra gånger**. Du kan inte landa på en punkt med **två eller fler** av motståndarens brickor, men om du landar på en **ensam** bricka (en blotta) **slår du ut** den till barren. Den måste komma in igen innan ägaren får flytta något annat. När alla dina brickor är hemma **tar du av dem**, och den som först tagit av alla 15 vinner.",
  sections: [
    {
      heading: "Brädet och startuppställningen",
      blocks: [
        {
          type: "p",
          text: "Brädet har **24 smala trianglar** som kallas punkter, fördelade på fyra kvarter med sex punkter i varje. Remsan i mitten är **barren**. Varje spelare börjar med 15 brickor: **2 på 24-punkten, 5 på 13-punkten, 3 på 8-punkten och 5 på 6-punkten**, räknat från sin egen sida. Ditt **hemmabräde** är punkterna 1 till 6.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START },
          alt: "Ett backgammonbräde i startläge. Dina gröna brickor: 2 på punkt 24, 5 på punkt 13, 3 på punkt 8 och 5 på punkt 6. Hops bruna brickor är spegelvända: 2 på punkt 1, 5 på punkt 12, 3 på punkt 17 och 5 på punkt 19.",
          caption: "Startläget från din sida: grönt går från 24 ner till 1, brunt åt andra hållet.",
        },
        {
          type: "p",
          text: "Ska du ställa upp ett riktigt bräde? Vår [guide för att ställa upp backgammon](/guides/how-to-set-up-backgammon/) går igenom det bricka för bricka.",
        },
      ],
    },
    {
      heading: "Vem börjar?",
      blocks: [
        {
          type: "p",
          text: "Båda spelarna slår **en tärning** var. Den som slår högst börjar och spelar **båda talen** som sitt första drag. Vid lika slår ni om.",
        },
      ],
    },
    {
      heading: "Så flyttar du brickorna",
      blocks: [
        {
          type: "ul",
          items: [
            "Varje tärning är **ett drag**: med en 5:a och en 3:a kan du flytta en bricka 5 steg och en annan 3 steg, eller en bricka först 5 och sedan 3 (8 steg totalt).",
            "Du flyttar mot ditt hemmabräde: från 24-punkten ner mot 1-punkten.",
            "En bricka får landa på en **tom punkt**, på en punkt **du redan äger** eller på en punkt med **en** av motståndarens brickor. Den får inte landa på en punkt med **två eller fler** av motståndarens brickor.",
            "**Pasch** (två lika tärningar) spelas fyra gånger: dubbla 4:or betyder fyra drag på 4 steg.",
            "Du måste använda **båda tärningarna** om det går. Går bara en att spela måste du spela den **högre** om det är möjligt.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, dice: [3, 1], arrows: [[8, 5], [6, 5]], ring: [5] },
          alt: "Startläget med slaget 3 och 1. Pilar visar en bricka som flyttas från punkt 8 till punkt 5 och en annan från punkt 6 till punkt 5, som är markerad i limegrönt.",
          caption: "Den bästa öppningen med 3-1: en bricka 8 → 5 och en 6 → 5. Två brickor på en punkt gör den till din.",
        },
      ],
    },
    {
      heading: "Blottor, utslagning och barren",
      blocks: [
        {
          type: "p",
          text: "En ensam bricka på en punkt är en **blotta**. Om motståndaren landar på den **slås den ut** och hamnar på **barren**. På din nästa tur måste du ta in den igen **innan du flyttar något annat**: den kommer in i motståndarens hemmabräde, på den punkt som motsvarar en tärning (en 3:a går in på deras 3-punkt, som är din 22-punkt). Om båda tärningarna visar blockerade punkter förlorar du din tur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "backgammon",
            you: { 13: 4, 8: 3, 6: 5, 24: 2, 9: 1 },
            opp: { 1: 2, 12: 5, 17: 3, 19: 4, 15: 1 },
            dice: [6, 4],
            arrows: [[13, 9]],
            warn: [15],
          },
          alt: "Mitt i spelet: du har en ensam bricka på punkt 9 som just kom från punkt 13. Hops har också en ensam brun bricka, en blotta, på punkt 15, markerad i orange.",
          caption: "Blottor är riskabla: två brickor på en punkt är säkra, en kan slås ut och skickas till barren.",
        },
      ],
    },
    {
      heading: "Att ta av brickor",
      blocks: [
        {
          type: "p",
          text: "När **alla 15** av dina brickor står i ditt hemmabräde får du börja **ta av dem**: en tärning tar bort en bricka från motsvarande punkt (en 4:a tar av från 4-punkten). Finns ingen bricka på den punkten måste du flytta en bricka från en högre punkt. Finns ingen högre heller får du ta av från din högsta punkt. Om en av dina brickor slås ut medan du tar av måste den ta sig hela vägen hem igen innan du fortsätter.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 6: 2, 5: 3, 4: 2, 2: 3, 1: 1 }, opp: { 19: 3, 20: 4, 22: 2 }, dice: [5, 3], arrows: [[5, 0], [6, 3]] },
          alt: "Alla dina brickor står i ditt hemmabräde, punkterna 1 till 6. Med slaget 5 och 3 tas en bricka av från 5-punkten och en annan flyttas från 6-punkten till 3-punkten.",
          caption: "En 5:a tar av från 5-punkten. 3:an kan ta av en bricka från 3-punkten. Finns ingen där flyttar du i stället en bricka ner.",
        },
      ],
    },
    {
      heading: "Vinst: enkel vinst, gammon och backgammon",
      blocks: [
        {
          type: "table",
          head: ["Resultat", "När", "Poäng"],
          rows: [
            ["Enkel vinst", "Förloraren har tagit av minst en bricka", "1"],
            ["Gammon", "Förloraren har inte tagit av några brickor", "2"],
            ["Backgammon", "Förloraren har inte tagit av några brickor och har fortfarande en bricka på barren eller i vinnarens hemmabräde", "3"],
          ],
          caption: "Poängen multipliceras med dubbelkuben.",
        },
      ],
    },
    {
      heading: "Dubbelkuben och matcher",
      blocks: [
        {
          type: "p",
          text: "De flesta spel spelas som en **match** till ett visst antal poäng (på GameLake: 1, 3 eller 5). Innan du slår får du **dubbla** insatsen med dubbelkuben. Motståndaren **tar emot** (spelet är nu värt dubbelt så mycket, och motståndaren äger kuben) eller **passar** (och förlorar spelet till nuvarande värde). När en spelare är en poäng från att vinna matchen blir nästa spel **Crawford-spelet**: då får ingen dubbla.",
        },
        {
          type: "p",
          text: "Redo att spela? I [Backgammon på GameLake](/games/backgammon/) kan du möta sköldpaddan Hops på tre nivåer (Lätt, Medel och Svår), spela mot en vän på samma telefon eller spela online med tärningar som slås av servern. **Lär mig** föreslår ett drag och förklarar varför. Prova sedan vår [strategiguide för backgammon](/guides/backgammon-strategy/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur många brickor har varje spelare i backgammon?",
      "Femton. De startar på fyra punkter: 2 på din 24-punkt, 5 på 13-punkten, 3 på 8-punkten och 5 på 6-punkten.",
    ],
    [
      "Vad händer när man slår pasch i backgammon?",
      "Du spelar talet fyra gånger. Dubbla 3:or betyder fyra drag på 3 steg, som du får fördela mellan brickorna hur du vill.",
    ],
    [
      "Får man landa på en punkt med en av motståndarens brickor?",
      "Ja. Den brickan är en blotta: när du landar på den slår du ut den, och den går till barren.",
    ],
    [
      "Vad händer om man inte kan flytta i backgammon?",
      "Om inget lagligt drag finns förlorar du din tur. Går bara en tärning att spela måste du spela den (den högre om det går).",
    ],
    [
      "Vad är en gammon i backgammon?",
      "Att vinna innan motståndaren har tagit av en enda bricka. Den är värd 2 poäng, och en backgammon 3.",
    ],
    [
      "Är tavla samma sak som backgammon?",
      "Ja. Tavla är det turkiska namnet, och grundspelet är detsamma. På turkiska kaféer spelar man ofta utan dubbelkuben.",
    ],
  ],
  related: ["how-to-set-up-backgammon", "backgammon-strategy", "how-to-play-checkers", "how-to-play-ludo"],
};

export default article;
