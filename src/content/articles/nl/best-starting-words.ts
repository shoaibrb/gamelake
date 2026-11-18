import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "best-starting-words",
  slug: "beste-startwoord",
  game: "wordguess",
  title: "Beste startwoord voor woordspellen met 5 letters",
  seoTitle: "Beste startwoord voor 5-letter woordspellen | GameLake",
  description:
    "De beste eerste gokken voor Woord raden in het Nederlands: veelvoorkomende letters, een goed tweede woord, dubbele letters en wat de kleuren betekenen.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Een goed startwoord bestaat uit vijf verschillende, veelvoorkomende letters. In het Nederlands zijn dat vooral E, N, A, T, I, R en O, gevolgd door D, S en L. Woorden als **TOREN**, **LATEN**, **RADIO** en **SALON** testen er in één keer vijf. Gebruik bij je eerste gok geen dubbele letters en speel daarna vijf verse letters, bijvoorbeeld TOREN gevolgd door ZALIG.",
  sections: [
    {
      heading: "Wat de kleuren betekenen",
      blocks: [
        {
          type: "p",
          text: "Na elke gok krijgt elke tegel een kleur die iets zegt over die letter. Zo werkt het in Woord raden op GameLake:",
        },
        {
          type: "ul",
          items: [
            "**Groen**: de juiste letter op de juiste plek.",
            "**Geel met een klein stipje**: de letter zit in het woord, maar op een andere plek.",
            "**Grijs**: de letter zit niet in het woord (of niet zo vaak als jij hem hebt getypt).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "wordguess", cafe: true, answer: "WATER", guesses: ["TOREN"] },
          alt: "De gok TOREN. T is geel, O is grijs, R is geel, E is groen en N is grijs.",
          caption:
            "Het antwoord is WATER. De E staat op de juiste plek (groen), T en R zitten in het woord maar op een andere plek (geel), O en N zitten er niet in.",
        },
        {
          type: "p",
          text: "Ken je dagelijkse woordspellen zoals Wordle? De kleuren werken hier hetzelfde: groen is de juiste plek, geel staat in het woord maar elders. Dankzij het stipje op de gele tegels hoef je nooit alleen op kleur te vertrouwen.",
        },
      ],
    },
    {
      heading: "Welke letters komen het vaakst voor?",
      blocks: [
        {
          type: "p",
          text: "Een eerste gok draait vooral om letters testen. In het Nederlands zijn E, N, A, T, I, R en O de gangbaarste letters, gevolgd door D, S en L. De E is de onbetwiste koploper. Een paar handige dingen om te weten:",
        },
        {
          type: "table",
          head: ["Letter", "Hoe vaak", "Handig om te weten"],
          rows: [
            ["E", "Veruit het vaakst", "Zit in bijna elk woord, vaak ook dubbel (EE)"],
            ["N", "Zeer vaak", "Sluit veel woorden af door de uitgang -EN"],
            ["A", "Zeer vaak", "Komt vaak dubbel voor (AA)"],
            ["T", "Zeer vaak", "Staat vaak aan het begin of aan het eind"],
            ["I", "Vaak", "Zit ook in IJ, dat in het spel uit twee tegels bestaat"],
            ["R", "Vaak", "Zit in de uitgang -ER en in veel woorden midden in"],
            ["O", "Vaak", "Komt vaak dubbel voor (OO)"],
            ["D", "Vaak", "Staat vaak aan het eind (-D, -DE)"],
            ["S", "Vaak", "Een populaire beginletter"],
            ["L", "Vaak", "Zit in -LIJK en in veel woorden midden in"],
          ],
          caption: "De tien letters die je het eerst wilt testen.",
        },
        {
          type: "p",
          text: "Aan de andere kant zijn **Q, X en Y** zo zeldzaam dat ze een verspilde plek zijn in je eerste gok. Let ook op de positie: veel woorden beginnen met **S** of eindigen op **N** (door -EN), **R** (door -ER) of **T**. Typ je IJ? Dat zijn in het spel gewoon de letters I en J.",
        },
      ],
    },
    {
      heading: "De beste startwoorden",
      blocks: [
        {
          type: "p",
          text: "Veelvoorkomende letters zijn een prima vuistregel, maar de echte vraag is hoeveel een woord de lijst inkort. Voor de Engelse lijst van Woord raden hebben we elk startwoord tegen alle 867 antwoorden gelegd, precies zoals het spel kleurt. De beste openers, zoals ARISE en RAISE, lieten gemiddeld nog ongeveer 20 mogelijke woorden over, een klinkerwoord als ADIEU bijna 50. De les geldt ook voor het Nederlands: vijf verschillende, veelvoorkomende letters werken het best. Goede keuzes zijn:",
        },
        {
          type: "table",
          head: ["Eerste gok", "Letters die je test", "Waarom het werkt"],
          rows: [
            ["**TOREN**", "T, O, R, E, N", "Vijf veelvoorkomende letters, inclusief de typische -EN-uitgang"],
            ["**LATEN**", "L, A, T, E, N", "Ook vijf verschillende letters met de E en N erbij"],
            ["**RADIO**", "R, A, D, I, O", "Veel klinkers plus de handige medeklinkers R en D"],
            ["**SALON**", "S, A, L, O, N", "Een sterke beginletter S en een N aan het eind"],
            ["ADIEU", "A, D, I, E, U", "Vier klinkers, maar bijna geen medeklinkers"],
            ["AARDE", "A, R, D, E", "Dubbele A: je test maar vier letters"],
          ],
          caption:
            "Kies er één en blijf hem gebruiken. De eerste vier hebben vijf verschillende letters.",
        },
        {
          type: "p",
          text: "Elk van de eerste vier is een prima opener. Het maakt minder uit welke je kiest dan dat je steeds dezelfde gebruikt en leert wat de kleuren meestal betekenen.",
        },
        {
          type: "tip",
          text: "**Waarom geen woord vol klinkers?** ADIEU en AUDIO testen vier klinkers, maar U is een stuk zeldzamer dan R, T, N of S, en de meeste woorden hebben maar één of twee verschillende klinkers. Die vind je snel genoeg met TOREN of LATEN. De medeklinkers splitsen de lijst echt in stukken.",
        },
      ],
    },
    {
      heading: "Een goed tweede woord",
      blocks: [
        {
          type: "p",
          text: "Kwam je eerste gok vooral grijs terug? Gebruik je tweede gok dan niet om dezelfde letters opnieuw te proberen. Met een tweede woord met **vijf nieuwe letters** test je tien letters in twee gokken, en dan blijven er meestal nog maar een paar woorden over:",
        },
        {
          type: "table",
          head: ["Eerste gok", "Tweede gok", "Nieuwe letters"],
          rows: [
            ["TOREN", "ZALIG", "Z, A, L, I, G"],
            ["LATEN", "ROSIG", "R, O, S, I, G"],
            ["RADIO", "STEUN", "S, T, E, U, N"],
          ],
        },
        {
          type: "p",
          text: "Als je eerste gok al twee of drie tegels kleurde, kun je meestal beter een woord proberen dat bij die aanwijzingen past. Maar zijn er nog maar een paar woorden over, dan kan een woord dat de letters test waarin ze verschillen sneller zijn, ook al kan het zelf niet het antwoord zijn:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess", cafe: true,
            answer: "STRIP",
            guesses: ["TOREN", "KLOMP", "STRIP"],
            blank: 3,
          },
          alt: "Drie gokken. TOREN: R groen en T geel, de rest grijs. KLOMP: P groen, de rest grijs. STRIP: alle vijf tegels groen.",
          caption:
            "TOREN vindt een R op plek 3 en een T ergens anders, waardoor woorden als STRAF, STRIP, STRAK en STRIK overblijven. De P van KLOMP op plek 5 laat alleen STRIP over.",
        },
      ],
    },
    {
      heading: "Kunnen letters dubbel voorkomen?",
      blocks: [
        {
          type: "p",
          text: "Ja. Woorden als AARDE, KLEED, LEVER, BEKER en GROOT hebben een letter twee keer, en in het Nederlands zijn dubbele klinkers (AA, EE, OO, UU) heel gewoon. Daarom is een dubbele letter een slechte eerste gok (je test maar vier letters), maar wel het overwegen waard als je aanwijzingen op een woord als BEKER lijken te wijzen.",
        },
        {
          type: "p",
          text: "Dubbele letters worden één voor één gekleurd. Letters op de juiste plek tellen eerst, en elke extra kopie kleurt alleen als het antwoord nog een letter heeft om mee te matchen:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "LOPER",
                guesses: ["TEKEN"],
              },
              alt: "De gok TEKEN tegen het antwoord LOPER: T, E en K zijn grijs, de tweede E is groen, N is grijs.",
              caption:
                "Antwoord LOPER: er zit één E in, dus alleen de E op de juiste plek kleurt.",
            },
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "LEVER",
                guesses: ["REDEN"],
              },
              alt: "De gok REDEN tegen het antwoord LEVER: R is geel, beide E’s zijn groen, D en N zijn grijs.",
              caption:
                "Antwoord LEVER: er zitten twee E’s in, dus allebei kleuren ze.",
            },
          ],
        },
      ],
    },
    {
      heading: "Een simpel plan voor elk spel",
      blocks: [
        {
          type: "ol",
          items: [
            "Begin met een sterk woord als TOREN, LATEN, RADIO of SALON en blijf dat gebruiken, dan leer je de patronen kennen.",
            "Kreeg je één kleur of geen enkele? Speel dan vijf nieuwe letters (ZALIG, ROSIG, STEUN of iets vergelijkbaars).",
            "Heb je twee of drie aanwijzingen, gok dan alleen nog woorden die bij allemaal passen.",
            "Denk aan de plek: S staat graag vooraan, en N, R en T vaak achteraan (-EN, -ER).",
            "Twijfel je tussen een paar woorden? Kies er een die ook een letter test waarmee je de andere uitsluit.",
            "Denk aan dubbele letters, vooral aan AA, EE en OO. Past er niets? Probeer dan een woord met een dubbele letter.",
          ],
        },
      ],
    },
    {
      heading: "Dagelijks, Moeilijk en Leer het me op GameLake",
      blocks: [
        {
          type: "p",
          text: "Het **Dagelijks** woord is hetzelfde voor iedereen die in dezelfde taal speelt en verandert om middernacht, jouw lokale tijd. Het loopt de hele antwoordenlijst door in een vaste, geschudde volgorde, dus een woord komt pas terug als alle woorden uit de lijst aan bod zijn geweest. **Makkelijk**, **Gemiddeld** en **Moeilijk** zijn oefenspellen die je zo vaak kunt herspelen als je wilt: Makkelijk kiest uit het meest gangbare derde deel van de woorden en laat je één letter onthullen, en bij Moeilijk moet je elke groen letter op zijn plek houden en elke gele letter hergebruiken. In de modus Moeilijk mag een tweede gok met vijf nieuwe letters alleen als je eerste gok helemaal grijs terugkwam.",
        },
        {
          type: "p",
          text: "Bij Makkelijk en Gemiddeld vertelt **Leer het me** wat je tot nu toe weet en stelt het een woord voor dat bij alle aanwijzingen past en de nuttigste nieuwe letters test. Heb je nog geen aanwijzingen, dan stelt het een woord voor met vijf verschillende, veelvoorkomende letters, precies zoals in deze gids.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wat is het beste startwoord voor een woordspel met 5 letters?",
      "Een woord met vijf verschillende, veelvoorkomende letters. Denk aan TOREN, LATEN, RADIO of SALON. In onze test op de Engelse lijst lieten de beste openers gemiddeld ongeveer 20 van 867 antwoorden over.",
    ],
    [
      "Kan het antwoord dezelfde letter twee keer hebben?",
      "Ja, bijvoorbeeld bij LEVER, BEKER of GROOT. Een letter kleurt maar zo vaak als hij in het antwoord voorkomt.",
    ],
    [
      "Wat betekenen de kleuren in Woord raden?",
      "Groen betekent de juiste letter op de juiste plek. Geel met een klein stipje betekent dat de letter in het woord zit, maar op een andere plek. Grijs betekent dat hij er niet in zit.",
    ],
    [
      "Is ADIEU een goed startwoord?",
      "Niet het beste. Het vindt klinkers, maar liet in onze test op de Engelse lijst gemiddeld ongeveer 49 antwoorden over, tegen ongeveer 20 voor de beste openers. Gangbare medeklinkers als R, T, N en S splitsen de lijst beter.",
    ],
    [
      "Moet ik elke dag hetzelfde startwoord gebruiken?",
      "Het is een goede gewoonte. Je leert wat elk kleurpatroon van jouw woord meestal betekent, waardoor je tweede gok sneller en beter wordt.",
    ],
    [
      "Komt het Dagelijkse woord terug?",
      "Heel lang niet. Het Dagelijks woord loopt de hele antwoordenlijst door in een vaste, geschudde volgorde, één per dag, voordat een woord opnieuw aan de beurt komt.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
  ],
};

export default article;
