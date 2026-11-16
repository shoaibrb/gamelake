import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dominoes",
  slug: "domino-regler",
  game: "dominoes",
  title: "Så spelar du domino: regler för nybörjare",
  seoTitle: "Så spelar du domino: regler för nybörjare | GameLake",
  description:
    "Lär dig spela domino: 7 brickor var, matcha ändar, dubbletter, dra ur högen, poäng för kvarvarande prickar, spela till 100 samt nybörjartips.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "För att spela domino blandar du de 28 brickorna i en dubbel-sex-uppsättning med framsidan nedåt och tar **7 var** (med 2 spelare). Den högsta dubbeln börjar. Sedan turas ni om att lägga en bricka vars siffra **passar en öppen ände** på raden. Kan du inte lägga drar du ur högen (eller passar, i blockspelet). Den som först blir av med alla sina brickor får **prickarna som är kvar i de andras händer**, och först till **100 poäng** vinner.",
  sections: [
    {
      heading: "Det här behöver du: dubbel-sex-uppsättningen",
      blocks: [
        {
          type: "p",
          text: "Den klassiska uppsättningen är **dubbel-sex**: 28 rektangulära brickor, var och en delad i två halvor med 0 till 6 prickar. Varje siffrapar finns exakt en gång, från 0-0 (dubbel blank) till 6-6. Sju av brickorna är **dubbletter**, med samma siffra på båda halvorna. Räknar du ihop alla brickor blir det 168 prickar.",
        },
        {
          type: "p",
          text: "Några ord som du kommer att höra ofta:",
        },
        {
          type: "ul",
          items: [
            "**Högen**: bunten med brickor som ligger med framsidan nedåt och som ingen har tagit än.",
            "**Raden**: kedjan av brickor som ligger på bordet.",
            "**Öppna ändar**: de två siffrorna längst ut på raden. Det är de enda ställena där du får lägga.",
            "**Domino!**: det du säger när du lägger din sista bricka.",
          ],
        },
      ],
    },
    {
      heading: "Förberedelser: hur många brickor tar varje spelare?",
      blocks: [
        {
          type: "p",
          text: "Lägg alla 28 brickor med framsidan nedåt och blanda dem. Varje spelare tar sedan sina brickor och ställer dem på kant så att bara du själv ser prickarna. Det som blir över är högen.",
        },
        {
          type: "table",
          head: ["Spelare", "Brickor var", "Kvar i högen"],
          rows: [
            ["2", "7", "14"],
            ["3", "5 (vanligen)", "13"],
            ["4", "5 (vanligen)", "8"],
          ],
          caption:
            "Sju brickor var är standard för två spelare. Reglerna skiljer sig åt för tre eller fyra spelare, och en del delar ut 6 eller 7, så bestäm innan ni börjar.",
        },
        {
          type: "p",
          text: "Fyra spelare kan också spela som två lag med två i varje, där partnerna sitter mitt emot varandra. Allt nedan fungerar på samma sätt.",
        },
      ],
    },
    {
      heading: "Vem börjar?",
      blocks: [
        {
          type: "p",
          text: "Spelaren med den **högsta dubbeln** börjar och lägger den med framsidan upp mitt på bordet: 6-6 om någon har den, annars 5-5, sedan 4-4 och så vidare. Därefter går turen medsols runt bordet.",
        },
        {
          type: "p",
          text: "Med två spelare ligger 14 brickor kvar i högen, så ibland har ingen en enda dubbel. Husreglerna löser det på olika sätt: vissa blandar om, vissa låter den tyngsta brickan börja, och vissa drar helt enkelt en bricka var för att avgöra vem som leder. På GameLake börjar den tyngsta brickan.",
        },
      ],
    },
    {
      heading: "Så spelar du: matcha ändarna",
      blocks: [
        {
          type: "p",
          text: "När det är din tur lägger du **en bricka** vars siffra matchar någon av de två öppna ändarna. Lägg den ände mot ände så att de matchande halvorna rör vid varandra. Brickans andra halva blir den nya öppna änden.",
        },
        {
          type: "p",
          text: "**Dubbletter läggs på tvären**, tvärs över raden i stället för längs med den. En dubbel ändrar inte siffran i den änden: lägger du 2-2 på en tvåa är änden fortfarande en tvåa.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 6],
              [6, 6],
              [6, 2],
              [2, 2],
              [2, 5],
            ],
            ends: true,
            hand: [
              [5, 1],
              [4, 0],
              [3, 1],
            ],
            fits: [0, 1],
            handLabel: "Din hand",
          },
          alt: "En rad med dominobrickor: 4-6, dubbeln 6-6 lagd på tvären, 6-2, dubbeln 2-2 lagd på tvären och sedan 2-5. Limegröna cirklar markerar de öppna ändarna, 4 till vänster och 5 till höger. Nedanför ligger en hand med tre brickor: 5-1 och 4-0 är ringade i limegrönt, 3-1 är det inte.",
          caption:
            "Spelet inleddes med 6-6, och alla halvor som rör vid varandra matchar. De öppna ändarna är 4 och 5, så 5-1 passar till höger och 4-0 till vänster. 3-1 går inte att lägga än.",
        },
      ],
    },
    {
      heading: "När du inte kan lägga: dragspel eller blockspel",
      blocks: [
        {
          type: "p",
          text: "Förr eller senare har du ingen bricka som passar någon av ändarna. Vad som händer då beror på vilket spel du spelar.",
        },
        {
          type: "ul",
          items: [
            "**Dragspelet**: du tar brickor ur högen en i taget tills du får en som du kan lägga, och lägger den. Är högen tom passar du. (Vissa regelböcker låter de två sista brickorna ligga kvar i högen och drar dem aldrig.)",
            "**Blockspelet**: här finns inget dragande alls. Högen ligger orörd med framsidan nedåt under hela ronden, och kan du inte lägga passar du helt enkelt.",
          ],
        },
        {
          type: "p",
          text: "Dragspelet är snällare mot nybörjare eftersom du sällan sitter fast länge. Blockspelet är hårdare: varje pass ger motståndaren en gratis tur, så det betyder mycket mer att stänga ute hens siffror.",
        },
      ],
    },
    {
      heading: "Poäng och vinst",
      blocks: [
        {
          type: "p",
          text: "En rond tar slut på ett av två sätt:",
        },
        {
          type: "ol",
          items: [
            "**Någon blir av med alla brickor.** Den som först lägger sin sista bricka vinner ronden och får summan av prickarna som är kvar i de andra spelarnas händer.",
            "**Spelet blockeras.** Ingen kan lägga (och i dragspelet hjälper inte högen). Alla räknar prickarna i sin hand, och **lägst summa vinner**. Om de lägsta summorna är lika får ingen poäng den ronden.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 5],
              [3, 1],
              [2, 0],
            ],
            handLabel: "Hops hand: 11 + 4 + 2 = 17 prickar",
          },
          alt: "Tre dominobrickor kvar i en hand: 6-5, 3-1 och 2-0, som tillsammans blir 17 prickar.",
          caption:
            "Du blev av med alla brickor först, och Hops sitter kvar med dessa tre brickor, så du får 17 poäng. Det mesta kommer från 6-5 som han aldrig blev av med.",
        },
        {
          type: "p",
          text: "Fortsätt spela ronder och räkna ihop poängen. Det vanliga målet är **100 poäng** för två spelare. Regelböckerna skiljer sig i detaljerna: vissa ger vinnaren av en blockerad rond skillnaden mellan de två händerna i stället för hela förlorarens hand, och spel med tre eller fyra spelare går ofta till 61.",
        },
      ],
    },
    {
      heading: "Så spelar du domino med 2 spelare på GameLake",
      blocks: [
        {
          type: "p",
          text: "[GameLakes domino](/games/dominoes/) är ett spel för två: du mot sköldpaddan Hops. Ni får 7 brickor var ur en dubbel-sex-uppsättning och de andra 14 bildar högen. Den högsta dubbeln börjar, eller den tyngsta brickan om ingen av er har någon dubbel.",
        },
        {
          type: "ul",
          items: [
            "**Dra eller blockera.** Dragreglerna är påslagna från början. Tryck på regelknappen för att byta till blockspelet, där du passar i stället för att dra.",
            "**Lätt, Medel eller Svår.** Lätt spelas till 50 poäng, Medel och Svår till 100. På Svår kommer Hops ihåg vilka siffror du inte kunde lägga på.",
            "**Lägga en bricka.** Brickor som passar lyfts upp i din hand. Tryck på en eller dra den till en ände. Passar den båda ändarna trycker du på den ände du vill ha.",
            "**Poäng.** Blir du av med alla brickor först får du prickarna i Hops hand. I en blockerad rond vinner den lättare handen och får prickarna i den andra handen, och oavgjort ger inga poäng.",
            "**Lär mig.** Kört fast? Tryck på Lär mig så markerar Hops en bra bricka och förklarar varför, till exempel att den gör dig av med en tung bricka eller lämnar honom en siffra han inte kan matcha.",
          ],
        },
      ],
    },
    {
      heading: "Strategitips för nybörjare",
      blocks: [
        {
          type: "h3",
          text: "1. Gör dig av med tunga brickor tidigt",
        },
        {
          type: "p",
          text: "Om motståndaren blir klar först räknas varenda prick i din hand till hens fördel. Brickor som 6-6, 6-5 och 5-5 är dyra att sitta med, så lägg dem medan du kan, om allt annat är lika.",
        },
        {
          type: "h3",
          text: "2. Sitt inte och vänta med dina dubbletter",
        },
        {
          type: "p",
          text: "En vanlig bricka kan matcha två olika siffror, men en dubbel matchar bara en. Därför är dubbletter de brickor som lättast fastnar i handen. Lägg dem när chansen kommer.",
        },
        {
          type: "h3",
          text: "3. Behåll en blandning av siffror",
        },
        {
          type: "p",
          text: "Ju fler olika siffror du har, desto större chans att du kan matcha den ände motståndaren lämnar. Har du två brickor att välja mellan, tänk på vad var och en lämnar kvar i din hand, inte bara vad den lägger på bordet.",
        },
        {
          type: "h3",
          text: "4. Gör ändarna till dina siffror",
        },
        {
          type: "p",
          text: "Om du har tre eller fyra brickor med en trea på, försök lämna en trea som öppen ände. Då kan du fortsätta svara på den, och motståndaren har mindre chans att ha en.",
        },
        {
          type: "h3",
          text: "5. Håll koll på när motståndaren drar eller passar",
        },
        {
          type: "tip",
          text: "När motståndaren drar eller passar hade hen **ingen bricka som passade någon av ändarna** just då. Försök lämna de siffrorna öppna igen så att hen måste dra eller passa en gång till.",
        },
      ],
    },
    {
      heading: "Andra dominospel",
      blocks: [
        {
          type: "p",
          text: "Drag- och blockspelen ovan är den klassiska starten, men samma brickor används i många andra spel. **Mexican Train** använder större uppsättningar och ger varje spelare sitt eget tåg av brickor, och **All Fives** (även kallat Muggins) ger poäng under spelets gång varje gång ändarna tillsammans blir en multipel av fem. När du är säker på att matcha ändar och räkna prickar är de lätta att lära sig.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur många dominobrickor får varje spelare?",
      "Med två spelare tar var och en 7 brickor ur en dubbel-sex-uppsättning och de andra 14 bildar högen. Med tre eller fyra spelare delar de flesta regler ut 5 var, men en del delar ut 6 eller 7, så bestäm innan ni börjar.",
    ],
    [
      "Vem börjar i domino?",
      "Spelaren med den högsta dubbeln, med 6-6 först, lägger ut den först. Om ingen har en dubbel skiljer sig husreglerna åt. På GameLake börjar den tyngsta brickan.",
    ],
    [
      "Vad gör man om man inte kan lägga en bricka i domino?",
      "I dragspelet tar du brickor ur högen tills en passar, och passar bara när högen är tom. I blockspelet passar du helt enkelt.",
    ],
    [
      "Hur räknar man poäng i domino?",
      "Den som först blir av med alla brickor får prickarna som är kvar i de andra spelarnas händer. Om spelet blockeras vinner den lättaste handen ronden. Först till målet, vanligen 100, vinner.",
    ],
    [
      "Hur läggs dubbletter i domino?",
      "Dubbletter läggs på tvären över raden. De ändrar inte siffran i den änden, så efter en 4-4 är den öppna änden fortfarande en fyra.",
    ],
    [
      "Kan man spela domino två personer?",
      "Ja. Två spelare är det klassiska spelet: 7 brickor var, 14 i högen, först till 100. På GameLake kan du spela gratis en mot en mot sköldpaddan Hops.",
    ],
  ],
  related: ["how-to-play-ludo", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
