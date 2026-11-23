import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-lines",
  slug: "fargkulor-regler",
  game: "colorlines",
  title: "Färgkulor: regler, poäng och tips",
  seoTitle: "Färgkulor: regler och tips | GameLake",
  description: "Så spelar du Färgkulor (Color Lines): flytta kulor längs fria vägar, ställ fem av en färg i rad, de tre nya kulorna, poängen och utmaningen på 75 drag.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "I Färgkulor flyttar du **en kula per drag** till valfri ledig ruta som den når via **tomma rutor** (upp, ner, vänster eller höger). Ställ **fem eller fler av en färg** i en rad, kolumn eller diagonal så **försvinner de och ger poäng**. Ett drag som inte rensar något släpper in **tre nya kulor**, och spelet är slut när brädet på 9 × 9 är **fullt**.",
  sections: [
    {
      "heading": "Brädet och kulorna",
      "blocks": [
        {
          "type": "p",
          "text": "Spelet spelas på ett bräde med 9 × 9 rutor och några glaskulor utspridda. Tre till väntar i raden Nästa tre: du ser alltid vilka färger som kommer efter ditt drag. Lätt spelas med fem färger, Normal med sex och Svår med sju; färre färger gör det lättare att få rader."
        },
        {
          "type": "ul",
          "items": [
            "Tryck på en kula för att lyfta den och sedan på en tom ruta. Kulan rullar dit den kortaste vägen.",
            "Den flyttar bara om **en väg av tomma rutor** förbinder dem. Kulor hoppar aldrig över varandra och går aldrig snett.",
            "[Spela Färgkulor](/sv/spel/fargkulor/) gratis, utan nedladdning."
          ]
        }
      ]
    },
    {
      "heading": "Göra rader och få poäng",
      "blocks": [
        {
          "type": "p",
          "text": "Fem eller fler kulor av en färg i rak linje försvinner på en gång: vågrätt, lodrätt eller längs någon av de två diagonalerna. Ett drag som gör en rad släpper inte in några nya kulor, så en bra serie rader håller brädet öppet."
        },
        {
          "type": "ul",
          "items": [
            "Fem kulor: **10 poäng**. Sex: 12. Sju: 16. Åtta: 22. Nio: 30.",
            "Ett **kors** (två rader genom samma kula) tar bort alla kulor i båda raderna och räknas som ett stort drag.",
            "Landar de nya kulorna så att de bildar en femrad försvinner den också och räknas för dig."
          ]
        }
      ]
    },
    {
      "heading": "Tips",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Håll mitten fri.** En kula i mitten når nästan överallt; kulor som trängs i hörnen fastnar.",
            "**Bygg flera rader samtidigt.** Två eller tre rader som saknar en eller två kulor ger de nya kulorna goda chanser att hjälpa.",
            "**Läs Nästa tre.** Kommer en färg som du samlar på, lämna plats åt den bredvid raden.",
            "**Stäng inte dina egna vägar.** Kolla innan du drar att kulorna du behöver senare fortfarande kan ta sig ut.",
            "**Fråga Hops.** Tryck på hans ansikte för ett bra drag (spelet räknas då som träning och hamnar inte på topplistorna)."
          ]
        }
      ]
    },
    {
      "heading": "Dagens bräde och utmaningen",
      "blocks": [
        {
          "type": "p",
          "text": "Dagens bräde är detsamma för alla varje dag, på Normal, och du har ett försök. I utmaningen får du och en vän samma frö, så samma kulor kommer till samma platser. Var och en spelar 75 drag och högst poäng vinner. Skicka länken eller använd snabbmatch."
        }
      ]
    }
  ],
  related: ["how-to-play-color-by-number"],
  faq: [["Kan en kula gå snett?", "Nej. En kula går via tomma rutor upp, ner, åt vänster eller höger. Raderna som försvinner kan däremot vara diagonala."], ["Läggs de nya kulorna ut för att göra det svårare?", "Nej. De hamnar slumpvis på tomma rutor enligt spelets frö. De tittar aldrig på hur du spelar."], ["Är Färgkulor gratis?", "Ja. Det är gratis på mobil och dator, utan konto och utan nedladdning."], ["Vad är bra poäng?", "På Normal är några hundra poäng ett bra spel; gå över 700 för tre stjärnor. Lätt och Svår har egna gränser."]],
};

export default article;
