import type { GuideSet } from "./types";
const sv: GuideSet = {
  labels: { howToPlay: "Så spelar du", tips: "Tips för att vinna", faq: "Frågor", controls: "Kontroller", modes: "Lägen" },
  games: {
    starbattle: {
      intro:
        "Spela Star Battle gratis online: ett logikpussel där varje rad, varje kolumn och varje färg har exakt en stjärna och inga stjärnor rör varandra. Lätt 6×6, Medel 8×8, Svår 10×10 och ett nytt dagens pussel varje dag, alla lösbara med logik.",
      howTo: [
        "Sätt en stjärna i varje rad, varje kolumn och varje färgfält.",
        "Stjärnor får aldrig röra varandra, inte ens snett.",
        "Tryck på en ruta en gång för en prick (ingen stjärna här) och två gånger för en stjärna; dra för att pricka en rad.",
        "När den sista stjärnan sitter utan att bryta någon regel lyser fönstret upp.",
      ],
      tips: [
        "Börja med de minsta fälten: en färg med få rutor begränsar var stjärnan kan stå.",
        "Varje stjärna utesluter sin rad, kolumn, färg och de åtta rutorna runt den: pricka dem direkt.",
        "Får två färger bara plats i samma två rader kan ingen annan färg sätta sin stjärna där.",
        "Fast? Tryck på Hops för Lär mig: han visar nästa steg och förklarar varför.",
      ],
      faq: [
        ["Vad är Star Battle?", "Ett logikpussel på ett rutnät med färgfält. Du sätter stjärnor så att varje rad, kolumn och fält har en och att de inte rör varandra."],
        ["Är det samma som drottningspelet?", "Det följer samma regler som de populära drottningpusslen: en per rad, kolumn och fält, utan beröring. Här heter det som originalet: Star Battle."],
        ["Måste man gissa?", "Nej. Varje pussel har en enda lösning, kontrollerad av en lösare som bara använder logik."],
        ["Finns det ett dagens pussel?", "Ja. Varje dag vid midnatt kommer ett nytt 8×8, samma för alla."],
        ["Vad är prickarna till för?", "En prick markerar en ruta där ingen stjärna får stå. Att pricka uteslutna rutor är snabbaste sättet att se var nästa stjärna måste ligga."],
      ],
    },
    wordhive: {
      intro:
        "Spela Ordkupan gratis: sju bokstäver i en vaxkaka och du bildar så många ord du kan, alltid med den gyllene bokstaven i mitten. En ny dagens kupa varje dag och så många övningskupor du vill.",
      howTo: [
        "Tryck på bokstäverna (eller skriv dem) för ett ord med minst 4 bokstäver och tryck på Skicka.",
        "Varje ord har den gyllene bokstaven i mitten; de andra får upprepas.",
        "Ord med 4 bokstäver ger 1 poäng, längre ett poäng per bokstav, och ett ord med alla sju bokstäverna ger 7 poäng extra.",
        "Klättra från Nykomling till Kupans drottning. Flitigt bi klarar kupan, och du kan fortsätta.",
      ],
      tips: [
        "Leta efter vanliga ändelser som -ARE, -ADE, -ING eller -ERNA med kupans bokstäver.",
        "Blanda de yttre bokstäverna: en ny ordning visar missade ord.",
        "Leta tidigt efter ordet med alla sju bokstäverna: det ger mest.",
        "Tryck på Hops för Lär mig: du får de två första bokstäverna och längden på ett ord som saknas.",
      ],
      faq: [
        ["Hur spelar man Ordkupan?", "Bilda ord med de sju bokstäverna i vaxkakan. Varje ord har minst 4 bokstäver och innehåller bokstaven i mitten."],
        ["Vilka ord räknas?", "Vanliga ord ur ordboken. Namn, förkortningar och svordomar räknas inte. Å, Ä och Ö är egna bokstäver."],
        ["Är det som Spelling Bee?", "Ja, det bygger på samma idé som de kända spelling bee-ordspelen: sju bokstäver, en obligatorisk i mitten och rang efter poängen."],
        ["Är det gratis?", "Ja. Spela gratis i webbläsaren, med en ny kupa varje dag."],
        ["Vad är ett pangram?", "Ett ord som använder alla sju bokstäver i kupan minst en gång. Varje kupa har minst ett, och det ger 7 bonuspoäng."],
      ],
    },
    tangram: {
      intro:
        "Spela tangram gratis online: fyll varje form med de sju klassiska bitarna, två stora trianglar, en mellantriangel, två små trianglar, en kvadrat och en parallellogram. Hundratals former, tre nivåer och en ny dagens tangram varje dag.",
      howTo: [
        "Dra in de sju bitarna från brickan i den mörka formen.",
        "Tryck på en bit för att vrida den en åttondels varv; Spegla vänder parallellogrammen.",
        "Nära hörn snäpper bitarna fast.",
        "Formen är löst när den är helt fylld och inget sticker ut.",
      ],
      tips: [
        "Lägg de två stora trianglarna först: de täcker halva formen.",
        "Titta efter spetsiga 45°-hörn: bara en triangel eller parallellogrammen fyller dem.",
        "Spara kvadraten och de små trianglarna till de sista luckorna.",
        "På Lätt visar linjer i formen var varje bit ska.",
      ],
      faq: [
        ["Vilka är tangrammets sju bitar?", "Två stora trianglar, en mellantriangel, två små trianglar, en kvadrat och en parallellogram, alla skurna ur en kvadrat."],
        ["Måste man använda alla sju bitar?", "Ja. Varje form använder alla sju bitar, utan att de överlappar."],
        ["Finns det bara en lösning?", "Ibland flera. Varje läggning som fyller formen exakt räknas."],
        ["Passar tangram för barn?", "Ja. Det tränar formkänsla och rumsuppfattning, och på Lätt hjälper linjer i formen."],
        ["Vad är ett tangram?", "Ett kinesiskt läggspel: en kvadrat skuren i sju platta bitar som du lägger utan överlapp för att fylla en form. GameLake har över 500 former och ett dagens tangram som är samma för alla."],
        ["Vad skiljer Lätt, Medel och Svår?", "Lätt visar skarvarna i formen, Medel döljer dem, och Svår vrider dessutom bitarna i facket, så att du själv hittar vinkeln på varje bit."],
      ],
    },
    spotdiff: {
      intro:
        "Spela Hitta felen gratis online: två bilder ser likadana ut, men några saker har ändrats. Tryck på varje skillnad på någon av bilderna för att klara nivån. Nivåerna upprepas aldrig och spelas i stilen du bär: Seriesidan, Akvarellateljé eller Leradiorama.",
      howTo: [
        "Titta från den ena bilden till den andra. Något kan saknas, ha en annan färg eller form, vara större eller mindre, flyttat, vänt åt andra hållet, eller så finns det fler eller färre av något.",
        "Tryck på skillnaden på någon av bilderna. En ring markerar den på båda, och prickarna under bilderna räknar hur många som är kvar.",
        "Ett fel tryck lägger 5 sekunder på tiden, så titta innan du trycker. Hitta alla för att klara nivån.",
        "Lätt har 5 större skillnader, Normal 7 och Svår 9 mindre och finare. Dagens bild är en Normal-bild för alla, ett försök om dagen.",
      ],
      tips: [
        "Jobba i remsor: jämför överdelen, sedan mitten, sedan nederdelen, en sak i taget.",
        "Kolla färgerna först, räkna sedan saker (böcker, blommor, ljus) och se sedan åt vilket håll saker vänder.",
        "På Svår, leta efter små ändringar: en närliggande färg, något lite mindre, en bok färre.",
        "Fast? Tryck på Hops: han ringar in var en skillnad gömmer sig. Den omgången hamnar inte på topplistan.",
      ],
      faq: [
        ["Hur spelar man hitta felen?", "Jämför två nästan likadana bilder och tryck på varje ställe där de skiljer sig. Hitta alla för att bli klar; ett fel tryck lägger till 5 sekunder."],
        ["Hur många fel finns det?", "Lätt har 5, Normal 7 och Svår 9. Dagens bild har 7."],
        ["Upprepas nivåerna?", "Nej. Varje nivå har sin egen scen och sina egna skillnader: nivå 12 är likadan för alla men aldrig samma som nivå 13."],
        ["Hur låser jag upp de andra stilarna?", "Seriesidan är gratis. Akvarellateljén öppnas på nivå 10 och Leradioramat på nivå 20; välj dem på startkortet eller under Jag › Belöningar."],
        ["Kan jag spela med vänner?", "Ja. Online delar 2–4 spelare en bild: den som trycker först på en skillnad tar den, och ett fel tryck fryser dig i 2 sekunder. Den som hittar flest vinner."],
      ],
    },
    hidden: {"intro": "Spela gömda föremål gratis online: en myllrande bild och en lista över vad du ska hitta. Zooma in, titta på hyllorna och under borden och tryck på varje sak när du ser den. Nivåerna kommer aldrig tillbaka, och du spelar i tre utseenden som du låser upp.", "howTo": ["Välj svårighet: Lätt gömmer 6 saker, Normal 8 och Svår 10, mindre och bättre gömda.", "Titta på listan och sök i bilden. Nyp eller scrolla för att zooma och dra för att se dig om; den lilla kartan visar var du är.", "Tryck på en sak när du ser den. Den bockas av och ringas in.", "Ett fel tryck lägger till 5 sekunder. Hitta allt för att klara nivån."], "tips": ["Gå igenom varje hylla, disk och golv från vänster till höger i stället för att titta överallt på en gång.", "Leta efter formen, inte färgen: sakerna kan ha vilken färg som helst.", "En sak kan stå bakom en annan: är den halvt dold syns toppen oftast.", "Fastnat? Tryck på Hops: han ringar in området där en sak finns, och nivån räknas som träning."], "faq": [["Är spelet gratis?", "Ja. Alla nivåer, dagens bild och onlinespel är gratis, utan nedladdning."], ["Kommer nivåerna tillbaka?", "Nej. Varje nivå byggs i en av 30 miljöer, med annat bråte och andra saker att hitta."], ["Kan jag spela med vänner?", "Ja. Online letar 2 till 4 personer i samma bild; den som trycker först på en sak får den, och ett fel tryck fryser dig i 2 sekunder."], ["Hur låser jag upp de andra utseendena?", "Klistermärkesmarknaden är gratis; Kuriosaboden öppnas på nivå 10 och Blyertsbilderna på nivå 20."]]},
    applegame: {
      intro:
        "Spela Äppelspelet gratis: dra en ruta över äpplen vars tal blir exakt 10 tillsammans, så faller de ur lådan. Du har 2 minuter på dig att plocka så många äpplen du kan ur en låda med 170.",
      howTo: [
        "Tryck på lådan och dra för att rita en ruta. Varje äpple vars mitt är inne i rutan räknas.",
        "Blir talen i rutan exakt 10 faller äpplena ut och varje äpple är ett poäng. Alla andra summor gör ingenting.",
        "En ruta kan rymma två äpplen eller tio: 1 + 9, 2 + 3 + 5 och 1 + 1 + 2 + 2 + 4 fungerar. Tomma platser räknas inte.",
        "Klassisk ger dig 2 minuter. Lugnt har ingen klocka och slutar när ingen ruta blir 10. Dagens pussel är samma låda för alla, och guldäpplen räknas dubbelt.",
      ],
      tips: [
        "Stora rutor med många små tal ger mest: ta dem medan de små talen fortfarande ligger bredvid varandra.",
        "Spara de lätta paren (9 + 1, 8 + 2) till senare; de står sällan i vägen.",
        "Plockade äpplen lämnar luckor, och en ruta kan nå över en lucka och para ihop äpplen som låg långt ifrån varandra.",
        "Tryck på Hops för Lär mig: han ritar en ruta som blir 10 och läser upp summan.",
      ],
      faq: [
        ["Hur spelar man äppelspelet?", "Dra en ruta över äpplen så att talen blir exakt 10. De äpplena försvinner och varje äpple ger ett poäng. Ta så många du kan på 2 minuter."],
        ["Vad är ett bra resultat?", "60 äpplen ger en stjärna, 90 två och 120 tre. Att tömma hela lådan är mycket ovanligt."],
        ["Får en ruta gå över tomma platser?", "Ja. Bara äpplena som är kvar i rutan räknas, så en ruta kan gå över luckor."],
        ["Kan jag spela mot en kompis?", "Ja. Utmana en kompis online: ni får samma låda, och den som plockar flest äpplen på 2 minuter vinner."],
      ],
    },
    reaction: {
      intro:
        "Testa din reaktionstid gratis: vänta tills skärmen slår om från rött till grönt och tryck sedan så snabbt du kan. Efter fem försök får du din genomsnittliga reaktionstid i millisekunder. De flesta hamnar mellan 200 och 300 ms.",
      howTo: [
        "Tryck för att börja. Skärmen blir röd: håll dig still och vänta.",
        "Efter en slumpad väntan blir den grön. Tryck (eller tryck på en tangent) så fort du ser det.",
        "Trycker du medan den fortfarande är röd räknas försöket som för tidigt. Fem försök blir ett test, och ditt snitt är resultatet.",
        "Välj test på startkortet: Syn (rött till grönt), Ljud (tryck när du hör ett pip) eller Sikte (tryck på ett mål som dyker upp någonstans på skärmen).",
      ],
      tips: [
        "Titta på mitten av skärmen, inte på fingret, och håll fingret precis ovanför glaset.",
        "Försök inte gissa ögonblicket: väntan är olika lång varje gång och ett för tidigt tryck kostar försöket.",
        "En dator med mus eller tangentbord är oftast några millisekunder snabbare än en pekskärm.",
        "De flesta reagerar snabbare på ljud än på bild. Prova båda och jämför.",
      ],
      faq: [
        ["Vad är en bra reaktionstid?", "I Syn-testet är under 200 ms mycket snabbt, 200 till 250 ms snabbt, och de flesta har ett snitt mellan 250 och 300 ms."],
        ["Varför ändras min tid mellan försöken?", "Uppmärksamhet, trötthet och enheten spelar in. Därför tar testet snittet av fem försök och inte det bästa."],
        ["Påverkar mobilen resultatet?", "Lite. Skärmar och pekpaneler lägger till några millisekunder. Jämför dina tider på samma enhet."],
        ["Kan jag tävla mot en kompis?", "Ja. Utmana en kompis online: ni får båda samma fem signaler i samma ögonblick, och de snabbaste trycken vinner."],
      ],
    },
    wordtiles: {
      intro:
        "Spela Ordbrickor gratis online: det klassiska ordspelet på bräde där du lägger ord som i ett korsord med sju bokstavsbrickor. Lägg dina brickor i en rad som ansluter till orden på brädet, använd de färgade rutorna för att dubbla eller tredubbla en bokstav eller hela ordet, och lägg alla sju brickor på en gång för 50 poäng extra. Spela mot Hops på Lätt, Normal eller Svår, skicka en telefon mellan två spelare medan brickorna hålls dolda, eller spela online med 2 till 4 personer via en länk. Varje ord kontrolleras mot ordlistan för sidans språk, och påsen blandas en gång i början, lika rättvist för alla.",
      howTo: [
        "Välj Hops nivå, 2 spelare på en enhet eller Online och tryck på Spela. Du får sju brickor; det första ordet ligger på stjärnan i mitten.",
        "Dra brickor från hållaren till brädet, eller tryck på en bricka och sedan en ruta. Tryck på en lagd bricka för att ta tillbaka den. Brickorna i ett drag ligger i en rad eller kolumn utan luckor.",
        "Lägg-knappen visar vad draget är värt. Tryck på den: varje nytt ord kontrolleras och räknas, och hållaren fylls på från påsen.",
        "Fast? Byt några brickor (så länge det finns minst sju i påsen) eller passa. När påsen är tom och någon lägger sin sista bricka är spelet slut och högst poäng vinner.",
      ],
      tips: [
        "Ljusblått dubblar bokstaven, mörkblått tredubblar den, ljusrosa dubblar ordet och knallrosa tredubblar det. Lägg din dyraste bokstav på en bokstavsruta som bildar två ord.",
        "Korta ord längs ett annat ord räknas dubbelt: varje bricka bildar också ett litet korsande ord.",
        "Håll hållaren i balans: ungefär tre vokaler och fyra konsonanter. Byt hellre tidigt en hållare full av samma bokstäver.",
        "Öppna inte en trippelordsruta för nästa spelare. Lämnar draget en inom räckhåll, leta efter en lugnare plats.",
        "Alla sju brickor på en gång ger 50 poäng extra: spara vanliga bokstäver som E, A och R och sikta på ett ord med sju bokstäver.",
      ],
      faq: [
        ["Hur spelar man Ordbrickor?", "Turvis lägger ni ord på ett bräde på 15 × 15 rutor med de sju brickorna på er hållare. Brickorna ligger i en rad och ansluter till orden på brädet, det första ordet ligger på stjärnan och varje ord måste finnas i ordlistan. Färgade rutor multiplicerar poängen, högst poäng vinner."],
        ["Vad gör den blanka brickan?", "Det finns två i påsen. En blank bricka blir den bokstav du väljer när du lägger den, men den är värd 0 poäng."],
        ["När tar spelet slut?", "När påsen är tom och någon lägger sin sista bricka: den spelaren får poängen som är kvar på de andras hållare, och de förlorar dem. Spelet slutar också efter sex drag i rad utan poäng."],
        ["Vilka ord gäller?", "Orden i ordlistan för sidans språk: vanliga ord och deras vanliga former, minst två bokstäver. Inga namn, förkortningar eller svordomar."],
        ["Kan jag spela online med vänner?", "Ja. Tryck på Online på startkortet för att skapa ett bord och dela länken, eller använd snabbmatch. 2 till 4 personer, 90 sekunder per drag; tar tiden slut passar du, och Hops fyller tomma platser."],
        ["Är det gratis?", "Ja, gratis på telefon och dator, utan konto och nedladdning."],
      ],
    },
    wordchain: {
      intro:
        "Spela ordkedja gratis: säg ett ord som börjar på sista bokstaven i ordet innan, utan upprepningar och inom 15 sekunder. Spela mot Hops på Lätt, Normal eller Svår, skicka runt en telefon mellan 2 och 4 spelare eller testa dagens utmaning: samma startord för alla och 60 sekunder till den längsta kedjan.",
      howTo: [
        "Välj Hops nivå eller antalet spelare på samma enhet och tryck på Spela.",
        "Skriv ett ord som börjar på den röda bokstaven i slutet av det senaste ordet och tryck Enter.",
        "Hops (eller nästa spelare) svarar med ett ord som börjar på din sista bokstav, och så vidare.",
        "Tar tiden slut, ger du upp eller lämnar den andra utan ord är kedjan slut. Långa ord får större sigill.",
      ],
      tips: [
        "Sluta på bokstäver som få ord börjar med, som x eller q. Även Hops har bara 15 sekunder.",
        "Ha några säkra ord i huvudet för vanliga bokstäver som a och e, så att du aldrig fastnar.",
        "Långa ord ger mer poäng, men ett kort ord med knepig slutbokstav kan vinna spelet.",
        "På Svår får Hops spela stoppord som nästan inget följer. Tänk på var ditt ord lämnar honom.",
      ],
      faq: [
        ["Vilka ord gäller?", "Ord ur spelets ordlista med minst tre bokstäver. Namn och upprepningar räknas inte."],
        ["Räknas å, ä och ö?", "De räknas som a och o, så efter ett ord på ä kan nästa börja på a."],
        ["Vad är ett stoppord?", "Ett ord som inget ord i ordlistan kan följa. På Lätt och Normal nekas det så att spelet blir rättvist; på Svår får man spela det."],
        ["Finns det en daglig utmaning?", "Ja. Varje dag får alla samma startord och du kedjar ensam i 60 sekunder. Dina poäng hamnar på dagens topplista."],
        ["Kan jag spela ordkedja online med vänner?", "Ja. Tryck på Online på startkortet för att öppna ett bord och skicka länken till dina vänner, eller använd Snabbmatch för att möta någon som spelar på ditt språk. 2–4 personer turas om; får du slut på tid eller ger upp åker du ut, och den som är kvar sist vinner. Hops tar de tomma platserna."],
      ],
    },
    arrowwords: {
      intro:
        "Lös pilkorsord gratis online: ledtrådarna står inne i rutnätet, och varje ledtrådsruta pekar med en pil på ordet den beskriver, vågrätt eller lodrätt. Välj Lätt, Medel eller Svår (rutnät med 9, 11 och 13 rutor), lös dagens korsord, samma för alla, eller utmana en vän att fylla samma korsord först. Utan konto och utan nedladdning, på mobil och dator.",
      howTo: [
        "Tryck på en blå ledtrådsruta eller en vit ruta för att välja ett ord. Pilen visar var ordet börjar och åt vilket håll det går: → vågrätt, ↓ lodrätt.",
        "Skriv svaret med tangentbordet. Ordets rutor blir gula och markören flyttar sig själv efter varje bokstav.",
        "Tryck på samma ruta igen, eller tryck på mellanslag, för att byta mellan det vågräta och det lodräta ordet. Tab hoppar till nästa ord.",
        "Fyll alla rutor. När rutnätet är fullt rättar spelet det: fel bokstäver stryks över i rött, och ett felfritt korsord är löst.",
      ],
      tips: [
        "Börja med de korta orden: svar på två eller tre bokstäver ger bokstäver till de långa orden som korsar dem.",
        "Å, Ä och Ö är egna bokstäver i egna rutor.",
        "På datorn stryker Rätta över fel bokstäver utan att avslöja något.",
        "Fortfarande fast? Tryck på Hops ansikte så skriver han en rätt bokstav. Korsordet räknas då som träning.",
      ],
      faq: [
        ["Hur löser man ett pilkorsord?", "Välj en ledtråd, följ pilen och skriv ordet i rutorna den pekar på. Orden korsar varandra som i ett vanligt korsord, så varje svar hjälper med de andra."],
        ["Är det gratis?", "Ja. Alla korsord är gratis, utan konto och utan nedladdning, på mobil och dator."],
        ["Finns det ett nytt korsord varje dag?", "Ja. Varje dag får alla samma korsord på 9 × 9 rutor. Du har ett försök."],
        ["Hur fungerar utmaningen?", "Välj Utmaning, skicka länken eller använd snabbmatch. Ni får samma korsord samtidigt, och den som fyller det först utan fel vinner."],
      ],
    },
    guessfootballer: {
      intro:
        "Spela Gissa Fotbollsspelaren gratis: varje dag väntar en mystisk spelare i ett scoutrapport och du har 8 gissningar på dig att hitta honom. Varje namn du testar ger fem ledtrådar: land, liga, klubb, position och födelseår. Grönt är samma, orange är nära och pilar visar om han är yngre eller äldre. En ny spelare varje dag för alla, Obegränsat för att fortsätta, och SPELA EN MATCH ställer dig mot en motståndare som letar efter samma spelare: färst gissningar vinner.",
      howTo: [
        "Skriv en fotbollsspelares namn och välj honom i listan. Bara spelare i klubbar i Premier League, LaLiga, Serie A, Bundesliga och Ligue 1 finns med.",
        "Läs de fem rutorna. Grönt med ✓ är rätt. Orange är nära: samma konfederation, född inom 2 år eller en klubb han spelat i.",
        "Födelseårsrutan har en pil: uppåt betyder född senare, nedåt tidigare.",
        "Du har 8 gissningar. Hops ger två ledtrådar om dagen: först tröjnumret, sedan första bokstaven i namnet på tröjan.",
      ],
      tips: [
        "Börja med en känd spelare från en stor liga: en gissning kan visa liga, position och ålder.",
        "När ligan är grön, testa spelare från olika klubbar i den ligan och titta på klubbrutan: orange betyder att han spelat där.",
        "Positionen är rätt eller fel: välj gissningar som också testar den position du är osäker på.",
        "I en match räknas tiden bara om ni behövde lika många gissningar: tänk före varje namn.",
      ],
      faq: [
        ["Hur spelar man Gissa Fotbollsspelaren?", "Skriv en spelare från de fem stora europeiska ligorna så visar spelet hur nära han är den mystiska spelaren: land, liga, klubb, position och födelseår. Hitta honom på 8 gissningar."],
        ["Var kommer spelarlistan ifrån?", "Från Wikidata, den fria kunskapsbasen: över 2 000 spelare med en nuvarande klubb i de fem stora ligorna."],
        ["Är det gratis?", "Ja, på mobil och dator utan nedladdning. SPELA EN MATCH hittar en motståndare på några sekunder."],
      ],
    },
    footballbingo: {
      intro:
        "Spela Fotbollsbingo gratis: var 7:e sekund kommer en fotbollsbild och du klistrar den på en albumsida med 16 rutor. Varje ruta vill ha något: en klubb han har spelat i, hans land, ligan han spelar i nu, hans position, decenniet han föddes eller en titel som VM eller Champions League. Fyll sidan innan dina 3 liv är slut. Varje dag finns en ny sida för alla, och SPELA EN MATCH ställer dig mot en motståndare med samma sida och samma paket.",
      howTo: [
        "Öppna paketet. Ledtavlan visar bilden som ropas upp, dess klocka på 7 sekunder och hur många av de 24 bilderna som kommit.",
        "Dra bilden till en ruta där han passar eller tryck på rutan. En klubb räknas om han spelar där nu eller har spelat där; ligan är den nuvarande.",
        "Fel ruta river ett av dina 3 liv. För långsam och bilden går längst ner i paketet; andra gången är den borta.",
        "Två byten skickar tillbaka en bild direkt. Varje rätt bild i rad höjer din svit upp till x5.",
      ],
      tips: [
        "Fyll de svåra rutorna först: en liten klubb eller en titel passar få spelare.",
        "Varje ruta har minst en egen spelare i paketet.",
        "Fel ruta stoppar inte klockan: är du osäker kostar ett byte mindre än ett liv.",
      ],
      faq: [
        ["Hur spelar man fotbollsbingo?", "Var 7:e sekund kommer en fotbollsspelare och du klistrar honom på en ruta där han passar: klubb, land, liga, position, decennium eller titel. Fyll alla 16 rutor innan 3 liv är slut."],
        ["Finns det ett nytt bingo varje dag?", "Ja. Dagens sida är samma för alla och du har ett försök."],
      ],
    },
    goalkeeper: {
      intro:
        "Spela Målvakt gratis online: du står i mål under strålkastarna en regnig kväll och en skytt efter en annan försöker överlista dig. Varje skytt tar ansats på sitt eget sätt och ansatsen är din bästa ledtråd: en lång ansats betyder kraft, en lugn ett placerat skott eller en chip, en sned ansats skruvar bollen utåt. Kasta dig, fånga, plocka upp en låg boll från gräset eller styr ett skott mot krysset runt stolpen. Tre mål och din omgång är slut. SPELA hittar en motståndare som räddar exakt samma skott: den som räddar flest vinner.",
      howTo: [
        "På mobilen håller du den på sidan och sveper från målvakten mot dit bollen ska: ju längre svep, desto längre sträcker han sig. Ett kort tryck får honom att göra sig stor för ett skott rakt på honom.",
        "På datorn trycker du på piltangenterna eller W A S D (två samtidigt för ett hörn, till exempel upp och vänster), klickar på stället i målet du vill täcka eller trycker på mellanslag för att göra dig stor.",
        "Du kan bestämma dig före skottet: han väljer sida och kastar sig i samma ögonblick som skytten sparkar. Väntar du in skottet går han direkt, lite snabbare när bollen redan är nära, men bara till en gräns.",
        "Två handskar på bollen håller den: fångad, fångad i flygen eller plockad från marken. En handske eller fingertopparna boxar bort den. Styrd utanför stolpen eller över ribban är också en räddning.",
        "Varje räddning ger 100 poäng; en fångad boll ger 30 till, en fingertoppsräddning 50 och en räddning i krysset 50. Räddningar i rad höjer svitens multiplikator upp till fem gånger.",
      ],
      tips: [
        "Titta på skyttens höfter de sista stegen. Oftast pekar de dit bollen går, men Skojarens ljuger: mot honom väntar du in skottet.",
        "Låga skott vid stolpen är svårast att nå. Mot Målgöraren går du ner tidigt, inte sent.",
        "Distansskott fladdrar och dyker i slutet. Kasta dig inte vid första anblicken av bollen: ge den ett ögonblick.",
        "En boll du inte kan hålla är bättre att styra ut åt sidan än tillbaka in i mitten. Sikta ditt kast lite utanför bollens bana.",
        "Dagens räddning har femton skott, samma för alla. Hops kan visa var varje skott passerar linjen, men då räknas din omgång som träning.",
      ],
      faq: [
        ["Hur spelar man målvaktsspelet?", "Svep (på mobilen) eller använd piltangenterna eller ett klick (på datorn) för att kasta dig mot dit skottet går, och tryck eller använd mellanslag för att göra dig stor. Rädda så många skott i rad som du kan; tre mål avslutar omgången."],
        ["Finns det en ny målvaktsutmaning varje dag?", "Ja. Dagens räddning ger alla samma femton skott en gång om dagen, och dina poäng hamnar på dagens topplista."],
        ["Vem spelar jag mot?", "SPELA hittar en motståndare som får exakt samma skott som du; den som gör flest räddningar vinner och resultatet räknas på onlinetopplistan. Spela med en vän ger dig en kod att skicka till någon du känner."],
        ["Är det gratis?", "Ja. Målvakt är gratis på mobil och dator, utan nedladdning och utan konto."],
      ],
    },
    footballquiz: {
      intro:
        "Spela Fotbollsquiz gratis: en straffsparksläggning där varje straff är en fråga om fotbollsspelare. De fyra svaren sitter i målets fyra hörn; rätt svar är mål, fel svar räddar målvakten. Frågorna handlar om klubbar, landslag, ligor, positioner, ålder, trupper och vinnare av VM eller Champions League. Skjut dagens tio straffar eller spela en match: fem straffar var, sedan sudden death.",
      howTo: [
        "Läs frågan och tryck på svaret i hörnet du vill skjuta i. På en dator går även 1 till 4.",
        "Du har 8 sekunder per straff. Rätt är mål, fel eller inget svar är räddat.",
        "I en match turas ni om. På motståndarens straff räddar du om du svarar rätt före hen.",
        "Efter fem straffar vinner den som gjort flest mål; vid lika blir det sudden death.",
      ],
      tips: [
        "Klubbfrågor räknar alla klubbar han har spelat i.",
        "Ligan är den han spelar i nu.",
        "På motståndarens straff är snabbhet allt.",
      ],
      faq: [
        ["Hur fungerar quizets straffar?", "Varje straff är en fråga med fyra svar i hörnen. Rätt är mål, fel är räddat."],
        ["Finns det ett nytt quiz varje dag?", "Ja, tio samma straffar för alla, ett försök om dagen."],
      ],
    },
    gkquiz: {
      intro:
        "Spela allmänbildningsquizet gratis online: tio frågor om dagen om vetenskap, historia, geografi, konst och böcker, sport, natur, mat och rymden. Varje fråga har fyra svar och 15 sekunder; ett rätt svar ger 100 poäng och upp till 50 till för snabbheten, och efter varje fråga visas ett kort faktum. Dagens quiz är lika för alla och byts vid midnatt, övningsrundor är alltid öppna och SPELA EN MATCH ställer dig mot en motståndare med samma tio frågor.",
      howTo: [
        "Läs frågan och tryck på ett av de fyra svaren innan tiden tar slut. På en dator kan du också trycka 1 till 4.",
        "Ett rätt svar ger 100 poäng och upp till 50 till för snabbhet. Fel eller inget svar ger inget.",
        "Efter varje svar blir det rätta grönt och ett kort faktum visas. Tryck på Nästa för nästa fråga.",
        "En gång om dagen kan Hops stryka två fel svar i dagens quiz eller en övningsrunda. Rätt med hans hjälp ger halva poängen.",
      ],
      tips: [
        "Svara så fort du är säker: snabbhetsbonusen sjunker varje sekund och det märks över tio frågor.",
        "Läs alla fyra svaren innan du trycker. De felaktiga ser rätt ut, som ett grannland eller en målare från samma tid.",
        "Spara Hops hjälp till ett svårt ämne: du får den bara en gång om dagen.",
        "Registret på datorn (eller slutkortet i mobilen) visar vilka ämnen du hade rätt på. Öva på resten.",
      ],
      faq: [
        ["Hur fungerar allmänbildningsquizet?", "Varje dag finns tio frågor från åtta ämnen, med fyra svar och 15 sekunder. Ett rätt svar ger 100 poäng plus upp till 50 för snabbhet, så det högsta är 1 500."],
        ["Finns det ett nytt quiz varje dag?", "Ja. Dagens tio frågor är lika för alla och byts vid midnatt. De 200 frågorna kommer i ny ordning varje varv, så du ser ingen igen på flera veckor."],
        ["Kan jag spela med en vän?", "Ja. Spela med en vän ger dig en kod och en länk; ni får samma tio frågor, även på olika språk, och flest poäng vinner."],
        ["Vem skriver frågorna?", "De är skrivna för GameLake och kontrollerade mot uppslagsverk, med ett faktum till varje svar. Varje fråga finns på alla tolv språk på sajten."],
      ],
    },
    footballgrid: {
      intro:
        "Spela Football Grid gratis: luffarschack med fotboll där varje ruta är en fråga. Varje rad och varje kolumn är ett land, en klubb eller en bedrift som att vinna VM, och du nämner en fotbollsspelare som passar båda. Varje dag kommer ett nytt rutnät för alla, ju ovanligare svar desto bättre poäng, och SPELA EN MATCH ställer dig mot en motståndare i en 1 mot 1 där tre i rad vinner.",
      howTo: [
        "Tryck på en tom ruta. Märkena överst i kolumnen och först i raden säger vad spelaren behöver: en klubb i sina tröjfärger, ett lands flagga eller en pokal.",
        "Skriv ett namn och välj honom i listan. Han räknas om han spelade för klubben (någon gång i karriären), representerar landet eller vann titeln.",
        "Dagens rutnät ger tolv försök för nio rutor: ett fel namn kostar ett försök och varje spelare får bara användas en gång.",
        "SPELA EN MATCH hittar en motståndare. Ni turas om: tryck på en ledig ruta och nämn en spelare för att ta den. Fel namn eller 20 sekunders tystnad lämnar över draget, och tre i rad (eller flest rutor) vinner.",
      ],
      tips: [
        "Börja med rutan du kan bäst. Varje fylld ruta öppnar rutnätet och sparar försök till de svåra.",
        "Tänk på spelare som bytt klubb ofta: en resande anfallare passar ofta två klubbar samtidigt.",
        "Sällsynthet är andelen spelare som valde samma namn. En stjärna är säker, en bortglömd ger bättre poäng.",
        "I en match ligger mittrutan i fyra rader: ta den tidigt och blockera rutan din motståndare behöver innan du jagar din egen.",
      ],
      faq: [
        ["Hur spelar man fotbollsluffarschack?", "Varje ruta ligger där en rad och en kolumn möts. Nämn en fotbollsspelare som passar båda, till exempel en brasilianare som spelat i Real Madrid. I dagens rutnät fyller du alla nio; i en match tar två spelare rutor i tur och ordning och tre i rad vinner."],
        ["Var kommer spelarlistan ifrån?", "Från Wikidata och Wikipedias listor över VM- och Champions League-vinnare: över 23 000 fotbollsspelare som spelat i de 48 största klubbarna."],
        ["Vad betyder procenten?", "Den visar hur många av dagens spelare som valde den spelaren för rutan. 5 % eller mindre är sällsynt, och din sällsynthet lägger ihop alla rutor (100 för en missad): lägre är bättre."],
        ["Är det gratis, och vem är min motståndare?", "Det är gratis på mobil och dator, utan nedladdning. SPELA EN MATCH hittar en motståndare på några sekunder, och Spela med en vän ger dig en kod att skicka."],
      ],
    },
    colorlines: {
      intro:
        "Spela Färgkulor gratis online: flytta glaskulor på ett bräde med 9 × 9 rutor och lägg fem eller fler av samma färg i en rad, kolumn eller diagonal så försvinner de och ger poäng. Varje drag som inte tar bort något släpper in tre nya kulor, så brädet fylls sakta. Välj Lätt, Normal eller Svår, spela dagens bräde som är samma för alla eller utmana en vän på 75 drag med samma kulor.",
      howTo: [
        "Tryck på en kula för att lyfta den och sedan på en tom ruta. Den rullar dit bara om tomma rutor bildar en väg (upp, ner, vänster eller höger).",
        "Lägg fem eller fler kulor av samma färg i en rad, kolumn eller diagonal: de försvinner och ger poäng.",
        "Tar draget inte bort något hamnar de tre nästa kulorna på slumpvisa tomma rutor.",
        "Spelet tar slut när brädet är fullt. Lätt har fem färger, Normal sex och Svår sju.",
      ],
      tips: [
        "Håll mitten fri: kulor i hörnen är svåra att flytta.",
        "Bygg två eller tre rader samtidigt, var och en en eller två kulor från målet.",
        "Titta på de tre nästa innan du flyttar och lämna plats för färgen som kommer.",
        "Fastnat? Tryck på Hops ansikte: han visar ett bra drag, men spelet räknas då som träning.",
      ],
      faq: [
        ["Hur spelar man Färgkulor?", "Varje drag flyttar du en kula till en tom ruta som den kan nå. Fem eller fler av en färg i en linje försvinner och ger poäng. Tar du inte bort något kommer tre nya kulor, och spelet slutar när brädet är fullt."],
        ["Hur många poäng ger en rad?", "Fem kulor ger 10 poäng, sex 12, sju 16, åtta 22 och nio 30."],
        ["Är det gratis?", "Ja, gratis på mobil och dator, utan konto och utan nedladdning."],
        ["Hur fungerar utmaningen?", "Du och en vän får samma kulor på samma platser. Båda spelar 75 drag och högst poäng vinner."],
      ],
    },
    colorbynumber: {
      intro:
        "Spela måla efter nummer gratis online: välj en färg, fyll varje ruta med dess nummer och se bilden växa fram. 25 bilder ritade för GameLake i tre storlekar, en ny bild varje dag och ett läge där upp till fyra vänner målar samma bild tillsammans.",
      howTo: [
        "Välj en storlek på startkortet (20, 32 eller 48 rutor i sida) och en bild i galleriet, eller tryck på Börja måla.",
        "Tryck på en färg. Dess rutor lyser upp i en mild ton så att du hittar dem.",
        "Tryck på en ruta med det numret för att måla den, eller dra över ett helt område. Bara rutor med rätt nummer tar färgen.",
        "När en färg är klar väljs nästa åt dig. Måla alla rutor för att göra klart bilden.",
      ],
      tips: [
        "Dra längs raderna: ett svep målar alla rätta rutor under fingret och hoppar över resten.",
        "Nyp, använd scrollhjulet eller tangenterna + och - för att zooma in på de stora bilderna på 48 × 48; tangenterna 1–9 väljer färg.",
        "Saknas de sista rutorna? Tryck på Hops: han pekar ut den närmaste och visar den.",
        "Det du har målat sparas på varje bild, så du kan lämna en halvfärdig och fortsätta senare.",
      ],
      faq: [
        ["Hur fungerar måla efter nummer?", "Varje ruta i bilden har ett nummer och varje nummer är en färg i listan. Välj en färg, måla alla rutor med dess nummer, så växer bilden fram när färgerna fylls i."],
        ["Är det gratis?", "Ja. Alla bilder och storlekar är gratis, utan konto och utan nedladdning, på mobil eller dator."],
        ["Kan jag måla med vänner?", "Ja. Välj Måla tillsammans, skicka länken, så målar upp till fyra personer samma bild samtidigt, var och en med sin pensel och en markör som de andra ser. På tomma platser målar Hops med."],
        ["Finns det en dagens bild?", "Ja. Alla får samma bild varje dag i storleken Normal. Gör klart den för att hålla din dagliga svit vid liv."],
      ],
    },
    stop: {
      intro:
        "Spela kategorispelet gratis online: en bokstav, åtta kategorier och en kapplöpning om att fylla i allt. Skriv ett land, en stad, ett djur och mer som börjar på bokstaven och tryck STOPP innan någon annan gör det. Mot Hops på Lätt, Normal eller Svår, med dagens bokstav eller online med 2–8 vänner.",
      howTo: [
        "Välj Hops nivå och tryck på Spela. En bokstav dyker upp på den gyllene brickan.",
        "Skriv ett svar i varje kategori som börjar på bokstaven. Den gröna bocken visar att början stämmer.",
        "När alla åtta är ifyllda trycker du STOPP. De andra har tre sekunder på sig att skriva klart.",
        "Sedan jämförs svaren: ett svar ingen annan har ger 10 poäng, ett delat 5 och ett tomt eller fel 0. Ett spel har fem bokstäver.",
      ],
      tips: [
        "Fyll i de lätta kategorierna först (förnamn, länder, djur) och gå sedan tillbaka till de svåra.",
        "Ovanliga svar ger dubbelt: Malta slår Mexiko när alla skriver Mexiko.",
        "Håll koll på de andra: är någon nästan klar, skriv något på varje rad i stället för det perfekta ordet.",
        "Färger och saker i hemmet är få på vissa bokstäver. Nyanser räknas: mint, marinblå, magenta.",
      ],
      faq: [
        ["Hur spelar man kategorispelet?", "En bokstav dras och alla skriver ett ord i varje kategori som börjar på den: land, stad, djur, namn och så vidare. Den som först har allt ropar STOPP, och unika svar ger mest."],
        ["Vilka kategorier finns?", "Varje bokstav använder åtta av tio: land, stad, djur, frukt eller grönsak, förnamn, yrke, mat, klädesplagg, sak i hemmet och färg."],
        ["Vad händer om mitt svar inte godkänns?", "Hops kollar svaren i sin anteckningsbok. Saknas ditt fast det stämmer, tryck på Räkna det: det ger poäng och spelet blir ett övningsspel så att topplistan förblir rättvis."],
        ["Kan jag spela online med vänner?", "Ja. Tryck på Online på startkortet och skicka länken. 2–8 personer får samma bokstav, ingen ser de andras ord förrän pennorna är nere och vem som helst kan stryka ett tveksamt svar. Hops tar tomma platser."],
        ["Finns det en daglig utmaning?", "Ja. Varje dag får alla samma bokstav och kategorier, med 90 sekunder att fylla i dem. Dina poäng hamnar på dagens topplista."],
      ],
    },
    yutnori: {
      intro:
        "Spela Yut Nori gratis online, det koreanska brädspelet som alla spelar på månnyåret (Seollal). Kasta fyra träpinnar, flytta dina fyra pjäser runt brädet med 29 punkter och få hem alla före de andra. Spela mot Hops på Lätt, Normal eller Svår, turas om 2–4 spelare på en enhet eller spela med vänner online.",
      howTo: [
        "Tryck på Kasta pinnarna. De platta sidorna som hamnar uppåt ger draget: Do 1, Gae 2, Geol 3, Yut 4 (alla fyra) och Mo 5 (ingen). Ligger bara den märkta pinnen platt upp är det Back-do: ett steg bakåt.",
        "Yut och Mo kastar igen, så en tur kan spara flera kast. Använd dem i vilken ordning du vill: välj kast och tryck på pjäsen. På mobilen visar första trycket var den landar och det andra flyttar.",
        "Landa på en motståndares pjäs för att skicka den till start och kasta igen. Landa på din egen för att stapla dem: sedan går de tillsammans.",
        "Stanna precis på ett hörn så tar den pjäsen genvägen genom mitten nästa gång. Passera starthörnet så är pjäsen hemma. Först med alla fyra pjäserna hemma vinner.",
      ],
      tips: [
        "Att stanna på första hörnet (5 punkter) är spelets bästa kast: diagonalen genom mitten kortar vägen från 20 punkter till 11.",
        "Staplar går fort men är riskabla: blir de utslagna åker alla pjäser i stapeln tillbaka.",
        "Spara Back-do till en pjäs strax efter start: ett steg bakåt ställer den på starthörnet, ett steg från hemma.",
        "Med flera sparade kast tar du det stora för att nå ett hörn och de små för att slå ut.",
      ],
      faq: [
        ["Hur många pjäser har varje spelare?", "Fyra. De väntar bredvid brädet tills ett kast tar in dem."],
        ["Vad är Back-do?", "När bara den märkta pinnen ligger platt upp: en pjäs går ett steg bakåt. Utan pjäs på brädet händer ingenting."],
        ["Kan jag spela med vänner?", "Ja. Upp till fyra spelare turas om på en enhet, eller online: bjud in vänner eller kör snabbmatch, så fyller Hops tomma platser."],
        ["Är det rättvist?", "Varje kast är slumpmässigt. Online kastar bordet pinnarna, så ingen kan välja sitt kast."],
      ],
    },
    shogi: {
      intro:
        "Spela shogi gratis online, japanskt schack. Varje sida har en kung, två guld- och två silvergeneraler, två springare, två lansar, ett torn, en löpare och nio bönder på ett bräde med 9 gånger 9 rutor. Det som gör shogi speciellt: pjäser du slår byter sida och kan sättas ut på brädet igen. Spela mot Hops på Lätt, Normal eller Svår, två spelare på en enhet eller med en vän online.",
      howTo: [
        "Välj Hops nivå och tryck på Spela. Du är sente (▲) och drar först nerifrån.",
        "Tryck på en av dina pjäser: gröna rutor visar vart den kan gå. Tryck på en för att flytta.",
        "Slagna pjäser hamnar på ditt ställ (komadai). På ditt drag trycker du på en och sedan på en tom ruta för att sätta ut den.",
        "När en pjäs går in i, inom eller ut ur de tre sista raderna får den befordras: brädet frågar. Bönder, lansar och springare som annars inte skulle ha något drag kvar måste befordras.",
        "Gör kungen schack matt för att vinna. Du får inte lämna kungen i schack, ha två obefordrade bönder på samma linje eller göra matt genom att sätta ut en bonde.",
      ],
      tips: [
        "Bygg en borg: flytta kungen åt sidan bakom guld och silver innan du anfaller.",
        "Torn och löpare är dina starkaste pjäser; befordrade blir de drake och drakhäst, som också går en ruta åt alla håll.",
        "En pjäs i handen är ofta värd mer än en på brädet: du sätter ut den precis där det gör ont.",
        "Använd Tips medan du lär dig: Hops visar ett bra drag och säger varför. Ta tillbaka ångrar ditt senaste drag.",
      ],
      faq: [
        ["Hur skiljer sig shogi från schack?", "Slagna pjäser kommer tillbaka som dina, de flesta befordras på de tre sista raderna och det finns ingen rockad eller patt: den som saknar lagligt drag har förlorat."],
        ["Vad gör en befordran?", "Bonde, lans, springare och silver går som guld när de befordrats. Tornet får ett diagonalsteg (drake) och löparen ett rakt steg (drakhäst). Guld och kung befordras aldrig."],
        ["Vad är nifu?", "Du får inte ha två egna obefordrade bönder på samma linje, så du kan inte sätta ut en bonde där du redan har en."],
        ["Vad händer om ställningen upprepas?", "Fyra gånger samma ställning är sennichite, remi, om inte ena sidan gav schack med varje drag: då förlorar den sidan."],
      ],
    },
    go: {
      intro:
        "Spela Go gratis online, det urgamla brädspelet om område. Två spelare lägger i tur och ordning svarta och vita stenar på skärningspunkterna; stenarna flyttas aldrig, men en grupp utan tomma punkter bredvid tas. Den som ringar in mest av brädet vinner. Spela på 9×9, 13×13 eller 19×19 mot Hops på Lätt, Normal eller Svår, två på en enhet eller med en vän online.",
      howTo: [
        "Välj brädets storlek och Hops nivå och tryck på Spela. Du har Svart och börjar.",
        "Tryck på en punkt för att lägga en sten (på mobilen visar första trycket stenen och det andra lägger den).",
        "De tomma punkterna bredvid en grupp är dess friheter. Fyller du den sista tas gruppen och stenarna hamnar som fångar i din skål.",
        "Du får inte lägga en sten utan friheter om den inte tar något, och inte ta tillbaka en ensam sten direkt (ko): spela någon annanstans först.",
        "När inget stort är kvar passar du. Två pass i rad avslutar spelet: område och fångar räknas, och Vit får 6,5 poäng komi för att den spelar sist.",
      ],
      tips: [
        "Börja i hörnen och sedan längs kanterna: där gör stenarna område billigast.",
        "Håll ihop dina grupper och ge var och en plats för två skilda ögon: en grupp med två ögon kan aldrig tas.",
        "Räkna friheterna innan du anfaller. Den som har flest vinner oftast kapplöpningen.",
        "Använd tipset medan du lär dig: Hops markerar en bra punkt och säger varför. Ångra tar tillbaka ditt senaste drag. Börja på 9×9.",
      ],
      faq: [
        ["Hur vinner man i Go?", "Med flest poäng på slutet: de tomma punkter dina stenar ringar in (område) plus stenarna du tagit. Vit lägger till 6,5 poäng komi, så det blir aldrig oavgjort."],
        ["Vad är ko?", "När en ensam sten tar en ensam sten och kunde tas tillbaka direkt måste den andra spela någon annanstans först. Så upprepas spelet inte i all evighet."],
        ["Vilken brädstorlek ska jag börja med?", "9×9 tar ungefär tio minuter och lär ut reglerna snabbt. 13×13 är nästa steg och 19×19 är det fulla turneringsbrädet."],
        ["Hur räknas döda stenar?", "När båda passar räknar GameLake brädet åt er: stenar som inte kan fly tas bort som fångar och deras punkter räknas som område. Slutskärmen visar båda sidornas område."],
      ],
    },
    janggi: {
      intro:
        "Spela Janggi gratis online, det koreanska schacket. Varje sida har en general i ett palats, två vakter, två elefanter, två hästar, två vagnar, två kanoner och fem soldater på ett bräde med 9 gånger 10 punkter. Fånga den andra generalen innan din faller. Spela mot Hops på Lätt, Normal eller Svår, två på en enhet eller online med en vän.",
      howTo: [
        "Välj Hops nivå och din uppställning (vilken sida hästar och elefanter börjar på) och tryck på Spela. Grön (Cho) börjar.",
        "Tryck på en av dina pjäser: prickar visar vart den kan gå och en ring markerar vad du kan slå. Tryck på en prick för att flytta.",
        "Generalen och vakterna stannar i palatset och går en punkt längs dess linjer, diagonaler också. Vagnen går rakt hur långt som helst. Kanonen måste hoppa över exakt en pjäs, aldrig en annan kanon.",
        "Hästen går en punkt rakt och en diagonalt, elefanten en rakt och två diagonalt. En pjäs i vägen blockerar dem. Soldater går framåt eller åt sidan.",
        "Schackmatt vinner. Om du inte står i schack får du passa. Står generalerna mot varandra på en öppen linje måste nästa drag bryta det, annars avgör poängen.",
      ],
      tips: [
        "Vagnarna är dina starkaste pjäser: öppna deras linjer tidigt och för in dem mot mitten.",
        "Kanonen behöver en skärm. Ha en pjäs framför den när du anfaller, och ta bort skärmen när en kanon siktar på dig.",
        "Håll koll på palatsets diagonaler: vagnar, kanoner och soldater bryter in där.",
        "Byt pjäser när du leder på poäng; röd (Han) börjar 1,5 poäng före eftersom den drar som tvåa.",
      ],
      faq: [
        ["Är Janggi samma sak som kinesiskt schack?", "De har en gemensam förfader och nästan samma pjäser, men Janggi har ingen flod, kanonen hoppar alltid, elefanterna går längre och generalen börjar mitt i palatset."],
        ["Vad är pjäserna värda?", "Vagn 13, kanon 7, häst 5, elefant 3, vakt 3, soldat 2. Röd får 1,5 extra för att dra som tvåa, så det blir aldrig oavgjort."],
        ["Kan jag passa?", "Ja, när du inte står i schack. Passar båda i rad avgör poängen."],
        ["Vad är bikjang?", "När de två generalerna står mot varandra på en linje utan något emellan. Den andra sidan måste bryta det med nästa drag, annars avgör poängen."],
      ],
    },
    lanternnight: {
      intro:
        "Spela Lantern Night gratis online: ett idle clicker-spel om kedjereaktioner, i en kanalstad i 3D på festnatten. Staden börjar mörk, med några papperslyktor på ett snöre och en stolplykta på kajen. Tryck på en lykta så tänder dess sken varje lykta inom räckhåll; de tänder sina grannar och lågan springer vidare. Varje tänd lykta ger ljus, och varje lykta i en kedja ger lite mer än den förra, så ett välvalt tryck är värt mer än hundra snabba. Lägg ljuset på fler lyktor, längre sken och lykttändare som fortsätter medan du är borta. Långa kedjor skickar upp himmelslyktor, och när himlen är full flyttar festen till en ny stad. Ingen nedladdning.",
      howTo: [
        "Tryck på Spela och sedan på en lykta. Dess sken tänder grannarna, och de tänder nästa: kedjans längd syns över staden.",
        "Öppna fliken Lyktor längst ner och köp papperslyktor. Varje lykta hamnar på snörena bredvid de andra, så kedjorna blir längre. Stolplyktor, broljus, flytlyktor, draklyktor och den stora lyktan öppnas när du samlar ljus.",
        "En tänd lykta brinner några sekunder, slocknar och kan tändas igen. En lykta som fortfarande lyser för lågan vidare men ger inget.",
        "Fliken Staden gör alla lyktor bättre: Längre sken når längre, Ljusare papper multiplicerar ljuset, Långsam låga håller dem tända längre och Festtrumman får långa kedjor att ge mer.",
        "Under Hjälpare anställer du lykttändare. De tänder en lykta med några sekunders mellanrum och jobbar vidare i halv fart i upp till åtta timmar medan du är borta.",
        "Kedjor på 40 lyktor eller fler skickar upp en himmelslykta och ger en fjärdedel mer. När himlen är full trycker du på Nästa fest och väljer nästa stad.",
      ],
      tips: [
        "Om två grupper av lyktor inte hänger ihop gör ett steg Längre sken ofta en enda stor kedja av dem.",
        "Vänta tills lyktorna slocknar innan du trycker igen: en tänd grupp ger inget.",
        "Anställ en lykttändare tidigt: redan en håller staden igång.",
        "Draklyktor når tre gånger så långt och för kedjan till andra stranden.",
        "Fastnat? Tryck på Hops: Teach me ringar in lyktan som startar den längsta kedjan eller köpet som betalar sig snabbast.",
      ],
      faq: [
        ["Vad är ett idle clicker-spel?", "Ett spel där du börjar med att trycka och sedan lägger det du tjänar på saker som tjänar av sig själva, så att det går vidare medan du är borta. I Lantern Night är valutan ljus."],
        ["Hur fungerar kedjor?", "Varje lykta har ett räckhåll. En tänd lykta tänder varje mörk lykta inom räckhåll, en efter en, och varje ger lite mer än den förra."],
        ["Vad behåller jag när festen flyttar?", "En bestående bonus på 50 % ljus för varje klar fest, lyktboken och dina rekord. Ljus, lyktor och uppgraderingar börjar om i en stad med en ny planlösning."],
        ["Vad är lyktboken?", "Kedjor på 20 lyktor eller fler hittar ibland ett lyktmönster. Det finns 30, och varje ger 3 % mer ljus för alltid."],
        ["Fortsätter det när jag stänger spelet?", "Ja, om du har lykttändare: de tänder lyktor i halv fart i upp till åtta timmar (längre med Lång natt)."],
        ["Kan jag spela mot en vän?", "Ja. Utmana en vän ger er samma stad i tre minuter; den som samlar mest ljus vinner."],
      ],
    },
    candycounter: {
      intro:
        "Spela Candy Counter gratis online: ett idle clicker-spel i en godisbutik. Du börjar med ett hörnstånd och en tom disk. Tryck på disken för att dra socker, lägg det på godismaskiner som gör socker av sig själva och låt ståndet växa till godisbod, godisbutik, konditori och till sist ett godispalats. Varje maskin har sin egen smak, och två maskiner bredvid varandra gör en blandning: jordgubb bredvid citron blir rosa lemonad, choklad bredvid mint blir mintchoklad. Dra maskinerna längs disken för att hitta alla 21 blandningar, servera beställningar, starta rusningstiden och öppna sedan en butik i en större stad, med sockerstjärnor som stannar för gott. Ingen nedladdning, och maskinerna jobbar vidare medan du är borta.",
      howTo: [
        "Tryck på Spela och tryck på disken: varje tryck drar socker. Mellanslag eller Enter på ett tangentbord gör samma sak.",
        "Öppna fliken Maskiner längst ner och köp kolakroken. Den gör socker varje sekund. Att köpa den igen höjer dess nivå; var 25:e nivå fördubblas den.",
        "Varje steg av butiken har plats för fler maskiner: två vid ståndet, fyra i godisboden, fem i godisbutiken och sju i konditoriet.",
        "Maskiner bredvid varandra gör en blandning och båda gör mer. Dra en maskin åt vänster eller höger för att byta grannar. Etiketterna på disken visar varje blandning och hur mycket den mångdubblar.",
        "Första gången två smaker står bredvid varandra hamnar blandningen i receptboken: +4 % socker för gott, i varje butik du öppnar.",
        "Då och då vill en kund ha en blandning. Ställ de två smakerna bredvid varandra och tryck på Servera innan stapeln tar slut.",
        "Rusningstiden fylls medan du spelar. Starta den för fem gånger så mycket socker i 30 sekunder. I godispalatset kan du öppna en butik i en större stad och få sockerstjärnor (+50 % socker var, för gott).",
      ],
      tips: [
        "Ställ din största maskin mellan de två smaker som passar den bäst: varje maskin räknar blandningarna på båda sidor.",
        "Chokladapelsin och mintchoklad är de starkaste blandningarna. Vanilj passar till nästan allt.",
        "Prova nya par tidigt. Varje blandning i receptboken ger +4 % socker för gott, även om du flyttar isär maskinerna sedan.",
        "Spara rusningstiden till precis efter ett stort köp, när maskinerna gör mest.",
        "Beställningar betalar bra: när en kommer, flytta en maskin, servera och ställ tillbaka den om du vill.",
        "Fastnat? Tryck på Hops: Teach me visar vilken maskin du ska flytta och vart, vilken beställning du kan servera eller vilket köp som betalar sig snabbast.",
      ],
      faq: [
        ["Vad är ett idle clicker-spel?", "Ett spel där du börjar med att trycka och sedan lägger det du tjänar på saker som fortsätter tjäna av sig själva, så det rullar vidare även när du är borta. I Candy Counter är sockret pengarna och det du bygger är en godisbutik."],
        ["Hur fungerar blandningar?", "Varje maskin har en smak. Två maskiner bredvid varandra på disken gör en blandning, och båda gör mer: från ×1,25 för en mild blandning upp till ×2 för chokladapelsin eller mintchoklad. En maskin i mitten räknar blandningarna på båda sidor."],
        ["Hur många blandningar finns det?", "21: alla par av de sju smakerna (jordgubb, citron, apelsin, blåbär, vanilj, choklad och pepparmint). Receptboken visar de du har hittat."],
        ["Vad behåller jag när jag öppnar en ny butik?", "Sockerstjärnorna, receptboken och butiksförbättringarna. Socker och maskiner börjar om, och den nya butiken växer snabbare."],
        ["Fortsätter spelet när jag stänger det?", "Ja. När du kommer tillbaka har maskinerna gjort socker i halv fart i upp till åtta timmar (längre med Sockersäckar)."],
        ["Var sparas mina framsteg?", "I den här webbläsaren med några sekunders mellanrum, och på ditt GameLake-konto om du har ett, så att du kan fortsätta på en annan enhet."],
        ["Är spelet likadant för alla?", "Ja. Priser, beställningar och rusningstid följer fasta regler; inget ändras efter hur mycket eller hur ofta du spelar."],
      ],
    },
    starseed: {
      intro:
        "Spela Starseed gratis: ett idle clicker-spel i ett verklighetstroget stjärnsystem i 3D. Du börjar som en liten röd dvärg. Tryck var som helst så drar din stjärna till sig stjärnstoft; lägg det på världar som utvinner stoft själva och se din stjärna växa till gul stjärna, vit stjärna och blå jätte. Dra världarnas banor i resonans så att de mångdubblar varandra, tryck på stjärnan när de står på rad för en ×10-eruption, fånga kometer för boostar och bli en supernova för att börja om med en större stjärna och stjärnfrön som finns kvar för alltid. Planeterna har riktiga kartor över Mars, jorden, Saturnus, Jupiter och Neptunus. Ingen nedladdning, och dina världar fortsätter arbeta medan du är borta.",
      howTo: [
        "Tryck på Spela och tryck var som helst i systemet: varje tryck drar stjärnstoft till din stjärna. Mellanslag eller Enter på ett tangentbord gör samma sak.",
        "Öppna fliken Världar i raden längst ner och köp en klippvärld. Den utvinner stjärnstoft varje sekund. Isvärldar, ringvärldar, fjärran världar, havsvärldar och gasjättar öppnas när stjärnan växer. En måne dubblar världen den kretsar kring.",
        "Dra en värld inåt eller utåt. När två grannbanor låser sig i 2 : 1 eller 3 : 2 blir banan guldfärgad och allt du skapar mångdubblas. Panelen Resonans visar varje par.",
        "Stämda världar ställer sig på rad var 90:e sekund. Tryck på stjärnan precis då för en ×10-eruption (×3 om du är lite för tidig eller sen).",
        "Tryck på kometer när de korsar systemet: varje komet ger en rejäl mängd stjärnstoft och ibland en boost.",
        "Fliken Stjärna förbättrar själva stjärnan: större tryck, en korona som trycker åt dig, fler kometer, starkare resonans och längre tid borta.",
        "Vid 500B massa kan din blå jätte bli en supernova. Du får stjärnfrön (+50 % stoft vardera, för alltid) och börjar ett nytt, snabbare system.",
      ],
      tips: [
        "Stäm tidigt. Två världar i 2 : 1 gör redan allt 1,5 gånger starkare, och varje nytt par mångdubblar igen.",
        "Alla par får inte plats i 2 : 1: systemet har begränsat utrymme. Blandar du 2 : 1 och 3 : 2 får alla sex världar plats stämda.",
        "Håll koll på linjeringsklockan uppe till höger och ha fingret redo: en perfekt eruption tiodubblar allt i 15 sekunder.",
        "Månar är billiga för vad de gör. Köp en så fort en värld står för en stor del av din avkastning.",
        "Spara boostarna till ett bra läge: en Soleruption direkt efter ett stort köp, Banlås medan du flyttar om världar.",
        "Att vänta lite efter 500B ger fler frön. Fler frön gör nästa system mycket snabbare.",
        "Vet du inte vad du ska göra? Tryck på Hops: Lär mig visar kometen att fånga, banan att dra eller köpet som betalar sig snabbast.",
      ],
      faq: [
        ["Vad är ett idle clicker-spel?", "Ett spel där du börjar med att trycka och sedan lägger det du tjänar på saker som fortsätter tjäna av sig själva, så att det rullar på medan du är borta. I Starseed är pengarna stjärnstoft och det du bygger är ett stjärnsystem."],
        ["Vad är banresonans?", "I riktiga system kretsar grannplaneter ofta i enkla förhållanden, som Neptunus och Pluto i 3 : 2. I Starseed mångdubblar två världar vars banor låser sig i 2 : 1 eller 3 : 2 allt ditt stjärnstoft."],
        ["Vad behåller jag efter en supernova?", "Dina stjärnfrön, livet som dina havsvärldar hittat, dina boostar och dina stjärnuppgraderingar. Världar och stoft börjar om, och det nya systemet växer snabbare."],
        ["Fortsätter spelet när jag stänger det?", "Ja. När du kommer tillbaka har dina världar utvunnit i halv fart i upp till åtta timmar (längre med Lång natt)."],
        ["Är planeterna riktiga?", "Jorden är det: den använder NASA:s kartor Blue Marble och Black Marble, upplysta av din egen stjärna. De andra världarna är gjorda för GameLake, efter Mars, Saturnus, Jupiter, Neptunus, en isig dvärgplanet och månen."],
        ["Var sparas mina framsteg?", "I den här webbläsaren med några sekunders mellanrum, och på ditt GameLake-konto om du har ett, så att du kan fortsätta på en annan enhet."],
        ["Är spelet likadant för alla?", "Ja. Priser, kometer och linjeringar följer fasta regler; inget ändras beroende på hur mycket eller hur ofta du spelar."],
      ],
    },
    puddle: {
      intro:
        "Spela Från Pöl till Hav gratis online: ett idle-klickspel i en verklighetstrogen 3D-dal. Tryck på regnmolnet så regnar det på en liten pöl, lägg dropparna på duggregn, bäckar, floder och vattenfall som regnar av sig själva, och se vattnet bli en damm, en sjö, en stor sjö och till sist ett hav. Varje droppe stannar i dalen, så att spendera gör aldrig vattnet mindre, och kameran drar sig längre bakåt varje gång det växer. Ingen nedladdning, och dalen fortsätter regna medan du är borta.",
      howTo: [
        "Tryck på Spela och tryck på molnet (eller var som helst i dalen). Varje tryck regnar droppar; på tangentbordet fungerar mellanslag eller Enter också.",
        "Köp regn som faller av sig självt under fliken Regn: först duggregn och dagg, sedan bäckar, källor, floder, vattenfall, glaciärer, monsuner och tidvatten när vattnet växer.",
        "Låt även molnet växa: varje nivå gör varje tryck starkare.",
        "Köp saker till dalen under fliken Dal: stenar, vass, en brygga, ankor, en roddbåt och mer. Allt syns i dalen och gör allt regn starkare.",
        "När stormknappen är laddad, tryck på den (eller S) för 30 sekunder med fem gånger så mycket regn.",
        "Stegen till vänster visar pöl, damm, sjö, stor sjö och hav. Zooma med + och −, mushjulet eller två fingrar och dra för att vrida dalen.",
      ],
      tips: [
        "Köp tidigt och ofta: regn som faller av sig självt får vattnet att växa även när du inte trycker.",
        "Saker till dalen multiplicerar allt och är ofta bättre än en nivå regn till.",
        "Tryck mycket de första minuterna: i början kommer nästan allt regn från dina tryck.",
        "Spara stormen till precis efter ett stort regnköp: den multiplicerar allt.",
        "Tryck ofta för att fylla dalens bok: varje fynd ger 3 % mer regn.",
        "Vet du inte vad du ska köpa? Tryck på Hops: Lär mig lyser upp köpet som lönar sig snabbast.",
        "Kom tillbaka senare: medan du är borta regnar det med halv kraft i upp till åtta timmar.",
      ],
      faq: [
        ["Vad är ett idle-klickspel?", "Ett spel där du först trycker och sedan lägger det du tjänar på saker som fortsätter tjäna av sig själva, så att spelet går vidare även när du inte är där. Här är pengarna regndroppar och du bygger en sjö."],
        ["Blir sjön mindre när jag spenderar droppar?", "Nej. Vattnet växer med alla droppar du någonsin samlat; dropparna du har avgör bara vad du kan köpa."],
        ["Fortsätter det när jag stänger spelet?", "Ja. När du kommer tillbaka har det regnat med halv kraft i upp till åtta timmar."],
        ["Vad är dalens bok?", "En samling av 28 fynd: fåglar, fiskar, växter, djur och konstiga saker. De dyker upp när du trycker och varje fynd gör regnet 3 % starkare."],
      ],
    },
    maze: {
      intro:
        "Spela labyrint gratis online: bär lyktan genom en häcklabyrint i natten, från stenlyktan i ena hörnet till den lysande måneporten i det andra. Varje labyrint har exakt en väg ut. Välj Lätt, Normal eller Svår (en mörk natt där bara din lykta lyser), testa dagens labyrint eller tävla mot en vän i samma labyrint.",
      howTo: [
        "Välj en storlek på startkortet och tryck på Spela.",
        "Dra fingret eller musen längs gångarna. Lyktan följer gången under fingret och går aldrig genom en häck. Med tangentbordet glider en piltangent dig till nästa korsning.",
        "Hitta måneporten i andra hörnet. Klockan startar vid ditt första steg och stannar vid porten.",
        "I vissa återvändsgränder väntar eldflugor. Fånga hälften för en andra stjärna och alla för den tredje.",
      ],
      tips: [
        "Titta innan du går: följ en gång med blicken och se om den når porten.",
        "Hamnar du i en återvändsgränd, gå tillbaka till den senaste korsningen. Ljusspåret blir kortare när du går tillbaka, så du ser alltid var du kom ifrån.",
        "På Svår är natten mörk. Gå i korta steg och håll koll på kanten av lyktans ljus för att se öppningar.",
        "Fast? Lär mig lyser upp nästa steg mot utgången, men den omgången hamnar inte på topplistan.",
      ],
      faq: [
        ["Finns det alltid en väg ut?", "Ja. Varje labyrint görs så att det finns exakt en väg mellan två platser, så det finns alltid en väg från starten till porten."],
        ["Är dagens labyrint likadan för alla?", "Ja. Alla får samma Normala labyrint varje dag, med ett försök. Din tid hamnar på dagens topplista."],
        ["Vad gör eldflugorna?", "De är frivilliga. Att komma ut ger en stjärna, hälften av eldflugorna en andra och alla en tredje. Topplistorna räknar bara din tid."],
        ["Kan jag spela mot en vän?", "Ja. Utmana en vän online: ni får samma labyrint i samma stund, och den som når måneporten först vinner."],
      ],
    },
    typing: {
      intro:
        "Träna skrivning gratis: skriv raden på papperet så snabbt och exakt du kan och se din fart i ord per minut och din träffsäkerhet. Välj tangenternas platser, vanliga ord, korta meningar eller långa texter, och prova dagens utmaning: fem meningar, samma för alla.",
      howTo: [
        "Välj en sorts övning på startkortet och tryck på Spela.",
        "Skriv raden från papperet i rutan under. Tiden startar vid första tangenten.",
        "Rätt bokstäver blir gröna, fel blir röda. Du kan rätta med backsteg, men felet räknas mot träffsäkerheten.",
        "När en rad är klar kommer nästa. På slutet ser du fart, träffsäkerhet, tid och de bokstäver du missade oftast.",
      ],
      tips: [
        "Lägg pekfingrarna på F och J; de små upphöjningarna på de tangenterna hjälper dig hitta dem utan att titta.",
        "Titta på skärmen, inte på tangentbordet. På datorn tänder kartan under papperet nästa tangent och fingret som ska trycka.",
        "Sakta ner tills du nästan inte gör fel. Träffsäkerhet bygger vanorna som gör dig snabb.",
        "Tittar du på tangentbordet när du skriver, börja med Tangenternas platser.",
      ],
      faq: [
        ["Vad är en bra skrivhastighet?", "Runt 40 ord per minut är genomsnittet. 60 eller mer är snabbt, och många proffs når 70 till 90."],
        ["Hur räknas farten?", "Varje rätt tangenttryck räknas, och 5 tryck blir ett ord. Fel som blir kvar på en rad räknas inte in i farten."],
        ["Fungerar det på mobilen?", "Ja. Mobilens eget tangentbord skriver i rutan. Tangentbordskartan visas bara på dator, och Tangenternas platser kräver ett riktigt tangentbord."],
        ["Kan jag tävla mot en kompis?", "Ja. Utmana en kompis online: ni skriver samma tre meningar och den som blir klar först vinner."],
      ],
    },
    fruitmerge: {
      intro:
        "Spela vattenmelonspelet gratis online: släpp frukt i lådan och när två likadana nuddar slås de ihop till en större, från körsbär hela vägen till vattenmelon. Håll frukten under det röda strecket så länge du kan.",
      howTo: [
        "Flytta över lådan och tryck (eller tryck på mellanslag) för att släppa frukten.",
        "Två likadana frukter som nuddar blir nästa frukt.",
        "Större frukter ger fler poäng; vattenmelonen är störst.",
        "Spelet tar slut när frukt ligger kvar ovanför det röda strecket.",
      ],
      tips: [
        "Håll stora frukter i botten och längs kanterna, små i mitten.",
        "Titta på nästa frukt (i korgen) innan du släpper.",
        "Släpp små frukter bredvid sin tvilling så slås de ihop direkt.",
        "Tryck på Hops för Lär mig: han visar ett bra ställe för frukten du håller i.",
      ],
      faq: [
        ["Hur får man en vattenmelon?", "Genom att slå ihop två meloner. Varje frukt slås ihop med sin tvilling till nästa: körsbär, jordgubbe, vindruva, citron, apelsin, äpple, päron, persika, ananas, melon, vattenmelon."],
        ["Är det vattenmelonspelet?", "Ja, det spelas som det kända fruktsammanslagningsspelet: släpp, slå ihop och nå vattenmelonen."],
        ["När tar spelet slut?", "När en frukt ligger två sekunder ovanför det röda strecket."],
        ["Finns det ett dagens spel?", "Ja. Dagens låda ger alla samma frukt i samma ordning, med ett försök per dag."],
        ["Vad betyder suika?", "Suika betyder vattenmelon på japanska, därför heter det ursprungliga fruktspelet Suika Game. Vattenmelonspelet spelas likadant: slå ihop frukt ända till vattenmelonen."],
        ["Väljer spelet frukt för att jag ska förlora?", "Nej. Frukten kommer i en fast slumpad ordning som aldrig tittar på din låda: en bra omgång beror på var du släpper."],
      ],
    },
    lingle: {
      intro: "Spela Endless Lingle gratis: gissa ett ord med fem bokstäver på sex försök, sedan nästa och nästa, tills du missar ett. Klarar du ordet tidigt följer försöken som blir över med till nästa ord. Skapat av Bastiaan Burghardt.",
      howTo: [
        "Skriv ett riktigt ord med fem bokstäver och tryck på Enter. Grön: rätt plats. Guld (med en prick): finns i ordet, men på annan plats. Grå: finns inte.",
        "Hitta ordet på sex försök så dyker nästa ord upp precis under. Brädet sparar alla ord du har klarat.",
        "Blir försök över följer upp till tre med till nästa ord. De syns som streckade rader och som +1, +2 eller +3 i räknaren.",
        "Rundan tar slut på det första ordet du inte hittar. Poängen är hur många ord du klarade i rad.",
      ],
      tips: [
        "Att klara ordet på tre eller fyra försök lönar sig dubbelt: du får poäng tidigare och sparar försök till ett svårt ord.",
        "Börja med ett ord med fem olika vanliga bokstäver och prova fem nya bokstäver i andra försöket.",
        "Fast? «Lär mig» visar ett ord som passar alla ledtrådar; rundan räknas då som övning.",
      ],
      faq: [
        ["Är Endless Lingle gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning."],
        ["Vem gjorde Endless Lingle?", "Bastiaan Burghardt, en fristående skapare från Nederländerna. Originalet finns på endlesslingle.com."],
        ["Hur fungerar bonusförsök?", "Klarar du ett ord före sjätte försöket följer de oanvända försöken med till nästa ord, upp till tre."],
      ],
    },
    wordguess: {
      intro:
        "Spela Gissa ordet gratis i webbläsaren: hitta det dolda ordet på fem bokstäver på 6 försök, med färgledtrådar efter varje gissning. Ett nytt dagligt ord varje dag, plus obegränsat med övningsspel från Lätt till Svår.",
      howTo: [
        "Skriv ett riktigt ord på fem bokstäver med tangentbordet på skärmen (eller datorns tangentbord) och tryck på Enter.",
        "Varje ruta byter färg: grön betyder att bokstaven står på rätt plats, gul (med en liten prick) betyder att den finns i ordet men på en annan plats, och grå betyder att den inte finns i ordet alls.",
        "Använd ledtrådarna till nästa gissning. Du har 6 försök på dig att hitta ordet.",
        "Dubbla bokstäver räknas var för sig: om ordet har ett A och du gissar två, lyser bara ett A upp.",
        "Dagens ord är detsamma för alla och byts varje dag. Lätt, Medel och Svår är övningsspel som du kan spela om hur många gånger du vill. På Svår måste du använda alla ledtrådar du har hittat.",
      ],
      tips: [
        "Börja med ett ord med fem olika vanliga bokstäver, till exempel STORA, LISTA eller KRONA.",
        "På andra gissningen kan du prova fem nya bokstäver i stället för att återanvända dem som blev grå.",
        "Kom ihåg att bokstäver kan upprepas. Om du kört fast kan ett ord som KALLA eller MATTA vara svaret.",
        "Kört fast? Tryck på Lär mig (Lätt och Medel) så förklarar Hops vad du redan vet och föreslår ett ord som passar alla ledtrådar.",
      ],
      faq: [
        ["Är Gissa ordet gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["När byts dagens ord?", "Vid midnatt, enligt din lokala tid. Alla som spelar på samma språk får samma dagliga ord, så du kan jämföra resultat med vänner med knappen Dela."],
        ["Vad betyder färgerna?", "Grön: rätt bokstav på rätt plats. Gul med prick: bokstaven finns i ordet men på en annan plats. Grå: bokstaven finns inte i ordet."],
        ["Vilket är det bästa första ordet?", "Ett ord med fem olika vanliga bokstäver, som STORA, LISTA eller KRONA, ger dig mest information. Undvik att upprepa en bokstav på första gissningen."],
        ["Kan jag spela fler än ett ord per dag?", "Ja. Dagens ord kommer en gång per dag, men Lätt, Medel och Svår ger dig ett nytt övningsord så ofta du vill."],
      ],
    },
    battleship: {
      intro:
        "Spela Sänka skepp gratis i webbläsaren mot sköldpaddan Hops: göm dina träbåtar på sjökortet och skjut sedan på tur tills en flotta är sänkt. Det klassiska sjöslagsspelet, gjort för mobilen. Du kan också spela Sänka skepp online med en vän: skicka en länk så hänger de på från valfri mobil eller dator.",
      howTo: [
        "Du och Hops gömmer fem båtar var på ett sjökort på 10×10 rutor: längderna är 5, 4, 3, 3 och 2. Båtarna ligger aldrig intill varandra.",
        "Blanda om dina båtar tills du är nöjd med placeringen och tryck sedan på Starta slaget.",
        "Tryck på en ruta i Hops vatten för att skjuta. En orange markering betyder träff, en vit ring betyder bom.",
        "Vid träff (eller när du sänker en båt) får du skjuta igen. Efter en bom är det Hops tur att skjuta på ditt vatten.",
        "Sänk alla Hops båtar innan han sänker dina för att vinna. Lätt, Medel och Svår avgör hur smart Hops siktar.",
      ],
      tips: [
        "Börja med ett schackrutemönster: varje båt är minst två rutor lång, så du behöver bara skjuta på var och varannan ruta för att hitta dem.",
        "Efter en träff skjuter du på de fyra rutorna runt om, och följer sedan linjen när du hittat en andra träff.",
        "Båtarna ligger aldrig intill varandra, så rutorna runt en sänkt båt är tomma. Slösa inga skott där.",
        "Sent i spelet kan du fundera på var den största båten som är kvar skulle få plats och sikta dit.",
        "Om du vill spela mot en vän online öppnar du fliken Online, väljer Spela mot en vän och skickar länken. Spelet startar så fort de öppnar den: ni placerar era båtar samtidigt och trycker på Klar!, och sedan har varje skott 30 sekunder på sig. Snabbmatch parar ihop dig med nästa person som letar efter en match, och om ingen dyker upp inom 20 sekunder tar Hops platsen.",
      ],
      faq: [
        ["Är Sänka skepp gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Hur smart är Hops?", "På Lätt skjuter Hops på måfå men gör slut på båtar han träffar. På Medel jagar han enligt ett mönster. På Svår räknar han ut var dina båtar troligast ligger."],
        ["Är det här samma sak som Battleship?", "Det är det klassiska sjöslagsspelet som många känner som Battleship, fast spelat på ett sjökort med leksaksbåtar."],
        ["Kan jag spela Sänka skepp online med en vän?", "Ja. Välj Online, sedan Spela mot en vän, och skicka länken i ett meddelande eller en chatt. Din vän trycker på den och spelet startar på deras mobil eller dator. Med Snabbmatch får du en slumpad motståndare i stället, och dina vinster mot andra hamnar på topplistan Online."],
        ["Behöver vi ett konto för att spela online?", "Nej. Det är gratis och du behöver inte registrera dig: GameLake ger varje spelare ett gästnamn automatiskt. Det finns ingen öppen chatt, bara några trevliga emojis. Du kan skapa ett konto senare för att behålla dina framsteg på en annan enhet."],
      ],
    },
    "2048": {
      intro:
        "Spela 2048 gratis i webbläsaren: skjut brickorna, slå ihop lika tal och bygg dig upp till den gyllene 2048-brickan. Lätt att lära sig, svårt att sluta spela och som gjort för att svepa på mobilen.",
      howTo: [
        "Svep uppåt, nedåt, åt vänster eller åt höger (eller använd piltangenterna) för att skjuta alla brickor på brädet så långt det går.",
        "När två brickor med samma tal möts slås de ihop till en bricka med dubbelt värde: 2 och 2 blir 4, 4 och 4 blir 8, och så vidare.",
        "Efter varje drag dyker det upp en ny 2:a (ibland en 4:a) i en tom ruta.",
        "Nå 2048-brickan för att vinna, och fortsätt sedan om du vill ha högre poäng. Spelet är slut när brädet är fullt och inget går att slå ihop.",
        "Lätt har en rymligare 5×5-bräda och Medel den klassiska 4×4. Båda låter dig ångra senaste draget. Svår och Dagens pussel är 4×4 utan ångra.",
      ],
      tips: [
        "Välj ett hörn och behåll din största bricka där. De flesta bra spel byggs upp mot ett och samma hörn.",
        "Håll dig mest till två riktningar (till exempel nedåt och åt vänster) och använd en tredje bara när du måste.",
        "Se till att raden bredvid den stora brickan är full och i ordning, så att sammanslagningarna rullar vidare mot hörnet.",
        "Jaga inte små sammanslagningar mitt på brädet. De sprider ut brickorna och fyller upp utrymmet.",
      ],
      faq: [
        ["Är 2048 gratis att spela?", "Ja. Spela 2048 gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan registrering."],
        ["Vad händer när jag har nått 2048?", "Då har du vunnit! Du kan fortsätta och bygga 4096 och högre för att pressa upp poängen."],
        ["Finns det ett dagligt 2048?", "Ja. I Dagens pussel får alla samma nya brickor på samma platser, så poängen på den dagliga topplistan blir en rättvis tävling."],
        ["Kan jag ångra ett drag?", "På Lätt och Medel kan du ångra ditt senaste drag. Svår och Dagens pussel har ingen ångra-knapp."],
      ],
    },
    nonograms: {
      intro:
        "Spela Nonogram gratis online: använd sifferledtrådarna för att räkna ut vilka rutor som ska fyllas i och måla fram en dold bild, från en liten groda till en fyr. Varje pussel går att lösa med ren logik, utan att gissa, med Lätt, Medel, Svår och en bild varje dag.",
      howTo: [
        "Siffrorna vid sidan av varje rad och ovanför varje kolumn visar i ordning hur långa block av ifyllda rutor det finns på raden. ”3 1” betyder ett block om 3, minst en lucka och sedan ett block om 1.",
        "Tryck på en ruta för att fylla i den, eller dra längs en rad eller kolumn för att fylla i flera på en gång.",
        "Byt till ✕ (eller håll in) för att markera rutor som du vet är tomma. Kryssen hjälper dig se var blocken fortfarande kan ligga.",
        "När varje rad och kolumn stämmer med sina siffror dyker den dolda bilden upp i färg.",
        "Lätt (5×5 till 8×8) och Medel (10×10) visar fel direkt. Medel och Dagens pussel ger dig tre liv. Svår (15×15) kontrollerar ingenting förrän bilden är rätt.",
      ],
      tips: [
        "Börja med de stora siffrorna. På en rad med 10 rutor måste en 7:a täcka de 4 mittersta rutorna oavsett var den börjar: räkna från båda ändarna och fyll i det som överlappar.",
        "Leta efter rader som är exakt fulla: på 10 rutor blir ”4 5” plus en lucka precis 10, så hela raden är given.",
        "När alla block på en rad är ritade kan du kryssa över resten. Auto ✕ kan göra det åt dig.",
        "Kryssa rutor som inget block kan nå, och rutorna på båda sidor om ett block som redan är färdigt.",
        "Växla mellan rader och kolumner: varje ruta du fyller i eller kryssar ger dig ny information åt andra hållet.",
        "Kört fast? Tryck på Lär mig så visar Hops nästa ruta du kan räkna ut och berättar vilket knep du ska använda.",
      ],
      faq: [
        ["Vad är ett nonogram?", "Ett nonogram är ett logikpussel med bilder. Sifferledtrådar vid varje rad och kolumn berättar hur många rutor i rad som är ifyllda, och när du löser alla dyker en pixelbild fram. De kallas också hanjie, griddlers, picross eller måla efter siffror."],
        ["Hur löser man ett nonogram?", "Börja med de största siffrorna och fyll i de rutor som alltid täcks oavsett var blocket ligger (överlappet). Kryssa rutor som inte kan fyllas och växla sedan mellan rader och kolumner, så att du kan använda det du hittat för att fylla i mer."],
        ["Måste man gissa i nonogram?", "Inte här. Varje nonogram på GameLake har kontrollerats av en lösare så att det har en enda lösning som du kan nå en rad i taget, så du behöver aldrig gissa."],
        ["Vad betyder en 0 i ett nonogram?", "En 0 betyder att raden eller kolumnen inte har några ifyllda rutor alls, så du kan kryssa över varenda ruta i den."],
        ["Är Nonogram gratis att spela?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto. Det kommer en ny bild i Dagens pussel varje dag."],
      ],
    },
    blockpuzzle: {
      intro:
        "Spela Blockpussel gratis i webbläsaren: dra block av färgat glas till ett 9×9-blyglasfönster, fyll rader, kolumner och 3×3-rutor för att rensa dem och kedja ihop kombon för hög poäng. Ingen nedladdning, gjort för mobilen, med ett nytt Dagens pussel varje dag. Gillar du Block Blast är det samma roliga fyll-och-rensa-spel, fast gratis i webbläsaren.",
      howTo: [
        "Du får tre bitar åt gången. Dra en bit till brädet och släpp där skuggan visar att den hamnar.",
        "Fyll en hel rad, en hel kolumn eller en av de nio 3×3-rutorna, så försvinner blocken och du får plats igen.",
        "Rensa flera linjer med en enda bit för en kombo, och fortsätt rensa drag efter drag för en svitbonus.",
        "När alla tre bitarna är placerade får du tre nya. Bitarna går inte att rotera.",
        "Spelet är slut när ingen av dina bitar får plats någonstans. Lätt ger mindre bitar och en ångra, Svår ger krångligare former. Dagens pussel ger alla samma bitar.",
      ],
      tips: [
        "Håll mitten av brädet fri: stora bitar som stapeln med fem block och det stora hörnet behöver plats.",
        "Titta på alla tre bitarna innan du placerar, och lägg den största först medan den fortfarande får plats.",
        "Bygg längs kanterna och i hörnen, och undvik att lämna enstaka tomma rutor som bara en bit med ett block kan fylla.",
        "Förbered två linjer som rensas samtidigt för en kombo, i stället för att rensa en linje i taget.",
        "Vet du inte vad du ska göra? Tryck på Lär mig, så visar Hops en bra plats och förklarar varför.",
      ],
      faq: [
        ["Är Blockpussel gratis?", "Ja. Spela Blockpussel gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan registrering."],
        ["Hur får man poäng i Blockpussel?", "Varje block du placerar ger en poäng. Rensar du en linje får du 20, två på en gång ger 50, tre på en gång ger 90, och en svit av rensande drag multiplicerar poängen upp till fyra gånger."],
        ["När tar spelet slut?", "När ingen av de tre bitarna i din hållare får plats någonstans på brädet. Att spara plats för stora bitar är nyckeln till långa spel."],
        ["Kan man rotera blocken?", "Nej. Precis som i det klassiska blockpusslet behåller bitarna sin form, så du måste planera var var och en ska sitta."],
        ["Finns det ett dagligt Blockpussel?", "Ja. I Dagens pussel får alla samma bitar i samma ordning, så ni kan jämföra poäng på lika villkor. Nå målpoängen för att behålla din dagliga svit."],
        ["Delar spelet ut dåliga bitar med flit?", "Nej. Bitarna kommer bara från fröet och svårighetsgradens fasta blandning, samma för alla. Spelet tittar aldrig på hur du spelar för att göra det svårare; det kollar bara brädet så att du aldrig får en omgång där ingenting får plats. Det är bara din skicklighet som avgör."],
      ],
    },
    mahjong: {
      intro:
        "Gratis Mahjong i webbläsaren, brickpusslet där du matchar par, i GameLakes stil Porslin och pion: de klassiska tecknen, cirklarna och bambun målade som blåvitt porslin, i ett lugnt tehus. Varje bräde är byggt så att det går att rensa.",
      howTo: [
        "Rensa brädet genom att matcha par av identiska brickor.",
        "Du kan bara välja en fri bricka: en som inte har något ovanpå sig och som har vänster eller höger sida öppen.",
        "Tryck på en fri bricka och sedan på dess tvilling, så försvinner båda. Alla blommor matchar varandra, och alla årstider matchar varandra.",
        "Lätt har 72 brickor och gråar ut de brickor du inte kan välja än. Medel har 108 brickor och Svår 144, utan utgråning.",
        "Kört fast utan fler par? Blanda lägger om de återstående brickorna till ett bräde som fortfarande går att klara.",
      ],
      tips: [
        "Börja uppifrån och med de långa raderna; brickor mitt i en rad förblir blockerade längst.",
        "Ser du tre eller fyra lika brickor som är fria, tänk efter innan du väljer: ta paret som frigör flest nya brickor.",
        "Rensa inte de enkla paren vid kanterna för tidigt om de inte står i vägen för något.",
        "Matchar du par snabbt efter varandra får du en kombo som ger extra poäng.",
      ],
      faq: [
        ["Går alla Mahjong-bräden att klara?", "Ja. Varje bräde skapas genom att ett helt spel spelas baklänges, så det finns alltid ett sätt att rensa det. Blanda gör att det fortsätter att stämma."],
        ["Vilka brickor kan jag matcha?", "Identiska brickor, som två cirkel 5. De fyra blommorna matchar alla varandra, och det gör de fyra årstiderna också."],
        ["Är det här Mahjong-spelet gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Finns det en daglig Mahjong?", "Ja. Brädet i Dagens pussel är detsamma för alla spelare den dagen och har en egen topplista."],
        ["Vad är skillnaden mellan Mahjong och Mahjong Solitaire?", "Klassisk Mahjong spelas av fyra som drar och kastar brickor för att bygga händer. Mahjong Solitaire använder samma brickor i ett pussel för en: para ihop fria brickor tills brädet är tomt."],
        ["Är Mahjong svårt att lära sig?", "Mahjong Solitaire lär du dig på en minut: tryck på två lika fria brickor (inget ovanpå, en sida fri). Blommor passar med blommor, årstider med årstider, och på Lätt är låsta brickor nedtonade."],
      ],
    },
    solitaire: {
      intro:
        "Gratis patiens online, det klassiska kortspelet Klondike, gjord för mobil och dator. Varje giv på GameLake har kontrollerats av en lösare, så varje spel du startar går att vinna.",
      howTo: [
        "Flytta alla 52 korten till de fyra målhögarna högst upp och bygg varje färg från ess till kung.",
        "På de sju kolumnerna bygger du nedåt i växlande färger: en röd 9 läggs på en svart 10. Du kan flytta en hel följd av uppvända kort tillsammans.",
        "Bara en kung (eller en följd som börjar med en kung) får läggas i en tom kolumn.",
        "Tryck på leken för att vända kort. Lätt och Dagens pussel drar ett kort åt gången, Medel och Svår drar tre.",
        "Tryck på ett kort så skickas det automatiskt till bästa plats, eller dra det dit du vill. Ångra finns alltid, och med Lär mig visar Hops ett bra drag och förklarar varför.",
      ],
      tips: [
        "Vänd nedvända kort så fort du kan; det är oftast de som blockerar ett spel.",
        "Töm inte en kolumn om du inte har en kung redo att flytta dit.",
        "Spela kort från kolumnerna innan du drar från leken när du har valet.",
        "Skynda dig inte att lägga låga kort på målhögarna om du fortfarande behöver dem för att bära en följd i den andra färgen.",
      ],
      faq: [
        ["Går alla patienser att vinna?", "På GameLake, ja. Varje giv har lösts av en dator innan den erbjuds, så det finns alltid ett sätt att vinna."],
        ["Vad är skillnaden mellan att dra ett och tre kort?", "Att dra ett kort vänder ett kort åt gången från leken och är lättare. Att dra tre vänder tre, och du kan bara spela det översta, vilket gör det svårare att planera."],
        ["Är patiens gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Finns det en daglig patiens?", "Ja. Dagens giv är densamma för alla den dagen och har en egen topplista."],
      ],
    },
    spider: {
      intro:
        "Harpan (Spider Solitaire) är gratis att spela i webbläsaren, med 1, 2 eller 4 färger. Två kortlekar, tio kolumner och en härlig klickkänsla varje gång en hel serie lämnar bordet.",
      howTo: [
        "Rensa bordet genom att bygga åtta kompletta serier från kung ner till ess i samma färg.",
        "Du kan lägga vilket kort som helst på ett kort som är en rang högre, oavsett färg. Men bara serier i samma färg flyttas tillsammans.",
        "När en hel serie från kung till ess i en färg är klar försvinner den från bordet automatiskt.",
        "Tryck på högen för att dela ut ett nytt kort på varje kolumn. Du kan inte dela ut medan en kolumn är tom.",
        "Lätt har 1 färg, Medel 2 färger och Svår alla 4 färger. Dagens pussel har 2 färger.",
      ],
      tips: [
        "Bygg i samma färg när det går. Serier med blandade färger kan inte flyttas som en grupp.",
        "Tomma kolumner är guld värda. Använd dem för att reda ut serier i stället för att fylla dem direkt.",
        "Vänd upp nedvända kort innan du delar ut en ny rad, eftersom varje utdelning begraver kolumnerna.",
        "Med 2 och 4 färger är Ångra din bästa vän: testa ett drag och backa om det inte leder någonstans.",
      ],
      faq: [
        ["Hur många färger ska jag spela med?", "Börja med 1 färg (Lätt) för att lära dig spelet, gå vidare till 2 färger (Medel) och testa 4 färger (Svår) när du vill ha en riktig utmaning."],
        ["Varför kan jag inte dela ut nya kort?", "Varje kolumn måste ha minst ett kort innan du delar ut en ny rad. Flytta först ett kort till den tomma kolumnen."],
        ["Är Harpan gratis?", "Ja, du spelar gratis i webbläsaren på valfri enhet, utan nedladdning."],
        ["Vad är Harpan?", "En patiens med två kortlekar och tio kolumner, även kallad Spider Solitaire. Du bygger serier från kung till ess, och varje hel serie i en färg lämnar bordet."],
        ["Finns det en daglig Harpan?", "Ja. Dagens giv har två färger, är samma för alla den dagen och har en egen topplista."],
      ],
    },
    freecell: {
      intro:
        "Spela FreeCell gratis online med de klassiska numrerade given. Alla kort ligger uppvända från start, så det handlar om att planera, och nästan varje giv går att lösa.",
      howTo: [
        "Flytta alla kort till de fyra målhögarna och bygg varje färg uppåt från ess till kung.",
        "Bygg nedåt i de åtta kolumnerna med växlande färger, till exempel en svart 7 på en röd 8.",
        "Använd de fyra fria cellerna högst upp för att parkera enstaka kort medan du flyttar om.",
        "Du kan flytta flera kort på en gång om du har tillräckligt många fria celler och tomma kolumner för att göra det ett i taget.",
        "Tryck på ett kort för att flytta det till bästa plats, eller dra det. Kort som du inte längre behöver flyttas upp av sig själva.",
      ],
      tips: [
        "De fria cellerna fylls snabbt. Använd dem bara när ett drag tydligt för dig närmare att frigöra ett ess eller ett lågt kort.",
        "En tom kolumn är värd mer än en fri cell: den låter dig flytta längre serier.",
        "Börja med att frigöra ess och tvåor. Begravda låga kort är det som stoppar de flesta spel.",
        "Titta några drag framåt innan du börjar. Alla kort syns, så inga överraskningar väntar.",
      ],
      faq: [
        ["Går det att vinna varje FreeCell-spel?", "Nästan. Av de klassiska numrerade given är bara ett (#11982) känt som olösligt, och det används inte här."],
        ["Vad betyder givnumren?", "Det är de klassiska FreeCell-numren, så du kan jämföra samma giv med dina vänner."],
        ["Är FreeCell gratis?", "Ja. Spela gratis i webbläsaren på mobil eller dator, utan nedladdning."],
        ["Vad är FreeCell?", "En patiens med en kortlek där alla 52 kort ligger uppvända i åtta kolumner, med fyra fria celler att lägga kort i. Inget är dolt och det finns ingen talong: planering vinner, inte tur."],
        ["Finns det en daglig FreeCell?", "Ja. Dagens giv är samma för alla den dagen och har en egen topplista."],
      ],
    },
    minesweeper: {
      intro:
        "Klassisk Minröjning, ombyggd för mobilen: röj brädet utan att gräva fram minorna som gömmer sig under rutorna. Varje bräde går att lösa med bara logik, så du behöver aldrig gissa.",
      howTo: [
        "Tryck på valfri ruta för att gräva. Ditt första tryck är alltid säkert och öppnar oftast en stor del av fältet.",
        "En siffra visar hur många minor som rör rutan, diagonalt inräknat.",
        "När du är säker på att en ruta döljer en mina, håll inne på den (eller byt till Flagga) för att sätta en flagga.",
        "Öppna alla säkra rutor för att röja fältet. Gräver du fram en mina är spelet slut.",
        "Välj Lätt (9×9, 10 minor), Medel (14×10, 21) eller Svår (18×12, 36), eller spela Dagens fält som är likadant för alla.",
      ],
      tips: [
        "Börja vid kanterna av det öppna området: en 1:a som bara rör en stängd ruta betyder att den rutan är en mina.",
        "Om en siffra redan har alla sina minor flaggade är alla andra rutor runt den säkra.",
        "Leta efter mönstren 1-2-1 och 1-2-2-1 längs kanterna; de löses alltid på samma sätt.",
        "Fastnat? Tryck på Lär mig: Hops tänder siffrorna du ska läsa och rutorna de avgör, förklarar varför, och fyrklövern räddar dig en gång per spel.",
      ],
      faq: [
        ["Är den här Minröjningen gratis?", "Ja. Minröjning på GameLake är gratis i webbläsaren på mobil, surfplatta och dator, utan nedladdning och utan konto."],
        ["Måste jag någonsin gissa?", "Nej. Varje bräde skapas så att det kan lösas med logik från första trycket."],
        ["Hur sätter jag en flagga på mobilen?", "Håll inne på en ruta, eller byt lägesknappen till Flagga och tryck."],
        ["Vad är Dagens fält?", "Ett bräde per dag, likadant för alla spelare. Din tid och poäng hamnar på dagens topplista, och löser du det varje dag växer din svit."],
        ["Vad betyder siffrorna i Minröj?", "Varje siffra säger hur många minor som rör rutan, räknat över alla åtta grannar, diagonalt också. En etta bredvid bara en stängd ruta betyder att där ligger en mina."],
        ["Hur spelar man Minröj?", "Tryck på en ruta för att gräva; den första är alltid säker. Räkna ut var minorna ligger med hjälp av siffrorna, markera dem med flaggor och öppna alla säkra rutor för att vinna."],
      ],
    },
    sudoku: {
      intro:
        "Gratis sudoku online med ett nytt dagligt pussel och tre svårighetsnivåer. Varje pussel har exakt en lösning och graderas efter vilka tekniker det kräver, så Lätt är verkligen lätt och Svår är verkligen svår.",
      howTo: [
        "Fyll i rutnätet på 9×9 så att varje rad, varje kolumn och varje ruta på 3×3 innehåller siffrorna 1 till 9 exakt en gång.",
        "Tryck på en ruta och sedan på en siffra för att lägga in den. På dator kan du använda piltangenterna och tangenterna 1–9.",
        "Slå på Anteckningar för att skriva in kandidater medan du tänker.",
        "En fel siffra kostar ett liv, och du har tre. Kört fast? Tryck på Lär mig: Hops ringar in siffrorna att titta på, lyser upp rutan att fylla i och förklarar varför, så du lär dig tricket i stället för att bara få svaret.",
      ],
      tips: [
        "Börja med att gå igenom varje siffra 1–9 över rutorna. De här ”dolda singlarna” knäcker de flesta lätta pussel.",
        "Använd anteckningar på Medel och Svår. När två rutor i en rad bara kan vara samma två siffror kan du ta bort de siffrorna från resten av raden.",
        "Jobba med den rad, kolumn eller ruta som är mest ifylld. Den har minst antal alternativ.",
        "Är du osäker lämnar du rutan tom. En gissning som kostar ett liv är sämre än en paus.",
      ],
      faq: [
        ["Hur många sudokun finns det?", "Obegränsat. Ett nytt pussel skapas varje gång du trycker på Nytt spel, plus ett Dagens pussel som alla delar."],
        ["Vad är skillnaden mellan nivåerna?", "Lätt går att lösa genom att hitta singlar, Medel kräver par och Svår kräver svårare par- och ruta-rad-tekniker."],
        ["Kan jag fortsätta ett pussel senare?", "Ja. Ditt spel sparas på din enhet och du fortsätter där du slutade."],
        ["Hur spelar man sudoku?", "Fyll rutnätet 9×9 så att varje rad, varje kolumn och varje 3×3-ruta har siffrorna 1 till 9 exakt en gång. Börja med de mest ifyllda raderna och rutorna: där finns minst möjligheter."],
        ["Är sudoku bra för hjärnan?", "Det är bra daglig träning för logik, fokus och arbetsminne, särskilt när du löser det genom att resonera i stället för att gissa. En rolig vana, ingen behandling."],
      ],
    },
    wordsearch: {
      intro:
        "Ordletare är ett gratis spel i webbläsaren med temapussel på åtta språk. Hitta alla gömda ord i bokstavsrutnätet, från lugna 8×8-rutnät till klurigare 12×12 där orden går åt alla håll. Du kan också tävla mot en vän online: ni får samma pussel och den som först hittar alla ord vinner.",
      howTo: [
        "Titta på ordlistan och leta upp varje ord som är gömt i rutnätet.",
        "Dra fingret eller musen över ordet, eller tryck på dess första och sedan på dess sista bokstav.",
        "Hittade ord får en ring runt sig och stryks från listan. Hitta alla för att klara pusslet.",
        "Lätt gömmer 6 ord vågrätt och lodrätt, Medel lägger till diagonaler och Svår har ett 12×12-rutnät med ord i alla åtta riktningar, även baklänges.",
      ],
      tips: [
        "Börja med ovanliga bokstäver som Q, Z, X eller J. De är lätta att få syn på och visar var ordet kan ligga.",
        "Leta efter ordets två första bokstäver tillsammans i stället för bara den första.",
        "På Svår kan orden gå från höger till vänster och underifrån och upp.",
        "Om du vill tävla mot någon öppnar du fliken Race. Spela mot en vän ger dig en länk att skicka. Snabbmatch hittar nästa spelare som spelar på ditt språk, och om ingen dyker upp inom 20 sekunder spelar du mot Hops i stället. Ni får samma rutnät och den som först hittar alla ord vinner.",
      ],
      faq: [
        ["Är ordletare gratis att spela?", "Ja, det är gratis i webbläsaren och du behöver inte ladda ner något. Ett nytt pussel skapas för varje spel, och det finns också ett Dagens pussel."],
        ["Vilka teman finns det?", "Pusslen har teman som sjöliv, djur, frukt, väder och sport, med ord på ditt språk."],
        ["Kan jag spela ordletare på mobilen?", "Ja. Spelet är gjort för pekskärm: dra över ett ord eller tryck på dess första och sista bokstav."],
        ["Finns det ordletare för flera spelare?", "Ja. Välj Race och sedan Spela mot en vän för att skicka en länk, eller Snabbmatch för att tävla mot någon som letar efter ett spel på ditt språk. Ni får samma pussel och den som blir klar först vinner. Det är gratis och du behöver inget konto."],
      ],
    },
    scramble: {
      intro:
        "Spela Anagram gratis online: lägg om bokstäverna så att de bildar rätt ord, med ett tema som ledtråd. Åtta ord per runda från Lätt till Svår, ett nytt Dagens anagram varje dag och race mot en vän.",
      howTo: [
        "Varje runda har ett tema, som Frukt eller Under havet, och en rad ord att reda ut.",
        "Tryck på de flytande bokstäverna i rätt ordning för att stava ordet, eller skriv dem på tangentbordet. Tryck på en placerad bokstav för att ta tillbaka den.",
        "När alla rutor är fyllda kontrolleras ordet. Ett annat riktigt ord med samma bokstäver räknas också.",
        "Blanda blandar bokstäverna på nytt, Hoppa över tar dig till ett annat ord och en Ledtråd lägger nästa rätta bokstav på plats (tre per runda).",
        "Lätt har korta ord där första bokstaven är given, Medel har 4 till 8 bokstäver och Svår har 6 till 10. Dagens pussel är detsamma för alla.",
      ],
      tips: [
        "Hitta första bokstaven först. När den sitter på plats blir resten av ordet mycket lättare att se.",
        "Leta efter bokstavspar som ofta hör ihop, som SK, SJ, TT, NG, AR eller ER.",
        "Använd temat: tänk på några ord som passar och kolla vilket som har just de här bokstäverna.",
        "Fastnat? Blanda. När bokstäverna står i en ny ordning hoppar ordet ofta fram.",
      ],
      faq: [
        ["Hur löser man anagram?", "Börja med temat och första bokstaven, leta efter vanliga bokstavspar och prova sedan med de bokstäver som är kvar. Om du blandar bokstäverna ser du ordet på ett nytt sätt."],
        ["Är Anagram gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Finns det ett dagligt anagram?", "Ja. Dagens pussel har samma tema och samma ord för alla den dagen och räknas in i din dagliga svit."],
        ["Kan jag spela anagram mot en vän?", "Ja. Välj Race och sedan Spela mot en vän för att skicka en länk. Ni får samma bokstäver och den som först reder ut alla ord vinner."],
      ],
    },
    memory: {
      intro:
        "Spela Memory gratis online: vänd två kort åt gången och hitta alla par. Välj en bräda med 6 till 18 par med skatter från basaren (korten Kosmiska vykort och Öutforskaren låser du upp när du går upp i nivå), slå ditt rekord i Solo, ta dig an Hops på Lätt, Medel eller Svår, spela mot vänner på samma enhet eller online och testa samma Dagens pussel som alla andra.",
      howTo: [
        "Alla kort ligger först med baksidan upp. Tryck på ett kort för att vända det och sedan på ett till.",
        "Om de två bilderna matchar är paret ditt och du får spela igen. Om de inte gör det vänds båda korten tillbaka, så kom ihåg var de låg!",
        "I Solo gäller det att rensa brädan på så få drag som möjligt. Färre drag ger fler stjärnor, och ditt bästa resultat för varje brädstorlek sparas.",
        "Mot Hops eller vänner turas ni om. Den som har flest par när det sista paret hittas vinner.",
        "Dagens pussel har samma 12 par för alla den dagen, så du kan jämföra antal drag med dina vänner.",
      ],
      tips: [
        "Börja i ett hörn och ta dig över brädan i ordning: platser på en rad är lättare att komma ihåg än slumpmässigt utspridda kort.",
        "Säg bilderna för dig själv när de dyker upp (häger, uppe till vänster; anka, mitten) så fastnar de bättre.",
        "Om du inte har sett första kortets tvilling än, vänd ett kort som ingen har sett: du lär dig något nytt i vilket fall.",
        "Håll koll på Hops drag också: varje kort han vänder är gratis information åt dig.",
        "Fastnat? Tryck på Lär mig så pekar Hops ut ett par du redan har sett, eller säger vilket kort du ska prova.",
      ],
      faq: [
        ["Hur spelar man memory?", "Lägg alla kort med baksidan upp. Vänd två kort i varje tur. Ett matchande par är ditt och du spelar igen, två olika bilder vänds tillbaka. När alla par är hittade vinner den som har flest par."],
        ["Hur många kort är det i memory?", "Här väljer du själv: 12 kort (6 par), 16 (8 par), 20 (10 par), 24 (12 par) eller 36 kort (18 par). Små brädor passar yngre barn, medan 36 kort är riktig minnesträning."],
        ["Är memory bra för barn?", "Ja. Att para ihop kort tränar korttidsminnet, koncentrationen och uppmärksamheten, och bilderna kräver ingen läsning. Börja med 6 par och gå upp när det känns lätt."],
        ["Vilken är den bästa strategin i memory?", "Vänd nya kort när du inte känner till något par, och ta de par du redan har sett först. Kom också ihåg vilka kort motståndarna vänder."],
        ["Kan man spela memory med vänner?", "Ja. Välj Vänner för 2 till 4 spelare som turas om på samma enhet, eller Online för att spela mot vänner var som helst med en länk eller en kod, eller med Snabbmatch."],
      ],
    },
    drawtogether: {
      intro:
        "Spela Rita tillsammans gratis online i webbläsaren: ni är två som ritar samma bild samtidigt, var och en på sin egen mobil eller dator, och ser varandras streck dyka upp live. Enkla och snabba verktyg (penna, genomskinlig märkpenna, vaxkrita, regnbåge, stämplar och fyll) som går mjukt oavsett hur detaljerad bilden blir, och en gratis inbjudningslänk utan registrering. Du kan också rita själv på den här enheten och spara bilden.",
      howTo: [
        "Välj Online, skapa ett bord och skicka länken till din partner. När de öppnar den är ni på samma duk.",
        "Välj ett verktyg under duken: Penna, Märkpenna, Vaxkrita, Regnbåge, Stämplar, Sudd eller Fyll. Tryck sedan på en färg, eller på den sista för att blanda din egen.",
        "Måla med fingret, musen eller en pekpenna. Din partners streck dyker upp medan de ritar, med deras namn bredvid pennan.",
        "Ångra tar bara tillbaka dina egna streck. Med menyknappen kan du byta papper eller börja på en ny duk (online måste ni båda säga ja först).",
        "Tryck på Spara för att behålla den färdiga bilden på din enhet. Ingenting laddas upp.",
      ],
      tips: [
        "Färglägg stora ytor först med den genomskinliga märkpennan och rita sedan konturerna ovanpå med pennan.",
        "Rita en sluten form med pennan och fyll den med ett tryck. Stämplarna strör hjärtan, stjärnor eller blommor längs en linje.",
        "Zooma in med två fingrar för små detaljer och tryck på procenttalet för att se hela bilden igen.",
        "Har du ingen idé? Tryck på Behöver du en idé? så föreslår Hops något ni kan måla ihop.",
        "Dela upp jobbet: en målar bakgrunden, den andra det som står framför. Ett roligt sätt att prata utan att prata.",
      ],
      faq: [
        ["Kan två personer rita på samma duk online?", "Ja. Välj **Online**, skapa ett bord och skicka länken. Ni målar var och en på er egen enhet och ser varandras streck medan de ritas, utan konto eller app."],
        ["Är Rita tillsammans gratis?", "Ja, det är gratis i webbläsaren på mobil, surfplatta och dator. Inga köp i appen och inget att installera."],
        ["Kan min partner ångra mina streck?", "Nej. Ångra tar bara tillbaka dina egna streck, aldrig den andras. Ni kan båda använda suddet var som helst på bilden, precis som på papper."],
        ["Hur sparar jag vår teckning?", "Tryck på **Spara**. Bilden skapas på din enhet, med det papper du valde, och sparas eller delas därifrån. Den laddas inte upp någonstans."],
        ["Vad händer om min partner lämnar?", "Målningen finns kvar. Du kan fortsätta måla själv, eller bjuda in dem igen så startar det nya bordet med samma bild."],
      ],
    },
    lovetester: {
      intro:
        "Spela Kärlekstest gratis online i webbläsaren: en retro kärleksmaskin på arkadhall för två. I stället för att gissa utifrån era namn testar den något på riktigt: om ni kan trycka i takt. Var och en får en tumplatta, och ju närmare varandra era tryck landar, desto hetare blir mätaren, från Iskallt till Själsfränder. Spela på en mobil eller ett tangentbord, eller på två mobiler med en inbjudningslänk.",
      howTo: [
        "Skriv era namn, välj en bana (Långsam dans, Pop crush eller Speeddejt) och tryck på Starta maskinen.",
        "Efter nedräkningen flyger ringar in mot hjärtat. Tryck på din platta när en ring når det. På tangentbord är vänster platta A och höger platta L.",
        "Varje takt ger poäng för hur nära varandra era två tryck var, och hur nära takten. Tryck som landar tätt ihop fyller mätaren snabbast.",
        "Efter 30 sekunder ger maskinen sin dom: er kärleksnivå, hur ofta ni var i synk, er bästa svit och vem som brukar trycka för tidigt eller för sent.",
      ],
      tips: [
        "Titta på samma ring, inte på varandras tummar.",
        "Börja med Långsam dans och prova en snabbare bana när ni har hittat takten.",
        "Räkna takten högt tillsammans. Det funkar bättre än du tror.",
      ],
      faq: [
        ["Hur fungerar Kärlekstest?", "Det mäter timing, inte namn. Ni trycker båda i varje takt, och ju närmare varandra och takten era tryck landar, desto högre kärlekspoäng får ni."],
        ["Kan vi spela på två mobiler?", "Ja. Välj Online och skicka länken till din partner. Ni trycker båda på Klar och maskinen räknar ner åt er samtidigt."],
        ["Hur får man 100 % i kärlekstestet?", "Tryck exakt samtidigt som din partner, i takt, hela rundan. Ju närmare era tryck landar, desto varmare mätare; håll takten ända till slutet så säger maskinen Själsfränder."],
      ],
    },
    escaperoom: {
      intro:
        "Spela ett escape room-spel för två gratis i webbläsaren: Urmakarens hus. Du är inlåst i arbetsrummet, din vän i verkstaden bredvid, och varje rum har ledtrådarna till det andra rummets lås. Läs upp dina klockor, låt din vän läsa upp sina burkar, skicka ett kugghjul och en nyckel genom luckan och vrid handtagen samtidigt för att komma ut. Cirka 20 minuter, ingen nedladdning, varje rum i äkta 3D. Fyra fall att lösa: Urmakarens hus, Nattåget (två kupéer på ett nattåg), Svit 214 (två sviter på ett grandhotell från 1920-talet) och det svåra, Nattgalleriet: ett museum efter stängning, tre rum och fjorton lås.",
      howTo: [
        "Välj ett fall, tryck på Spela med en vän och skicka inbjudningslänken. Ni får varsitt av dess två rum.",
        "Dra för att se dig om i hela rummet och tryck på det som fångar blicken för att se det på nära håll. Låsen öppnar du i närbilderna.",
        "Dina ledtrådar öppnar den andras lås och tvärtom, så prata: skriv i talröret, skicka ett snabbmeddelande eller ring varandra.",
        "Skicka saker genom luckan i väggen. När båda dörrarna är öppna vrider ni handtagen i samma ögonblick för att fly.",
      ],
      tips: [
        "Beskriv exakt vad du ser: storlek, färg, symboler och ordning spelar roll.",
        "Fastnat? Varje lås har tre tips, från en knuff till svaret. Var tredje tips kostar en stjärna.",
        "Spela på en dator och en telefon, eller två telefoner i samma soffa: alla behöver en egen skärm.",
      ],
      faq: [
        ["Hur spelar man escape room för två online?", "Var och en öppnar sitt rum på sin egen enhet. Ledtrådarna till ena rummets lås finns i det andra, så ni berättar vad ni ser och skickar saker genom en lucka tills båda dörrarna är öppna."],
        ["Är det här escape room-spelet gratis?", "Ja. Det är gratis, körs i webbläsaren på telefon och dator och kräver varken nedladdning eller konto."],
        ["Kan jag spela escape room ensam?", "Ja. Tryck på Spela ensam på valfritt fall så spelar du båda rummen själv: byt med rumsknappen högst upp, och det du lägger i luckan hamnar direkt i ditt andra rum. Ett lås som kräver er båda ger dig 15 sekunder att ta dig från den ena dörren till den andra. Flykter på egen hand räknas på samma topplista som parens."],
        ["Hur lång tid tar det?", "De flesta par tar sig ut ur Urmakarens hus på 15–30 minuter. Klara det på under 18 minuter med få tips för tre stjärnor."],
        ["Hur många fall finns det?", "Fyra: Urmakarens hus, Nattåget, Svit 214 och Nattgalleriet. Varje fall har egna rum, egna gåtor och ett eget sätt att skicka saker: en lucka, springan under en dörr, en mathiss eller en lucka för hittegods."],
        ["Varför är Nattgalleriet svårt?", "Varje ledtråd är delad mellan de två rummen, så ingen öppnar ett lås ensam. Tre fel koder i rad låser det låset i 20 sekunder, tipsen öppnas efter tre minuter och varje tips lägger två minuter till er tid. Till sist möts ni i valvet och drar i båda spakarna inom två sekunder."],
      ],
    },
    twotruths: {
      intro:
        "Spela Två sanningar och en lögn gratis online: klassikern för att lära känna varandra, för par, vänner och fester. Skriv tre saker om dig själv, två sanna och en lögn, och de andra försöker hitta lögnen. Har du ingen idé? Tryck på Ge mig en idé för meningsstarter från fem paket, från Vi två till Fest. Skicka runt en telefon eller spela på var sin med en inbjudningslänk.",
      howTo: [
        "Lägg till namnen (2 till 8), välj ett paket och hur många turer per spelare, och tryck på Öppna akten.",
        "Den som berättar skriver tre påståenden om sig själv, markerar lögnen och låser. Alla andra tittar bort.",
        "Ge telefonen vidare: var och en väljer det påstående de tror är lögnen. Du får ställa en fråga först.",
        "Lögnen får en stämpel: 10 poäng till alla som hittade den och 10 till berättaren för varje spelare som gick på den. Sedan berättar hen historien bakom en sanning.",
      ],
      tips: [
        "De bästa lögnerna är tråkiga: en liten, trovärdig detalj slår en vild historia.",
        "Få en sanning att låta så osannolik att den ser ut som lögnen.",
        "Online skriver alla samtidigt, så en runda går snabbt även med åtta spelare.",
      ],
      faq: [
        ["Hur spelar man Två sanningar och en lögn?", "Varje spelare säger tre saker om sig själv: två är sanna och en är en lögn. De andra gissar vilken som är lögnen. Den som hittar den får poäng, och den som lurar andra också."],
        ["Vilka är bra idéer till två sanningar och en lögn?", "Små, konkreta fakta fungerar bäst: ditt första jobb, mat du hatar, ett ställe du har varit på. Tryck på Ge mig en idé i spelet för meningsstarter om barndom, resor, er relation och mer."],
        ["Kan man spela Två sanningar och en lögn online?", "Ja. Välj Online, bjud in vänner eller din partner med en länk, så spelar var och en på sin egen telefon. Gratis och utan nedladdning."],
      ],
    },
    minddial: {
      intro:
        "Spela Mind Dial gratis online i webbläsaren: ett ledtrådsspel för 2 till 8 spelare, i samma anda som brädspelet Wavelength. Varje kort är en skala mellan två motsatser, som Kallt och Varmt. En spelare får i hemlighet se var målet ligger och ger en ledtråd, och alla andra vrider på visaren för att hitta det. Ni får poäng tillsammans, så det passar perfekt för par, vänner och familj. Skicka runt en mobil, eller spela på varsin mobil med en inbjudningslänk.",
      howTo: [
        "Lägg till spelarnas namn (2 till 8), välj 6 eller 10 kort och tryck på Start.",
        "Ledtrådsgivaren tar mobilen, tittar på det hemliga målet och kommer på en ledtråd som passar den punkten på skalan. Säg den högt eller skriv in den.",
        "Lämna över: de andra läser ledtråden och drar visaren dit de tror att målet ligger, och låser sedan sitt val.",
        "Målet visas: 4 poäng för mitt i prick, 3 för nära och 2 för ganska nära. Ledtrådsgivaren byts för varje kort. Räkna ihop lagets poäng i slutet.",
      ],
      tips: [
        "En bra ledtråd ligger någonstans mitt emellan: på skalan Kallt till Varmt pekar ”soppa” varmare än ”glass”.",
        "Prata igenom det innan ni låser. Att käbbla om visaren är halva nöjet.",
        "På separata mobiler ställer varje gissare in sin egen visare och laget får medelvärdet.",
      ],
      faq: [
        ["Hur spelar man Mind Dial?", "En spelare ser en dold punkt på en skala mellan två motsatser och ger en ledtråd. De andra vrider visaren dit de tror att den ligger. Ju närmare de kommer, desto fler poäng får hela laget."],
        ["Hur många kan spela?", "Från 2 till 8, på en delad mobil eller var och en på sin egen mobil med en inbjudningslänk."],
        ["Är det som Wavelength?", "Det är vår egen version av samma idé: en skala, ett dolt mål och en ledtråd. Det är gratis och spelas direkt i webbläsaren."],
      ],
    },
    mash: {
      intro:
        "Spela MASH gratis online i webbläsaren: det klassiska spådomsspelet från skolan, på ett rutat anteckningsblock. MASH står för Mansion (herrgård), Apartment (lägenhet), Shack (koja) och House (hus). Fyll i fyra alternativ för bröllopsresa, jobb, husdjur, fordon och drömdejt (eller behåll våra förslag), rita spiralen så räknar MASH fram din framtid. Spelar ni som par? Skriv varandras alternativ så blir det garanterat mycket skratt.",
      howTo: [
        "Skriv vems framtid det gäller och fyll i fyra alternativ på varje rad, eller tryck på tärningen för nya idéer.",
        "Tryck på Rita spiralen och tryck på Stopp när du vill. Antalet varv blir ditt magiska tal.",
        "MASH räknar runt bland alla alternativ och stryker varje alternativ det landar på. Rader som redan har ett alternativ kvar hoppas över.",
        "När varje rad bara har ett alternativ kvar är det din framtid. Dela den, snurra igen eller kör din partners framtid.",
      ],
      tips: [
        "Blanda drömalternativ med tokiga: de roligaste framtiderna är bäst att dela.",
        "För par: skriv i hemlighet din partners alternativ och låt sedan hen rita spiralen.",
      ],
      faq: [
        ["Vad står MASH för?", "Mansion, Apartment, Shack och House: de fyra ställen du kan hamna på. Resten av raderna bestämmer du själv."],
        ["Hur fungerar räkningen?", "Ditt magiska tal från spiralen räknas runt bland alla alternativ som fortfarande är med, och varje alternativ det landar på stryks, tills det bara finns ett kvar på varje rad."],
        ["Vad är MASH-spelet?", "Ett spådomsspel på papper från skolgården: du skriver alternativ för hem, jobb, husdjur och mer, ritar en spiral för att få ett magiskt tal och räknar dig fram till en framtid. Bara på skoj."],
        ["Hur spelar man MASH på papper?", "Skriv MASH överst, fyra alternativ i varje lista och rita en spiral tills någon säger stopp; räkna varven. Räkna alternativen med det talet och stryk det du hamnar på, tills ett finns kvar i varje lista."],
      ],
    },
    fortune: {
      intro:
        "Spela Spågumma gratis i webbläsaren: den hopvikta pappersspågumman från skolan, fast för två. En av er sköter pappret, den andra väljer en färg och två siffror, och sista fliken avslöjar en spådom. Fyra paket (Kärlek, Vår framtid, Utmaningar för två och Dejtidéer), eller skriv egna åtta spådomar och skicka länken till din partner.",
      howTo: [
        "Välj ett paket. Din partner väljer en av de fyra färgerna.",
        "Spågumman öppnas en gång för varje bokstav i färgen, om vartannat i sidled och på höjden. Din partner väljer en av siffrorna som syns.",
        "Den öppnas lika många gånger. Din partner väljer en sista siffra, och den fliken lyfts för att visa spådomen.",
        "Fråga igen med samma spågumma, eller vik en ny med åtta nya spådomar.",
      ],
      tips: [
        "Turas om: en sköter pappret, den andra väljer, sedan byter ni.",
        "Utmaningar för två och Dejtidéer är roliga att faktiskt göra: testa en redan ikväll.",
        "Gör en egen: skriv åtta fina rader och skicka länken, så öppnar din partner spågumman du har gjort.",
      ],
      faq: [
        ["Hur fungerar en spågumma av papper?", "Välj en färg så öppnas den en gång per bokstav, välj en siffra så öppnas den lika många gånger, välj sedan en sista siffra och lyft fliken för att läsa spådomen."],
        ["Kan jag skriva egna spådomar?", "Ja. Välj ”Gör en egen”, skriv åtta spådomar och spela dem själv eller skicka länken till din partner."],
        ["Är det gratis?", "Ja. Det är gratis i webbläsaren på mobil eller dator, utan nedladdning."],
        ["Hur viker man en spågumma?", "Ta ett kvadratiskt papper, vik in alla fyra hörn mot mitten, vänd det och vik hörnen mot mitten igen. Vik det på mitten åt båda hållen och stick in fingrarna i de fyra fickorna. Skriv färger utanpå, siffror inuti och ett meddelande under varje flik."],
        ["Vad skriver man i en spågumma?", "Färger på de fyra yttersidorna, åtta siffror på insidorna och åtta meddelanden under flikarna: frågor, utmaningar eller planer. Här väljer du ett paket eller skriver dina egna åtta meddelanden."],
      ],
    },
    coupleshow: {
      intro:
        "Spela Parquiz gratis online: en retro tv-frågesport för två, i andan av de klassiska frågesporterna för nygifta, på en enda mobil. Vid varje fråga väljer den som frågan handlar om i hemlighet sitt eget svar, ger mobilen vidare och partnern gissar. Rätt gissning ger poäng: 10 i omgång 1, 20 i omgång 2 och 30 i finalen. Tre omgångar, tolv frågor, två podier och en stor röd buzzer.",
      howTo: [
        "Skriv era namn och tryck på Starta showen.",
        "Frågekortet visar vem frågan handlar om. Den personen väljer sitt svar medan den andra tittar bort.",
        "Ge mobilen vidare. Partnern gissar; rätt gissning ger omgångens poäng.",
        "Tryck på buzzern för nästa fråga. Efter tre omgångar visar finalen hur många ni fick rätt.",
      ],
      tips: [
        "Tänk inte för länge: första magkänslan om din partner stämmer oftast.",
        "Prata om varje miss. Överraskningarna är det roligaste.",
        "Omgång 3 handlar om er två och räknas tredubbelt, så allt kan vända.",
      ],
      faq: [
        ["Hur spelar man parquiz hemma?", "Den ena svarar i hemlighet på en fråga om sig själv, den andra gissar, och rätt gissning ger poäng. Parquiz sköter frågor, turer och poäng på en mobil."],
        ["Får vi båda poäng?", "Ja. Den som gissar rätt får poängen, så ni samlar båda två."],
        ["Är det gratis?", "Ja. Det är gratis i webbläsaren, utan nedladdning och utan konto."],
        ["Hur spelar man ett parquiz hemma?", "En svarar i hemlighet på en fråga om sig själv och den andra gissar; stämmer det blir det poäng. Parquiz sköter frågor, turer och poäng på en mobil."],
        ["Hur många frågor finns det?", "Varje show har tre rundor med fyra frågor ur en större samling, så nästa show frågar annat."],
      ],
    },
    duet: {
      intro:
        "Duettrytm är ett gratis rytmspel för två i webbläsaren. En spelar melodin på keytaren, den andra trummorna, och tonerna faller ner längs två banor i takt med musiken. Gyllene duettoner kommer på båda banorna samtidigt: träffa dem tillsammans så fylls Harmoni och Duettläget med dubbla poäng slås på. 24 egna låtar från vals till disco, tre svårighetsgrader och ett sköldpaddsband. Spela på ett tangentbord, på en mobil med tre knappar var, eller online på två mobiler med en inbjudningslänk.",
      howTo: [
        "Spelare 1 (rosa, melodin) spelar med A, S och D. Spelare 2 (blå, trummorna) spelar med J, K och L eller piltangenterna. På mobilen får ni tre knappar var längst ner.",
        "Tryck på banans tangent precis när tonen når linjen längst ner. Perfekt, Toppen och Bra ger poäng; en ton som glider förbi är Miss.",
        "Gyllene toner faller på båda banorna samtidigt. Träffa dem tillsammans så skjuter Harmoni i höjden; perfekta träffar fyller den också, missar tömmer den.",
        "När Harmoni är full startar Duettläget: i åtta slag räknas varje poäng dubbelt. Spela klart låten för ett betyg från S till D; varje låt öppnar nästa.",
      ],
      tips: [
        "Lyssna, inte bara titta: meloditonerna följer låten och trumtonerna följer bastrumman, virveln och hi-haten.",
        "Räkna in varandra före de gyllene tonerna, gärna högt. Att träffa dem tillsammans är värt mycket mer än en lång solokombo.",
        "Börja på Lätt: färre toner, inga hi-hats och de faller långsammare.",
      ],
      faq: [
        ["Kan vi spela på två mobiler?", "Ja. Välj Online, skapa ett bord och skicka länken till din partner: ni spelar varsin stämma på varsin mobil och låten startar samtidigt på båda."],
        ["Kan jag spela själv?", "Nej, Duettrytm är gjort för två: en spelar melodin och den andra trummorna. Online kan du spela med någon som inte sitter bredvid dig."],
        ["Hur får vi ett S?", "Träffa runt 94 % av tonerna tillsammans. Perfekta träffar räknas mest, och en full Harmoni dubblar poängen."],
      ],
    },
    armory: {
      intro:
        "Spela Armory Range gratis: ett förstapersonsspel med vapen där du bygger ett vapenförråd och rensar en skjutbana från fiender. Köp vapen, släpp ett vapen på sin tvilling för att uppgradera det och klättra från en liten pistol till gevär med kikarsikte, en bandmatad kulspruta och en minigun: 16 modeller i tre serier och sedan stjärnor utan slut. På banan skjuter vapnet av sig självt medan siktet är på ett mål, så det handlar om var du siktar och när du laddar om. Huvudskott ger dubbelt, sviter multiplicerar dina mynt och förrådslådan ger ett gratisvapen med några minuters mellanrum. Ingen nedladdning, på dator eller mobil.",
      howTo: [
        "Tryck på Spela för att starta nästa uppdrag. Fiender kommer in genom dörrarna och tar skydd bakom lådor och tunnor.",
        "Sikta med musen eller dra med fingret på mobilen. Vapnet skjuter av sig självt medan siktet är på någon; ett klick eller nedhållen knapp skjuter också.",
        "Varje fiendes ring fylls innan hen skjuter på dig. Fäll först den vars ring nästan är full och håll din hälsomätare över noll.",
        "Tryck på R (eller Ladda om på mobilen) för att ladda om. Tryck igen när mätaren är i det guldfärgade fältet för en perfekt omladdning: fullt magasin direkt och mer skada tills det är tomt.",
        "Öppna Vapenförrådet (knappen högst upp eller E) för att köpa vapen. Släpp ett vapen på sin tvilling för nästa nivå och tryck på ett vapen för att ta det i handen. Varje vapen i stället tjänar också mynt.",
        "Fliken Ammunition säljer tunga kulor, större magasin, snabba händer och hålspetskulor. Klara uppdrag för mynt och upp till tre stjärnor, och spela om dem du har klarat.",
      ],
      tips: [
        "Sikta på huvudet: ett huvudskott gör dubbel skada och en huvudskottskill ger dubbelt.",
        "Håll svitten vid liv: var tredje kill utan att bli träffad höjer din myntmultiplikator, upp till ×2,5.",
        "Slå ihop ett par innan du köper igen: priserna stiger med varje köpt vapen, att slå ihop kostar ingenting.",
        "Öppna förrådslådan så fort den skakar: den ger ett gratisvapen, ibland en nivå högre.",
        "Sköldar stoppar kroppsskott: vänta på huvudet eller ta ett prickskyttegevär.",
        "Med prickskyttegevär zoomar ett dödande huvudskott in, och en kill med ett enda skott saktar ner tiden en stund.",
        "Ladda om mellan vågorna, inte mitt i striden, och sikta på det guldfärgade fältet varje gång.",
      ],
      faq: [
        ["Är Armory Range gratis?", "Ja. Det spelas i webbläsaren på gamelake.com, utan nedladdning eller konto, på dator, surfplatta eller mobil."],
        ["Hur uppgraderar jag ett vapen?", "Släpp ett vapen på ett annat av samma nivå i vapenförrådet. Paret blir ett vapen på nästa nivå, med mer skada och fler mynt per sekund."],
        ["Hur många vapen finns det?", "Sexton modeller, från pistolen Pip till minigunen Spinner, i tre serier: Field, Mk II med guldring och Mk III med cyanring. Efter nivå 48 samlar vapnen stjärnor."],
        ["Behåller jag mynten om ett uppdrag misslyckas?", "Ja. Varje kill betalar direkt och är din, vare sig du vinner eller förlorar. Ett klarat uppdrag ger en bonus och upp till tre stjärnor."],
        ["Tjänar jag när jag inte spelar?", "Ja. Ditt ställ fortsätter att tjäna i halv takt i upp till två timmar medan spelet är stängt."],
        ["Måste jag klicka för att skjuta?", "Nej. Vapnet skjuter av sig självt medan siktet är på ett mål, så du kan fokusera på att sikta, huvudskott och omladdning."],
        ["Kan jag spela mot en vän?", "Ja. Utmana en vän ger er båda samma fiender och samma lånevapen i två minuter; kills, huvudskott och att klara det snabbt med mycket hälsa avgör."],
      ],
    },
    riftpatrol: {
      intro:
        "Spela Rift Patrol gratis: ett rälsskjutspel där monster väller ut genom revor längs en hel gata i staden. Kameran tar dig uppför gatan stopp för stopp och svänger dit de kommer ifrån: en reva i gatan, en reva vid en garageport, grinden till en mörk gård eller ett hål i himlen som släpper ner en imp precis framför dig. Du siktar och skjuter. När ett monster ska slå till drar ett sikte ihop sig över det, grönt, gult, rött: skjut innan det låser sig. Rensa ett stopp så stängs dess reva. Huvudskott fyller Rusen, som saktar ner tiden. Karta 1 slutar med Den Brutale Kungen.",
      howTo: [
        "Tryck på Spela: kameran går uppför Fjärde gatan till den första revan.",
        "Sikta och klicka för att skjuta, eller tryck på mobilen. Sex skott: R, högerklick eller knappen Ladda om.",
        "När ett monster ska slå till drar siktet ihop sig från grönt till rött. Skjut innan det låser sig, annars förlorar du ett liv.",
        "Rensa varje stopp så svänger kameran till nästa. På slutet skjuter du Den Brutale Kungen i ögonen när han lyfter klubban.",
      ],
      tips: [
        "Sikta på huvudet: dubbel skada, dubbla poäng och Rusen fylls.",
        "Skjut det rödaste siktet först, inte det närmaste monstret.",
        "Öppnas en reva i himlen landar snart en imp precis framför dig.",
        "Ladda om medan kameran rör sig, inte när ett sikte är rött.",
      ],
      faq: [
        ["Är Rift Patrol gratis?", "Ja. Det spelas i webbläsaren, utan nedladdning och konto, på dator eller mobil."],
        ["Vad betyder siktet runt ett monster?", "Att det ska slå till. Det börjar brett och grönt, drar ihop sig i gult och blir rött precis före slaget."],
        ["Hur besegrar jag Den Brutale Kungen?", "Skjut på hans glödande ögon när han lyfter klubban: två träffar gör honom omtöcknad. Skjut imparna han kallar på."],
      ],
    },
    hardest: {
      intro:
        "Spela Det Svåraste Spelet gratis online: ett undvikarspel sett uppifrån där du styr en röd kub från den gröna startrutan till det gyllene målet medan blå klot sveper över golvet i fasta banor. Ta varje mynt, vila på de gröna rutorna och räkna dina missar genom 40 nivåer i fyra världar. Ingen nedladdning, på datorn och i mobilen.",
      howTo: [
        "Välj en värld och en nivå på startskärmen och tryck på Spela. Varje nivå du klarar öppnar nästa.",
        "Styr med piltangenterna eller WASD. I mobilen sätter du fingret var som helst och drar åt det håll du vill; kuben rör sig så länge du håller kvar och stannar när du släpper.",
        "Att röra ett blått klot är en miss: du hamnar på den senaste gröna rutan du nådde, och mynten du tagit sedan dess hamnar på sina platser igen. En röd spökkub markerar stället.",
        "Ta alla guldmynt och nå det gyllene målet för att klara nivån. Tryck på R eller omstartsknappen i listen för att börja om nivån när du vill.",
      ],
      tips: [
        "Titta innan du rör dig. Varje klot upprepar samma bana i samma takt, så en lucka som öppnas en gång öppnas igen.",
        "Stå kvar på en grön ruta tills kloten står som du vill och gå sedan i ett svep.",
        "Ta ett mynt och gå direkt tillbaka till en säker ruta: ett mynt räknas först när du når en grön ruta med det.",
        "Följ efter ett klot i dess bana i stället för att möta det. Precis bakom ett klot är den säkraste platsen.",
        "Använd spökkuberna. Där de samlas är din tajming fel.",
        "Snett är inte snabbare än rakt: genskär bara om vägen verkligen blir kortare.",
        "Fastnat? Lär mig skickar Hops spöke genom nivån bredvid dig. Följ det en gång och försök sedan själv; den rundan räknas inte på topplistan.",
      ],
      faq: [
        ["Är spelet rättvist?", "Ja. Kloten följer fasta banor som bara beror på tiden, aldrig på var du är. Varje nivå har klarats av en testspelare som får vara lite tidig eller sen i varje drag, så alla går att klara med skicklighet."],
        ["Kostar missar något?", "Nej. Missar räknas, de straffas inte. Utan missar får du tre stjärnor, med högst tre två, annars en."],
        ["Hur många nivåer finns det?", "Fyrtio nivåer i fyra världar med tio i varje: Patrull, Urverk, Labyrint och Storm."],
        ["Kan jag spela i mobilen?", "Ja. Håll mobilen upprätt så vrids nivån så att starten är längst ner; dra var som helst på skärmen för att styra."],
        ["Vad räknar topplistan?", "Dina stjärnor från alla nivåer du klarat: färre missar på fler nivåer tar dig uppåt."],
      ],
    },
    streetfootball: {
      intro:
        "Gatufotboll är ett gratis 3D-fotbollsspel i webbläsaren: en match en mot en på en plan inne i ett gammalt lagerhus. Spring, hoppa, nicka, volleya bollen i luften, glidtackla och fyll din Super-mätare för ett skott i lågor som fäller motståndaren. Tryck på Spela så hittar du en motståndare på några sekunder, eller skicka länken på startskärmen till en vän och spela online. En match pågår i 90 sekunder; vid lika vinner nästa mål. Ingen nedladdning och ingen registrering.",
      howTo: [
        "Gå med A och D (eller piltangenterna) och hoppa med W. Målet du anfaller ligger på andra sidan; ditt eget mål är bakom dig.",
        "Tryck Mellanslag för att skjuta. På marken är det ett skott mot mål, i luften en volley. Håll mot målet för ett hårt, lågt skott, eller bakåt för en lobb.",
        "Tryck E för att hoppa och nicka. En nick högst upp i hoppet skickar bollen mot målet.",
        "Tryck S för att glidtackla. Når du bollen först flyger den iväg; fäller du bara spelaren är det en foul. Den andra ger gult kort och den tredje rött, vilket ger motståndaren ett mål.",
        "Med bollen bakom dig, tryck Mellanslag: från knähöjd och uppåt blir det en cykelspark, på marken en vändning som slutar med ett skott. Springer du bakåt mot en rullande boll vänder du med den av dig själv.",
        "Varje bra tillslag fyller din Super-mätare. När den är full blir nästa skott eller nick en Super: bollen fattar eld och fäller den den träffar.",
      ],
      tips: [
        "Jaga inte bollen ända in i ditt eget målområde: spring förbi den och låt vändningen ta ut den.",
        "Spara din Super till en boll framför mål. Träffar den motståndaren faller hen, men bollen studsar tillbaka.",
        "Glidtackla bara när du når bollen först. Efter två fouls är du en tackling från att ge bort ett mål.",
        "Nickar vinner de höga bollarna. Hoppa tidigt när bollen faller mot dig.",
      ],
      faq: [
        ["Kan jag spela med en vän?", "Ja. På startskärmen finns en länk redo till din vän: skicka den, så börjar matchen på båda skärmarna när hen öppnar den."],
        ["Kan jag spela på mobilen?", "Ja. Vänd mobilen på sidan; med knapparna på skärmen går, hoppar, nickar, glidtacklar och skjuter du."],
        ["Varför räknades inte bollen som låg ovanpå målet?", "Ett mål räknas bara när bollen går in under ribban. Ovansidan av varje mål är stängd med ett nät, och bollen rullar tillbaka i spel."],
        ["Är spelet klart?", "Det är ett speltest: nytt och fortfarande under arbete. Känns något fel, säg till med Rapportera ett problem under spelet."],
      ],
    },
    penalty: {
      intro:
        "Straffläggning är ett gratis straffspel i 3D i webbläsaren. Fem straffar var mot Hops, sedan sudden death: du skjuter och du står i mål. Svep genom bollen för att placera skottet, böj svepet för att skruva in den i krysset, eller chippa över en målvakt som kastar sig för tidigt. I mål läser du skyttens ansats och kastar dig vid skottet. Spela mot Hops på Lätt, Normal eller Svår, eller online mot en vän med en länk. Ingen nedladdning, inget konto och inga pengar: bara fotboll.",
      howTo: [
        "För att skjuta sveper du från bollen mot den punkt i målet du vill träffa. Ju snabbare svep, desto hårdare skott; bara den sista rörelsen räknas, så släpp medan fingret fortfarande rör sig.",
        "Böj svepet för skruv: en båge åt vänster skruvar bollen åt vänster, åt höger åt höger. Ett rakt svep går rakt.",
        "Tryck på Chip (eller håll in Shift på datorn) för en lobb som faller under ribban, perfekt mot en målvakt som går tidigt.",
        "I mål sveper du dit du vill kasta dig. Kasta dig precis vid skottet: för tidigt, så ser en bra skytt det och väljer andra hörnet.",
        "Varje sida skjuter fem straffar. Står det lika blir det sudden death: en straff var tills en gör mål och den andra missar.",
      ],
      tips: [
        "Lågt och hårt i hörnet slår målvakten oftare än ett löst skott i krysset. Spara krysset till riktigt hårda skott.",
        "Byt hörn. På Normal och Svår minns Hops var du skjuter och börjar gissa rätt.",
        "Titta på ansatsen: en bred ansats från ena sidan går oftast snett över. Tryck på Hops ansikte för ett tips.",
      ],
      faq: [
        ["Kan jag skjuta straffar mot en vän?", "Ja. Välj Spela online och skicka länken. Ni väljer samtidigt, skott och räddning, sedan spelas straffen upp på båda skärmarna."],
        ["Är det ett spel om pengar?", "Nej. Straffläggning är ett gratis fotbollsspel utan pengar, utan vadslagning och utan priser. Du spelar för resultatet och din plats på topplistan."],
        ["Kan jag spela på mobilen?", "Ja. Håll mobilen upprätt och svep med tummen. På datorn spelar du med musen."],
        ["Hur skruvar jag bollen?", "Gör svepet böjt. Ju större båge, desto mer skruv, som skruvmätaren visar medan du sveper."],
      ],
    },
    pool: {
      intro:
        "Biljard är ett gratis 8-ball pool-spel direkt i webbläsaren. Spräng triangeln, ta hela eller halva bollar, rensa bordet på din grupp och sänk åttan i det hål du anropar. Bordet beter sig som ett riktigt poolbord: vita kan få följ, back och sidoskruv, bollarna drar med varandra vid träff och studsar korrekt mot banden. Spela mot Hops på Lätt, Medel eller Svår, eller lämna över mobilen och möt en kompis. Ingen nedladdning och ingen registrering.",
      howTo: [
        "Dra var som helst på bordet för att svänga kön runt vita bollen. Kön hoppar aldrig till fingret utan vrids efter hur långt du drar. Tryck på en boll för att sikta rakt mot den, och använd remsan under bordet för riktigt små justeringar.",
        "Dra ner kraftmätaren till höger och släpp för att stöta. Ju längre du drar, desto hårdare stöt. I vyn uppifrån kan du också ta tag i kön bakom bollen och dra tillbaka den.",
        "Tryck på vita bollen i hörnet för att lägga på skruv: träffa lågt för att dra tillbaka vita (back), högt för att den ska rulla vidare (följ), och åt vänster eller höger för sidoskruv.",
        "Första bollen du sänker efter öppningsstöten avgör din grupp: hela (1–7) eller halva (9–15). Sänk alla sju och sedan åttan. Innan åttan väljer du hål, och sänks den i något annat hål förlorar du matchen.",
        "Foul ger motståndaren vit i hand: om du sänker vita, träffar fel grupp först, missar alla bollar eller om ingen boll når ett band efter träffen.",
      ],
      tips: [
        "Tänk ett steg framåt: var stannar vita när du sänkt bollen? Lite back eller följ gör att du får en enkel boll nästa gång.",
        "Vid öppningsstöten ska du träffa främsta bollen fullt och hårt. En mjuk break lämnar triangeln tät och ger motståndaren ett öppet bord.",
        "Har du ingen bra boll att sänka, spela safe: lägg vita bakom dina egna bollar så att motståndaren inte får någon fri stöt.",
      ],
      faq: [
        ["Kan jag spela biljard med en kompis?", "Ja. Välj läget för två spelare på samma enhet och lämna över mobilen efter varje tur, eller dela en dator."],
        ["Vad händer om jag sänker åttan för tidigt?", "Då förlorar du matchen, precis som i riktig 8-ball. Enda undantaget är om åttan går i på öppningsstöten: då läggs den tillbaka på sin plats."],
        ["Hur lägger jag skruv på vita bollen?", "Tryck på den vita bollen i hörnet och dra den röda pricken: lågt för back, högt för följ, åt sidan för sidoskruv. Köspetsen flyttar sig efter det."],
        ["Går det att spela på mobilen?", "Ja. Biljard spelas stående på mobilen, med bordet längs skärmen och reglagen inom räckhåll för tummarna."],
      ],
    },
    seesaw: {
      intro:
        "Gungbräda är ett gratis kooperativt balansspel för två i webbläsaren. Två kompisar delar en planka på ett stöd: hoppa ner på ena änden så slungar den andra änden upp din kompis i luften. Använd kasten för att ta alla godbitar på skärmen. Spela på ett tangentbord, på en mobil med egna knappar för var och en, eller online på två mobiler med en inbjudningslänk. 36 banor i tre världar, med pingviner, kaniner eller salt och peppar.",
      howTo: [
        "Spelare 1 går med A och D, hoppar med W och stampar med S. Spelare 2 använder piltangenterna. På mobilen tar ni var sin sida av skärmen.",
        "Ställ dig på ena änden av gungbrädan. När din kompis landar på den andra änden åker din ände upp och kastar dig i luften.",
        "Ju hårdare landning, desto högre kast: släpp dig ner från ett högt block eller tryck nedåt i luften för att stampa på plankan.",
        "I luften styr du åt vänster eller höger mot en godbit eller en avsats. Ta alla godbitar för att klara banan; var snabb för tre stjärnor.",
      ],
      tips: [
        "Kolla före ett kast att den som ska flyga står längst ut på plankan: där kastar den högst.",
        "Missade du? Plankan blir kvar lutad åt ditt håll, så din kompis behöver bara hoppa upp igen.",
        "Inte på samma ställe? Välj Online och skicka länken: ni spelar på var sin mobil.",
      ],
      faq: [
        ["Kan vi spela på två mobiler?", "Ja. Välj Online, skapa ett bord och skicka länken till din kompis: ni spelar på var sin mobil."],
        ["Kan två spela på en mobil?", "Ja. I Två spelare har var och en knappar på sin sida av skärmen: vänster, höger, hoppa och stampa."],
        ["Hur får jag tre stjärnor?", "Ta alla godbitar snabbt. Varje bana har en måltid: slå den för tre stjärnor, lite längre ger två."],
      ],
    },
    threelegged: {
      intro:
        "Trebensrace är ett gratis trebensrace för par, direkt i webbläsaren. Du och din partner har de inre benen ihopbundna med ett rött band, och ni springer bara bra om ni rör er som en: båda trycker på Steg på varje slag i musiken och på Hopp samtidigt vid varje häck. Tävla mot Hops lag i idrottsdagens pokal på tre lopp, på ett tangentbord (ett eller två par), på en telefon på sidan eller online med upp till fyra par, var och en på sin egen enhet. Ingen nedladdning.",
      howTo: [
        "Tryck på Steg på varje slag. Slagen turas om: på BAND tar de ihopbundna benen ett steg, på UT de yttre. Följ rutorna på stegspåret och tryck när varje ruta når den gula linjen.",
        "Ni trycker båda på varje slag. Exakt i takt och samtidigt tar ni ett helt steg; lite vid sidan vinglar ni och saktar in; ett missat slag (eller två tryck) är ett snubbel, och två i rad får er båda att ramla.",
        "När ”Hoppa samtidigt!” dyker upp trycker ni båda på Hopp inom en kvarts sekund, precis före häcken. För sent och ni springer in i den och faller.",
        "På ett tangentbord tar spelare 1 steg med A och hoppar med W, spelare 2 tar steg med L och hoppar med I; ett andra par använder V och F, N och J. På en telefon på sidan har var och en en stor Steg-knapp och en Hopp-knapp i sitt hörn.",
        "En pokal är tre lopp: Uppvärmning, Häckar och Finalen, lite snabbare varje gång. Varje lopp ger 4, 3, 2 eller 1 poäng efter placering, och paret med flest poäng vinner pokalen.",
      ],
      tips: [
        "Tryck i takt, inte så snabbt du kan: ett extra tryck räknas som ett snubbel.",
        "Räkna högt tillsammans: ”band, ut, band, ut”. Par som pratar håller takten.",
        "En lång svit steg i takt gör er lite snabbare varje gång: ett rent lopp slår ett stressat.",
      ],
      faq: [
        ["Hur många kan spela?", "Två spelare blir ett par. Spela ett par på en telefon, ett eller två par på ett tangentbord, eller 2 till 8 personer online, två i varje par. Hops springer på tomma banor och blir partner med den som kommer ensam."],
        ["Hur vinner man ett trebensrace?", "Genom att hålla takten: ni rör de ihopbundna benen samtidigt och sedan de yttre samtidigt, i en jämn räkning. Korta, jämna steg slår långa och stressade, och att prata (”band, ut”) håller ihop er."],
        ["Är det gratis?", "Ja. Det är gratis i webbläsaren på telefon och dator, utan nedladdning och utan konto."],
        ["Kan jag spela online med vänner?", "Ja. Välj Online och bjud in vänner med en länk eller kod, eller använd snabbmatch. Var och en styr ett ben i ett par på sin egen enhet."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush är ett gratis io-spel för 16 spelare i webbläsaren, och alla spelar för sig själva. Du springer över ett stort pappersgolv och ställer en dominobricka bakom dig vid varje steg: din rad. Paket på golvet fyller på din hand. Välta din rad, så springer en våg genom den från änden närmast dig; varje bricka som faller är en poäng åt dig. En fallande bricka vältar också varje stående bricka alldeles intill, även andras, och de poängen är dina, så spring tvärs genom en motståndares rad innan du vältar. Men om en våg som någon annan startade klättrar upp för hela din rad medan du står vid dess ände blir du nedvält. Spela nu så hamnar du på ett golv där spelet redan är igång, eller öppna ett festrum och bjud in vänner. Ingen klocka, ingen nedladdning och ingen registrering.",
      howTo: [
        "Styr med musen, piltangenterna eller WASD. På mobilen drar du var som helst på golvet så springer du åt det hållet.",
        "Spring över paket för att fylla handen. Varje paket ger fem brickor, och så länge du har några ställer du en vid varje steg.",
        "Välta med mellanslag, ett klick eller den stora Välta-knappen på mobilen. En våg springer genom din rad från närmaste änden och varje fallande bricka ger en poäng. Nästa bricka börjar en ny rad.",
        "En fallande bricka vältar varje stående bricka alldeles intill, vems den än är. Spring tvärs genom en motståndares rad och välta sedan: din våg hoppar över till hans rad och varje bricka av hans som faller blir din poäng.",
        "Håll koll på din rad. När din löpare blinkar rött klättrar en våg du inte startade upp för den. Välta direkt: din egen våg från din ände skyddar dig.",
        "Når någon annans våg den nyaste brickan i din rad medan du står bredvid blir du nedvält och ser ditt slutkort: poäng, största vältning, bästa placering och tid.",
      ],
      tips: [
        "Välta ofta när andra löpare är i närheten. En lång rad är mycket värd men också en lång stubin.",
        "De bästa poängen finns i andras rader. Hitta en lång rad i närheten, spring genom den och välta.",
        "Håll handen full. Utan brickor lämnar du ingen rad och har inget att välta.",
        "Rader som korsar varandra faller tillsammans. Innan du springer genom en lång rad, tänk på vems våg som kan hinna dit först.",
        "En röd ring runt din löpare betyder fara. Att välta direkt är nästan alltid svaret.",
      ],
      faq: [
        ["Vad är Domino Rush?", "Domino Rush är ett io-spel i webbläsaren för 16 spelare. Du lägger en rad dominobrickor medan du springer och vältar den för poäng, och en våg kan hoppa från din rad till andras."],
        ["Spelar man i lag?", "Nej. Alla spelar för sig själva. Hops fyller tomma platser med vanliga namn, så golvet är alltid fullt."],
        ["Hur åker jag ut?", "Bara genom en våg som någon annan startade. Klättrar den upp för din rad till den nyaste brickan medan du står bredvid blir du nedvält. Att välta din egen rad först skyddar dig."],
        ["Förlorar jag mina poäng om jag blir nedvält?", "Nej. Varje bricka som föll åt dig står kvar i din poäng. Spelet tar slut och slutkortet visar din summa."],
        ["Hur spelar jag med vänner?", "Välj Festrum, bjud in med länken eller koden och välj hur många platser som är för människor. Ni springer alla på samma golv och Hops spelar de tomma platserna."],
        ["Är Domino Rush gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta och dator, utan nedladdning eller registrering. Logga in för att komma med på topplistan."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag är ett gratis io-kullespel för 16 spelare direkt i webbläsaren, och alla spelar för sig själva. Solen vandrar över en skolgård och varje spelare kastar en skugga bort från den: lång på morgonen och vid solnedgången, kort mitt på dagen och längre ju större du är. Lägg din skugga på en motståndare så flyter deras sken över till dig. Håll en mindre spelare helt i din skugga en stund så är de tagna, och hälften av deras sken blir ditt. Skuggan under träden är säker, och på natten kan ingen bli tagen. Spela direkt och hamna på en gård där leken redan är igång, eller öppna ett festrum och bjud in kompisar. Ingen tidsgräns, ingen nedladdning, inget konto.",
      howTo: [
        "Styr med musen, piltangenterna eller WASD. På mobilen drar du var som helst på gården så springer du åt det hållet.",
        "Spring över solgnistorna på gården för att plocka upp dem. Varje gnista ger sken, och mer sken gör dig större.",
        "Titta på solen högst upp på skärmen. Skuggorna pekar bort från den: åt väster på morgonen, åt norr mitt på dagen, åt öster vid solnedgången, och de är längst i början och slutet av dagen.",
        "Ställ dig så att din skugga faller på en annan spelare, så flyter deras sken till dig. Är en mindre spelare helt i din skugga en stund är de tagna, och du får hälften av deras sken.",
        "Håll dig undan större spelares skuggor. Medan en täcker hela dig fylls en ring runt dig: rusa ut innan den sluter sig, eller spring in i skuggan under ett träd, där ingen kan ta ditt sken eller ta dig.",
        "Rusa med mellanslag, ett klick eller den runda Rusa-knappen på mobilen. Den är kort och behöver en stund för att laddas, så använd den för att fly eller för att hinna ikapp.",
        "Blir du tagen ser du ditt slutkort: ditt starkaste sken, hur många du tog, din bästa plats och din tid i solen.",
      ],
      tips: [
        "Jaga vid soluppgång och solnedgång. Långa skuggor når långt: då tar de stora de små, och då ska du gömma dig om du är liten.",
        "Mitt på dagen kan du tryggt plocka gnistor ute i det öppna: skuggorna är korta och det är svårt att ta någon.",
        "Bara någon som är större kan ta dig, men allas skuggor kan ta ditt sken. Stå inte still bredvid andra.",
        "Trädens skugga flyttar sig med solen. Kolla var den faller innan du springer dit.",
        "Väldigt mycket sken rinner sakta ut bakom dig som gnistor. Fortsätt röra dig och ta fler för att stanna i topp.",
      ],
      faq: [
        ["Vad är Shadow Tag?", "Shadow Tag är ett io-spel i webbläsaren för 16 spelare där det är skuggorna som tar. Din skugga tar skenet från alla den faller på, och en större spelares skugga kan ta en mindre spelare."],
        ["Spelar man i lag?", "Nej. Alla spelar för sig själva. Hops tar de tomma platserna under vanliga namn, så gården är alltid full."],
        ["Varför kan jag inte ta någon som är större än jag?", "För att ta någon måste den andra spelaren vara helt inne i din skugga, och en skugga är bara lite bredare än spelaren som kastar den. Du kan ändå ta sken från en större spelare."],
        ["Vad händer på natten?", "I slutet av varje dag går solen ner i några sekunder. På natten finns inga skuggor, så ingen tar sken eller blir tagen, och sedan börjar en ny morgon."],
        ["Hur spelar jag med kompisar?", "Välj Festrum, bjud in kompisar med länken eller koden och välj hur många platser som är för människor. Alla springer på samma gård och Hops spelar de tomma platserna."],
        ["Är Shadow Tag gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta och dator, utan nedladdning och utan konto. Logga in för att få upp ditt starkaste sken på topplistan."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir är ett gratis rytmiskt io-spel för 16 spelare direkt i webbläsaren. Du leder en kör av eldflugor genom en muromgärdad trädgård vid midnatt, och hela trädgården följer en takt. Blinka i takt så sjunger din kör: en ring av ljus sprider sig och alla vilda eldflugor inuti ansluter sig till dig. Fortsätt blinka i takt för att bygga en svit, för ju längre den är desto starkare sång, och en starkare sång nära en annan kör tar några av dess eldflugor. Blinkar du ur takt tappar sviten ett steg och du blir tyst en stund: det är tajmingen som vinner, inte farten. Spela och hamna i en trädgård som redan är igång, eller öppna ett festrum och bjud in vänner. Ingen tidsgräns, ingen nedladdning, inget konto.",
      howTo: [
        "Styr din främsta eldfluga med musen, piltangenterna eller WASD. På mobilen drar du var som helst i trädgården så svänger kören åt det hållet.",
        "Lyssna efter takten eller titta på den prickade ringen runt din kör: den sluts runt dig vid varje slag, och prickarna längst ner räknar slagen i varje fras.",
        "Blinka i takt med mellanslag, ett klick eller den runda Blinka-knappen på mobilen. Din kör sjunger och alla vilda eldflugor i ljusringen ansluter.",
        "Blinka slag efter slag för en svit. Varje blink i takt spelar en högre ton, ringen når längre och sången blir starkare.",
        "Sjung nära en annan kör med en starkare sång så byter några av dess eldflugor sida. Ett blink ur takt kostar sviten ett steg och gör dig tyst en stund, och en kör som slutar sjunga löses långsamt upp.",
        "Blir du översjungen när kören nästan är tom skingras den och du ser din sammanfattning: din största kör, hur mycket av trädgården du lyste upp, din bästa svit och din tid.",
      ],
      tips: [
        "Räkna med: ett, två, tre, fyra. Ett jämnt blink på varje slag är värt mycket mer än att trycka snabbt, vilket bara gör dig tyst.",
        "Gå bara på en annan kör när din svit är längre än deras. Kolla innan du kommer nära.",
        "Väldigt stora körer flyger långsammare och är lätta att hinna ikapp. En liten kör med lång svit kan ta eldflugor från en jätte.",
        "Fortsätt blinka även när inget är i närheten. Sviten är redo för nästa strid och kören löses inte upp.",
        "Slå på ljudet: takten tickar mjukt och tonerna du sjunger klättrar med sviten, så du hör när du är i takt.",
      ],
      faq: [
        ["Vad är Firefly Choir?", "Firefly Choir är ett io-spel i webbläsaren som spelas i takt. Alla leder en kör av eldflugor, och att blinka i takt är sättet att samla fler och ta från andra körer."],
        ["Hjälper det att trycka snabbt?", "Nej. Ett blink ur takt kostar sviten ett steg och gör dig tyst en stund, så jämn tajming vinner alltid."],
        ["Hur många spelar i en trädgård?", "Sexton körer. Folk ansluter när de vill och Hops leder varje ledig kör, så trädgården är alltid full."],
        ["Hur spelar jag med vänner?", "Välj Festrum, bjud in vänner med länken eller koden och välj hur många platser som är för människor. Alla leder sin egen kör."],
        ["Är Firefly Choir gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta och dator, utan nedladdning och utan konto. Logga in för att få upp din största kör på topplistan."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight är ett gratis io-spel med drakslag för 16 spelare i lag om två, direkt i webbläsaren. Din drake flyger över ett gyllene molnhav och drar sin lina efter sig. Plocka rullar för att göra linan längre och kapa sedan andras drakar genom att flyga över deras linor. Den gyllene delen av varje lina, alldeles intill draken, är halsen: korsar du den flyger draken iväg för gott. Korsar du en lina längre bak faller bara dess gamla ände av, som rullar vem som helst kan plocka. Spela nu och hamna direkt på en himmel där det redan flygs, eller öppna ett festrum och bjud in vänner. Ingen klocka, ingen nedladdning, ingen registrering.",
      howTo: [
        "Styr med musen, piltangenterna eller WASD. På mobilen drar du var som helst på himlen och draken svänger åt det hållet.",
        "Din drake stannar aldrig. Överallt där den flyger lämnar den sin lina, och linan är lika lång som siffran högst upp på skärmen.",
        "Flyg över rullarna på molnen för att plocka dem: varje rulle ger en meter lina. Gyllene rullar kommer från kapade linor och försvinner efter en halv minut.",
        "Flyg över en annan drakes lina för att kapa den. Vid den glittrande gyllene halsen intill draken flyger den iväg; längre bak kapar du den gamla änden, som faller som rullar.",
        "Håll in Dra (mellanslag, vänster musknapp eller den runda knappen på mobilen) för att flyga snabbare. Dra kostar lina, så spara det till flykt och anfall.",
        "Din partners lina är alltid säker för dig, och din för den. När din hals kapas ser du ditt slutkort: din längsta lina, kapade drakar, din tid i luften och din bästa plats.",
      ],
      tips: [
        "Titta vart andra drakar är på väg, inte bara var de är. Svänger en mot din gyllene hals, sväng skarpt eller dra.",
        "En lång lina ger mycket men är också ett långt mål. Håll den ihoprullad nära din partner.",
        "Kapa andras gamla ändar när de är nära: rullarna faller precis framför dig.",
        "Anfall en hals från sidan, inte rakt framifrån, så att din egen hals blir kvar bakom dig.",
        "Använd Dra i korta stötar. Två sekunder i rätt ögonblick är bättre än tio sekunder bortslösad lina.",
      ],
      faq: [
        ["Vad är Kite Fight?", "Kite Fight är ett io-spel i webbläsaren som bygger på gamla drakslag, där alla försöker kapa varandras linor. Här är varje drakes lina vägen den har flugit, och korsar du den med din drake är den kapad."],
        ["Vad är den gyllene delen av linan?", "Det är halsen: de sista 15 metrarna lina närmast varje drake. Korsa en motståndares hals så flyger draken iväg; håll din egen borta från andra drakar."],
        ["Hur många spelar på en himmel?", "Sexton drakar i åtta lag om två. Folk hoppar in när de vill och Hops flyger varje tom plats, så himlen är alltid full."],
        ["Hur spelar jag med vänner?", "Välj Festrum, bjud in vänner med länken eller koden och välj hur många platser som är för människor. Vänner på platser bredvid varandra flyger i samma lag."],
        ["Är Kite Fight gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta och dator, utan nedladdning och utan registrering. Logga in för att få upp din längsta lina på topplistan."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad är ett gratis io-spel för 16 spelare i lag om två, direkt i webbläsaren. Varje blob är en blank droppe slem på en grön skärmatta: lämna ditt lags område, dra en linje och kom tillbaka för att ta allt som linjen stänger in. Klafsa till motståndare genom att röra deras linjer, väck din partner när hen blir klafsad och sy ihop era rundor till enorma områden. När du spelar hamnar du i ett rum som redan är igång, eller så öppnar du ett festrum och bjuder in vänner. Ingen tidsgräns, ingen nedladdning, inget konto.",
      howTo: [
        "Styr med musen, piltangenterna eller WASD. På mobilen drar du var som helst på mattan, så åker din blob åt det hållet.",
        "I ditt lags område är du säker. Så fort du lämnar det drar din blob en slemlinje efter sig.",
        "Kom tillbaka till ditt område: linjen, och allt den stänger av från mattans kant, blir ditt lags slem. Det randiga området visar vad du skulle ta om du åkte hem nu.",
        "Rör ett annat lags linje för att klafsa till den bloben. Om någon rör din linje, eller du korsar din egen, är det du som blir klafsad.",
        "När din partners linje möter din tar ni båda över på en gång: en söm. En klafsad blob lämnar ett spöke i 5 sekunder; din partner väcker det genom att röra det, en motståndare spräcker det. Man kan väcka bara en gång var 45:e sekund.",
        "När ditt spöke är borta kommer ditt kort: din största del av mattan, hur många du klafsade och hur länge du höll. Spela igen sätter dig bredvid din partner.",
      ],
      tips: [
        "Börja med korta rundor som går ut och in nära varandra: många små, säkra områden växer snabbt.",
        "Håll koll på vem som närmar sig din linje, inte bara vart du åker. Åk hem så fort en motståndare svänger mot dig.",
        "Planera rundor tillsammans: en drar vänster sida, den andra höger, och ni möts i mitten för en söm.",
        "Motståndare är mest sårbara långt från sitt område, med en lång linje bakom sig. Då skär du av den.",
        "Håll dig nära nog din partner för att kunna väcka hen; en väckt blob behåller området och får en sköld i 3 sekunder.",
      ],
      faq: [
        ["Vad är ett io-spel?", "Ett io-spel är ett snabbt flerspelarspel i webbläsaren där många spelare delar en karta och du kan hoppa in när som helst. Goo Squad är ett io-spel om områden: du växer genom att dra rundor och förlorar om någon skär av din linje."],
        ["Hur många spelar i ett rum?", "Sexton: åtta lag om två. I ett festrum tar dina vänner platser och Hops fyller varje tom plats, så rummet är alltid fullt."],
        ["Hur spelar jag med vänner?", "Välj Festrum, bjud in vänner med länken eller koden och välj hur många platser som är för människor. Vänner på platser bredvid varandra spelar i samma lag."],
        ["Har spelet en tidsgräns?", "Nej. Som andra io-spel fortsätter det hela tiden: du spelar tills du blir klafsad och hoppar sedan in igen."],
        ["Är Goo Squad gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta och dator, utan nedladdning och utan konto. Logga in för att få ditt största område på topplistan."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up är ett gratis sällskapsspel online för 2 till 8 vänner, direkt i webbläsaren. Var och en spelar en liten rund vän av lera, och en bana är klar först när alla har gått igenom dörren. Tunga lådor behöver flera vänner som knuffar samtidigt, höga avsatser når ni bara via någons huvud, och plattor håller grindar öppna bara så länge någon väntar på dem. Spela upp till fyra vid ett tangentbord, två på en liggande mobil eller 2 till 8 online, var och en på sin enhet. Tio handgjorda banor i Solnedgångskullarna, ingen nedladdning.",
      howTo: [
        "Gå åt vänster och höger och hoppa. Vid ett tangentbord använder spelare 1 A, D och W, spelare 2 piltangenterna, spelare 3 J, L och I och spelare 4 F, H och T. På en liggande mobil har varje vän knappar på sin egen sida.",
        "Ta nyckeln och bär den till dörren. När den är öppen måste alla gå in: banan är klar när den sista vännen är igenom.",
        "En låda visar hur många vänner som måste knuffa den samtidigt (aldrig fler än som spelar). I en grop blir den en bro, mot en avsats ett trappsteg.",
        "Är en avsats för hög står en vän still och en annan hoppar upp på hens huvud och vidare upp.",
        "Plattor håller sin grind öppen, eller sin bro på plats, bara så länge tillräckligt många vänner eller en låda står på dem. Taggarna skickar den som rör dem tillbaka till starten.",
      ],
      tips: [
        "Prata innan ni går: nästan varje bana behöver någon som väntar på en platta eller är trappsteg åt de andra.",
        "Ställ dig inte på en vän som ska hoppa: din vikt stoppar hoppet.",
        "Tre stjärnor: alla inne, ingen faller och ni slår banans tid.",
      ],
      faq: [
        ["Hur många kan spela Huddle Up?", "2 till 8. Upp till fyra vid ett tangentbord, två på en mobil eller 2 till 8 online, var och en på sin enhet."],
        ["Hur spelar vi online?", "Välj Online och bjud in vänner med en länk eller kod, eller hitta en grupp med snabbmatchning. Var och en styr sin egen vän."],
        ["Är Huddle Up gratis?", "Ja. Det är gratis i webbläsaren på mobil och dator, utan nedladdning och utan konto."],
        ["Vad händer om någon går mitt i en bana?", "Banan fortsätter med dem som är kvar, och lådor och plattor kräver färre vänner."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove är ett gratis eld- och vattenspel för två, direkt i webbläsaren. Wick är gjord av eld och Drip av vatten: Wick går genom lava, Drip genom havet, och varje ö klarar ni bara genom att hjälpa varandra. Spela på ett tangentbord (WASD och piltangenterna), på en mobil på tvären med varsin knappsats, eller online på två enheter, med en väns länk eller snabbmatchning. Tio handgjorda banor på Fyröarna, ingen nedladdning.",
      howTo: [
        "Wick går med A och D och hoppar med W. Drip använder piltangenterna. På en mobil på tvären sitter Wicks knappar till vänster och Drips till höger.",
        "Lava gör inget med Wick och havet gör inget med Drip. Kliver någon i den andras pöl får ni båda börja om. Lila tjära skickar tillbaka vem som helst.",
        "Wick plockar de orange gnistorna, Drip de blå pärlorna.",
        "Ställ dig på en platta för att öppna dess grind eller tända dess ljusbro. Ofta håller den ena plattan medan den andra går igenom.",
        "När Wick står på ett ånghål stiger ånga och bär upp Drip. Ni är klara när var och en står i sin egen dörr: soldörren för Wick, vågdörren för Drip.",
      ],
      tips: [
        "Prata med varandra: nästan varje bana kräver att den ena väntar på en platta eller ett ånghål medan den andra går.",
        "Den andras pöl är aldrig bredare än ett hopp: ta sats.",
        "Tre stjärnor: kom hem, plocka alla gnistor och pärlor och slå banans tid.",
      ],
      faq: [
        ["Är Cinder Cove ett eld- och vattenspel?", "Ja. Det är ett eget samarbetsspel med eld och vatten, gjort för GameLake: den ena är eld, den andra vatten, och var och en kan bara gå genom sina egna pölar."],
        ["Kan vi spela på två enheter?", "Ja. Välj Online och skicka länken till din vän, eller använd snabbmatchning för att spela med någon ny. Var och en styr sin figur på sin egen enhet."],
        ["Kan två spela på en mobil?", "Ja. Håll mobilen på tvären: Wicks knappar sitter till vänster och Drips till höger."],
        ["Är Cinder Cove som Fireboy and Watergirl?", "Gillar du eld- och vattenpussel som Fireboy and Watergirl spelar Cinder Cove i samma anda: två vänner, en av eld och en av vatten, var och en med egna pölar, ädelstenar och dörr. Det är ett eget spel med egna figurer och banor och hör inte till den serien."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring är ett gratis samarbetsspel för två i webbläsaren, ett plattformsspel där ni hjälps åt. Rosa och Blu, två små lyktandar, hålls ihop av ett enda glödande snöre, och varje hustak öppnas först när ni båda tagit er till lyktdörren. Spela på samma tangentbord (WASD och piltangenterna), på samma mobil med varsin knappsats, eller online på två mobiler med en inbjudningslänk. 48 handgjorda banor i fyra världar (Lyktornas hustak, Urverkstornet, Snöpasset och Festnatt), ingen nedladdning.",
      howTo: [
        "Rosa går med A och D, hoppar med W och drar med S. Blu använder piltangenterna. På mobil tar ni var sin sida av skärmen.",
        "Snöret är kort: när det är spänt håller det dig tillbaka, och den som står på fast mark håller kvar den som hänger i luften.",
        "Rosa block bär bara Rosa och blå block bär bara Blu. Sten bär båda. Rosa väggar stoppar Rosa men släpper igenom Blu, och blå väggar fungerar tvärtom.",
        "Ställ dig på en tryckplatta för att öppna dess grind eller tända en ljusbro. Taggar skickar er båda tillbaka till början av banan.",
        "Stå på fast mark och håll in Dra för att dra in din partner, även upp för en vägg som är för hög att hoppa över. Ta er båda in i lyktdörren för att klara banan, och plocka de tre stjärnorna på vägen.",
      ],
      tips: [
        "Prata ihop er: på de flesta banor måste en av er vänta, hålla en tryckplatta eller förankra snöret medan den andra rör sig.",
        "Nådde du inte upp till en avsats? Låt den som kan klättra gå först och dra sedan upp den andra.",
        "Hänger du i snöret? Tryck vänster eller höger för att svinga mot en stjärna.",
      ],
      faq: [
        ["Kan vi spela på två mobiler?", "Ja. Välj Online, skapa ett bord och skicka länken till din kompis: ni spelar på var sin mobil."],
        ["Kan två personer spela på en mobil?", "Ja. I Två spelare får ni var sin uppsättning knappar på er egen sida av skärmen: gå, hoppa och dra."],
        ["Hur får jag tre stjärnor?", "Samla alla tre stjärnorna på en bana innan ni båda går in genom dörren. Vissa stjärnor ligger där bara Rosa eller bara Blu kommer åt."],
        ["Vad är nytt i Festnatt?", "Ballonger som kastar upp dig (håll in Hoppa när du landar för ett högre studs), papperslyktor som tänder lyktbroarna i några sekunder och krokar: håll in Dra i luften för att hänga kvar, så kan din partner svinga över under dig."],
      ],
    },
    thisorthat: {
      intro:
        "Spela Antingen eller gratis online med din partner: välj det kort du gillar mest och gissa sedan vilket kort den andra valde. Ett mjukt sätt att ta reda på hur väl ni känner varandra. Spela på samma mobil, tillsammans online via en länk, eller prova Dagens 5, samma fem frågor för alla varje dag. 100 frågor i fem paket: Vardag, Dejtkväll, Resor, Mat och Drömmar.",
      howTo: [
        "Välj ett frågepaket (eller Mix) och antal rundor och tryck sedan på Starta. På en mobil turas ni om och skickar den vidare, online använder ni var sin mobil.",
        "I varje runda trycker du på det kort du gillar mest och låser ditt val. Ditt val är hemligt tills det avslöjas.",
        "Gissa sedan vilket kort din partner valde. Varje rätt gissning ger dig en poäng.",
        "Avslöjandet visar båda valen. Likadana val är ett litet gulligt ögonblick, olika val är något nytt att fråga om.",
        "I slutet berättar Hops hur synkade ni var och föreslår något som är värt att prata om. Tryck på Fortsätt upptäcka varandra för en ny omgång frågor.",
      ],
      tips: [
        "Det finns inga fel svar. Ett annorlunda val är ingen miss, det är en historia du inte har hört än.",
        "Fråga varför. Det bästa med spelet är samtalet efter varje avslöjande.",
        "Prova ett paket du annars inte skulle välja: Drömmar lockar fram stora svar och Dejtkväll passar bra på en första dejt.",
        "Spela Dagens 5 tillsammans varje kväll: fem frågor tar ungefär tre minuter och frågorna byts ut varje dag.",
        "Distansförhållande? Skapa ett bord online och skicka länken. Ni ser varandras svar samtidigt.",
      ],
      faq: [
        ["Hur spelar man Antingen eller med sin partner?", "Varje runda visar två kort. Ni väljer båda i hemlighet det ni gillar mest och gissar sedan vad den andra valde. Efter avslöjandet ser ni vilka val som matchade, vad som överraskade och vem som gissade rätt."],
        ["Kan vi spela Antingen eller online som par?", "Ja. Välj **Online**, skapa ett bord och skicka länken till din partner. Ni spelar på var sin mobil och båda svaren avslöjas samtidigt."],
        ["Finns det en daglig version?", "Ja. Dagens 5 är fem nya frågor varje dag, likadana för alla, och den räknas med i din dagliga svit. Spela den tillsammans på en mobil."],
        ["Hur många frågor finns det?", "Det finns 100 frågor i fem paket: Vardag, Dejtkväll, Resor, Mat och Drömmar. Ett spel använder 8 eller 12 av dem, och spelet undviker frågor du nyligen har sett så att det håller sig fräscht."],
        ["Vad händer om vi ofta väljer olika?", "Det är ett bra tecken, inte ett dåligt. Olika val är det mest intressanta: varje val är något litet ni just har lärt er om varandra."],
      ],
    },
    bingo: {
      intro:
        "Spela bingo gratis online: välj 75-bollsbingo (den amerikanska varianten med en bricka på 5 × 5 och en gratisruta) eller 90-bollsbingo (den brittiska varianten med brickor på tre rader). Hops ropar upp numren, du markerar dem och ropar bingo först för varje vinst: en rad och sedan full bricka, eller en rad, två rader och full bricka. Spela mot Hops och två vänner, spela online med upp till 8 personer, eller använd utroparläget för att köra bingo hemma med utskrivbara brickor. Inga pengar, ingen registrering.",
      howTo: [
        "Välj 75 eller 90 bollar, en eller två brickor och hur snabbt numren ropas upp. Starta sedan.",
        "Hops ropar upp en boll med några sekunders mellanrum. Finns numret på din bricka trycker du på det för att markera det (eller slår på automarkering).",
        "Vinsten som spelas om lyser upp: först en rad, sedan två rader (90 bollar) och full bricka. Fyll den och tryck på den stora knappen före alla andra.",
        "Utroparläget är till för bingo hemma: dra bollarna, visa tavlan på en tv eller dator, läs upp numren högt och skriv ut sex brickor att spela med.",
      ],
      tips: [
        "Spela med två brickor för fler chanser, när du har blivit snabb på att markera.",
        "Lär mig lyser upp uppropade nummer som du missade och visar vad du fortfarande behöver för vinsten.",
        "På 90-bollsbrickor ska du hålla koll på raden med minst antal nummer kvar: den är din bästa chans till en rad.",
        "Hops vänner ropar bingo en stund efter att de har vunnit, så ett snabbt tryck räcker fortfarande för att ta vinsten.",
      ],
      faq: [
        ["Hur spelar man bingo?", "Alla har en bricka med nummer. En utropare drar bollar en i taget, och du markerar varje nummer som finns på din bricka. Den som först fyller mönstret som spelas om (en rad eller full bricka) ropar bingo och vinner den vinsten."],
        ["Vad är skillnaden mellan 75-bollsbingo och 90-bollsbingo?", "75-bollsbingo spelas i USA på en bricka på 5 × 5 under bokstäverna B I N G O, med en gratisruta i mitten. 90-bollsbingo är den brittiska och europeiska varianten, med brickor på 3 rader och 9 kolumner och vinster för en rad, två rader och full bricka."],
        ["Kan jag spela bingo online med vänner?", "Ja. Välj Spela online, sedan Spela mot en vän, och skicka länken. Upp till 8 personer kan vara med. Bordet ropar upp numren och kontrollerar varje vinst."],
        ["Kan jag använda det som bingoutropare?", "Ja. Utroparläget drar bollarna, visar varje uppropat nummer på en tavla, läser upp dem högt och skriver ut brickor, så du kan köra bingo hemma eller i klassrummet."],
        ["Är det bingo med riktiga pengar?", "Nej. Bingo på GameLake är bara på skoj: gratis, utan pengar, utan insatser och utan registrering."],
      ],
    },
    xmasquiz: {
      intro:
        "Spela Julquiz gratis online: 130 julfrågor i fem paket (julfrågor, julfilmer, jullåtar, gåtor och emojiquiz), med fyra svarsalternativ var och en klocka som ger bonuspoäng. Spela själv, skicka runt en telefon vid julbordet i partyläget, ta Dagens fem varje dag, eller spela online med upp till 8 vänner som alla svarar på samma fråga samtidigt. Varje svar kommer med en rolig fakta, och du behöver varken registrera dig eller ladda ner något.",
      howTo: [
        "Välj ett paket: julfrågor, filmer, låtar, gåtor, emoji eller mix, och välj 10, 15 eller 20 frågor.",
        "Läs frågan och tryck på ett av de fyra svaren innan tidsstapeln tar slut. Rätt svar ger 100 poäng, plus upp till 100 till för snabbhet.",
        "Efter varje fråga ser du rätt svar och en rolig fakta. Tryck på Nästa fråga för att gå vidare.",
        "Partyläge: 2 till 6 personer turas om på en telefon, var och en med sina egna frågor. Online: alla svarar på samma fråga samtidigt, och de första som svarar rätt får extrapoäng.",
      ],
      tips: [
        "Läs alla fyra svaren innan du trycker: de felaktiga ligger ofta nära.",
        "I emojiquizet kan du säga emojierna högt: de stavar oftast ut titeln i ordning.",
        "Gåtorna beskriver något du ser vid jul: föreställ dig rummet på julaftons morgon.",
        "Kört fast? Lär mig visar rätt svar och historien bakom (men Dagens fem spelar du på egen hand).",
      ],
      faq: [
        ["Vilka är bra julfrågor?", "Bra julfrågor blandar traditioner (var julgranen har sitt ursprung: Tyskland), filmer (vart familjen flyger i Ensam hemma: Paris), låtar och gåtor. Det här quizet har 130 av dem i fem paket, alla med en rolig fakta."],
        ["Hur spelar man julquiz med familjen?", "Välj Party, välj 2 till 6 spelare och skicka telefonen runt. Var och en svarar på sin egen fråga medan de andra väntar, och den som får högst poäng vinner. Eller spela online så att alla svarar på sin egen telefon."],
        ["Kan vi spela julquiz online tillsammans?", "Ja. Välj Spela online och Spela mot en vän, skicka länken så kan upp till 8 personer vara med. Alla får samma fråga samtidigt, på sitt eget språk."],
        ["Finns det ett nytt julquiz varje dag?", "Ja. Dagens fem har fem nya frågor varje dag, likadana för alla, så ni kan jämföra poäng."],
        ["Är det gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta och dator, utan konto och utan nedladdning."],
      ],
    },
    hopsketch: {
      intro:
        "Spela Hopsketch, ett gratis rita-och-gissa-spel i webbläsaren för 2 till 8 spelare: i varje runda väljer en person ett ord och ritar det, medan alla andra tävlar om att skriva rätt ord först. Bokstäver du gissar på rätt plats fylls i bland dina luckor, och den som först skriver hela ordet vinner rundan. Online går kompisarna med via en länk från sin egen mobil eller dator, och på en enhet skickar ni den runt. Timer, bokstavstips och utmärkelser på slutet gör det till ett perfekt partyspel, helt utan registrering eller nedladdning.",
      howTo: [
        "Välj Online och Spela mot en vän, bestäm antal spelare, rundor och sekunder och skicka länken. Värden startar när alla har gått med (eller spela På samma enhet och skicka den runt).",
        "När det är din tur väljer du ett av tre ord: lätt, medel eller svårt. Svårare ord ger fler poäng.",
        "Rita det innan tiden går ut. Inga bokstäver eller siffror! Du har penna, märkpenna, fyllning, suddgummi, färger och tre storlekar.",
        "Alla andra skriver sina gissningar. Bokstäver på rätt plats fylls i bland dina egna luckor och ger några poäng, och den som först skriver hela ordet vinner rundan. Felgissningar syns för alla, och Hops viskar till dig när du är nära.",
        "Luckorna visar hur många bokstäver ordet har, och bokstäver dyker upp för alla vid halva tiden och när en fjärdedel återstår. När alla har ritat vinner den som har mest poäng.",
      ],
      tips: [
        "Rita den stora formen först och lägg sedan till en detalj som avslöjar den: öron och morrhår förvandlar en cirkel till en katt.",
        "För svåra ord: rita delarna. ”Sandslott” är en hink sand och ett slott.",
        "Gissare: fortsätt skriva. Varje bokstav på rätt plats fylls i bland dina luckor, och felgissningar kostar ingenting.",
        "Titta på luckorna: antalet bokstäver och mellanrum begränsar ganska mycket.",
      ],
      faq: [
        ["Hur spelar man rita och gissa?", "En spelare får ett hemligt ord och ritar det utan bokstäver eller siffror, medan de andra skriver gissningar. Bokstäver på rätt plats fylls i, och den som först skriver hela ordet vinner rundan och flest poäng. Alla får en tur att rita."],
        ["Hur många kan spela?", "2 till 8 spelare. Online spelar alla på sin egen enhet med en inbjudningslänk. På en enhet ritar den som är på tur, och de andra skriver sina gissningar på den i tur och ordning."],
        ["Hur räknas poängen?", "Skriver du ordet vinner du rundan: upp till 150 poäng, och färre ju mer tid som går. Varje bokstav du får på rätt plats innan dess ger 5. Svårare ord ger fler poäng, och den som ritar får hälften av vinnarens poäng."],
        ["Är Hopsketch gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta och dator, utan konto, utan nedladdning och utan reklam i spelet."],
        ["Kan jag spela rita och gissa online med vänner?", "Ja. Välj Online och sedan Spela mot en vän, och skicka länken eller koden. Upp till 8 personer kan gå med vid samma bord."],
      ],
    },
    hangman: {
      intro:
        "Spela Hänga gubbe gratis online i webbläsaren: gissa det dolda ordet en bokstav i taget innan gubben i galgen är färdigritad. Varje ord har en kategori som ledtråd, till exempel Frukt eller Fåglar. På Lätt får du 10 missar, på Normal 7 och på Svår 5, och du får ett nytt Dagens ord varje dag, 2 spelare på samma enhet och onlinebord för 2 till 6 vänner.",
      howTo: [
        "Ett dolt ord väntar bredvid galgen, med en bricka för varje bokstav. Kategorin ovanför visar vad det är för slags ord.",
        "Tryck på en bokstav på tangentbordet eller skriv den. Finns den i ordet dyker den upp i varje ruta där den hör hemma.",
        "Finns den inte ritas en del till: gubbens huvud, kropp, armar och ben (på Lätt byggs galgen först).",
        "Hitta hela ordet innan missarna tar slut. En ledtråd per omgång vänder en bokstav åt dig, och de streckade konturerna visar hur många försök som är kvar.",
        "Färre missar ger fler stjärnor. Dagens ord är detsamma för alla den dagen, och med 2 spelare skriver en person in ett hemligt ord som den andra ska gissa.",
      ],
      tips: [
        "Börja med vokalerna: E och A finns i de flesta ord och visar snabbt hur ordet ser ut.",
        "Prova sedan de vanliga konsonanterna, som N, R, T, S och L, före de ovanliga som Q, X och Z.",
        "Använd kategorin: när några bokstäver syns kan du tänka på ord ur gruppen som passar i luckorna.",
        "Kört fast? Tryck på Lär mig så föreslår Hops den bokstav som finns i flest ord som fortfarande passar.",
      ],
      faq: [
        ["Hur spelar man Hänga gubbe?", "En spelare tänker ut ett ord och ritar en ruta för varje bokstav, och den andra gissar bokstäver. En rätt bokstav fyller i sina rutor, en fel lägger till ett streck i teckningen. Gissa ordet innan teckningen är färdig för att vinna."],
        ["Vilken är den bästa första bokstaven i Hänga gubbe?", "E är den vanligaste bokstaven i svenska ord, följd av A, N, R och T. Börjar du med vokaler ser du ordets form snabbast."],
        ["Hur många missar får man?", "Här får du 10 missar på Lätt (galgen ritas också), 7 på Normal och i Dagens ord, och 5 på Svår, där armar och ben kommer två och två."],
        ["Kan jag spela Hänga gubbe med en vän?", "Ja. Välj 2 spelare för att turas om att skriva in ett hemligt ord på en enhet, eller Online och sedan Spela mot en vän för att spela med 2 till 6 personer: en person skriver in ett hemligt ord, de andra gissar bokstäver i tur och ordning, och jobbet att välja ord går runt bordet varje runda."],
      ],
    },
    wordladder: {
      intro:
        "Spela Ordstege gratis online: gör om startordet till målordet genom att byta en bokstav i taget. Varje steg måste vara ett riktigt ord, till exempel KALL, KALK, BALK, BARK, BARN. Lätt har ord med 3 bokstäver, Medel 4 och Svår 5. Du får en ny dagsstege varje dag och kan tävla mot en vän.",
      howTo: [
        "Du börjar längst ner på stegen med startordet. Målordet väntar högst upp.",
        "Tryck på en bokstav i ditt ord och sedan på den nya bokstaven på tangentbordet. Om det nya ordet finns blir det nästa pinne. Du kan också skriva ett helt ord och trycka på Enter.",
        "Byt exakt en bokstav per steg och låt bokstäverna sitta kvar på sina platser. Ett ord som inte finns i listan, eller ett byte av fler än en bokstav, godkänns inte.",
        "Par är det minsta antal steg som stegen går att klättra på. Nå målet på par för tre stjärnor. Med Ångra tar du tillbaka ett steg när som helst.",
        "Visa steg spelar nästa pinne åt dig, men kostar en stjärna. Dagens stege har 4 bokstäver och är densamma för alla den dagen.",
      ],
      tips: [
        "Titta på målordet först och räkna bokstäverna som redan stämmer. Byt de som skiljer sig, en i taget.",
        "Vokaler är svårast att byta. Planera steget där en vokal ändras tidigt, medan du fortfarande har gott om utrymme.",
        "Om du kör fast kan du byta en bokstav som redan är rätt för ett steg. En omväg på en pinne öppnar ofta vägen.",
        "Håll koll på Hops: han berättar om ett steg tog dig närmare, höll dig på samma avstånd eller längre bort.",
      ],
      faq: [
        ["Hur fungerar en ordstege?", "Du byter en bokstav i taget för att ta dig från startordet till målordet, och alla ord däremellan måste vara riktiga ord. Från KALL till BARN går det så här: KALL, KALK, BALK, BARK, BARN."],
        ["Vem uppfann ordstegen?", "Lewis Carroll, författaren till Alice i Underlandet, publicerade den som ”Doublets” 1879. Han förvandlade HEAD till TAIL och APE till MAN."],
        ["Är Ordstege gratis?", "Ja. Du spelar gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Kan jag spela Ordstege med en vän?", "Ja. Välj Race och sedan Spela mot en vän för att skicka en länk. Ni får samma stege, och den som först når målet vinner."],
      ],
    },
    groups: {
      intro:
        "Ordgrupper är ett gratis spel där du hittar kopplingar mellan ord: sexton ord döljer fyra grupper om fyra, och du ska hitta vad som förenar dem. Vissa ord passar i två grupper, så tänk efter innan du skickar in. Fyra misstag och omgången är slut. Spela från Lätt till Svår, ta dagens bräde eller tävla mot en vän.",
      howTo: [
        "Titta på de sexton orden och hitta fyra som har något gemensamt: en sorts sak, ett ord som passar i en lucka eller ett dolt mönster.",
        "Tryck på de fyra orden och sedan på Skicka. En rätt gissning förvandlas till ett färgat fält med gruppens namn.",
        "En felaktig gissning kostar ett av dina fyra röda häftstift. Om tre av dina fyra ord var rätt berättar Hops att du bara är ett ord ifrån.",
        "Grupperna finns i fyra nivåer, färgade gul (lättast), grön, blå och rosa (ordlekar). Lätta bräden använder de två första, Medel har en av varje och Svår lutar sig mot de klurigaste.",
        "Blanda flyttar runt orden, vilket ofta visar en koppling du missat. Med Lär mig nämner Hops den lättaste gruppen som är kvar och ger dig ett av orden i den.",
      ],
      tips: [
        "Hitta först ett ord som bara kan höra till en grupp och bygg gruppen runt det.",
        "Se upp för villospår: om fem ord verkar passa i en grupp hör ett av dem hemma någon annanstans.",
        "Säg orden med en lucka framför eller bakom, som ___FISK eller ELD___. Grupper med luckor är svåra att se i början.",
        "Titta inuti långa ord efter dolda djur, siffror eller andra ord. Den rosa gruppen är oftast en ordlek.",
      ],
      faq: [
        ["Hur spelar man ett spel med ordkopplingar?", "Hitta fyra grupper med fyra ord som har något gemensamt. Välj fyra ord och skicka in. Du kan göra fyra misstag innan omgången tar slut."],
        ["Är Ordgrupper som andra spel med ordkopplingar?", "Ja. Om du gillar Connections i New York Times känns idén bekant. Ordgrupper har egna bräden på åtta språk, en Lär mig-knapp och tävling mot en vän."],
        ["Finns det ett dagligt pussel i Ordgrupper?", "Ja. Dagens bräde är detsamma för alla den dagen, och du kan dela ditt resultat som färgade rutor utan att avslöja svaren."],
        ["Är det gratis?", "Ja. Du spelar gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    crossword: {
      intro:
        "Ett gratis korsord varje dag på ett fullt 9×9-rutnät, och nya korsord när du vill, i Lätt, Medel och Svår. Rutnätet är alltid fullt; nivån ändrar bara hur svåra orden och ledtrådarna är. Lös det själv, tävla mot en vän på samma rutnät eller fyll i ett tillsammans.",
      howTo: [
        "Välj Lätt, Medel eller Svår och tryck på Spela. Varje nivå har samma fulla 9×9-rutnät; de svårare har ovanligare ord och knepigare ledtrådar.",
        "Tryck på en ruta och skriv med tangenterna på skärmen eller ditt eget tangentbord. Tryck på samma ruta igen för att växla mellan vågrätt och lodrätt.",
        "Ledtråden till ordet du står i visas ovanför rutnätet (bredvid på datorn). Med pilarna, eller Tab och Enter, går du till nästa.",
        "Kontrollera färgar fel bokstäver röda, Visa fyller i rutan du står i och Blyerts skriver grått medan du är osäker. Tryck på klockan för att pausa: rutnätet döljs tills du är tillbaka.",
        "Fyll i varje ruta rätt för att bli klar. Spela med en vän ger dig en bordskod: i Utmaning löser ni samma rutnät var för sig och den snabbaste vinner, i Tillsammans fyller ni i ett rutnät sida vid sida.",
      ],
      tips: [
        "Börja med ledtrådarna du är säker på. Korsande bokstäver gör resten mycket enklare.",
        "Korta ord med vanliga bokstäver (vokaler, S, T, R) är bäst att börja med.",
        "Använd Kontrollera före Visa: då får du veta vilka bokstäver som är fel utan att svaret avslöjas.",
      ],
      faq: [
        ["Finns det ett nytt korsord varje dag?", "Ja. Dagens korsord byts vid midnatt och är detsamma för alla spelare, med en egen topplista."],
        ["Är korsordet gratis?", "Ja, helt gratis i webbläsaren, utan nedladdning eller konto."],
        ["På vilka språk finns ledtrådarna?", "Engelska, spanska, portugisiska, turkiska, franska och tyska. Varje version har egna ord och ledtrådar, inte översättningar."],
        ["Hur börjar man med ett korsord?", "Läs alla ledtrådar en gång och fyll först i dem du är säker på, gärna korta ord. Varje svar ger bokstäver till orden som korsar det, så resten blir lättare."],
        ["Hur blir man bättre på korsord?", "Spela lite varje dag: dagens korsord tar några minuter. Använd Kontrollera före Visa så att du hittar svaret själv, och gå från Lätt till Svår när Lätt går snabbt."],
      ],
    },
    bubbleshooter: {
      intro:
        "Spela Bubble Shooter gratis i webbläsaren: sikta med den lysande kanonen, studsa skotten mot väggarna och para ihop tre bubblor i samma färg så att de spricker. Spela oändligt många nivåer på ett lugnt midnattsbräde. Varje nivå har sitt eget mål och ett begränsat antal skott: rensa brädet, befria de instängda lyktorna, släpp ner bubblor eller nå en viss poäng. Specialbubblor, intjänade boosters och upp till tre stjärnor per nivå. Ingen nedladdning, gjort för mobilen.",
      howTo: [
        "Dra var som helst ovanför kanonen för att sikta och släpp för att skjuta. På pekskärm kan du också dra i sidled längs remsan längst ner (där fickorna sitter) och släppa där, så att tummen aldrig skymmer sikteslinjen. På dator siktar du med piltangenterna och skjuter med blanksteg.",
        "Din bubbla fastnar där den nuddar en annan bubbla eller taket. Para ihop tre eller fler i samma färg så spricker de. Bubblor som inte längre hålls uppe av något faller ner i de fem poängfickorna längst ner, värda 100, 250, 500, 250 och 100 poäng.",
        "Varje nivå visar sitt mål och hur många skott du har kvar högst upp: Rensa brädet, Befria de instängda lyktorna (få deras bubblor att falla), Släpp ner ett antal bubblor eller Nå en viss poäng. Skott du har kvar när du vinner ger bonuspoäng.",
        "Tryck på kanonen (eller tryck S) för att byta mot nästa bubbla. Du får bara färger som fortfarande finns kvar på brädet.",
        "Specialbubblor dyker upp längs vägen: Bomb, Regnbåge, Stjärna, Is och Kedjad. Dina boosters (Eldklot, Bombskott, Regnbågsskott och Lång sikte) finns under brädet: tryck på en, eller tryck 1 till 4, för att ladda den.",
        "På senare nivåer sänks taket en rad var några skott (på Svår redan från första nivån). Om en bubbla tar sig över linjen längst ner, eller om skotten tar slut innan du når målet, är det bara att försöka igen.",
      ],
      tips: [
        "Kapa i stället för att bara spränga: spräng de få bubblor som en stor klunga hänger i, så faller hela klungan, och varje bubbla som faller ger mer poäng än en som spricker.",
        "Släpp klungorna över mitten: fallande bubblor landar ungefär under platsen där de hängde, och mittenfickan är värd 500.",
        "Håll kombon igång. Varje skott i rad som får något att spricka höjer multiplikatorn, upp till dubbla poäng, så ett skott som inte träffar något kostar mer än du tror.",
        "Använd väggarna. Med ett studsskott kommer bubblan bakom hinder och in i luckor du inte når rakt framifrån.",
        "Tina Is-bubblor och befria Kedjade bubblor genom att spräcka något precis bredvid dem innan du räknar med dem.",
        "Spara dina boosters till de nivåer som behöver dem: ett Eldklot genom mitten av en bossnivå är värt mycket mer än på ett lätt bräde.",
        "Varje färg har sin egen symbol (hjärta, stjärna, blad, droppe, måne och blomma), så du kan para ihop efter form också. Kört fast? Tryck på Lär mig så visar Hops det bästa skottet.",
      ],
      faq: [
        ["Hur vinner man i Bubble Shooter?", "Nå nivåns mål innan skotten tar slut och innan någon bubbla tar sig över linjen längst ner. Att rensa hela brädet ger alltid vinst, oavsett mål. Sikta på bubblor som håller uppe stora grupper: allt under dem faller på en gång."],
        ["Hur många nivåer finns det?", "Det finns inget slut. Lätt, Medel och Svår är var sin resa med nivå 1, 2, 3 och så vidare, och dina framsteg och stjärnor sparas separat för varje svårighetsgrad. Varje nivå bygger på en form (rader, hjärta, diamant, båge, kolumner, sicksack, tratt, ringar eller vingar) och är likadan för alla spelare. Det blir svårare steg för steg, och var tionde nivå är en tuffare bossnivå."],
        ["Hur befriar jag lyktorna?", "Lyktor sitter instängda i bubblor som aldrig matchar någon färg. För att befria en får du dess bubbla att falla: spräng eller kapa bubblorna som förbinder den med taket, så ramlar den loss och svävar iväg. Titta på vad som håller upp lyktan, inte på lyktan själv."],
        ["Vad gör specialbubblorna?", "Bomb sprängs och tar med sig två ringar av bubblor runt omkring när ditt skott nuddar den eller något bredvid den spricker. Regnbåge passar ihop med vilken färggrupp som helst. Stjärna spränger alla bubblor i den färg du träffar den med. Is matchar inte förrän en bubbla bredvid spricker och tinar den. Kedjad sitter kvar även när allt runt omkring är lossat, tills en bubbla bredvid den spricker."],
        ["Hur får jag boosters?", "Du börjar med några stycken och tjänar fler genom att spela, aldrig genom att betala: klara en nivå med 3 stjärnor för första gången, klara var femte nivå och vinn Dagens pussel. Eldklot bränner rakt igenom alla bubblor i sin väg och studsar mot väggarna. Bombskott sprängs där det landar. Regnbågsskott spränger alla färggrupper det nuddar. Lång sikte visar hela sikteslinjen och var bubblan landar under 4 skott."],
        ["Hur fungerar stjärnorna?", "Du får en stjärna för att vinna en nivå. Stjärnfältet högst upp visar poängen för andra och tredje stjärnan. Stora nedfall, mittenfickan, kombos och överblivna skott (varje skott ger bonus) är det som ger tre."],
        ["Vad är skillnaden mellan Lätt, Medel och Svår?", "Lätt börjar med färre färger, visar hela sikteslinjen och håller taket stilla mycket längre. Medel och Svår börjar med fler färger och rader och visar en kortare sikteslinje, och på Svår sänks taket var några skott från första nivån."],
        ["Finns det en daglig Bubble Shooter-nivå?", "Ja. Dagens pussel är en särskild nivå per dag, likadan för alla spelare, med egen topplista. Vinner du den får du också boosters."],
        ["Är Bubble Shooter gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning, utan konto och utan något att köpa."],
        ["Kan färgblinda spela?", "Ja. Varje bubbelfärg har också en egen symbol, så du kan para ihop bubblor efter form."],
      ],
    },
    watersort: {
      intro:
        "Spela Water Sort gratis online: häll färgat vatten mellan glasburkar tills varje burk bara innehåller en färg. Ett lugnt sorteringspussel med hundratals nivåer, Dagens pussel, en extra burk när du behöver en och en Lär mig-knapp som visar nästa hällning. Ingen nedladdning, gjort för mobilen.",
      howTo: [
        "Tryck på en burk för att lyfta den och tryck sedan på en annan burk för att hälla i den.",
        "Vattnet kan bara hällas på samma färg eller i en tom burk. Alla lager av översta färgen hälls samtidigt, så många som får plats.",
        "Varje burk rymmer 4 lager. En burk full med en enda färg får en guldpropp och är klar.",
        "Sortera in varje färg i sin egen burk för att vinna. Färre hällningar ger fler stjärnor: matcha Hops bästa lösning (par) för tre.",
        "Lätt har 4 till 5 färger, Medel 7 till 8 och Svår 10 till 12. Du kan ångra några hällningar, eller på Lätt och Medel lägga till en extra tom burk per nivå. Dagens pussel är samma för alla.",
      ],
      tips: [
        "Behåll minst en burk tom så länge du kan. En tom burk är ditt bästa verktyg för att gräva fram en begravd färg.",
        "Gör klart en burk när du kan: en full burk är ur vägen och du kan fokusera på resten.",
        "Innan du häller i en tom burk, kolla vilken färg som kommer fram under och se till att den har någonstans att ta vägen.",
        "Dela inte upp en färg på två burkar om du inte måste. Att samla ihop den kostar extra hällningar senare.",
        "Kört fast? Tryck på Lär mig: Hops tar fram en vinnande lösning och förklarar nästa hällning med enkla ord.",
      ],
      faq: [
        ["Hur spelar man Water Sort?", "Tryck på en burk och sedan på en annan för att hälla vatten från den första till den andra. Vattnet kan bara hällas på samma färg eller i en tom burk. Du vinner när varje färg ligger i sin egen burk."],
        ["Går alla nivåer i Water Sort att klara?", "Ja. Varje nivå kontrolleras av en lösare innan du får spela den, och nivåer som är för enkla sorteras bort. Par är antalet hällningar i lösarens bästa lösning."],
        ["Vad gör jag när jag kört fast i Water Sort?", "Ångra några hällningar, lägg till den extra burken på Lätt och Medel eller starta om nivån. Lär mig visar alltid en hällning som fortfarande leder till vinst, eller berättar om det inte finns någon vinnande lösning från där du står."],
        ["Är Water Sort gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Kan färgblinda spela Water Sort?", "Ja. Varje färg har också en egen symbol (hjärta, stjärna, droppe, löv, måne och fler) på varje lager, så du kan sortera efter form."],
      ],
    },
    rivercrossing: {
      intro:
        "Spela Över floden gratis online: ro rävar och kycklingar över floden i en liten båt utan att någon blir uppäten. Ett lugnt logikspel med sju nivåer, från bonden och räven till sex par, stjärnor för så få överfarter som möjligt, en daglig flod och en Lär mig-knapp som visar nästa överfart. Ingen nedladdning, gjort för mobilen.",
      howTo: [
        "Alla börjar på startstranden (till vänster på dator, längst ned på mobil). Tryck på ett djur för att sätta det i båten, eller tryck på det igen i båten för att ta ut det.",
        "Tryck på Ro över floden. Båten seglar till andra stranden och djuren kliver av.",
        "Lämna aldrig en strand med fler rävar än kycklingar, annars blir kycklingarna uppätna. Hops varnar dig och överfarten räknas inte.",
        "Båten rymmer bara några få djur (det står hur många) och kan inte ge sig av utan någon ombord. På första nivån ror bonden, så båten kan åka tom och räven får aldrig lämnas ensam med kycklingen, eller kycklingen med majsen.",
        "Få alla till den säkra stranden till höger. Färre överfarter ger fler stjärnor: matcha bästa möjliga antal (par) för tre. Klara en nivå med en stjärna för att öppna nästa.",
      ],
      tips: [
        "Kolla båda stränderna efter varje överfart, inte bara båten: faran finns på stranden du nyss lämnade och på stranden du nyss kom till.",
        "Att flytta rävarna först är ofta säkert, eftersom en strand utan kycklingar kan rymma hur många rävar som helst.",
        "Att ta tillbaka ett djur är inget misstag. Nästan varje lösning ror tillbaka någon minst en gång för att hålla båda stränderna säkra.",
        "Kört fast? Tryck på Ångra för att ta tillbaka en överfart, eller på Lär mig: Hops lastar båten med nästa djur i en kortaste lösning och säger varför.",
        "Nivå 4, Tre och tre, är det klassiska pusslet. Bästa möjliga är 11 överfarter, och vår guide visar varenda en.",
      ],
      faq: [
        ["Hur spelar man Över floden?", "Tryck på djuren för att lasta båten, tryck på Ro över floden och få alla till andra stranden. Om en strand någon gång har fler rävar än kycklingar blir kycklingarna uppätna, så välj noga vem som åker med."],
        ["Är Över floden samma pussel som missionärer och kannibaler?", "Ja. Nivå 4 är det klassiska pusslet, med kycklingar i stället för missionärerna och rävar i stället för kannibalerna. De andra nivåerna är pusslet med räv, kyckling och majs samt större versioner med större båtar."],
        ["Går alla nivåer att klara?", "Ja. Varje nivå kontrolleras av en lösare innan du får spela den, och par är antalet överfarter i dess kortaste lösning. Lär mig visar alltid en överfart som fortfarande leder till vinst, eller berättar om läget har kört fast."],
        ["Hur fungerar den dagliga floden?", "Varje dag finns det en ny flod, likadan för alla spelare, med en egen topplista. Den byts vid midnatt och återkommer inte på flera veckor."],
        ["Är Över floden gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    snake: {
      intro:
        "Snake är det klassiska ormspelet, gratis i webbläsaren, här på en mjuk trädgårdsgräsmatta. Styr ormen, ät äpplen, bär och gyllene päron och bli så lång du kan utan att bita dig själv i svansen.",
      howTo: [
        "Svep på spelplanen, använd piltangenterna eller WASD, eller tryck på knapparna på skärmen för att svänga.",
        "Äpplen och bär ger 10 poäng och gör ormen en ruta längre. Ett gyllene päron ger 50 poäng och gör den tre rutor längre.",
        "Ät snabbt efter varandra så bygger du upp en kombomultiplikator på upp till ×5.",
        "På Lätt och Medel kommer du ut på andra sidan när du går över kanten. På Svår är kanterna väggar, och ormen är som snabbast.",
        "Spelet är slut när ormen biter sig själv (eller kör in i en vägg på Svår). Nå längd 10 så räknas det som en vinst.",
      ],
      tips: [
        "Håll dig längs kanten av planen när du är lång och lämna mitten öppen.",
        "Planera svängen före maten, inte vid den. En tvär sväng i hög fart är det som avslutar de flesta rundor.",
        "Gyllene päron stannar inte länge. Ta dem när vägen är fri, inte genom en trång lucka.",
      ],
      faq: [
        ["Kan jag spela Snake på mobilen?", "Ja. Svep var som helst på spelplanen för att svänga, eller använd pilknapparna på skärmen."],
        ["Är Snake gratis?", "Ja. Spela gratis i webbläsaren, utan nedladdning. Ditt rekord sparas för varje hastighet."],
        ["Vad är skillnaden mellan hastigheterna?", "Lätt är långsam med kanter du kan åka över, Medel är snabbare och Svår är snabbast, med fasta väggar och mer poäng."],
        ["Hur vinner man i Snake?", "Snake har ingen sista nivå: du spelar för högsta poäng, och längden 10 räknas som vinst. För att komma långt, håll dig längs kanterna när du är lång och sväng före maten, inte på den."],
        ["Hur fungerar kombon?", "Ät nästa bit strax efter den förra så stiger multiplikatorn upp till ×5. Väntar du för länge går den tillbaka till ×1."],
      ],
    },
    tictactoe: {
      intro:
        "Tre i rad, även kallat tripp trapp trull, är ett klassiskt spel som du kan spela gratis i webbläsaren. Här spelar du på en mjuk lerbräda mot sköldpaddan Hops på tre nivåer, eller lämnar över mobilen och spelar mot en vän på samma skärm. Du kan också spela Tre i rad online med en vän: skicka en länk så hänger de på från vilken mobil eller dator som helst.",
      howTo: [
        "Du är det vita krit-X:et och Hops spelar det gula krit-O:et. Ni turas om att sätta ett märke i en tom ruta.",
        "Få tre av dina märken på rad (vågrätt, lodrätt eller diagonalt) för att vinna.",
        "Om alla nio rutor fylls utan att någon får tre på rad blir det oavgjort.",
        "Välj Lätt, Medel eller Svår mot Hops, eller 2 spelare för att spela mot en vän på samma enhet.",
      ],
      tips: [
        "Ta mittenrutan i ditt första drag om du kan. Den ingår i fyra möjliga linjer.",
        "Kan du inte få mitten, ta ett hörn i stället för en kantruta.",
        "Kolla alltid om Hops är på väg att få tre på rad innan du går efter din egen linje.",
        "Skapa en gaffel: två linjer som båda bara behöver ett märke till. Hops kan bara blockera en av dem.",
        "Om du vill spela mot en vän online öppnar du fliken Online, väljer Spela mot en vän och skickar länken. Spelet startar så fort din vän öppnar den, och varje drag har 30 sekunder på sig. Snabbmatch parar ihop dig med nästa person som letar efter en match, och om ingen dyker upp inom 20 sekunder tar Hops platsen.",
      ],
      faq: [
        ["Kan man slå Hops på Svår?", "Hops spelar perfekt på Svår, så bästa resultatet är oavgjort. På Lätt och Medel gör Hops misstag som du kan utnyttja."],
        ["Kan jag spela med en kompis?", "Ja. Välj 2 spelare och turas om på samma mobil eller dator."],
        ["Är Tre i rad gratis?", "Ja, det är gratis i webbläsaren, utan nedladdning."],
        ["Kan jag spela Tre i rad online med en vän?", "Ja. Välj Online och sedan Spela mot en vän och skicka länken i ett meddelande eller en chatt. Din vän trycker på den och spelet startar på mobilen eller datorn. Snabbmatch ger dig i stället en slumpmässig motståndare, och dina vinster mot andra spelare hamnar på topplistan för Online."],
        ["Behöver vi ett konto för att spela online?", "Nej. Det är gratis och du behöver inte registrera dig: GameLake ger varje spelare ett gästnamn automatiskt. Det finns ingen öppen chatt, bara några trevliga emotes. Du kan skapa ett konto senare för att ha kvar dina framsteg på en annan enhet."],
      ],
    },
    karuta: {
      intro:
        "Spela Hyakunin Isshu-karuta gratis: det japanska kortspelet byggt på en samling av 100 klassiska dikter. Uppläsaren läser en dikt och du tävlar mot Hops om att först trycka på kortet med diktens andra halva. Med romaji påslaget kan du spela utan att läsa japanska.",
      howTo: [
        "Varje sida lägger ut sina kort (8, 12 eller 15 beroende på nivå). Ett kort visar bara andra halvan av en dikt, med kana.",
        "Uppläsaren läser en dikt: först första halvan, sedan den andra. Vissa dikter hör till kort som inte ligger på bordet: döda kort.",
        "Tryck på rätt kort före Hops. Ligger det på din sida lämnar det bordet; tar du det från Hops sida skickar du ett av dina till honom.",
        "Att trycka på fel kort, eller på något kort när ett dött kort läses, är ett fel: Hops skickar ett kort till dig och den dikten kan du inte längre ta.",
        "Den som först tömmer sin sida vinner.",
      ],
      tips: [
        "Varje dikt avgörs efter sina första ljud, de avgörande stavelserna (kimariji). Slå på visningen för att lära dig dem.",
        "Sju dikter avgörs redan av första ljudet: mu, su, me, fu, sa, ho, se. Lär dig dem först.",
        "På Lätt kan du vänta på andra halvan; på Svår tar Hops kortet strax efter de avgörande stavelserna.",
      ],
      faq: [
        ["Vad är Hyakunin Isshu?", "En samling av 100 dikter av 100 poeter från 1200-talet. Kortspelet karuta är omtyckt i Japan, särskilt vid nyår."],
        ["Måste jag kunna läsa japanska?", "Nej. Slå på romaji så visar uppläsaren och korten dikterna med latinska bokstäver."],
        ["Vad är döda kort?", "Dikter vars kort inte ligger på bordet. De läses också: rör ingenting förrän en dikt du ser kommer."],
      ],
    },
    daifugo: {
      intro:
        "Spela President gratis, kortspelet som i Japan heter Daifugō (大富豪). Bli av med dina kort före de andra genom att slå varje drag, rensa bordet med en åtta och vänd på ordningen med en revolution. Spela mot tre motståndare på Lätt, Medel eller Svår i 3 eller 5 givar.",
      howTo: [
        "53 kort delas ut till fyra spelare: de 52 och en joker. Den som har ruter 3 börjar första given.",
        "Man spelar ut ett kort, en grupp av samma valör (2 till 4) eller en stege på 3 eller fler i en färg. Nästa måste spela samma form högre eller passa.",
        "3 är lägst och 2 högst; jokern ersätter vilket kort som helst. När alla andra passar rensas bordet och den som spelade sist spelar ut igen.",
        "Varje drag med en åtta rensar bordet direkt. Ett fyrtal startar en revolution: fram till nästa slår låga kort höga.",
        "Den som blir klar först blir President, sedan Vicepresident, Fattig och Tiggare. I nästa giv ger Tiggaren sina 2 bästa kort till Presidenten och får 2 tillbaka; Fattig och Vicepresident byter 1.",
      ],
      tips: [
        "Spela ut ensamma låga kort tidigt, medan de andra fortfarande spelar lågt.",
        "Spara en tvåa eller jokern för att ta tillbaka bordet när du behöver.",
        "Räkna spelade jokrar och tvåor: när de är slut styr dina ess.",
      ],
      faq: [
        ["Är President samma sak som Daifugō?", "Ja. Daifugō (大富豪) är det japanska namnet; på andra håll heter det President."],
        ["Vad gör en åtta?", "Varje drag med en åtta avslutar rundan direkt och du spelar ut igen."],
        ["Vad är en revolution?", "Ett fyrtal vänder på ordningen: 3 blir starkast och 2 svagast, tills nästa revolution."],
      ],
    },
    tarot: {
      intro:
        "Spela fransk tarot gratis, kortspelet från de franska kaféerna, inte spådomstarot. Med 78 kort (fyra färger med riddare, 21 trumf och Excusen) tar en spelare ett kontrakt och spelar mot de andra för att vinna de poäng hans oudlers kräver. Tre, fyra eller fem spelare mot Hops eller online med vänner.",
      howTo: [
        "Alla får lika många kort (24 med 3, 18 med 4, 15 med 5) och några ligger dolda i mitten: hunden.",
        "I tur och ordning bjuder man Petite, Garde, Garde utan eller Garde mot, högre varje gång, eller passar. Den som bjuder högst spelar ensam mot de andra (med 5 kallar hon en kung och den som har den spelar med henne).",
        "Med Petite eller Garde visar spelföraren hunden, tar upp den och lägger undan lika många kort: inga kungar eller oudlers.",
        "Följ färg. Utan den måste du trumfa, och trumfa över om du kan; utan trumf spelar du valfritt kort. Excusen får spelas när som helst.",
        "Till sist räknar spelföraren sina poäng. Oudlers (trumf 1, trumf 21 och Excusen) avgör målet: 56 poäng utan, 51 med en, 41 med två, 36 med alla tre.",
      ],
      tips: [
        "Bjud på trumf och oudlers: ett tiotal trumf med en eller två oudlers är en bra Garde med 4.",
        "Som försvarare, lägg dina poäng i stick som din sida vinner.",
        "Skydda trumf 1: hamnar den hos motståndarna förlorar spelföraren en oudler.",
      ],
      faq: [
        ["Är det spådomstarot?", "Nej. Fransk tarot är ett stickspel med 78 kort; här spår ingen framtiden."],
        ["Hur räknas poängen?", "Oudlers och kungar 4,5, damer 3,5, riddare 2,5, knektar 1,5 och resten 0,5: totalt 91. En giv är värd 25 plus skillnaden, gånger kontraktet."],
        ["Vad är en handfull?", "Med många trumf kan du visa dem när du spelar ditt första kort: 20, 30 eller 40 poäng till sidan som vinner."],
        ["Hur spelar man med 5?", "Alla har 15 kort och hunden 3. Spelföraren kallar en kung och den som har den spelar med henne i hemlighet."],
      ],
    },
    koikoi: {
      intro:
        "Spela Koi-Koi gratis, tvåmansklassikern med hanafuda (japanska blomkort). Para ihop kort från samma månad, samla kombinationer som kallas yaku och bestäm när du får en ny: stanna och ta poängen, eller säg koi-koi och spela vidare för mer. Möt Hops på Lätt, Medel eller Svår i 3, 6 eller 12 månader.",
      howTo: [
        "De 48 korten visar blommor från 12 månader, fyra kort per månad. Var och en får 8 kort och 8 ligger med framsidan upp på bordet.",
        "Spela ett kort på din tur. Ligger samma blomma (månad) på bordet tar du båda; passar två väljer du ett; passar tre tar du alla fyra. Annars ligger ditt kort kvar på bordet.",
        "Sedan vänds översta kortet i högen och gör samma sak.",
        "Tagna kort bildar kombinationer (yaku): Tre ljus, Klöver-hjort-fjärilar, de röda diktbanden, de blå banden, 5 djur, 5 band, 10 vanliga och fler.",
        "När du får en ny kombination väljer du: Stanna och ta poängen nu, eller Koi-koi och spela vidare. Får Hops poäng först efter ditt koi-koi får du ingenting. 7 poäng eller mer räknas dubbelt.",
      ],
      tips: [
        "Ljusen och sakeskålen är värda mest: ta dem när du kan.",
        "Håll koll på Hops kort: saknar Hops ett kort till en kombination, ta det eller lägg inte ut det.",
        "Säg koi-koi tidigt med liten poäng; stanna när Hops är nära en kombination eller din hand tar slut.",
      ],
      faq: [
        ["Hur spelar man Koi-Koi?", "Spela ett kort för att ta ett bordskort från samma månad, vänd sedan högen och gör samma sak. Samla yaku och stanna eller säg koi-koi när du får ett."],
        ["Vad betyder koi-koi?", "Ungefär ”kom igen”: du spelar vidare för mer poäng. Får motståndaren poäng före dig får du inget den månaden."],
        ["Vilka yaku är bäst?", "Fem ljus (10 poäng), Fyra ljus (8), Fyra ljus i regn (7), sedan Tre ljus, Klöver-hjort-fjärilar och banden (5 var)."],
        ["Spelar man om pengar?", "Nej. Här spelas Koi-Koi bara om poäng mot Hops. Inget satsas eller köps."],
      ],
    },
    gomoku: {
      intro:
        "Spela luffarschack gratis online, fem i rad som i det japanska spelet gomoku (五目並べ). Ni lägger stenar i tur och ordning på en bräda med 15×15 punkter, och den som först får fem i rad vinner. Spela mot Hops på Lätt, Medel eller Svår, mot en vän på samma enhet eller online med en länk.",
      howTo: [
        "Brädan har 15 × 15 punkter. Ena sidan spelar svart, den andra vit, och svart börjar.",
        "Lägg i tur och ordning en sten på valfri tom punkt. Stenarna flyttas aldrig och tas aldrig.",
        "Den som först får fem stenar i obruten rad vinner: vågrätt, lodrätt eller diagonalt. Här vinner även sex eller fler (fria regler).",
        "Blir brädan full utan fem i rad slutar det oavgjort.",
        "På mobilen visar första trycket din sten och det andra lägger den, så att ett felslag med fingret inte kostar dig partiet. Med mus räcker ett klick.",
      ],
      tips: [
        "Börja nära mitten: en sten där kan växa till fem åt alla håll.",
        "Håll koll på motståndarens öppna trea (tre i rad med båda ändarna fria). Stäng ena änden direkt, annars blir det en öppen fyra som inte går att stoppa.",
        "En öppen fyra vinner: det finns två ställen att fylla och bara ett kan blockeras.",
        "Den starkaste attacken är ett dubbelhot, till exempel en fyra och en öppen trea med en enda sten. Leta efter punkter där två av dina linjer korsas.",
        "Kört fast? Tryck på Lär mig: Hops visar en bra punkt och berättar varför, till exempel att blockera en trea eller göra en fyra.",
      ],
      faq: [
        ["Hur vinner man i luffarschack?", "Genom att först lägga fem egna stenar i obruten rad, vågrätt, lodrätt eller diagonalt. Här vinner även sex eller fler."],
        ["Vem börjar i luffarschack?", "Svart börjar alltid. Mot Hops byter ni färg efter varje parti, så ni turas om att göra första draget."],
        ["Vad är en öppen trea?", "Tre av dina stenar i rad med båda ändarna tomma. En sten till ger en öppen fyra, som inte går att blockera, så den måste besvaras direkt."],
        ["Är luffarschack samma sak som gomoku?", "I stort sett ja. Gomoku betyder fem stenar i rad på japanska. Spelet kallas också gobang eller renju (renju har extra regler för svart)."],
        ["Kan jag spela luffarschack med en vän?", "Ja. Välj 2 spelare för att spela på samma mobil eller dator, eller Online för att skicka en länk till en vän."],
      ],
    },
    connect4: {
      intro:
        "Fyra i rad är ett gratis onlinespel där du spelar mot sköldpaddan Hops eller en vän. Släpp dina brickor, blockera motståndaren och bli först med att få fyra på rad. Det är klassikern som många också känner som Connect 4. Du kan också spela Fyra i rad online med en vän: skicka en länk så hänger de på från vilken mobil eller dator som helst.",
      howTo: [
        "Tryck på en kolumn för att släppa en bricka. Den faller ner till den lägsta lediga rutan.",
        "Du spelar med de röda brickorna och Hops spelar med de gula. Ni turas om, en bricka var.",
        "Få fyra av dina brickor på rad, vågrätt, lodrätt eller diagonalt, för att vinna.",
        "Om brädet fylls utan att någon får fyra på rad blir det oavgjort. Välj Lätt, Medel eller Svår, eller 2 spelare på en enhet.",
      ],
      tips: [
        "Spela i mittenkolumnen tidigt. Den ingår i flest möjliga linjer.",
        "Kolla före varje drag om Hops kan vinna nästa tur och blockera i så fall.",
        "Leta efter hot som ligger ovanpå varandra: behöver du samma kolumn två gånger kan din motståndare tvingas ge dig den andra platsen.",
        "Undvik att släppa en bricka precis under en ruta som din motståndare behöver.",
        "Om du vill spela mot en vän online öppnar du fliken Online, väljer Spela mot en vän och skickar länken. Spelet startar så fort din vän öppnar den, och varje drag har 45 sekunder på sig. Snabbmatch parar ihop dig med nästa person som letar efter en match, och om ingen dyker upp inom 20 sekunder tar Hops platsen.",
      ],
      faq: [
        ["Hur stark är Hops?", "På Lätt tänker Hops ett par drag framåt, på Medel fyra och på Svår sex, vilket är en riktig utmaning."],
        ["Kan jag spela Fyra i rad två spelare?", "Ja. Välj 2 spelare och lämna över enheten mellan dragen."],
        ["Är det gratis?", "Ja. Spela gratis i webbläsaren på mobil eller dator, utan nedladdning."],
        ["Kan jag spela Fyra i rad online med en vän?", "Ja. Välj Online och sedan Spela mot en vän och skicka länken i ett meddelande eller en chatt. Din vän trycker på den och spelet startar på mobilen eller datorn. Snabbmatch ger dig i stället en slumpmässig motståndare, och dina vinster mot andra spelare hamnar på topplistan för Online."],
        ["Behöver vi ett konto för att spela online?", "Nej. Det är gratis och du behöver inte registrera dig: GameLake ger varje spelare ett gästnamn automatiskt. Det finns ingen öppen chatt, bara några trevliga emotes. Du kan skapa ett konto senare för att ha kvar dina framsteg på en annan enhet."],
      ],
    },
    towerdefense: {
      intro:
        "Spela Tower Defense gratis online i 3D. Skelett kommer ut ur förfallna portar och följer vägarna på en ö av sexhörningar fram till ditt slott. Bygg bågskyttar, katapulter, magiker och riddare på gräsrutorna bredvid vägen, uppgradera dem med guldet som kommer in och håll slottet till sista vågen. Tolv handgjorda kartor öppnas en efter en, var och en med egna floder, broar, kullar och skogar, på Lätt, Normal eller Svår. Behåll tillräckligt med liv för tre stjärnor, eller försvara en karta tillsammans med en vän online.",
      howTo: [
        "Välj en karta och hur svårt du vill ha det. Lätt ger 20 liv och mer guld, Normal är det klassiska spelet och Svår ger 10 liv och tuffare vågor.",
        "Tryck på en gräs- eller kullruta bredvid vägen och välj ett torn: Bågskyttar (snabba skott på ett skelett), Katapult (långsamma stenar i hopen), Magiker (magi genom sköldar, bromsar) eller Riddare (de kliver ut på vägen, stoppar skelett och slåss).",
        "Tryck på Starta första vågen när du är redo. Varje skelett som faller ger guld; varje skelett som når slottet kostar ett liv, och Benfursten kostar fem.",
        "Tryck på ett torn för att uppgradera det två gånger eller sälja det för 70 % av vad det kostade. Nästa våg kommer av sig själv efter en kort paus, eller skicka den tidigt för extra guld.",
        "Håll slottet genom alla vågor för att vinna kartan. Förlora högst en tiondel av dina liv för tre stjärnor; nästa karta öppnas så fort du vinner.",
      ],
      tips: [
        "Bygg där vägen svänger. Ett torn på insidan av en kurva ser samma skelett dubbelt så länge som ett torn vid en rak sträcka.",
        "Blanda dina torn. Sköldbärare tål pilar och stenar, så en eller två magiker lönar sig från första vågen med nekromantiker.",
        "Ställ riddare precis framför dina bästa skyttar: varje sekund ett skelett står still och slåss är en sekund dina torn träffar det.",
        "Kullar ger tornen 20 % längre räckvidd, och den gyllene ringen i Hops ledtråd visar rutan som täcker mest väg.",
        "Uppgradera innan du sprider ut dig. En bågskytt på nivå 3 gör mer än två nya och tar ingen plats vid vägen.",
      ],
      faq: [
        ["Är det här Tower Defense gratis?", "Ja. Det körs i webbläsaren på mobil, surfplatta och dator, utan nedladdning, utan konto och utan köp."],
        ["Vad gör varje torn?", "Bågskyttar skjuter snabbt på ett skelett, katapulten kastar långsamma stenar som träffar allt där de landar, magikerns magi går genom sköldar och bromsar, och riddare spärrar vägen och slåss. Magi träffar nekromantiker dubbelt så hårt."],
        ["Vad är nekromantiker?", "Skelettmagiker med röda hattar som med några sekunders mellanrum väcker fallna skelett nära dem. Ta ner dem först, helst med ett magikertorn."],
        ["Hur får jag tre stjärnor?", "Vinn kartan och förlora högst en tiondel av dina liv: två på Lätt eller Normal, ett på Svår. Varje karta sparar sina bästa stjärnor för varje svårighetsgrad."],
        ["Kan jag spela Tower Defense med en vän?", "Ja. Välj Försvara tillsammans på startkortet och skicka länken. Ni bygger på samma ö med delat guld, och båda kan skicka nästa våg."],
        ["Är alla kartor likadana?", "Nej. De tolv kartorna ligger i tre världar med fyra i varje. På Gröna ängarna når torn på kullar 20 % längre; på Frostpassets isiga vägar går skeletten 8 % fortare, men du börjar med mer guld; i Höstens högländer når torn på kullar 40 % längre, så den höga marken är värd mycket."],
      ],
    },
    dirtflip: {
      intro:
        "Spela Dirt Flip, ett gratis motorcykelspel i 3D. Kör en crosscykel över en bana med hopp av trä, gropar, lådor, stockar och tunnor, från starten till målbågen. Luta bakåt och framåt för att landa på båda hjulen, gör voltar i luften för att dra av tid från klockan och ta upp till tre stjärnor på var och en av 20 banor i två världar: Tallåsen i morgonsolen och Gyllene timmen i solnedgången. Varje dag finns en ny dagens bana och en Utmaning mot en vän på samma bana.",
      howTo: [
        "Håll in gasen för att köra: den korallröda GAS-knappen på telefonen, ↑ eller W på tangentbordet. Bromsa med den andra knappen, ↓ eller S.",
        "Luta bakåt med ← eller A och framåt med → eller D. I luften snurrar hela cykeln; på marken lutar du bakåt med gasen inne för att stegra och hoppa över stockar och lådor.",
        "Landa på båda hjulen. Om förarens huvud eller rygg slår i något vurpar du och börjar om vid den senaste gula flaggan.",
        "Varje hel snurr i luften med en ren landning drar av 1,5 sekunder. Kör genom målbågen för att klara banan.",
      ],
      tips: [
        "Släpp inte gasen på hoppen: ett långsamt hopp blir för kort och slutar i gropen.",
        "Följ landningsrampens vinkel: sänk nosen lite när den lutar nedåt.",
        "Gör bara voltar på de stora hoppen: en snurr behöver nästan en sekund i luften.",
        "Fastnat? Tryck på Hops: hans spöke kör bredvid dig och visar när han lutar (rundan räknas som träning).",
      ],
      faq: [
        ["Är Dirt Flip gratis?", "Ja. Det körs i webbläsaren på telefon, surfplatta och dator, utan nedladdning, konto eller köp."],
        ["Hur gör man en volt?", "Håll in luta bakåt (eller framåt) i luften. Cykeln snurrar så länge du håller; släpp strax före landningen."],
        ["Vad händer när jag vurpar?", "Efter en sekund fortsätter du vid senaste flaggan. Klockan går vidare: en vurpa kostar tid, aldrig banan."],
        ["Kan jag spela på telefonen?", "Ja, liggande: gas och broms under höger tumme, lutningarna under vänster."],
        ["Kan jag tävla mot en vän?", "Ja. Välj Utmaning och skicka länken: ni kör samma bana samtidigt och den som når målet först vinner."],
      ],
    },
    goose: {
      intro:
        "Spela Gåsspelet gratis online i 3D. Sextiotre rutor slingrar sig uppför en kulle på en ö till slottet. Slå två tärningar, gå uppför vägen och tävla mot Hops och hans vänner till ruta 63. Gässen flyger dig vidare, och bron, värdshuset, brunnen, labyrinten, tornet och stormen ändrar din väg. Spela mot 1–3 motståndare, 2–4 personer på samma enhet eller online med en länk.",
      howTo: [
        "Tryck på Slå tärningarna. Tärningarna rullar ut på vägen och din pjäs går summan, ruta för ruta.",
        "Gäss står vid rutorna 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 och 59: landar du där flyger du samma antal en gång till.",
        "Ruta 6 är bron till 12, ruta 19 värdshuset (vila ett varv), ruta 31 brunnen: fast tills någon annan ramlar i, eller tre varv.",
        "Ruta 42 är labyrinten tillbaka till 30, ruta 52 tornet med två varvs vila, ruta 58 stormen tillbaka till 46.",
        "Landar du på någon annan pjäs går den tillbaka dit du startade. Den som når eller passerar 63 vinner.",
      ],
      tips: [
        "Det finns inget att välja: tärningarna avgör allt, rättvist för alla.",
        "Med fler spelare är brunnen mindre farlig: ramlar någon i blir du fri.",
        "Spela online: välj Online, Spela med en vän och dela länken. Upp till fyra spelare.",
      ],
      faq: [
        ["Hur spelar man Gåsspelet?", "Slå två tärningar och gå summan. Gässen låter dig flyga samma antal till; bro, värdshus, brunn, labyrint, torn och storm ändrar vägen. Den som först når 63 vinner."],
        ["Kan man spela online med vänner?", "Ja: välj Online, Spela med en vän och skicka länken. 2–4 spelare."],
      ],
    },
    isolation: {
      intro:
        "Spela Isolering gratis online, brädspelet som i Turkiet heter Abluka. Varje tur har två steg: flytta din pjäs en ruta åt något av de åtta hållen och spärra sedan en tom ruta resten av spelet. Brädet krymper för varje tur, och den som inte kan flytta när det är dennes tur förlorar. Spela mot Hops på Lätt, Normal eller Svår, två på samma skärm eller online via en länk. En match är ett set eller bäst av tre eller fem.",
      howTo: [
        "Brädet har 7 × 7 glaserade plattor. Din turkosa pjäs börjar mitt på nedersta raden, den koboltblå mitt på översta.",
        "När det är din tur trycker du på en av de turkosa ringarna för att flytta pjäsen en ruta: åt sidan, framåt, bakåt eller diagonalt, till en fri ruta utan den andra pjäsen.",
        "Tryck sedan på valfri tom ruta för att spärra den. En propp av terrakotta fyller den och ingen kan stå där igen.",
        "Har spelaren som står på tur ingen fri ruta bredvid sin pjäs är den instängd och förlorar setet. Vinn tillräckligt många set för att ta matchen.",
      ],
      tips: [
        "Håll dig nära mitten i början. På öppen yta har du upp till åtta vägar ut, vid kanten fem och i ett hörn bara tre.",
        "Spärra där det svider: den bästa rutan ligger oftast precis bredvid den andra pjäsen, en ruta den skulle behöva för att fly.",
        "Räkna för båda. Innan du flyttar, se hur många vägar ut du behåller och hur många motståndaren har kvar efter din spärr.",
        "Se upp för murar. När propparna delar brädet i två vinner oftast den som hamnar i den större delen.",
      ],
      faq: [
        ["Vad är Abluka?", "Abluka är det turkiska namnet på spelet, som i många år sålts som brädspel i trä: två pjäser på ett litet bräde, ett steg och en spärr per tur, tills någon är omringad. Det kallas också Isolation."],
        ["Rör sig pjäserna som en dam?", "Nej. Här flyttar varje pjäs exakt en ruta per tur åt något av de åtta hållen, som i Abluka."],
        ["Kan det bli oavgjort?", "Nej. Varje tur tar bort en ruta, så till slut är alltid någon instängd. Stänger ett drag in båda pjäserna vinner den som gjorde det."],
        ["Hur stark är Hops?", "På Lätt flyttar och spärrar han utan någon plan, på Normal ser han en tur framåt och på Svår räknar han flera turer. Tryck på Lär mig för hans bästa drag; partiet räknas då som träning."],
        ["Kan jag spela online med en vän?", "Ja. Välj Online, sedan Spela med en vän, och skicka länken. Snabbmatch hittar någon annan som letar. Din egen pjäs står alltid längst ner på din skärm."],
      ],
    },
    reversi: {
      intro:
        "Spela Reversi gratis i webbläsaren, mot sköldpaddan Hops eller mot en vän på samma skärm. Placera dina svarta brickor så att du fångar in Hops vita, vänd dem till din sida och avsluta med flest brickor på brädet. Det finns Lätt, Medel och Svår, och en Lär mig-knapp som visar ett bra drag och förklarar varför. Du kan också spela Reversi online med en vän: skicka en länk så hänger de på från valfri mobil eller dator.",
      howTo: [
        "Brädet är grönt som filt, 8×8 rutor, och börjar med fyra brickor i mitten, två av varje färg. Du spelar svart och börjar; Hops spelar vit.",
        "Tryck på en av prickarna för att lägga en bricka. Prickarna visar alla tillåtna drag: ett drag måste fånga in minst en rad av Hops brickor mellan din nya bricka och en som du redan har, på tvären, uppåt och nedåt eller diagonalt.",
        "Varje infångad bricka vänds till din färg, i alla riktningar samtidigt. Ett enda drag kan vända flera rader.",
        "Om du inte har något tillåtet drag passar du, och Hops spelar igen. Spelet tar slut när ingen kan göra något drag, oftast när brädet är fullt.",
        "Den som har flest brickor i slutet vinner. Välj Lätt, Medel eller Svår, eller 2 spelare på en enhet, och tryck på Lär mig när du vill ha en ledtråd.",
      ],
      tips: [
        "Ta hörnen. En bricka i ett hörn kan aldrig vändas tillbaka, och den hjälper dig att behålla kanterna intill.",
        "Undvik rutorna precis bredvid ett tomt hörn, särskilt den diagonala. Lägger du där ger du oftast bort hörnet till motståndaren.",
        "Vänd inte så många brickor som möjligt i början. Färre brickor betyder ofta färre drag för motståndaren, och det är när man får slut på bra drag som man förlorar.",
        "Räkna ut motståndarens svar innan du flyttar: ett drag som bara lämnar ett eller två val är oftast starkt.",
        "Spela försiktigt längs kanterna. En säker kantbricka är bra, men en kantbricka som kan fångas in från båda håll är en present.",
        "Om du vill spela mot en vän online öppnar du fliken Online, väljer Spela mot en vän och skickar länken. Spelet startar så fort de öppnar den, och varje drag har en klocka på 45 sekunder. Snabbmatch parar ihop dig med nästa person som letar efter en match. Om ingen dyker upp inom 20 sekunder tar Hops platsen.",
      ],
      faq: [
        ["Vilka är reglerna i Reversi?", "Två spelare lägger brickor på en 8×8-bräda som börjar med fyra brickor i mitten, en bricka per drag. Varje drag måste fånga in minst en rak rad av motståndarens brickor mellan den nya brickan och en annan av dina egna. De infångade brickorna vänds till din färg. Kan du inte göra något drag passar du, och när ingen kan flytta vinner den som har flest brickor."],
        ["Hur vinner man i Reversi?", "Ta hörnen, håll dig borta från rutorna intill tomma hörn och se till att motståndaren har få bra drag kvar. Att ha många brickor mitt i spelet betyder mycket mindre än att ha hörnen och de sista bra dragen."],
        ["Är Reversi samma sak som Othello?", "Othello är ett varumärke för samma spel. Reglerna här är standardreglerna: samma 8×8-bräda, samma start med fyra brickor och samma regel för att vända brickor."],
        ["Vad händer om man inte kan göra något drag i Reversi?", "Du passar och motståndaren spelar igen. Om ingen av er kan flytta tar spelet slut och brickorna räknas."],
        ["Hur stark är Hops?", "Lätt gör många misstag och ger ofta bort hörn, Medel tänker två drag framåt, och Svår tänker fem drag framåt och spelar de sista tio rutorna perfekt."],
        ["Är Reversi gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Kan jag spela Reversi online med en vän?", "Ja. Välj Online, sedan Spela mot en vän, och skicka länken i ett meddelande eller en chatt. Din vän trycker på den och spelet startar på deras mobil eller dator. Snabbmatch hittar i stället en slumpmässig motståndare, och dina vinster mot andra spelare hamnar på topplistan online."],
        ["Behöver vi ett konto för att spela online?", "Nej. Det är gratis och du behöver inte registrera dig: GameLake ger varje spelare ett gästnamn automatiskt. Det finns ingen öppen chatt, bara några vänliga emojis. Du kan skapa ett konto senare om du vill ta med dig dina framsteg till en annan enhet."],
      ],
    },
    chess: {
      intro:
        "Spela schack online gratis mot Hops i tre styrkenivåer, eller mot en vän på samma skärm. Alla regler finns med, bland annat rockad, en passant och bondeomvandling. Du kan också spela schack online med en vän: skicka en länk så går de med från vilken mobil eller dator som helst.",
      howTo: [
        "Du spelar vit och börjar. Tryck på en pjäs för att se dess möjliga drag och tryck sedan på en markerad ruta, eller dra pjäsen dit du vill ha den.",
        "Varje pjäs rör sig på sitt eget sätt: bönder framåt, springare i ett L, löpare diagonalt, torn rakt, damen i alla riktningar och kungen en ruta.",
        "Sätt motståndarens kung i schack utan någon utväg (schackmatt) för att vinna.",
        "Partiet blir remi genom patt, trefaldig upprepning, 50-dragsregeln eller om ingen av sidorna har material nog att sätta matt.",
        "När en bonde når den andra sidan väljer du vilken pjäs den ska bli. Du kan ångra drag på Lätt och Medel.",
      ],
      tips: [
        "Ta kontroll över centrum med bönderna och utveckla springare och löpare tidigt.",
        "Rockera inom de första tio dragen så står kungen tryggt.",
        "Fråga dig före varje drag vad motståndarens senaste drag hotar med.",
        "Flytta inte samma pjäs två gånger i öppningen utan en bra anledning.",
        "Tryck på Spelanalys efter partiet: Hops betygsätter varje drag från bästa drag till blunder, visar hur träffsäker varje sida var och ritar ett bättre drag som en pil.",
        "Så spelar du mot en vän online: öppna fliken Online, välj Spela mot en vän och skicka länken. Partiet startar så fort din vän öppnar den. Innan du skickar länken väljer du tid på klockan: 1, 3 + 2, 5, 10, 10 + 5 eller 30 minuter, och din vän ser den före första draget. Färgerna byter plats varje parti, och Snabbmatch spelas på 10 minuter plus 5 sekunder per drag. Du kan erbjuda remi eller ge upp. Snabbmatch parar ihop dig med nästa person som letar efter en match, och om ingen dyker upp inom 20 sekunder tar Hops platsen.",
      ],
      faq: [
        ["Kan jag spela schack mot datorn?", "Ja. Hops spelar på Lätt, Medel och Svår. På Svår räknar Hops djupare och du kan inte ångra drag."],
        ["Kan två personer spela på samma enhet?", "Ja. Välj 2 spelare så delar ni brädet på en och samma skärm. Tryck på klockknappen före första draget om ni vill lägga till en klocka (3 + 2, 5 eller 10 minuter)."],
        ["Är det här schackspelet gratis?", "Ja. Det är gratis i webbläsaren, utan nedladdning och utan konto."],
        ["Kan jag spela schack online med en vän?", "Ja. Välj Online, sedan Spela mot en vän, och skicka länken i ett meddelande eller en chatt. Din vän trycker på den så startar partiet på deras mobil eller dator. Med Snabbmatch får du en slumpmässig motståndare i stället, och dina vinster mot andra spelare hamnar på topplistan online."],
        ["Behöver vi ett konto för att spela online?", "Nej. Det är gratis och du behöver inte registrera dig: GameLake ger varje spelare ett gästnamn automatiskt. Det finns ingen öppen chatt, bara några vänliga emojis. Du kan skapa ett konto senare om du vill ha kvar dina framsteg på en annan enhet."],
      ],
    },
    checkers: {
      intro:
        "Spela dam online gratis mot sköldpaddan Hops på tre nivåer, eller mot en vän på samma skärm. Klassisk amerikansk dam på 8×8 rutor (engelsk draughts) med slagtvång, flerslag och damer, byggt för mobilen. Du kan också spela dam online med en vän: skicka en länk så går de med från vilken mobil eller dator som helst.",
      howTo: [
        "Du spelar de svarta brickorna längst ner och börjar; Hops spelar de elfenbensvita. Brickorna står bara på de mörkröda rutorna.",
        "Tryck på en bricka och sedan på en av de lysande rutorna, eller dra den dit. En vanlig bricka går en ruta diagonalt framåt.",
        "Hoppa diagonalt över en motståndarbricka till den tomma rutan bakom den för att ta den. Kan du ta en bricka måste du göra det, och du fortsätter hoppa så länge du kan. Brickor som måste hoppa får en streckad orange ring.",
        "Kommer du till den bortre raden blir brickan dam. Damer går och hoppar diagonalt både framåt och bakåt, en ruta i taget.",
        "Du vinner genom att ta alla Hops brickor eller lämna honom utan giltigt drag. 40 drag var utan slag, eller samma ställning tre gånger, ger oavgjort.",
      ],
      tips: [
        "Behåll brickorna på din bakre rad så länge du kan: Hops kan inte få dam så länge de rutorna är bevakade.",
        "Brickor längs sidokanterna kan inte tas med hopp, så de är trygga mellanstationer.",
        "Kolla innan du drar om din bricka hamnar med en motståndarbricka diagonalt framför sig och en tom ruta bakom den.",
        "Utnyttja slagtvånget: offra en bricka så att Hops måste hoppa, och ställ upp ett dubbelhopp som svar.",
        "När du leder: byt av brickor en mot en. Med färre brickor på brädet väger din ledning tyngre.",
        "Kört fast? Tryck på Lär mig så markerar Hops ett bra drag och förklarar varför.",
        "Vill du spela mot en vän online: öppna fliken Online, välj Spela mot en vän och skicka länken. Spelet startar så fort de öppnar den, och varje drag har 45 sekunder på klockan. Snabbmatch kopplar ihop dig med nästa som letar efter en match; om ingen dyker upp inom 20 sekunder tar Hops platsen.",
      ],
      faq: [
        ["Vilka är reglerna i dam?", "Varje spelare börjar med 12 brickor på de mörka rutorna på ett 8×8-bräde. Brickorna går en ruta diagonalt framåt och tar genom att hoppa över en motståndarbricka. Man måste ta när man kan, flerslag är tillåtna, och en bricka som når den bortre raden blir en dam som även får gå bakåt. Du vinner när motståndaren inte har några brickor eller inga giltiga drag kvar."],
        ["Måste man hoppa i dam?", "Ja. I amerikansk dam måste du ta när du kan. Om det finns flera möjliga slag väljer du själv vilket, men du måste göra klart hela hoppserien."],
        ["Får en vanlig bricka ta bakåt?", "Nej. I de klassiska 8×8-reglerna som gäller här går och tar vanliga brickor bara framåt. Bara damer går och tar bakåt."],
        ["Hur vinner man i dam?", "Ta alla motståndarens brickor eller blockera dem så att de inte kan flytta. Behåll din bakre rad, undvik luckor som ger motståndaren dubbelhopp och skaffa dam tidigt."],
        ["Kan jag spela dam mot datorn?", "Ja. Hops spelar på nivåerna Lätt, Medel och Svår. Lätt passar bra när du lär dig, och på Svår tänker han många drag framåt."],
        ["Kan två personer spela på en enhet?", "Ja. Välj 2 spelare och turas om på samma mobil, surfplatta eller dator."],
        ["Är det här damspelet gratis?", "Ja. Det är gratis i webbläsaren, utan nedladdning och utan konto."],
        ["Kan jag spela dam online med en vän?", "Ja. Välj Online, sedan Spela mot en vän, och skicka länken i ett meddelande eller en chatt. Din vän trycker på den och spelet startar på deras mobil eller dator. Snabbmatch hittar i stället en slumpmässig motståndare, och dina vinster mot andra spelare hamnar på topplistan online."],
        ["Behöver vi ett konto för att spela online?", "Nej. Det är gratis och du behöver inte registrera dig: GameLake ger varje spelare ett gästnamn automatiskt. Det finns ingen öppen chatt, bara några vänliga emojis. Du kan skapa ett konto senare om du vill behålla dina framsteg på en annan enhet."],
      ],
    },
    jigsaw: {
      intro:
        "Spela pussel online gratis: riktiga pusselbitar med knoppar och hål, skurna ur 16 detaljrika illustrerade motiv: rävar, pandor, lunnefåglar, ett korallrev, en hamnstad och mer. Dra bitarna till brädet, hör dem klicka på plats och välj mellan 12 och 63 bitar. Ingen nedladdning, gjort för mobilen.",
      howTo: [
        "Välj läge: Lätt har 12 bitar, Medel 35 och Svår 63. Dagens pussel har samma bild och samma skärning för alla.",
        "De lösa bitarna ligger i fältet under brädet (bredvid det på en stor skärm). Svep fältet i sidled för att se fler.",
        "Dra en bit till brädet. När den är nära sin plats klickar den fast och blir kvar där.",
        "Två lösa bitar som hör ihop fogas samman när du släpper den ena intill den andra, och flyttas sedan som en.",
        "Kört fast? Spökbild visar en blek kopia av bilden på brädet, Kanter visar bara bitarna med rak sida, och Lär mig markerar en bit och var den ska sitta.",
      ],
      tips: [
        "Börja med de fyra hörnen och ta sedan resten av kanten: bitar med en rak sida hör alltid hemma i ramen.",
        "Sortera efter färg. Himmelsbitarna hör hemma högst upp, vatten och gräs närmare botten.",
        "Bygg vidare från det som redan ligger på brädet: bitarna intill ett färdigt område är lättast att hitta.",
        "Titta på formen också. En bit med knoppar på båda sidor passar mellan två bitar med hål.",
        "Foga ihop små grupper av lösa bitar vid sidan av brädet och lägg sedan hela gruppen på plats.",
      ],
      faq: [
        ["Är de här pusslen gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Hur många bitar finns det?", "Lätt har 12 bitar, Medel 35, Svår 63 och Dagens pussel 30."],
        ["Kan jag välja bild?", "Ja. På Lätt, Medel och Svår trycker du på Bild och väljer bland alla 16 motiv. I Dagens pussel väljs bilden åt dig."],
        ["Vad är spökbilden?", "En blek kopia av den färdiga bilden på brädet, så att du ser var varje bit ska sitta. Den är på som standard i Lätt, du kan slå på den i Medel och Dagens pussel, och Svår har ingen."],
        ["Finns det ett dagligt pussel?", "Ja. Varje dag finns ett nytt Dagens pussel: samma bild och samma skärning för alla spelare, med en egen topplista."],
        ["Hur spelar jag pussel på mobilen?", "Brädet anpassas efter din skärm och bitarna ligger i ett fält under det. Svep fältet i sidled för att titta igenom bitarna och dra upp en bit på brädet."],
      ],
    },
    ludo: {
      intro:
        "Spela Fia gratis i webbläsaren mot sköldpaddan Hops och hans vänner, eller skicka runt telefonen för 2–4 spelare. Slå tärningen, hoppa med dina fyra pjäser runt brädet och se till att komma hem först. Du kan också spela Fia online med vänner, 2–4 spelare: skicka en länk så hänger de på från vilken mobil eller dator som helst.",
      howTo: [
        "Välj Lätt, Medel eller Svår för att spela mot 1–3 bottar, eller Vänner för 2–4 personer på samma enhet. Välj antal spelare och tryck på Start.",
        "Tryck på tärningen för att slå. Du behöver en sexa för att få ut en pjäs från boet till startrutan.",
        "Tryck på en lysande pjäs för att flytta den framåt lika många steg som tärningen visar. Finns det bara ett möjligt drag flyttas pjäsen av sig själv.",
        "En sexa ger dig ett slag till, men tre sexor i rad gör att du förlorar din tur. Landa på en motståndares pjäs så skickas den tillbaka till sin damm. Stjärnrutor och startrutor är säkra.",
        "Gå ett varv runt brädet och sedan upp längs din färgade hemmabana. Du måste slå exakt för att ta dig hem. Den som först får hem alla fyra pjäserna vinner.",
      ],
      tips: [
        "Använd en sexa för att få ut en ny pjäs tidigt: ju fler pjäser på brädet, desto fler val har du vid varje slag.",
        "Stanna inte ett till sex steg framför en motståndare. Det är precis dit den kan landa och slå ut dig. Stjärnrutor och startrutor är säkra platser.",
        "Att slå ut en pjäs som har gått långt drabbar din motståndare mest.",
        "När en pjäs står på din hemmabana kan ingen röra den, så skynda på pjäser som är i fara och låt de säkra vänta.",
        "Slå på Lär mig så pekar Hops ut ett bra drag varje tur och förklarar varför.",
        "Vill du spela mot en vän online? Öppna fliken Online, välj Spela mot en vän och välj 2, 3 eller 4 spelare, och skicka sedan länken. När en vän har gått med kan du trycka på Starta nu med Hops, så fyller Hops de tomma platserna. Snabbmatch parar ihop dig med nästa person som letar efter en match, och om ingen dyker upp inom 20 sekunder tar Hops platsen. Varje tur har en klocka på 20 sekunder.",
      ],
      faq: [
        ["Hur får man ut en pjäs i Fia?", "Du måste slå en sexa. Pjäsen flyttas till din startruta, och eftersom du slog en sexa får du slå igen."],
        ["Vad händer om man slår tre sexor i rad?", "Din tur tar slut direkt och den tredje sexan spelas inte. Nästa spelare slår."],
        ["Kan man slå ut en pjäs som står på en stjärna?", "Nej. Stjärnrutor och de färgade startrutorna är säkra: pjäser där kan inte skickas hem, och olika färger får dela ruta."],
        ["Måste man slå exakt för att komma i mål?", "Ja. En pjäs kan bara gå in i hemtriangeln med exakt rätt tal. Är slaget för stort flyttar du en annan pjäs i stället."],
        ["Hur många kan spela?", "Två till fyra. Spela mot 1, 2 eller 3 bottar (Hops, ankan Pip och snigeln Shelly), eller välj Vänner och skicka runt enheten för 2–4 spelare."],
        ["Hur smarta är bottarna?", "Lätt flyttar nästan på måfå, Medel spelar vettigt med något enstaka misstag, och Svår letar alltid efter utslagningar, säkra rutor och snabbaste vägen hem."],
        ["Är Fia gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto. Ditt spel sparas om du lämnar det mitt i."],
        ["Kan jag spela Fia online med vänner?", "Ja. Välj Online, sedan Spela mot en vän, och skicka länken i ett meddelande eller en chatt. Din vän trycker på den så startar spelet på deras mobil eller dator. Upp till fyra personer kan sitta vid samma bord. Snabbmatch hittar en slumpmässig motståndare i stället, och dina vinster mot andra hamnar på topplistan för Online."],
        ["Behöver vi ett konto för att spela online?", "Nej. Det är gratis och du behöver inte registrera dig: GameLake ger varje spelare ett gästnamn automatiskt. Det finns ingen öppen chatt, bara några trevliga reaktioner. Du kan skapa ett konto senare för att behålla dina framsteg på en annan enhet."],
      ],
    },
    dominoes: {
      intro:
        "Domino är ett klassiskt brickspel som du kan spela gratis i webbläsaren, här mot sköldpaddan Hops. Du spelar Draw-domino med ett dubbelsexa-set: matcha ändarna, töm handen först och jaga 100 poäng på Lätt, Medel eller Svår. Gillar du inte att dra brickor? Byt till Block-domino. Gjort för mobilen, utan nedladdning. Du kan också spela domino online med en vän: skicka en länk så hoppar de in från vilken mobil eller dator som helst.",
      howTo: [
        "Du och Hops får 7 brickor var från ett dubbelsexa-set med 28 brickor. Resten ligger nedvända i högen.",
        "Den som har den högsta dubbeln (6-6, sedan 5-5…) lägger ut först. Har ingen någon dubbel börjar den som har den tyngsta brickan.",
        "När det är din tur lägger du en bricka vars tal matchar någon av de två öppna ändarna på raden. Brickor som går att spela lyfter sig: tryck på en eller dra den till en ände. Passar den på båda ändarna trycker du på den ände du vill ha.",
        "Passar ingen bricka? Tryck på högen och dra tills du hittar en som passar. När högen är tom passar du. Med Block-regler finns ingen dragning, då passar du bara.",
        "Töm handen för att vinna ronden och få poäng för prickarna som är kvar i Hops hand. Om ingen kan lägga blir spelet blockerat och den lättare handen vinner. Först till 100 poäng (50 på Lätt) vinner matchen.",
      ],
      tips: [
        "Bli av med tunga brickor som 6-6 och 6-5 tidigt. Går Hops ut först räknas varje prick i din hand till hans fördel.",
        "Lägg ut dubbelbrickor tidigt också: en dubbel passar bara ett tal, så den är lättast att få fast med.",
        "Spara en blandning av olika tal på handen så att du kan svara på vilken ände Hops än lämnar öppen.",
        "Har du flera brickor med samma tal? Gör det talet till en öppen ände, så kan du fortsätta svara på det.",
        "Håll koll på när Hops drar eller passar: just då saknar han talen som ligger i ändarna. Lämna de talen öppna så måste han dra igen.",
        "Kört fast? Tryck på Lär mig: Hops markerar en bra bricka och förklarar varför.",
        "Vill du spela mot en vän online öppnar du fliken Online, väljer Spela mot en vän och skickar länken. Spelet startar så fort de öppnar den, och varje drag har en klocka på 45 sekunder. Snabbmatch parar ihop dig med nästa person som letar efter en match, och om ingen dyker upp inom 20 sekunder tar Hops platsen.",
      ],
      faq: [
        ["Hur spelar man domino?", "Varje spelare drar 7 brickor. Den högsta dubbeln börjar, sedan turas ni om att lägga en bricka vars tal matchar en öppen ände på raden. Kan du inte lägga drar du från högen (eller passar när den är tom). Den som först lägger alla sina brickor vinner ronden och får poäng för prickarna som är kvar i motspelarens hand."],
        ["Hur räknar man poäng i domino?", "I det här klassiska Draw-spelet får den som vinner ronden summan av prickarna som är kvar i den andras hand. Blir spelet blockerat vinner den med färre prickar och får poäng för den andra handen. Matchen går till 100 poäng, eller 50 på Lätt."],
        ["Vad händer när ingen kan lägga?", "Då är spelet blockerat. Båda händerna räknas och spelaren med lägst summa prickar vinner ronden. Är summorna lika får ingen poäng."],
        ["Vad är skillnaden mellan Draw- och Block-domino?", "I Draw-domino drar du brickor från högen när du inte kan lägga. I Block-domino finns ingen hög att dra från, så du passar helt enkelt, vilket gör det viktigare att blockera motståndaren."],
        ["Hur många brickor finns det i ett dubbelsexa-set?", "28 brickor: varje talpar från 0 till 6 finns exakt en gång, inklusive de sju dubbelbrickorna från 0-0 till 6-6. Hela setet innehåller 168 prickar."],
        ["Vilken är den bästa strategin i domino?", "Bli av med tunga brickor och dubbelbrickor tidigt, spara en blandning av tal, spela mot tal som du har många av och kom ihåg vilka tal motståndaren inte kunde lägga på."],
        ["Är det här dominospelet gratis?", "Ja. Du spelar gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Kan jag spela domino online med en vän?", "Ja. Välj Online och sedan Spela mot en vän, och skicka länken i ett meddelande eller en chatt. Din vän trycker på den och spelet startar på deras mobil eller dator. Snabbmatch hittar i stället en slumpmässig motståndare, och dina vinster mot andra hamnar på Topplistan online."],
        ["Behöver vi ett konto för att spela online?", "Nej. Det är gratis och du behöver inte registrera dig: GameLake ger varje spelare ett gästnamn automatiskt. Det finns ingen öppen chatt, bara några vänliga emojis. Du kan skapa ett konto senare för att behålla dina framsteg på en annan enhet."],
      ],
    },
    spacerocks: {
      intro:
        "Space Rocks är ett gratis asteroidspel i webbläsaren: styr ett neonglödande rymdskepp genom en stjärnklar himmel i djupa rymden och spräng rymdstenarna innan de krockar med dig. Stora stenar delas i mellanstora, mellanstora i små, och flygande tefat kommer susande och skjuter tillbaka. Spela på mobilen eller datorn, ta dig an Dagens våg eller tävla mot en vän online.",
      howTo: [
        "Sväng med vänster- och högerpilen (eller A och D), flyg med uppåtpilen (eller W) och skjut med mellanslag. På mobilen väljer du Sikta (tryck på himlen där du vill skjuta, så vänder sig skeppet och skjuter själv) eller Knappar (sväng- och flygknappar till vänster, Skjut till höger).",
        "Skeppet fortsätter glida när du släpper Flyg, precis som i rymden. Vänd dig om och flyg åt andra hållet för att bromsa.",
        "Allt går runt: flyger du ut vid en kant kommer du in på andra sidan. Stenar och skott gör likadant.",
        "Stora stenar ger 20 poäng och delas i två, mellanstora 50 och små 100. Ett stort tefat ger 200 poäng och ett litet 1 000.",
        "Rensa alla stenar för att klara vågen. Nästa våg har fler och snabbare stenar. Du får ett extra skepp var 10 000:e poäng (var 5 000:e på Lätt). När ditt sista skepp blir träffat är spelet slut.",
      ],
      tips: [
        "Håll dig nära mitten och låt stenarna komma till dig. De flesta skepp går förlorade när man flyger snabbt rakt in i en klunga.",
        "Spräng stora stenar en i taget. Om du krossar allt på en gång fylls himlen av små, snabba bitar.",
        "Skjut tefaten så fort de dyker upp. De skjuter tillbaka, och det lilla siktar på dig.",
        "Dina skott går också runt kanterna, så du kan träffa en sten på andra sidan himlen.",
        "Kört fast? Slå på Lär mig: Hops ringar in stenen du bör hålla koll på och drar en prickad linje dit skottet ska gå. Spel med hjälp räknas som övning och ger inget rekord.",
        "Vill du tävla mot någon online öppnar du fliken Tävla. Ni får samma stenar i 3 minuter, och den med högst poäng vinner.",
      ],
      faq: [
        ["Hur spelar man asteroidspel på mobilen?", "Välj Sikta eller Knappar under himlen. Med Sikta trycker du där du vill skjuta, så vänder sig skeppet och skjuter själv. Håll inne Flyg för att röra dig. Med Knappar får du sväng- och flygknappar till vänster och en Skjut-knapp till höger."],
        ["Är Space Rocks gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Är det här det klassiska arkadspelet?", "Nej. Space Rocks är GameLakes eget spel i stil med arkadklassikern Asteroids från 1979, med liknande regler: tröghet, skärmen som går runt, stenar som delas, tefat och extra skepp."],
        ["Hur många poäng ger varje sten?", "Stora stenar ger 20, mellanstora 50 och små 100. Tefat ger 200 (stora) eller 1 000 (små)."],
        ["Vad är skillnaden mellan Lätt, Medel och Svår?", "Lätt har 5 skepp, långsammare stenar, snälla tefat och en mindre träffyta. Medel spelas som arkadspelet. Svår börjar med fler och snabbare stenar, och från våg 2 kommer små tefat som siktar skarpt."],
        ["Vad är Dagens våg?", "Varje dag får alla samma spel på Medel, med samma stenar i varje våg. Spela det för att behålla din dagliga svit och jämföra poäng."],
      ],
    },
    minigolf: {
      intro:
        "Spela Minigolf gratis online i 3D på fyra banor med 9 hål: Hedgerow Parks trädgårdsgräsmattor och häckLabyrinter, Neon Citys labyrinter över en stad i natten, Canyon Mesas pussel bland röda klippor och Frost Peaks snöfält. Hitta vägen genom labyrinterna, rulla ner för trappstegen, tajma väderkvarnar, gräsklippare, laserstänger, snöbollar och vandrande snögubbar, och plocka föremål från ?-lådor. Dagligen är sex hål som är likadana för alla. Spela online med upp till 8 vänner på samma hål, eller kör en party mot Hops. Ingen nedladdning och gjort för mobilen.",
      howTo: [
        "Dra bakåt från bollen, som när du spänner en slangbella: ju längre du drar, desto hårdare slag. Släpp för att slå. På dator siktar och styr du kraften med piltangenterna, och slår med mellanslag.",
        "Dra var som helst annars för att vrida kameran, och zooma genom att nypa eller scrolla. 🔭 tittar fram till nästa hål och ⟲ tar tillbaka kameran till din boll. Varje hål börjar med en överblick över hela hålet, så att du kan planera din linje.",
        "Få ner bollen i hålet med så få slag som möjligt. Varje hål har ett par, alltså de slag en bra spelare behöver. Hedgerow Parks 9 hål är par 29. Gå i mål på eller under par för tre stjärnor.",
        "Ett gap i kanten på ett trappsteg låter bollen rulla ner till nivån under, helt utan straff. Gropar kostar ett slag och lägger tillbaka bollen där du slog ifrån. Rabatter, sand och snödrivor bromsar kraftigt, is får bollen att glida, fartplattor skjuter på den, stötfångare knuffar iväg den, och snurror, väderkvarnar och allt annat som rör sig slår den ur kurs. På Lätt och Medel plockas bollen upp efter 8 slag, på Svår efter 6.",
        "Rulla genom en ?-låda för att vinna ett föremål (väskan rymmer tre): Ghost ball går igenom stötfångare, väderkvarnar och rörliga hinder, Magnet cup drar in bollen från längre håll, Sticky ball stannar tidigare och Mulligan låter dig slå om ditt senaste slag. Tryck på ett föremål för att aktivera det till nästa slag.",
      ],
      tips: [
        "Tänk på farten först. En boll som rullar sakta ramlar ner, en snabb fastnar på kanten och rusar förbi. Sikta på att stanna lite bakom hålet.",
        "Använd kanterna. Bollen lämnar en kant i ungefär samma vinkel som den träffade, så du kan studsa den runt kurvor och förbi hinder.",
        "Leta efter gapen i kanterna innan du slår. Att falla ner till nivån under är ofta genvägen, men fundera på var bollen landar och hur långt den rullar.",
        "Titta på en väderkvarn ett varv och slå sedan så att bollen når öppningen när vingarna är uppe. Det tar en stund innan bollen är framme, så slå strax innan öppningen kommer.",
        "Spara Ghost ball till Windmill Gate och Mower Lane, och Sticky ball till isiga hål där bollen annars glider förbi. Ha en Mulligan kvar till slaget som slutar i en grop.",
        "Kört fast? Tryck på Lär mig: Hops planerar ett slag med den riktiga fysiken, ritar linjen på banan och förklarar den. Tryck på Ta Hops slag för att spela det. En runda där Lär mig hjälpte till räknas som övning.",
      ],
      faq: [
        ["Hur spelar man minigolf?", "Slå bollen från utslagsplatsen ner i hålet med så få slag som möjligt, och spela den därifrån den stannar. Varje hål har ett par, det resultat en bra spelare förväntas klara. När alla hål är spelade vinner den med lägst totalsumma."],
        ["Vad betyder par i minigolf?", "Par är antalet slag en bra spelare ska klara ett hål på, oftast 2 till 4 i minigolf. Ett under par är en birdie, två under är en eagle och ett över är en bogey. På Hedgerow Park är de 9 hålen par 29."],
        ["Vad händer om bollen hamnar i vattnet?", "Du får ett straffslag och spelar om från platsen där du slog. Ett plask kostar alltså två slag totalt: själva slaget och straffet."],
        ["Vad gör ?-lådorna?", "Rulla genom en för att vinna ett föremål. Väskan rymmer tre: Ghost ball (går igenom stötfångare, väderkvarnar och rörliga hinder under ett slag), Magnet cup (hålet drar in bollen från längre håll), Sticky ball (stannar tidigare) och Mulligan (slå om ditt senaste slag)."],
        ["Kan jag spela minigolf med vänner?", "Ja. Välj Online och dela länken: upp till 8 spelare slår på samma hål samtidigt, på vilken bana som helst, med en timer på varje hål, och Hops fyller de tomma platserna. Bollarna knuffar till varandra, och ?-lådorna ger också sabotageföremål: Freeze, Gust, Fog, Swap, Mud och Tiny Cup. Party mot Hops är samma spel offline mot tre Hops-spelare."],
        ["Vad är skillnaden mellan Lätt, Medel och Svår?", "Alla tre spelar alla 9 hål. Lätt visar prickar där bollen kommer att rulla, med studsar inräknade, och hålen drar in bollen från längre håll. Medel har bara siktpilen (grön för mjukt, gul för medel, röd för fullt slag). Svår har en vanlig vit pil, snabbare väderkvarnar och rörliga hinder, och bollen plockas upp efter 6 slag i stället för 8."],
        ["Finns det fler minigolfbanor?", "Ja, fyra banor med 9 hål vardera, som du väljer på bankartan som öppnas före en runda (och via knappen Meny): Hedgerow Park, trädgårdsgräsmattor med häcklabyrinter, gräsklippare, vattenspridare, väderkvarnar och rabatter. Neon City, labyrinter som svävar över en stad i natten med snurrande stänger, glidande laserstänger, fartplattor, fall och långsam lila geggamoja. Canyon Mesas, pusselhål som trappar ner längs röda klipplatåer med fall, hopprampar, gropar, plankbroar, snurror, gruvvagnar och rullande stenblock. Och Frost Peak, kuperade vinterhål uppför och nerför snöiga backar med rullande snöbollar, vandrande snögubbar, stötfångare, isbanor och snödrivor. Varje bana har sin egen runda och sina egna rekord, och onlinebord kan välja vilken bana som helst. Dagligen spelas på Hedgerow Park."],
        ["Hur fungerar hoppen och klyftorna på Canyon Mesas?", "En hoppramp skickar en snabb boll flygande över ett fall eller en mur, medan en långsam boll bara rullar över den. Klyftorna har ingen kant runt sig: en boll som rullar eller landar i en faller, kostar ett slag och läggs tillbaka där du slog ifrån, precis som vatten. Gå över på repbroarna, eller ta hoppet."],
        ["Kan jag titta runt på de stora hålen?", "Ja. Dra på banan för att vrida kameran, nyp eller scrolla för att zooma ut över hela hålet, och dra med två fingrar (eller med höger musknapp eller Skift) för att flytta dig runt på banan. Knappen ⟲ tar tillbaka kameran till din boll."],
        ["Finns det en daglig minigolfbana?", "Ja. Dagligen är sex hål från Hedgerow Park, likadana för alla spelare den dagen, så att du kan jämföra resultat med vänner."],
        ["Är det här minigolfspelet gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    brickbreaker: {
      intro:
        "Spela Brick Breaker gratis i webbläsaren: styr träbrickan, studsa den krämvita bollen och krossa alla block på ett mysigt hörnkafé. Oändligt med nivåer på Lätt, Medel och Svår med en bossnivå var 10:e nivå, åtta power-ups, TNT-kedjor, kombon upp till ×5, en ny Dagens nivå varje dag och poängrace online mot vänner. Ingen nedladdning och gjort för mobilen.",
      howTo: [
        "Dra var som helst för att flytta plattan åt vänster och höger. På mobilen kan du också dra tummen i fältet under spelplanen, så att den aldrig skymmer bollen. På dator flyttar du musen eller använder piltangenterna eller A och D.",
        "Tryck, klicka eller tryck på mellanslag för att skjuta iväg bollen. Var den träffar plattan avgör vinkeln: mitten skickar den rakt upp, kanterna skickar den åt sidan.",
        "Nå nivåns mål: rensa banan, befria kattungarna, samla mynten, besegra bossen eller nå en viss poäng. Färgade block går sönder på en träff, stål på två och kristall på tre. Väggar går aldrig sönder, så sikta runt dem.",
        "Fånga kapslarna som faller från sönderslagna block: Bred platta, Tre bollar, Långsam boll, Klibbig platta, Laser, Eldboll, Sköld och Magnet. Undvik de två dåliga, Krymp och Snabb boll.",
        "Om bollen faller förbi nederkanten förlorar du ett liv: du får 5 per nivå på Lätt och 3 på Medel och Svår. Klara en nivå för att få 1–3 stjärnor och öppna nästa. Tryck på P eller Esc för att pausa.",
      ],
      tips: [
        "Sikta med plattans kanter. Om du träffar bollen nära en kant far den iväg i en brant vinkel, och så kommer du åt sidorna och luckorna mellan väggarna.",
        "Få upp bollen ovanför blocken. När den studsar mellan taket och blockens baksida krossar den massor av block helt gratis och bygger upp ett stort kombo.",
        "Kombot växer så länge bollen fortsätter krossa block utan att röra plattan: ×2 från det 4:e blocket, ×3 från det 7:e, upp till ×5. Stora kombon och många liv kvar ger fler stjärnor.",
        "Träffa TNT när det ligger bredvid sega block eller mer TNT: en enda explosion kan sätta igång en hel kedja.",
        "Jaga inte varenda kapsel. Håll ögonen på bollen först, ta de bra kapslarna när bollen är högt uppe och låt Krymp och Snabb boll falla förbi.",
        "Var 10:e nivå är en boss: en stor blockfigur som glider fram och tillbaka längst upp och tål många träffar. Undvik det den släpper, och med Eldboll eller Laser blir striden mycket kortare.",
        "Nybörjare? Tryck på Lär mig: Hops visar var bollen kommer ner, var du ska ha plattan och vilket block den träffar.",
      ],
      faq: [
        ["Hur spelar man Brick Breaker?", "Flytta plattan under bollen så att den studsar upp igen, och krossa blocken ovanför dig tills du når nivåns mål. Stället där bollen landar på plattan bestämmer vinkeln. Om bollen faller förbi nederkanten förlorar du ett liv."],
        ["Hur siktar man i Brick Breaker?", "Använd den del av plattan som bollen landar på. Mitten skickar den nästan rakt upp, och ju längre ut mot en kant du träffar, desto mer vinklas den åt det hållet. Med Klibbig platta kan du hålla fast bollen och sikta innan du skjuter iväg den igen."],
        ["Vad gör power-ups?", "Bred platta gör plattan bredare, Tre bollar ger dig tre bollar, Långsam boll saktar ner bollen, Klibbig platta fångar bollen så att du kan sikta, Laser skjuter på blocken ovanför, Eldboll går rakt igenom block, Sköld lägger en linje under plattan som räddar en boll och Magnet drar kapslar till dig. Krymp och Snabb boll är dåliga, så undvik dem."],
        ["Hur många nivåer finns det?", "Det tar aldrig slut. Lätt, Medel och Svår börjar alla med 5 handgjorda nivåer, sedan kommer nya nivåer hela tiden och blir svårare ju längre du kommer. Nivå 25 är likadan för alla, var 10:e nivå är en boss, och på nivåkartan kan du spela om alla nivåer du har nått."],
        ["Är Brick Breaker gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Finns det en daglig nivå i Brick Breaker?", "Ja. En ny Dagens nivå dyker upp varje dag vid midnatt. Den är likadan för alla spelare, så du kan jämföra poäng med vänner och på topplistan."],
        ["Kan jag spela Brick Breaker mot en vän?", "Ja. Välj Race, sedan Spela mot en vän och skicka länken. Ni får exakt samma nivåer och samma power-ups i två och en halv minut, och den som har högst poäng när tiden är slut vinner."],
      ],
    },
    pinball: {
      intro:
        "Flipper är ett gratis flipperspel i webbläsaren, gjort för mobil och dator, under en stjärnhimmel. Skjut bollen upp i Teleskopbanan och den vänstra orbiten, in i Kometviken och Stjärnvirveln, lås tre bollar för multiball, klara sex uppdrag och jaga rekord. Det finns tre svårighetsnivåer, en dagsbana som är likadan för alla och en poängrace online på 3 minuter.",
      howTo: [
        "Skjut ut bollen med utskjutaren: dra nedåt på banan och släpp (eller håll in mellanslag och släpp). Ju längre du drar, desto hårdare skjuts bollen.",
        "Tryck på vänstra eller högra halvan av banan för att lyfta den flippern. Håll kvar för att hålla flippern uppe. På tangentbord använder du ← och → (eller Z och M).",
        "Du får poäng när du träffar bumpers, mål, orbits och Kometviken. Rulla igenom alla fyra S-T-A-R-banorna högst upp för att höja din poängmultiplikator, som mest ×5.",
        "Slå ner de tre fällbara målen så tänds Stjärnvirvelns lås, och skjut sedan en boll i Stjärnvirveln för att låsa den. När du har låst tre startar multiball: två bollar till kommer in, och Stjärnvirveln ger en jackpot.",
        "När bollen faller mellan flipperna eller ner i en sidobana på någon sida är den förlorad. Du har 3 bollar (5 på Lätt), och spelet är slut när den sista är borta.",
      ],
      tips: [
        "Ny på flipper? Tryck på Lär mig: Hops ringar in nästa skott att sikta på, sätter en gyllene prick på flippern och ropar när du ska slå. Spel med coachning är bara träning och räknas inte till rekorden.",
        "Håll en flipper uppe för att fånga bollen och stoppa den. Då kan du sikta ett lugnt skott i stället för att slå på måfå.",
        "Var bollen ligger på flippern avgör skottet: nära foten går den nästan rakt upp, nära spetsen går den över banan.",
        "Sidobanorna kräver korsade skott: vänster flipper för Teleskopbanan och höger flipper för den vänstra orbiten, träffa nära spetsen. Det räcker att nå den streckade plattan längst ner: skopan skjuter upp bollen i banan.",
        "Följ uppdragsfältet ovanför banan: varje uppdrag visar vilka skott som är värda att satsa på och ger en rejäl bonus när det är klart.",
        "Slå inte med båda flipperna samtidigt av ren vana: då blir det en lucka i mitten och bollen blir svårare att kontrollera.",
        "Skjut ut med rätt drag så att bollen rullar genom den blinkande banan högst upp: det är ett skill shot värt 5 000 poäng.",
        "När du slår flyttas de tända banorna högst upp åt vänster eller höger. Använd det för att styra den släckta banan under bollen.",
        "Stava M-O-O-N med de fyra målen till höger för att tända båda kickbackarna, som räddar en boll som är på väg ner i en sidobana.",
      ],
      faq: [
        ["Hur spelar man flipper?", "Skjut ut bollen med utskjutaren och håll den i spel med de två flipperna längst ner. Varje bumper, mål och bana som bollen träffar ger poäng. Om bollen faller förbi flipperna är den förlorad, och när din sista boll är borta är spelet slut. Målet är att få så hög poäng som möjligt."],
        ["Hur styr jag flipperna på mobilen?", "Tryck och håll på vänstra halvan av banan för vänster flipper och på högra halvan för höger flipper. Du kan använda båda tummarna samtidigt. För att skjuta ut drar du nedåt var som helst på banan och släpper, eller så trycker du bara på utskjutningsbanan till höger."],
        ["Vad är multiball?", "Slå ner de tre fällbara målen i mitten så tänds Stjärnvirvelns lås, och skjut sedan bollen i Stjärnvirveln för att låsa den. När du har låst tre bollar skjuts två extra bollar ut. Så länge du har mer än en boll i spel ger Stjärnvirveln en jackpot på 7 500 poäng (gånger din multiplikator), och en orbit eller ett skott in i Kometviken tänder den igen."],
        ["Vad är ett skill shot?", "En bana högst upp blinkar medan bollen ligger på utskjutaren. Skjut ut med precis rätt drag så att bollen faller genom just den banan, då får du en bonus på 5 000 poäng."],
        ["Har det här flipperspelet tilt?", "Nej. Här finns ingen knuffning eller tilt, så du kan inte förlora en boll genom att skaka bordet. På Lätt finns dessutom en kickback som alltid är på och ett längre bollskydd."],
        ["Är det här flipperspelet gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto. Ditt rekord sparas för varje nivå."],
        ["Kan jag spela flipper online mot någon?", "Ja. Välj Race för en poängrace på 3 minuter: ni får samma bana och samma tur, och den som har högst poäng när tiden är ute vinner. Skicka en länk för att spela mot en vän."],
      ],
    },
    whackamole: {
      intro:
        "Whack-a-Mole är det klassiska slå-mullvaden-spelet, och du spelar det gratis i webbläsaren. Det utspelar sig i ett tivolistånd en kväll där mullvadar sticker upp ur hålen i disken och du klappar till dem med en mjuk leksakshammare innan de dyker ner igen. Guldmullvadar ger extra poäng, den sovande mullvadsungen kostar poäng och varje runda varar i 60 sekunder. Spela gratis på mobilen eller datorn, ta dagens runda eller tävla mot en vän online.",
      howTo: [
        "Tryck på en mullvad (eller klicka på den) medan den sticker upp ur hålet. På datorn kan du också använda tangenterna Q W E, A S D och Z X C, en tangent per hål, placerade som hålen.",
        "En brun mullvad ger 10 poäng och en guldmullvad med krona ger 50. Guldmullvadarna gömmer sig snabbare, så ta dem först.",
        "Slå inte på den sovande mullvadsungen med nattmössa: det kostar 25 poäng och bryter din kombo. Låt den bara sjunka ner igen.",
        "Träffa mullvadar i följd för att bygga en kombo: 5 i rad dubblar poängen, 10 tredubblar dem och 20 gör dem fyra gånger så stora. Om en mullvad kommer undan börjar kombon om. Att trycka på ett tomt hål kostar ingenting.",
        "Mullvadarna kommer fortare och gömmer sig tidigare när de 60 sekunderna tickar ner. När tiden är slut får du stjärnor efter din poäng: Lätt har 6 hål, Medel och Svår har 9.",
      ],
      tips: [
        "Håll fingret eller hammaren nära mitten av planen: då är varje hål bara ett kort drag bort.",
        "När två mullvadar är uppe, ta den som kom upp först. Den gömmer sig också först.",
        "Ta alltid guldmullvaden först: en är värd lika mycket som fem bruna, och mer med en kombo.",
        "Titta efter innan du trycker när en nattmössa dyker upp. Mullvadsungen är mindre och ljusare än en mullvad, blundar och har blå nattmössa.",
        "Din kombo är viktigare än en enskild mullvad: med en kombo på 20 är varje mullvad värd 40 poäng.",
        "Kör fast? Slå på Lär mig: Hops pekar ut nästa mullvad innan den dyker upp, varnar dig för mullvadsungen och sänker tempot i rundan lite. Rundor med coachning är övning och sätter inget rekord.",
      ],
      faq: [
        ["Hur spelar man Whack-a-Mole?", "Mullvadar sticker upp ur hålen en kort stund och du slår dem innan de gömmer sig igen. Varje mullvad du träffar ger poäng. På GameLake varar en runda i 60 sekunder, guldmullvadar ger 50 poäng, bruna 10, och att träffa den sovande mullvadsungen kostar 25."],
        ["Är Whack-a-Mole gratis att spela?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Hur får man högt resultat i Whack-a-Mole?", "Bygg kombos. Fem träffar i rad dubblar poängen och tjugo i rad gör dem fyra gånger så stora, så att inte missa någon mullvad är värt mer än ren snabbhet. Ta varje guldmullvad och träffa aldrig mullvadsungen."],
        ["Vad är skillnaden mellan Lätt, Medel och Svår?", "Lätt har 6 hål och långsamma mullvadar som stannar uppe i nästan två sekunder. Medel har 9 hål och upp till tre mullvadar samtidigt. Svår har 9 hål, mullvadar som mot slutet gömmer sig på ungefär en halv sekund och fler mullvadsungar."],
        ["Kan jag spela Whack-a-Mole med en vän?", "Ja. Öppna fliken Race och skicka länken till din vän, eller vänta på en snabbmatch. Ni får exakt samma mullvadar i exakt samma ögonblick i 60 sekunder, ni ser varandras poäng live och den med flest poäng vinner."],
        ["Vad är dagens runda?", "Varje dag får alla samma runda på Medel, med samma mullvadar som dyker upp i samma hål. Spela den för att hålla din dagliga svit vid liv och jämföra poäng med vänner."],
      ],
    },
    airhockey: {
      intro:
        "Spela Airhockey gratis i webbläsaren: glid med din glansiga klubba över ett glödande neonbord och smäll den pärlvita pucken i Hops mål. Först till 7 vinner. Kurva pucken med skruv, slå kraftskott, plocka power-ups i Party-läge, möt Hops på Lätt, Medel eller Svår, spela två på samma enhet eller utmana en vän online i realtid. Ingen nedladdning och gjort för mobilen.",
      howTo: [
        "Dra din klubba (den limegröna) på din halva av bordet: nedre halvan på mobil, vänstra halvan på dator. Med mus flyttar du den bara runt, och du kan också styra med W A S D eller piltangenterna. På mobil blir bordet större i helskärm.",
        "Slå pucken i Hops mål, öppningen i andra änden av bordet. Hops spelar med den rosa klubban. Du kan inte gå över mittlinjen, så vänta tills pucken kommer till din sida.",
        "Svinga genom pucken i stället för att bara nudda den: farten i din klubba går över i pucken. Ett riktigt hårt slag är ett kraftskott: pucken lyser bärnstensgul, drar en svans efter sig och farten blinkar upp i km/h. Mätaren på högra kanten visar hur hårt du slog, och poängen lyser på spelarskyltarna bredvid bordet.",
        "Svep åt sidan när du slår för att ge pucken skruv, så kurvar den på vägen. Skruven avtar ju längre pucken rullar, och en kant tar bort det mesta av den.",
        "Skydda ditt eget mål mellan skotten. Ställ dig på linjen mellan pucken och mitten av ditt mål, en bit ut framför.",
        "Varje mål är en poäng, och den som fick bollen i mål serverar nästa gång. Först till 7 mål vinner matchen, och det vinnande målet spelas upp igen i slow motion (tryck för att hoppa över).",
      ],
      tips: [
        "Kantskott slår en målvakt i mitten: sikta mot sidokanten, så studsar pucken in i en vinkel som är svår att blockera.",
        "Kurva förbi en försvarare: en svepning åt sidan böjer pucken, så ett skott som går mot Hops klubba kan svänga runt den. Slå på närmare håll, för kurvan avtar ju längre pucken går.",
        "Spara kraftskotten till ett öppet hörn. En puck i full fart är svår att stoppa, men den kommer tillbaka lika snabbt om den träffar hans klubba.",
        "Jaga inte pucken in på Hops halva av bordet. Slå den och glid sedan direkt tillbaka framför ditt mål.",
        "Skjut aldrig pucken mot ditt eget mål framifrån. Ligger den bakom din klubba, gå runt den först.",
        "På Lätt kan Hops inte läsa kantskott. På Svår kan han det, så blanda raka skott, kantskott och kurvor så att han måste gissa.",
        "I Party-läge styr du pucken genom de lysande symbolerna: Två puckar ger dig en extra puck i 12 sekunder, Stort mål gör Hops mål bredare i 10 sekunder, och Sköld sätter upp en barriär framför ditt mål som stoppar ett skott.",
        "Vill du lära dig? Tryck på Lär mig: Hops visar var du ska stå eller vilket skott du ska ta, med en prickad linje för pucken och en rad som förklarar varför. Pucken går lite långsammare, och matcher med coachning är träning, så de räknas inte till ditt rekord.",
      ],
      faq: [
        ["Hur spelar man airhockey?", "Varje spelare har en klubba på sin egen halva av bordet. Slå pucken i motståndarens mål och stoppa den från att gå i ditt. Varje mål ger en poäng, och först till 7 vinner."],
        ["Vilka är reglerna i airhockey?", "Håll dig på din egen halva, gör mål genom att få in hela pucken i det andra målet, och den som fick bollen i mål serverar nästa gång. I det här spelet går en match till 7 mål, vilket också är den vanliga speltiden på riktiga bord."],
        ["Hur vinner man i airhockey?", "Försvara först: håll klubban mellan pucken och mitten av ditt mål. Anfall sedan med kantskott mot sidokanterna, kurvade skott och snabba raka skott mot den sida av målet som motståndaren inte täcker."],
        ["Hur skruvar man pucken i airhockey?", "Flytta klubban åt sidan när du slår. Svepet ger pucken skruv, och den böjer av på vägen. Skruven avtar långsamt, och en studs mot kanten tar bort det mesta av den."],
        ["Kan jag spela airhockey online med en vän?", "Ja. Välj Online och sedan Snabbmatch för att spela mot nästa person som letar efter en match, eller bjud in en vän med en länk eller kod till ett privat bord. Det går i realtid, en mot en, och först till 7 vinner."],
        ["Vad gör Party-läge?", "Party är en match mot Hops med power-up-symboler på bordet. Träffa en med pucken för att få Två puckar (en extra puck i 12 sekunder), Stort mål (motståndarens mål blir bredare i 10 sekunder) eller Sköld (en barriär framför ditt mål i 10 sekunder som stoppar ett skott). Vanliga matcher har inga power-ups."],
        ["Kan två spela Airhockey på samma enhet?", "Ja. Välj 2 spelare. På mobil håller en spelare i nedre halvan och den andra i den övre. På dator använder spelare 1 musen eller W A S D och spelare 2 piltangenterna."],
        ["Är Airhockey gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Finns det en version för barn?", "Ja. På Lätt är Hops långsam och ofta ett steg efter, så att små spelare kan vinna, och Lär mig visar var du ska stå och vart du ska skjuta."],
      ],
    },
    dinorun: {
      intro:
        "Spela dinospelet gratis online: Dino Run är ett oändligt löparspel där en söt liten dinosaurie springer längs en vulkanstig. Hoppa över vass, stenar och stockar, huka dig under trollsländorna och se hur långt du kommer medan farten ökar och dagen blir till natt. Fungerar på mobilen och datorn.",
      howTo: [
        "Tryck på skärmen (eller tryck Space eller ↑) för att hoppa. Håll nere för ett högre och längre hopp: det behöver du för långa stockar och för två hinder i rad.",
        "Svep nedåt (eller tryck ↓, eller använd huka-knappen på mobilen) för att huka dig. Huka under trollsländor som flyger i huvudhöjd. Låga hoppar du över, och höga flyger över dig.",
        "Om du hukar i luften faller dinon snabbt ner, praktiskt när du hoppade för tidigt.",
        "Din poäng är antalet meter du springer plus 10 poäng för varje bär du tar. Vissa bär svävar högt upp, så du måste hoppa efter dem.",
        "Farten ökar under loppet, och var 700:e meter blir det natt en stund. På Lätt har du 3 hjärtan. På Medel, Svår, i Dagligen och i onlineracen räcker en krock för att loppet ska ta slut.",
      ],
      tips: [
        "Titta på högra sidan av skärmen, inte på din dino: ju tidigare du ser ett hinder, desto lugnare blir hoppet.",
        "Tryck snabbt för vass och stenar och håll nere för långa stockar. Ett hopp som du håller nere stannar längre i luften, så det tar sig också över två hinder i rad.",
        "Huka dig bara för trollsländor i huvudhöjd. En låg trollslända hoppar du över som en sten, och en hög kan du helt enkelt strunta i.",
        "Hoppa inte för tidigt: ett hopp som startar för snart landar på hindret, men ett snabbt hopp fungerar ända fram till att du når det. Och ett hopp som du trycker precis innan du landar sker så fort fötterna nuddar marken.",
        "Slå på Lär mig för att öva: Hops markerar nästa hinder och ropar ”hoppa” eller ”huka” i rätt ögonblick, med förklaring. Lopp med coachning räknas inte som ditt rekord.",
      ],
      faq: [
        ["Hur spelar man dinospelet?", "Tryck eller tryck på Space för att hoppa, och svep nedåt eller tryck ↓ för att huka dig. Hoppa över vass, stenar och stockar, huka under trollsländor och fortsätt springa så länge du kan. Ju längre du springer, desto högre poäng."],
        ["Tar dinospelet slut någon gång?", "Nej, det är ett oändligt löparspel: banan tar aldrig slut. Farten ökar tills den når sin toppfart, så loppet tar slut när du krockar med något."],
        ["Hur hoppar man högre i Dino Run?", "Håll nere hoppet (behåll fingret nere, eller håll Space) i stället för att bara trycka. Ju längre du håller, upp till en kort stund, desto högre och längre blir hoppet."],
        ["Kan jag tävla mot en vän?", "Ja. Välj Race för att springa samma bana som en annan spelare samtidigt. Du ser deras spökdino springa bredvid dig, och den som springer längst vinner. Tabellen spelar upp varje hopp och huk igen för att kontrollera sträckan, så poängen går inte att fuska med."],
        ["Är Dino Run gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    pingpong: {
      intro:
        "Spela Pingis gratis online: snabba arkadmatcher på ett blått proffsbord i en klubbs idrottshall, sett uppifrån. Skjut din racket åt sidan, vinkla bollen med kanten, skruva den med ett svep och ta poäng när bollen tar sig förbi den andra racketen. Spela mot Hops sköldpadda på Lätt, Medel eller Svår, mot en vän på samma enhet eller mot någon online. Vill du ha riktig sport, med studs på bordet och skruv? Prova Bordtennis 3D.",
      howTo: [
        "Skjut din racket längs din kortsida av bordet: dra var som helst på mobilen, eller använd musen (eller W/S, ↑/↓) på datorn. Tryck, klicka eller tryck Space för att serva.",
        "Möt bollen med racketen. Mitten skickar den rakt tillbaka, och ju närmare kanten den träffar, desto större blir vinkeln.",
        "Rör racketen när du slår för att skruva bollen. Bollväxlingarna går snabbare ju längre de pågår.",
        "Du får poäng när bollen tar sig förbi din motståndares racket. Först till 11 vinner, med två poängs marginal. Serven byts var 2:a poäng, och vid varje poäng från 10–10.",
      ],
      tips: [
        "Slå med kanten för att skicka bollen mot de bortre hörnen, och sikta sedan nästa boll åt andra sidan.",
        "Ett svep när du slår böjer bollen bort från motståndarens racket: perfekt för vinnande slag, men riskabelt när du är pressad.",
        "Stanna nära mitten av din sida mellan slagen, så att du når åt båda hållen.",
        "Vill du lära dig? Tryck på Lär mig så visar Hops vart bollen är på väg och var du ska placera racketen. Matcher med coachning är övning, så de hamnar inte på topplistan.",
      ],
      faq: [
        ["Hur spelar man pingis online?", "Skjut din racket för att möta bollen och skicka tillbaka den förbi motståndaren. Racketens kant vinklar bollen och ett svep när du slår skruvar den. Du får poäng när bollen tar sig förbi den andra racketen. Först till 11 med två poängs marginal vinner."],
        ["Kan jag spela pingis med en vän?", "Ja. Välj 2 spelare för att dela en enhet: på mobilen drar spelare 1 på nedre halvan och spelare 2 på övre halvan. På datorn använder spelare 1 W och S, och spelare 2 piltangenterna. Eller välj Online, sedan Spela mot en vän, och skicka länken. Med Snabbmatch hittar du en slumpmässig motståndare."],
        ["Vad är skillnaden mellan Pingis och Bordtennis 3D?", "Pingis är det snabba arkadspelet sett uppifrån: bollen studsar inte på bordet, och du får poäng när den tar sig förbi den andra racketen. Bordtennis 3D är den riktiga sporten i en neonklubb, sedd bakifrån din racket, med studs, nät, överskruv, underskruv och sidoskruv samt en turné mot rivaler."],
        ["Är det här pingisspelet gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    stickragdoll: {
      intro:
        "Spela Ragdoll Ruckus, ett gratis stickman ragdoll-fightingspel online i webbläsaren: åtta slappa pinngubbar, alla med egen personlighet, egen hånfras och en vild Special, slåss på fyra banor. Kedja ihop slag och sparkar, skjut upp och jonglera, greppa och kasta, och plocka upp vapnen som dyker upp, från basebollträ till gummikyckling. Besegra en rival på Lätt, Medel eller Svår, eller möt en vän eller en slumpmässig motståndare online.",
      howTo: [
        "Välj fighter, bana och om vapen ska dyka upp. Varje match är bäst av 3 ronder: slå ut motståndaren eller ha mest liv kvar när tiden går ut för att vinna en rond.",
        "Gå åt vänster och höger, hoppa och huka dig. Håll bakåt (bort från motståndaren) för att blocka, och tryck bakåt precis när ett slag landar för att parera det. Huka dig och håll bakåt för att blocka låga sparkar. Dubbeltryck på en riktning för att springa.",
        "Tryck på Slag om och om igen för en kombo med jabb, jabb, rak och uppercut. Spark avslutar kombon med en snurrande spark som studsar motståndaren mot väggen. Skjut upp slår upp motståndaren i luften så att du kan hoppa efter och jonglera.",
        "Grepp tar motståndaren i ett huvudlås: ge en knäspark och kasta sedan. Grepp slår blockering. Blir du fast? Tryck snabbt på Grepp för att ta dig loss. Ligger du ner? Håll en riktning för att rulla undan.",
        "Din chimätare fylls medan du slåss. När den lyser trycker du på Special. Om vapen är på dyker de upp på banan: ställ dig på ett och tryck på Grepp för att ta upp det, på Slag eller Spark för att svinga och på Grepp igen för att kasta det.",
      ],
      tips: [
        "Blocka och straffa sedan. De flesta kombon slutar med ett stort slag som du ser komma: blocka eller parera det och slå tillbaka innan motståndaren hämtat sig.",
        "Greppa en fighter som fortsätter blocka. Ett grepp går rakt igenom försvaret, och kastet skickar motståndaren dit du tittade.",
        "Lär dig din fighters Special. Scripts Lag Spike fryser, teleporterar och låter hugget landa i efterhand. Tricksters Hat Trick krymper dig så att du inte kan attackera. Samon äter för att läka, men träffar du honom mitt i mellanmålet får du en magstöt för dubbel skada. Sylas Inner Peace får dig att sitta ner medan hon läker.",
        "Vapen slits ut efter några svingar, och stolen går sönder efter en. Kasta ett vapen när det nästan är slut, och se upp för bananskal.",
        "Vill du lära dig? Slå på Coachtips på startskärmen eller i pausmenyn: en tips-ruta under matchen säger när du ska blocka, sopa, greppa eller använda din Special. Matcher med coach är träning, så de hamnar inte på topplistan.",
      ],
      faq: [
        ["Hur spelar man stickman ragdoll-fightingspel?", "Gå, hoppa och huka dig, blocka genom att hålla bort från motståndaren och attackera med Slag, Spark, Skjut upp och Grepp. Träffarna blir kombon, och pinnfigurerna flyger, studsar mot väggarna och voltar runt. Vinn 2 ronder för att vinna matchen."],
        ["Vilka är fighterna?", "Åtta stycken: Script, som är allvarlig och alltid laggar, busfröet Trickster med sin hög hatt, Syla, som inte låter något störa henne, Samon, som alltid är hungrig, trollkarlen Kuro och tre nykomlingar som precis dykt upp: Volt, Ronin och Juno. De känner alla varandra (nåja, förutom nykomlingarna), så de pratar medan de slåss."],
        ["Vilka vapen finns det?", "Basebollträ, stekpanna, nunchucks, gummikyckling, hopfällbar stol, banan, trafikkon, paraply och kratta, beroende på bana. Varje vapen svingas på sitt sätt och slits ut efter några träffar. Du kan också kasta dem."],
        ["Kan jag spela Ragdoll Ruckus online med en vän?", "Ja. Välj Spela online på startskärmen och sedan Spela mot en vän och skicka länken, eller Snabbmatch för att möta nästa person som letar efter en match. Välj fighter, så kommer bana och vapen från bordets inställningar."],
        ["Kan jag spela på mobilen?", "Ja. På mobilen får du en kontrollpanel under matchen: en spak för att gå, hoppa, huka dig och blocka, samt knappar för Slag, Spark, Skjut upp, Grepp, Special och Hån, så att tummarna aldrig skymmer fighterna. På dator använder du A och D för att gå, W för att hoppa, S för att huka dig, J för slag, K för spark, U för att skjuta upp, O för grepp, I för special och E för hån."],
        ["Är Ragdoll Ruckus gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble är ett gratis parkourspel som du spelar direkt i webbläsaren: ett oändligt runnerrace över stadens hustak för upp till 8 spelare. Byt fil, hoppa över hinder och glapp, glid under tvättlinorna, sväng vid varje hörn och håll dig före duvflocken som jagar bakre delen av fältet. Spela själv mot Hops, slå dig ihop med en kompis i Duos där ni kan skjuta iväg varandra framåt, eller skapa ett parti och tävla mot dina vänner online.",
      howTo: [
        "På mobilen sveper du åt vänster eller höger för att byta fil, uppåt för att hoppa och nedåt för att glida. På datorn använder du ← → (A D) för att styra, ↑ / W / mellanslag för att hoppa och ↓ / S / Skift för att glida.",
        "Varje tak slutar i ett hörn. Svep (eller tryck) mot svängen när du närmar dig: pilen blir grön när svängen har räknats, och du kommer ut ur hörnet i samma fil som du gick in i. Missar du den springer du rakt in i väggen.",
        "Q knuffar löparen bredvid dig eller strax framför dig ur balans (i Duos skjuter den i stället iväg din lagkamrat, och den kontrar en knuff som riktas mot dig). E använder din power-up och R ger den till någon annan.",
        "Power-ups: Speed Boost, Bubble Shield och Double Jump hjälper dig. Sticky Grenade och Ice Rink får den som följer efter dig att snubbla. Bread Bag och Water Balloon kastar du på någon framför dig (en röd ring visar var de landar).",
        "Duvflocken jagar bakre delen av fältet och blir snabbare med tiden. Hamnar du för långt efter hinner den ikapp dig. Den sista löparen (eller det sista laget) som fortfarande springer vinner. Vill du tävla mot vänner trycker du på Spela med vänner och delar inbjudan. Alla väljer varsin plats och värden startar racet, och Hops fyller de tomma platserna.",
      ],
      tips: [
        "Svep för svängen en sekund eller så före hörnet. Du kan fortfarande byta fil under upploppet: svepet mot svängen flyttar dig en fil och räknas samtidigt som svängen.",
        "Bröd får duvorna att störta ner på den som träffas, och på dig om du springer genom dina egna smulor.",
        "I Duos ställer du dig precis bakom din lagkamrat och trycker på Q för att skjuta iväg hen i ett långt språng framåt.",
        "Blir du knuffad? Tryck på Q i tid för att kontra, så faller din rival i stället.",
        "Lådor längre bak i fältet innehåller fler föremål att kasta, så att halka efter är inte slutet.",
      ],
      faq: [
        ["Hur många kan spela Rooftop Scramble tillsammans?", "Upp till 8 i ett parti, online. Tomma platser styrs av Hops, så ni kan starta med bara två personer."],
        ["Vad är Duos?", "Lag om två: du och din lagkamrat går igenom varandra, era knuffar träffar aldrig varandra och ni kan skjuta iväg varandra framåt. Det sista laget som fortfarande springer vinner."],
        ["Kan jag spela Rooftop Scramble på mobilen?", "Ja. Spelet är gjort för att svepa: åt vänster och höger för att byta fil och svänga, uppåt för att hoppa och nedåt för att glida, med knappar för knuffar och power-ups. Det går också att spela med tangentbord på datorn."],
        ["Är Rooftop Scramble gratis?", "Ja. Spela gratis i webbläsaren, utan nedladdning och utan konto. Mynten du tjänar på dina race kan du köpa munkjackor och skor för i Looks."],
      ],
    },
    drift: {
      intro:
        "Spela Drift Racing, ett gratis driftspel online: åtta bilar, två varv och två 3D-banor, sedda bakifrån bilen. Kör Midnight Circuit, en neonstad på natten, eller Sakura City med soliga gator under körsbärsträden. Välj en GT-coupé, en halvkombi eller en muskelbil i Garaget, driftar genom kurvorna för att samla driftpoäng och fylla din Nitro, boosta på raksträckorna och håll dig borta från väggarna och de andra bilarna, för varje smäll kostar dig fart och kombo. Tävla mot Hops och sex rivaler på Lätt, Medel eller Svår, eller mot upp till sju andra online, på mobilen eller datorn.",
      howTo: [
        "På mobilen är gasen automatisk: styr med pilknapparna. På dator använder du ↑ för gas, ↓ för broms och ← → för att styra.",
        "Håll in Drift (mellanslag på dator) när du svänger in i en kurva och fortsätt styra in i den: bakändan släpper och bilen glider genom kurvan. Släpp och räta upp för att få grepp igen.",
        "Drift ger poäng: större vinkel och högre fart ger mer, och multiplikatorn stiger ju längre du håller sladden. Poängen sparas när driften tar slut.",
        "Drift fyller också din Nitro. Tryck på Boost (Shift) på en raksträcka för ett rejält fartskjuts.",
        "Väggar och andra bilar får följder: en smäll kostar fart, en hård smäll gör att du snurrar runt och nollställer kombon du byggde upp, och en knuff bakifrån kan snurra en rival. Vattenpölarna i två kurvor ger sämre grepp, och marken vid sidan av vägen är långsam och hal. Kör först i mål efter två varv för att vinna.",
      ],
      tips: [
        "Sväng in lite tidigt, tryck på Drift och styr sedan in i sladden. För stor vinkel tar bort fart; stadiga 30 till 40 grader är snabbast.",
        "Spara Nitron till den långa startraksträckan och till utgångarna ur hårnålskurvan, där boosten räcker längst.",
        "Om du kör om, gör det på innersidan av en kurva. En knuff mot en rivals bakhörn snurrar honom, men en hård smäll nollställer även din egen kombo.",
        "Ny på spelet? Tryck på Lär mig: Hops ropar ut kurvorna och säger när du ska driftas och när du ska boosta. Race med coachning är övning och hamnar därför inte på topplistan.",
      ],
      faq: [
        ["Hur driftar man i Drift Racing?", "Håll in Drift (mellanslag på dator) när du svänger in i en kurva och fortsätt styra in i svängen. Bilens bakända glider ut; behåll gasen och styr för att hålla vinkeln, släpp sedan Drift och räta upp för att få grepp igen."],
        ["Vad gör Nitro?", "Nitro ger dig ett fartskjuts. Den fylls medan du driftar, så ju mer du sladdar, desto mer boost får du. Tryck på Boost (Shift) på en raksträcka; den tar slut efter några sekunder."],
        ["Vad händer om jag kraschar?", "Om du kör in i en vägg förlorar du fart i förhållande till hur hårt du träffar, och en hård eller vinklad smäll får bilen att snurra, spiller lite Nitro och nollställer driftkombon du byggde upp. Bilarna kan också knuffa varandra: en knuff bakifrån skjuter på bilen framför, och en träff i bakhörnet kan få den att snurra."],
        ["Är Drift Racing gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
        ["Vilka banor och bilar finns det?", "Två banor: Midnight Circuit, en neonstad på natten med pölar i två kurvor, och Sakura City, soliga gator i Tokyo-stil. I Garaget väljer du en GT-coupé, en halvkombi eller en muskelbil, alla med egen toppfart, acceleration och väghållning, i åtta färger."],
        ["Kan jag spela det här driftspelet med vänner online?", "Ja. Välj Online och sedan Spela mot en vän och skicka länken, eller Snabbmatch för att köra mot den som letar efter någon att spela med. Upp till åtta förare delar banan, var och en i bilen de valt, och Hops bottar fyller alla tomma platser."],
        ["Går Drift Racing att spela utan att det är blockerat?", "Det körs direkt i webbläsaren på gamelake.com, utan nedladdning, installation eller konto. Du kan också spara det med Ladda ner för att spela offline i spelaren, så det fungerar utan internet (online-race kräver fortfarande uppkoppling)."],
      ],
    },
    tabletennis: {
      intro:
        "Spela Bordtennis 3D gratis i webbläsaren på en neonklubb: lasrar, publik som viftar med lysstavar och ett glödande bord, sett i 3D bakom ditt racket. Bollen har riktig höjd: den studsar på bordet, nuddar nätet och går ut, så varje poäng känns som riktig bordtennis. Lägg på överskruv, underskruv och sidoskruv, fyll kraftmätaren och smasha. Klättra i den oändliga turnén mot rivaler med egna stilar, eller möt sköldpaddan Hops på Lätt, Medel eller Svår.",
      howTo: [
        "Flytta racketet i sidled och framåt eller bakåt: dra uppåt för att kliva fram, nedåt för att kliva tillbaka (på mobilen drar du var som helst på skärmen, på datorn använder du musen eller piltangenterna). Racketet träffar bollen där det möter den efter studsen, så kliv in och ta den tidigt. Tryck, klicka eller tryck på mellanslag för att serva.",
        "Slå bollen så att den studsar på andra sidan nätet. Mitten av racketet ger ett säkert retur, medan kanten skickar bollen brett och kan missa bordet.",
        "Skruven kommer från din sving: skjut racketet framåt mot bollen (dra uppåt, eller håll ↑) för överskruv, som är snabbare, lägre och djupare, och dra bakåt (↓) för underskruv, som är långsammare, högre och kortare. Svep åt höger eller vänster när du slår, så går bollen åt det hållet med sidoskruv och kröker sig under flykten. Även en liten rörelse bakåt ger underskruv.",
        "Du förlorar poängen om ditt slag går i nätet, går ut eller missar bordet, eller om bollen studsar två gånger på din sida. Svep snett (framåt och åt sidan) när du slår för att smasha. Dina returer i en duell fyller också kraftmätaren: när den är full trycker du på SMASH (eller S) så blir nästa slag en snabb, djup smash.",
        "Seten spelas till 11 och du måste vinna med 2. Serven byts var 2:a poäng, och efter varje poäng från 10–10. Välj turnén, eller Lätt, Medel eller Svår mot Hops.",
      ],
      tips: [
        "Använd mitten av racketet när det är pressat. Kanten är för vinnarslag: den skickar bollen brett, men det är också så bollar hamnar utanför bordet.",
        "Sikta bort från motståndaren. En bred boll drar iväg hen åt ena sidan, och nästa kan gå åt andra hållet.",
        "Variera skruven. Överskruv kommer snabbt och djupt, underskruv landar kort och långsamt. När du växlar mellan dem bryter du motståndarens rytm.",
        "Spara smashen till rätt boll. Mätaren fylls för varje retur i en duell, så håll först bollen i spel och smasha när du står bra till. En smash är mycket svår att returnera.",
        "Lär känna turnéns rivaler: krabban Pinch kröker varje slag, ugglan Hoot får tillbaka allt (ha tålamod och slå brett), grodan Zap smashar höga bollar (håll dina låga) och räven Dash spelar korta stoppbollar.",
        "Vill du lära dig? Tryck på Lär mig: Hops visar var bollen kommer att studsa och en glödande ring var du ska ha racketet, och förklarar den säkra mitten, kanten och skruv. Coachade matcher är träning, så de hamnar inte på topplistan.",
      ],
      faq: [
        ["Hur spelar man pingis online?", "Flytta racketet så att du möter bollen och slå den så att den studsar på andra sidan. Använd mitten av racketet för en säker retur och kanten för att slå brett, och skjut framåt eller dra bakåt när du slår för att få skruv. Du vinner poängen när motståndaren missar, slår i nätet eller bollen går ut. Först till 11 med två poängs ledning vinner."],
        ["Är pingis samma sak som bordtennis?", "Ja. Bordtennis är sportens officiella namn och pingis är det vardagliga, och reglerna är desamma. Det här spelet följer dem: bollen måste studsa på andra sidan, två studsar på din sida förlorar poängen, seten spelas till 11 och serven byts var 2:a poäng."],
        ["Hur lägger man skruv på bollen?", "Skruven kommer från din sving. Skjut racketet framåt mot bollen när du slår (dra uppåt, eller håll ↑) för överskruv: bollen går snabbare, lägre och djupare. Dra bakåt (↓) för underskruv: den går långsammare, med högre båge, och blir kortare. Svep åt höger eller vänster när du slår så går bollen åt det hållet och kröker sig med sidoskruv."],
        ["Vad är turnén?", "En oändlig stege av rivaler: pingvinen Pip spelar lite av varje, krabban Pinch kröker varje slag, ugglan Hoot får tillbaka allt, grodan Zap smashar höga bollar och längre fram spelar räven Dash korta stoppbollar. Var 5:e match är bossen, DJ Octo, i bäst av 3 set. Rivalerna blir bättre ju högre du kommer, varje vinst ger 1 till 3 stjärnor (3 om rivalen i snitt gör 3 poäng eller färre per set, 2 vid 6 eller färre), och på turnékartan kan du spela om alla matcher du har nått."],
        ["Kan jag spela bordtennis online med en vän?", "Ja. Välj Online och sedan Spela mot en vän, och skicka länken, eller välj Snabbmatch för att möta nästa person som letar efter en match. Du spelar den nära änden på din skärm och din vän spelar sin, slag för slag i realtid, med samma skruv och smashar. Först till 11, vinn med 2."],
        ["Är det här pingisspelet gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto. Klubben har sin egen musik, och helskärm gör bordet större."],
      ],
    },
    mancala: {
      intro:
        "Spela Kalaha gratis i webbläsaren, på ett snidat träbräde. Plocka upp glasstenarna från en av dina gropar och så ut dem runt brädet, en i varje grop. Landar den sista i ditt förråd får du spela igen, och landar den i en tom grop på din sida fångar du stenar. Spela mot Hops på Lätt, Medel eller Svår, mot en vän på samma skärm eller online, eller lös Dagens pussel.",
      howTo: [
        "Brädet har två rader med sex gropar, med fyra stenar i varje, och ett förråd i varje ände. Dina gropar är nedre raden och ditt förråd är det till höger.",
        "Tryck på en av dina gropar för att ta upp alla stenar i den. De sås ut en i taget i nästa gropar, åt höger längs din rad, in i ditt förråd och vidare längs översta raden. Motståndarens förråd hoppas över.",
        "Landar den sista stenen i ditt förråd får du spela igen.",
        "Landar den sista stenen i en tom grop på din sida och gropen mitt emot har stenar, fångar du alla dem, plus din egen sten, direkt i ditt förråd.",
        "När en rad är tom tar spelet slut och var och en lägger stenarna som finns kvar på sin sida i sitt förråd. Flest stenar i förrådet vinner.",
      ],
      tips: [
        "Leta efter extra turer först. En grop ger dig en extra tur när antalet stenar är lika med avståndet till ditt förråd: 1 sten i gropen närmast förrådet, 2 i den före, och så vidare.",
        "Spela gropen närmast ditt förråd tidigt när den är redo. Flyttar du de bortre groparna först kan det hamna en sten extra i den, och då försvinner den extra turen.",
        "Håll koll på dina tomma gropar. En tom grop med en full grop mitt emot är en fångst som väntar på dig, och samma sak gäller din motståndare.",
        "Lämna inte en stor hög mitt emot en av motståndarens tomma gropar. Flytta den, eller lägg en sten i deras tomma grop för att blockera fångsten.",
        "Behåll några stenar på din sida sent i spelet. När en rad töms går de stenar som finns kvar till sin ägare, så en full rad i slutet ger poäng.",
        "Kört fast? Tryck på Lär mig: Hops lyser upp den bästa gropen och berättar varför, oavsett om det är en extra tur, en fångst eller en grop att skydda. Spel med hjälp räknas som övning.",
      ],
      faq: [
        ["Hur spelar man Kalaha?", "När det är din tur tar du upp alla stenar från en av dina sex gropar och sår ut dem en i taget i nästa gropar, moturs, förbi ditt eget förråd men inte motståndarens. Landar den sista i ditt förråd får du spela igen, och landar den i en tom grop på din sida fångar du stenarna mitt emot. Spelet tar slut när en sida är tom, och flest stenar vinner."],
        ["Hur vinner man i Kalaha?", "Kedja ihop extra turer genom att spela de gropar som slutar exakt i ditt förråd, skapa fångster med dina tomma gropar och skydda dina stora högar från motståndarens tomma gropar. Lär mig visar det bästa draget och varför."],
        ["Vad händer när man landar i en tom grop?", "Är det din egen grop och gropen mitt emot har stenar, fångar du de stenarna och din sista sten i ditt förråd. Är gropen mitt emot tom, eller ligger den tomma gropen på motståndarens sida, händer ingenting och din tur är slut."],
        ["Vilka regler gäller i det här Kalaha?", "De vanliga Kalah-reglerna: 6 gropar per sida, 4 stenar i varje, extra tur när du slutar i ditt förråd, fångst från dina egna tomma gropar, och stenarna som blir kvar går till ägarens förråd i slutet. Besläktade spel som Oware och Congkak har egna regler."],
        ["Vad är Dagens Kalaha-pussel?", "Varje dag får alla samma slutspelsposition. Du drar först och Hops spelar perfekt, men det finns alltid ett sätt att vinna. Lös det för att hålla din dagliga svit vid liv, och försök så många gånger du vill."],
        ["Kan jag spela Kalaha online med en vän?", "Ja. Välj Online och sedan Spela mot en vän, och skicka länken. Din vän öppnar den och spelet startar, och bordet kontrollerar varje drag. Snabbmatch hittar en slumpmässig motståndare, och om ingen dyker upp inom 20 sekunder tar Hops platsen."],
        ["Hur bra är Hops?", "På Lätt väljer Hops ofta en grop slumpmässigt, så det är en bra start för barn. På Medel tänker Hops tre drag framåt och på Svår ungefär elva drag framåt."],
        ["Är Kalaha gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    hearts: {
      intro:
        "Spela Hjärter gratis i webbläsaren mot sköldpaddan Hops och hans dammkompisar Pip och Shelly. Skicka vidare tre kort, bekänn färg och undvik alla hjärter och spader dam: varje hjärter ger 1 poäng och damen ger 13. Tar du alla 26 skjuter du månen i stället. Spelet slutar när någon når 100 poäng, och lägst poäng vinner. Välj Lätt, Medel eller Svår, prova Dagens giv eller spela Hjärter online med 2 till 4 vänner.",
      howTo: [
        "I varje giv får du 13 kort. Innan du spelar trycker du på 3 kort att skicka vidare och sedan på Skicka. Du skickar åt vänster, sedan åt höger, sedan tvärs över bordet, och var fjärde giv skickar ingen.",
        "Den som har klöver 2 spelar ut den och inleder första sticket. Därefter spelar alla ett kort var, moturs åt vänster.",
        "Du måste bekänna färg: spela ett kort i samma färg som utspelet om du har något. Har du inget får du spela vilket kort som helst, och då passar du på att bli av med spader dam eller en hjärter.",
        "Det högsta kortet i den utspelade färgen tar sticket, och vinnaren spelar ut nästa. Du får inte spela ut hjärter förrän en hjärter har spelats i ett tidigare stick.",
        "Efter 13 stick räknas varje hjärter du tagit som 1 poäng och spader dam som 13. Tar du alla skjuter du månen: du får 0 poäng och alla andra får 26. Vid 100 poäng vinner den som har lägst poäng.",
      ],
      tips: [
        "Skicka vidare spader dam om du inte har fyra eller fler lägre spader att gömma henne bakom. Skicka även spader ess och spader kung: det är de korten som till slut fångar damen.",
        "Skicka bort en kort färg, till exempel två klöver, så att du blir helt utan den. När den färgen spelas ut kan du kasta damen eller en hög hjärter.",
        "Spela under: när du inte kan undvika färgen spelar du ditt högsta kort som ändå är lägre än det vinnande kortet. Då förlorar du sticket och blir av med ett farligt kort.",
        "Ingen får kasta poängkort i första sticket, så där kan du i lugn och ro bli av med din högsta klöver.",
        "Har du inte damen? Spela ut låga spader. Den som har henne kan tvingas spela henne, och du är trygg under henne.",
        "Håll koll på hur många poäng varje spelare har tagit i den här given (den lilla siffran vid poängen). Har en spelare alla poäng hittills tar du en hjärter själv för att stoppa hen från att skjuta månen.",
        "Nybörjare? Tryck på Lär mig: Hops markerar vilka kort du ska skicka eller vilket kort du ska spela och förklarar varför på en rad. Spel med coachning är övning och räknas inte som vinster.",
      ],
      faq: [
        ["Hur spelar man Hjärter?", "Varje spelare får 13 kort, skickar vidare 3 och spelar sedan ett kort per stick och bekänner färg när de kan. Varje hjärter du tar ger 1 poäng och spader dam ger 13. När någon når 100 poäng vinner spelaren med lägst poäng."],
        ["Vad betyder att skjuta månen i Hjärter?", "Om du tar alla 13 hjärter och spader dam i en och samma giv skjuter du månen: du får 0 poäng för given och alla andra spelare får 26 poäng."],
        ["Hur mycket är spader dam värd?", "13 poäng, lika mycket som alla hjärter tillsammans. Därför skickar de flesta vidare henne eller kastar henne på ett stick de inte kan vinna."],
        ["När får man spela ut hjärter?", "Först när hjärter är öppnat, alltså när en hjärter har spelats i ett tidigare stick för att någon inte kunde bekänna färg. Har du bara hjärter på handen får du ändå spela ut en."],
        ["Vad är Dagens giv?", "Alla får samma giv varje dag, med samma kort att skicka vidare. Par är hur många poäng Hops tar när han spelar på din plats. Tar du lika många eller färre slår du par."],
        ["Kan jag spela Hjärter online med vänner?", "Ja. Välj Online och sedan Spela mot en vän, välj 2, 3 eller 4 spelare och skicka länken. Hops och hans dammkompisar fyller de tomma platserna, och bordet kontrollerar varje skickat och spelat kort. Med Snabbmatch hittar du en annan spelare."],
      ],
    },
    spades: {
      intro:
        "Spela Spader gratis i webbläsaren: ett stickspel där du och sköldpaddan Hops är ett lag mot Pip och Shelly. Du budar hur många stick ni tar, följer färg och trumfar med spader, som slår alla andra färger. Klarar ni lagets bud får ni 10 poäng per stick. Se upp för för många extrastick (bags), eller bud Nil och ta inga stick alls. Första laget till 500 vinner, eller till 250 i ett kort spel. Välj Lätt, Medel eller Svår, prova Dagens giv eller spela Spader online med vänner.",
      howTo: [
        "Alla får 13 kort. Du sitter längst ned och Hops, din partner, sitter mitt emot dig. Pip och Shelly är det andra laget.",
        "Buda hur många stick du tror att du tar, från 1 till 13, eller Nil om du tror att du inte tar något. Ditt bud och Hops bud läggs ihop till lagets kontrakt.",
        "Spelaren till vänster om givaren spelar ut. Följ den utspelade färgen om du kan. Kan du inte, spelar du valfritt kort, till exempel en spader för att trumfa.",
        "Högsta spader tar sticket. Har ingen spelat spader tar högsta kortet i den utspelade färgen sticket. Du får inte spela ut spader förrän någon har lagt en spader på en annan färg.",
        "Klarar ni kontraktet får ni 10 poäng per budat stick, plus 1 poäng för varje extrastick (bag). Klarar ni det inte förlorar ni 10 poäng per budat stick. Var tionde bag kostar 100 poäng.",
        "Ett Nil ger 100 poäng om spelaren inte tar något stick, och kostar 100 om spelaren tar ett. Blind Nil, som buds innan du tittar på korten, ger 200 och är bara tillåtet när ditt lag ligger back med 100 poäng eller mer.",
      ],
      tips: [
        "Räkna säkra stick: ess, skyddade kungar (med minst ett kort till i färgen) och höga spader. Lägg till ungefär ett stick för en lång spaderfärg, och buda hellre lite lågt än högt.",
        "Lyssna på Hops bud. Budar han högt behöver ni färre stick av dig. Budar han Nil ska du ta de stick han kan råka få.",
        "Kort i en färg? När färgen är slut kan du trumfa med en liten spader. Ett eller två kort i en färg ger ett stick om du har spader att avvara.",
        "Samla inte på extrastick du inte behöver. När kontraktet är säkert spelar du lågt och låter det andra laget ta stick.",
        "Sätt det andra laget: när de behöver varje stick sparar du dina höga kort och trumfar deras vinnare.",
        "Ska du buda Nil? Det funkar bäst utan ess och kungar, med få spader och låga kort i alla färger. Släng dina högsta kort så fort du inte kan följa färg.",
        "Ska du lära dig? Tryck på Lär mig: Hops föreslår ett bud eller markerar kortet du ska spela och förklarar varför på en rad. Spel med hjälp är övning och räknas inte som vinster.",
      ],
      faq: [
        ["Hur spelar man Spader?", "Fyra spelare i två lag om två budar hur många stick de tar. Sedan spelar ni 13 stick och följer färg när ni kan. Spader är alltid trumf. Klarar ert lag sitt bud får ni 10 poäng per stick. Första laget till 500 poäng vinner."],
        ["Hur fungerar poängräkningen i Spader?", "Ett lag som klarar sitt bud får 10 poäng per budat stick plus 1 poäng per extrastick. Ett lag som inte klarar det förlorar 10 poäng per budat stick. Nil ger +100 eller −100, Blind Nil +200 eller −200."],
        ["Vad är bags i Spader?", "Bags är de stick ett lag tar utöver sitt bud. Varje bag ger 1 poäng, men var tionde bag kostar 100 poäng, så det lönar sig sällan att samla dem med flit."],
        ["När får man spela ut spader?", "Först när spader är bruten, alltså när någon har lagt en spader på en annan färg för att hen inte kunde följa. Har du bara spader på handen får du ändå spela ut en."],
        ["Vad är Dagens giv?", "Alla får samma giv i Spader varje dag och spelar en hand tillsammans med Hops. Par är poängen som Hops lag gör när han spelar din plats. Klara den eller slå den."],
        ["Kan jag spela Spader online med vänner?", "Ja. Välj Spela online, sedan Spela mot en vän, och skicka länken. Är ni två spelar ni mot varandra med Hops dammkompisar som partners. Är ni fyra är det två mot två. Tomma platser fylls av Hops och hans kompisar. Med Snabbmatch hittar du en annan spelare."],
      ],
    },
    pyramid: {
      intro:
        "Spela Pyramidpatiens gratis i webbläsaren: 28 kort ligger uppvända i en pyramid med sju rader, och du rensar bort dem genom att ta bort par av fria kort som tillsammans blir 13. Kung är 13 på egen hand. Varje giv här har kontrollerats av en lösare och går att vinna. Välj Lätt, Medel eller Svår (hur många gånger du får gå igenom leken) eller spela dagens giv.",
      howTo: [
        "Ta bort två fria kort som tillsammans blir 13. Ess räknas som 1, knekt som 11 och dam som 12, så paren är ess+dam, 2+knekt, 3+10, 4+9, 5+8 och 6+7. En kung är 13 ensam: tryck på den så försvinner den.",
        "Ett pyramidkort är fritt när inget kort ligger ovanpå det. Täckta kort är nedtonade, så du ser direkt vad som går att spela.",
        "Tryck på ett kort och sedan på dess partner, eller dra ett kort till det andra. På Lätt lyser partnerkorten upp när du har valt ett kort.",
        "Tryck på leken för att vända ett kort till högen bredvid. Översta kortet i högen går också att spela: para ihop det med ett pyramidkort, eller ta bort det direkt om det är en kung.",
        "När leken är slut trycker du på den tomma leken för att vända på högen och gå igenom den igen: hur många gånger du vill på Lätt, två gånger på Medel och i dagens giv, en gång på Svår. Märket på leken visar hur många vändningar som är kvar.",
        "Rensa alla 28 pyramidkort för att vinna. Kort som blir kvar i leken spelar ingen roll.",
      ],
      tips: [
        "Para ihop kort inne i pyramiden först. Kort i högen kommer tillbaka nästa gång du går igenom leken, men pyramidkorten försvinner bara när du paret ihop dem.",
        "Jobba dig uppåt från de nedre raderna: varje lågt kort täcker två kort ovanför, så när du rensar längst ner frigörs flest kort.",
        "Titta på vad ett par frigör innan du tar det. Om två par går att ta, välj det som frigör fler kort eller de kort du behöver.",
        "Se upp när två kort som hör ihop blockerar varandra, som en fyra som ligger ovanpå sin enda nia. Då behöver du de andra fyrorna och niorna till dem, så slösa inte bort dem på annat.",
        "På Medel och Svår: använd ett kort från högen när det passar, för när du har slut på vändningar kommer det inte tillbaka.",
        "Kört fast? Tryck på Lär mig: Hops ber lösaren om ett drag som gör att given går att vinna, markerar det och förklarar varför på en rad. Om ingen vinnande väg finns kvar säger han att du ska ångra några drag.",
      ],
      faq: [
        ["Hur spelar man pyramidpatiens?", "Ta bort par av fria kort som tillsammans blir 13 (ess 1, knekt 11, dam 12). Kungar tas bort ensamma. Vänd kort från leken när du behöver nya partner, och rensa alla 28 pyramidkort för att vinna."],
        ["Vilka kort blir 13 i pyramidpatiens?", "Ess och dam, 2 och knekt, 3 och 10, 4 och 9, 5 och 8, 6 och 7. En kung är värd 13 på egen hand."],
        ["Går alla pyramidpatienser att vinna?", "Nej, många slumpade givar går inte att klara. Varje giv på GameLake har kontrollerats av en lösare enligt reglerna för sin nivå, så alla går att vinna."],
        ["Hur många gånger får jag gå igenom leken?", "Hur många gånger du vill på Lätt, två gånger på Medel och i dagens giv, och en gång på Svår."],
        ["Vad är dagens Pyramidpatiens?", "Alla får samma giv varje dag, spelad med reglerna för Medel. Klara den för att behålla din dagliga svit och jämför din tid med vännernas."],
        ["Är pyramidpatiens gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan registrering."],
      ],
    },
    toepen: {"intro": "Spela Toepen gratis online, det holländska krogspelet där bara sista sticket räknas och bluffandet är halva nöjet. Du spelar mot Pip, Hops och Shelly med fyra kort var: vinn det fjärde sticket så får alla andra straffpoäng. Knacka (Toep!) för att höja insatsen och håll koll på vem som hänger med och vem som lägger sig. Den som når gränsen åker ut, och sista spelaren kvar vinner. Från lätt till svår nivå, eller spela Toepen online med vänner.", "howTo": ["32 kort, från 7 till ess. Alla får 4 kort och spelar för sig själva; spelet går åt vänster.", "Korten rankas 10, 9, 8, 7, ess, kung, dam, knekt i alla färger: tian är högst och knekten lägst. Det finns ingen trumf.", "Följ färg om du kan, annars spelar du valfritt kort. Det högsta kortet i utspelad färg tar sticket och spelar ut nästa.", "Bara det fjärde sticket räknas: den som tar det vinner given, och alla andra som är kvar får straffpoäng lika med insatsen.", "På din tur får du knacka (Toep!): insatsen höjs med 1. Alla andra hänger då med eller lägger sig, och att lägga sig kostar insatsen från före knackningen. Du kan inte knacka två gånger i rad.", "Smutstvätt (vuile was): om alla dina fyra kort är ess och bildkort får du visa dem och ta fyra nya kort innan spelet börjar.", "Den som når 10 straffpoäng (eller 15) åker ut. Sista spelaren kvar vinner spelet."], "tips": ["Spara ditt starkaste kort till sista sticket och gör dig av med de svaga under de tre första.", "Om du tar tredje sticket får du spela ut i det sista: med en tia på hand är det ofta hela given.", "Knacka när du har tian i en färg du kan spela ut, eller för att skrämma bort de andra med en bluff medan insatsen fortfarande är låg.", "Lägg dig tidigt när insatsen är billig och korten dåliga; att hänga med på en svag hand kan kosta flera poäng på en gång.", "Håll koll på vem som lägger sig: när de starka spelarna är borta kan ett medelkort ta sista sticket.", "Nybörjare? Tryck på Lär mig: Hops berättar om du ska knacka, hänga med eller lägga dig, eller markerar kortet du ska spela, med en kort förklaring."], "faq": [["Hur spelar man Toepen?", "Alla får fyra kort och spelar fyra stick, med färgtvång när man kan. Bara sista sticket räknas: den som tar det vinner given och de andra får straffpoäng. Var och en får knacka på sin tur för att höja insatsen; de andra hänger med eller lägger sig. Spelare åker ut vid 10 straffpoäng, och den sista kvar vinner."], ["Vilket är det högsta kortet i Toepen?", "Tian. Korten rankas 10, 9, 8, 7, ess, kung, dam, knekt, så knekten är lägst."], ["Vad betyder det att knacka (toepa)?", "Att knacka höjer insatsen med en poäng. Alla andra bestämmer sig då för att hänga med och riskera den högre insatsen, eller lägga sig och ta insatsen som den var före knackningen."], ["Vad är smutstvätt (vuile was)?", "En hand med bara ess, kungar, damer och knektar. Innan spelet börjar får du visa den och ta fyra nya kort."], ["Kan jag spela Toepen online med vänner?", "Ja. Välj Online, sedan Spela med en vän, och skicka länken. Två till fyra personer kan spela; Hops tar de tomma platserna."], ["Är Toepen gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan registrering."]]},
    plump: {"intro": "Spela Plump gratis online, kortspelet där du bjuder exakt hur många stick du tar. Mot Pip, Hops och Shelly får du ett kort mindre för varje omgång, från 10 ner till 1 och upp igen. Räkna dina stick, bjud och ta sedan exakt så många: ett stick för mycket är lika illa som ett för lite. Med svenska regler utan trumf, eller välj Oh Hell eller Boerenbridge. Spela ensam eller online med vänner.", "howTo": ["En vanlig kortlek med 52 kort, ess högst. Alla spelar för sig själva; spelet går medsols.", "I första omgången får alla 10 kort, sedan 9, ner till 1 och upp till 10 igen (19 omgångar, eller 10 i ett kort parti).", "Det finns ingen trumf i Plump: högsta kortet i utspelad färg tar sticket.", "Med början till vänster om given bjuder alla hur många stick de tar. Given bjuder sist och får inte göra så att buden blir lika många som sticken.", "Den som bjöd högst spelar ut först. Följ färg om du kan, annars får du lägga vad du vill.", "Klarar du ditt bud får du 10 plus antalet stick; bjuder du noll och klarar det får du 5. Missar du blir det plump: 0 poäng.", "Efter sista omgången vinner den med flest poäng."], "tips": ["Räkna ess som säkra stick, kungar bara om du har fler kort i färgen eller i små omgångar.", "Utan trumf blir långa färger starka i stora omgångar när de andra har slut på färgen.", "Bjud noll med bara låga kort och släng dina höga kort när du ändå inte kan ta sticket.", "När du har dina stick: lägg under det vinnande kortet och bli av med höga kort på andras stick.", "Lär dig spelet? Tryck på Lär mig: Hops föreslår ett bud med skälet, eller visar vilket kort du ska lägga."], "faq": [["Hur spelar man plump?", "Varje omgång får alla lika många kort och bjuder hur många stick de tar. Sedan spelas sticken, och du måste följa färg om du kan. Den som tar exakt sitt bud får 10 plus antalet stick, ett lyckat nollbud ger 5, och den som missar plumpar och får 0. Antalet kort ändras varje omgång, och flest poäng vinner."], ["Varför får inte given bjuda vad som helst?", "Given bjuder sist och får inte göra så att buden tillsammans blir lika många som sticken. Då plumpar alltid minst en spelare per omgång."], ["Finns det trumf i plump?", "Inte i svensk plump. Vill du spela med trumf kan du välja Oh Hell eller Boerenbridge, där nästa kort i leken vänds upp som trumf."], ["Vem spelar ut först?", "Den som bjöd högst. Är det lika börjar den av dem som sitter närmast efter given."], ["Kan jag spela plump online med vänner?", "Ja. Välj Online, sedan Spela med en vän, och skicka länken. Två till fyra personer kan spela; Hops fyller tomma platser."], ["Är det gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."]]},
    klaverjassen: {"intro": "Spela Klaverjassen gratis online, det holländska kafékortspelet, med sköldpaddan Hops som partner mot Pip och Shelly. Välj trumf, bekänn färg, trumfa och trumfa över, och tjäna roem på sviter, stuk och fyra lika i ett stick. Laget som valde trumf måste få mer än hälften av poängen, annars går det nat. Spela ett helt spel på 16 givar (eller 8) med Rotterdam- eller Amsterdamregler, från Lätt till Svår, eller spela Klaverjassen online med vänner.", "howTo": ["32 kort, från 7 till ess. Du och Hops (mitt emot) spelar mot Pip och Shelly. Alla får 8 kort och spelet går åt vänster.", "En färg dras. I tur och ordning spelar varje spelare den som trumf eller passar. Om alla fyra passar måste förste spelare (till vänster om given) välja en annan färg. Med Tvångstrumf väljer förste spelare alltid.", "Bekänn färg. När trumf spelas ut måste du spela en högre trumf om du kan. Kan du inte bekänna färg måste du trumfa, och trumfa över om någon redan har trumfat. Du får bara undertrumfa när du enbart har trumf kvar.", "Rotterdamregler: trumfa alltid när du inte kan bekänna färg. Amsterdamregler: när din partner tar sticket får du spela vilket kort som helst.", "Trumf: knekt 20, 9 14, ess 11, 10 10, kung 4, dam 3. Övriga färger: ess 11, 10 10, kung 4, dam 3, knekt 2. Sista sticket ger 10 extra: 162 poäng totalt.", "Roem i ett stick går till den som tar sticket: tre i följd 20, fyra i följd 50, kung + dam i trumf (stuk) 20, fyra ess, tior, kungar eller damer 100, fyra knektar 200.", "Laget som valde trumf måste få mer än hälften av alla poäng, roem inräknad, annars är det nat: de andra får 162 plus all roem. Att ta alla 8 stick är en pit: 100 roem extra. Efter 16 givar vinner laget med högst totalpoäng."], "tips": ["Spela med trumfknekten och minst två trumfer till, helst nian. Utan knekt behöver du en mycket stark hand.", "När ditt lag valde trumf: spela ut trumf tidigt för att dra ut den ur motståndarnas händer, och ta sedan dina ess.", "När Hops säkert tar ett stick: lägg till poäng, till exempel en tia eller ett ess du kan avvara, eller ett kort som ger roem.", "Håll koll på roem när motståndarna tar sticket: ge dem inte en svit eller stuk om du kan spela något annat.", "Räkna trumferna: det finns 8. När knekten och nian är borta är ditt trumfess det högsta.", "Nybörjare? Tryck på Lär mig: Hops föreslår om du ska spela eller passa, eller markerar kortet du ska spela, och förklarar varför på en rad. Spel med hjälp är övning och räknas inte som vinster."], "faq": [["Hur spelar man Klaverjassen?", "Klaverjassen spelas av fyra spelare i två lag med 32 kort. Ett lag väljer trumf, sedan spelar alla 8 stick och bekänner färg eller trumfar när de inte kan. Kortpoängen blir 162 per giv, plus roem. Laget som valde trumf måste få mer än hälften, och efter 16 givar vinner laget med flest poäng."], ["Vad är roem i Klaverjassen?", "Bonuspoäng för kombinationer i ett stick, som går till laget som tar sticket: tre kort i följd i samma färg 20, fyra i följd 50, kung och dam i trumf (stuk) 20, fyra ess, tior, kungar eller damer 100 och fyra knektar 200. Sviterna går 7 8 9 10 knekt dam kung ess."], ["Vad betyder nat?", "Om laget som valde trumf inte får mer än hälften av alla poäng (kort plus roem) går det nat: de får inga poäng den givet och det andra laget får alla 162 poäng plus all roem."], ["Vad är en pit?", "Att ta alla 8 stick. En pit ger 100 roem utöver de 162 kortpoängen."], ["Vad är skillnaden mellan Rotterdam- och Amsterdamregler?", "Med Rotterdamregler måste du alltid trumfa när du inte kan bekänna färg. Med Amsterdamregler behöver du inte trumfa när din partner redan tar sticket. Undertrumfning är inte tillåten i någon av dem, om du inte bara har trumf kvar."], ["Kan jag spela Klaverjassen online med vänner?", "Ja. Välj Online, sedan Spela med en vän, och skicka länken. Är ni fyra spelar ni två mot två; är ni två eller tre fyller Hops och hans kompisar de tomma platserna. Onlinespel har 8 givar (16 om värden väljer det), med Rotterdam- eller Amsterdamregler."], ["Är Klaverjassen gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan registrering."]]},
    belote: {
      intro:
        "Spela Belote gratis i webbläsaren, det klassiska franska kortspelet, med Hops som din partner mot Pip och Shelly. Ta det uppvända kortets färg som trumf eller passa, bekänn färg, trumfa när du måste och säg belote och rebelote med kung och dam i trumf. Laget som tar spelet måste få fler poäng än försvararna, annars går det dedans. Först till 1000 vinner (eller 500 eller 1500). Välj Lätt, Medel eller Svår, slå på annonces om du vill, eller spela Belote online med vänner.",
      howTo: [
        "32 kort, från 7 till ess. Du och Hops (mitt emot varandra) spelar mot Pip och Shelly. Alla får 5 kort och ett vänds upp.",
        "Ta det uppvända kortets färg som trumf, eller passa. Om alla passar får du i en andra runda välja en annan färg.",
        "Den som tar får det uppvända kortet och 2 till, de andra får 3 till. Spelet går åt höger.",
        "Bekänn färg. Kan du inte det, trumfa, utom när Hops redan tar sticket. Övertrumfa en motspelare om du kan, och vid trumfutspel spelar du högre.",
        "Trumf: knekt 20, nia 14, ess 11, tia 10, kung 4, dam 3. Andra färger: ess 11, tia 10, kung 4, dam 3, knekt 2. Sista sticket +10: totalt 162.",
        "Kung + dam i trumf: belote, +20. Laget som tog måste slå försvararna, annars går det dedans (162 till de andra). Alla 8 stick: capot, 252.",
      ],
      tips: [
        "Ta med trumfknekt och minst två trumfkort till, helst nian eller esset. Utan knekten behöver du en riktigt stark hand.",
        "När ditt lag tog spelet: spela trumf tidigt för att locka ut motståndarnas trumf, och ta sedan hem dina ess.",
        "När Hops säkert tar ett stick, ge honom poäng: lägg en tia eller ett ess som du kan avvara (att ladda sticket).",
        "Spela inte ut en tia så länge färgens ess fortfarande är ute: då skänker du 21 poäng till det andra laget.",
        "Håll koll på trumfen: det finns 8 totalt. När knekten och nian är spelade är ditt trumfess högst.",
        "Ny på spelet? Tryck på Lär mig: Hops föreslår om du ska ta eller passa, eller markerar kortet du ska spela, och förklarar varför på en rad. Spel med coachning är övning, så de räknas inte som vinster.",
      ],
      faq: [
        ["Hur spelar man Belote?", "Belote spelas av fyra spelare i två lag med 32 kort. Efter en budgivning där ni väljer trumf spelar ni 8 stick och bekänner färg, eller trumfar när ni inte kan. Kortpoängen blir 162 per giv, och laget som valde trumf måste få fler poäng än det andra laget. Första laget till 1000 poäng vinner."],
        ["Vad är korten värda i Belote?", "I trumf: knekt 20, nia 14, ess 11, tia 10, kung 4, dam 3, åtta och sjua ger noll. I andra färger: ess 11, tia 10, kung 4, dam 3, knekt 2, nia, åtta och sjua ger noll. Sista sticket ger 10 poäng extra."],
        ["Vad betyder belote-rebelote?", "Har du kung och dam i trumf får du 20 poäng. Du säger belote när du spelar det första av de två korten och rebelote när du spelar det andra."],
        ["Vad betyder dedans i Belote?", "Om laget som valde trumf inte får fler poäng än försvararna går det dedans: försvararna får alla 162 poäng (plus eventuella annonces). Vid lika är det litige: försvararna får sina poäng, och det tagande lagets poäng går till laget som vinner nästa giv."],
        ["Vad är capot?", "Att ta alla 8 stick. Laget som gör capot får 252 poäng i stället för 162."],
        ["Ingår annonces?", "Den här versionen av Belote spelas som standard utan annonces, som de flesta onlinerum. Slå på dem innan spelet för att få poäng för tierce (20), cinquante (50), cent (100) och fyra lika (100 till 200 för fyra knektar)."],
        ["Kan jag spela Belote online med vänner?", "Ja. Välj Online och sedan Spela mot en vän, och skicka länken. Är ni fyra spelar ni två mot två. Är ni två eller tre fyller Hops och hans kompisar de tomma platserna. Onlinespel går till 500 poäng. Med Snabbmatch hittar du andra spelare."],
      ],
    },
    chinesecheckers: {
      intro:
        "Spela Kinaschack gratis online mot sköldpaddan Hops och hans vänner, eller skicka runt telefonen med 2, 3, 4 eller 6 spelare. Hoppa med dina tio kulor över den sexuddiga stjärnan och var först med att fylla triangeln på andra sidan. Du kan också spela Kinaschack online med vänner: skicka en länk så ansluter de från vilken mobil eller dator som helst.",
      howTo: [
        "Välj Lätt, Medel eller Svår för att spela mot Hops (och hans vänner vid ett större bord), eller Vänner för att spela på en enhet. Välj 2, 3, 4 eller 6 spelare och tryck på Start.",
        "På din tur flyttar du en kula: tryck på den (eller dra den) och tryck sedan på ett lysande hål. En liten prick är ett steg, en ring är ett hopp.",
        "Ett steg flyttar en kula till ett tomt hål precis bredvid. Ett hopp tar sig över en kula, oavsett färg, till det tomma hålet rakt bakom den.",
        "Efter ett hopp får du fortsätta hoppa från platsen där du landar, så många gånger du kan och åt vilket håll du vill. Kulor du hoppar över ligger kvar på brädet: inget tas.",
        "Den som först fyller triangeln mitt emot sin startpunkt vinner. Om motståndarens kulor fortfarande ligger i ditt mål vinner du så fort alla hål där är fyllda och minst en kula är din.",
      ],
      tips: [
        "Bygg stegar: kulor med ett hål emellan på en linje låter dig kedja långa hopp över stjärnan.",
        "Lämna ingen eftersläntrare. En kula som fastnar långt bak kostar många långsamma steg på slutet.",
        "Motståndarens kulor är bra språngbrädor också: du kan hoppa över vilken färg som helst.",
        "Fyll den bortre spetsen av ditt mål först, så att kulorna som kommer efter fortfarande får plats.",
        "Ta ut dina kulor ur startpunkten tidigt: enligt den moderna regeln kan kulor som blir kvar hemma hjälpa en motståndare i mål.",
        "Kört fast? Tryck på Lär mig så visar Hops ett bra drag och förklarar varför, till exempel hur många rader en hoppkedja tar dig framåt.",
        "För att spela mot vänner online öppnar du fliken Online, väljer Spela mot en vän och väljer 2, 3, 4 eller 6 spelare, och skickar sedan länken. När en vän har gått med kan du trycka på Starta nu, och Hops vänner fyller de tomma platserna. Varje tur har en klocka på 30 sekunder.",
      ],
      faq: [
        ["Hur spelar man Kinaschack?", "Varje spelare har 10 kulor i en spets av stjärnan. Ni turas om att flytta en kula: ett steg till ett grannhål, eller hopp över enstaka kulor till de tomma hålen bakom dem, så många i rad du kan. Den som först fyller den motsatta spetsen vinner."],
        ["Får man hoppa över sina egna kulor?", "Ja. Du kan hoppa över vilken enskild kula som helst, din egen eller en motståndares, så länge hålet precis bakom är tomt. Inget tas."],
        ["Kan man ta ett steg och sedan hoppa under samma tur?", "Nej. En tur är antingen ett enda steg eller ett eller flera hopp i rad. När du har tagit ett steg är din tur slut."],
        ["Vad händer om en motståndare lämnar kulor i min målpunkt?", "GameLake använder den vanliga moderna regeln mot blockering: du vinner så fort alla hål i din målpunkt är fyllda och minst en av kulorna är din. Att parkera kulor i någons mål kan inte stoppa den spelaren."],
        ["Kan en kula lämna målpunkten igen?", "Nej. När en kula har nått din målpunkt kan den fortfarande röra sig inuti den, men den kan inte lämna den."],
        ["Hur många kan spela?", "Två, tre, fyra eller sex. Två spelare startar mitt emot varandra, tre använder varannan spets, fyra använder två motsatta par och sex fyller hela stjärnan. Hops och hans vänner, Pip, Shelly, Finn och Lily, tar de platser du inte fyller."],
        ["Kommer Kinaschack från Kina?", "Nej. Det uppfanns i Tyskland 1892 under namnet Stern-Halma, en stjärnformad version av det äldre spelet Halma. Amerikanska säljare gav det namnet Chinese Checkers i slutet av 1920-talet."],
        ["Hur smart är Hops?", "Lätt ser bara korta hopp och nöjer sig ofta med ett litet steg. Medel planerar ett drag framåt för att bygga stegar, och Svår väger dessutom in ditt bästa svar i ett spel med två spelare."],
        ["Kan jag spela Kinaschack online med vänner?", "Ja. Välj Online, sedan Spela mot en vän, välj antal spelare och skicka länken. Upp till sex personer får plats vid samma bord, och Hops vänner fyller tomma platser. Med Snabbmatch hittar du i stället en slumpmässig motståndare. Inget konto behövs."],
        ["Är Kinaschack gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto. Ditt spel sparas om du lämnar det mitt i."],
      ],
    },
    batak: {
      intro:
        "Spela Batak gratis online i webbläsaren, det älskade turkiska stickspelet, mot sköldpaddan Hops och hans kompisar från dammen, Shelly och Pip. Vinn budgivningen, välj trumf och ta minst lika många stick som du bjöd, annars går du bet och förlorar budet. Spela Auktionsbatak (İhaleli Batak, var och en för sig) eller Partnerbatak (Eşli Batak) med Hops, välj Lätt, Medel eller Svår, prova dagens giv eller spela Batak online med upp till tre vänner. Kan du Spader eller Whist känner du dig hemma direkt.",
      howTo: [
        "Alla får 13 kort. Spelet går åt höger (moturs), som i Turkiet, och spelaren till höger om utdelaren börjar bjuda.",
        "Budgivningen: bjud hur många stick du tar, högre än förra budet, eller passa. Buden börjar på 4 (7 i Partnerbatak) och går upp till 13. Passar du är du ute. Om alla andra passar måste utdelaren ta budet på 4.",
        "Den som bjuder högst väljer trumffärg och spelar ut första sticket. Trumf får inte spelas ut förrän någon har lagt en trumf, om du inte bara har trumf på handen.",
        "Följ den färg som spelades ut och lägg ett högre kort än det högsta i färgen på bordet om du kan. Saknar du färgen måste du trumfa, och trumfa över om du kan. Kan du inget av det lägger du valfritt kort.",
        "Den högsta trumfen tar sticket, annars det högsta kortet i utspelad färg. Varje stick ger 1 poäng. Budgivaren som tar minst lika många stick som budet får poäng för alla sina stick. Den som kommer till korta går bet och förlorar budet. Alla andra får poäng för sina stick.",
        "Ett spel är 3, 5 eller 10 givar (börja med 5). Högst totalsumma vinner. Vid delad ledning spelas en giv till.",
      ],
      tips: [
        "Räkna stick med din bästa färg som trumf: ess, kungar med ett ess bredvid, de högsta trumfkorten och ett stick till för varje trumf utöver fem. Bjud bara på det du kan räkna hem.",
        "Att vinna budet är värt mycket: du väljer trumf och spelar ut. Men ett misslyckat bud kostar hela budet, så med en mellanmjölkshand låter du någon annan ta det och plockar dina stick.",
        "Som budgivare bör du dra ut trumfen tidigt: när trumfen är bruten spelar du ut dina högsta trumfkort tills de andra är slut. Då är dina ess och din långa färg säkra.",
        "Använd regeln om att lägga högre: spela ut ett litet kort så måste alla efter dig som har färgen lägga högre, och deras kungar och damer faller tidigt.",
        "Håll koll på vem som inte kan lägga högre. Den som följer med ett litet kort har visat att den inte har något större i den färgen.",
        "Kort i en sidofärg? När den är slut måste du trumfa, och då blir små trumfkort till stick.",
        "Håller du på att lära dig? Tryck på Lär mig: Hops föreslår bud, trumffärg eller kort att spela och förklarar varför på en rad. Spel med coachning räknas som övning, så de ger inga vinster.",
      ],
      faq: [
        ["Hur spelar man Batak?", "Fyra spelare får 13 kort var och bjuder på hur många stick de tar. Den som bjuder högst väljer trumf och spelar ut. Du måste följa färg och slå kortet på bordet om du kan, och trumfa när du saknar färgen. Budgivaren får poäng för sina stick om budet går hem och förlorar budet om inte. De andra får poäng för sina stick."],
        ["Vad är İhaleli Batak?", "İhaleli Batak är Batak med budgivning och det vanligaste sättet att spela i Turkiet: spelarna bjuder om rätten att välja trumf, och var och en spelar för sig själv. På GameLake börjar buden på 4, som är vanligaste miniminivån online."],
        ["Vad betyder batmak i Batak?", "En budgivare som tar färre stick än budet ”batar”, alltså går bet. Budet dras av från poängen, så ett misslyckat bud på 6 kostar 6 poäng."],
        ["Måste man lägga ett högre kort i Batak?", "Ja. Har du färgen som spelades ut måste du lägga högre än det högsta kortet i den färgen på bordet om du kan. Saknar du färgen måste du trumfa, och lägga en högre trumf än den som redan ligger i sticket om du kan."],
        ["När får man spela ut trumf?", "Först när en trumf har lagts i ett tidigare stick (trumfen är bruten), eller när du bara har trumf på handen."],
        ["Vad är Eşli Batak?", "Partnerbatak: du och Hops, som sitter mitt emot varandra, mot Shelly och Pip. Era stick räknas ihop, även för budet, och buden börjar på 7."],
        ["Kan jag spela Batak online med vänner?", "Ja. Välj Online och sedan Spela mot en vän, välj 2, 3 eller 4 spelare och skicka länken. Hops kompisar från dammen fyller tomma platser, och bordet kontrollerar varje bud och kort. Med Snabbmatch hittar du en annan spelare."],
        ["Vad är dagens giv?", "Alla får samma giv varje dag, en giv Auktionsbatak. Par är vad Hops får när han spelar på din plats. Får du minst lika mycket har du slagit det."],
      ],
    },
    farkle: {
      intro:
        "Spela Farkle gratis online i webbläsaren, det klassiska tärningsspelet där du tar risker och som också kallas Zilch eller 10 000. Kasta sex tärningar, lägg undan de som ger poäng och avgör: kasta igen för mer poäng, eller spara dem innan en Farkle raderar hela rundan. Tävla mot sköldpaddan Hops och hans vänner till 10 000, skicka telefonen runt för 2 till 4 spelare, eller spela Farkle online med vänner.",
      howTo: [
        "Välj Lätt, Medel eller Svår för att spela mot 1 till 3 bottar, eller Vänner för att skicka runt en enhet mellan 2 till 4 spelare. Välj antal spelare och tryck på Starta.",
        "Tryck på Kasta för att kasta sex tärningar och tryck sedan på de tärningar som ger poäng för att lägga undan dem: varje etta är 100, varje femma är 50 och tre lika är siffran × 100 (tre ettor är 1 000). Tryck på en tärning i en trippel så plockas alla tre.",
        "Större kombinationer ger mer: fyra, fem eller sex lika är 1 000, 2 000 eller 3 000 poäng. En stege 1–6, tre par eller fyra lika plus ett par ger 1 500, och två uppsättningar om tre lika ger 2 500. Tryck på ? bredvid rundans summa för hela listan.",
        "Tryck sedan på Kasta för att slå de tärningar du har kvar, eller på Spara för att lägga rundans poäng till din ställning. Ett kast utan poängtärningar är en Farkle och du förlorar hela rundan. Om alla sex tärningar ger poäng har du heta tärningar: kasta alla sex igen.",
        "Den första som når 10 000 sätter målet och alla andra får en sista runda för att slå det. Högst poäng vinner. I Dagligen får alla samma tärningar: samla så många poäng du kan på 5 rundor och slå Hops.",
      ],
      tips: [
        "Med 6 eller 5 tärningar ska du fortsätta kasta: risken för Farkle är bara cirka 2 % respektive 8 %. Med 2 tärningar är den 44 % och med 1 tärning 67 %, så spara poängen om inte rundan fortfarande är liten.",
        "Du måste inte behålla alla poängtärningar. Har du en etta och en femma får du fem tärningar att kasta i stället för fyra om du bara behåller ettan, vilket är säkrare och ger fler poäng i snitt.",
        "Ligger du back mot slutet? Ta större risker. Ligger du långt före? Spara mindre rundor och låt de andra jaga dig.",
        "I slutrundan måste du slå ledaren, så fortsätt kasta tills du är förbi: att spara för tidigt är samma sak som att förlora.",
        "Slå på Lär mig så berättar Hops vilka tärningar du ska behålla och om du ska kasta eller spara, med risken för Farkle.",
        "Gillar du husregeln att din första sparning måste vara minst 500? Slå på 500 för att komma igång innan du trycker på Starta.",
        "Vill du spela mot vänner online? Öppna Spela online, välj Spela mot en vän, välj 2, 3 eller 4 spelare och skicka länken. Hops kan fylla tomma platser. Bordet kastar tärningarna åt alla, så ingen kan fuska, och varje drag har en klocka på 30 sekunder.",
      ],
      faq: [
        ["Hur spelar man Farkle?", "Kasta sex tärningar och lägg undan minst en poängtärning. Sedan kastar du antingen resten för att bygga upp rundan eller sparar poängen. Om ett kast inte ger några poäng är det en Farkle och rundans poäng försvinner. Den första som når 10 000 startar en sista runda, och högst poäng vinner."],
        ["Vilka kombinationer ger poäng i Farkle?", "Varje etta är 100 och varje femma är 50. Tre lika är siffran × 100, utom tre ettor som är 1 000. Fyra, fem och sex lika ger 1 000, 2 000 och 3 000. En stege 1–6, tre par eller fyra lika plus ett par ger 1 500, och två uppsättningar om tre lika ger 2 500. Poängtärningarna måste komma från samma kast."],
        ["Vad är en Farkle?", "Ett kast där ingen tärning ger poäng: ingen etta, ingen femma, inga tre lika och ingen kombination med sex tärningar. Din runda tar slut direkt och alla poäng du lagt undan under rundan går förlorade."],
        ["Vad är heta tärningar?", "När alla sex tärningar har lagts undan som poängtärningar under en runda plockar du upp dem och kastar sex igen, med de poäng du hittills samlat kvar. Du kan fortsätta så länge du inte får en Farkle."],
        ["Hur stor är risken för Farkle?", "Det beror på hur många tärningar du kastar: cirka 2,3 % med 6 tärningar, 7,7 % med 5, 15,7 % med 4, 27,8 % med 3, 44,4 % med 2 och 66,7 % med 1."],
        ["Är Farkle samma sak som Zilch eller 10 000?", "Ja, det är namn på samma familj av tärningsspel, och poängräkningen skiljer sig lite från bord till bord. GameLake använder den vanligaste moderna poängräkningen, med först till 10 000 och en sista runda."],
        ["Hur smart är Hops?", "På Lätt spelar Hops på känsla och sparar vid ungefärliga gränser. På Medel behåller Hops alla poängtärningar och sparar när snittpoängen tillsäger det. På Svår spelar Hops för att vinna: ibland behåller Hops färre tärningar för att kunna kasta fler, och när Hops sparar beror på tärningarna som är kvar och allas ställning."],
        ["Kan jag spela Farkle online med vänner?", "Ja. Välj Spela online, sedan Spela mot en vän, välj 2 till 4 spelare och skicka länken. Dina vänner trycker på den och går med från vilken telefon eller dator som helst, utan app och utan konto. Med Snabbmatch hittar du i stället en motståndare."],
        ["Är Farkle gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto. Ditt spel sparas om du lämnar det mitt i."],
      ],
    },
    shutthebox: {
      intro:
        "Spela Shut the Box gratis online i webbläsaren: slå två tärningar och fäll ner brickor som tillsammans blir summan du slog, tills inget längre passar. Brickorna som står kvar är dina poäng, så lägre är bättre, och fäller du alla brickor vinner du direkt. Spela en solorunda, utmana Hops och kompisar, skicka telefonen runt, spela online eller testa dagens tärningar.",
      howTo: [
        "Slå tärningarna. Så länge någon av brickorna 7 och uppåt står kvar slår du två tärningar. När alla är nere kan du välja en eller två tärningar.",
        "Tryck på öppna brickor som blir exakt det du slog, med så många brickor du vill (en 9:a kan vara 9, 8+1, 5+4 eller 6+2+1).",
        "Slå igen och fortsätt fälla. När inga öppna brickor passar ditt slag är rundan slut.",
        "Dina poäng är summan av brickorna som fortfarande står kvar. Alla spelar en runda och lägst poäng vinner.",
        "Fäller du varje bricka har du stängt lådan: 0 poäng och en direkt vinst. Den långa lådan har brickor från 1 till 12 för ett svårare spel.",
      ],
      tips: [
        "Fäll de höga brickorna först. En 9:a eller en 8:a går bara att fälla med ett högt slag, medan låga brickor kan kombineras på många sätt.",
        "När ett slag ger dig flera val: låt de öppna brickorna vara utspridda, så passar fler av nästa slag.",
        "När 7, 8 och 9 är nere kan du slå en tärning så fort alla öppna brickor är 6 eller lägre. Små summor passar mycket oftare.",
        "Räkna det som är kvar: en runda som slutar på 4 slår en som slutar på 12, så även när du inte klarar att stänga lådan räknas varje bricka.",
        "Kört fast? Tryck på Lär mig: Hops visar de bästa brickorna för ditt slag och berättar hur ofta nästa slag fortfarande passar.",
      ],
      faq: [
        ["Hur spelar man Shut the Box?", "Slå två tärningar och fäll öppna brickor som blir summan, antingen en bricka eller flera. Fortsätt slå tills inget passar. Brickorna som står kvar är dina poäng, och lägst poäng vinner."],
        ["När får man slå en tärning?", "På GameLake får du slå en tärning när 7, 8 och 9 är nere (och brickorna ovanför dem i den långa lådan). Innan dess slår du alltid två."],
        ["Vad betyder det att stänga lådan?", "Det betyder att du fäller alla brickor. Du får 0 poäng och vinner direkt, oavsett vad de andra får."],
        ["Vilken är den bästa strategin?", "Fäll de högsta brickorna du kan, låt siffrorna vara utspridda och byt till en tärning när bara små brickor är kvar. Lär mig visar bästa draget för varje slag."],
        ["Kan jag spela Shut the Box med vänner?", "Ja. Skicka telefonen runt med 2 till 4 spelare på en skärm, eller välj Spela online och skicka en länk. Du kan också spela mot Hops och hans kompisar, eller köra en solorunda."],
      ],
    },
    morris: {
      intro:
        "Spela Kvarn gratis online i webbläsaren, ett av världens äldsta brädspel. Placera dina nio pjäser, flytta dem längs linjerna och få tre i rad för att bilda en kvarn och ta en av Hops pjäser. Spela mot Hops på Lätt, Medel eller Svår, mot en vän på samma enhet eller mot någon online.",
      howTo: [
        "Brädet har 24 punkter på tre kvadrater inuti varandra, förbundna med fyra linjer. Du spelar vit och börjar. Varje sida har 9 pjäser.",
        "Först turas ni om att placera en pjäs på valfri tom punkt tills alla 18 ligger på brädet.",
        "Sedan turas ni om att flytta en av era pjäser längs en linje till nästa tomma punkt.",
        "Tre av dina pjäser på rad längs en linje blir en kvarn: tryck på en av motståndarens pjäser för att ta bort den. Pjäser i en kvarn är skyddade, om inte alla pjäser står i kvarnar.",
        "När en sida bara har tre pjäser kvar får den flyga till valfri tom punkt (stäng av det med Ingen flygning). Du vinner när motståndaren bara har två pjäser kvar eller inte kan flytta.",
      ],
      tips: [
        "När du placerar: ta punkterna där linjer korsas (mitten på sidorna). De hänger ihop med fyra grannar, hörnen bara med två.",
        "Ha inte för bråttom med att bilda en kvarn medan du placerar. En pjäs som blockerar Hops två i rad är ofta värd mer.",
        "Bygg en dubbelkvarn: en pjäs som kan glida fram och tillbaka mellan två kvarnar tar en pjäs varje drag.",
        "Se till att dina pjäser kan röra sig. Den som inte kan göra något drag förlorar, även med massor av pjäser kvar.",
        "Kört fast? Tryck på Lär mig: Hops visar ett bra drag och förklarar varför, till exempel att blockera en kvarn eller öppna en till nästa tur.",
      ],
      faq: [
        ["Hur vinner man i Kvarn?", "Lämna motståndaren med bara två pjäser, eller utan något möjligt drag. Varje kvarn du sluter tar en av deras pjäser."],
        ["Vad är en kvarn?", "Tre pjäser i samma färg på rad längs en linje. När du sluter en kvarn tar du en av motståndarens pjäser, men inte en som står i en kvarn, såvida inte alla gör det."],
        ["Vad är flygning?", "När en sida bara har tre pjäser kvar får den flytta en pjäs till valfri tom punkt i stället för längs en linje. Slå på Ingen flygning under spelet om du vill spela utan."],
        ["Kan en match sluta oavgjort?", "Ja. Om en ställning upprepas tre gånger, eller 50 drag i rad går utan att någon bildar en kvarn, blir det oavgjort."],
        ["Kan jag spela Kvarn med en vän?", "Ja. Välj 2 spelare för att spela på en och samma telefon eller dator, eller Spela online för att skicka en länk till en vän."],
      ],
    },
    truco: {
      intro:
        "Spela Truco gratis online i webbläsaren, bluffkortspelet från Argentina och Uruguay. Varje giv får du tre kort från den spanska kortleken: vinn två av tre stick, ropa Envido för poäng på ditt bästa par i samma färg och ropa Truco för att höja vad given är värd. Spela mot Hops på Lätt, Medel eller Svår, eller mot en vän online.",
      howTo: [
        "Truco spelas med den spanska kortleken på 40 kort: svärd, klubbor, mynt och bägare, numrerade 1 till 7 och 10 till 12. Ni får tre kort var.",
        "Korten har en särskild rangordning. Starkast först: ettan i svärd, ettan i klubbor, sjuan i svärd, sjuan i mynt, alla treor, alla tvåor, ettorna i mynt och bägare, alla tolvor, elvor och tior, de andra sjuorna, sexorna, femmorna och fyrorna.",
        "Ni spelar ett kort var per stick, och det högre kortet tar sticket. Vinn två av de tre sticken för att ta given. Kort med lika styrka ger oavgjort (parda), och då avgör nästa stick.",
        "I det första sticket, innan du spelar ditt kort, kan du ropa Envido: den som har högst envido får poäng. Din envido är 20 plus dina två bästa kort i samma färg (10, 11 och 12 räknas som 0), eller ditt högsta kort om inga två har samma färg.",
        "När det är din tur kan du ropa Truco: då är given värd 2. Motståndaren svarar Quiero (anta), No quiero (du får 1 poäng och given är slut) eller höjer till Retruco (3), och du kan höja vidare till Vale cuatro (4). Den som först når målet, 15 eller 30 poäng, vinner.",
      ],
      tips: [
        "Räkna ut din envido så fort korten är delade: 27 eller mer är värt att ropa, 30 eller mer är starkt.",
        "Envido går först: om någon ropar Truco i det första sticket kan du ändå svara med Envido, och Truco får vänta.",
        "Börja första sticket med ett mellankort. Att spara ditt bästa kort till andra sticket vinner ofta given.",
        "Ett No quiero kostar bara vad given var värd före ropet, så tacka nej till en stor höjning när du har svaga kort.",
        "Kört fast? Tryck på Lär mig: Hops väljer ett kort eller ett rop åt dig och förklarar varför.",
      ],
      faq: [
        ["Vilket är det högsta kortet i Truco?", "Ettan i svärd (ancho de espadas), sedan ettan i klubbor, sjuan i svärd och sjuan i mynt. Efter dem kommer alla treor och alla tvåor."],
        ["Hur räknas envido?", "Två kort i samma färg är 20 plus deras siffror, där 10, 11 och 12 räknas som noll, så det bästa är 33 (sjuan och sexan i samma färg). Har du inga två kort i samma färg är din envido ditt högsta enskilda kort."],
        ["Vad händer om ett stick blir oavgjort?", "Blir första sticket oavgjort (parda) avgör andra sticket given. Vinner du första och andra blir oavgjort tar du given. Blir alla stick oavgjorda vinner den som började given."],
        ["Vad betyder Quiero och No quiero?", "Quiero antar ett rop och spelar vidare. No quiero tackar nej: den som ropade får vad given eller envidon var värd före ropet, och ett nekat Truco avslutar given."],
        ["Kan jag spela Truco med en vän?", "Ja. Välj Spela online och skicka länken till en vän. Värden väljer om ni spelar till 15 eller 30 poäng."],
      ],
    },
    yatzy: {
      intro:
        "Spela Yatzy gratis online i webbläsaren, det klassiska spelet med fem tärningar: slå upp till tre gånger per tur, spara de tärningar du vill ha och fyll protokollets 13 rutor, från Ettor till Yatzy, fem lika för 50 poäng. Slå sköldpaddan Hops på Lätt, Medel eller Svår, skicka telefonen runt för 2 till 4 spelare, spela online med vänner eller prova Dagligen, där alla får samma tärningar.",
      howTo: [
        "Välj Lätt, Medel eller Svår för att spela mot 1 till 3 bottar, eller Vänner för att skicka runt en enhet mellan 2 till 4 spelare. Välj antal spelare och protokoll (Klassisk eller Skandinavisk) och tryck på Starta.",
        "Tryck på Slå för att kasta fem tärningar. Tryck på de tärningar du vill spara (de höjs och det står Behåll) och slå om de andra. Du får slå upp till tre gånger per tur. Prickarna på Slå-knappen visar hur många slag du har kvar.",
        "Efter varje slag visar de lediga rutorna i ditt protokoll vad tärningarna skulle ge där. Tryck på en ruta för att skriva in poängen. Varje ruta används exakt en gång, så ibland måste du skriva en 0 i en ruta: tryck två gånger för att stryka den.",
        "Övre delen: Ettor till Sexor ger summan av tärningarna med den siffran. Får du 63 poäng eller mer där (tre av varje) får du 35 poäng i bonus. Nedre delen: Tretal och Fyrtal (alla fem tärningar räknas ihop), Kåk 25, Liten stege (fyra i följd) 30, Stor stege (fem i följd) 40, Yatzy 50 och Chans (valfritt slag, alla tärningar räknas ihop).",
        "Varje extra Yatzy efter en 50 ger +100 och fungerar som joker. När alla 13 rutor är fyllda vinner den som har högst summa. Flikarna högst upp visar allas poäng. Tryck på en flik för att se spelarens protokoll.",
      ],
      tips: [
        "Sikta på tre av varje siffra i övre delen: det blir precis 63 och ger bonusen. Ett fyrtal i femmor eller sexor där väger upp en svag ruta någon annanstans.",
        "Jaga inte stegar från ett par: behåll 3-4-5 eller 2-3-4-5, men med ett par och tre udda tärningar är det oftast bättre att behålla paret.",
        "Använd Chans som skyddsnät för ett högt slag som inte passar någon annanstans, inte tidigt i spelet för en liten summa.",
        "Går en tur dåligt, stryk en ruta som är värd lite för dig, som Ettor eller sent i spelet Yatzy, hellre än en ruta som i snitt ger bra poäng.",
        "Stor stege ger 40 och Kåk 25 oavsett vilka siffror det är: skriv in dem så fort du slår dem.",
        "Slå på Lär mig så säger Hops vilka tärningar du ska spara eller vilken ruta du ska fylla, med en förklaring på en rad. Hops på Svår spelar efter förväntat värde och är en tuff motståndare.",
        "Gillar du de skandinaviska reglerna bättre? Välj det protokollet innan du trycker på Starta: då tillkommer Ett par och Två par, bara de matchande tärningarna räknas, stegarna är 1-2-3-4-5 (15) och 2-3-4-5-6 (20) och bonusen är 50.",
      ],
      faq: [
        ["Hur spelar man Yatzy?", "I din tur slår du fem tärningar upp till tre gånger och sparar de tärningar du vill mellan slagen. Sedan skriver du in resultatet i en av protokollets 13 rutor. Varje ruta används en gång, så efter 13 turer är protokollet fullt och den som har högst summa vinner."],
        ["Hur fungerar poängräkningen i Yatzy?", "Ettor till Sexor ger summan av tärningarna med den siffran, med 35 i bonus för 63 poäng eller mer. Tretal och Fyrtal ger alla fem tärningarna, Kåk 25, Liten stege 30, Stor stege 40, Yatzy (fem lika) 50 och Chans alla fem tärningarna."],
        ["Vad är bonusen i Yatzy?", "Om Ettor till Sexor ger dig 63 poäng eller mer får du 35 extra poäng (50 i skandinavisk Yatzy). 63 är tre av varje siffra, så om du får minst ett tretal i varje ruta i övre delen når du dit."],
        ["Vad händer om jag slår en andra Yatzy?", "Om din Yatzy-ruta redan har 50 ger varje extra Yatzy +100. Den fungerar också som joker: den måste först fylla sin egen ruta i övre delen om den är tom, annars kan den gå i vilken ruta som helst i nedre delen, där Kåk och stegarna ger full poäng."],
        ["Är Yatzy samma sak som Yahtzee?", "Det är samma spel med fem tärningar under olika namn. Yatzy är det vanliga namnet. Det klassiska protokollet här har de välkända 13 rutorna, och det skandinaviska följer de nordiska reglerna med par och fasta stegar."],
        ["Hur stor är chansen att få Yatzy?", "Med tre slag och om du sparar den vanligaste siffran slutar cirka 4,6 % av turerna med fem lika. Vid ett enda slag med fem tärningar är det bara 6 på 7 776, cirka 0,08 %."],
        ["Vilken är den högsta möjliga poängen?", "Utan extra Yatzy är det 375 i det klassiska protokollet och 374 i det skandinaviska. Med +100 för varje extra Yatzy kan den klassiska poängen bli mycket högre."],
        ["Hur duktig är Hops?", "På Lätt sparar Hops den siffra han har flest av och tar rutan som ger mest poäng. På Medel tittar Hops ett slag framåt. På Svår räknar Hops ut det förväntade värdet av varje sätt att spara tärningar över de slag som är kvar, inklusive bonusen i övre delen, och landar på cirka 250 i snitt."],
        ["Kan jag spela Yatzy online med vänner?", "Ja. Välj Online och sedan Spela mot en vän, välj 2 till 4 spelare och skicka länken. Bordet slår tärningarna åt alla, så ingen kan fuska, och Hops fyller tomma platser. Snabbmatch hittar i stället en motståndare åt dig."],
      ],
    },
    okey: {
      intro:
        "Spela Okey gratis i webbläsaren, det turkiska brickspelet som spelas på varenda kafé: 106 brickor och fyra spelare. Du spelar med sköldpaddan Hops och hans dammkompisar Pip och Shelly. Dra en bricka, släng en bricka och bli först med att lägga alla 14 brickor i följder och grupper, eller i sju par. Okeyn är en joker, och indikatorn visar vilken bricka det är. Välj Lätt, Medel eller Svår, eller spela Okey online med vänner, upp till fyra personer vid samma bord.",
      howTo: [
        "Det finns 106 brickor: siffrorna 1 till 13 i rött, gult, blått och svart, två av varje, plus två falska jokrar. Efter given vänds en bricka upp som indikator.",
        "Okeyn är brickan som är ett steg högre än indikatorn i samma färg (efter 13 kommer 1). Båda okeyerna är jokrar och kan ersätta vilken bricka som helst. De falska jokrarna står för okeyns egen siffra och färg. Mitt på bordet visas okeyn med guldkant.",
        "Den som börjar får 15 brickor och slänger en. Alla andra har 14. Spelet går åt höger. När det är din tur tar du översta brickan från högen i mitten eller brickan som spelaren till vänster just slängde, och sedan slänger du en bricka i ditt hörn.",
        "Sortera dina brickor på ställen. En följd är 3 eller fler brickor i samma färg i rad (1 får komma efter 13, som i 12-13-1). En grupp är 3 eller 4 brickor med samma siffra i olika färger. Dra brickorna för att flytta dem, eller tryck på Följder, Grupper eller Par för att sortera.",
        "När dina 14 brickor bildar kompletta set, eller sju par, trycker du på Gå ut. Då läggs din 15:e bricka i mitten och given är din. Alla andra förlorar 2 poäng, 4 poäng om du går ut genom att slänga okeyn eller med sju par, och 8 poäng om du gör båda.",
        "Om du på din första tur har indikatorbrickans tvilling trycker du på Visa, och alla andra förlorar 1 poäng. Alla börjar med 20 poäng (10 i ett kort spel). När någon når 0 vinner den som har mest poäng.",
      ],
      tips: [
        "Hitta okeyn först: titta på indikatorn, räkna ett steg upp i samma färg och spara båda okeyerna. Slänger du en ger du en gratisjoker till spelaren på din högra sida.",
        "Behåll par som kan byggas ut åt båda håll (en röd 5-6 väntar på en 4 eller en 7) hellre än luckor (en röd 5-7 behöver exakt en 6).",
        "Håll koll på brickan till vänster. Tar du den visar du alla vad du samlar på, så ta den när den fullbordar ett set eller passar till ett starkt par.",
        "Mata inte spelaren till höger. Om hen tidigare tog en blå 8, tänk dig för innan du slänger en blå 7, en blå 9 eller en annan 8:a.",
        "Räkna vad som är borta. När båda exemplaren av en bricka ligger i hörnen är varje set som väntar på den dött, så bryt upp det först.",
        "Har du fem par eller fler tidigt är det ofta snabbare att satsa på sju par, och då förlorar alla 4 poäng.",
        "Spara okeyn till slutet: går du ut genom att slänga okeyn dubbleras din vinst.",
        "Ny på spelet? Tryck på Lär mig: Hops pekar ut vilken bricka du ska ta eller slänga, eller säger att du kan gå ut, och förklarar varför på en rad.",
      ],
      faq: [
        ["Hur spelar man Okey?", "Fyra spelare får 14 brickor var, och den som börjar får 15. På din tur tar du en bricka från mitten eller den som din vänstra granne just slängde, och sedan slänger du en. Den som först får ordning på 14 brickor i följder och grupper, eller sju par, lägger den 15:e brickan i mitten och vinner given."],
        ["Vad är okey-brickan?", "Okeyn är brickan som är ett steg högre än den uppvända indikatorn, i samma färg. Efter 13 kommer 1. Båda exemplaren är jokrar. De två falska jokrarna (sahte okey) står för okeyns egen siffra och färg."],
        ["Kan 13 och 1 ligga i samma följd?", "Ja. 1 får komma efter 13, så 11-12-13-1 är en följd. Du kan dock inte gå ett varv runt hörnet: 13-1-2 är ingen följd."],
        ["Hur fungerar poängen i Okey?", "I det klassiska poängspelet börjar alla med 20 poäng. När någon går ut förlorar alla andra 2 poäng. Går du ut genom att slänga okeyn, eller med sju par, förlorar alla 4 poäng, och med båda samtidigt 8. Visar du indikatorns tvilling på din första tur förlorar alla andra 1 poäng. När en spelare når 0 vinner den som har mest poäng."],
        ["Vad betyder det att visa indikatorn?", "Om du har det andra exemplaret av den uppvända indikatorbrickan får du visa den på din första tur, och alla andra förlorar 1 poäng. Efter din första tur är det för sent."],
        ["Vad händer när högen i mitten tar slut?", "Om ingen har gått ut när sista brickan har dragits och slängts, slutar given utan vinnare och ingen förlorar några poäng."],
        ["Kan jag spela Okey online med vänner?", "Ja. Välj Online och sedan Spela mot en vän, välj 2, 3 eller 4 spelare och skicka länken. Hops dammkompisar tar de lediga platserna, så det finns alltid fyra ställ. Med Snabbmatch hittar du en annan spelare."],
        ["Är det här 101 Okey?", "Nej. Det här är vanlig Okey, där du går ut med en komplett hand. 101 Okey, där du öppnar med set värda 101 poäng, är ett annat spel."],
      ],
    },
    okey101: {
      intro:
        "Spela 101 Okey gratis online, det turkiska brickspelet där du öppnar handen på bordet: 106 brickor, fyra spelare och en kapplöpning om att lägga ut allt. Du spelar med sköldpaddan Hops och hans vänner Pip och Shelly, ensam eller i par (eşli), och efter sista given vinner lägst summa. Öppna med serier och grupper värda 101 poäng, eller fem par, och lägg sedan till på bordet tills ditt ställ är tomt. Välj Lätt, Medel eller Svår, eller spela online med vänner, upp till fyra vid ett bord.",
      howTo: [
        "Det finns 106 brickor: 1 till 13 i rött, gult, blått och svart, två av varje, och två falska jokrar. En bricka vänds upp som visare; nästa i dess färg är okey, och båda okey är jokrar. De falska jokrarna räknas som själva okey-brickan.",
        "Den som börjar får 22 brickor och spelar utan att dra; alla andra har 21. På din tur drar du från mitten, eller tar brickan som spelaren till vänster just slängde, men bara om du lägger den på bordet samma drag.",
        "Kombinationer är serier (minst tre brickor i följd i en färg; 1 räknas bara lågt, så 12-13-1 gäller inte), grupper (tre eller fyra av samma tal i olika färger) och par (två likadana brickor).",
        "För att öppna lägger du på ett drag serier och grupper värda 101 eller mer (lägg ihop talen; en joker räknas som brickan den ersätter), eller fem par. Tryck på brickorna, Lägg ut för att lägga varje kombination i din bricka och Öppna när den visar 101.",
        "När du har öppnat får du lägga fler kombinationer av ditt slag och lägga till brickor på varje serie eller grupp på bordet: tryck på en bricka, sedan på den lysande kombinationen. Ingen lägger till på par, och en joker på bordet ligger kvar.",
        "Varje drag slutar med att du slänger en bricka. Att slänga en joker, eller en bricka som passar på bordet, kostar 101 poäng. Lägg ut allt utom en och släng den sista för att vinna given: −101 till dig, alla andra räknar det de har kvar (202 om de aldrig öppnade). Att gå ut med okey eller efter en paröppning dubblar allt; allt på ett drag (elden) ger −202.",
      ],
      tips: [
        "Räkna innan du öppnar: knappen Kombos lägger fram dina bästa serier och grupper så att du ser hur mycket som fattas till 101.",
        "Höga brickor öppnar snabbare: en grupp 13:or är värd 39 ensam. Men höga brickor som blir kvar kostar mest när någon går ut.",
        "Spara okey till öppningen: den binder ihop två halva serier, och en joker kvar i handen kostar 101.",
        "Titta på bordet innan du slänger: en bricka som passar på en serie eller grupp är ett misstag värt 101 poäng. Spelet varnar och frågar igen.",
        "Håll koll på brickan till vänster. Du får bara ta den om du använder den direkt, bäst när den fyller ut din öppning.",
        "Att öppna med par är ett vågspel: går du ut betalar alla dubbelt, men det som blir kvar i din hand räknas också dubbelt.",
        "I par hjälper du laget: släng inte till motståndaren till höger det hans kombinationer behöver.",
        "Lär du dig? Tryck Lär mig: Hops visar brickan att ta, kombinationen att lägga ut eller brickan att slänga, och fyller din bricka när du kan öppna.",
      ],
      faq: [
        ["Hur spelar man 101 Okey?", "Alla har 21 brickor (den som börjar 22). På din tur drar du, lägger ut om du kan och slänger en bricka. Du öppnar genom att på ett drag lägga serier och grupper värda minst 101 poäng, eller fem par; sedan får du lägga till på bordet. Den som lägger ut allt utom brickan den slänger vinner given, och lägst summa vinner spelet."],
        ["Hur många poäng behövs för att öppna?", "101 poäng från serier och grupper som läggs på samma drag, räknat efter talet på varje bricka; en joker räknas som brickan den ersätter. Du kan också öppna med fem par."],
        ["Hur räknas poängen i 101 Okey?", "Vinnaren av given skriver −101. Alla andra skriver talen de har kvar, eller 202 om de inte öppnade. Att gå ut genom att slänga okey, eller efter en paröppning, dubblar poängen; båda samtidigt ger fyra gånger. Att slänga en joker eller en bricka som passar på bordet ger 101 straffpoäng."],
        ["Vad händer när mitten tar slut?", "Given slutar utan vinnare: alla räknar sina brickor (dubbelt efter en paröppning), och 202 den som inte öppnade."],
        ["Får 13 och 1 vara i samma serie?", "Nej. I 101 Okey räknas 1 bara lågt: 1-2-3 är en serie, 12-13-1 är det inte."],
        ["Vad är 101 i par (eşli)?", "Du och Pip spelar mot Hops och Shelly och sitter mittemot varandra. Alla räknas som vanligt, vinnarens partner skriver 0 den given, och laget med lägst summa vinner."],
        ["Kan jag spela 101 Okey online med vänner?", "Ja. Välj Online och sedan Spela med en vän, 2 till 4 spelare, solo eller par och 3, 5 eller 11 givar, och skicka länken. Hops vänner spelar de tomma platserna, så det finns alltid fyra ställ."],
        ["Är det samma som Okey?", "Nej. I vanlig Okey går du ut genom att ordna 14 brickor i ditt ställ. I 101 lägger du kombinationerna på bordet, behöver 101 poäng för att öppna och räknar det som blir kvar: lägst summa vinner."],
      ],
    },
    golf: {
      intro:
        "Spela Golfpatiens gratis i webbläsaren: 35 kort ligger uppvända i sju kolumner, och du rensar dem genom att flytta kort till högen när de är en rang högre eller lägre, oavsett färg. Det spelas över nio hål som riktig golf: varje hål ger poäng för korten du lämnar kvar, så lägre är bättre. Varje giv här har kontrollerats av en lösare och går att klara. Välj Lätt, Medel eller Svår, eller spela dagens hål.",
      howTo: [
        "Det understa kortet i varje kolumn är fritt. Flytta det till högen om det är en rang högre eller lägre än högens översta kort: en sjua passar på en sexa eller en åtta. Färgen spelar ingen roll.",
        "Tryck på ett fritt kort för att flytta det, eller dra det till högen. På Lätt lyser de kort som passar.",
        "När inget passar trycker du på talongen för att vända upp ett nytt kort på högen. Märket på talongen visar hur många kort som finns kvar.",
        "Kungarna beror på nivån: på Lätt är kung och ess grannar (dam–kung–ess–2), på Medel får en dam läggas på en kung men ingenting går runt hörnet, och på Svår får ingenting alls läggas på en kung.",
        "Hålet slutar när kolumnerna är tomma, eller när talongen är slut och inget passar. Poängen är korten som ligger kvar i kolumnerna; rensar du alla räknas varje oanvänt talongkort som minus ett.",
        "En runda är nio hål, vart och ett med par 3, 4 eller 5. På ditt scorekort ringas birdies in och bogeys får en ruta. Slutar du på eller under par vinner du rundan.",
      ],
      tips: [
        "När två kort passar, ta det som startar den längre serien. En sexa som låter dig lägga 5, 4, 3 är bättre än en sexa som leder ingenstans.",
        "Börja med de höga kolumnerna. En kolumn med fem kort döljer fyra kort som du inte når än; korta kolumner är snabba att ta hand om senare.",
        "Räkna det som är borta: varje rang har fyra kort. Ligger redan tre åttor på högen kan en sjua eller nia som väntar på en åtta behöva en annan väg ut.",
        "Spara på talongen: när kolumnerna är tomma tar varje talongkort du inte behövde bort ännu ett slag från poängen.",
        "På Svår avslutar en kung på högen din serie, så lägg kungar när inget annat passar ändå.",
        "Kört fast? Tryck på Lär mig: Hops frågar lösaren efter draget som gör att bordet fortfarande går att klara, markerar det och förklarar varför på en rad.",
      ],
      faq: [
        ["Hur spelar man Golfpatiens?", "Flytta det understa kortet i någon av de sju kolumnerna till högen när det är en rang högre eller lägre än högens översta kort, oavsett färg. När inget passar vänder du upp ett nytt kort från talongen. Rensa alla 35 kort för bästa poäng på hålet."],
        ["Hur räknas poängen i Golfpatiens?", "Som i golf är lägre bättre. Ett hål ger poäng för korten som ligger kvar i kolumnerna; rensar du alla räknas varje oanvänt talongkort som minus ett. En runda är nio hål, vart och ett med par 3, 4 eller 5."],
        ["Kan man lägga en kung på ett ess i Golfpatiens?", "På Lätt, ja: kung och ess är grannar, så både kung på ess och ess på kung passar. På Medel gör de inte det, men en dam får läggas på en kung. På Svår får ingenting läggas på en kung alls, den strängaste traditionella regeln."],
        ["Går det att vinna varje giv i Golfpatiens?", "Nej. Med de strikta reglerna går färre än hälften av alla slumpade givar att klara. Varje giv på GameLake har kontrollerats av en lösare enligt nivåns regler, så alla går att klara."],
        ["Vad är dagens hål?", "Alla får samma giv varje dag, spelad med Medel-reglerna och ett eget par. Klara den för att behålla din dagliga svit och jämför poängen med dina vänner."],
        ["Är Golfpatiens gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan registrering."],
      ],
    },
    tripeaks: {
      intro:
        "Spela TriPeaks-patiens gratis i webbläsaren: 28 kort bildar tre överlappande toppar, och du rensar dem genom att lägga kort som är ett steg högre eller lägre än det översta på högen, oavsett färg. Långa serier ger allt mer poäng, och varje rensad topp ger bonus. Varje giv här har kontrollerats av en lösare och går att vinna. Välj Lätt, Medel eller Svår, eller spela dagens giv.",
      howTo: [
        "Nedersta raden med tio kort ligger med framsidan upp. Ett kort kan spelas när inget ligger över det: tryck på det eller dra det till högen.",
        "Kortet måste vara ett steg högre eller lägre än det översta på högen: en 9:a går på en 8:a eller en 10:a. Färgen spelar ingen roll. På Lätt och Medel är kung och ess grannar (D–K–E–2), på Svår är de inte det.",
        "Ett kort med baksidan upp vänds så fort båda korten som ligger över det är borta.",
        "Passar inget, tryck på talongen för att lägga ett nytt kort på högen. Märket på talongen visar hur många kort som finns kvar.",
        "Varje kort i en serie ger 10 poäng mer än det förra, så långa serier ger mycket. När du drar ett kort börjar en ny serie. Varje rensad topp ger bonus, och oanvända kort i talongen räknas när du vinner.",
        "Rensa alla tre toppar för att vinna. Tar talongen slut och inget passar kan du ångra några drag eller försöka om givet.",
      ],
      tips: [
        "Spela först de kort som vänder upp dolda kort: varje nytt kort är en ny chans att fortsätta serien.",
        "Titta efter den längsta vägen innan du startar en serie: 7, 8, 9, 10 ger mycket mer poäng än att stanna vid 8.",
        "Passar två kort, behåll det som är den bästa bron längre fram, särskilt om det är det sista kortet av sin valör på bordet.",
        "Jobba med alla tre topparna. En topp du lämnar i fred håller sina dolda kort låsta ända till slutet.",
        "Dra bara från talongen när inget användbart passar: varje kort du slipper dra ger poäng när du vinner.",
        "Kört fast? Tryck på Lär mig: Hops frågar lösaren efter ett drag som gör att givet fortfarande går att vinna, markerar det och förklarar varför i en rad, utan att avslöja något dolt kort.",
      ],
      faq: [
        ["Hur spelar man TriPeaks-patiens?", "Lägg ett fritt kort med framsidan upp på högen när det är ett steg högre eller lägre än det översta kortet, oavsett färg. Korten vänds upp när inget ligger över dem. Passar inget vänder du ett kort från talongen. Rensa alla tre toppar för att vinna."],
        ["Kan en kung läggas på ett ess i TriPeaks?", "På Lätt och Medel, ja: valörerna går runt, så en kung går på ett ess eller en dam, och ett ess på en kung eller en 2:a. På Svår gör de inte det."],
        ["Hur fungerar poängen i TriPeaks?", "Varje kort i en serie ger 10 poäng mer än det förra (10, 20, 30…), så långa serier lönar sig. Drar du från talongen börjar en ny serie. Varje rensad topp ger 150 i bonus, den sista 500, och varje kort som är kvar i talongen när du vinner ger 25. Ett snabbt avslut ger bonus, och på Medel och i dagens giv dubblas totalen, på Svår tredubblas den."],
        ["Går alla TriPeaks-givar att vinna?", "Inte varje slumpad giv, men de flesta går att vinna om du vet var alla kort ligger. Varje giv på GameLake har kontrollerats av en lösare enligt nivåns regler, så alla går att vinna."],
        ["Vad är dagens TriPeaks?", "Alla får samma giv varje dag, spelad med reglerna för Medel. Klara den för att behålla din dagliga svit och jämför din poäng med vännerna."],
        ["Är TriPeaks-patiens gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan registrering."],
      ],
    },
    backgammon: {
      intro:
        "Spela backgammon gratis i webbläsaren på ett träbräde. Slå tärningarna, kapplöp med dina 15 brickor runt brädet, slå ut motståndarens ensamma brickor och var först med att ta av alla. Spela en match till 1, 3 eller 5 poäng mot sköldpaddan Hops på Lätt, Medel eller Svår, med eller utan dubbleringskub, eller spela mot en vän på samma skärm eller online.",
      howTo: [
        "Du spelar de gröna brickorna och flyttar dem mot ditt hemmabräde nere till höger, från spets 24 ner till spets 1. Hops spelar träbrickorna åt andra hållet.",
        "I början slår båda en tärning. Den som slår högst börjar och spelar båda siffrorna. Sedan slås dina tärningar automatiskt i början av varje tur.",
        "Tryck på en bricka och sedan på en lysande spets, eller dra brickan dit. Varje tärning flyttar en bricka så många steg, och båda tärningarna får flytta samma bricka. Dubbelslag spelas fyra gånger. Du måste använda båda tärningarna om du kan, eller den större om bara en går att spela.",
        "Du får landa på en tom spets, på dina egna brickor eller på en enda motståndarbricka (en ensam bricka). Landar du på en ensam bricka slår du ut den: den hamnar på baren och måste komma in igen genom motståndarens hemmabräde innan något annat får flyttas. Två eller fler brickor på en spets blockerar den.",
        "Ångra tar tillbaka ett drag. Tryck på ”Klar” när din tur är slut. När alla dina brickor är i ditt hemmabräde plockar du av dem till facket till höger. Den som först tar av alla 15 vinner spelet.",
        "En vinst ger 1 poäng, en gammon (förloraren har inte tagit av en enda bricka) ger 2 och en backgammon (förloraren har fortfarande en bricka på baren eller i vinnarens hemmabräde) ger 3. Med dubbleringskuben på får du dubbla innan du slår: motståndaren tackar ja och spelar vidare för dubbla insatsen, eller tackar nej och förlorar spelet till det nuvarande värdet.",
      ],
      tips: [
        "Bygg spetsar, framför allt din 5-spets, 4-spets och barspets (7). Två brickor ihop kan inte slås ut, och de blockerar Hops väg hem.",
        "Lämna helst inga ensamma brickor inom sex steg från Hops brickor: en sådan bricka slås ut av ungefär vart tredje kast. Ensamma brickor längre bort slås ut mycket mer sällan.",
        "Bygg ett block. Sex spetsar i rad fångar en bricka bakom sig helt, och redan fyra eller fem i rad gör det svårt att ta sig ut.",
        "Få igång dina bakre brickor tidigt, eller bygg ett ankare på Hops 5-spets eller 4-spets så att de alltid har en säker plats att landa på.",
        "Håll koll på pipräkningen i facket. Ligger du långt före i racet? Sluta kriga och spring hem. Ligger du efter? Behåll ankaret och vänta på ett läge.",
        "Ligger du under och riskerar gammon? Skynda dig att ta av en bricka: en enda bricka som är avtagen räddar dig från att förlora dubbelt.",
        "Dubbla när du tydligt leder men spelet inte är vunnet än. Tacka ja till en dubblering om du ändå vinner ungefär vart fjärde spel.",
        "Kört fast? Tryck på Lär mig: Hops lyser upp det bästa draget för ditt kast och förklarar det på en rad, och han säger också när du ska dubbla, tacka ja eller tacka nej. Matcher med coachning räknas som övning.",
      ],
      faq: [
        ["Hur spelar man backgammon?", "Varje spelare har 15 brickor och flyttar dem runt brädet efter två tärningars kast, mot sitt eget hemmabräde. Du kan inte landa på en spets där två eller fler motståndarbrickor står, och landar du på en enda bricka skickas den till baren. När alla dina brickor är hemma plockar du av dem. Den som först tar av alla 15 vinner."],
        ["Hur vinner man i backgammon?", "Bygg spetsar för att blockera motståndaren, slå ut ensamma brickor när det är säkert, undvik att lämna egna ensamma brickor inom räckhåll och spring hem när du leder i pipräkningen. Ett block av flera spetsar i rad kan fånga motståndarens brickor resten av spelet."],
        ["Vad är gammon och backgammon?", "Om du tar av alla dina brickor innan motståndaren har tagit av någon vinner du en gammon, som ger 2 poäng. Har motståndaren dessutom en bricka kvar på baren eller i ditt hemmabräde är det en backgammon, som ger 3 poäng. Dubbleringskuben multiplicerar poängen."],
        ["Hur fungerar dubbleringskuben?", "Innan du slår kan den som får använda kuben dubbla insatsen. Motståndaren tackar antingen ja, spelar vidare för dubbla poängen och äger kuben (bara hen får dubbla nästa gång), eller tackar nej och förlorar spelet till det nuvarande värdet. I en match spelas spelet direkt efter att någon kommit inom en poäng från vinst utan dubblering. Det kallas Crawford-spelet."],
        ["Vad händer om jag inte kan flytta?", "Om ingen bricka kan flytta med ditt kast går turen vidare. Kan du bara spela en av de två siffrorna spelar du den, och går antingen den ena eller den andra, men inte båda, måste du spela den större. Spelet visar bara de drag som reglerna tillåter."],
        ["Vad betyder siffrorna på brädet?", "Varje spets är numrerad från din sida, 1 till 24, i den ordning dina brickor färdas. Facket till höger visar varje sidas pipräkning: det totala antalet steg som brickorna fortfarande har kvar att flytta."],
        ["Kan jag spela backgammon online med en vän?", "Ja. Välj Online, sedan Spela mot en vän, och skicka länken. Onlinespel är en match till 3 poäng med dubbleringskub, och bordet slår tärningarna och kontrollerar varje drag. Du har 60 sekunder på dig varje tur. Snabbmatch hittar en annan spelare, och om ingen dyker upp inom 20 sekunder tar Hops platsen."],
        ["Hur bra är Hops?", "På Lätt spelar Hops slarvigt och gör ofta misstag, vilket passar nybörjare. På Medel väger han alla möjliga drag för sitt kast, och på Svår tittar han dessutom på hur du kan svara på vart och ett av dem."],
        ["Är backgammon gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    dotsandboxes: {
      intro:
        "Spela Prickar och streck gratis online mot sköldpaddan Hops, eller skicka telefonen runt med 2 till 4 spelare. Ni drar streck mellan prickarna i tur och ordning, och när du sätter fjärde sidan på en ruta blir den din och du får dra igen. Välj ett litet, medelstort eller stort rutnät, eller spela Prickar och streck online med kompisar: skicka en länk så hoppar de in från vilken mobil eller dator som helst.",
      howTo: [
        "Välj Lätt, Medel eller Svår för att spela mot Hops (hans kompisar är med när ni är 3 eller 4 spelare), eller Vänner för att spela på en enhet. Välj rutnät på 3×3, 5×5 eller 7×7 rutor och tryck på Start.",
        "När det är din tur drar du ett streck mellan två prickar som ligger bredvid varandra: tryck på luckan mellan dem eller dra från en prick till nästa.",
        "Sätter du den fjärde sidan på en ruta blir den din: den fylls med din färg och du får dra igen.",
        "Din tur tar slut med ett streck som inte stänger någon ruta. Ett streck som ger en ruta dess tredje sida lämnar över rutan till nästa spelare.",
        "När alla rutor är tagna vinner den som har flest rutor.",
      ],
      tips: [
        "I början ska du aldrig sätta tredje sidan på en ruta: nästa spelare tar den bara.",
        "Förr eller senare ger varje streck bort rutor. Då gäller det att lämna ifrån sig den minsta kedjan först.",
        "Lämna över en kedja på två rutor med mittstrecket, så att den inte kan lämnas tillbaka till dig.",
        "Dubbelspelet: när motståndaren öppnar en lång kedja tar du alla rutor utom de två sista och lämnar dem med ett streck emellan. Motståndaren tar dem men måste sedan öppna nästa kedja åt dig.",
        "Långa kedjans regel för två spelare: på alla tre rutnäten här (jämnt antal prickar) vill den som började ha ett jämnt antal långa kedjor (3 rutor eller fler) och den andra ett udda. Kämpa för det så länge det finns säkra streck.",
        "Det är dyrt att behålla kontrollen över slingor: fyra rutor i stället för två.",
        "Kört fast? Tryck på Lär mig så visar Hops ett bra streck och förklarar varför, till exempel ”Det här strecket ger ingenting bort”.",
        "Om du vill spela mot vänner online öppnar du fliken Online, väljer Spela mot en vän, väljer 2, 3 eller 4 spelare och skickar länken. Onlinespel använder rutnätet 5×5, med 30 sekunder per streck.",
      ],
      faq: [
        ["Hur spelar man Prickar och streck?", "Du börjar med ett rutnät av prickar. Spelarna drar i tur och ordning ett streck mellan två prickar som ligger intill varandra. Den som drar fjärde sidan på en ruta tar den och får dra igen. När alla rutor är tagna vinner den som har flest."],
        ["Får man dra igen när man har tagit en ruta?", "Ja. När du stänger en ruta (eller två samtidigt) måste du dra ett streck till. Din tur tar slut med det första strecket som inte stänger någon ruta."],
        ["Vilken är den bästa strategin i Prickar och streck?", "Ge inte bort tredje sidor så länge du kan undvika det. När varje streck ger bort rutor lämnar du de minsta kedjorna först och försöker vinna kontrollen över de långa: ta alla utom två rutor i varje kedja som motståndaren öppnar och lämna tillbaka de två sista, så att motståndaren måste öppna nästa kedja."],
        ["Vad är regeln om långa kedjor?", "En regel för två spelare som visar vem som kommer att få de långa kedjorna. På ett rutnät med jämnt antal prickar, som alla tre rutnäten här, vill den första spelaren att antalet långa kedjor (3 rutor eller fler) ska vara jämnt och den andra spelaren att det ska vara udda."],
        ["Vad är ett dubbelspel i Prickar och streck?", "När du tar alla rutor i en kedja utom de två sista och lämnar dem med ett streck emellan kan motståndaren ta båda rutorna med ett enda streck: det är dubbelspelet. Sedan måste motståndaren dra igen och öppnar oftast en ny kedja åt dig."],
        ["Vad heter Prickar och streck på andra språk?", "På spanska heter det Timbiriche (eller puntos y cajas), på portugisiska Jogo dos Pontinhos, på turkiska Kutu Kapmaca, på franska Pipopipette och på tyska Käsekästchen. Den franske matematikern Édouard Lucas beskrev spelet första gången 1889."],
        ["Hur smart är Hops?", "Lätt spelar avslappnat och ger ibland bort rutor. Medel tar varje gratisruta och undviker tredje sidor. Svår räknar kedjor och slingor, kämpar om kontrollen med regeln om långa kedjor och lurar dig med dubbelspel i slutspelet."],
        ["Kan jag spela Prickar och streck online med kompisar?", "Ja. Välj Online och sedan Spela mot en vän, välj 2, 3 eller 4 spelare och skicka länken. Hops och hans kompisar fyller tomma platser. Snabbmatch hittar i stället en annan spelare åt dig. Du behöver inget konto."],
        ["Är Prickar och streck gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto. Ditt spel sparas om du lämnar det mitt i."],
      ],
    },
    cribbage: {
      intro:
        "Cribbage är ett kortspel som du kan spela gratis i webbläsaren, här mot Hops med en riktig pinnbräda vid sjön. Lägg två kort i kribben, pegga femtontal, par och sviter på väg mot 31 och räkna sedan din hand med startkortet medan Hops räknar högt: femton två, femton fyra. Först till 121 vinner. Välj Lätt, Medel eller Svår, eller spela mot en vän online.",
      howTo: [
        "Du och Hops får 6 kort var. Välj 2 kort att lägga i kribben, en extra hand som tillhör given. Given växlar varje hand.",
        "Ett kort från leken vänds upp: startkortet. Det räknas som ett femte kort för båda händerna och kribben. Är det en knekt peggar given 2 poäng (His Heels).",
        "Peggning: spelaren som inte gav börjar. Ni lägger ett kort var medan summan växer. Gör 15 eller 31 för 2, ett par för 2, tretal för 6, fyrtal för 12 och en svit på tre kort eller fler för 1 per kort.",
        "Summan får inte gå över 31. Kan du inte lägga ett kort säger du Go, och den andra spelaren fortsätter. Den som lade sist peggar 1 (2 för exakt 31). Sedan börjar summan om från 0, och det allra sista kortet ger 1.",
        "Räkningen: den som inte gav räknar först, sedan given och sist kribben, alla med startkortet. Varje kortgrupp som blir 15 ger 2, ett par 2, en svit 1 per kort, fyra kort i samma färg på handen 4 (5 med startkortet, i kribben krävs alla 5) och knekten i startkortets färg 1 (His Nobs).",
        "Din bakre pinne hoppar förbi den främre lika många steg som du får poäng. Den som först når 121 vinner direkt, även mitt i en hand. Vinner du innan Hops nått 91 är det en skunk, innan 61 en dubbel skunk.",
      ],
      tips: [
        "I din egen kribb lägger du kort som passar ihop: en femma, ett par, två kort som blir 15 eller kort som ligger nära varandra. I Hops kribb lägger du kort som ligger långt isär, som kung och 9, och helst ingen femma.",
        "Behåll kort som ger poäng: femmor med tiokort, par och sviter. Tiokort är 10, knekt, dam och kung, så en femma blir 15 med många startkort.",
        "Spela ut ett kort lägre än 5 när du kan: inget som Hops lägger efter det kan göra 15.",
        "Undvik att lämna summan på 5 eller 21: 16 kort i leken räknas som 10 och kan ge Hops 15 eller 31.",
        "Tänk efter innan du lägger ett par på Hops kort: han kan svara med tretal för 6.",
        "Spara ett lågt kort till slutet av omgången: det kan ge dig 31 eller poängen för Go.",
        "Nybörjare? Tryck på Lär mig: Hops väljer de två bästa korten att lägga i kribben, eller bästa kortet att pegga, och förklarar varför. Spel med hjälp räknas som övning.",
        "Slå på Snabb för snabbare drag och räkning.",
      ],
      faq: [
        ["Hur spelar man cribbage?", "Två spelare får 6 kort var och lägger 2 i givens kribb, sedan vänds ett startkort upp. Ni lägger kort växelvis utan att gå över 31 och får poäng för femtontal, par, sviter och sista kortet. Därefter räknas varje hand och kribben med startkortet. Poängen peggas på en bräda, och först till 121 vinner."],
        ["Hur räknar man poäng i cribbage?", "Varje kortgrupp som blir 15 ger 2, varje par 2, varje svit på tre kort eller fler 1 per kort, fyra kort i samma färg på handen 4 (5 om startkortet matchar) och knekten i startkortets färg 1. Man säger det högt allt eftersom: femton två, femton fyra, par ger sex och så vidare."],
        ["Vilken är den bästa handen i cribbage?", "29: tre femmor och knekten i den fjärde färgen på handen, med femman i samma färg som startkort. Det blir åtta femtontal, fyrtal och His Nobs."],
        ["Vad är en skunk i cribbage?", "Att vinna innan förloraren nått 91 poäng är en skunk, och innan 61 en dubbel skunk. Streck på brädan markerar båda, och slutkortet visar det när det händer."],
        ["Vad är His Heels och His Nobs?", "His Heels: är startkortet en knekt peggar given 2 poäng direkt. His Nobs: knekten i startkortets färg på handen eller i kribben ger 1 poäng vid räkningen."],
        ["Vad betyder Go i cribbage?", "När du inte kan lägga ett kort utan att gå över 31 säger du Go. Den andra spelaren lägger de kort den kan, och den som spelade sist peggar 1 (eller 2 för exakt 31). Sedan börjar summan om. Spelet säger Go åt dig."],
        ["Kan jag spela cribbage online med en vän?", "Ja. Välj Online och sedan Spela mot en vän och skicka länken, eller använd Snabbmatch. Varje spel till 121 är en omgång. Bordet blandar och delar ut, håller dina kort dolda till räkningen och kontrollerar varje drag. Du har 30 sekunder per drag. Om ingen dyker upp tar Hops platsen."],
        ["Hur bra är Hops?", "På Lätt behåller Hops det som ger poäng direkt och peggar slarvigt. På Medel tänker han på startkortet och undviker att ge dig lätta poäng. På Svår väger han varje kast mot alla 46 möjliga startkort, kribben inräknad, och planerar sin peggning till handens slut."],
        ["Är cribbage gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    burraco: {
      intro:
        "Spela Burraco gratis i webbläsaren mot Hops: det italienska kortspelet i rummy-stil för två spelare, med två kortlekar och fyra jokrar. Lägg ner stegar och grupper, bygg en burraco på sju kort, ta din pozzetto och bli först att gå ut. Välj ett snabbt spel till 1005 eller ett helt spel till 2005, och tryck på Lär mig om du vill att Hops pekar ut bästa draget. Spela en mot en, i lag (två mot två, där Hops, Pip och Shelly fyller de andra platserna) eller online med vänner och andra spelare.",
      howTo: [
        "Varje spelare får 13 kort. Två extra högar med 11 kort vardera, pozzetti, ligger och väntar på bordet. Ett kort startar slänghögen och resten är talongen.",
        "På din tur drar du ett kort från talongen, eller tar hela slänghögen om det översta kortet passar i en kombination (du måste använda det direkt).",
        "Lägg ner kombinationer: 3 eller fler kort av samma valör, eller i samma färg i följd (ess kan vara lågt eller högt). Jokrar och tvåor är vilda, men bara en per kombination.",
        "En kombination på 7 kort eller fler är en burraco: +200 poäng om den saknar vilt kort (ren), +100 om den har ett (oren). Du kan lägga till kort i dina kombinationer när som helst.",
        "Avsluta din tur med att slänga ett kort. Tömmer du handen första gången tar du din pozzetto. För att gå ut på riktigt måste du ha en burraco på bordet: då får du +100 och given räknas. Först till målet vinner.",
      ],
      tips: [
        "Ta slänghögen när den är stor eller när det översta kortet bygger ut en kombination: alla de korten är extra material och extra poäng.",
        "Sikta på en ren burraco tidigt: den är värd dubbelt så mycket som en oren, så spara jokrar och tvåor till luckor du verkligen inte kan fylla.",
        "Släng inte kort som du kan lägga till i en kombination på bordet, och släng aldrig ett vilt kort om du inte måste: då tar Hops slänghögen.",
        "Håll koll på vad Hops plockar upp och vad han slänger. Om han hela tiden tar högen, göm de kort som passar hans kombinationer.",
        "Ta din pozzetto i tid. Om given tar slut utan att du tagit den förlorar du 100 poäng.",
        "Kort som blir kvar på handen räknas mot dig, så lägg ner de höga (ess, jokrar) innan given tar slut.",
        "Ny på spelet? Tryck på Lär mig: Hops visar om du ska dra eller ta slänghögen, vilka kort du ska lägga ner och vad du ska slänga, med skälet på en rad. Spel med coachning är övning och räknas inte som vinster.",
      ],
      faq: [
        ["Hur spelar man Burraco?", "Två spelare får 13 kort var från två kortlekar plus fyra jokrar. Varje tur drar du (eller tar slänghögen), lägger ner stegar och grupper och slänger ett kort. Kombinationer på 7 kort är burraco och ger stora bonusar. Ta din pozzetto när handen töms och gå ut med en burraco på bordet. Givarna räknas och den första som når målet vinner."],
        ["Vad är en burraco?", "En kombination på sju kort eller fler. En ren burraco har inget vilt kort och ger +200. En oren använder en joker eller en tvåa som ersättare och ger +100. Poängen för korten i den räknas på toppen."],
        ["Vad är pozzetto?", "En separat hög med 11 kort för varje sida. När du tömmer handen (genom att lägga ner eller slänga) tar du din pozzetto och spelar vidare. Om du avslutar given utan att någonsin ha tagit den förlorar du 100 poäng."],
        ["Får jag ta slänghögen när som helst?", "Det får du när du ska dra kort, om det översta kortet kan läggas ner direkt, antingen till en kombination du redan har eller tillsammans med två kort från handen. Du tar hela högen och måste använda det översta kortet innan turen är slut."],
        ["Hur räknas poängen i Burraco?", "Varje kort i en kombination ger sitt värde: ess 15, tvåa 20, joker 30, 8 till kung 10 och 3 till 7 fem poäng. Du lägger till burracobonusar (+200 ren, +100 oren) och +100 för att gå ut, och drar sedan av korten som blev kvar på handen samt 100 om du aldrig tog din pozzetto."],
        ["Kan jag spela Burraco i lag eller online?", "Ja. Välj Partner (2 mot 2) för spelet med fyra spelare: du och Hops mot Pip och Shelly, 11 kort var, med delade kombinationer och en pozzetto per lag. Tryck på Spela online för att möta en vän eller en annan spelare vid ett bord för två eller fyra. Hops fyller alla tomma platser."],
      ],
    },
    scopa: {
      "intro": "Spela Scopa gratis i webbläsaren mot Hops: det italienska kortspelet där du tar kort från bordet, för två spelare eller fyra i lag (2 mot 2). Du lägger ett kort per tur med den italienska 40-kortsleken, tar bordskort med samma värde eller som tillsammans blir lika med ditt kort, och sveper bordet för en scopa. Du får poäng för flest kort, flest mynt, sjuan av mynt och bästa primiera, och första man till 11 poäng vinner. Välj Lätt, Medel eller Svår, tryck på Lär mig för en ledtråd eller öppna ett onlinebord med en vän.",
      "howTo": [
        "Den italienska kortleken har 40 kort i fyra färger (mynt, pokaler, svärd, klubbor): Ess, 2 till 7, Knekt (8), Ryttare (9) och Kung (10). Varje spelare får 3 kort och 4 kort läggs upp med framsidan uppåt på bordet.",
        "På din tur lägger du ett kort. Finns det ett bordskort med samma värde måste du ta det (ett av dem, om det finns flera).",
        "Annars tar du en uppsättning bordskort som tillsammans blir lika med ditt kort (du väljer vilka), till exempel en 3:a och en 4:a med en 7:a. Kan du inte ta något blir ditt kort liggande på bordet.",
        "Att ta alla kort på bordet är en scopa och ger en poäng (men inte med sista kortet i en giv). När båda händerna är tomma delar du ut 3 nya kort var tills leken är slut. Den som tog sist får också korten som ligger kvar på bordet.",
        "Varje giv ger en poäng var för flest kort, flest mynt, sjuan av mynt (settebello) och bästa primiera, plus en för varje scopa. Först till 11 vinner."
      ],
      "tips": [
        "Ta sjuan av mynt så fort du kan: den är en poäng i sig, och sjuorna är dessutom viktiga för primieran.",
        "Lämna inte kort på bordet som tillsammans blir 10 eller mindre: ett kort med rätt värde kan svepa bordet och ge en scopa.",
        "Lägg ut lågt värderade kort som inte är mynt, och spara sjuor, sexor och mynt att ta med.",
        "Kan du ta kort på två sätt, välj uppsättningen med flest mynt och sjuor, inte bara flest kort.",
        "Räkna sjuorna och mynten som redan spelats: de avgör primieran och myntpoängen.",
        "Nybörjare? Tryck på Lär mig: Hops visar bästa draget och förklarar det. Coachade spel är övning och räknas inte som vinster."
      ],
      "faq": [
        [
          "Hur spelar man Scopa?",
          "Varje spelare har 3 kort på hand och 4 ligger på bordet. Du lägger ett kort och tar ett bordskort med samma värde, eller bordskort som tillsammans blir lika med det. Går inte det blir kortet liggande. Att tömma bordet är en scopa. Poäng ges för flest kort, flest mynt, sjuan av mynt, primieran och scopor, och först till 11 vinner."
        ],
        [
          "Hur många kort får man i Scopa?",
          "3 kort var från en italiensk lek med 40 kort, och 4 kort ligger uppvända på bordet. När händerna är tomma delar du ut 3 nya kort var tills leken är slut."
        ],
        [
          "Vad är en scopa?",
          "Att ta alla kort på bordet i ett drag. Det ger en poäng, utom med allra sista kortet i given."
        ],
        [
          "Vad är primiera?",
          "En poäng för bästa uppsättning med fyra kort, ett i varje färg: 7 = 21, 6 = 18, Ess = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 och bildkort = 10. Du måste ha ett kort i varje färg för att vara med och tävla."
        ],
        [
          "Kan man spela Scopa med 4 spelare?",
          "Ja: 2 mot 2 i lag, där du sitter mitt emot din lagkamrat. Ni delar på korten och poängen."
        ]
      ]
    },
    tressette: {
      "intro": "Spela Tressette gratis i webbläsaren mot Hops: den italienska stickspelsklassikern utan trumf, för två spelare eller fyra i par (2 mot 2). Ni får 10 kort var ur den italienska leken på 40 kort, högsta kortet i den utspelade färgen tar sticket och trean slår till och med esset. Med två spelare drar du från högen efter varje stick, och när den är slut, och alltid med fyra spelare, måste du bekänna färg. Ta stick med ess, treor och tvåor, spara en säker vinnare till sista sticket och nå 21 poäng (eller 11 i ett kort spel). Välj Lätt, Medel eller Svår, tryck på Lär mig för en ledtråd eller öppna ett onlinebord med en vän.",
      "howTo": [
        "Den italienska leken har 40 kort i fyra färger (mynt, bägare, svärd, klubbor): ess, 2 till 7, knekt, ryttare och kung. Varje spelare får 10 kort, och med två spelare bildar de andra 20 korten högen.",
        "Du spelar ett kort per tur och högsta kortet i den utspelade färgen tar sticket. Rangordningen är 3, 2, ess, kung, ryttare, knekt, 7, 6, 5, 4. Det finns ingen trumf: ett kort i en annan färg vinner aldrig.",
        "Den som tar sticket drar först från högen (med två spelare) och spelar ut till nästa stick. Så länge högen finns kvar får du spela vilket kort som helst, men när den är slut, och alltid med fyra spelare, måste du bekänna färg om du kan.",
        "Poängen räknas i tredjedelar: ess = 1 poäng, 3, 2, kung, ryttare och knekt = ⅓ vardera, sista sticket = 1 poäng. Varje lag stryker bråkdelen i slutet av given, så en giv är värd 11 poäng totalt.",
        "Given spelas om tills ett lag når 21 poäng (11 i det korta spelet). Fyra spelare spelar 2 mot 2: partnerna sitter mitt emot varandra och räknar ihop sina poäng."
      ],
      "tips": [
        "Spela inte ut ett ess så länge färgens trea och tvåa är kvar: de slår det. Spela ut det när det är det bästa kortet som finns kvar.",
        "Spara en säker vinnare till sista sticket: det är värt ett helt poäng.",
        "Vinner din partner sticket? Lägg på ett kort med poäng (ett ess, en trea, en tvåa eller en bildkort), och slösa inte ett bra kort på ett stick som redan är ert.",
        "När du inte kan vinna ett stick, släng ditt svagaste kort och spara treorna, tvåorna och essen till senare.",
        "Håller du på att lära dig? Tryck på Lär mig: Hops visar det bästa kortet och förklarar varför. Spel med handledning är övning och räknas inte som vinster."
      ],
      "faq": [
        [
          "Hur spelar man Tressette?",
          "Varje spelare har 10 kort ur den italienska leken på 40 kort. Du spelar ett kort per tur och högsta kortet i den utspelade färgen tar sticket (3, 2, ess, kung, ryttare, knekt, 7, 6, 5, 4). Ess är värda 1 poäng, treor, tvåor och bildkort ⅓ vardera, sista sticket 1 poäng. Först till 21 vinner."
        ],
        [
          "Är trean verkligen högre än esset i Tressette?",
          "Ja. Rangordningen är 3, 2, ess, kung, ryttare, knekt, 7, 6, 5, 4, så trean är det starkaste kortet och esset kommer först på tredje plats, trots att det är värt ett helt poäng."
        ],
        [
          "Måste man bekänna färg i Tressette?",
          "Ja, när högen är slut. Med två spelare får du spela vilket kort som helst så länge det finns kort i högen. Med fyra spelare finns ingen hög, så du måste bekänna färg från första sticket."
        ],
        [
          "Hur många poäng är en giv i Tressette värd?",
          "11: de fyra essen (4), tjugo kort på ⅓ (6⅔) och sista sticket (1) blir 11⅔, och varje lag stryker sin bråkdel. Spelet går till 21, eller 11 i det korta spelet."
        ],
        [
          "Kan man spela Tressette med 4 spelare?",
          "Ja: 2 mot 2 i par, och du sitter mitt emot din partner. Alla har 10 kort och det finns ingen hög, så du måste bekänna färg varje gång."
        ]
      ]
    },
    wordquad: {
      "intro": "Spela Gissa fyra ord gratis i webbläsaren: fyra dolda ord på fem bokstäver samtidigt, ett tangentbord och 9 försök. Varje ord du skriver hamnar på alla fyra brädena, och varje bräde färgar det utifrån sitt eget svar, så en bra gissning kan avslöja flera ord på en gång. Byt till 8 ord för den stora utmaningen med 13 försök, kom tillbaka till dagens pussel (samma fyra ord för alla, varje dag) och tryck på Lär mig när du kört fast: Hops väljer brädet som är närmast att lösas och visar ett ord som passar.",
      "howTo": [
        "Skriv ett riktigt ord på fem bokstäver och tryck på Enter. Det hamnar på alla fyra brädena samtidigt.",
        "Varje bräde färgar gissningen utifrån sitt eget dolda ord: grön = rätt bokstav på rätt plats, gul (med en prick) = finns i ordet men på en annan plats, mörk = finns inte i ordet.",
        "Ett bräde är löst när du skriver dess ord. Då stannar det, och de andra brädena fortsätter.",
        "Lös alla fyra inom 9 försök för att vinna. I läget med 8 ord har du 13 försök för åtta bräden.",
        "Tangentbordet visar en liten ruta per bräde, så du ser direkt vad varje bokstav gjorde på varje bräde."
      ],
      "tips": [
        "Börja med två eller tre ord med olika vanliga bokstäver, till exempel SPELA och TRYCK: tillsammans testar de tio bokstäver på varje bräde.",
        "Efter de första orden: avsluta brädet med så få möjliga ord kvar, och använd sedan det du lärt dig där på de andra.",
        "Slösa inte dina sista försök på bräden du inte kan lösa än: sikta varje gissning mot ett bräde där den kan vara svaret.",
        "Håll koll på rutorna på tangentbordet: en bokstav som är mörk på tre bräden och grön på ett visar exakt var den hör hemma.",
        "Håller du på att lära dig? Tryck på Lär mig: Hops säger vilket bräde du ska jobba med och ett ord som passar alla ledtrådar. Spel med handledning räknas ändå som vinster."
      ],
      "faq": [
        [
          "Hur spelar man Gissa fyra ord?",
          "Skriv ett ord på fem bokstäver och tryck på Enter. Gissningen visas på alla fyra brädena, och varje bräde färgar den utifrån sitt eget dolda ord. Hitta alla fyra orden på 9 försök för att vinna."
        ],
        [
          "Hur många försök får man?",
          "9 försök för fyra ord och 13 försök för åtta ord. Ett bräde stannar så fort du har löst det."
        ],
        [
          "Finns det ett dagligt pussel?",
          "Ja. Dagens pussel består av fyra ord, samma för alla på ditt språk varje dag, med en svit på GameLake."
        ],
        [
          "Vad visar tangentbordet?",
          "Varje tangent har en liten ruta per bräde: grön, gul eller mörk beroende på vad bokstaven gjorde på det brädet, och en tom ruta när brädet är löst."
        ],
        [
          "Är det som Quordle och Octordle?",
          "Det är samma idé: att lösa flera ord på fem bokstäver samtidigt med gemensamma gissningar, men med GameLakes egna ordlistor på 8 språk och ett gratis dagligt pussel."
        ]
      ]
    },
    flags: {
      "intro": "Spela Flaggquiz gratis online i webbläsaren: gissa vilket land varje flagga tillhör och ta dig uppåt nivå för nivå. Lätt använder de mest kända flaggorna med 4 svarsalternativ, Medel använder alla 194 länder med liknande alternativ från samma kontinent, och på Svår skriver du landets namn. Prova sedan Dagens land: gissa dagens land utifrån konturen på 6 försök, och efter varje gissning ser du avstånd, riktning och hur nära du är.",
      "howTo": [
        "Välj Lätt, Medel eller Svår. En flagga dyker upp och du väljer (eller skriver) vilket land den tillhör.",
        "Varje nivå har 10 flaggor: svara rätt på 8 för att klara den och låsa upp nästa, med allt mer okända flaggor ju längre du kommer. Tre fel och nivån är slut.",
        "På Medel ligger de felaktiga alternativen på samma kontinent, så flaggorna liknar varandra mer.",
        "I Dagens land skriver du ett land för att gissa dagens kontur. Varje gissning visar hur många km bort svaret ligger, en pil som pekar mot det och ett närhetsvärde (100 % = rätt).",
        "Lär mig: i quizet säger Hops vilken kontinent landet ligger på och tar bort två felaktiga svar. I Dagens land ger han först kontinenten, sedan första bokstaven och sist flaggan."
      ],
      "tips": [
        "Lär dig flaggor i familjer: de nordiska korsen, de panarabiska färgerna rött, vitt, svart och grönt, de panafrikanska färgerna grönt, gult och rött och de panslaviska färgerna vitt, blått och rött.",
        "Titta på detaljerna som skiljer tvillingflaggor åt: Tchad och Rumänien är nästan likadana, men Andorra och Moldavien har ett vapen i mitten.",
        "I Dagens land är det smart att börja med ett stort, centralt land för att snabbt få en riktning. Följ sedan pilen.",
        "Ett närhetsvärde över 90 % betyder en granne: tänk på länderna som delar gräns med din gissning.",
        "Spela Dagens land varje dag: landet är detsamma för alla, och din svit växer."
      ],
      "faq": [
        [
          "Hur spelar man Flaggquiz?",
          "En flagga dyker upp och du väljer vilket land den tillhör bland 4 alternativ (eller skriver namnet på Svår). Varje nivå har 10 flaggor. Svara rätt på 8 för att klara den och låsa upp nästa nivå."
        ],
        [
          "Hur många flaggor finns det?",
          "194 länder, från de största till de minsta. Lätt använder ungefär 130 av de största och mest kända."
        ],
        [
          "Vad är Dagens land?",
          "Ett land som du gissar utifrån konturen på 6 försök. Efter varje gissning ser du avståndet i km, riktningen och hur nära du är. Det är samma land för alla varje dag."
        ],
        [
          "Måste jag skriva landsnamnen på engelska?",
          "Nej, skriv på svenska. Vanliga förkortningar som USA eller UK fungerar också, och listan föreslår namn medan du skriver."
        ],
        [
          "Är det som Worldle?",
          "Dagens land fungerar på samma sätt (en kontur, avstånd och riktning), och flaggquizet är ett separat läge med tre nivåer."
        ]
      ]
    },
    mapquiz: {
      "intro": "Spela Geografiquiz gratis online i webbläsaren: ett lands namn visas och du trycker på det på kartan. Lär dig Europa, Afrika, Asien, Mellanöstern, Nordamerika, Centralamerika, Sydamerika, Oceanien eller hela världen nivå för nivå, med de största länderna först och de mindre ju högre du kommer. På Svår ska du skriva namnet på landet som lyser upp, och Dagens pussel ger alla samma 10 länder på världskartan.",
      "howTo": [
        "Välj karta högst upp: Världen eller en region som Europa eller Afrika.",
        "Ett lands namn visas ovanför kartan. Tryck på landet. Du får 3 tryck per land, och efter ett felaktigt tryck ser du vilket land du träffade.",
        "Varje nivå har 10 länder: hitta 8 för att klara den och låsa upp nästa. De första nivåerna har de största länderna, de senare de små.",
        "Zooma med två fingrar, mushjulet eller knapparna + och −, och dra för att flytta dig. Mycket små länder är markerade med en cirkel som du kan trycka på.",
        "Svår: ett land lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där landet ligger (på Svår får du första bokstaven)."
      ],
      "tips": [
        "Lär dig en region genom att börja med de stora länderna och placera sedan de små mellan dem: Slovenien ligger mellan Italien, Österrike och Kroatien, och Rwanda och Burundi ligger mellan Uganda, Tanzania och Kongo-Kinshasa.",
        "Använd kuster och hav som riktmärken: vilka länder som gränsar till Östersjön, Röda havet eller Karibien är lättare att komma ihåg än gränser på land.",
        "När du missar, läs namnet på landet du tryckte på: det visar åt vilket håll du ska titta härnäst.",
        "Zooma in innan du trycker på ett litet land, så träffar du rätt på första försöket.",
        "Spela Dagens pussel varje dag: 10 länder från hela världen, samma för alla."
      ],
      "faq": [
        [
          "Hur spelar man Geografiquiz?",
          "Ett lands namn visas och du trycker på det på kartan. Du har 3 tryck per land. Hitta 8 av de 10 länderna på en nivå för att klara den."
        ],
        [
          "Vilka kartor finns det?",
          "Världen, Europa, Afrika, Asien, Mellanöstern, Nordamerika, Centralamerika och Karibien, Sydamerika och Oceanien."
        ],
        [
          "Hur trycker jag på ett mycket litet land?",
          "Zooma in med två fingrar, mushjulet eller knappen +. Små länder som Malta, Monaco eller önationerna i Stilla havet har också en cirkel som du kan trycka på."
        ],
        [
          "Vad är Svår-läget?",
          "Ett land lyser upp på kartan och du skriver dess namn på svenska. Förslag visas medan du skriver."
        ],
        [
          "Finns det ett dagligt pussel?",
          "Ja: 10 länder på världskartan, samma för alla varje dag. Dela ditt resultat och kom tillbaka imorgon för 10 nya."
        ]
      ]
    },
    briscola: {
      "intro": "Spela Briscola gratis i webbläsaren mot Hops: det italienska stickspelet för två spelare, eller fyra i par (2 mot 2). Du lägger ett kort per tur med en italiensk lek på 40 kort, tar stick med det högsta kortet i utspelad färg eller med trumf och samlar ess och treor. Först till 61 av 120 poäng vinner. Välj Lätt, Medel eller Svår, tryck på Lär mig för en ledtråd eller öppna ett onlinebord med en vän.",
      "howTo": [
        "Den italienska leken har 40 kort i fyra färger (mynt, bägare, svärd, klubbor): ess, 2 till 7, knekt, riddare och kung. Alla får 3 kort och ett kort vänds upp under leken: dess färg är trumf.",
        "Spelaren till vänster om given spelar ut först (mot Hops är det du). Alla lägger ett kort per stick, och du måste inte bekänna färg.",
        "Det högsta kortet i utspelad färg tar sticket, om inte någon spelat trumf: då vinner den högsta trumfen. Ordningen är ess, 3, kung, riddare, knekt, 7, 6, 5, 4, 2.",
        "Vinnaren tar korten, drar först och spelar ut nästa stick. Mot slutet tar den som drar sist upp det uppvända trumfkortet.",
        "Poäng: ess 11, trea 10, kung 4, riddare 3, knekt 2, resten 0 (120 totalt). Med 61 eller mer vinner du; 60–60 blir oavgjort."
      ],
      "tips": [
        "Spela ut lågt: lägg ett kort utan poäng och spara trumf, ess och treor till senare.",
        "Ta sticket med en liten trumf när det innehåller ett ess eller en trea, inte för ett par poäng.",
        "Slösa inte trumf på ett stick värt 0: släpp det med ett billigt kort.",
        "Räkna ess och treor: när de är slut är dina kungar de bästa korten som finns kvar.",
        "I par: ge ditt lag ett kort med poäng när sticket redan är på väg att gå till er.",
        "När leken är slut ligger allt öppet: räkna vad som finns kvar och spela de tre sista sticken noga.",
        "Ny på spelet? Tryck på Lär mig: Hops visar vilket kort du ska spela och varför. Spel med coachning är övning och räknas inte som vinster."
      ],
      "faq": [
        [
          "Hur spelar man Briscola?",
          "Alla får 3 kort och en trumffärg vänds upp. Ni lägger ett kort i taget; det högsta kortet i utspelad färg tar sticket, om inte någon spelar trumf. Vinnaren tar korten, drar och spelar ut nästa. Till sist vinner den som har 61 eller fler av de 120 poängen."
        ],
        [
          "Hur många kort får man i Briscola?",
          "3 kort var, från en italiensk lek på 40 kort. Efter varje stick drar du upp till 3 kort igen tills leken är slut."
        ],
        [
          "Hur många poäng är varje kort värt i Briscola?",
          "Ess 11, trea 10, kung 4, riddare 3, knekt 2. De andra korten (2, 4, 5, 6, 7) är inte värda något. Det finns 120 poäng totalt."
        ],
        [
          "Kan man spela Briscola med 4 spelare?",
          "Ja: 2 mot 2 i par, där du sitter mitt emot din partner. Du och din partner lägger ihop era poäng."
        ],
        [
          "Vad är briscola?",
          "Trumffärgen: kortet som vänds upp under leken avgör den. Alla trumfkort slår kort i andra färger."
        ]
      ]
    },
    machiavelli: {
        "intro": "Spela Machiavelli gratis i webbläsaren mot Hops: det italienska rummyspelet för två till fyra spelare där bordet är gemensamt och du får plocka isär och bygga om det. Lägg minst ett kort från handen varje tur, dela sekvenser, låna kort från grupper och byt ut jokrar, så länge alla kombinationer är giltiga när du är klar. Kan du inte spela? Dra ett kort. Först med att bli av med alla kort vinner.",
        "howTo": [
              "Alla får 13 kort från två lekar plus fyra jokrar (108 kort). Resten blir dragleken och bordet är tomt från början.",
              "På din tur får du ordna om alla kombinationer på bordet: dela sekvenser, foga ihop dem, flytta kort mellan kombinationer och lägga till kort från handen.",
              "När du är klar måste varje kombination vara giltig: en grupp på 3 eller 4 kort av samma valör i olika färger, eller en sekvens på 3 kort eller fler i samma färg i följd. Ess är lågt eller högt, aldrig båda (dam, kung, ess går bra, kung, ess, 2 går inte). En joker per kombination.",
              "Du måste lägga minst ett kort från handen och får inte förlora något kort från bordet. Kan du inte (eller vill inte) drar du ett kort och din tur tar slut.",
              "Bli först av med alla kort för att vinna. Om leken tar slut och ingen kan spela vinner den som har minst poäng kvar på handen."
        ],
        "tips": [
              "Leta efter ett sätt att spela ett kort i taget: att lägga till ett enda kort i en kombination är det säkraste draget.",
              "Dela en lång sekvens (7 kort eller fler) i två för att frigöra ett mittenkort till en egen grupp.",
              "Låna ett kort från en grupp på fyra, eller från änden av en sekvens på fyra eller fler, för att bygga en ny kombination med två kort från handen.",
              "Spara en joker till draget som låter dig gå ut; med en joker kan du också ta ett kort från bordet.",
              "Byt ut en joker i en kombination mot det riktiga kortet och använd sedan jokern någon annanstans.",
              "När en motståndare har få kort kvar: spela de kort som passar på bordet nu, för om du väntar hinner de bli klara först.",
              "Ny på spelet? Tryck på Lär mig: Hops visar nästa kort att spela och var. Spel med coachning är övning och räknas inte som vinster."
        ],
        "faq": [
              [
                    "Hur spelar man Machiavelli?",
                    "Alla får 13 kort från två lekar plus fyra jokrar. På din tur får du ordna om hela bordet, så länge varje kombination är giltig i slutet och du lägger till minst ett kort från handen. Kan du inte det drar du ett kort. Den som först blir av med alla kort vinner."
              ],
              [
                    "Hur många kort delar man ut i Machiavelli?",
                    "13 kort till varje spelare, från en kortlek på 108 kort (två lekar och fyra jokrar). Resten blir dragleken."
              ],
              [
                    "Får jag ta kort från andra kombinationer?",
                    "Ja. Du kan flytta vilket kort som helst från en kombination till en annan, dela sekvenser och foga ihop kombinationer, så länge varje kombination är giltig när din tur är slut."
              ],
              [
                    "Vad gör en joker?",
                    "Den kan ersätta vilket kort som helst, en per kombination. Om du har det riktiga kortet kan du lägga det på jokerns plats och använda jokern någon annanstans."
              ],
              [
                    "Vad händer om ingen kan spela?",
                    "När leken är slut och alla måste passa vinner den som har minst poäng kvar på handen (ess 11, tia och klädda kort 10, joker 25, övriga kort deras valör)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Spela Vändåtta gratis online, kortspelsklassikern för alla: matcha översta kortet i färg eller siffra, lägg en åtta för att byta färg och bli först med att bli av med alla kort. Välj Klassiska regler, Actionregler med ta-två-, hoppa-över- och vändkort, eller de tyska och polska varianterna Mau Mau och Makao. Spela mot Hops och hans vänner på Lätt, Medel eller Svår, eller med upp till tre vänner online.",
      howTo: [
        "Alla får 7 kort (6 i Mau Mau, 5 i Makao) och ett kort läggs upp som start på kasthögen.",
        "När det är din tur lägger du ett kort som matchar översta kortet i färg eller siffra. Tryck på kortet, eller på dragbunten om du inte kan (eller inte vill) lägga.",
        "Passar kortet du drog kan du lägga det direkt, annars är din tur slut.",
        "Jokerkorten byter färg: åttan i Klassisk och Action, knekten i Mau Mau, esset i Makao. Välj färg när du har lagt kortet.",
        "Actionkort: i Actionreglerna är 2 = ta två, dam = hoppa över och ess = vänd håll. I Mau Mau är 7 = ta två och 8 = hoppa över. I Makao får 2, 3 och hjärterkungen och spaderkungen nästa spelare att dra kort, 4 gör att man står över och knekten kräver en valör. Svara på ett dragkort med ett nytt så skickar du straffet vidare.",
        "Har du bara ett kort kvar? Tryck på sista-kortet-knappen (Mau! eller Makao!) innan du lägger, annars får du straffkort. Först med att lägga sitt sista kort vinner.",
      ],
      tips: [
        "Spara ditt jokerkort till när du kör fast eller ska gå ut: det är din räddning.",
        "Byt till den färg du har flest av, så att du fortsätter ha drag.",
        "Spara ett dragkort: när någon drar +2 på dig kan du skicka det vidare i stället för att dra.",
        "Håll koll på hur många kort de andra har: träffa den som har ett eller två kort kvar med ett dragkort eller hoppa över-kort.",
        "Bli av med höga kort tidigt: det är de som kostar poäng om någon annan går ut.",
        "Vill du lära dig? Tryck på Lär mig: Hops visar vilket kort du ska lägga och förklarar varför. Spel med handledning är träning och räknas inte som vinster.",
      ],
      faq: [
        ["Hur spelar man Vändåtta?", "Du matchar översta kortet på kasthögen i färg eller siffra. Åttor är jokrar: lägg en på vad som helst och välj nästa färg. Kan du inte lägga drar du ett kort. Den som först blir av med alla sina kort vinner."],
        ["Är Vändåtta samma sak som Uno?", "Uno är ett varumärkesspel som bygger på Vändåtta. Här spelar du med en vanlig kortlek: välj Actionreglerna för ta-två-, hoppa över- och vändkort i samma anda."],
        ["Vilka regler gäller i Mau Mau och Makao?", "Det är de tyska och polska varianterna. I Mau Mau är knekten joker, en sjua gör att nästa spelare drar 2 kort och en åtta gör att den står över. I Makao får tvåor, treor och hjärterkungen och spaderkungen spelarna att dra kort, en fyra gör att de står över, knekten kräver en valör och esset byter färg."],
        ["Vad händer om jag glömmer att ropa på sista kortet?", "Du får ett straff: 2 kort, eller 5 i Makao. Tryck på knappen innan du lägger ditt näst sista kort."],
        ["Kan jag spela Vändåtta med vänner?", "Ja. Välj Online, sedan Spela mot en vän och skicka länken: upp till fyra personer vid samma bord, och Hops vänner fyller de tomma platserna. Värden väljer reglerna."],
        ["Är det gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    scala40: {
      intro:
        "Spela Scala 40 gratis online mot Hops: det italienska rummy-spelet för två till fyra spelare med två kortlekar och fyra jokrar. Öppna med 40 poäng, lägg till på valfri kombination på bordet, byt ut jokrar mot det riktiga kortet och bli först ut. Når du 101 åker du ut, så varje giv räknas. Tryck på Lär mig så visar Hops bästa draget, eller spela online mot vänner.",
      howTo: [
        "Varje spelare får 13 kort från två kortlekar plus fyra jokrar. Ett kort läggs upp som start på kasthögen.",
        "När det är din tur drar du från leken, eller tar översta kastade kortet om du kan använda det direkt (för att öppna, eller i en kombination när du har öppnat).",
        "Din första utläggning måste vara värd 40 poäng eller mer på en gång: grupper om 3–4 kort med samma valör i olika färger, eller sviter om 3 kort eller fler i samma färg. Ess är låga eller höga, aldrig båda (D-K-E går, K-E-2 går inte). Ess 11 (1 i E-2-3), klädda kort 10, en joker räknas som kortet den ersätter.",
        "När du har öppnat får du lägga till kort på valfri kombination på bordet, även motståndarnas, lägga ut nya kombinationer och byta ut en joker mot det riktiga kortet den står för (du behåller jokern).",
        "Avsluta din tur med att kasta ett kort. Töm handen för att gå ut. De andra räknar ihop korten de har kvar (ess 11, klädda kort 10, joker 25, 100 om de aldrig öppnade). Vid 101 är du ute; den som står kvar sist vinner.",
      ],
      tips: [
        "Räkna dina poäng innan du öppnar: 40 är lättare med en grupp höga kort (tre kungar är 30) plus en svit.",
        "Öppna inte för tidigt med precis 40: med en större hand kan du lägga till fler kort på en gång och gå ut snabbare.",
        "Spara jokrar till sviter och grupper du inte får ihop: de kostar 25 poäng om du åker fast med dem på handen.",
        "Ta det kastade kortet när det låter dig öppna eller avsluta en kombination; att ta det bara för att titta är inte tillåtet.",
        "Byt ut en joker ur en kombination så fort du har det riktiga kortet: då får du ett jokerkort att använda.",
        "Kasta höga kort du inte kan använda tidigt: ess och kungar på handen blir dyra.",
        "Vill du lära dig? Tryck på Lär mig: Hops visar om du ska dra eller ta det kastade kortet, vad du ska öppna med och vad du ska kasta. Spel med handledning är träning och räknas inte som vinster.",
      ],
      faq: [
        ["Hur spelar man Scala 40?", "Två till fyra spelare får 13 kort var från två kortlekar plus fyra jokrar. Du drar eller tar översta kastade kortet, lägger ut kombinationer (grupper med samma valör i olika färger, eller sviter i en färg) och kastar ett kort. Din första utläggning måste nå 40 poäng. Den som först tömmer handen vinner given; de andra får poäng för korten de har kvar, och den som når 101 åker ut."],
        ["Varför heter det Scala 40?", "Scala betyder stege eller svit, och 40 är poängen du behöver för att öppna. Spelet är en rummyklassiker från Italien."],
        ["Kan jag lägga till på motståndarnas kombinationer?", "Ja, när du har öppnat får du lägga till kort på valfri kombination på bordet, oavsett vem som lade ut den."],
        ["Vad gör en joker?", "Den ersätter vilket kort som helst, en per kombination. Har du det riktiga kortet den ersatte kan du byta in det i kombinationen och ta jokern själv."],
        ["Hur räknas poängen i en giv?", "Den som går ut får 0. Alla andra räknar ihop korten de har kvar: ess 11, tior och klädda kort 10, övriga kort sitt värde, joker 25. Den som aldrig öppnade får 100 i stället. Når du 101 är du ute."],
      ],
    },
    pinochle: {
      intro:
        "Pinochle är det klassiska amerikanska kortspelet för två par med 48 kort, och du kan spela det gratis i webbläsaren. Du och din partner Shelly spelar mot Hops och Pip. Buda på hur många poäng ni tror att ert lag klarar, välj trumf, lägg ut dina meld och ta hem sticken med ess, tior och kungar i. Välj Lätt, Medel eller Svår, lär dig under spelets gång med Lär mig, eller spela Pinochle online med upp till tre vänner.",
      howTo: [
        "48 kort: två av varje 9, knekt, dam, kung, 10 och ess i alla färger, 12 kort var. Korten rankas ess, 10, kung, dam, knekt, 9. Din partner sitter mitt emot dig.",
        "Buda hur många poäng ert lag tar med meld och stick. Budgivningen börjar på 250 och höjs med 10, och en pass gäller för gott.",
        "Högstbjudaren väljer trumf och alla visar sina meld, till exempel en stege (150), ess i alla färger (100) eller en pinochle, spader dam och ruter knekt, Q♠ J♦ (40).",
        "Bekänn färg och slå det vinnande kortet om du kan. Har du inte färgen måste du trumfa.",
        "Ess, tior och kungar i sticken ger 10 poäng var, och sista sticket ger 10 till. Nå ert bud med meld plus stickpoäng, annars går ni bet. Först till 1500 vinner.",
      ],
      tips: [
        "Räkna innan du budar: dina meld med din bästa färg som trumf, ungefär 100 till 150 från sticken och lite extra för partnerns meld.",
        "En lång trumffärg med ess är värd mer än den ser ut: dra ut motståndarnas trumf först, sedan är dina ess och tior säkra.",
        "Spela ut dina ess i sidofärgerna tidigt, innan motståndarna tar slut på färgen och kan trumfa dem.",
        "När din partner säkert vinner ett stick kan du lägga på en poängkort: en kung eller en tia ger laget 10 poäng till. När motståndarna vinner spelar du en 9:a, knekt eller dam.",
        "Du måste ta sticket om du kan, så ett lågt utspel gör att spelarna efter dig måste lägga sina stora kort.",
        "Kom ihåg de meld du har sett: korten finns kvar på deras händer. Den som visade ess i alla färger har ett ess i varje färg.",
        "Nybörjare? Tryck på Lär mig: Hops föreslår ett bud, trumffärgen eller kortet att spela och förklarar varför på en rad. Spel med hjälp räknas som övning och ger inga vinster.",
      ],
      faq: [
        ["Hur spelar man Pinochle?", "Fyra spelare i två par får 12 kort var ur en lek med 48 kort. Ni budar på hur många poäng ert lag tar, högstbjudaren väljer trumf, alla visar sina meld och sedan spelas 12 stick: bekänn färg, slå det vinnande kortet om du kan och trumfa när du saknar färgen. Ess, tior och kungar i sticken ger 10 poäng var. Laget som vunnit budet måste nå det med meld plus stickpoäng, annars går det bet."],
        ["Hur många kort är det i en Pinochle-lek?", "48: två av varje 9, knekt, dam, kung, 10 och ess i alla fyra färger. I Pinochle slår tian kungen och står strax under esset."],
        ["Vad är en pinochle?", "Spader dam tillsammans med ruter knekt, värd 40 poäng i meld. Båda spader damerna med båda ruter knektarna blir en dubbel pinochle, värd 300."],
        ["Vad är meld värda i Pinochle?", "Stege (A, 10, K, Q, J i trumf) 150; ess i alla färger (ett i varje färg) 100, dubbelt 1000; kungar i alla färger 80; damer i alla färger 60; knektar i alla färger 40; pinochle 40, dubbel 300; kungligt par (kung och dam i trumf) 40; par (kung och dam i en annan färg) 20; dix (9 i trumf) 10."],
        ["Vad betyder det att gå bet i Pinochle?", "Laget som vunnit budet går bet när dess meld plus stickpoängen blir lägre än budet. Det får inga poäng den given och budet dras av från poängen."],
        ["Måste man spela ett högre kort i Pinochle?", "Ja. Om du kan bekänna färg måste du slå det kort som vinner sticket när du kan, även din partners. Saknar du färgen måste du trumfa, och överträumfa om du kan."],
        ["Kan jag spela Pinochle online med vänner?", "Ja. Välj Spela online, sedan Spela mot en vän, välj 2, 3 eller 4 spelare och skicka länken. Partnerna sitter mitt emot varandra, Hops och hans vänner tar tomma platser och bordet kontrollerar varje bud och kort. Onlinespel spelas till 1000."],
        ["Är Pinochle gratis?", "Ja. Spela gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto. Ditt spel sparas om du lämnar det mitt i."],
      ],
    },
  },
};

export default sv;
