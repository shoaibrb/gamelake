import type { TranslatedArticle } from "../types";

const rook = [
  "d1",
  "d2",
  "d3",
  "d5",
  "d6",
  "d7",
  "d8",
  "a4",
  "b4",
  "c4",
  "e4",
  "f4",
  "g4",
  "h4",
];
const bishop = [
  "a1",
  "b2",
  "c3",
  "e5",
  "f6",
  "g7",
  "h8",
  "a7",
  "b6",
  "c5",
  "e3",
  "f2",
  "g1",
];

const article: TranslatedArticle = {
  source: "how-chess-pieces-move",
  slug: "schackpjaser",
  game: "chess",
  title: "Så rör sig schackpjäserna: Nybörjarguide",
  seoTitle: "Så rör sig schackpjäserna – guide | GameLake",
  description:
    "Så rör sig kung, dam, torn, löpare, springare och bonde, hur de slår, med en bild för varje pjäs. Dessutom antal pjäser och vad de är värda.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Varje schackpjäs går på sitt eget sätt. **Tornet** går rakt fram, bakåt och åt sidorna, **löparen** diagonalt, **damen** i alla raka och diagonala linjer och **kungen** en ruta åt valfritt håll. **Springaren** hoppar i ett L över andra pjäser, och **bonden** går en ruta framåt (två på sitt första drag) men slår diagonalt.",
  sections: [
    {
      heading: "Grunderna som gäller alla pjäser",
      blocks: [
        {
          type: "ul",
          items: [
            "Du flyttar en pjäs per drag. Vit börjar.",
            "Ingen pjäs utom springaren kan hoppa över andra. Står något i vägen, tar linjen slut där.",
            "Du **slår** genom att flytta till en ruta där det står en motståndarpjäs, som då tas bort från brädet. Du kan aldrig landa på din egen pjäs.",
            "Alla pjäser utom bonden slår på samma sätt som de går.",
            "Du får aldrig göra ett drag som lämnar din egen kung i schack.",
          ],
        },
        {
          type: "p",
          text: "Varje spelare börjar med **16 pjäser** (32 totalt): 1 kung, 1 dam, 2 torn, 2 löpare, 2 springare och 8 bönder. Har du inte ställt upp brädet än? Läs [så ställer du upp ett schackbräde](/guides/how-to-set-up-a-chess-board/).",
        },
        {
          type: "p",
          text: "I bilderna visar de gröna prickarna vart pjäsen kan gå från sin ruta.",
        },
      ],
    },
    {
      heading: "Tornet",
      blocks: [
        {
          type: "p",
          text: "Tornet går hur många rutor som helst i rak linje: framåt, bakåt, åt vänster eller åt höger. Det kan inte gå diagonalt. Tornen är starkast på öppna linjer (kolumner) utan bönder i vägen, och två torn som samarbetar på samma rad eller linje är ett kraftfullt lag.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "Ett torn på d4 kan gå till alla rutor på d-linjen och på fjärde raden: 14 rutor.",
          caption: "Ett torn på d4 når 14 rutor längs sin rad och sin linje.",
        },
      ],
    },
    {
      heading: "Löparen",
      blocks: [
        {
          type: "p",
          text: "Löparen går hur många rutor som helst diagonalt. Eftersom den bara går diagonalt stannar den på samma färg hela partiet: varje sida har en löpare på ljusa rutor och en på mörka rutor.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "En löpare på d4 kan gå längs båda diagonalerna genom d4, från a1 till h8 och från a7 till g1: 13 rutor.",
          caption:
            "En löpare på d4 täcker båda diagonalerna, 13 rutor, alla mörka precis som den egna rutan.",
        },
      ],
    },
    {
      heading: "Damen",
      blocks: [
        {
          type: "p",
          text: "Damen kombinerar torn och löpare: hon går hur många rutor som helst i rak linje eller diagonalt. Det gör henne till brädets starkaste pjäs. Nybörjare tar ofta fram damen tidigt, men hon är lätt att jaga runt, så det lönar sig oftast att utveckla springare och löpare först.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "En dam på d4 kan gå längs d-linjen, fjärde raden och båda diagonalerna: 27 rutor.",
          caption: "En dam i mitten kontrollerar 27 rutor.",
        },
      ],
    },
    {
      heading: "Kungen",
      blocks: [
        {
          type: "p",
          text: "Kungen går en ruta åt valfritt håll. Det är den viktigaste pjäsen: står din kung i schack och kan inte komma undan är det **schackmatt** och partiet är slut. Kungen får aldrig gå till en ruta som en fientlig pjäs hotar, så de två kungarna kan aldrig stå bredvid varandra.",
        },
        {
          type: "p",
          text: "En gång per parti kan kungen också **rockera**: den går två rutor mot ett torn medan tornet hoppar över den. Villkoren förklaras i [rockad, en passant och patt](/guides/castling-en-passant-stalemate/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "En kung på e4 kan gå till vilken som helst av de åtta rutorna runt den: d3, d4, d5, e3, e5, f3, f4 och f5.",
          caption:
            "Kungen går en ruta åt valfritt håll: åtta rutor från mitten av brädet.",
        },
      ],
    },
    {
      heading: "Springaren",
      blocks: [
        {
          type: "p",
          text: "Springaren går i ett **L**: två rutor rakt fram och sedan en ruta åt sidan (eller en och sedan två). Det är den enda pjäsen som kan **hoppa över** andra pjäser, så det spelar ingen roll vad som står emellan, bara att landningsrutan inte är upptagen av din egen pjäs.",
        },
        {
          type: "p",
          text: "Ett smart mönster: en springare landar alltid på en ruta av motsatt färg mot den den startade på. Springare är starkast mitt på brädet, där de når åtta rutor, och i ett hörn når de bara två.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "En springare på d4, omgiven av bönder på c3, d3, e3, c5, d5 och e5, kan ändå hoppa till b3, b5, c2, c6, e2, e6, f3 och f5.",
          caption:
            "Pjäserna runt springaren stoppar den inte: från d4 hoppar den till någon av åtta rutor.",
        },
      ],
    },
    {
      heading: "Bonden",
      blocks: [
        {
          type: "p",
          text: "Bonden är den enklaste pjäsen men har flest specialregler:",
        },
        {
          type: "ul",
          items: [
            "Den går **rakt fram en ruta**, aldrig bakåt eller åt sidan.",
            "På sitt **första drag** får den gå två rutor framåt i stället.",
            "Den **slår diagonalt**, en ruta framåt åt vänster eller höger. Den kan inte slå rakt fram, så en bonde med en pjäs rakt framför sig sitter fast.",
            "När en bonde når brädets andra kant **promoveras** den: du byter ut den mot en dam, ett torn, en löpare eller en springare i din färg (nästan alltid en dam). Du kan promovera även om du fortfarande har din första dam.",
            "Det finns ytterligare ett specialslag, **en passant**, som förklaras i [vår guide om rockad, en passant och patt](/guides/castling-en-passant-stalemate/).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe2", "Pc4", "pc5", "pd5"],
            dots: ["e3", "e4"],
            captures: ["d5"],
            highlight: ["e2", "c4"],
          },
          alt: "En vit bonde på e2 kan gå till e3 eller e4. En vit bonde på c4 är blockerad av en svart bonde på c5 men kan slå den svarta bonden på d5 diagonalt.",
          caption:
            "Bonden på e2 kan gå en eller två rutor. Bonden på c4 är blockerad rakt fram, men kan slå på d5.",
        },
      ],
    },
    {
      heading: "Vad varje pjäs är värd",
      blocks: [
        {
          type: "p",
          text: "För att bedöma byten använder spelare en grov poängskala. Det är en riktlinje snarare än en regel (en väl placerad springare kan vara värd mer än ett instängt torn), men den hindrar dig från att av misstag ge bort ett torn för en löpare.",
        },
        {
          type: "table",
          head: ["Pjäs", "Går", "Vanligt värde"],
          rows: [
            [
              "Bonde",
              "Framåt 1 (2 på första draget), slår diagonalt",
              "1",
            ],
            ["Springare", "L-formad, hoppar över pjäser", "3"],
            ["Löpare", "Valfritt antal rutor diagonalt", "3"],
            ["Torn", "Valfritt antal rutor i rak linje", "5"],
            ["Dam", "Valfritt antal rutor, rakt eller diagonalt", "9"],
            [
              "Kung",
              "En ruta åt valfritt håll",
              "Kan inte bytas: förlorar du den förlorar du partiet",
            ],
          ],
        },
      ],
    },
    {
      heading: "Schack, schackmatt och hur du vinner",
      blocks: [
        {
          type: "p",
          text: "När en pjäs hotar motståndarens kung står kungen **i schack**, och spelaren måste ta sig ur schacken på sitt nästa drag genom att flytta kungen, blockera hotet eller slå pjäsen som hotar. Finns det ingen utväg är det **schackmatt** och angriparen vinner. Kungar slås aldrig på riktigt.",
        },
        {
          type: "p",
          text: "Redo att testa? På GameLake trycker du på en pjäs så lyser dess tillåtna drag upp, vilket är ett snabbt sätt att lära sig dragen på riktigt. Vill du se en snabb schackmatt i praktiken kan du läsa [så vinner du i schack på 4 drag](/guides/how-to-win-chess-in-4-moves/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur många pjäser finns det i schack?",
      "32 totalt. Varje spelare har 16: 8 bönder, 2 torn, 2 springare, 2 löpare, 1 dam och 1 kung.",
    ],
    [
      "Vilken schackpjäs är starkast?",
      "Damen, eftersom hon kan gå hur långt som helst i rak linje eller diagonalt. Kungen är den viktigaste pjäsen, eftersom du förlorar partiet om du förlorar den.",
    ],
    [
      "Kan en springare hoppa över pjäser?",
      "Ja. Springaren är den enda pjäsen som kan hoppa över andra pjäser, oavsett färg.",
    ],
    [
      "Kan en bonde gå bakåt?",
      "Nej. Bönder går bara framåt. De slår diagonalt framåt, och när de når sista raden promoveras de till en annan pjäs.",
    ],
    [
      "Kan kungen slå?",
      "Ja, kungen kan slå en motståndarpjäs på en ruta bredvid sig, så länge pjäsen inte är skyddad, eftersom kungen aldrig får gå in i schack.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
