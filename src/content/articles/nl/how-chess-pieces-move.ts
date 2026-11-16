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
  slug: "schaakstukken",
  game: "chess",
  title: "Hoe bewegen schaakstukken? Een gids voor beginners",
  seoTitle: "Zo bewegen schaakstukken: alle stukken uitgelegd | GameLake",
  description:
    "Zo bewegen en slaan de koning, dame, toren, loper, paard en pion, met een diagram per stuk. Plus: hoeveel stukken er zijn en wat ze waard zijn.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Elk schaakstuk beweegt op zijn eigen manier. De **toren** beweegt in rechte lijnen, de **loper** diagonaal, de **dame** in elke rechte of diagonale lijn en de **koning** één veld in elke richting. Het **paard** springt in een L-vorm over andere stukken heen, en de **pion** zet één veld vooruit (twee bij zijn eerste zet), maar slaat diagonaal.",
  sections: [
    {
      heading: "De basis die voor elk stuk geldt",
      blocks: [
        {
          type: "ul",
          items: [
            "Je verzet per beurt één stuk. Wit begint.",
            "Behalve het paard kan geen enkel stuk over andere stukken heen springen. Staat er iets in de weg, dan stopt de lijn daar.",
            "Je **slaat** een stuk door naar een veld te gaan waar een stuk van de tegenstander staat. Dat stuk gaat van het bord. Op een eigen stuk kun je nooit landen.",
            "Elk stuk behalve de pion slaat op dezelfde manier als het beweegt.",
            "Je mag nooit een zet doen waardoor je eigen koning schaak staat.",
          ],
        },
        {
          type: "p",
          text: "Elke speler begint met **16 stukken** (32 in totaal): 1 koning, 1 dame, 2 torens, 2 lopers, 2 paarden en 8 pionnen. Heb je het bord nog niet opgesteld? Lees dan [hoe je een schaakbord opstelt](/guides/how-to-set-up-a-chess-board/).",
        },
        {
          type: "p",
          text: "In de diagrammen zie je met groene stippen waar het stuk heen kan vanaf zijn veld.",
        },
      ],
    },
    {
      heading: "De toren",
      blocks: [
        {
          type: "p",
          text: "De toren beweegt een willekeurig aantal velden in een rechte lijn: vooruit, achteruit, naar links of naar rechts. Diagonaal kan hij niet. Torens zijn het sterkst op open lijnen zonder pionnen in de weg, en twee torens die samenwerken op dezelfde rij of lijn vormen een krachtig team.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "Een toren op d4 kan naar elk veld van de d-lijn en de vierde rij: 14 velden.",
          caption: "Een toren op d4 bereikt 14 velden langs zijn rij en lijn.",
        },
      ],
    },
    {
      heading: "De loper",
      blocks: [
        {
          type: "p",
          text: "De loper beweegt een willekeurig aantal velden diagonaal. Omdat hij alleen diagonaal beweegt, blijft een loper het hele spel op dezelfde veldkleur: elke speler heeft één loper op de lichte en één op de donkere velden.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "Een loper op d4 kan langs beide diagonalen door d4, van a1 naar h8 en van a7 naar g1: 13 velden.",
          caption:
            "Een loper op d4 bestrijkt beide diagonalen: 13 velden, allemaal donker, net als zijn eigen veld.",
        },
      ],
    },
    {
      heading: "De dame",
      blocks: [
        {
          type: "p",
          text: "De dame combineert de toren en de loper: ze beweegt een willekeurig aantal velden in een rechte lijn of langs een diagonaal. Dat maakt haar het sterkste stuk op het bord. Beginners halen hun dame vaak al vroeg naar voren, maar ze is makkelijk op te jagen. Meestal is het slimmer om eerst je paarden en lopers te ontwikkelen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "Een dame op d4 kan langs de d-lijn, de vierde rij en beide diagonalen bewegen: 27 velden.",
          caption: "Een dame in het centrum beheerst 27 velden.",
        },
      ],
    },
    {
      heading: "De koning",
      blocks: [
        {
          type: "p",
          text: "De koning beweegt één veld in elke richting. Het is het belangrijkste stuk: staat je koning schaak en kan hij niet ontsnappen, dan is het **schaakmat** en is het spel afgelopen. Een koning mag nooit naar een veld waar een stuk van de tegenstander op staat te dreigen, dus de twee koningen kunnen nooit naast elkaar staan.",
        },
        {
          type: "p",
          text: "Eén keer per spel mag de koning ook **rokeren**: hij gaat twee velden richting een toren, en de toren springt eroverheen. De voorwaarden lees je in [rokeren, en passant en pat](/guides/castling-en-passant-stalemate/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "Een koning op e4 kan naar elk van de acht velden eromheen: d3, d4, d5, e3, e5, f3, f4 en f5.",
          caption:
            "De koning gaat één veld in elke richting: acht velden vanuit het midden van het bord.",
        },
      ],
    },
    {
      heading: "Het paard",
      blocks: [
        {
          type: "p",
          text: "Het paard beweegt in een **L-vorm**: twee velden in een rechte lijn en dan één veld opzij (of eerst één en dan twee). Het is het enige stuk dat **over** andere stukken heen kan **springen**. Wat er tussen staat maakt dus niet uit, als het landingsveld maar niet bezet is door een eigen stuk.",
        },
        {
          type: "p",
          text: "Een handige regel: een paard landt altijd op een veld met de andere kleur dan het veld waar het vandaan kwam. Paarden zijn het sterkst midden op het bord, waar ze acht velden bereiken. In een hoek bereiken ze er maar twee.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "Een paard op d4, omringd door pionnen op c3, d3, e3, c5, d5 en e5, kan nog steeds springen naar b3, b5, c2, c6, e2, e6, f3 en f5.",
          caption:
            "Stukken rond het paard houden het niet tegen: vanaf d4 springt het naar acht velden.",
        },
      ],
    },
    {
      heading: "De pion",
      blocks: [
        {
          type: "p",
          text: "De pion is het simpelste stuk, maar heeft de meeste bijzondere regels:",
        },
        {
          type: "ul",
          items: [
            "Hij gaat **recht vooruit, één veld**, nooit achteruit of opzij.",
            "Alleen bij zijn **eerste zet** mag hij in plaats daarvan twee velden vooruit.",
            "Hij **slaat diagonaal**: één veld vooruit naar links of rechts. Recht vooruit slaan kan niet, dus een pion met een stuk direct voor zich zit vast.",
            "Bereikt een pion de overkant van het bord, dan **promoveert** hij: je ruilt hem in voor een dame, toren, loper of paard van jouw kleur (bijna altijd een dame). Dat mag ook als je je oorspronkelijke dame nog hebt.",
            "Er is nog één bijzondere slagzet, **en passant**. Die lees je in [onze gids over rokeren, en passant en pat](/guides/castling-en-passant-stalemate/).",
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
          alt: "Een witte pion op e2 kan naar e3 of e4. Een witte pion op c4 wordt geblokkeerd door een zwarte pion op c5, maar kan de zwarte pion op d5 diagonaal slaan.",
          caption:
            "De pion op e2 kan één of twee velden vooruit. De pion op c4 staat recht vooruit geblokkeerd, maar kan slaan op d5.",
        },
      ],
    },
    {
      heading: "Wat is elk stuk waard?",
      blocks: [
        {
          type: "p",
          text: "Om ruilen te beoordelen gebruiken spelers een grove puntenschaal. Het is een richtlijn en geen regel (een goed geplaatst paard kan meer waard zijn dan een ingesloten toren), maar je voorkomt er wel mee dat je per ongeluk een toren weggeeft voor een loper.",
        },
        {
          type: "table",
          head: ["Stuk", "Beweging", "Gebruikelijke waarde"],
          rows: [
            [
              "Pion",
              "1 vooruit (2 bij de eerste zet), slaat diagonaal",
              "1",
            ],
            ["Paard", "L-vorm, springt over stukken", "3"],
            ["Loper", "Elke afstand diagonaal", "3"],
            ["Toren", "Elke afstand in een rechte lijn", "5"],
            ["Dame", "Elke afstand, recht of diagonaal", "9"],
            [
              "Koning",
              "Eén veld in elke richting",
              "Kan niet geruild worden: verlies je hem, dan verlies je het spel",
            ],
          ],
        },
      ],
    },
    {
      heading: "Schaak, schaakmat en hoe je wint",
      blocks: [
        {
          type: "p",
          text: "Wanneer een stuk de koning van de tegenstander aanvalt, staat die koning **schaak**. De speler moet dan met zijn volgende zet uit het schaak komen: door de koning te verzetten, de aanval te blokkeren of het aanvallende stuk te slaan. Is er geen uitweg, dan is het **schaakmat** en wint de aanvaller. Een koning wordt nooit echt geslagen.",
        },
        {
          type: "p",
          text: "Zin om het te proberen? Op GameLake tik je een stuk aan en lichten de toegestane zetten op. Zo leer je de zetten snel in de praktijk. Wil je een snelle schaakmat in actie zien? Lees dan [hoe je in 4 zetten wint met schaken](/guides/how-to-win-chess-in-4-moves/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hoeveel stukken zijn er bij schaken?",
      "Er zijn er 32 in totaal. Elke speler heeft er 16: 8 pionnen, 2 torens, 2 paarden, 2 lopers, 1 dame en 1 koning.",
    ],
    [
      "Welk schaakstuk is het sterkst?",
      "De dame, want zij kan elke afstand in een rechte lijn of diagonaal bewegen. De koning is het belangrijkste stuk, want als je hem verliest, verlies je het spel.",
    ],
    [
      "Kan een paard over stukken heen springen?",
      "Ja. Het paard is het enige stuk dat over andere stukken mag springen, van beide kleuren.",
    ],
    [
      "Kan een pion achteruit?",
      "Nee. Pionnen gaan alleen vooruit. Ze slaan diagonaal vooruit, en als ze de laatste rij bereiken, promoveren ze tot een ander stuk.",
    ],
    [
      "Kan de koning slaan?",
      "Ja, de koning kan een stuk van de tegenstander slaan op elk veld naast hem, zolang dat stuk niet gedekt wordt. Een koning mag immers nooit in schaak gaan staan.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
