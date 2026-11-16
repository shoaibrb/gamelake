import type { TranslatedArticle } from "../types";

const mini = ["GUL#", "ATOM", "SAGA", "#NEJ"];

const article: TranslatedArticle = {
  source: "how-to-do-a-crossword-puzzle",
  slug: "losa-korsord",
  game: "crossword",
  title: "Så löser du korsord: en guide för nybörjare",
  seoTitle: "Lösa korsord: tips och metod för nybörjare | GameLake",
  description:
    "Så löser du korsord: hur rutnätet fungerar, vågrätt och lodrätt, ledtrådstyper, vanliga förkortningar och en steg-för-steg-metod för nybörjare.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "För att lösa ett korsord läser du en ledtråd, räknar rutorna för svaret och skriver en bokstav per ruta, **vågrätt** (från vänster till höger) eller **lodrätt** (uppifrån och ned) från den numrerade rutan. Börja med de ledtrådar du är säkrast på, särskilt ledtrådar där **ett ord saknas** och korta ord. Använd sedan bokstäverna du får för att knäcka ledtrådarna som korsar dem.",
  sections: [
    {
      heading: "Så fungerar ett korsordsrutnät",
      blocks: [
        {
          type: "ul",
          items: [
            "**Vita rutor** rymmer en bokstav var. **Svarta rutor** (eller luckor) skiljer orden åt.",
            "**Siffror** markerar första rutan i varje svar. Ledtrådslistan är delad i **Vågrätt** och **Lodrätt**, och varje ledtråd börjar med numret på sin första ruta.",
            "**Vågrätta** svar läses från vänster till höger och **lodräta** svar uppifrån och ned. De går aldrig baklänges eller diagonalt.",
            "**De flesta rutor tillhör två svar**, ett vågrätt och ett lodrätt. Det är kärnan i lösandet: varje svar du får ger dig bokstäver i svaren som korsar det.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "crossword",
                rows: mini.map((r) => r.replace(/[A-ZÅÄÖ]/g, ".")),
                blocks: true,
              },
              alt: "Ett tomt korsordsrutnät på 4 gånger 4 med svarta rutor i övre högra och nedre vänstra hörnet. Rutorna är numrerade 1, 2 och 3 längs översta raden, 4 och 5 på andra raden, 6 i början av tredje raden och 7 i början av nedersta raden.",
              caption:
                "Det tomma rutnätet: en siffra visar var varje svar börjar.",
            },
            {
              diagram: { kind: "crossword", rows: mini, blocks: true },
              alt: "Samma rutnät löst. Vågrätt: GUL, ATOM, SAGA, NEJ. Lodrätt: GAS, UTAN, LOGE, MAJ.",
              caption: "Löst. Ruta 1 startar både 1 vågrätt och 1 lodrätt.",
            },
          ],
        },
        {
          type: "table",
          head: ["Vågrätt", "Lodrätt"],
          rows: [
            [
              "**1** Färgen på en citron (3)",
              "**1** Ämne som varken är fast eller flytande (3)",
            ],
            [
              "**4** Minsta delen av ett grundämne (4)",
              "**2** ”Vi klarar oss inte ___ dig” (4)",
            ],
            [
              "**6** Berättelse som börjar med ”Det var en gång” (4)",
              "**3** Skådespelarens omklädningsrum (4)",
            ],
            [
              "**7** Motsatsen till ja (3)",
              "**5** Månaden efter april (3)",
            ],
          ],
          caption:
            "Ledtrådarna till minikorsordet ovan. Siffran inom parentes är svarets längd, en vana från brittiska korsord. I svenska tidningskryss står ledtrådarna ofta direkt i rutorna.",
        },
        {
          type: "p",
          text: "Titta på hur siffrorna fungerar. Ruta 1 startar både ett vågrätt och ett lodrätt svar, så den får en siffra för båda. Ruta 5 startar bara ett lodrätt svar och ruta 4 bara ett vågrätt. Siffrorna går helt enkelt i läsordning, från vänster till höger och uppifrån och ned.",
        },
      ],
    },
    {
      heading: "Steg för steg: så löser du ett korsord",
      blocks: [
        {
          type: "ol",
          items: [
            "**Läs igenom alla ledtrådar en gång** utan att stanna upp. Skriv in alla svar du kan direkt.",
            "**Börja med ledtrådar där ett ord saknas.** Ledtrådar som ”Bä, bä, vita ___” är den enklaste vägen in.",
            "**Räkna rutorna.** Längden utesluter de flesta felgissningar. Ett svar på fem bokstäver till ”Stor randig katt” är TIGER, inte LEOPARD.",
            "**Utgå från bokstäverna du har.** Gå till ledtrådarna som korsar dina första svar. Ett ord där två eller tre bokstäver redan är ifyllda är mycket lättare.",
            "**Skriv in gissningar lätt** (med blyerts på papper). Om de korsande orden inte passar, tänk om kring ett av dem.",
            "**Spara de svåraste ledtrådarna till sist** och återvänd till dem. Ett nytt ögonkast och några fler korsande bokstäver gör dem ofta uppenbara.",
          ],
        },
      ],
    },
    {
      heading: "De vanligaste typerna av ledtrådar",
      blocks: [
        {
          type: "table",
          head: ["Typ av ledtråd", "Exempel", "Svar"],
          rows: [
            ["Rak definition", "Fågel som kvackar", "ANKA"],
            ["Ord som saknas", "Bä, bä, vita ___", "LAMM"],
            ["Förkortning", "Doktor, förkortat", "DR"],
            ["Plural", "Fler än en bok", "BÖCKER"],
            ["Dåtid", "Sprang fort", "RUSADE"],
            ["Ordlek (med ?)", "Möbel med ben som aldrig går?", "BORD"],
            ["Främmande ord", "Vän, i Paris", "AMI"],
          ],
        },
        {
          type: "p",
          text: "Den gyllene regeln: **svaret passar ledtrådens grammatik**. En ledtråd i plural har ett svar i plural, en ledtråd i dåtid har ett svar i dåtid, och en ledtråd som är ett adjektiv har ett adjektiv som svar. Om du kan byta ut ledtråden mot svaret i en mening har du förmodligen rätt.",
        },
      ],
    },
    {
      heading: "Signaler som gömmer sig i ledtråden",
      blocks: [
        {
          type: "ul",
          items: [
            "**”förk.”, ”kort” eller ”förkortat”** betyder att svaret också är förkortat: ”Kilometer, förk.” är KM.",
            "**Ett frågetecken** i slutet varnar för en ordvits eller en lekfull betydelse. Läs inte ledtråden bokstavligt.",
            "**Citattecken** runt en ledtråd betyder att svaret är något som folk säger: ”Vi ses!” kan vara HEJDÅ.",
            "**”i Paris”, ”i Madrid”** och liknande ber om ett ord på det språket.",
            "**”t.ex.” eller ”till exempel”** betyder att ledtråden är ett exempel och svaret är gruppen: ”Rödhake, till exempel” är FÅGEL.",
          ],
        },
      ],
    },
    {
      heading: "Korta svar som alla korsordslösare lär sig",
      blocks: [
        {
          type: "p",
          text: "Korta ord med många vokaler är praktiska för den som gör korsord, så de dyker upp igen och igen. Lär dig dessa så faller hörnen i många rutnät på plats. Och kom ihåg att Å, Ä och Ö är egna bokstäver: ÄLG och ÖRA fyller tre rutor var.",
        },
        {
          type: "table",
          head: ["Ledtråd", "Svar"],
          rows: [
            ["Lång tidsperiod", "ERA"],
            ["Stor australisk fågel som inte kan flyga", "EMU"],
            ["Papegoja med lång svans", "ARA"],
            ["Växt med lugnande gel", "ALOE"],
            ["Skogens största djur", "ÄLG"],
            ["Hörselorgan", "ÖRA"],
            ["Grekisk bokstav (3 bokstäver)", "ETA, PSI eller TAU"],
            ["Nordisk åskgud", "TOR"],
          ],
        },
      ],
    },
    {
      heading: "Så löser du GameLakes dagliga minikorsord",
      blocks: [
        {
          type: "p",
          text: "GameLakes korsord är ett vänligt, fritt minikorsord: orden korsar varandra på ett öppet rutnät, och ledtrådarna är raka definitioner och ord som saknas, utan kryptiska trick. Så här spelas det:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossword",
            rows: [
              "##ZEBRA",
              ".###A##",
              "STRAND#",
              ".#E#.##",
              ".#S#.##",
              "##T####",
            ],
            active: ["1,0", "2,0", "3,0", "4,0"],
            cursor: "1,0",
            wrong: ["4,2"],
          },
          alt: "Ett fritt korsordsrutnät. ZEBRA går vågrätt överst och STRAND vågrätt i mitten. Rutorna i 3 lodrätt, som korsar S i STRAND, är färgade och dess översta ruta är markerad. I 5 lodrätt har bokstäverna R, E, S, T skrivits in och S är markerat som fel i rött.",
          caption:
            "3 lodrätt (”Räven raskar över ___”) är markerad, och S från STRAND ligger redan på plats. Kontrollera har flaggat S i 5 lodrätt: ”inte smutsig” är RENT, inte REST.",
        },
        {
          type: "ul",
          items: [
            "**Tryck på en ruta och skriv.** Tryck på samma ruta igen för att växla mellan vågrätt och lodrätt. Den aktuella ledtråden visas ovanför tangentbordet.",
            "**Flytta mellan ledtrådar** med pilarna bredvid ledtråden, eller med Tab och Enter på ett tangentbord.",
            "**Kontrollera** markerar felaktiga bokstäver med rött utan att avslöja svaret. Använd den före Avslöja.",
            "**Avslöja** fyller i en rätt bokstav. Du får tre per pussel.",
            "**Storlekar:** Lätt rymmer 5 ord i ett rutnät på upp till 7×7, Medel 8 ord upp till 9×9 och Svår 12 ord upp till 11×11. **Dagligen** är ett Medel-pussel som är detsamma för alla och byts vid midnatt.",
            "**Stjärnor:** tre för att lösa utan avslöjade bokstäver inom måltiden (1:30 på Lätt, 3:20 på Medel, 6:00 på Svår) och två för högst två avslöjanden inom dubbla måltiden.",
          ],
        },
        {
          type: "p",
          text: "Ledtrådarna skrivs separat för vart och ett av GameLakes sex språk, så det svenska eller tyska korsordet är ett eget pussel och ingen översättning.",
        },
      ],
    },
    {
      heading: "Korsordens ursprung",
      blocks: [
        {
          type: "p",
          text: "Det första korsordet brukar tillskrivas **Arthur Wynne**, vars diamantformade ”Word-Cross” publicerades i tidningen New York World den **21 december 1913**. Korsord spreds snabbt i tidningarna under 1920-talet och har sedan dess varit en daglig vana för miljontals människor.",
        },
        {
          type: "p",
          text: "Gillar du ordpussel? Testa våra [tips för ordletare](/guides/how-to-find-words-in-a-word-search/) härnäst.",
        },
      ],
    },
  ],
  faq: [
    [
      "Hur läser man ett korsord?",
      "Varje ledtråd har ett nummer som motsvarar en numrerad ruta i rutnätet. Vågrätta svar går från vänster till höger från den rutan, och lodräta svar uppifrån och ned.",
    ],
    [
      "Var ska en nybörjare börja i ett korsord?",
      "Med ledtrådar där ett ord saknas och korta svar du är säker på. Deras bokstäver hjälper sedan till med ledtrådarna som korsar dem.",
    ],
    [
      "Vad betyder frågetecken i slutet av en ledtråd?",
      "Att ledtråden är lekfull: en ordvits eller en oväntad betydelse. Läs den inte bokstavligt.",
    ],
    [
      "Vad betyder förk. i en korsordsledtråd?",
      "Det betyder förkortning: svaret är en kortform, som KM för kilometer. ”Kort” och ”förkortat” betyder samma sak.",
    ],
    [
      "Finns det ett gratis dagligt korsord på GameLake?",
      "Ja. Det dagliga minikorsordet (Dagligen) är gratis, byts vid midnatt och är detsamma för alla spelare. Du kan också spela obegränsat med Lätt, Medel och Svår.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
