import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-unscramble-words",
  slug: "anagram-oplossen",
  game: "scramble",
  title: "Anagram oplossen: 9 trucs die echt werken",
  seoTitle: "Anagram oplossen: 9 handige trucs | GameLake",
  description:
    "Anagram oplossen in je hoofd: begin met de eerste letter, zoek lettercombinaties en uitgangen, splits klinkers en medeklinkers en gebruik het thema.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Om een anagram op te lossen **zoek je eerst naar vaste lettergroepen**: combinaties als CH, SCH, NG en IJ, en uitgangen als -ING, -EN, -ER en -LIJK. Leg die opzij en probeer de overige letters eromheen te zetten, **te beginnen met een waarschijnlijke eerste letter**. Klinkers en medeklinkers scheiden, het thema of de aanwijzing gebruiken en **de letters in een nieuwe volgorde opschrijven** (of in een cirkel) helpen ook om het woord te zien.",
  sections: [
    {
      heading: "1. Haal de uitgangen eruit",
      blocks: [
        {
          type: "p",
          text: "De meeste lange Nederlandse woorden eindigen op een handvol uitgangen. Zie je de letters voor **-ING, -EN, -ER, -HEID, -LIJK, -TJE of -SCHAP**, leg ze dan als blok opzij. Hetzelfde geldt voor voorvoegsels als **BE-, GE-, VER- en ONT-** aan het begin. Wat overblijft is een veel kleinere puzzel.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "GNIKTENE", highlight: [0, 1, 2], slots: "_____ING" },
          alt: "De door elkaar gehusselde letters G N I K T E N E op crèmekleurige tegels, met G, N en I in geel. Eronder eindigt de antwoordrij op I N G, met vijf lege vakjes ervoor.",
          caption: "G, N en I vormen -ING. Dan blijven K, T, E, N en E over: TEKEN + ING = TEKENING.",
        },
      ],
    },
    {
      heading: "2. Zoek letters die bij elkaar horen",
      blocks: [
        {
          type: "p",
          text: "Sommige letters staan bijna altijd samen. Als je die herkent, wordt de puzzel weer kleiner:",
        },
        {
          type: "table",
          head: ["Zoek naar", "Voorbeelden"],
          rows: [
            ["CH en SCH", "GRACHT, MACHT, SCHOOL"],
            ["IJ (in het spel twee losse tegels: I en J), EI, UI, OE, OU", "FIJN, TREIN, HUIS, BOEK, HOUT"],
            ["NG, NK", "LANG, KRING, BANK, DANK"],
            ["Dubbele letters", "APPEL, KOFFIE, BALLON"],
            ["Combinaties aan het begin: BR, KR, ST, SP, TR", "BROOD, KRAAN, STEEN, SPOOR, TREIN"],
          ],
          caption: "Veelvoorkomende lettercombinaties in het Nederlands.",
        },
      ],
    },
    {
      heading: "3. Raad de eerste letter",
      blocks: [
        {
          type: "p",
          text: "Een woord is veel makkelijker te zien als de eerste letter vaststaat. Probeer elke medeklinker om beurten vooraan en zeg het begin van het woord hardop: “S… ST… STR…”. Letters als X, Q en Y staan zelden vooraan.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "CHTRKA", slots: "K_____", highlight: [4] },
          alt: "De gehusselde letters C H T R K A, met de K in geel. Eronder begint de antwoordrij met K, gevolgd door vijf lege vakjes.",
          caption: "Probeer eerst de K: KR is een veelvoorkomend begin en CH een veelvoorkomend paar. KR + A + CH + T = KRACHT.",
        },
      ],
    },
    {
      heading: "4. Scheid klinkers en medeklinkers",
      blocks: [
        {
          type: "p",
          text: "Zet de klinkers (A, E, I, O, U) op één regel en de medeklinkers op een andere. Nederlandse woorden wisselen vaak af tussen die twee, dus medeklinker-klinker-medeklinker-klinker is een goede eerste poging. De E is verreweg de meest gebruikte letter, gevolgd door N, A, T, I, R en O. Zijn er maar één of twee klinkers, dan zit er waarschijnlijk een medeklinkergroep in, zoals STR of NGST.",
        },
      ],
    },
    {
      heading: "5. Gebruik de aanwijzing of het thema",
      blocks: [
        {
          type: "p",
          text: "Een thema is de krachtigste hint die je krijgt. Is het thema **Fruit**, noem dan in gedachten een paar soorten fruit en vergelijk ze met de letters: PEER, APPEL, KIWI, MANGO… De meeste puzzels, ook [Letters husselen op GameLake](/games/word-scramble/), geven daarom een thema.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Fruit", tiles: "GNOAM", slots: "MANGO", solved: true },
          alt: "Het thema Fruit boven de gehusselde letters G N O A M. Eronder het antwoord MANGO op limoengroene tegels.",
          caption: "Met het thema Fruit is GNOAM zo opgelost: MANGO.",
        },
      ],
    },
    {
      heading: "6. Schrijf de letters in een nieuwe volgorde op",
      blocks: [
        {
          type: "p",
          text: "Je hersenen blijven hangen in de volgorde die je als eerste ziet. Schrijf de letters opnieuw op, **in een cirkel**, op alfabet of achterstevoren. In het online spel druk je op **Husselen**. Met een nieuwe volgorde springt het woord er vaak meteen uit.",
        },
      ],
    },
    {
      heading: "7. Tel de letters",
      blocks: [
        {
          type: "p",
          text: "Heb je een woord gevonden, maar blijft er een letter over? Dan is het niet het antwoord. Tel hoeveel je van elke letter hebt, vooral van dubbele letters: APPEL heeft twee P's, KOFFIE twee F's en BALLON twee L's.",
        },
      ],
    },
    {
      heading: "8. Zoek kleinere woorden in het woord",
      blocks: [
        {
          type: "p",
          text: "Lange woorden bestaan vaak uit kortere woorden. Kijk of je kleine woorden tussen de letters ziet, zoals ZON en BLOEM in ZONNEBLOEM, of BOTER en HAM in BOTERHAM. Samengestelde woorden zijn heel gewoon in het Nederlands en komen veel voor in puzzels met een thema.",
        },
      ],
    },
    {
      heading: "9. Oefen elke dag een beetje",
      blocks: [
        {
          type: "p",
          text: "Anagrammen oplossen gaat sneller met oefening, want je herkent letterpatronen steeds vaker zonder erbij na te denken. Een dagelijkse puzzel is de makkelijkste gewoonte: de dagelijkse [Letters husselen](/games/word-scramble/) van GameLake heeft elke dag een nieuw thema voor iedereen. Wil je oefenen met een feestelijk thema? Probeer dan onze letterpuzzels voor [Kerst](/guides/christmas-word-scramble/), [Thanksgiving](/guides/thanksgiving-word-scramble/) en [Halloween](/guides/halloween-word-scramble/), met antwoorden.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wat is de snelste manier om een anagram op te lossen?",
      "Haal veelvoorkomende uitgangen als -ING en -ER eruit, zoek lettercombinaties als CH en IJ en probeer dan een waarschijnlijke eerste letter. Een thema of aanwijzing helpt je snel op weg.",
    ],
    [
      "Kunnen gehusselde letters meer dan één woord vormen?",
      "Vaak wel: MAAN en NAAM, of REGEN en GENRE. In Letters husselen van GameLake telt elk echt woord uit de lijst dat precies dezelfde letters gebruikt.",
    ],
    [
      "Is woorden ontcijferen goed voor je hersenen?",
      "Het is goede oefening voor spelling, woordenschat en patronen herkennen. Veel mensen gebruiken woordpuzzels als korte, dagelijkse training voor hun hoofd.",
    ],
    [
      "Met welke letters beginnen woorden meestal?",
      "In het Nederlands beginnen veel woorden met B, V, G, S of K, mede door voorvoegsels als BE-, VER- en GE-. X, Q en Y staan zelden vooraan.",
    ],
  ],
  related: ["christmas-word-scramble", "halloween-word-scramble", "best-starting-words", "how-to-find-words-in-a-word-search"],
};

export default article;
