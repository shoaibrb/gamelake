import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dominoes",
  slug: "domino-spelregels",
  game: "dominoes",
  title: "Domino spelen: spelregels voor beginners",
  seoTitle: "Domino spelregels: uitleg voor beginners | GameLake",
  description:
    "Zo speel je domino: 7 stenen per speler, passende uiteinden, dubbelen, trekken, punten tellen en spelen tot 100. Met tips voor beginners.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Voor domino schud je de 28 stenen van een dubbel-zesset met de beeldkant naar beneden en pakt (met 2 spelers) elk **7 stenen**. De hoogste dubbele steen begint. Daarna leggen jullie om de beurt een steen aan waarvan een getal **past bij een open uiteinde** van de rij. Kun je niet leggen, dan trek je uit de voorraad (of je past, bij het Blokspel). Wie als eerste zijn hand leeg heeft, scoort de **ogen die de anderen nog hebben**. Wie als eerste **100 punten** haalt, wint.",
  sections: [
    {
      heading: "Wat heb je nodig: de dubbel-zesset",
      blocks: [
        {
          type: "p",
          text: "De klassieke set is de **dubbel-zesset**: 28 rechthoekige stenen, elk verdeeld in twee helften met 0 tot 6 stippen, de **ogen**. Elke combinatie van twee getallen komt precies één keer voor, van 0-0 (dubbel blanco) tot 6-6. Zeven stenen zijn **dubbelen**, met op beide helften hetzelfde getal. Tel je alle stenen bij elkaar op, dan zitten er 168 ogen in de set.",
        },
        {
          type: "p",
          text: "Een paar woorden die je steeds hoort:",
        },
        {
          type: "ul",
          items: [
            "**Voorraad**: de stapel stenen met de beeldkant naar beneden die nog niemand heeft gepakt.",
            "**Rij**: de keten van stenen op tafel.",
            "**Open uiteinden**: de twee getallen aan de uiteinden van de rij. Alleen daar kun je een steen aanleggen.",
            "**Domino!**: dat roep je als je je laatste steen legt.",
          ],
        },
      ],
    },
    {
      heading: "Klaarzetten: hoeveel stenen pakt iedereen?",
      blocks: [
        {
          type: "p",
          text: "Leg alle 28 stenen met de beeldkant naar beneden en schud ze goed door elkaar. Elke speler pakt zijn stenen en zet ze rechtop, zodat alleen hij de ogen ziet. Wat overblijft, is de voorraad.",
        },
        {
          type: "table",
          head: ["Spelers", "Stenen per speler", "Over in de voorraad"],
          rows: [
            ["2", "7", "14"],
            ["3", "5 (meestal)", "13"],
            ["4", "5 (meestal)", "8"],
          ],
          caption:
            "Zeven stenen per speler is de standaard voor twee spelers. Met drie of vier spelers verschillen de regels: sommigen delen 6 of 7 stenen uit. Spreek dus van tevoren af wat jullie doen.",
        },
        {
          type: "p",
          text: "Met vier spelers kun je ook in twee teams van twee spelen, waarbij teamgenoten tegenover elkaar zitten. Al het andere hieronder werkt hetzelfde.",
        },
      ],
    },
    {
      heading: "Wie begint?",
      blocks: [
        {
          type: "p",
          text: "De speler met de **hoogste dubbele steen** begint en legt die met de beeldkant naar boven midden op tafel: 6-6 als iemand die heeft, anders 5-5, dan 4-4 enzovoort. Daarna gaat de beurt linksom.",
        },
        {
          type: "p",
          text: "Met twee spelers blijven er 14 stenen in de voorraad, dus soms heeft niemand een dubbele steen. Huisregels pakken dat verschillend aan: sommigen schudden opnieuw, anderen laten de zwaarste steen beginnen en weer anderen trekken elk een steen om te bepalen wie begint. Op GameLake begint de zwaarste steen.",
        },
      ],
    },
    {
      heading: "Zo speel je: de uiteinden laten passen",
      blocks: [
        {
          type: "p",
          text: "Als je aan de beurt bent, leg je **één steen** aan waarvan een getal past bij een van de twee open uiteinden. Leg hem zo neer dat de passende helften elkaar raken. De andere helft van de steen wordt het nieuwe open uiteinde.",
        },
        {
          type: "p",
          text: "**Dubbelen leg je dwars**, dus dwars op de rij in plaats van in de lengte. Een dubbele steen verandert het getal aan dat uiteinde niet: leg je de 2-2 tegen een 2, dan is het uiteinde nog steeds een 2.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 6],
              [6, 6],
              [6, 2],
              [2, 2],
              [2, 5],
            ],
            ends: true,
            hand: [
              [5, 1],
              [4, 0],
              [3, 1],
            ],
            fits: [0, 1],
            handLabel: "Jouw hand",
          },
          alt: "Een rij dominostenen: 4-6, de dubbele 6-6 dwars gelegd, 6-2, de dubbele 2-2 dwars gelegd, en dan 2-5. Limoengroene cirkels markeren de open uiteinden: links een 4 en rechts een 5. Daaronder een hand van drie stenen: 5-1 en 4-0 hebben een limoengroene ring, 3-1 niet.",
          caption:
            "Het spel begon met de 6-6 en alle stenen die elkaar raken, passen op elkaar. De open uiteinden zijn 4 en 5, dus de 5-1 past rechts en de 4-0 links. De 3-1 kun je nog niet leggen.",
        },
      ],
    },
    {
      heading: "Als je niet kunt leggen: Trekken of Blokkeren",
      blocks: [
        {
          type: "p",
          text: "Vroeg of laat heb je geen steen meer die op een van de uiteinden past. Wat dan gebeurt, hangt af van welk spel je speelt.",
        },
        {
          type: "ul",
          items: [
            "**Trekspel**: je trekt een voor een stenen uit de voorraad tot je er een hebt die je kunt leggen, en die leg je dan. Is de voorraad leeg, dan pas je. (In sommige spelregels blijven de laatste twee stenen in de voorraad liggen en trek je die nooit.)",
            "**Blokspel**: hier wordt helemaal niet getrokken. De voorraad blijft de hele ronde dicht, en als je niet kunt leggen, pas je gewoon.",
          ],
        },
        {
          type: "p",
          text: "Het Trekspel is vriendelijker voor beginners, want je zit zelden lang vast. Het Blokspel is strakker: elke keer dat je past, krijgt je tegenstander een gratis beurt. Zijn getallen afsluiten is dus veel belangrijker.",
        },
      ],
    },
    {
      heading: "Punten tellen en winnen",
      blocks: [
        {
          type: "p",
          text: "Een ronde eindigt op een van twee manieren:",
        },
        {
          type: "ol",
          items: [
            "**Iemand is uit.** De eerste speler die zijn laatste steen legt, wint de ronde en scoort alle ogen die de andere spelers nog in hun hand hebben.",
            "**Het spel zit op slot.** Niemand kan meer leggen (en bij het Trekspel helpt de voorraad ook niet meer). Iedereen telt de ogen in zijn hand en het **laagste totaal wint**. Zijn de laagste totalen gelijk, dan scoort niemand die ronde.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 5],
              [3, 1],
              [2, 0],
            ],
            handLabel: "Hops’ hand: 11 + 4 + 2 = 17 ogen",
          },
          alt: "Drie dominostenen die nog in een hand zitten: 6-5, 3-1 en 2-0, samen 17 ogen.",
          caption:
            "Jij was als eerste uit en Hops houdt deze drie stenen over, dus jij scoort 17 punten. Het grootste deel komt van de 6-5 waar hij nooit vanaf kwam.",
        },
        {
          type: "p",
          text: "Speel ronde na ronde door en tel de punten bij elkaar op. Het gebruikelijke doel is **100 punten** voor twee spelers. De details verschillen per regelboekje: in sommige krijgt de winnaar van een vastgelopen ronde het verschil tussen de twee handen in plaats van de hele hand van de verliezer, en spellen met drie of vier spelers gaan vaak tot 61.",
        },
      ],
    },
    {
      heading: "Domino spelen met 2 spelers op GameLake",
      blocks: [
        {
          type: "p",
          text: "[Domino op GameLake](/games/dominoes/) is een spel voor twee spelers: jij tegen Hops de schildpad. Jullie krijgen allebei 7 stenen uit een dubbel-zesset en de overige 14 vormen de voorraad. De hoogste dubbele steen begint, of de zwaarste steen als geen van jullie een dubbele heeft.",
        },
        {
          type: "ul",
          items: [
            "**Trekken of Blokkeren.** De regels van het Trekspel staan standaard aan. Tik op de regelsknop om over te schakelen naar Blokkeren, waar je past in plaats van trekt.",
            "**Makkelijk, Gemiddeld of Moeilijk.** Bij Makkelijk speel je tot 50 punten, bij Gemiddeld en Moeilijk tot 100. Op Moeilijk onthoudt Hops op welke getallen jij niet kon leggen.",
            "**Een steen leggen.** Stenen die passen, komen omhoog in je hand. Tik erop of sleep hem naar een uiteinde. Past hij op beide uiteinden, tik dan op het uiteinde dat je wilt.",
            "**Punten.** Ben jij als eerste uit, dan scoor je de ogen in de hand van Hops. Bij een vastgelopen ronde wint de lichtste hand en scoort die de ogen van de andere hand. Bij gelijkspel scoort niemand.",
            "**Leer het me.** Zit je vast? Druk op Leer het me en Hops licht een goede steen op en legt uit waarom, bijvoorbeeld omdat je zo een zware steen kwijtraakt of hem een getal geeft waar hij niet op kan leggen.",
          ],
        },
      ],
    },
    {
      heading: "Strategietips voor beginners",
      blocks: [
        {
          type: "h3",
          text: "1. Gooi zware stenen er vroeg uit",
        },
        {
          type: "p",
          text: "Is je tegenstander als eerste uit, dan tellen alle ogen in jouw hand voor hem mee. Stenen als 6-6, 6-5 en 5-5 zijn duur om mee te blijven zitten. Leg ze dus weg zolang het kan, als al het andere gelijk is.",
        },
        {
          type: "h3",
          text: "2. Zit niet te lang op je dubbelen",
        },
        {
          type: "p",
          text: "Een gewone steen past op twee verschillende getallen, maar een dubbele steen maar op één. Daardoor blijven dubbelen het vaakst in je hand steken. Leg ze neer zodra je de kans krijgt.",
        },
        {
          type: "h3",
          text: "3. Houd een mix van getallen vast",
        },
        {
          type: "p",
          text: "Hoe meer verschillende getallen je in je hand hebt, hoe groter de kans dat je kunt aanleggen, welk uiteinde je tegenstander ook open laat. Kun je kiezen uit twee stenen, bedenk dan wat elke steen in je hand achterlaat, en niet alleen wat hij op tafel brengt.",
        },
        {
          type: "h3",
          text: "4. Maak de uiteinden jouw getallen",
        },
        {
          type: "p",
          text: "Heb je drie of vier stenen met een 3 erop, probeer dan een 3 als open uiteinde te laten liggen. Dan kun je er steeds op aanleggen, en je tegenstander heeft er waarschijnlijk minder.",
        },
        {
          type: "h3",
          text: "5. Let op als je tegenstander trekt of past",
        },
        {
          type: "tip",
          text: "Als je tegenstander trekt of past, had hij op dat moment **geen steen die op een van beide uiteinden paste**. Probeer die getallen weer open te leggen, zodat hij opnieuw moet trekken of passen.",
        },
      ],
    },
    {
      heading: "Andere dominospellen",
      blocks: [
        {
          type: "p",
          text: "Het Trek- en het Blokspel hierboven zijn het klassieke startpunt, maar met dezelfde stenen kun je nog veel meer spelen. **Mexican Train** gebruikt grotere sets en geeft elke speler zijn eigen trein van stenen. Bij **All Fives** (ook Muggins genoemd) scoor je al tijdens het spel punten als de uiteinden samen een veelvoud van vijf vormen. Heb je het aanleggen en het tellen van ogen eenmaal onder de knie, dan leer je die snel.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hoeveel dominostenen krijgt elke speler?",
      "Met twee spelers pakt iedereen 7 stenen uit een dubbel-zesset en vormen de overige 14 de voorraad. Met drie of vier spelers krijgt iedereen volgens de meeste regels 5 stenen, al delen sommigen er 6 of 7 uit. Spreek dus van tevoren af wat jullie doen.",
    ],
    [
      "Wie begint er bij domino?",
      "De speler met de hoogste dubbele steen, te beginnen bij de 6-6, legt die als eerste neer. Heeft niemand een dubbele steen, dan verschillen de huisregels. Op GameLake begint de zwaarste steen.",
    ],
    [
      "Wat doe je als je geen domino kunt leggen?",
      "Bij het Trekspel trek je stenen uit de voorraad tot er een past, en je past pas als de voorraad leeg is. Bij het Blokspel pas je gewoon.",
    ],
    [
      "Hoe tel je de punten bij domino?",
      "De speler die als eerste uit is, scoort de ogen (stippen) die de andere spelers nog in hun hand hebben. Zit het spel op slot, dan wint de lichtste hand de ronde. Wie als eerste het doel haalt, meestal 100, wint.",
    ],
    [
      "Hoe leg je dubbelen bij domino?",
      "Dubbelen leg je dwars op de rij. Ze veranderen het getal aan dat uiteinde niet, dus na een 4-4 is het open uiteinde nog steeds een 4.",
    ],
    [
      "Kun je domino met 2 spelers spelen?",
      "Ja. Twee spelers is het klassieke spel: 7 stenen per speler, 14 in de voorraad en de eerste tot 100 wint. Op GameLake speel je gratis een-tegen-een tegen Hops de schildpad.",
    ],
  ],
  related: ["how-to-play-ludo", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
