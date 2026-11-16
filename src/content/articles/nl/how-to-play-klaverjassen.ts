import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-klaverjassen",
  slug: "klaverjassen-regels",
  game: "klaverjassen",
  title: "Klaverjassen regels: uitleg van troef, bekennen en roem",
  seoTitle: "Klaverjassen regels: uitleg voor beginners | GameLake",
  description:
    "De regels van klaverjassen stap voor stap: delen, troef kiezen, bekennen en overtroeven, Rotterdams en Amsterdams, roem, nat en pit, en wie er wint.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Klaverjassen is een Nederlands slagenspel voor **vier spelers in twee teams**, met 32 kaarten. Eén team kiest **troef**, daarna speel je 8 slagen: kleur bekennen, en kun je dat niet, dan **troeven en overtroeven**. De kaarten zijn samen 162 punten per potje, plus **roem** voor rijtjes en andere combinaties in een slag. Het spelende team moet **meer dan de helft** halen, anders gaat het **nat**.",
  sections: [
    {
      heading: "Spelers, kaarten en het doel",
      blocks: [
        {
          type: "p",
          text: "Klaverjassen (of klaverjas) speel je met z'n vieren in twee koppels: je maat zit tegenover je. Je gebruikt 32 kaarten, de 7 tot en met de aas van elke kleur. Er wordt met de klok mee gespeeld. Een spel duurt meestal 16 potjes, een *boom*; het team met de meeste punten aan het eind wint.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", tags: ["", "", "maat", ""] },
          alt: "Een ronde groene tafel. Jij zit onderaan, Hops tegenover je bovenaan is je maat, Pip zit links en Shelly rechts.",
          caption: "Jij en Hops spelen samen tegen Pip en Shelly. Pip, links van je, is na jou aan de beurt.",
        },
        {
          type: "p",
          text: "Alle regels hieronder werken precies zo in het [Klaverjassen-spel van GameLake](/nl/spelletjes/klaverjassen/), waar Hops de schildpad je maat is en Leer het me elke zet uitlegt.",
        },
      ],
    },
    {
      heading: "Delen en troef kiezen",
      blocks: [
        {
          type: "p",
          text: "De deler geeft iedereen 8 kaarten, per 3, 2 en 3. De speler links van de deler is *voorhand*: die begint met troef kiezen en komt in de eerste slag uit. Troef kiezen kan op een paar manieren:",
        },
        {
          type: "ul",
          items: [
            "**Gedraaid (veel online):** er wordt een kleur gedraaid. Om de beurt zegt iedereen *spelen* (die kleur wordt troef) of *passen*. Past iedereen, dan moet voorhand een van de andere drie kleuren kiezen.",
            "**Verplicht:** voorhand kiest altijd de troef, hoe zijn kaarten ook zijn.",
            "**Vrij bieden:** om de beurt noem je een kleur of pas je; wie als eerste een kleur noemt, speelt.",
          ],
        },
        {
          type: "p",
          text: "Wie troef kiest, maakt zijn team **de spelers**; het andere team verdedigt.",
        },
      ],
    },
    {
      heading: "Volgorde en waarde van de kaarten",
      blocks: [
        {
          type: "p",
          text: "Troef heeft een andere volgorde dan de andere kleuren. De troefboer is de hoogste kaart van het spel, daarna komt de troefnegen, de *nel*.",
        },
        {
          type: "ul",
          items: [
            "**Troef:** boer 20, nel (9) 14, aas 11, tien 10, heer 4, vrouw 3, 8 en 7 niets.",
            "**Andere kleuren:** aas 11, tien 10, heer 4, vrouw 3, boer 2, 9, 8 en 7 niets.",
            "**Laatste slag:** 10 punten extra. Alle kaarten plus de laatste slag zijn samen **162 punten** per potje.",
          ],
        },
      ],
    },
    {
      heading: "De slagen spelen",
      blocks: [
        {
          type: "p",
          text: "Voorhand komt uit met een kaart naar keuze. De anderen leggen er om de beurt één kaart bij, met de klok mee. De hoogste troef wint de slag; zit er geen troef in, dan wint de hoogste kaart van de gevraagde kleur. Wie de slag haalt, komt uit in de volgende.",
        },
        {
          type: "ul",
          items: [
            "**Kleur bekennen** als je kunt.",
            "**Troef gevraagd:** je moet hoger troeven dan de hoogste troef op tafel, als je die hebt.",
            "**Niet bekennen:** dan moet je troeven. Is er al getroefd, dan moet je **overtroeven** als dat kan.",
            "**Niet ondertroeven:** kun je niet over de troef op tafel heen, speel dan een kaart van een andere kleur. Ondertroeven mag alleen als je niets anders dan troef hebt.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", trick: ["8h", "As", "", "Jh"], lead: 1, winner: 3, ring: ["8h"] },
          alt: "Pip links kwam uit met schoppenaas, Shelly rechts troefde met hartenboer, en jij hebt geen schoppen: je troeft met harten acht. Een pijl wijst naar Shelly, die de slag haalt.",
          caption: "Harten is troef. Jij hebt geen schoppen, dus je moet troeven. Over Shelly's boer kom je niet heen; had je een andere kleur, dan speelde je die, maar je hebt alleen nog troef.",
        },
      ],
    },
    {
      heading: "Rotterdams of Amsterdams",
      blocks: [
        {
          type: "p",
          text: "De twee bekendste manieren van spelen verschillen in één regel: wat je doet als je niet kunt bekennen en **je maat de slag al heeft**.",
        },
        {
          type: "ul",
          items: [
            "**Rotterdams:** je moet toch troeven (en overtroeven), ook op de slag van je maat.",
            "**Amsterdams:** je mag elke kaart bijspelen, dus je kunt een kleintje kwijt of punten bij je maat leggen.",
          ],
        },
        {
          type: "p",
          text: "Spreek de regels af voor je begint. [Amsterdams klaverjassen](/nl/spelletjes/klaverjassen-amsterdams/) heeft een eigen pagina, en je kunt voor elk spel kiezen.",
        },
      ],
    },
    {
      heading: "Roem, nat en pit",
      blocks: [
        {
          type: "p",
          text: "**Roem** zijn extra punten voor combinaties die in één slag terechtkomen; het team dat de slag haalt, krijgt ze. Drie op een rij van één kleur is 20, vier op een rij 50, heer en vrouw van troef samen (*stuk*) 20, vier azen, tienen, heren of vrouwen 100 en vier boeren 200. Rijtjes lopen 7 8 9 10 B V H A.",
        },
        {
          type: "p",
          text: "Na de 8 slagen tel je per team de kaartpunten en de roem op. De spelers moeten **meer dan de helft van alle punten** halen. Lukt dat niet, dan zijn ze **nat**: ze krijgen niets en de verdedigers krijgen 162 plus alle roem van het potje. Een team dat alle 8 slagen haalt, maakt **pit**: 100 roem extra. Hoe je precies telt, met voorbeelden, lees je in onze [uitleg over de puntentelling](/nl/uitleg/klaverjassen-punten-telling/).",
        },
      ],
    },
    {
      heading: "Wie wint het spel?",
      blocks: [
        {
          type: "p",
          text: "Schrijf de punten van elk potje op het scoreblok onder *Wij* en *Zij*. Na 16 potjes wint het team met het hoogste totaal. Op GameLake kun je ook een kort spel van 8 potjes spelen; online tafels spelen standaard 8 potjes.",
        },
      ],
    },
  ],
  faq: [
    ["Met hoeveel spelers speel je klaverjassen?", "Met vier, in twee teams van twee. Op GameLake speel je ook alleen met Hops en zijn vrienden, of online met één tot drie vrienden; Hops vult de lege plekken."],
    ["Wat is de hoogste kaart bij klaverjassen?", "De troefboer, 20 punten waard. Daarna komt de nel (troefnegen, 14) en dan de troefaas."],
    ["Moet je troeven bij klaverjassen?", "Ja, kun je niet bekennen, dan moet je troeven, en overtroeven als er al getroefd is. Bij Amsterdams hoeft dat niet als je maat de slag heeft."],
    ["Wat betekent nat?", "Het spelende team haalde de helft van de punten of minder. Het krijgt niets voor dat potje en de tegenpartij krijgt 162 plus alle roem."],
  ],
  related: ["klaverjassen-scoring"],
};

export default article;
