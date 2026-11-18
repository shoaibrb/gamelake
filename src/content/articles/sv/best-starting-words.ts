import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "best-starting-words",
  slug: "basta-startord",
  game: "wordguess",
  title: "Bästa startorden i ordspel med 5 bokstäver",
  seoTitle: "Bästa startorden i ordspel med 5 bokstäver | GameLake",
  description:
    "De bästa första gissningarna, testade på alla 867 svar i GameLakes Gissa ordet: bokstavsfrekvens, andra ord, dubbla bokstäver och vad färgerna betyder.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "De bästa startorden består av fem olika, vanliga bokstäver. I Gissa ordets svarslista med 867 ord är de vanligaste bokstäverna E, A, N, R, T, S, I och L, och förstagissningar byggda på dem, som **SNART**, **LISTA**, **RISTA** och **STARE**, lämnar i snitt bara cirka 20 möjliga svar. Undvik upprepade bokstäver i första gissningen och testa sedan fem nya bokstäver, till exempel SNART följt av MÖBEL.",
  sections: [
    {
      heading: "Vad färgerna betyder",
      blocks: [
        {
          type: "p",
          text: "Efter varje gissning byter rutorna färg och berättar något om bokstaven. I GameLakes Gissa ordet gäller:",
        },
        {
          type: "ul",
          items: [
            "**Grön**: rätt bokstav på rätt plats.",
            "**Gul med en liten prick**: bokstaven finns i ordet, men på en annan plats.",
            "**Grå**: bokstaven finns inte i ordet (eller inte så många gånger som du skrev den).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "wordguess", cafe: true, answer: "TRAPP", guesses: ["STARE"] },
          alt: "Gissningen STARE. S är grå, T är gul, A är grön, R är gul och E är grå.",
          caption:
            "Svaret är TRAPP. A står på rätt plats (grön), T och R finns i ordet men på andra platser (gult), S och E finns inte med.",
        },
        {
          type: "p",
          text: "Om du är van vid populära dagliga ordspel som Wordle fungerar färgerna likadant: grönt är rätt plats och gult betyder att bokstaven finns någon annanstans. Pricken på de gula rutorna gör att du aldrig behöver lita på färgen ensam.",
        },
      ],
    },
    {
      heading: "Vilka bokstäver är vanligast?",
      blocks: [
        {
          type: "p",
          text: "En första gissning handlar mest om att testa bokstäver, så vi räknade hur många av de **867 svaren** i Gissa ordets lista som innehåller varje bokstav minst en gång. Fem bokstäver finns i nästan en tredjedel av svaren eller fler:",
        },
        {
          type: "table",
          head: ["Bokstav", "Svar som innehåller den", "Andel"],
          rows: [
            ["E", "424", "48,9 %"],
            ["A", "367", "42,3 %"],
            ["N", "354", "40,8 %"],
            ["R", "282", "32,5 %"],
            ["T", "256", "29,5 %"],
            ["S", "254", "29,3 %"],
            ["I", "236", "27,2 %"],
            ["L", "228", "26,3 %"],
            ["D", "207", "23,9 %"],
            ["O", "177", "20,4 %"],
          ],
          caption: "De tio vanligaste bokstäverna i svaren i Gissa ordet.",
        },
        {
          type: "p",
          text: "I andra änden finns **Q, W, X och Z**, som vardera förekommer i färre än 11 svar (ungefär 1 % var). De är ett slöseri med plats tidigt i spelet. Placeringen spelar också roll: **S** inleder 17 % av svaren, **E** avslutar 22 % av dem, och A (13 %) och R (10 %) är också vanliga som sista bokstav.",
        },
      ],
    },
    {
      heading: "De bästa startorden, testade",
      blocks: [
        {
          type: "p",
          text: "Vanliga bokstäver är en bra tumregel, men det riktiga testet är hur mycket ett ord krymper listan. För varje startord färgade vi det mot var och en av de 867 svaren, precis som spelet gör, och räknade hur många svar som fortfarande passade färgerna. Snittet visar hur många ord du vanligtvis har kvar efter första gissningen.",
        },
        {
          type: "table",
          head: ["Första gissning", "Svar kvar i snitt", "Sämsta fall"],
          rows: [
            ["**SNART**", "19,6", "50"],
            ["**LISTA**", "20,1", "50"],
            ["**RISTA**", "20,3", "53"],
            ["**STARE**", "21,3", "63"],
            ["SEDAN", "22,7", "58"],
            ["ORDNA", "23,2", "66"],
            ["SKINA", "23,3", "66"],
            ["IDEAL", "49,4", "103"],
            ["ANODE", "73,1", "171"],
          ],
          caption:
            "Lägre är bättre. Uträknat på alla 867 svar i GameLakes lista för Gissa ordet.",
        },
        {
          type: "p",
          text: "Alla ord från toppen av tabellen är ett utmärkt val. Bland alla 5 052 tillåtna gissningar var det bara ARTEN (19,3) och RISET (19,5) som klarade sig något bättre än SNART, och inget av dem är någonsin ett svar. SNART och LISTA ger alltså samma information plus en liten chans att vinna på första försöket.",
        },
        {
          type: "tip",
          text: "**Varför inte ett ord full av vokaler?** IDEAL och ANODE testar tre vokaler var, men D och L är mycket ovanligare än R, T, S och N, och de flesta ord har ändå bara en eller två vokaler. Vokalerna hittar du snabbt med SNART eller LISTA. Det är konsonanterna som verkligen delar upp listan.",
        },
      ],
    },
    {
      heading: "Ett bra andraord",
      blocks: [
        {
          type: "p",
          text: "Om din första gissning mest blev grå ska du inte lägga den andra på samma bokstäver igen. Ett andraord med **fem nya vanliga bokstäver** testar tio bokstäver på två gissningar, och rätt par lämnar bara två eller tre svar i snitt:",
        },
        {
          type: "table",
          head: ["De två första gissningarna", "Svar kvar i snitt"],
          rows: [
            ["SNART, sedan MÖBEL", "2,5"],
            ["LISTA, sedan GRUND", "2,3"],
            ["STARE, sedan KLUMP", "2,7"],
          ],
        },
        {
          type: "p",
          text: "Om din första gissning redan gav två eller tre färgade rutor är det oftast bättre att gissa ett ord som passar de ledtrådarna. Men när bara en handfull svar återstår kan ett ord som testar de bokstäver de inte delar gå snabbare, även om det inte kan vara svaret själv:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess", cafe: true,
            answer: "PLATT",
            guesses: ["STARE", "KLOCK", "PLATT"],
            blank: 3,
          },
          alt: "Tre gissningar. STARE: T gul och A grön, resten grå. KLOCK: L grön, resten grå. PLATT: alla fem rutor gröna.",
          caption:
            "STARE hittar A på plats 3 och ett T någon annanstans, vilket lämnar fyra svar: TVATT, PLATT, TJATA och GNATA. KLOCKs L på plats 2 utesluter alla utom PLATT.",
        },
      ],
    },
    {
      heading: "Kan bokstäver upprepas?",
      blocks: [
        {
          type: "p",
          text: "Ja. **258 av de 867 svaren (29,8 %)** har minst en bokstav två gånger, som STALL, KISSA, BANAN och MATTA. Därför är ett upprepat tecken en dålig första gissning (det testar bara fyra bokstäver), men värt att överväga senare, när dina ledtrådar passar ett ord som KISSA.",
        },
        {
          type: "p",
          text: "Dubbla bokstäver färgas en kopia i taget. Bokstäver på rätt plats räknas först, och varje extra kopia lyser bara om svaret fortfarande har en till att matcha mot:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "SOLAR",
                guesses: ["BANAN"],
              },
              alt: "Gissningen BANAN mot svaret SOLAR: B, första A och båda N är grå, det sista A:t i mitten av ordet är grön.",
              caption:
                "Svar SOLAR: det har ett enda A, så bara A:t på rätt plats lyser.",
            },
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "STALL",
                guesses: ["SKALL"],
              },
              alt: "Gissningen SKALL mot svaret STALL: S grön, K grå, A grön och båda L gröna.",
              caption: "Svar STALL: det har två L, så båda lyser.",
            },
          ],
        },
      ],
    },
    {
      heading: "En enkel plan för varje spel",
      blocks: [
        {
          type: "ol",
          items: [
            "Öppna med ett starkt ord som SNART, LISTA, RISTA eller STARE, och håll fast vid det så att du lär dig dess mönster.",
            "Fick du en färg eller ingen alls? Spela fem nya bokstäver härnäst (MÖBEL, KLUMP, GRUND eller liknande).",
            "När du har två eller tre ledtrådar ska du bara gissa ord som passar alla.",
            "Tänk på placering: S trivs i början, E, A och R trivs sist, och A är den vanligaste bokstaven i mitten.",
            "Osäker mellan några ord? Välj ett som också testar en bokstav som skulle utesluta de andra.",
            "Kom ihåg dubbletter. Om inget passar, prova ett ord med en upprepad bokstav.",
          ],
        },
      ],
    },
    {
      heading: "Dagligen, Svår och Lär mig på GameLake",
      blocks: [
        {
          type: "p",
          text: "Ordet i **Dagligen** är detsamma för alla som spelar på samma språk och byts vid midnatt, din lokala tid. Det går igenom hela svarslistan i en fast, blandad ordning, så ett ord kommer inte tillbaka förrän alla 867 har använts. **Lätt**, **Medel** och **Svår** är övningsspel som du kan spela om så ofta du vill: Lätt väljer bland den vanligaste tredjedelen av orden och låter dig visa en bokstav, och i Svår måste du behålla varje grön bokstav på plats och återanvända varje gul bokstav. I Svår är en andra gissning med fem nya bokstäver bara tillåten om din första gissning blev helt grå.",
        },
        {
          type: "p",
          text: "I Lätt och Medel berättar **Lär mig** vad du vet hittills och föreslår ett ord som passar alla ledtrådar samtidigt som det testar de mest användbara nya bokstäverna. Utan några ledtrådar än är förslaget LISTA, vilket stämmer med tabellen ovan.",
        },
      ],
    },
  ],
  faq: [
    [
      "Vilket är det bästa startordet i ett ordspel med 5 bokstäver?",
      "Ett ord med fem olika, vanliga bokstäver. Testade på svaren i GameLakes Gissa ordet klarar sig SNART, LISTA, RISTA och STARE bäst och lämnar i snitt cirka 20 av 867 möjliga svar.",
    ],
    [
      "Kan svaret ha samma bokstav två gånger?",
      "Ja. Ungefär 3 av 10 svar i Gissa ordet har en upprepad bokstav, som KISSA eller STALL. En bokstav lyser bara lika många gånger som den finns i svaret.",
    ],
    [
      "Vad betyder färgerna i Gissa ordet?",
      "Grön betyder rätt bokstav på rätt plats. Gul med en liten prick betyder att bokstaven finns i ordet men på en annan plats. Grå betyder att den inte finns i ordet.",
    ],
    [
      "Är IDEAL ett bra startord?",
      "Inte det bästa. Det hittar vokaler men lämnar i snitt cirka 49 svar, mot cirka 20 för SNART eller LISTA, eftersom vanliga konsonanter som R, S och T delar upp listan bättre.",
    ],
    [
      "Ska jag använda samma startord varje dag?",
      "Det är en bra vana. Du lär dig vad varje färgmönster från ditt ord brukar betyda, vilket gör din andra gissning snabbare och bättre.",
    ],
    [
      "Upprepas ordet i Dagligen?",
      "Inte på mycket lång tid. Dagligen går igenom alla 867 svar i en fast, blandad ordning, ett om dagen, innan något ord kommer tillbaka.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
  ],
};

export default article;
