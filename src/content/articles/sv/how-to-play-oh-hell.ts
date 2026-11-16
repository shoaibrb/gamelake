import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-oh-hell",
  slug: "plump-regler",
  game: "plump",
  title: "Plump regler: så spelar man plump och räknar poäng",
  seoTitle: "Plump regler: bud, stick och poäng | GameLake",
  description:
    "Plump regler steg för steg: från 10 kort ner till 1 och upp igen, bud, givens regel, följa färg, vem som spelar ut, poäng och plump. Med varianterna Oh Hell och Boerenbridge.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Plump är ett stickspel för 2 till 6 spelare där du **bjuder exakt hur många stick du tar**. Varje omgång har olika många kort, oftast **10 ner till 1 och upp igen**. Alla bjuder, och **given får inte göra så att buden blir lika många som sticken**. Den som bjöd högst spelar ut. Tar du exakt ditt bud får du **10 plus antalet stick**; missar du blir det **plump**.",
  sections: [
    {
      heading: "Kort, spelare och omgångar",
      blocks: [
        {
          type: "p",
          text: "Plump spelas med en vanlig kortlek med 52 kort där ess är högst, och alla spelar för sig själva. I första omgången får alla 10 kort, sedan 9 och så vidare ner till 1, och sedan upp till 10 igen: 19 omgångar (fler än fem spelare börjar på färre kort). Alla regler nedan kan du prova i [Plump på GameLake](/sv/spel/plump/) mot Pip, Hops och Shelly.",
        },
      ],
    },
    {
      heading: "Bud",
      blocks: [
        {
          type: "ul",
          items: [
            "Med början till vänster om given säger alla hur många stick de tar, från 0 upp till antalet kort.",
            "**Given bjuder sist** och får inte välja det tal som gör att buden blir lika många som sticken i omgången. Därför plumpar alltid minst en spelare.",
            "Många spelar med samtidiga bud i stället: alla räknar till tre och visar med fingrarna.",
          ],
        },
      ],
    },
    {
      heading: "Att spela sticken",
      blocks: [
        {
          type: "p",
          text: "Den som bjöd högst spelar ut först (vid lika bud den av dem som sitter närmast efter given). **Följ färg** om du kan, annars får du lägga vad du vill. I svensk plump finns ingen trumf, så högsta kortet i utspelad färg tar sticket. Den som tar sticket spelar ut nästa.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", trick: ["Ks", "Qs", "2h", "As"], lead: 1, winner: 3, ring: ["As"] },
          alt: "Pip spelade ut spader dam, Shelly lade esset, du kungen och Hops, som saknar spader, lade hjärter två. Shelly tar sticket.",
          caption: "Utan trumf tar högsta kortet i utspelad färg sticket: Shellys spader ess. Hops hjärter två kan inte vinna.",
        },
      ],
    },
    {
      heading: "Poäng och plump",
      blocks: [
        {
          type: "ul",
          items: [
            "**Exakt ditt bud:** 10 poäng plus antalet stick.",
            "**Bud noll som du klarar:** 5 poäng.",
            "**Fel antal stick:** plump, 0 poäng. Den markeras ofta med ett streck i protokollet.",
            "Efter sista omgången vinner den med flest poäng.",
          ],
        },
      ],
    },
    {
      heading: "Oh Hell och Boerenbridge",
      blocks: [
        {
          type: "p",
          text: "Samma spel finns under andra namn. Engelska **Oh Hell** vänder upp nästa kort som trumf och ger 10 plus antalet stick. Holländska **Boerenbridge** går från 1 kort upp till 10 och ner igen, ger 10 plus 2 per stick och drar av 2 poäng för varje stick du missar med. På GameLake väljer du regler före varje parti.",
        },
      ],
    },
  ],
  faq: [
    ["Hur många kort får man i plump?", "Det beror på omgången: 10 kort i första, sedan ett mindre per omgång ner till 1 och upp igen till 10."],
    ["Får given bjuda vad som helst?", "Nej. Given bjuder sist och får inte göra så att buden blir lika många som sticken."],
    ["Måste man trumfa i plump?", "Det finns ingen trumf i svensk plump. Du måste följa färg om du kan, annars får du lägga vad du vill."],
    ["Hur många poäng får man för noll stick?", "5 poäng om du bjöd noll och inte tog något stick."],
  ],
  related: [],
};

export default article;
