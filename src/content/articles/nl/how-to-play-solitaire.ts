import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-solitaire",
  slug: "patience-uitleg",
  game: "solitaire",
  title: "Patience spelen: spelregels en uitleg voor beginners",
  seoTitle: "Patience spelen: spelregels en uitleg | GameLake",
  description:
    "Leer de regels van klassieke Patience (Klondike) en volg een echt eerste spel zet voor zet: eindstapels, bouwen, de voorraad en lege kolommen.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Bij Patience (ook wel Solitaire genoemd) breng je alle 52 kaarten naar **vier eindstapels**, één per soort, van **aas tot en met heer**. In de zeven kolommen bouw je **aflopend en om en om van kleur** (een rode 6 op een zwarte 7). Draai elke gesloten kaart om zodra je hem vrijmaakt, en leg alleen een **heer** op een lege kolom. Heb je geen zetten meer, draai dan kaarten van de voorraad.",
  sections: [
    {
      heading: "Wat is het doel?",
      blocks: [
        {
          type: "p",
          text: "Het kaartspel dat de meeste mensen Patience of Solitaire noemen, heet officieel **Klondike**. Je speelt het alleen met één gewoon pak van 52 kaarten. Je wint als alle kaarten gesorteerd op de vier eindstapels liggen: alle schoppen van aas tot heer op één stapel, alle harten op een andere, enzovoort.",
        },
        {
          type: "p",
          text: "Aan het begin worden 28 kaarten verdeeld over zeven kolommen (het **tableau**). Van elke kolom ligt alleen de bovenste kaart open. De andere 24 kaarten wachten gesloten in de **voorraad**. Speel je met echte kaarten? Dan laat [hoe je Patience klaarlegt](/guides/how-to-set-up-solitaire/) het delen stap voor stap zien. Deze uitleg gaat over wat daarna komt: de regels, en een eerste spel zet voor zet.",
        },
        {
          type: "p",
          text: "Een kleine uitleg over de kaarten: in de tekst en op de tekeningen gebruiken we A voor aas, K voor heer, Q voor vrouw en J voor boer. Zo staan ze ook in het spel.",
        },
      ],
    },
    {
      heading: "De regels van Patience",
      blocks: [
        {
          type: "table",
          head: ["Waar", "Wat je kunt doen"],
          rows: [
            [
              "Eindstapels",
              "Begin elke stapel met een aas en leg daarop de 2, 3, 4… van **dezelfde soort**, tot en met de heer.",
            ],
            [
              "Kolommen",
              "Leg een kaart op een open kaart die **één hoger** is en van de **andere kleur**: een zwarte 9 op een rode 10.",
            ],
            [
              "Rijtjes",
              "Verplaats een rijtje open kaarten in één keer, zolang de bovenste kaart past op de plek waar je hem neerlegt.",
            ],
            [
              "Gesloten kaarten",
              "Verlaat de laatste open kaart een kolom, dan draai je de kaart eronder om.",
            ],
            [
              "Lege kolommen",
              "Alleen een heer, of een rijtje dat met een heer begint, mag daar neer.",
            ],
            [
              "Voorraad en aflegstapel",
              "Draai kaarten van de voorraad op de aflegstapel. Alleen de bovenste kaart van de aflegstapel mag je spelen.",
            ],
          ],
          caption: "De zes regels waar het hele spel op draait.",
        },
        {
          type: "p",
          text: "Twee dingen gaan bij beginners vaak mis. Ten eerste: in de kolommen **wisselt de kleur af, de soort maakt niet uit**. De harten 8 en de ruiten 8 mogen allebei op de klaveren 9. Ten tweede ligt de volgorde vast: een vrouw op een heer, een boer op een vrouw, en op een aas leg je in de kolommen niets. Azen horen op de eindstapels.",
        },
        {
          type: "p",
          text: "Is de voorraad leeg, dan draai je de aflegstapel om en wordt die weer de voorraad. In het klassieke spel, en op GameLake, mag je zo vaak door de voorraad heen als je wilt. Sommige telsystemen, zoals Vegas-telling, beperken het aantal rondes.",
        },
      ],
    },
    {
      heading: "Je eerste spel, zet voor zet",
      blocks: [
        {
          type: "p",
          text: "Hier zie je een echte deal uit het level Makkelijk van GameLake, waarbij je één kaart tegelijk van de voorraad draait. Elke zet hieronder is gecontroleerd met de regels van het spel. Je kunt dus meespelen met een pak kaarten, of gewoon meelezen.",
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
              { from: 0, to: 0, text: "Voorraad" },
              { from: 1, to: 1, text: "Aflegstapel" },
              { from: 3, to: 6, text: "Eindstapels" },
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
          alt: "Een nieuwe Patience-deal. Kolom 1 tot en met 7 tonen open K♠, 7♠, A♠, J♥, J♣, Q♦ en A♣. Pijlen sturen de schoppen aas en de klaveren aas naar de eindstapels en de ruiten vrouw op de schoppen heer.",
          caption:
            "De beginstand. Beide azen kunnen meteen naar huis, en de rode vrouw past op de zwarte heer.",
        },
        {
          type: "ol",
          items: [
            "**A♠ naar een eindstapel.** Azen gaan altijd meteen omhoog. In kolom 3 komt een 5♥ tevoorschijn.",
            "**A♣ naar een eindstapel.** In kolom 7 komt een 8♦ tevoorschijn.",
            "**Q♦ op K♠.** Rode vrouw op zwarte heer. In kolom 6 komt een K♣ tevoorschijn.",
            "**J♣ op Q♦.** Zwarte boer op rode vrouw: zo groeit het rijtje in kolom 1. In kolom 5 komt een 6♦ tevoorschijn.",
            "**7♠ op 8♦.** Kolom 2 verliest zijn enige gesloten kaart en toont een 6♠.",
            "**6♦ op 7♠.** Het rijtje in kolom 7 wordt 8♦ 7♠ 6♦ en in kolom 5 komt een 6♣ tevoorschijn.",
            "**5♥ op 6♠.** In kolom 3 komt de laatste verborgen kaart tevoorschijn, een J♠.",
          ],
        },
        {
          type: "p",
          text: "Zeven zetten, zeven verborgen kaarten omgedraaid, en de voorraad is nog niet aangeraakt. Die gewoonte wil je opbouwen: **kijk eerst naar de kolommen** en trek pas een kaart als zij niets meer te bieden hebben.",
        },
        {
          type: "p",
          text: "Nu is er niets nuttigs meer in de kolommen te doen (de Q♦ en J♣ kunnen wel naar de K♣, maar dat schuift ze alleen maar door). Tijd dus voor de voorraad. De eerste kaart is de 7♥, die nergens heen kan: hij heeft een zwarte 8 nodig en die ligt er niet. De volgende is de 5♠, die op de 6♦ past. Dan de 2♥, die op zijn aas moet wachten, en de 4♠, die op de 5♥ past.",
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
              { from: 0, to: 0, text: "Voorraad" },
              { from: 1, to: 1, text: "Aflegstapel" },
              { from: 3, to: 6, text: "Eindstapels" },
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
          alt: "Hetzelfde spel een paar zetten later. De azen van schoppen en klaveren liggen op de eindstapels, de harten 2 ligt op de aflegstapel, kolom 1 bevat K♠ Q♦ J♣, kolom 2 bevat 6♠ 5♥ 4♠ en kolom 7 heeft vijf gesloten kaarten onder het rijtje 8♦ 7♠ 6♦ 5♠.",
          caption:
            "Negen zetten en vier keer trekken verder. De 2♥ wacht op zijn aas. Kolom 7 verbergt nog vijf kaarten, dus daar graaf je als volgende.",
        },
        {
          type: "p",
          text: "Vanaf hier gaat het spel op dezelfde manier door: blijf kaarten van de voorraad draaien, speel wat past, en kijk bij elke nieuwe kaart die tevoorschijn komt opnieuw naar het hele tafereel. Deze deal is te winnen, net als elke deal op GameLake.",
        },
      ],
    },
    {
      heading: "Zo eindigt een spel",
      blocks: [
        {
          type: "ul",
          items: [
            "**Je wint** als alle 52 kaarten op de eindstapels liggen. Zodra alle kaarten open liggen en de voorraad leeg is, is de rest een formaliteit: op GameLake verschijnt dan een knop **Voltooien** die alle kaarten voor je naar huis stuurt.",
            "**Je zit vast** als je de hele voorraad hebt doorgewerkt zonder ook maar één kaart te kunnen spelen. Met echte kaarten is het spel dan afgelopen. Op GameLake kun je zetten **ongedaan maken** en een andere route proberen.",
          ],
        },
        {
          type: "tip",
          text: "Heb je een kaart te vroeg naar een eindstapel gebracht? Op GameLake sleep je hem weer terug naar een kolom. Veel beginners weten dat niet. Het is vaak precies de zet die een vastgelopen spel weer vlot trekt.",
        },
      ],
    },
    {
      heading: "Patience met echte kaarten",
      blocks: [
        {
          type: "p",
          text: "De regels zijn precies hetzelfde met een gewoon pak kaarten. Een paar dingen maken het prettiger:",
        },
        {
          type: "ul",
          items: [
            "**Laat de kolommen naar beneden toe overlappen**, zodat je elke open kaart kunt lezen. Gesloten kaarten mogen bijna op elkaar liggen.",
            "**Houd de voorraad in je hand** en draai de kaarten één voor één op de aflegstapel (of drie tegelijk bij de moeilijkere versie).",
            "**Spreek huisregels met jezelf af** voordat je begint: 1 of 3 kaarten trekken, en hoe vaak je door de voorraad mag. Beide is prima, als je het maar niet halverwege verandert.",
            "**Geen ongedaan maken.** Met echte kaarten ligt elke zet vast. Denk dus even na voor zetten die je niet terug kunt draaien, zoals een kaart naar een eindstapel brengen.",
          ],
        },
        {
          type: "p",
          text: "Niet elke geschudde deal is te winnen, ook niet met perfect spel. Een verloren spel met echte kaarten is dus niet altijd jouw schuld. Online op GameLake wordt elke deal eerst door een solver gecontroleerd.",
        },
      ],
    },
    {
      heading: "Beginnersfouten om te vermijden",
      blocks: [
        {
          type: "ul",
          items: [
            "**Trekken voordat je de kolommen hebt bekeken.** Eerst zetten in de kolommen, dan pas de voorraad.",
            "**Bouwen in dezelfde kleur.** Een rode 5 mag niet op een rode 6, hoe verleidelijk ook.",
            "**Een kolom leegmaken zonder heer om hem te vullen.** Alleen een heer mag op die lege plek.",
            "**De kolommen rechts vergeten.** Daar zitten de meeste verborgen kaarten, tot wel zes in kolom 7.",
          ],
        },
        {
          type: "p",
          text: "Wil je meer? [Hoe je Patience wint](/guides/how-to-win-solitaire/) geeft tien strategieën, van het kiezen van de juiste heer tot het moment om kaarten van de eindstapels af te houden. Zin in een lastiger kaartspel? Probeer dan [Spider Solitaire](/guides/how-to-play-spider-solitaire/) of [FreeCell](/guides/how-to-play-freecell/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hoe speel je Patience stap voor stap?",
      "Leg zeven kolommen (van 1 tot 7 kaarten, de bovenste open) en bewaar 24 kaarten als voorraad. Breng azen naar de eindstapels, bouw de kolommen aflopend op in wisselende kleuren, draai verborgen kaarten om zodra je ze vrijmaakt en trek van de voorraad als je geen zetten meer hebt. Sorteer elke soort van aas tot heer om te winnen.",
    ],
    [
      "Mag je bij Patience elke kaart op een lege kolom leggen?",
      "Nee. Bij klassieke Klondike mag alleen een heer, of een rijtje kaarten dat met een heer begint, op een lege kolom.",
    ],
    [
      "Maakt de soort uit bij het bouwen van de kolommen?",
      "Alleen de kleur telt. Je bouwt aflopend in wisselende kleuren, dus de harten 8 en de ruiten 8 mogen allebei op een zwarte 9. De soort speelt alleen een rol op de eindstapels.",
    ],
    [
      "Hoe vaak mag je bij Patience door de voorraad heen?",
      "Bij klassieke Patience, en op GameLake, zo vaak als je wilt. Sommige telsystemen, zoals Vegas, beperken je tot één of drie rondes.",
    ],
    [
      "Mag je kaarten terugpakken van een eindstapel?",
      "In veel versies mag dat, ook op GameLake: sleep de bovenste kaart van een eindstapel terug naar een kolom waar hij past. Bij sommige strenge huisregels is dat met echte kaarten niet toegestaan.",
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
