import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "good-hangman-words",
  slug: "hanga-gubbe-ord",
  game: "hangman",
  title: "Bra ord till hänga gubbe för alla nivåer",
  seoTitle: "Bra ord till hänga gubbe: lätta till svåra | GameLake",
  description: "Bra ord till hänga gubbe för barn, familj och fest: lätta ord, kategorier, roliga fraser och några svåra, plus tips för att välja ett rättvist ord.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Bra ord till hänga gubbe är **ord som alla känner till men som ändå kräver några gissningar**. Till barn väljer du **ord på 5 till 8 bokstäver med vanliga bokstäver**, som REGNBÅGE eller DELFIN. Till vuxna funkar **kategorier** (djur, mat, platser) eller **fraser** som ENKELT SOM ETT BARNSPEL. Vill du ha en riktig utmaning tar du **korta ord med ovanliga bokstäver**, som JAZZ, QUIZ eller LYNX.",
  sections: [
    {
      heading: "Vad är ett bra ord i hänga gubbe?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Alla känner till det.** Det roliga är att hitta ordet, inte att lära sig ett nytt.",
            "**Det passar spelarna.** Långa, snälla ord till små barn och kortare, lurigare ord till vuxna.",
            "**Det har en blandning av bokstäver.** Ett ord med bara vanliga bokstäver är löst på några gissningar. En eller två ovanligare bokstäver gör det mer spännande.",
            "**En kategori hjälper.** Säger du ”det är ett djur” blir även svåra ord rättvisa. Hänga gubbe på GameLake visar alltid en kategori.",
          ],
        },
      ],
    },
    {
      heading: "Lätta ord till hänga gubbe för barn",
      blocks: [
        {
          type: "p",
          text: "Längre ord är lättare, för varje rätt bokstav fyller i mer av ordet. De här orden har vanliga bokstäver och är lätta att föreställa sig:",
        },
        {
          type: "table",
          head: ["Djur", "Mat", "Saker"],
          rows: [
            ["ELEFANT", "BANAN", "REGNBÅGE"],
            ["DELFIN", "PANNKAKA", "BALLONG"],
            ["PINGVIN", "SMÖRGÅS", "NALLEBJÖRN"],
            ["KÄNGURU", "POPCORN", "SNÖGUBBE"],
            ["GIRAFF", "MUFFINS", "CYKEL"],
            ["SKÖLDPADDA", "MOROT", "SKATTKISTA"],
            ["KANIN", "KANELBULLE", "SANDSLOTT"],
            ["BLÄCKFISK", "NUDLAR", "DINOSAURIE"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "ENIA", used: [3], slots: "_E__INEN", theme: "Djur" },
          alt: "Bokstavsbrickorna E, N, I och A, där A är nedtonad som en miss, ovanför det delvis lösta mönstret _E__INEN för ett djur.",
          caption: "Ett djur på 8 bokstäver: efter E, N och I (och en miss) säger formen redan DELFINEN.",
        },
      ],
    },
    {
      heading: "Ord till hänga gubbe efter kategori",
      blocks: [
        {
          type: "table",
          head: ["Kategori", "Ord"],
          rows: [
            ["Sporter", "FOTBOLL, TENNIS, HOCKEY, INNEBANDY, VOLLEYBOLL, SURFING"],
            ["Länder", "MEXIKO, NORGE, JAPAN, BRASILIEN, EGYPTEN, ISLAND"],
            ["Yrken", "PILOT, BAGARE, LÄKARE, RÖRMOKARE, BRANDMAN, ASTRONAUT"],
            ["Väder", "ÅSKA, SNÖSTORM, DUGGREGN, TORNADO, SOLSKEN, DIMMA"],
            ["Musik", "GITARR, FIOL, TRUMMOR, TRUMPET, PIANO, XYLOFON"],
            ["Havet", "VAL, HAJ, KORALL, SJÖHÄST, MANET, HUMMER"],
            ["Rymden", "PLANET, KOMET, GALAX, RAKET, ASTEROID, OMLOPPSBANA"],
            ["Högtider", "JULGRAN, PEPPARKAKA, SNÖFLINGA, FYRVERKERI, JULKLAPP, MIDSOMMARSTÅNG"],
          ],
        },
      ],
    },
    {
      heading: "Bra fraser till hänga gubbe",
      blocks: [
        {
          type: "p",
          text: "Fraser är perfekta när ni är flera: mellanrummen avslöjar hur långa orden är, men det finns många bokstäver att hitta. Visa mellanrummen mellan orden redan från start.",
        },
        {
          type: "table",
          head: ["Talesätt", "Roliga fraser"],
          rows: [
            ["ENKELT SOM ETT BARNSPEL", "GRATTIS PÅ FÖDELSEDAGEN"],
            ["HALS ÖVER HUVUD", "DET VAR EN GÅNG"],
            ["FÅ KALLA FÖTTER", "DAGS ATT SOVA"],
            ["DRA ÅT SKOGEN", "GLASS MED GRÄDDE"],
            ["TA TJUREN VID HORNEN", "SOMMARLOV"],
            ["BOLLEN ÄR HOS DIG", "SMÖRGÅS MED JORDNÖTSSMÖR"],
            ["BÄTTRE SENT ÄN ALDRIG", "ANDAS DJUPT"],
            ["PÅ SJUNDE HIMLEN", "SPELKVÄLL"],
          ],
        },
      ],
    },
    {
      heading: "Några svåra ord på slutet",
      blocks: [
        {
          type: "p",
          text: "Vill du köra fast någon? Korta ord med ovanliga bokstäver slår nästan alla: **JAZZ, QUIZ, LYNX, KAJAK, FJORD, YXA, WEBB och ÖGLA**. Se hela listan med [svåra ord till hänga gubbe](/guides/hard-hangman-words/) och varför de funkar.",
        },
        {
          type: "tip",
          text: "Testa orden i [Hänga gubbe på GameLake](/games/hangman/): välj 2 spelare för att skriva ett hemligt ord åt en vän på samma enhet, eller Online för att spela med 2 till 6 personer. Varje ord i solospelet kommer med en kategori.",
        },
      ],
    },
  ],
  faq: [
    ["Vilka ord är bra till hänga gubbe för barn?", "Långa, bekanta ord med vanliga bokstäver: ELEFANT, REGNBÅGE, DELFIN, BALLONG, PANNKAKA, SNÖGUBBE och DINOSAURIE. Ge gärna kategorin också, till exempel djur eller mat."],
    ["Vad är en bra fras till hänga gubbe?", "Talesätt som alla känner till, som ENKELT SOM ETT BARNSPEL, FÅ KALLA FÖTTER, DET VAR EN GÅNG eller BÄTTRE SENT ÄN ALDRIG. Visa mellanrummen mellan orden."],
    ["Vilket är ett bra långt ord till hänga gubbe?", "Långa ord är faktiskt lättare att gissa. SANDSLOTT, VOLLEYBOLL och RÖRMOKARE är bra långa val för en rolig och snabb runda."],
    ["Hur långt ska ett ord i hänga gubbe vara?", "Till barn 5 till 10 bokstäver. Till vuxna som vill ha en utmaning 3 till 5 bokstäver med en eller två ovanliga bokstäver."],
    ["Ska man säga kategorin i hänga gubbe?", "Ja, det gör spelet rättvist och roligt, särskilt med svåra ord. Hänga gubbe-spel på nätet, som det på GameLake, visar den ovanför ordet."],
  ],
  related: ["hard-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
