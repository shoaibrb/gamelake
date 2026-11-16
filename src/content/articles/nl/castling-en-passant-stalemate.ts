import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "castling-en-passant-stalemate",
  slug: "rokeren-en-passant-pat",
  game: "chess",
  title: "Rokeren, en passant en pat uitgelegd",
  seoTitle: "Rokeren, en passant en pat in schaken | GameLake",
  description:
    "De drie schaakregels waar beginners het vaakst over twisten: hoe en wanneer je rokeert, hoe en passant werkt en waarom pat remise is, geen winst.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "**Rokeren** betekent dat je koning twee velden naar een toren schuift en de toren over de koning heen springt naar het veld dat de koning net passeerde. **En passant** laat een pion een vijandelijke pion slaan die net twee velden is opgeschoven en naast hem is beland, alsof die maar één veld was gegaan. **Pat** is wanneer de speler die aan zet is niet schaak staat, maar geen enkele legale zet heeft: het spel eindigt in remise.",
  sections: [
    {
      heading: "Wat is rokeren?",
      blocks: [
        {
          type: "p",
          text: "Rokeren is de enige zet in het schaken waarbij je twee stukken tegelijk verplaatst: je koning en een van je torens. Je doet twee nuttige dingen in één beurt: je zet de koning veilig achter zijn pionnen en je brengt een toren richting het midden.",
        },
        {
          type: "h3",
          text: "Zo rokeer je",
        },
        {
          type: "ul",
          items: [
            "**Korte rokade (aan de koningsvleugel):** de koning gaat twee velden naar de h-toren (e1 naar g1 bij wit) en de toren springt naar het veld ernaast (h1 naar f1). Genoteerd als **O-O**.",
            "**Lange rokade (aan de damevleugel):** de koning gaat twee velden naar de a-toren (e1 naar c1) en de toren springt naar d1. Genoteerd als **O-O-O**.",
          ],
        },
        {
          type: "p",
          text: "Zwart rokeert op dezelfde manier op de achtste rij: de koning gaat naar g8 of c8, de toren naar f8 of d8. In toernooien verplaats je eerst de koning en dan de toren, met één hand.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Ke1", "Rh1"],
                ranks: [1],
              },
              alt: "De eerste rij van wit vóór het rokeren: toren op a1, koning op e1, toren op h1, met lege velden ertussen.",
              caption:
                "Vooraf: koning op e1, torens op a1 en h1, niets ertussen.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Kg1", "Rf1"],
                ranks: [1],
                highlight: ["e1", "h1"],
              },
              alt: "De eerste rij van wit na de korte rokade: koning op g1, toren op f1, andere toren nog op a1. De beginvelden e1 en h1 van koning en toren zijn gemarkeerd.",
              caption:
                "Na de korte rokade (O-O): koning e1 naar g1, toren h1 naar f1. Beginvelden gemarkeerd.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Kc1", "Rd1", "Rh1"],
                ranks: [1],
                highlight: ["a1", "e1"],
              },
              alt: "De eerste rij van wit na de lange rokade: koning op c1, toren op d1, andere toren nog op h1. De beginvelden a1 en e1 zijn gemarkeerd.",
              caption:
                "Na de lange rokade (O-O-O): koning e1 naar c1, toren a1 naar d1.",
            },
          ],
        },
        {
          type: "h3",
          text: "Wanneer je niet mag rokeren",
        },
        {
          type: "p",
          text: "Je mag alleen rokeren als **al** deze punten kloppen:",
        },
        {
          type: "ol",
          items: [
            "Je koning heeft dit spel **nog nooit gezet**.",
            "De toren waarmee je rokeert heeft **nog nooit gezet**.",
            "Er staan **geen stukken tussen** de koning en die toren.",
            "Je koning staat op dit moment **niet schaak**.",
            "De koning komt **niet langs** een veld dat door een vijandelijk stuk wordt aangevallen.",
            "De koning komt **niet schaak** te staan.",
          ],
        },
        {
          type: "p",
          text: "Sommige dingen denkt men vaak dat ze verboden zijn, maar dat zijn ze niet: de **toren** mag aangevallen worden, en bij de lange rokade mag de toren over een aangevallen veld heen (b1 of b8), want alleen de route van de koning telt. Je mag ook later nog rokeren als je eerder schaak stond, zolang je daaruit kwam zonder de koning te zetten.",
        },
      ],
    },
    {
      heading: "Wat is en passant?",
      blocks: [
        {
          type: "p",
          text: "En passant is Frans voor ‘in het voorbijgaan’. De regel bestaat vanwege de dubbele eerste pionzet. Zonder deze regel kon een pion langs een vijandelijke pion glippen die hem had kunnen slaan als hij maar één veld was opgeschoven.",
        },
        {
          type: "p",
          text: "Dit is de regel. Als een vijandelijke pion **twee velden** vanaf zijn beginveld zet en **direct naast** jouw pion belandt, mag jouw pion hem slaan **alsof hij maar één veld was gegaan**: je zet diagonaal naar het veld dat hij oversloeg, en de vijandelijke pion verdwijnt van het bord.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe5", "pd5"],
            files: "abcdefgh",
            ranks: [4, 5, 6, 7],
            arrows: [["d7", "d5"]],
            dots: ["d6"],
            captures: ["d5"],
          },
          alt: "De zwarte pion is net van d7 naar d5 gegaan en staat naast de witte pion op e5. Wit kan en passant slaan door de pion van e5 naar d6 te zetten, waarna de zwarte pion op d5 verdwijnt.",
          caption:
            "Zwart heeft net d7 naar d5 gespeeld. De witte pion op e5 mag hem en passant slaan door naar d6 te gaan (stip); de pion op d5 (omcirkeld) wordt van het bord gehaald.",
        },
        {
          type: "ul",
          items: [
            "Alleen **pionnen** kunnen en passant slaan, en alleen **pionnen** kunnen zo geslagen worden.",
            "Je pion moet op zijn **vijfde rij** staan (rij 5 voor wit, rij 4 voor zwart) om het mogelijk te maken.",
            "Je moet het **meteen** doen, op de allereerstvolgende zet. Speel je iets anders, dan is de kans weg.",
            "Het is niet verplicht, behalve als het je enige legale zet is. Dan moet je hem spelen, net als elke andere zet.",
          ],
        },
      ],
    },
    {
      heading: "Wat is pat?",
      blocks: [
        {
          type: "p",
          text: "Pat ontstaat wanneer de speler die aan zet is **geen legale zet** heeft, maar zijn koning **niet schaak** staat. Het spel is direct afgelopen in **remise**. Niemand wint, hoeveel materiaal een speler ook heeft.",
        },
        {
          type: "p",
          text: "Veel beginners die ruim voorstaan trappen hierin: ze slaan alle vijandelijke stukken en laten de laatste koning per ongeluk nergens meer heen kunnen. Dit is het klassieke voorbeeld:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["kh8", "Qg6", "Kf6"],
            files: "defgh",
            ranks: [5, 6, 7, 8],
            highlight: ["g6"],
          },
          alt: "Zwarte koning op h8, witte dame op g6, witte koning op f6. Zwart is aan zet. De zwarte koning staat niet schaak, maar g8, g7 en h7 worden allemaal aangevallen, dus Zwart heeft geen legale zet: pat.",
          caption:
            "Zwart is aan zet: de koning op h8 staat niet schaak, maar g8, g7 en h7 worden allemaal gedekt. Geen legale zet, dus het is pat en remise. Dg7 in plaats van Dg6 was schaakmat geweest.",
        },
        {
          type: "table",
          head: ["", "Koning in schaak?", "Legale zet mogelijk?", "Uitslag"],
          rows: [
            ["Schaak", "Ja", "Ja", "Het spel gaat door; je moet uit schaak komen"],
            ["Schaakmat", "Ja", "Nee", "De aanvallende partij wint"],
            ["Pat", "Nee", "Nee", "Remise"],
          ],
        },
        {
          type: "tip",
          text: "Sta je ver voor? Vraag jezelf dan vóór elke zet af: “Heeft mijn tegenstander hierna nog een legale zet?” Is het antwoord nee en staat zijn koning niet schaak, zoek dan een andere zet.",
        },
      ],
    },
    {
      heading: "Andere manieren waarop een schaakpartij remise kan eindigen",
      blocks: [
        {
          type: "p",
          text: "Pat is een van de manieren om remise te spelen. Dit zijn de andere die je tegenkomt:",
        },
        {
          type: "ul",
          items: [
            "**Drie keer dezelfde stelling:** dezelfde stelling komt drie keer voor met dezelfde speler aan zet.",
            "**De 50-zettenregel:** 50 zetten van elke speler zonder dat er iets geslagen of een pion gezet wordt.",
            "**Te weinig materiaal:** geen van beide partijen kan nog schaakmat zetten, bijvoorbeeld koning tegen koning, of koning en loper tegen koning.",
            "**Overeenkomst:** beide spelers stemmen in met remise.",
          ],
        },
        {
          type: "p",
          text: "Schaken op GameLake speelt al deze regels mee, inclusief rokeren, en passant en promotie van pionnen, dus je kunt ze oefenen tegen Hops of met een vriend. Ken je de stukken zelf nog niet goed? Begin dan met [hoe de schaakstukken bewegen](/guides/how-chess-pieces-move/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Mag je rokeren als je schaak staat?",
      "Nee. Je mag niet rokeren terwijl je koning schaak staat, en de koning mag niet langs of op een aangevallen veld komen. Je mag later wel rokeren als je uit schaak kwam zonder de koning te zetten.",
    ],
    [
      "Mag je rokeren als de toren wordt aangevallen?",
      "Ja. Alleen het beginveld van de koning, het veld dat hij passeert en het veld waar hij op landt moeten veilig zijn.",
    ],
    [
      "Is en passant verplicht?",
      "Nee, het is optioneel en het kan alleen op de zet direct nadat de vijandelijke pion twee velden is opgeschoven. Het wordt alleen verplicht als het toevallig je enige legale zet is.",
    ],
    [
      "Is pat een winst of remise?",
      "Remise. Als de speler die aan zet is geen legale zet heeft en niet schaak staat, eindigt het spel in remise, ook als de tegenstander veel meer stukken heeft.",
    ],
    [
      "Wat is het verschil tussen schaakmat en pat?",
      "Bij schaakmat staat de koning schaak en kan hij niet ontsnappen, dus de aanvaller wint. Bij pat staat de koning niet schaak, maar heeft de speler geen legale zet, dus het spel is remise.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "how-to-set-up-a-chess-board",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
