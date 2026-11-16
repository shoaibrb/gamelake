import type { TranslatedArticle } from "../types";

const pond = (seat: number) => [-1, -1, -1, -1].map((p) => ({ seat, p }));

const article: TranslatedArticle = {
  source: "how-to-play-ludo",
  slug: "fia-regler",
  game: "ludo",
  title: "Fia: regler och tips för att vinna",
  seoTitle: "Fia regler: så spelar du och vinner oftare | GameLake",
  description:
    "Fia-regler på enkel svenska: sexa för att komma ut, slå ut, säkra rutor, tre sexor och exakt slag hem, plus tips för att vinna fler spel.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "I Fia tävlar 2 till 4 spelare med fyra pjäser var ett varv runt brädet och sedan upp längs sin egen färgade målgång till mitten. Du behöver en **sexa** för att ta ut en pjäs, en sexa ger dig ett slag till (men tre sexor i rad gör att du förlorar turen), om du landar på en motståndare skickas den tillbaka till sin bas om den inte står på en **stjärna eller startruta**, och du måste slå **exakt** för att komma hem. Den som först har alla fyra pjäser i mål vinner.",
  sections: [
    {
      heading: "Brädet och målet",
      blocks: [
        {
          type: "p",
          text: "Brädet är en korsformad bana med **52 rutor** som går runt fyra färgade baser (på GameLake är det fyra dammar). Varje spelare har fyra pjäser som väntar i sin bas. Bredvid varje bas ligger färgens **startruta**, och från brädets kant leder en **målgång** med fem rutor i din färg till triangeln i mitten.",
        },
        {
          type: "p",
          text: "Alla pjäser gör samma resa: ut på startrutan, ett varv medsols runt banan, sedan upp längs sin egen målgång och in i mitten. Med startrutan inräknad blir det 51 rutor på den gemensamma banan, 5 i målgången och sista steget hem.",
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
          alt: "Ett fiabräde med fyra färgade dammar. En rosa pjäs står på den rosa startrutan under mitten, och limegröna prickar visar dess väg uppåt och medsols runt hela banan, sedan upp längs den rosa målgången mot mitten.",
          caption:
            "Rosas resa: från startrutan, medsols hela varvet runt och sedan upp längs den rosa målgången till mitten.",
        },
      ],
    },
    {
      heading: "Fia-regler steg för steg",
      blocks: [
        {
          type: "ol",
          items: [
            "**Komma ut.** Slå tärningen när det är din tur. Du behöver en **sexa** för att flytta en pjäs från basen till din startruta.",
            "**Flytta.** Flytta en pjäs framåt lika många steg som tärningen visar. Du kan inte dela upp slaget på två pjäser. Om ingen pjäs kan flyttas går turen vidare.",
            "**Slå en sexa.** En sexa ger dig ett slag till efter att du har flyttat. Men om du slår **tre sexor i rad** tar turen slut direkt och den tredje sexan spelas inte.",
            "**Slå ut.** Om din pjäs landar på en ruta där en motståndares pjäs står, skickas den tillbaka till sin bas och måste slå en sexa för att komma ut igen. Landar du på två pjäser av samma färg skickas båda tillbaka.",
            "**Säkra rutor.** Pjäser på en **stjärna** eller på vilken **startruta** som helst kan inte slås ut. Olika färger får dela de här rutorna.",
            "**Gå i mål.** Efter ett varv svänger du upp i din målgång. Ingen annan kan gå in där, så pjäser där är säkra. Du behöver **exakt rätt antal** för att nå mitten: är slaget för stort flyttar du en annan pjäs i stället.",
            "**Vinna.** Den som först får alla fyra pjäser i mål vinner.",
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
          alt: "Fiabrädet med åtta rutor ringade i lime: de fyra färgade startrutorna och de fyra stjärnrutorna. En rosa och en gul pjäs delar stjärnan på brädets vänstra arm.",
          caption:
            "De åtta säkra rutorna: fyra startrutor och fyra stjärnor. Rosa och gul kan dela stjärnan, och ingen av dem kan slås ut där.",
        },
      ],
    },
    {
      heading: "Så fungerar Fia på GameLake",
      blocks: [
        {
          type: "p",
          text: "GameLake spelar enligt reglerna ovan **utan spärrar**: två av dina pjäser på samma ruta hindrar ingen från att passera, och landar en motståndare där (utanför en säker ruta) skickas båda hem. Att slå ut en pjäs eller gå i mål ger inget extra slag, bara en sexa gör det.",
        },
        {
          type: "p",
          text: "Välj **Lätt**, **Medel** eller **Svår** för att spela mot en till tre bottar (sköldpaddan Hops, ankan Pip och snigeln Shelly), eller **På samma telefon** för att skicka runt en enhet mellan två och fyra spelare. Tryck på tärningen för att slå och tryck på en lysande pjäs för att flytta den. Finns det bara ett möjligt drag sker det av sig självt. Slå på **Lär mig** så pekar Hops ut ett bra drag varje tur och förklarar varför, till exempel att det tar en pjäs i mål, slår ut en motståndare eller räddar en pjäs ur fara.",
        },
      ],
    },
    {
      heading: "Tips för att vinna",
      blocks: [
        {
          type: "h3",
          text: "1. Få ut pjäser tidigt",
        },
        {
          type: "p",
          text: "När du slår en sexa är det ofta bäst att ta ut en ny pjäs, särskilt i början. Fler pjäser på banan ger dig fler val för varje slag, så du blir mer sällan tvingad till ett dåligt drag.",
        },
        {
          type: "h3",
          text: "2. Håll dig borta från farozonen",
        },
        {
          type: "p",
          text: "En motståndare kan bara slå ut dig om den landar exakt på din ruta, så de farliga rutorna är de **sex framför varje motståndarpjäs**. Titta bakåt innan du flyttar, från rutan du tänker landa på. Står en motståndare en till sex rutor bakom har den en verklig chans att slå rätt tal.",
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
          alt: "En del av fiabrädet. En blå pjäs står på banan och de fem vanliga rutorna framför den är ringade i orange. En rosa pjäs står på en av dem, och en limegrön ring markerar stjärnan strax framför.",
          caption:
            "Den blå pjäsen når de orange rutorna med ett slag, så rosa är i fara. En etta flyttar rosa till stjärnan (limegrön ring), där blå inte kan slå ut den.",
        },
        {
          type: "h3",
          text: "3. Använd säkra rutor som språngbrädor",
        },
        {
          type: "p",
          text: "Stjärnor och startrutor är gratis skydd. Om ett slag låter en pjäs landa på en sådan är det ofta bättre än ett längre steg som lämnar den ensam och utsatt. Var försiktig precis efter en motståndares startruta så länge den har pjäser kvar i basen: en enda sexa tar ut en pjäs rakt bakom dig.",
        },
        {
          type: "h3",
          text: "4. Slå ut pjäsen som kommit längst",
        },
        {
          type: "p",
          text: "Kan du välja mellan flera utslagningar ska du ta den motståndarpjäs som är närmast sin målgång. Då förlorar ägaren ett helt varv och behöver en ny sexa för att komma ut. Att slå ut en pjäs som nyss lämnat basen gör mycket mindre ont.",
        },
        {
          type: "h3",
          text: "5. Sprid riskerna och skynda sedan på eftersläntrarna",
        },
        {
          type: "p",
          text: "Pjäser i din målgång är helt säkra, så det är ingen brådska att avsluta dem. Använd dina slag på pjäser som fortfarande är ute på banan, särskilt de som har motståndare bakom sig, och låt de säkra vänta på rätt tal.",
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
          alt: "Nederdelen av fiabrädet. En rosa pjäs står två rutor upp i den rosa målgången, med limegröna prickar och en ring som markerar de sista tre stegen in i mitten.",
          caption:
            "Den här pjäsen behöver exakt 3 för att komma hem. Alla andra slag är bättre att använda på en pjäs som fortfarande är ute på banan.",
        },
      ],
    },
    {
      heading: "Vanliga varianter av Fia",
      blocks: [
        {
          type: "p",
          text: "Fia kommer från det indiska spelet Pachisi, och i Sverige känner många till det som Fia med knuff. Husreglerna varierar mycket från hushåll till hushåll. Spelar du hemma bör ni komma överens om det här innan ni börjar:",
        },
        {
          type: "ul",
          items: [
            "**Extra slag** när du slår ut en pjäs eller tar en pjäs i mål.",
            "**Spärrar**: två pjäser av samma färg på en ruta kan varken passeras eller slås ut.",
            "**Komma ut** med en etta eller en sexa, eller gå in med en sexa och flytta några steg direkt.",
            "**Spela vidare** efter att den första vinnaren är klar för att avgöra andra och tredje plats.",
          ],
        },
        {
          type: "p",
          text: "Inget av detta används på GameLake, som håller sig till de enkla reglerna ovan.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur får man ut en pjäs i Fia?",
      "Du måste slå en sexa. Pjäsen flyttas från basen till din startruta, och eftersom du slog en sexa får du ett slag till.",
    ],
    [
      "Vad händer om man slår tre sexor i rad?",
      "Din tur tar slut direkt och den tredje sexan spelas inte. Dragen du gjorde med de två första sexorna gäller fortfarande.",
    ],
    [
      "Kan man bli utslagen på en stjärna i Fia?",
      "Nej. Stjärnor och de fyra färgade startrutorna är säkra: pjäser där kan inte skickas tillbaka, och pjäser i olika färger får dela dem.",
    ],
    [
      "Måste man slå exakt för att komma i mål i Fia?",
      "Ja. En pjäs går bara in i mitten med exakt rätt tal. Är slaget för stort flyttar du en annan pjäs, eller passar om ingen kan flyttas.",
    ],
    [
      "Får man slå en gång till när man slår ut någon i Fia?",
      "Enligt vissa husregler gör man det, men inte på GameLake. Här är det bara en sexa som ger dig ett slag till.",
    ],
    [
      "Hur många kan spela Fia?",
      "Två till fyra. På GameLake kan du spela mot en, två eller tre bottar, eller skicka runt en enhet mellan två till fyra vänner.",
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
