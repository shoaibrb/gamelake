import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-101-okey",
  slug: "101-okey-regels",
  game: "okey101",
  title: "101 Okey regels: openen, leggen en tellen",
  seoTitle: "101 Okey regels: openen en punten | GameLake",
  description: "De regels van 101 Okey: 106 stenen en de okey, pakken en weggooien, reeksen, groepen en paren, openen met 101 punten, aanleggen, strafpunten en de telling.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "101 Okey is een Turks stenenspel voor **vier spelers** met **106 stenen**. Iedereen krijgt **21 stenen** (wie begint 22). In je beurt **pak** je een steen, leg je combinaties als je kunt en **gooi je er een weg**. Je **opent** door in één beurt reeksen en groepen van **minstens 101 punten** te leggen, of **vijf paren**; daarna mag je aanleggen bij elke combinatie op tafel. Wie het eerst alles kwijt is wint de ronde, en het **laagste totaal** wint het spel.",
  sections: [
    {
      heading: "De stenen en de okey",
      blocks: [
        {
          type: "p",
          text: "Je speelt met een gewone Okey-set: **106 stenen**, **1 tot en met 13** in rood, geel, blauw en zwart, **twee van elk**, en **twee nepjokers**. Eén steen wordt open gelegd als **aanwijzer**; de volgende in zijn kleur is de **okey**, en beide exemplaren zijn jokers. De nepjokers tellen als de okey-steen.",
        },
        {
          type: "ul",
          items: [
            "Wie begint krijgt **22 stenen**, de rest **21**; in het midden blijven er zo'n twintig over.",
            "Er wordt naar rechts gespeeld. Wie begint legt (als het kan) en gooit weg zonder te pakken.",
            "[Speel 101 Okey](/nl/spelletjes/101-okey/) gratis online, solo of als koppel.",
          ],
        },
      ],
    },
    {
      heading: "Een beurt",
      blocks: [
        {
          type: "p",
          text: "Elke beurt heeft drie stappen: een steen pakken, leggen als je wilt en kunt, en een steen weggooien naar de speler rechts.",
        },
        {
          type: "ul",
          items: [
            "**Pak** uit het midden, of neem de steen die de speler links net weggooide, maar alleen als je hem **deze beurt op tafel legt**.",
            "**Leg** combinaties of leg aan op tafel (na het openen).",
            "**Gooi** een steen weg. Elke beurt eindigt zo.",
          ],
        },
      ],
    },
    {
      heading: "Reeksen, groepen en paren",
      blocks: [
        {
          type: "ul",
          items: [
            "Een **reeks** is minstens drie stenen van één kleur op volgorde, zoals rood 4-5-6-7. De **1 telt alleen laag**: 12-13-1 telt niet.",
            "Een **groep** is drie of vier stenen van hetzelfde getal in verschillende kleuren.",
            "Een **paar** is twee dezelfde stenen; paren tellen alleen als je met paren opent.",
            "Een joker kan elke plek in een reeks of groep innemen.",
          ],
        },
      ],
    },
    {
      heading: "Openen met 101",
      blocks: [
        {
          type: "p",
          text: "Voor je de tafel mag aanraken moet je **openen**: leg in één beurt reeksen en groepen waarvan de getallen samen **101 of meer** zijn (een joker telt als de steen die hij vervangt), of **vijf paren**, en dan speel je de hele ronde met paren.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Reeks · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Groep · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Reeks · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "Een opening van drie combinaties: rood 10-11-12-13 (46 punten), een groep 12'en in zwart, blauw en geel (36) en blauw 7, de okey en blauw 9, waarbij de okey blauw 8 vervangt (24). Samen 106 punten.",
          caption: "Drie combinaties van samen 106: genoeg om te openen. De okey (hier geel 13) vervangt blauw 8.",
        },
        {
          type: "ul",
          items: [
            "Punten zijn gewoon de getallen: een groep 13'en is 39 waard, de reeks 1-2-3 maar 6.",
            "Leg je **alles op één steen na** in één beurt, dan mag je ook onder 101 openen. Zo uitgaan (elden) telt dubbel.",
            "In het spel tik je de stenen aan en dan Leggen, zodat ze in je bakje komen; tik Openen als het 101 toont.",
          ],
        },
      ],
    },
    {
      heading: "Na het openen",
      blocks: [
        {
          type: "ul",
          items: [
            "Leg in latere beurten meer combinaties van jouw soort.",
            "**Leg aan** bij elke reeks of groep op tafel, van jou of van een ander.",
            "Bij paren legt niemand aan, en een joker op tafel blijft liggen.",
            "Houd een steen over om weg te gooien: je gaat uit door alles op één na te leggen en de laatste weg te gooien.",
          ],
        },
      ],
    },
    {
      heading: "Strafpunten en telling",
      blocks: [
        {
          type: "p",
          text: "Er wordt geteld zoals bij golf: **minder is beter**. Elke ronde komt bij je totaal, en het laagste totaal wint.",
        },
        {
          type: "ul",
          items: [
            "De winnaar van de ronde schrijft **−101**.",
            "De rest schrijft **de getallen die ze overhouden**; een overgebleven joker telt **101**. Wie **niet opende** schrijft **202**.",
            "Uitgaan met de **okey**, of na een opening met **paren**, verdubbelt alles (beide: vier keer).",
            "**Elden** (alles in één beurt): −202 voor de winnaar, 404 voor de rest.",
            "**101 strafpunten**: een joker weggooien, of een steen die bij een combinatie op tafel past.",
            "Is het midden op, dan wint niemand de ronde: iedereen telt wat hij heeft, 202 wie niet opende.",
          ],
        },
      ],
    },
    {
      heading: "Als koppel (eşli)",
      blocks: [
        {
          type: "p",
          text: "Als koppel vormen de spelers tegenover elkaar een team: jij en Pip tegen Hops en Shelly. Iedereen wordt gewoon geteld, de maat van de winnaar schrijft die ronde **0**, en het koppel met het laagste totaal wint.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tel voor je opent**: zet je rek in combinaties en tel op.",
            "**Hoge stenen openen sneller**, maar kosten het meest als je ze overhoudt.",
            "**Bewaar de okey** voor je opening en gooi hem nooit weg: 101 punten.",
            "**Kijk naar de tafel voor je weggooit**: een passende steen is een cadeau van 101.",
            "**Paren zijn een gok**: ze openen snel, maar wat overblijft telt dubbel.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["Hoeveel stenen krijg je bij 101 Okey?", "Iedereen 21, wie begint 22: die legt als het kan en gooit weg zonder te pakken."],
    ["Mag je onder de 101 punten openen?", "Alleen als je in dezelfde beurt alles op één steen na legt en uitgaat (elden). Anders heb je 101 punten of vijf paren nodig."],
    ["Mag ik de steen pakken die mijn buur weggooide?", "Ja, de steen die de speler links net weggooide, maar alleen als je hem in dezelfde beurt op tafel legt."],
    ["Is 101 hetzelfde als Okey?", "Nee. Bij gewoon Okey ga je uit met 14 geordende stenen op je rek, zonder iets te leggen. Bij 101 open je op tafel, leg je aan en tel je wat overblijft."],
  ],
};

export default article;
