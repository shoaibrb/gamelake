import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-lines",
  slug: "kleurballen-regels",
  game: "colorlines",
  title: "Kleurballen: spelregels, punten en tips",
  seoTitle: "Kleurballen: spelregels en tips | GameLake",
  description: "Zo speel je Kleurballen (Color Lines): ballen over vrije paden schuiven, vijf van een kleur op een rij, de drie nieuwe ballen, de punten en de uitdaging.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Bij Kleurballen verplaats je **één bal per beurt** naar elk vrij vakje dat hij via **lege vakjes** kan bereiken (omhoog, omlaag, links of rechts). Zet **vijf of meer van één kleur** op een rij, in een kolom of diagonaal en ze **verdwijnen en leveren punten op**. Een zet die niets wegspeelt, laat **drie nieuwe ballen** binnen, en het spel is voorbij als het bord van 9 × 9 **vol** is.",
  sections: [
    {
      "heading": "Het bord en de ballen",
      "blocks": [
        {
          "type": "p",
          "text": "Je speelt op een bord van 9 × 9 vakjes met een paar glazen ballen erop. Drie andere wachten in de rij Volgende drie: je ziet altijd welke kleuren na je zet binnenkomen. Makkelijk speelt met vijf kleuren, Normaal met zes en Moeilijk met zeven; minder kleuren maken rijen makkelijker."
        },
        {
          "type": "ul",
          "items": [
            "Tik een bal aan om hem op te pakken en dan een leeg vakje. De bal rolt er via de kortste weg heen.",
            "Hij gaat alleen als **een pad van lege vakjes** de twee verbindt. Ballen springen nooit over elkaar en gaan nooit schuin.",
            "[Speel Kleurballen](/nl/spelletjes/kleurballen/) gratis, zonder downloaden."
          ]
        }
      ]
    },
    {
      "heading": "Rijen maken en scoren",
      "blocks": [
        {
          "type": "p",
          "text": "Vijf of meer ballen van één kleur op een rechte lijn verdwijnen tegelijk: horizontaal, verticaal of op een van de twee diagonalen. Een zet die een rij maakt, brengt geen nieuwe ballen, dus een goede reeks rijen houdt het bord vrij."
        },
        {
          "type": "ul",
          "items": [
            "Vijf ballen: **10 punten**. Zes: 12. Zeven: 16. Acht: 22. Negen: 30.",
            "Een **kruis** (twee rijen door dezelfde bal) haalt alle ballen van beide rijen weg en telt als één grote zet.",
            "Vallen de nieuwe ballen toevallig op een rij van vijf, dan verdwijnt die ook en telt hij voor jou."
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
            "**Houd het midden vrij.** Een bal in het midden kan bijna overal komen; ballen die in hoeken zijn gepropt, zitten vast.",
            "**Bouw meerdere rijen tegelijk.** Twee of drie rijen die nog een of twee ballen nodig hebben, geven de nieuwe ballen een goede kans om te helpen.",
            "**Kijk naar Volgende drie.** Komt er een kleur aan die je verzamelt, laat er dan ruimte voor naast je rij.",
            "**Blokkeer je eigen paden niet.** Controleer voor je zet of de ballen die je later nodig hebt er nog uit kunnen.",
            "**Vraag het Hops.** Tik op zijn gezicht voor een goede zet (het spel telt dan als oefening en komt niet op de ranglijsten)."
          ]
        }
      ]
    },
    {
      "heading": "Het bord van de dag en de uitdaging",
      "blocks": [
        {
          "type": "p",
          "text": "Het bord van de dag is elke dag voor iedereen hetzelfde, op Normaal, en je hebt één poging. Bij de uitdaging krijgen jij en een vriend hetzelfde startgetal, dus dezelfde ballen komen op dezelfde plekken. Ieder speelt 75 zetten en de hoogste score wint. Stuur de link of gebruik snel spelen."
        }
      ]
    }
  ],
  related: ["how-to-play-color-by-number"],
  faq: [["Kan een bal schuin bewegen?", "Nee. Een bal gaat via lege vakjes omhoog, omlaag, naar links of rechts. Rijen die verdwijnen mogen wel diagonaal zijn."], ["Worden de nieuwe ballen neergelegd om het moeilijker te maken?", "Nee. Ze vallen willekeurig op lege vakjes volgens het startgetal van het spel. Ze kijken nooit naar hoe je speelt."], ["Is Kleurballen gratis?", "Ja. Het is gratis op telefoon en computer, zonder account en zonder downloaden."], ["Wat is een goede score?", "Op Normaal is een paar honderd punten een prima spel; ga over de 700 voor drie sterren. Makkelijk en Moeilijk hebben hun eigen grenzen."]],
};

export default article;
