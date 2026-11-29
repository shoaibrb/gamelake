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
      heading: "Så löser du GameLakes dagliga korsord",
      blocks: [
        {
          type: "p",
          text: "GameLakes korsord är alltid ett fullt 9×9-rutnät, så som korsordsvänner känner det: varje vit ruta hör till både ett vågrätt och ett lodrätt ord, och ledtrådarna är raka förklaringar eller luckor att fylla i, utan kluriga ordlekar. Så här spelar du:",
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: ["#DUM##STO", "LUTA##...", "ÖGONB....", "KAM#RY...", "###.O.###", "....N#LUT", "....ERESA", "...##ÅTER", "AGG##DAL#"], active: ["3,4", "3,5", "3,6", "3,7", "3,8"], cursor: "3,6", wrong: ["6,4"] },
          alt: "Ett korsord på 9×9 med svarta rutor, delvis ifyllt. Ett vågrätt ord är markerat i gult med nästa tomma ruta i rosa, och en bokstav i ett annat ord är röd med en röd flagga i hörnet.",
          caption: "De gula rutorna är ordet du står i och den rosa rutan är där nästa bokstav hamnar. Kontrollera har markerat en bokstav som fel: den blir röd och får en flagga i hörnet.",
        },
        {
          type: "ul",
          items: [
            "**Tryck på en ruta och skriv.** Tryck på samma ruta igen för att byta mellan vågrätt och lodrätt. Ledtråden du står på visas ovanför rutnätet, eller bredvid på en dator.",
            "**Byt ledtråd** med pilarna bredvid ledtråden, eller med Tab och Enter på tangentbordet.",
            "**Kontrollera** markerar fel bokstäver i rött utan att avslöja svaret. Använd det före Visa.",
            "**Visa** fyller i rutan du står på, och med **Blyerts** skriver du bokstäver i grått när du är osäker.",
            "**Nivåer:** Lätt, Medel och Svår använder samma fulla 9×9-rutnät; på de svårare nivåerna är bara orden ovanligare och ledtrådarna listigare. **Dagens korsord** är ett rutnät på Medel, samma för alla, och byts vid midnatt.",
            "**Stjärnor:** tre om du löser det utan att visa något inom normaltiden (5:00 på Lätt, 8:00 på Medel, 12:00 på Svår); två om du visar högst två rutor inom dubbla normaltiden.",
            "**Med en vän:** Spela med en vän ger dig en rumskod. I Utmaning tävlar ni på samma rutnät; i Tillsammans fyller ni ett rutnät sida vid sida.",
          ],
        },
        {
          type: "p",
          text: "Ledtrådarna skrivs separat för vart och ett av GameLakes tolv språk, så det svenska eller tyska korsordet är ett eget pussel och ingen översättning.",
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
      "Ja. Dagens korsord är gratis, byts vid midnatt och är detsamma för alla spelare. Du kan också spela hur många rutnät du vill på Lätt, Medel och Svår.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
