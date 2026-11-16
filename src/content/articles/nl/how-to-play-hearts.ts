import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hearts",
  slug: "hartenjagen-regels",
  game: "hearts",
  title: "Hartenjagen spelen: regels, kaarten doorgeven en punten",
  seoTitle: "Hartenjagen spelregels: passen en punten | GameLake",
  description:
    "Leer hartenjagen: delen, drie kaarten doorgeven, kleur bekennen, harten breken, schoppenvrouw van 13 punten, de maan schieten en punten tellen.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Hartenjagen is een slagenspel voor vier spelers waarbij je **zo min mogelijk punten** wilt halen. Elke hartenkaart die je wint is 1 punt waard en de **schoppenvrouw is 13 punten**. Iedereen geeft drie kaarten door, klaveren 2 komt als eerste uit en je moet kleur bekennen als je kunt. Haalt iemand **100 punten**, dan wint de speler met de laagste score.",
  sections: [
    {
      heading: "Wat heb je nodig en wat is het doel?",
      blocks: [
        {
          type: "p",
          text: "Voor hartenjagen heb je één standaard kaartspel van 52 kaarten nodig en vier spelers, die allemaal voor zichzelf spelen. De aas is de hoogste kaart, dus de volgorde loopt van 2 (laagste) via 10, boer, vrouw en heer naar de aas. Er is geen troef: een slag wordt altijd gewonnen door de hoogste kaart van de kleur waarmee is uitgekomen.",
        },
        {
          type: "p",
          text: "Anders dan bij de meeste kaartspellen wil je hier juist geen slagen winnen. Je wilt vooral de slagen met strafkaarten vermijden: de 13 hartenkaarten en de schoppenvrouw. Punten zijn slecht, en wie aan het eind de laagste score heeft, wint. Alle regels hieronder kun je uitproberen in het [hartenjagen-spel van GameLake](/games/hearts/), waar je speelt tegen Hops de schildpad en zijn vijvervrienden Pip en Shelly.",
        },
      ],
    },
    {
      heading: "Het delen",
      blocks: [
        {
          type: "p",
          text: "Schud en deel het hele spel uit, steeds één kaart per speler. Zo krijgt iedereen 13 kaarten. Pak je kaarten op en sorteer ze per kleur; dat maakt de rest van de ronde een stuk makkelijker. In het online spel worden je kaarten voor je gesorteerd: klaveren, ruiten, schoppen en harten van links naar rechts, van laag naar hoog.",
        },
      ],
    },
    {
      heading: "Drie kaarten doorgeven",
      blocks: [
        {
          type: "p",
          text: "Voordat er een kaart wordt gespeeld, kiest iedereen **drie kaarten om door te geven** aan een andere speler. Eerst kiest iedereen, daarna geven alle spelers tegelijk door. Je kunt dus niet aan de hand van je nieuwe kaarten bepalen wat je weggeeft. De richting verandert elke ronde:",
        },
        {
          type: "ol",
          items: [
            "Ronde 1: geef door aan de speler links van je.",
            "Ronde 2: geef door aan de speler rechts van je.",
            "Ronde 3: geef door aan de speler tegenover je.",
            "Ronde 4: **niet doorgeven** (een behoudronde). Daarna begint de cyclus opnieuw.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            hand: [
              "2c",
              "5c",
              "9c",
              "3d",
              "8d",
              "Kd",
              "4s",
              "Js",
              "Qs",
              "As",
              "3h",
              "10h",
              "Ah",
            ],
            ring: ["Qs", "As", "Ah"],
            pass: "left",
          },
          alt: "Jouw 13 kaarten onderaan een ronde groene tafel. De schoppenvrouw, de schoppenaas en de hartenaas hebben een limoengroene ring, en een pijl wijst van jouw hand naar Hops aan de linkerkant.",
          caption:
            "Naar links doorgeven: de schoppenvrouw met maar twee kleine schoppen om zich achter te verstoppen, de schoppenaas die haar kan vangen, en de hartenaas.",
        },
        {
          type: "p",
          text: "De meeste spelers geven hun gevaarlijkste kaarten door: de schoppenvrouw, de schoppenaas en schoppenheer, en hoge hartenkaarten. Ook alle kaarten van een korte kleur doorgeven is slim, want als je een kleur niet hebt, kun je later slechte kaarten kwijt. Meer hierover lees je in onze [strategiegids voor hartenjagen](/guides/hearts-strategy/).",
        },
      ],
    },
    {
      heading: "De slagen spelen",
      blocks: [
        {
          type: "p",
          text: "Wie **klaveren 2** heeft, komt ermee uit en start zo de eerste slag. Het spel gaat daarna naar links (met de klok mee) en elke speler legt één kaart neer. Liggen er vier kaarten, dan is de slag klaar en komt de winnaar van die slag uit voor de volgende. Een ronde heeft 13 slagen.",
        },
        {
          type: "ul",
          items: [
            "**Kleur bekennen.** Heb je een kaart van de kleur waarmee is uitgekomen, dan moet je er een spelen. Welke, mag je zelf kiezen.",
            "**Kun je niet bekennen? Speel wat je wilt.** Heb je geen kaart van de gevraagde kleur, dan mag je elke kaart spelen. Dan gooi je de schoppenvrouw en hartenkaarten op de slagen van anderen.",
            "**De hoogste kaart van de gevraagde kleur wint.** Kaarten van andere kleuren winnen nooit, hoe hoog ze ook zijn.",
            "**Geen punten in de eerste slag.** In de eerste klaverenslag mag je geen hartenkaart of schoppenvrouw gooien, tenzij je niets anders hebt.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            trick: ["Jd", "3h", "9d", "Qd"],
            lead: 2,
            winner: 3,
            ring: ["Qd"],
            warn: ["3h"],
          },
          alt: "Een slag op de groene tafel. Pip bovenaan kwam uit met ruiten negen, Shelly rechts speelde de ruitenvrouw (limoengroene ring), jij speelde de ruitenboer en Hops links, die geen ruiten meer had, gooide harten drie (oranje ring). Een pijl wijst naar Shelly.",
          caption:
            "Pip kwam uit met ruiten. Hops heeft geen ruiten meer en gooit een hartenkaart. Shelly's vrouw is de hoogste ruiten, dus zij pakt de slag en het 1 punt dat erin zit.",
        },
      ],
    },
    {
      heading: "Harten breken",
      blocks: [
        {
          type: "p",
          text: "Je mag pas met harten **uitkomen** als harten zijn “gebroken”. Dat betekent dat er in een eerdere slag al een hartenkaart is gespeeld door iemand die geen kleur kon bekennen (zoals Hops' harten drie hierboven). Daarna mag iedereen met harten uitkomen. De enige uitzondering: heb je alleen nog hartenkaarten in je hand, dan mag je er toch een spelen om uit te komen.",
        },
        {
          type: "p",
          text: "In de versie van GameLake breekt de schoppenvrouw de harten niet, net als in de meeste Amerikaanse regels. Alleen een hartenkaart doet dat. Het spel laat je gewoon niet te vroeg met harten uitkomen, en Hops vertelt je waarom als je het probeert.",
        },
      ],
    },
    {
      heading: "Punten tellen per ronde",
      blocks: [
        {
          type: "p",
          text: "Zijn alle 13 slagen gespeeld, dan telt iedereen de strafkaarten in de slagen die hij heeft gewonnen. De andere kaarten zijn niets waard.",
        },
        {
          type: "table",
          head: ["Kaart", "Punten"],
          rows: [
            ["Elke hartenkaart (2♥ t/m A♥)", "1 punt, samen 13"],
            ["Schoppenvrouw (Q♠)", "13 punten"],
            ["Alle andere kaarten", "0"],
            ["Totaal per ronde", "26 punten"],
          ],
          caption: "Er zijn in elke ronde altijd 26 punten te verdelen.",
        },
        {
          type: "h3",
          text: "De maan schieten",
        },
        {
          type: "p",
          text: "Pakt één speler **alle 26 punten**, dus elke hartenkaart plus de schoppenvrouw, dan heeft hij **de maan geschoten** (in het Engels “shooting the moon”). Hij krijgt dan 0 punten voor de ronde en elk van de andere drie spelers krijgt in plaats daarvan 26. Het is een groot risico, want 25 van de 26 punten halen is een ramp. In onze gids over [de maan schieten bij hartenjagen](/guides/shooting-the-moon-hearts/) lees je wanneer je het moet proberen en hoe je het tegenhoudt.",
        },
      ],
    },
    {
      heading: "Zo win je het spel",
      blocks: [
        {
          type: "p",
          text: "Tel de punten van elke ronde bij je totaal op. Het spel eindigt aan het eind van de ronde waarin iemand **100 punten** haalt of overschrijdt. De speler met het **laagste** totaal wint. Staan twee spelers gelijk met de laagste score, dan speelt GameLake nog één ronde om te beslissen.",
        },
        {
          type: "tip",
          text: "Een spel duurt meestal zes tot tien rondes. Houd de stand in de gaten: zit iemand dicht bij 100, dan wil de koploper vaak dat het spel afgelopen is, en moeten de anderen misschien punten dumpen op de speler die voorstaat.",
        },
      ],
    },
    {
      heading: "De regels van hartenjagen in het kort",
      blocks: [
        {
          type: "table",
          head: ["Regel", "Zo werkt het"],
          rows: [
            [
              "Spelers en kaarten",
              "4 spelers, elk 13 kaarten, aas is hoogst, geen troef",
            ],
            [
              "Doorgeven",
              "3 kaarten: links, rechts, tegenover, daarna niet doorgeven",
            ],
            ["Eerste uitkomst", "Klaveren 2"],
            [
              "Kleur bekennen",
              "Verplicht als je kunt; anders speel je elke kaart",
            ],
            [
              "Eerste slag",
              "Geen hartenkaart of schoppenvrouw (tenzij je niets anders hebt)",
            ],
            ["Uitkomen met harten", "Pas nadat er een hartenkaart is gespeeld"],
            ["Punten", "1 per hartenkaart, 13 voor de schoppenvrouw"],
            [
              "De maan schieten",
              "Pak alle 26: jij krijgt 0, de rest krijgt 26",
            ],
            ["Einde van het spel", "Iemand haalt 100; laagste score wint"],
          ],
        },
      ],
    },
    {
      heading: "Hartenjagen spelen op GameLake",
      blocks: [
        {
          type: "p",
          text: "Kies **Makkelijk**, **Gemiddeld** of **Moeilijk** om te bepalen hoe zorgvuldig Hops, Pip en Shelly spelen. Bij Makkelijk zijn ze vaak slordig. Bij Moeilijk tellen ze elke gespeelde kaart, speuren ze de schoppenvrouw op, blokkeren ze jouw pogingen om de maan te schieten en proberen ze het soms zelf.",
        },
        {
          type: "ul",
          items: [
            "**Leer het me**: Hops licht de drie kaarten uit die hij zou doorgeven, of de kaart die hij zou spelen, en legt in één korte zin uit waarom. Spellen met uitleg tellen als oefening, dus ze tellen niet mee als winst.",
            "**Dagelijks**: iedereen ter wereld krijgt elke dag dezelfde deling en dezelfde kaarten om door te geven. Speel één ronde en probeer par te verslaan: het aantal punten dat Hops haalt als hij jouw plek overneemt.",
            "**Speel tegen een vriend**: speel tegen een vriend of aan een tafel met maximaal vier mensen. Hops en zijn vrienden vullen lege plekken aan en de tafel controleert elke kaart, dus valsspelen kan niet.",
          ],
        },
        {
          type: "p",
          text: "Op een telefoon liggen je 13 kaarten in twee elkaar overlappende rijen, zodat elke kaart groot genoeg blijft om te lezen en aan te tikken. Kaarten die je niet mag spelen zijn gedimd, dus je ziet altijd precies welke keuzes je hebt.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hoeveel kaarten geef je door bij hartenjagen?",
      "Drie. In de eerste ronde geef je naar links, in de tweede naar rechts, in de derde naar de speler tegenover je en in de vierde houd je je kaarten. Daarna begint de cyclus opnieuw.",
    ],
    [
      "Wie begint er bij hartenjagen?",
      "De speler met klaveren 2. Die moet ermee uitkomen om de eerste slag van elke ronde te starten.",
    ],
    [
      "Mag je in de eerste slag een hartenkaart spelen?",
      "Nee. Hartenkaarten en de schoppenvrouw mag je niet in de eerste slag spelen, tenzij je geen klaveren hebt en alleen strafkaarten overhoudt.",
    ],
    [
      "Hoeveel punten is de schoppenvrouw waard bij hartenjagen?",
      "13 punten, evenveel als alle dertien hartenkaarten samen. Er zijn in elke ronde 26 punten.",
    ],
    [
      "Wil je bij hartenjagen veel of weinig punten?",
      "Weinig. Punten zijn strafpunten, en wie de minste punten heeft op het moment dat iemand 100 haalt, wint het spel.",
    ],
    [
      "Wat gebeurt er als je alle hartenkaarten pakt?",
      "Pak je alle 13 hartenkaarten en de schoppenvrouw, dan schiet je de maan: je krijgt 0 punten voor die ronde en alle andere spelers krijgen 26.",
    ],
  ],
  related: [
    "hearts-strategy",
    "shooting-the-moon-hearts",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
