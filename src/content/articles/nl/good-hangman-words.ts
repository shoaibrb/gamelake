import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "good-hangman-words",
  slug: "galgje-woorden",
  game: "hangman",
  title: "Goede galgjewoorden en zinnen voor elk niveau",
  seoTitle: "Goede galgjewoorden: makkelijk tot moeilijk | GameLake",
  description: "Goede galgjewoorden voor kinderen en feestjes: makkelijke woorden, thema's, leuke zinnen en een paar moeilijke, plus tips voor een eerlijk woord.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Een goed galgjewoord is **een woord dat iedereen kent, maar waar toch een paar gokjes voor nodig zijn**. Kies voor kinderen **woorden van 5 tot 8 letters met veelvoorkomende letters**, zoals REGENBOOG of DOLFIJN. Voor volwassenen werken **thema's** (dieren, eten, landen) of **zinnen** zoals HET IS EEN EITJE goed. Wil je een echte uitdaging? Kies dan **korte woorden met zeldzame letters**, zoals JAZZ, QUIZ of LYNX.",
  sections: [
    {
      heading: "Wat maakt een galgjewoord goed?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Iedereen kent het.** Het plezier zit in het raden, niet in het leren van een nieuw woord.",
            "**Het past bij de spelers.** Lange, vriendelijke woorden voor jonge kinderen; kortere, gemeenere woorden voor volwassenen.",
            "**Het heeft een mix van letters.** Een woord met alleen veelvoorkomende letters is in een paar beurten opgelost; een of twee zeldzamere letters houden het spannend.",
            "**Een thema helpt.** Als je zegt “het is een dier”, wordt zelfs een moeilijk woord eerlijk. Galgje van GameLake laat altijd een thema zien.",
          ],
        },
      ],
    },
    {
      heading: "Makkelijke galgjewoorden voor kinderen",
      blocks: [
        {
          type: "p",
          text: "Langere woorden zijn makkelijker, omdat elke goede letter meer van het woord invult. Deze woorden gebruiken veelvoorkomende letters en zijn makkelijk voor te stellen:",
        },
        {
          type: "table",
          head: ["Dieren", "Eten", "Spullen"],
          rows: [
            ["OLIFANT", "BANAAN", "REGENBOOG"],
            ["DOLFIJN", "PANNENKOEK", "BALLON"],
            ["PINGUIN", "BOTERHAM", "KNUFFELBEER"],
            ["KANGOEROE", "POPCORN", "SNEEUWPOP"],
            ["GIRAF", "CUPCAKE", "FIETS"],
            ["SCHILDPAD", "WORTEL", "SCHATKIST"],
            ["KONIJN", "KAAS", "ZANDKASTEEL"],
            ["INKTVIS", "NOEDELS", "DINOSAURUS"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EANR", used: [3], slots: "____AN_EN", theme: "Dier" },
          alt: "Lettertegels E, A, N en R, waarbij R vervaagd is als misser, boven het deels opgeloste patroon ____AN_EN voor een dier.",
          caption: "Een dier van 9 letters: na E, A en N (en één misser) wijst de vorm al naar OLIFANTEN.",
        },
      ],
    },
    {
      heading: "Galgjewoorden per thema",
      blocks: [
        {
          type: "table",
          head: ["Thema", "Woorden"],
          rows: [
            ["Sport", "VOETBAL, TENNIS, HOCKEY, SCHAATSEN, VOLLEYBAL, SURFEN"],
            ["Landen", "MEXICO, NOORWEGEN, JAPAN, SPANJE, EGYPTE, IJSLAND"],
            ["Beroepen", "PILOOT, BAKKER, DOKTER, LOODGIETER, BRANDWEERMAN, ASTRONAUT"],
            ["Weer", "ONWEER, STORM, MOTREGEN, TORNADO, ZONNESCHIJN, MISTIG"],
            ["Muziek", "GITAAR, VIOOL, DRUMS, TROMPET, PIANO, XYLOFOON"],
            ["Zee", "WALVIS, HAAI, KORAAL, ZEEPAARDJE, KWAL, KREEFT"],
            ["Ruimte", "PLANEET, KOMEET, MELKWEG, RAKET, ASTEROIDE, RUIMTE"],
            ["Feestdagen", "SINTERKLAAS, SNEEUWVLOK, VUURWERK, CADEAU, KOSTUUM, OPTOCHT"],
          ],
        },
      ],
    },
    {
      heading: "Goede galgjezinnen",
      blocks: [
        {
          type: "p",
          text: "Zinnen zijn leuk met een groep: de spaties verraden de lengte van de woorden, maar er zijn veel letters te vinden. Laat de spaties tussen de woorden meteen zien.",
        },
        {
          type: "table",
          head: ["Gezegdes", "Leuke zinnen"],
          rows: [
            ["HET IS EEN EITJE", "HARTELIJK GEFELICITEERD"],
            ["UIT DE SCHOOL KLAPPEN", "ER WAS EENS"],
            ["DE KAT UIT DE BOOM KIJKEN", "TIJD OM TE SLAPEN"],
            ["BETER LAAT DAN NOOIT", "IJSJE MET SLAGROOM"],
            ["OP WOLK ZEVEN ZITTEN", "ZOMERVAKANTIE"],
            ["APPELS MET PEREN VERGELIJKEN", "BOTERHAM MET PINDAKAAS"],
            ["DE KNOOP DOORHAKKEN", "HAAL DIEP ADEM"],
            ["GEEN NIEUWS IS GOED NIEUWS", "SPELLETJESAVOND"],
          ],
        },
      ],
    },
    {
      heading: "Een paar moeilijke om mee af te sluiten",
      blocks: [
        {
          type: "p",
          text: "Wil je iemand laten struikelen? Korte woorden met zeldzame letters verslaan bijna iedereen: **JAZZ, QUIZ, LYNX, FJORD, KAJAK, MYTHE, SPHINX en YOGA**. Bekijk de hele lijst met [moeilijke galgjewoorden](/guides/hard-hangman-words/) en waarom ze werken.",
        },
        {
          type: "tip",
          text: "Speel ze in [Galgje van GameLake](/games/hangman/): kies Op één telefoon om een geheim woord in te typen voor een vriend op hetzelfde apparaat, of speel online met 2 tot 6 mensen. Bij elk woord in je eentje hoort een thema.",
        },
      ],
    },
  ],
  faq: [
    ["Wat zijn goede galgjewoorden voor kinderen?", "Lange, bekende woorden met veelvoorkomende letters: OLIFANT, REGENBOOG, DOLFIJN, BALLON, PANNENKOEK, SNEEUWPOP en DINOSAURUS. Geef ook het thema, zoals dier of eten."],
    ["Wat is een goede galgjezin?", "Gezegdes die iedereen kent, zoals HET IS EEN EITJE, UIT DE SCHOOL KLAPPEN, ER WAS EENS of BETER LAAT DAN NOOIT. Laat de spaties tussen de woorden zien."],
    ["Wat is een goed lang woord voor galgje?", "Lange woorden raad je eigenlijk makkelijker. ZANDKASTEEL, VOLLEYBAL en BRANDWEERMAN zijn goede lange keuzes voor een leuke, snelle ronde."],
    ["Hoe lang moet een galgjewoord zijn?", "Voor kinderen 5 tot 10 letters. Voor volwassenen die een uitdaging willen 3 tot 5 letters met een of twee zeldzame letters."],
    ["Moet je bij galgje het thema vertellen?", "Ja, dat houdt het spel eerlijk en leuk, vooral bij moeilijke woorden. Online galgjespellen zoals dat van GameLake laten het thema boven het woord zien."],
  ],
  related: ["hard-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
