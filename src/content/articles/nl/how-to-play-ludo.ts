import type { TranslatedArticle } from "../types";

const pond = (seat: number) => [-1, -1, -1, -1].map((p) => ({ seat, p }));

const article: TranslatedArticle = {
  source: "how-to-play-ludo",
  slug: "ludo-spelregels",
  game: "ludo",
  title: "Ludo spelregels: zo speel je en win je vaker",
  seoTitle: "Ludo spelregels: zo speel je en win je vaker | GameLake",
  description:
    "Ludo spelregels simpel uitgelegd: een 6 om te starten, slaan, veilige vakjes, drie keer 6 en precies thuis gooien. Plus tips om vaker te winnen.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Bij Ludo racen 2 tot 4 spelers met elk vier pionnen één keer rond het bord en dan over hun eigen gekleurde strook naar het midden. Je hebt een **6** nodig om een pion in het spel te brengen. Met een 6 mag je nog een keer gooien (maar bij drie keer 6 achter elkaar verlies je je beurt). Als je op een tegenstander landt, moet die terug naar zijn basis, tenzij hij op een **ster of startvak** staat. Om thuis te komen gooi je het **exacte aantal**. Wie als eerste alle vier de pionnen thuis heeft, wint.",
  sections: [
    {
      heading: "Het bord en het doel",
      blocks: [
        {
          type: "p",
          text: "Het bord is een kruisvormige baan van **52 vakjes** rond vier gekleurde basissen (bij GameLake zijn dat vier vijvers). Elke speler heeft vier pionnen die in de basis wachten. Naast elke basis ligt het **startvak** van die kleur. Vanaf de rand van het bord loopt een **thuisstrook** van vijf vakjes in jouw kleur naar de driehoek in het midden.",
        },
        {
          type: "p",
          text: "Elke pion legt dezelfde weg af: uit de basis naar het startvak, één keer met de klok mee over de baan, dan de eigen thuisstrook op en het midden in. Het startvak meegeteld zijn dat 51 vakjes op de gedeelde baan, 5 in de thuisstrook en de laatste stap naar huis.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 0 },
              { seat: 0, p: -1 },
              { seat: 0, p: -1 },
              { seat: 0, p: -1 },
              ...pond(1),
              ...pond(2),
              ...pond(3),
            ],
            route: { seat: 0, from: 0, to: 55 },
          },
          alt: "Een Ludo-bord met vier gekleurde vijvers. Een roze pion staat op het roze startvak onder het midden. Limoengroene stippen laten zijn route zien: omhoog, met de klok mee rond de hele baan en dan de roze thuisstrook op richting het midden.",
          caption:
            "De reis van roze: vanaf het startvak met de klok mee helemaal rond en dan over de roze strook naar het midden.",
        },
      ],
    },
    {
      heading: "Ludo spelregels, stap voor stap",
      blocks: [
        {
          type: "ol",
          items: [
            "**Eruit komen.** Gooi de dobbelsteen als je aan de beurt bent. Je hebt een **6** nodig om een pion uit je basis op je startvak te zetten.",
            "**Zetten.** Zet één pion vooruit met het aantal ogen dat je gooide. Je mag een worp niet verdelen over twee pionnen. Kan geen enkele pion zetten, dan gaat de beurt naar de volgende.",
            "**Een 6 gooien.** Met een 6 mag je na je zet nog een keer gooien. Gooi je **drie keer achter elkaar een 6**, dan is je beurt meteen voorbij en wordt de derde 6 niet gespeeld.",
            "**Slaan.** Komt je pion na zijn zet op een vakje met een pion van een tegenstander, dan gaat die terug naar zijn basis en moet hij opnieuw een 6 gooien om eruit te komen. Sta je op twee pionnen van dezelfde kleur, dan gaan ze allebei terug.",
            "**Veilige vakjes.** Pionnen op een **ster** of op een **startvak** kunnen niet geslagen worden. Verschillende kleuren mogen deze vakjes delen.",
            "**Naar huis.** Na een ronde sla je af naar je thuisstrook. Daar kan niemand anders komen, dus je pionnen zijn er veilig. Om het midden te bereiken heb je het **exacte aantal** nodig: is je worp te hoog, dan zet je een andere pion.",
            "**Winnen.** Wie als eerste alle vier de pionnen thuis heeft, wint.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 8 },
              { seat: 2, p: 34 },
              { seat: 1, p: 4 },
              ...pond(3),
            ],
            showSafe: true,
          },
          alt: "Het Ludo-bord met acht vakjes omcirkeld in limoengroen: de vier gekleurde startvakken en de vier sterren. Een roze en een gele pion delen de ster in de linkerarm van het bord.",
          caption:
            "De acht veilige vakjes: vier startvakken en vier sterren. Roze en geel mogen de ster delen en geen van beide kan daar geslagen worden.",
        },
      ],
    },
    {
      heading: "Zo werkt Ludo op GameLake",
      blocks: [
        {
          type: "p",
          text: "GameLake speelt met bovenstaande regels en **zonder blokkades**: twee van je pionnen op hetzelfde vakje houden niemand tegen, en een tegenstander die daar landt (buiten een veilig vakje) stuurt ze allebei naar huis. Slaan of thuiskomen levert geen extra worp op, alleen een 6 doet dat.",
        },
        {
          type: "p",
          text: "Kies **Makkelijk**, **Gemiddeld** of **Moeilijk** om tegen één tot drie bots te spelen (Hops de schildpad, Pip de eend en Shelly de slak), of **Op één telefoon** om één apparaat door te geven met twee tot vier spelers. Tik op de dobbelsteen om te gooien en tik op een oplichtende pion om hem te zetten. Is er maar één zet mogelijk, dan gebeurt die vanzelf. Zet **Leer het me** aan en Hops wijst elke beurt een goede zet aan en legt uit waarom, bijvoorbeeld omdat je pion thuiskomt, iemand slaat of uit de gevarenzone komt.",
        },
      ],
    },
    {
      heading: "Tips om te winnen",
      blocks: [
        {
          type: "h3",
          text: "1. Breng vroeg pionnen in het spel",
        },
        {
          type: "p",
          text: "Gooi je een 6, dan is een nieuwe pion erbij zetten vaak de beste keuze, zeker in het begin. Meer pionnen op de baan betekent meer keuze bij elke volgende worp, dus word je minder snel gedwongen tot een slechte zet.",
        },
        {
          type: "h3",
          text: "2. Blijf uit de gevarenzone",
        },
        {
          type: "p",
          text: "Een tegenstander kan je alleen slaan als hij precies op jouw vakje landt. De gevaarlijke vakjes zijn dus de **zes vakjes vóór elke pion van een tegenstander**. Kijk voor je zet eerst achter het vakje waar je op wilt landen. Staat daar op één tot zes vakjes afstand een tegenstander, dan heeft die een reële kans om het juiste aantal te gooien.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 3, p: 16 },
              { seat: 0, p: 7 },
            ],
            danger: { seat: 3, p: [17, 18, 19, 20, 22] },
            route: { seat: 0, from: 7, to: 8 },
            window: { c: 0, r: 5, w: 9, h: 7 },
          },
          alt: "Een deel van het Ludo-bord. Een blauwe pion staat op de baan en de vijf gewone vakjes voor hem zijn oranje omcirkeld. Een roze pion staat op een van die vakjes en een limoengroene cirkel markeert de ster net daarvoor.",
          caption:
            "De blauwe pion kan de oranje vakjes met één worp bereiken, dus roze is in gevaar. Met een 1 gaat roze naar de ster (limoengroene cirkel), waar blauw hem niet kan raken.",
        },
        {
          type: "h3",
          text: "3. Gebruik veilige vakjes als opstapjes",
        },
        {
          type: "p",
          text: "Sterren en startvakken zijn gratis schuilplaatsen. Kun je met een worp op zo’n vakje landen, dan is dat vaak beter dan een grotere stap waarbij je pion blootstaat. Wees voorzichtig net voorbij het startvak van een tegenstander zolang die nog pionnen in zijn basis heeft: met één 6 staat er zo een pion vlak achter je.",
        },
        {
          type: "h3",
          text: "4. Sla de pion die het verst is",
        },
        {
          type: "p",
          text: "Kun je kiezen tussen meerdere pionnen om te slaan, pak dan de pion die het dichtst bij zijn thuisstrook staat. Die terugsturen kost de tegenstander een hele ronde en een nieuwe 6 om eruit te komen. Een pion slaan die net uit zijn basis is, doet veel minder pijn.",
        },
        {
          type: "h3",
          text: "5. Spreid je risico en haast je dan met de achterblijvers",
        },
        {
          type: "p",
          text: "Pionnen in je thuisstrook zijn helemaal veilig, dus je hoeft ze niet snel af te maken. Gebruik je worpen voor pionnen die nog op de baan staan, vooral als er tegenstanders achter ze zitten, en laat de veilige pionnen wachten op het exacte aantal.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 53 },
              { seat: 0, p: 45 },
            ],
            route: { seat: 0, from: 53, to: 56 },
            window: { c: 3, r: 6, w: 9, h: 9 },
          },
          alt: "De onderkant van het Ludo-bord. Een roze pion staat twee vakjes op de roze thuisstrook, met limoengroene stippen en een cirkel die de laatste drie stappen naar het midden markeren.",
          caption:
            "Deze pion heeft precies een 3 nodig om thuis te komen. Elke andere worp kun je beter gebruiken voor een pion die nog op de baan staat.",
        },
      ],
    },
    {
      heading: "Veelvoorkomende varianten van Ludo",
      blocks: [
        {
          type: "p",
          text: "Ludo komt van het Indiase spel Pachisi en wordt sinds de jaren 1890 in Engeland als Ludo verkocht, dus huisregels lopen sterk uiteen. In Nederland en Vlaanderen ken je het misschien als ‘Mens erger je niet’, een verwante variant met eigen regeltjes. Spreek bij een potje thuis vooraf af hoe je het doet:",
        },
        {
          type: "ul",
          items: [
            "**Extra worpen** voor het slaan van een pion of het thuisbrengen van een pion.",
            "**Blokkades**: twee pionnen van dezelfde kleur op één vakje kunnen niet gepasseerd of geslagen worden.",
            "**Eruit komen** met een 1 of een 6, of instappen met een 6 en meteen een paar vakjes verder zetten.",
            "**Doorspelen** na de eerste winnaar om de tweede en derde plek te bepalen.",
          ],
        },
        {
          type: "p",
          text: "Niets hiervan wordt gebruikt op GameLake, dat de simpele regels van hierboven aanhoudt.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hoe krijg je een pion uit de basis bij Ludo?",
      "Je moet een 6 gooien. De pion gaat van je basis naar je startvak en omdat je een 6 gooide, mag je nog een keer gooien.",
    ],
    [
      "Wat gebeurt er als je drie keer achter elkaar een 6 gooit?",
      "Je beurt is meteen voorbij en de derde 6 wordt niet gespeeld. De zetten die je met de eerste twee zessen deed, blijven wel staan.",
    ],
    [
      "Kun je bij Ludo geslagen worden op een ster?",
      "Nee. Sterren en de vier gekleurde startvakken zijn veilig: pionnen daar kunnen niet teruggestuurd worden en pionnen van verschillende kleuren mogen ze delen.",
    ],
    [
      "Moet je bij Ludo het exacte aantal gooien om thuis te komen?",
      "Ja. Een pion gaat alleen het midden in met het exacte aantal. Is je worp te hoog, dan zet je een andere pion, of je slaat over als geen enkele pion kan zetten.",
    ],
    [
      "Krijg je bij Ludo een extra worp voor het slaan van een pion?",
      "In sommige huisregels wel, maar niet op GameLake. Hier geeft alleen een 6 je nog een worp.",
    ],
    [
      "Met hoeveel spelers kun je Ludo spelen?",
      "Met twee tot vier. Op GameLake speel je tegen één, twee of drie bots, of geef je één apparaat door met twee tot vier vrienden.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "how-to-win-connect-4",
    "how-to-win-at-reversi",
    "how-to-play-dominoes",
  ],
};

export default article;
