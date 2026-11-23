import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-101-okey",
  slug: "101-okey-regler",
  game: "okey101",
  title: "101 Okey regler: öppna, lägga ut och räkna",
  seoTitle: "101 Okey regler: öppning och poäng | GameLake",
  description: "Reglerna i 101 Okey: 106 brickor och okey, dra och slänga, serier, grupper och par, öppna med 101 poäng, lägga till på bordet, straffpoäng och räkning.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "101 Okey är ett turkiskt brickspel för **fyra spelare** med **106 brickor**. Alla får **21 brickor** (den som börjar 22). På din tur **drar** du, lägger ut om du kan och **slänger en bricka**. Du **öppnar** genom att på ett drag lägga serier och grupper värda **minst 101 poäng**, eller **fem par**; sedan får du lägga till på varje kombination på bordet. Den som först blir av med allt vinner given, och **lägst summa** vinner spelet.",
  sections: [
    {
      heading: "Brickorna och okey",
      blocks: [
        {
          type: "p",
          text: "Man spelar med en vanlig Okey-sats: **106 brickor**, **1 till 13** i rött, gult, blått och svart, **två av varje**, och **två falska jokrar**. En bricka vänds upp som **visare**; nästa i dess färg är **okey**, och båda exemplaren är jokrar. De falska jokrarna räknas som okey-brickan.",
        },
        {
          type: "ul",
          items: [
            "Den som börjar får **22 brickor**, övriga **21**; ungefär tjugo blir kvar i mitten.",
            "Spelet går åt höger. Den som börjar lägger ut (om det går) och slänger utan att dra.",
            "[Spela 101 Okey](/sv/spel/101-okey/) gratis online, solo eller i par.",
          ],
        },
      ],
    },
    {
      heading: "Ett drag",
      blocks: [
        {
          type: "p",
          text: "Varje drag har tre steg: dra en bricka, lägg ut om du vill och kan, och släng en bricka till spelaren till höger.",
        },
        {
          type: "ul",
          items: [
            "**Dra** från mitten, eller ta brickan som spelaren till vänster just slängde, men bara om du **lägger den på bordet samma drag**.",
            "**Lägg ut** kombinationer eller lägg till på bordet (efter öppningen).",
            "**Släng** en bricka. Varje drag slutar så.",
          ],
        },
      ],
    },
    {
      heading: "Serier, grupper och par",
      blocks: [
        {
          type: "ul",
          items: [
            "En **serie** är minst tre brickor i följd i en färg, som röd 4-5-6-7. **1 räknas bara lågt**: 12-13-1 gäller inte.",
            "En **grupp** är tre eller fyra brickor med samma tal i olika färger.",
            "Ett **par** är två likadana brickor; par räknas bara om du öppnar med par.",
            "En joker kan fylla vilken plats som helst i en serie eller grupp.",
          ],
        },
      ],
    },
    {
      heading: "Öppna med 101",
      blocks: [
        {
          type: "p",
          text: "Innan du får röra bordet måste du **öppna**: lägg på ett drag serier och grupper vars tal blir **101 eller mer** (en joker räknas som brickan den ersätter), eller **fem par**, och då spelar du med par hela given.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Serie · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Grupp · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Serie · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "En öppning med tre kombinationer: röd 10-11-12-13 (46 poäng), en grupp 12:or i svart, blått och gult (36) och blå 7, okey och blå 9, där okey ersätter blå 8 (24). Sammanlagt 106 poäng.",
          caption: "Tre kombinationer värda 106: nog för att öppna. Okey (här gul 13) ersätter blå 8.",
        },
        {
          type: "ul",
          items: [
            "Poängen är talen på brickorna: en grupp 13:or är värd 39, serien 1-2-3 bara 6.",
            "Lägger du **allt utom en bricka** på ett drag får du öppna även under 101. Att gå ut så (elden) räknas dubbelt.",
            "I spelet trycker du på brickorna och Lägg ut så hamnar de i din bricka; tryck Öppna när den visar 101.",
          ],
        },
      ],
    },
    {
      heading: "Efter öppningen",
      blocks: [
        {
          type: "ul",
          items: [
            "Lägg ut fler kombinationer av ditt slag på senare drag.",
            "**Lägg till** på varje serie eller grupp på bordet, din egen eller någon annans.",
            "Ingen lägger till på par, och en joker på bordet ligger kvar.",
            "Spara en bricka att slänga: du går ut genom att lägga allt utom en och slänga den sista.",
          ],
        },
      ],
    },
    {
      heading: "Straffpoäng och räkning",
      blocks: [
        {
          type: "p",
          text: "Man räknar som i golf: **mindre är bättre**. Varje giv läggs till din summa och lägst summa vinner.",
        },
        {
          type: "ul",
          items: [
            "Vinnaren av given skriver **−101**.",
            "Övriga skriver **talen på brickorna de har kvar**; en kvarvarande joker räknas **101**. Den som **inte öppnade** skriver **202**.",
            "Att gå ut genom att slänga **okey**, eller efter en **paröppning**, dubblar allt (båda: fyra gånger).",
            "**Elden** (allt på ett drag): −202 till vinnaren, 404 till övriga.",
            "**101 straffpoäng**: slänga en joker eller en bricka som passar på en kombination på bordet.",
            "Tar mitten slut vinner ingen given: alla räknar det de har, 202 den som inte öppnade.",
          ],
        },
      ],
    },
    {
      heading: "I par (eşli)",
      blocks: [
        {
          type: "p",
          text: "I par är de som sitter mittemot varandra ett lag: du och Pip mot Hops och Shelly. Alla räknas som vanligt, vinnarens partner skriver **0** den given, och laget med lägst summa vinner.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Räkna innan du öppnar**: ordna stället i kombinationer och lägg ihop.",
            "**Höga brickor öppnar snabbare**, men kostar mest om de blir kvar.",
            "**Spara okey** till öppningen och släng den aldrig: 101 poäng.",
            "**Titta på bordet innan du slänger**: en bricka som passar är en present på 101.",
            "**Par är ett vågspel**: de öppnar snabbt, men det som blir kvar räknas dubbelt.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["Hur många brickor får man i 101 Okey?", "21 var, och den som börjar 22: den lägger ut om det går och slänger utan att dra."],
    ["Kan man öppna med under 101 poäng?", "Bara om man lägger allt utom en bricka på samma drag och går ut (elden). Annars behövs 101 poäng eller fem par."],
    ["Får jag ta brickan min granne slängde?", "Ja, brickan som spelaren till vänster just slängde, men bara om du lägger den på bordet samma drag."],
    ["Är 101 samma sak som Okey?", "Nej. I vanlig Okey går du ut med 14 ordnade brickor i stället utan att lägga ut något. I 101 öppnar du på bordet, lägger till på kombinationer och räknar det som blir kvar."],
  ],
};

export default article;
