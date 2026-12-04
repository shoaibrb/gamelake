import type { LegalSet } from "./types";

const sv: LegalSet = {
  updatedLabel: "Senast uppdaterad",
  about: {
    title: "Om GameLake",
    description: "GameLake är en gratis sajt med webbläsarspel: {games} spel att spela själv, med vänner online eller på en enhet, på 12 språk.",
    sections: [
      {
        heading: "Vad GameLake är",
        body: [
          "GameLake är en gratis spelsajt som körs i webbläsaren på mobil, surfplatta eller dator. Här finns {games} spel, alla gjorda av oss, vart och ett med eget utseende och ljud.",
          "Kategorier: kortspel, brädspel, pusselspel, ordspel, arkadspel, io-spel och idle-spel, plus spel för par och fester.",
        ],
      },
      {
        heading: "Spela tillsammans",
        body: [
          "{online} spel kan spelas online. Skicka en länk eller en kod på sex bokstäver till en vän, lägg upp en öppen utmaning eller spela på samma enhet. Kommer ingen tar Hops den tomma platsen.",
          "Med ett konto kan du lägga till vänner, se vem som är online och chatta vid privata bord (13+).",
        ],
      },
      {
        heading: "Något nytt varje dag",
        body: [
          "{daily} spel har en daglig utmaning, samma för alla den dagen. Håll din svit, gå upp i nivå, tjäna belöningar och klättra på topplistorna.",
        ],
      },
      {
        heading: "Tolv språk",
        body: [
          "Engelska, spanska, portugisiska, turkiska, franska, tyska, polska, italienska, nederländska, svenska, japanska och koreanska. Ordspelen använder riktiga ordlistor för varje språk: ett svenskt korsord är verkligen svenskt.",
        ],
      },
      {
        heading: "Rättvist från grunden",
        body: [
          "Skicklighet avgör. Pussel, given och banor kommer bara från spelets regler, aldrig från hur du har spelat, så inget är inställt för att du ska förlora. Fast? Tryck på Hops för Lär mig: han visar nästa drag och varför.",
          "Annonser visas aldrig i ett spel eller på startsidan. Guider och spelsidor kan visa annonser från Google runt innehållet.",
        ],
      },
      {
        heading: "Spela som du vill",
        body: [
          "Spela som gäst utan att fylla i något. Ett konto kräver bara användarnamn och lösenord, ingen e-post, och sparar dina framsteg på alla enheter. Alla spel kan sparas för att spelas offline.",
        ],
      },
      {
        heading: "Vem som driver GameLake",
        id: "contact",
        body: [
          "GameLake är oberoende och gör sina egna spel. Idéer, buggar eller frågor: [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Öppen källkod",
        body: [
          "Ordlistorna använder data från wordfreq av Robyn Speer med flera (CC BY-SA 4.0). Partianalysen i Schack använder [Stockfish](https://stockfishchess.org) (GNU GPL v3; [licens och källkod](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Integritetspolicy",
    description: "Vad GameLake sparar på din enhet och på våra servrar, varför, hur länge, vilka val och rättigheter du har och hur du raderar det.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "Kort version",
        body: [
          "GameLake samlar in så lite som möjligt. Du behöver inte ge oss ditt namn eller din e-postadress för att spela. Vi säljer inte dina uppgifter, och du kan radera ditt konto och dina poäng när du vill. Annonser visas aldrig i ett spel; guider och spelsidor kan visa annonser från Google runt innehållet, som bara använder kakor med ditt samtycke där lagen kräver det.",
        ],
      },
      {
        heading: "Vem driver GameLake",
        body: ["GameLake (gamelake.com) ansvarar för de uppgifter som beskrivs här. Kontakt: hello@gamelake.com."],
      },
      {
        heading: "Vad som sparas på din enhet",
        body: [
          "För att spelen ska fungera sparar vi några saker i webbläsarens lokala lagring: dina framsteg och sparade spel, inställningar som ljud, din nivå, din XP och de belöningar du använder. När du har spelat klart ett spel sparas även en slumpmässig sessionsnyckel som kopplar den här enheten till din gästspelare eller ditt konto.",
          "Medan en flik är öppen sparar den också en kort markör för de senaste uppgifterna den har fått från vår databas, så att sidorna du öppnar sedan visar dina senaste poäng och inställningar. Den innehåller inget om dig och tas bort när du stänger fliken.",
          "Det här stannar på din enhet. Du kan när som helst ta bort det genom att rensa webbplatsens data i webbläsaren.",
        ],
      },
      {
        heading: "Vad som sparas på våra servrar",
        body: [
          "Spelarprofil: ett slumpmässigt spelar-ID, ditt smeknamn (ett slumpmässigt som ”Ripple902” tills du byter), din nivå, de belöningar du använder och dina framsteg, så att allt kan återställas på en annan enhet. Vi sparar också ett ungefärligt land (en tvåbokstavskod från Cloudflare, aldrig din IP-adress eller stad), som visas för vårt team bredvid din profil.",
          "Konto (bara om du skapar ett): ditt användarnamn och ett lösenord som sparas säkert som hash. Vi lagrar aldrig själva lösenordet och en e-postadress bara om du lägger till en eller loggar in med Google eller Discord (se nedan). Kommer du inte in på ditt konto kan vårt team skapa en engångslänk (fungerar en gång, i 24 timmar) där du väljer ett nytt lösenord; vi ser det aldrig. Vi antecknar ändringar som vårt team gör på ett konto, till exempel ett rättat resultat eller en given belöning, tills kontot raderas. Vissa spel sparar också en kopia av ditt sparade spel på ditt konto, så att du kan fortsätta på en annan enhet (just nu: Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). Den ersätts varje gång du spelar och raderas tillsammans med kontot.",
          "Poäng: spelet, läget, poängen, om du vann och när du spelade, så att topplistorna och din historik fungerar. Ditt smeknamn, din nivå, din ram och din titel visas öppet på topplistorna.",
          "Ligor (med konto): varje färdigspelad omgång ger ligapoäng på vår server utifrån spelet, läget, om du vann och dagen; onlinespel läggs till av bordsservern. Vi sparar dina poäng, din liga och grupp för varje vecka, vilka dagar du spelade, hur varje vecka slutade (placering och om du gick upp eller ner), ligapriser, vilka spel du har fått poäng i och puffar mellan vänner (en om dagen). Ditt smeknamn, flagga, nivå, ram, poäng och speldagar visas för de andra spelarna i din grupp och på topplistorna. Dagliga räkningar raderas efter 3 dagar och puffar efter 2; veckohistoriken finns kvar så länge du har ett konto och raderas med det. Den här enheten minns placeringarna i din grupp som du såg senast (gl-lb-seen) och omgångar som väntar på att skickas (gl-league-q).",
          "Anonym användningsstatistik: varje dag räknar vi hur många gånger sidor öppnas och spel startas och avslutas, fördelat på språk och typ av enhet (mobil, surfplatta eller dator). Statistiken är inte kopplad till dig, din enhet eller din IP-adress. För att kunna skilja besökare från sidvisningar får varje besök också en daglig besökskod: en enkelriktad kod som skapas av din IP-adress och webbläsartyp blandat med en slumpmässig nyckel som byts varje dag och sedan raderas. Vi sparar aldrig IP-adressen. Koden kan inte spåras tillbaka till dig, är olika varje dag och raderas efter 35 dagar.",
          "Besöks- och spelaktivitet: under ett besök sparar vi vilka spel du öppnar, startar, spelar klart eller lämnar, hur länge du spelar aktivt (bara medan sidan är öppen och du använder den) och om du delar ett spel, bjuder in någon eller ber om returmatch, tillsammans med landskod, typ av enhet, språk och varifrån du kom (till exempel en sökmotor, appen som öppnade länken eller länkens kampanjtaggar) och sidan du kom in på. Om du har ett konto eller en gästprofil kopplas detta till den, så att vårt team kan se en spelares aktivitet. För att räkna återkommande besökare sätter vi en cookie, gl_v, med en slumpmässig kod. Den skickas bara till vår räkneadress, gäller i 13 månader och förnyas när du kommer tillbaka. Där lagen kräver samtycke (EU/EES, Storbritannien, Schweiz, Turkiet och Brasilien) sätts den först när du godkänner i cookiemeddelandet, och aldrig om din webbläsare skickar signalen Global Privacy Control; om du senare tackar nej raderas den vid ditt nästa besök. För att hålla bottar utanför kontrollerar vi också om ett besök kommer från ett datacenters nätverk. Uppgifterna raderas efter 13 månader. Vi räknar också när en sponsors logotyp eller knapp visas eller trycks på, och när en sponsrad belöning tjänas in eller används, så att vi kan ge sponsorer totalsiffror; sponsorer får aldrig veta vem du är. För varje spelomgång räknar vi också hur många gånger du trycker på skärmen eller en tangent i spelet, och noterar om du gick medan startskärmen fortfarande visades, så att vi ser var ett spel tappar spelare. När vi lägger upp en avisering (i klockan under Jag eller som ett kort i sidans hörn) räknar vi när den visas, stängs eller när dess knapp trycks. Din webbläsare kommer ihåg vilka aviseringar du har sett och stängt (gl-notice-seen, gl-notice-closed, gl-notice-shown), och har du ett konto sparas de du stängt med dina framsteg så att de förblir stängda på dina andra enheter. När du delar eller öppnar en inbjudningslänk, skapar eller sätter dig vid ett onlinebord eller kör en snabbmatch sparar vi också bordets korta kod och om du fick en plats (och om inte, varför: till exempel var bordet fullt eller svarade inte vår server), så att vårt team ser vilka inbjudningar som fungerar och vem som spelade med vem. Vi noterar också din enhets tidszon (till exempel UTC+3), så att vårt team ser speltiderna i din egen tid. I vissa spel noterar vi också hur långt en runda kom (till exempel vilken fråga, vilket kort eller lås du nådde), så att vi ser var folk slutar. Vi registrerar också vilka sidor du öppnar under ett besök (till exempel en guide, ett spel eller en kategorisida), i vilken ordning och hur länge du är aktiv på varje sida, så att vi ser vilka sidor folk läser och om de sedan börjar spela. Dessa sidregistreringar raderas efter 100 dagar.",
          "Felrapporter: om något går sönder på en sida skickar den oss felmeddelandet, sidan och spelet, sajtens version och en kort beskrivning av enheten (som \"iOS, Safari, telefon\"), så att vi kan rätta det. Inget som identifierar dig följer med, och rapporterna raderas efter 30 dagar.",
          "Säkerhetsloggar: för att hindra att någon gissar lösenord eller översvämmar sajten sparar vi under kort tid den IP-adress som används vid inloggning, registrering och försök att skapa gäster. De här loggarna raderas efter 24 timmar.",
        ],
      },
      {
        heading: "Logga in med Google, Discord eller e-post",
        body: [
          "Du kan registrera dig eller logga in med Google eller Discord i stället för ett lösenord. Då får vi från dem numret på ditt konto där, namnet du använder där och din e-postadress (från Discord bara om Discord har kontrollerat den). Vi använder dem bara för att logga in dig, visa namnet första gången och för att ”Glömt lösenordet?” ska nå dig. Vi publicerar aldrig något åt dig och får aldrig dina kontakter eller ditt lösenord. Du kan ta bort Google eller Discord under Jag › Inställningar › Sätt att logga in (så länge ett sätt finns kvar); tar du bort ditt konto försvinner allt.",
          "Lägger du själv till en e-postadress skickar vi ett mejl med en länk för att bekräfta den; länken fungerar i 24 timmar. När du använder ”Glömt lösenordet?” skickar vi en länk till kontots e-post så att du själv väljer ett nytt lösenord; den fungerar en gång, i 30 minuter. Vi skickar inga andra mejl och lägger aldrig till dig i någon e-postlista. Mejlen skickas via Cloudflares e-posttjänst.",
        ],
      },
      {
        heading: "Chatt vid privata bord",
        body: [
          "Vid bord som öppnas med en väns länk kan spelare med konto som har spelat klart 3 onlinespel skriva meddelanden; vid snabbmatchningsbord finns bara färdiga emotes. Chatten är för dig som är 13 år eller äldre.",
          "Varje skrivet meddelande sparas med ditt spelar-id, ditt användarnamn, bordets kod, spelet och tiden, även meddelanden som vårt automatiska filter stoppade (de visas aldrig för någon). Vi sparar dem i 30 dagar så att vi kan granska anmälningar och skydda spelarna, och raderar dem sedan. Om en spelare anmäls, varnas, tystas eller stängs av sparas spelarens meddelanden med det ärendet i upp till 1 år.",
          "Om någon anmäler en spelare sparas en kopia av bordets senaste meddelanden med anmälan. Anmälningar, tystningar och avstängningar, och överklaganden du skickar, sparas i 1 år som underlag för hur vi hanterade dem och kan lämnas till myndigheter om lagen kräver det. Att dölja någons meddelanden ändrar bara din egen skärm och sparas inte.",
          "För att avstängda spelare inte bara ska kunna skapa ett nytt konto sparar vi också ett kodat fingeravtryck av nätverket du skriver från: en envägs-hash med nyckel av din IP-adress (själva adressen sparas aldrig). Det raderas efter 30 dagar. Om ett konto stängs av sparas fingeravtrycken av dess nätverk så länge avstängningen pågår, högst 30 dagar, och ett nytt konto som skapats efter avstängningen och skriver från något av dem hålls kvar tills vi har tittat. Konton som skapades före avstängningen påverkas aldrig.",
          "Filtret och de automatiska tystningarna körs på våra servrar; en person i vårt team granskar anmälningar och överklaganden. Du kan överklaga en tystning eller avstängning en gång från chatten.",
        ],
      },
      {
        heading: "Vänner, utmaningar och aviseringar",
        body: [
          "Innan du chattar eller lägger till vänner frågar vi vilket år du är född. Vi sparar bara om du är 13 eller äldre, aldrig året: på ditt konto och på den här enheten (gl-age). Under 13 betyder ingen chatt och inga vänner; alla spel, även online, fungerar som vanligt. För att skydda barn under 13 kontrolleras chattrader automatiskt om någon säger att de är under 13, och spelare kan anmäla någon som verkar vara under 13. Vårt team kan då titta på kontots chatt, spel och vilka det spelar med, och kan sätta kontot som under 13 eller ställa åldersfrågan igen.",
          "Med ett konto kan du lägga till vänner. Vi sparar dina vänner, vänförfrågningar (raderas efter 60 dagar utan svar), spelare du blockerar och vilket konto du spelade online med och när (raderas efter 90 dagar; används för ”ni har spelat tillsammans” och för vem som får skicka förfrågningar). Dina integritetsval (vem som får skicka förfrågningar, utmana dig och se dig online) sparas på ditt konto. Allt börjar privat och allt raderas med ditt konto.",
          "Öppna utmaningar du lägger upp ligger på vår bordsserver i högst 10 minuter med ditt spelarnamn, din nivå och spelet; inget annat sparas. Vänner ser att du är online bara medan GameLake är öppet i en av dina flikar, och bara om du tillåter det. Vid ett onlinebord ser de andra spelarna en liten flagga för landet din anslutning kommer från; bordet glömmer den när det stängs.",
          "När vänner kan se att du är online ser de också vilken spelsida du är på (\"Spelar Schack\"); inget sparas när du stänger den. För ett spel mellan två konton sparar vi hur många gånger var och en av er har vunnit mot den andra i det spelet (raderas efter ett år), så att Vänner kan visa \"du leder 2–1 mot henne\".",
          "Om du slår på aviseringar sparar vi webbläsarens push-adress, språk och tidszon och, när du är inloggad, ditt konto, så att en väns utmaning eller ett besked om att någon antog din når dig. Varje push är tom; din enhet ber oss om texten, som vi sparar i 30 dagar i din inkorg på Jag. Vi skickar inga mellan 23 och 8 din tid. Stäng av dem när du vill under Profil › Inställningar.",
          "Under Jag › Inställningar väljer du vilka aviseringar som kommer: dagliga pussel, sviten tar snart slut (kl. 20, utifrån dina sparade framsteg: senaste dag med dagligt pussel, svit och sköldar), utmaningar och returmatcher samt nya belöningar (som förra veckans krona). Valen sparar vi med din push-adress och på den här enheten (gl-push-off). Med ett konto hamnar utmaningar, en svit som tar slut och kronor även i din inkorg på Jag när aviseringarna är avstängda; den här enheten minns vad du läst eller tagit bort där och vilka belöningar den sett låsas upp (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). Dina framsteg sparar också några siffror per månad (spelade spel, ditt favoritspel, din längsta svit av dagliga, din bästa veckoplacering och nya märken) för månadens summering på Jag; bilden till den skapas på din enhet och går ingenstans om du inte delar eller sparar den. Den här enheten minns när du senast öppnade Jag och din veckoplacering (gl-me-seen, gl-me-rank0), för kortet ”Medan du var borta” och placeringarna du klättrat den här veckan. När spelaren precis ovanför dig på veckans topplista slår ett av dina rekord visar Profil och inkorgen det, utifrån poäng som redan finns på topplistorna; den här enheten kommer ihåg när den först visade det (gl-rival-seen).",
        ],
      },
      {
        heading: "Om du skickar in ett spel",
        body: [
          "När du skickar in ett spel via sidan ”För utvecklare” sparar vi ditt namn eller studions namn, din e-postadress, spelets titel, beskrivning, kategori och språk, länkarna du anger, sidans språk och när du skickade in det. Vi använder det bara för att granska spelet och svara dig om det, med ditt samtycke. Vi lägger inte till dig i någon e-postlista.",
          "Vi sparar inskickade spel i upp till 12 månader efter att vi har granskat klart dem, eller längre för spel som vi publicerar (så att vi kan ange dig som upphovsperson). Skriv till hello@gamelake.com så raderar vi dina uppgifter tidigare. För att stoppa skräppost sparas den IP-adress som användes för att skicka formuläret i våra säkerhetsloggar i upp till 24 timmar.",
          "Inbäddade spel: när ett GameLake-spel är inbäddat på en annan webbplats räknar vi hur många gånger det laddas per dag och per webbplats (bara webbplatsens domännamn), och hur många olika personer som såg det den dagen, med samma dagliga besökskod. Inbäddade spel skapar ingen spelarprofil och skickar inga poäng. Framstegen stannar i webbläsaren.",
        ],
      },
      {
        heading: "Om du mejlar oss",
        body: [
          "När du skriver till hello@gamelake.com sparar vi ditt meddelande, din e-postadress och ditt namn så som ditt mejlprogram skickar dem, eventuella bilagor och våra svar i vår egen brevlåda hos Cloudflare (som också levererar mejlen vi skickar). Vi använder dem bara för att svara dig och lägger aldrig till dig på någon e-postlista. Vi sparar en konversation i upp till 2 år efter det senaste meddelandet; meddelanden som vi raderar eller markerar som skräppost tas bort efter 30 dagar. Be oss så raderar vi dina tidigare.",
        ],
      },
      {
        heading: "Om du stöder GameLake på Patreon",
        onlyWhen: "support",
        body: [
          "Om du väljer att stödja GameLake på Patreon sköter Patreon betalningarna enligt sin egen integritetspolicy; vi ser aldrig ditt kort eller dina bankuppgifter. När du kopplar Patreon till ditt GameLake-konto berättar Patreon bara ditt Patreon-kontonummer, om du stöder GameLake och hur mycket i månaden. Det sparar vi med ditt konto för att slå på eller av dina förmåner och ditt supportermärke, och Patreon meddelar oss när något ändras. Ditt GameLake-namn kan synas på supporterväggen (aldrig beloppet); du kan dölja det eller koppla bort Patreon under Jag › Inställningar, och det raderas med ditt konto.",
        ],
      },
      {
        heading: "Varför vi använder uppgifterna",
        body: [
          "Vi använder uppgifterna bara för att driva spelen, spara dina framsteg, visa topplistor, hålla sajten säker och förstå vilka spel folk gillar. Vår rättsliga grund är att tillhandahålla den tjänst du ber om och vårt berättigade intresse av att hålla den säker och förbättra den.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "GameLake använder inga cookies för att du ska kunna spela. Vi sätter en säkerhetscookie för sajtens administratörer. Vi använder också Google Analytics (Google Ireland Limited och Google LLC), som sätter cookies med namnen _ga och _ga_ följt av en kod. De gäller i upp till 2 år och hjälper oss att se vilka sidor och spel folk använder, med anonymiserad IP-adress. Där lagen kräver ditt samtycke (EU/EES, Storbritannien, Schweiz, Turkiet och Brasilien) frågar vi en gång med en liten ruta, och inget från Google laddas om du inte godkänner. ”Neka” fungerar lika bra som ”Godkänn”. På andra håll, bland annat i USA, körs Google Analytics om du inte väljer bort det. Överallt kan du ändra ditt val när som helst med ”Cookieinställningar” i sidfoten (om du nekar raderas cookiesen), och vi respekterar signalen Global Privacy Control från din webbläsare. I EU/EES, Storbritannien och Schweiz kan den här rutan vara Googles samtyckesmeddelande, som också frågar om annonserna i våra guider (se \"Annonser i guider\"). Vår egen besöksräknare sätter också en cookie, gl_v (en slumpmässig kod för att räkna återkommande besökare, 13 månader), med samma regler för samtycke. Vårt meddelande har också \"Fler alternativ\", där du kan tillåta analys och personanpassade annonser var för sig; med personanpassade annonser avstängda använder annonserna på GameLake inga cookies för att profilera dig.",
        ],
      },
      {
        heading: "Annonser i guider",
        body: [
          "Våra strategiguider kan visa annonser från Google AdSense (Google Ireland Limited och Google LLC). Själva spelen och startsidan visar aldrig reklam. Spelsidor kan visa annonser runt spelet (bredvid, under raden med spel och bredvid guiden), aldrig i spelet; allt det här avsnittet säger om guidesidor gäller även dem. I guiderna kan Google och dess annonspartner använda kakor och liknande tekniker för att visa annonser, begränsa hur ofta du ser dem, mäta dem och förhindra bedrägerier, och om du tillåter det välja annonser efter dina intressen. Google är självständigt personuppgiftsansvarigt för detta; hur Google använder uppgifter kan du läsa på [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).",
          "I EU/EES, Storbritannien och Schweiz ber vi om ditt samtycke med Googles meddelande, som listar ändamålen och annonspartnerna; du kan godkänna, avvisa eller välja, och ändra dig när som helst via \"Cookie-inställningar\" längst ner på sidan. Om du avvisar kan guiderna fortfarande visa enkla annonser som inte använder kakor för att skapa en profil av dig. I USA kan du stänga av anpassade annonser via integritetslänken som Google visar i guiderna, eller när som helst på [myadcenter.google.com](https://myadcenter.google.com).",
          "Tredjepartsleverantörer, däribland Google, använder kakor för att visa annonser utifrån dina tidigare besök på GameLake eller andra webbplatser. Googles annonskakor gör att Google och dess partner kan visa dig annonser utifrån dina besök på GameLake och/eller andra webbplatser. Du kan stänga av anpassade annonser i Googles [annonsinställningar](https://adssettings.google.com) och stänga av vissa tredjepartsleverantörers kakor för anpassade annonser på [aboutads.info](https://www.aboutads.info/choices/) (i Europa [youronlinechoices.eu](https://www.youronlinechoices.eu)).",
        ],
      },
      {
        heading: "Vilka andra som behandlar uppgifter",
        body: [
          "Sajten hostas av Cloudflare, som levererar sidorna och lagrar databasen. Precis som alla webbhotell behandlar Cloudflare din IP-adress för att leverera sajten och skydda den mot attacker. Om du godkänner analyscookies får även Google (Google Analytics) dina sidvisningar och en anonymiserad IP-adress, och fungerar som vårt personuppgiftsbiträde. Uppgifter kan föras över till länder utanför ditt eget enligt Googles standardskydd. Enligt samma val räknar Ahrefs (Ahrefs Pte. Ltd., Singapore) sidvisningar åt oss med Ahrefs Web Analytics: det sätter inga cookies och sparar inget på din enhet, tar emot sidans adress, var du kom ifrån och din IP-adress (bara för att avgöra ditt land, sparas inte), och fungerar som vårt personuppgiftsbiträde. I övrigt delar vi inte dina uppgifter med någon annan.",
          "I guiderna får Google (AdSense) och annonspartnerna i Googles samtyckesmeddelande uppgifter som din IP-adress och information om din enhet för att visa och mäta annonser, enligt \"Annonser i guider\".",
        ],
      },
      {
        heading: "Hur länge vi sparar uppgifterna",
        body: [
          "Vi sparar din profil, ditt konto och dina poäng tills du raderar dem. Gästspelare som inte har spelat på mycket länge kan tas bort. Säkerhetsloggar raderas efter 24 timmar.",
        ],
      },
      {
        heading: "Dina val och rättigheter",
        body: [
          "Du kan när som helst byta smeknamn, logga ut eller radera ditt konto och alla dina poäng på sidan ”Mina spel”. Beroende på var du bor kan du också ha rätt att få tillgång till, rätta, exportera eller radera dina uppgifter, eller att invända mot hur de används. Skriv till hello@gamelake.com så hjälper vi dig. Du kan också lämna klagomål till din lokala dataskyddsmyndighet.",
        ],
      },
      {
        heading: "Barn",
        body: [
          "GameLake är en sajt för alla och vem som helst kan spela som gäst. Vi samlar inte medvetet in personuppgifter från barn under 13 år utöver det som krävs för att driva spelen. Om du tror att ett barn har skapat ett konto, kontakta oss så raderar vi det.",
        ],
      },
      {
        heading: "Ändringar",
        body: ["Om vi ändrar hur vi hanterar uppgifter uppdaterar vi den här sidan och datumet högst upp."],
      },
    ],
  },
  terms: {
    title: "Användarvillkor",
    description: "De enkla reglerna för GameLake: konton och smeknamn, fair play, vårt innehåll, inbäddning av våra spel, spelinskick och ändringar.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "Så använder du GameLake",
        body: [
          "GameLake är gratis att använda för personlig underhållning. När du spelar godkänner du de här villkoren. Om du inte håller med ber vi dig att inte använda sajten.",
        ],
      },
      {
        heading: "Konton och smeknamn",
        body: [
          "Håll ditt lösenord för dig själv. Du ansvarar för det som händer på ditt konto. Smeknamn visas offentligt på topplistorna, så använd inga namn som är kränkande, utger sig för att vara någon annan eller innehåller personuppgifter. Vi kan ändra ett smeknamn eller ta bort ett konto som bryter mot de här reglerna.",
        ],
      },
      {
        heading: "Spela schysst",
        body: [
          "Fuska inte, använd inte bottar eller skript, skicka inte in falska poäng och försök inte förstöra, överbelasta eller få obehörig åtkomst till sajten. Vi kan ta bort poäng och stänga av spelare som gör det.",
        ],
      },
      {
        heading: "Chatt",
        body: [
          "Var snäll. Inga förolämpningar, inget hat, inget sexuellt prat, inga hot, ingen spam eller reklam, och fråga aldrig efter eller dela personuppgifter (riktiga namn, adresser, telefonnummer, sociala medier eller andra appar). Försök inte ta dig runt filtret.",
          "Meddelanden som bryter mot reglerna stoppas automatiskt, och upprepar du dem blir du tystad: 2 på 10 minuter i en timme, ett tredje samma dag i 24 timmar. Anmälningar från 2 personer tystar dig tills vi har tittat. Vi kan varna, tysta eller stänga av vem som helst från chatten, eller stänga kontot; 3 bekräftade varningar eller tystningar på ett år ger 7 dagars avstängning från chatten. Du kan överklaga en gång från chatten. Det är inte tillåtet att skapa ett nytt konto för att komma runt en avstängning: nya konton som chattar från en avstängd spelares nätverk hålls kvar tills vi har tittat.",
        ],
      },
      {
        heading: "Vårt innehåll",
        body: [
          "Spelen, illustrationerna, karaktärerna (inklusive Hops), texterna och koden på GameLake tillhör GameLake. Du får gärna dela länkar och skärmdumpar, men kopiera eller publicera inte spelen eller illustrationerna på nytt.",
        ],
      },
      {
        heading: "Bädda in våra spel",
        body: [
          "Du får bädda in GameLakes egna spel på din webbplats gratis, med koden från knappen Bädda in eller sidan För utvecklare. Låt ramen, GameLake-listen och länken med namnuppgift vara som de är: beskär, täck över, lägg inget ovanpå och göm dem inte, presentera inte spelen som dina egna och bädda inte in dem på sajter med olagligt, vuxet, hatfullt eller spelrelaterat innehåll (spel om pengar). Inbäddning ger dig inga andra rättigheter till spelen än att visa dem på det här sättet. Vi kan stänga av inbäddning för sajter som bryter mot reglerna (spelet ersätts då av en länk för att spela det på GameLake) och vi kan ändra eller ta bort spel när som helst.",
        ],
      },
      {
        heading: "Spelinskick",
        body: [
          "Om du skickar in ett spel till oss behåller du upphovsrätten. Du ger GameLake en kostnadsfri, icke-exklusiv licens över hela världen att lagra, anpassa, översätta och visa spelet med GameLakes varumärke, även i inbäddningar på andra sajter, och du intygar att du har rättigheterna till allt som ingår i det. I gengäld anger vi ditt namn och en länk på spelets sida och i våra medverkande. Vi betalar inte för inskickade spel och är inte skyldiga att publicera något spel. Vi granskar och bygger om godkända spel själva. Inskickad kod körs aldrig ogranskad på GameLake.",
        ],
      },
      {
        heading: "Inga garantier",
        body: [
          "Vi gör vårt bästa för att GameLake ska fungera smidigt, men sajten tillhandahålls i befintligt skick, utan garantier. Framsteg som bara sparas på din enhet kan gå förlorade om webbläsarens data rensas. I den utsträckning lagen tillåter ansvarar GameLake inte för förluster som uppstår av att du använder sajten.",
        ],
      },
      {
        heading: "Ändringar",
        body: [
          "Vi kan uppdatera spelen och de här villkoren då och då. Datumet högst upp visar den senaste versionen. Frågor? Skriv till hello@gamelake.com.",
        ],
      },
    ],
  },
};

export default sv;
