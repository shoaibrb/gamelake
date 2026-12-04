import type { LegalSet } from "./types";

const nl: LegalSet = {
  updatedLabel: "Laatst bijgewerkt",
  about: {
    title: "Over GameLake",
    description: "GameLake is een gratis site met browsergames: {games} spellen om alleen, online met vrienden of op één apparaat te spelen, in 12 talen.",
    sections: [
      {
        heading: "Wat GameLake is",
        body: [
          "GameLake is een gratis spellensite die in je browser draait op telefoon, tablet of computer. Er zijn {games} spellen, allemaal door ons gemaakt, elk met een eigen look en geluid.",
          "Categorieën: kaartspellen, bordspellen, puzzelspellen, woordspellen, arcade, io-spellen en idle-spellen, plus spellen voor stellen en feestjes.",
        ],
      },
      {
        heading: "Samen spelen",
        body: [
          "{online} spellen kun je online spelen. Stuur een vriend een link of een code van zes letters, plaats een open uitdaging of speel samen op één apparaat. Komt er niemand, dan neemt Hops de lege plek.",
          "Met een account voeg je vrienden toe, zie je wie online is en chat je aan privétafels (13+).",
        ],
      },
      {
        heading: "Elke dag iets nieuws",
        body: [
          "{daily} spellen hebben een dagelijkse puzzel, die dag voor iedereen hetzelfde. Hou je reeks vast, stijg in level, verdien beloningen en klim in de ranglijsten.",
        ],
      },
      {
        heading: "Twaalf talen",
        body: [
          "Engels, Spaans, Portugees, Turks, Frans, Duits, Pools, Italiaans, Nederlands, Zweeds, Japans en Koreaans. Woordspellen gebruiken echte woordenlijsten per taal: een Nederlandse kruiswoordpuzzel is echt Nederlands.",
        ],
      },
      {
        heading: "Eerlijk van opzet",
        body: [
          "Vaardigheid beslist. Puzzels, kaarten en levels komen alleen uit de regels van het spel, nooit uit hoe je speelt: niets is zo afgesteld dat je verliest. Vast? Tik op Hops voor Leer het me: hij laat de volgende zet zien en waarom.",
          "Advertenties verschijnen nooit in een spel of op de homepage. Uitlegpagina's en spelpagina's kunnen advertenties van Google rond de inhoud tonen.",
        ],
      },
      {
        heading: "Speel zoals jij wilt",
        body: [
          "Speel als gast zonder iets in te vullen. Een account vraagt alleen een gebruikersnaam en wachtwoord, geen e-mail, en bewaart je voortgang op al je apparaten. Elk spel kun je opslaan om offline te spelen.",
        ],
      },
      {
        heading: "Wie GameLake runt",
        id: "contact",
        body: [
          "GameLake is onafhankelijk en maakt zijn eigen spellen. Ideeën, bugs of vragen: [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Open-source-vermeldingen",
        body: [
          "Woordenlijsten gebruiken gegevens van wordfreq door Robyn Speer en bijdragers (CC BY-SA 4.0). De partij-analyse bij Schaken gebruikt [Stockfish](https://stockfishchess.org) (GNU GPL v3; [licentie en broncode](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacybeleid",
    description: "Wat GameLake opslaat op je apparaat en onze servers, waarom, hoe lang we het bewaren, je keuzes en rechten, en hoe je alles verwijdert.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "De korte versie",
        body: [
          "GameLake verzamelt zo weinig mogelijk. Je hoeft ons je naam of e-mailadres niet te geven om te spelen. We verkopen je gegevens niet en je kunt je account en scores op elk moment verwijderen. Advertenties verschijnen nooit in een spel; uitlegpagina's en spelpagina's kunnen advertenties van Google rond de inhoud tonen, die alleen cookies gebruiken met je toestemming waar de wet dat vereist.",
        ],
      },
      {
        heading: "Wie er achter GameLake zit",
        body: ["GameLake (gamelake.com) is verantwoordelijk voor de gegevens die hier worden beschreven. Contact: hello@gamelake.com."],
      },
      {
        heading: "Wat er op je apparaat wordt opgeslagen",
        body: [
          "Om de spellen te laten werken, bewaren we een paar dingen in de lokale opslag van je browser: je voortgang en opgeslagen spellen, instellingen zoals geluid, je level, XP en de beloningen die je gebruikt, en, zodra je een spel hebt uitgespeeld, een willekeurige sessiesleutel die dit apparaat koppelt aan je gastspeler of account.",
          "Zolang een tabblad open is, bewaart het ook een korte markering van de nieuwste gegevens die het van onze database heeft gekregen, zodat de pagina's die je daarna opent je nieuwste scores en instellingen tonen. Er staat niets over jou in en hij verdwijnt als je het tabblad sluit.",
          "Dit blijft op je apparaat. Je kunt het op elk moment verwijderen door de gegevens van deze site in je browser te wissen.",
        ],
      },
      {
        heading: "Wat er op onze servers wordt opgeslagen",
        body: [
          "Spelersprofiel: een willekeurig speler-ID, je bijnaam (een willekeurige zoals “Ripple902” tot je die aanpast), je level, de beloningen die je gebruikt en je voortgang, zodat alles op een ander apparaat kan worden hersteld. We bewaren ook een bij benadering bepaald land (een code van twee letters van Cloudflare, nooit je IP-adres of woonplaats), dat ons team naast je profiel te zien krijgt.",
          "Account (alleen als je er een aanmaakt): je gebruikersnaam en een veilig gehasht wachtwoord. We slaan je wachtwoord zelf nooit op en een e-mailadres alleen als je er een toevoegt of inlogt met Google of Discord (zie hieronder). Kom je niet meer in je account, dan kan ons team een eenmalige link maken (werkt één keer, 24 uur lang) waarmee je een nieuw wachtwoord kiest; wij zien het nooit. Wijzigingen die ons team in een account maakt, zoals een gecorrigeerde score of een gegeven beloning, houden we bij tot het account wordt verwijderd. Sommige spellen bewaren ook een kopie van je opgeslagen spel bij je account, zodat je op een ander apparaat verder kunt spelen (voorlopig: Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). Die wordt bij elk spel vervangen en samen met je account verwijderd.",
          "Scores: het spel, de modus, je score, of je hebt gewonnen en wanneer je speelde, zodat ranglijsten en je geschiedenis werken. Je bijnaam, level, lijst en titel zijn openbaar zichtbaar op ranglijsten.",
          "Competities (met een account): elke uitgespeelde ronde levert op onze server competitiepunten op, op basis van het spel, de modus, of je won en de dag; online spellen voegt de tafelserver toe. We bewaren per week je punten, competitie en groep, op welke dagen je speelde, hoe elke week eindigde (plek en of je promoveerde of degradeerde), competitieprijzen, in welke spellen je punten haalde en porren tussen vrienden (één per dag). Je bijnaam, vlag, level, rand, punten en speeldagen zijn zichtbaar voor de andere spelers in je groep en op de ranglijsten. Dagtellingen worden na 3 dagen gewist en porren na 2; de weekgeschiedenis blijft zolang je een account hebt en wordt ermee gewist. Dit apparaat onthoudt de plekken in je groep die je het laatst zag (gl-lb-seen) en rondes die nog verstuurd moeten worden (gl-league-q).",
          "Anonieme gebruikscijfers: elke dag tellen we hoe vaak pagina’s worden geopend en spellen worden gestart en afgerond, per taal en type apparaat (telefoon, tablet of computer). Deze cijfers zijn niet gekoppeld aan jou, je apparaat of je IP-adres. Om bezoekers van paginaweergaven te kunnen onderscheiden, krijgt elk bezoek ook een dagelijkse bezoekerscode: een eenrichtingscode die is gemaakt van je IP-adres en browsertype, gemengd met een willekeurige sleutel die elke dag verandert en daarna wordt verwijderd. We slaan het IP-adres nooit op; de code is niet naar jou terug te herleiden, is elke dag anders en wordt na 35 dagen verwijderd.",
          "Bezoek- en spelactiviteit: tijdens een bezoek houden we bij welke spellen je opent, start, uitspeelt of verlaat, hoe lang je actief speelt (alleen terwijl de pagina open is en je hem gebruikt) en of je een spel deelt, iemand uitnodigt of om een revanche vraagt, samen met je landcode, het soort apparaat, de taal en waar je vandaan kwam (bijvoorbeeld een zoekmachine, de app die de link opende of de campagnelabels van een link) en de pagina waarop je binnenkwam. Heb je een account of een gastprofiel, dan wordt dit daaraan gekoppeld, zodat ons team de activiteit van een speler kan zien. Om terugkerende bezoekers te tellen zetten we een cookie, gl_v, met een willekeurige code. Die wordt alleen naar ons teladres gestuurd, blijft 13 maanden en wordt vernieuwd als je terugkomt. Waar de wet toestemming vraagt (EU/EER, het VK, Zwitserland, Turkije en Brazilië) wordt die pas gezet nadat je in de cookiemelding akkoord geeft, en nooit als je browser het signaal Global Privacy Control stuurt; weiger je later, dan wordt hij bij je volgende bezoek verwijderd. Om bots buiten te houden kijken we ook of een bezoek uit het netwerk van een datacenter komt. Deze gegevens worden na 13 maanden verwijderd. We tellen ook wanneer het logo of de knop van een sponsor wordt getoond of aangetikt, en wanneer een gesponsorde beloning wordt verdiend of gedragen, om sponsors totalen te geven; sponsors weten nooit wie je bent. Per spelronde tellen we ook hoe vaak je in het spel tikt of een toets indrukt, en noteren we of je wegging terwijl het startscherm nog open stond, zodat we zien waar een spel mensen kwijtraakt. Als we een melding plaatsen (in de bel bij Ik of als kaart in de hoek van de pagina), tellen we wanneer die wordt getoond, gesloten of op de knop wordt getikt. Je browser onthoudt welke meldingen je hebt gezien en gesloten (gl-notice-seen, gl-notice-closed, gl-notice-shown) en als je een account hebt, worden de gesloten meldingen bij je voortgang bewaard, zodat ze ook op je andere apparaten gesloten blijven. Als je een uitnodigingslink deelt of opent, een online tafel maakt of erbij gaat zitten, of een snel potje speelt, bewaren we ook de korte code van die tafel en of je een plek kreeg (en zo niet, waarom: bijvoorbeeld de tafel was vol of onze server gaf geen antwoord), zodat ons team ziet welke uitnodigingen werken en wie met wie speelde. We noteren ook de tijdzone van je apparaat (bijvoorbeeld UTC+3), zodat ons team speeltijden in jouw eigen tijd ziet. Bij sommige spellen noteren we ook hoe ver een ronde kwam (bijvoorbeeld welke vraag, kaart of welk slot je bereikte), zodat we zien waar mensen stoppen. We houden ook bij welke pagina's je tijdens een bezoek opent (bijvoorbeeld een uitleg, een spel of een categoriepagina), in welke volgorde en hoe lang je op elke pagina actief bent, zodat we zien welke pagina's mensen lezen en of ze daarna gaan spelen. Deze paginagegevens worden na 100 dagen verwijderd.",
          "Foutmeldingen: als er iets misgaat op een pagina, stuurt die ons de foutmelding, de pagina en het spel, de versie van de site en een korte beschrijving van het apparaat (zoals \"iOS, Safari, telefoon\"), zodat we het kunnen oplossen. Er zit niets in dat jou identificeert, en meldingen worden na 30 dagen verwijderd.",
          "Beveiligingsgegevens: om te voorkomen dat mensen wachtwoorden proberen te raden of de site overspoelen, leggen we kort het IP-adres vast dat is gebruikt bij pogingen om in te loggen, een account aan te maken of een gast aan te maken. Deze gegevens worden na 24 uur verwijderd.",
        ],
      },
      {
        heading: "Inloggen met Google, Discord of e-mail",
        body: [
          "Je kunt je aanmelden of inloggen met Google of Discord in plaats van een wachtwoord. We krijgen dan van hen het nummer van je account daar, de naam die je daar gebruikt en je e-mailadres (van Discord alleen als Discord het heeft gecontroleerd). We gebruiken die alleen om je in te loggen, om de naam de eerste keer te tonen en zodat ‘Wachtwoord vergeten?’ je kan bereiken. We plaatsen nooit iets namens jou en krijgen nooit je contacten of wachtwoord. Je kunt Google of Discord loskoppelen bij Ik › Instellingen › Manieren om in te loggen (zolang er één manier overblijft); als je je account verwijdert, gaat alles weg.",
          "Voeg je zelf een e-mailadres toe, dan sturen we één mail met een link om het te bevestigen; de link werkt 24 uur. Gebruik je ‘Wachtwoord vergeten?’, dan sturen we een link naar het e-mailadres van je account, zodat je zelf een nieuw wachtwoord kiest; hij werkt één keer, 30 minuten lang. We sturen geen andere mails en zetten je op geen enkele mailinglijst. De mails gaan via de e-maildienst van Cloudflare.",
        ],
      },
      {
        heading: "Chatten aan privétafels",
        body: [
          "Aan tafels die je opent met de link van een vriend kunnen spelers met een account die 3 online spellen hebben uitgespeeld berichten typen; aan snel-spelen-tafels zijn er alleen vaste emotes. De chat is voor 13 jaar en ouder.",
          "Elk getypt bericht bewaren we met je speler-ID, gebruikersnaam, de tafelcode, het spel en het tijdstip, ook berichten die ons automatische filter tegenhield (die ziet niemand). We bewaren ze 30 dagen om meldingen te kunnen bekijken en spelers te beschermen, en verwijderen ze daarna. Wordt een speler gemeld, gewaarschuwd, gedempt of geblokkeerd, dan bewaren we zijn berichten bij die zaak tot 1 jaar.",
          "Als iemand een speler meldt, bewaart de melding een kopie van de laatste berichten aan de tafel. Meldingen, dempingen en blokkades, en een bezwaar dat je stuurt, bewaren we 1 jaar als verslag van hoe we ze hebben afgehandeld; als de wet dat eist, kunnen ze met de autoriteiten worden gedeeld. Iemands berichten verbergen verandert alleen je eigen scherm en wordt niet bewaard.",
          "Zodat geblokkeerde spelers niet gewoon een nieuw account kunnen maken, bewaren we ook een gecodeerde vingerafdruk van het netwerk waarvandaan je typt: een onomkeerbare hash met een sleutel van je IP-adres (het adres zelf bewaren we nooit). Die wordt na 30 dagen verwijderd. Wordt een account geblokkeerd, dan bewaren we de vingerafdrukken van zijn netwerken zolang de blokkade duurt, hooguit 30 dagen, en een nieuw account dat na de blokkade is gemaakt en vanaf een daarvan typt, wordt vastgehouden tot wij ernaar hebben gekeken. Accounts van vóór de blokkade merken er nooit iets van.",
          "Het filter en de automatische dempingen draaien op onze servers; een mens uit ons team bekijkt meldingen en bezwaren. Je kunt één keer vanuit de chat bezwaar maken tegen een demping of blokkade.",
        ],
      },
      {
        heading: "Vrienden, uitdagingen en meldingen",
        body: [
          "Voordat je chat of vrienden toevoegt, vragen we je geboortejaar. We bewaren alleen of je 13 of ouder bent, nooit het jaar: in je account en op dit apparaat (gl-age). Jonger dan 13 betekent geen chat en geen vrienden; alle spellen, ook online, blijven werken. Om kinderen onder de 13 te beschermen, worden chatberichten automatisch gecontroleerd op iemand die zegt jonger dan 13 te zijn, en spelers kunnen iemand melden die jonger dan 13 lijkt. Ons team kan dan de chat, de spellen en de medespelers van dat account bekijken, en het account op jonger dan 13 zetten of de leeftijdsvraag opnieuw stellen.",
          "Met een account kun je vrienden toevoegen. We bewaren je vrienden, vriendschapsverzoeken (na 60 dagen zonder antwoord gewist), de spelers die je blokkeert en met welk account je wanneer online speelde (na 90 dagen gewist; voor „jullie speelden samen” en om te bepalen wie je verzoeken mag sturen). Je privacykeuzes (wie verzoeken mag sturen, je mag uitdagen en je online ziet) staan in je account. Alles begint privé en alles wordt met je account gewist.",
          "Open uitdagingen die je plaatst blijven hooguit 10 minuten op onze tafelserver met je spelersnaam, level en het spel; verder wordt niets bewaard. Vrienden zien dat je online bent alleen zolang GameLake open is in een van je tabbladen, en alleen als je dat toestaat. Aan een onlinetafel zien de andere spelers een klein vlaggetje van het land waar je verbinding vandaan komt; de tafel vergeet het als hij sluit.",
          "Als vrienden kunnen zien dat je online bent, zien ze ook op welke spelpagina je bent (\"Speelt Schaken\"); zodra je die sluit wordt niets bewaard. Bij een spel tussen twee accounts bewaren we hoe vaak ieder van jullie van de ander won in dat spel (na een jaar gewist), zodat Vrienden \"je staat 2–1 tegen haar\" kan tonen.",
          "Als je meldingen aanzet, bewaren we het pushadres van je browser, je taal en tijdzone en, als je bent ingelogd, je account, zodat de uitdaging van een vriend of een aangenomen uitdaging je bereikt. Elke push is leeg; je apparaat vraagt ons om de tekst, die we 30 dagen bewaren in je inbox op Ik. Tussen 23.00 en 8.00 uur jouw tijd sturen we er geen. Zet ze uit wanneer je wilt bij Profiel › Instellingen.",
          "In Ik › Instellingen kies je welke meldingen je krijgt: dagelijkse puzzels, reeks bijna voorbij (om 20:00, uit je opgeslagen voortgang: laatste dag met een dagelijkse puzzel, reeks en schilden), uitdagingen en revanches, en nieuwe beloningen (zoals de kroon van vorige week). Die keuze bewaren we bij je pushadres en op dit apparaat (gl-push-off). Met een account komen uitdagingen, een aflopende reeks en kronen ook in je inbox op Ik, ook als meldingen uit staan; dit apparaat onthoudt wat je daar gelezen of weggeklikt hebt en welke beloningen het vrijgespeeld zag (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). Je voortgang bewaart ook een paar getallen per maand (gespeelde spellen, je favoriete spel, je langste dagelijkse reeks, je beste weekplek en nieuwe badges) voor het maandoverzicht op Ik; de afbeelding daarvan wordt op je apparaat gemaakt en gaat nergens heen tenzij je hem deelt of opslaat. Dit apparaat onthoudt wanneer je Ik voor het laatst opende en je weekplek (gl-me-seen, gl-me-rank0), voor de kaart ‘Terwijl je weg was’ en de plekken die je deze week steeg. Als de speler net boven je op de ranglijst van deze week een van je records verbetert, laten Profiel en je meldingen dat zien, op basis van de scores die al op de ranglijsten staan; dit apparaat onthoudt wanneer het dat voor het eerst liet zien (gl-rival-seen).",
        ],
      },
      {
        heading: "Als je een spel instuurt",
        body: [
          "Als je een spel instuurt via de pagina Voor ontwikkelaars, slaan we je naam of studionaam op, je e-mailadres, de titel, beschrijving, categorie en talen van het spel, de links die je ons geeft, de taal van de pagina en het moment van insturen. We gebruiken dit alleen om het spel te beoordelen en je daarover te antwoorden, met je toestemming. We zetten je op geen enkele mailinglijst.",
          "We bewaren inzendingen tot 12 maanden nadat we de beoordeling hebben afgerond, of langer bij spellen die we publiceren (zodat we je kunnen vermelden). Vraag het ons via hello@gamelake.com en we verwijderen je inzending eerder. Om spam tegen te gaan, wordt het IP-adres waarmee het formulier is verstuurd maximaal 24 uur bewaard in onze beveiligingsgegevens.",
          "Ingesloten spellen: als een GameLake-spel op een andere website is ingesloten, tellen we hoe vaak het per dag en per website wordt geladen (alleen de domeinnaam van de site) en hoeveel verschillende mensen het die dag hebben bekeken, met dezelfde dagelijkse bezoekerscode. Ingesloten spellen maken geen spelersprofiel aan en versturen geen scores; voortgang blijft in de browser.",
        ],
      },
      {
        heading: "Als je ons mailt",
        body: [
          "Als je mailt naar hello@gamelake.com, bewaren we je bericht, je e-mailadres en je naam zoals je mailprogramma ze meestuurt, eventuele bijlagen en onze antwoorden in onze eigen mailbox bij Cloudflare (dat ook de e-mails bezorgt die wij sturen). We gebruiken ze alleen om je te antwoorden en zetten je nooit op een mailinglijst. We bewaren een gesprek tot 2 jaar na het laatste bericht; berichten die we verwijderen of als spam markeren, worden na 30 dagen gewist. Vraag het ons en we wissen de jouwe eerder.",
        ],
      },
      {
        heading: "Als je GameLake steunt op Patreon",
        onlyWhen: "support",
        body: [
          "Als je GameLake op Patreon steunt, regelt Patreon de betalingen volgens zijn eigen privacybeleid; we zien nooit je kaart- of bankgegevens. Als je Patreon koppelt aan je GameLake-account, vertelt Patreon ons alleen je Patreon-accountnummer, of je GameLake steunt en hoeveel per maand. Dat bewaren we bij je account om je voordelen en badge aan of uit te zetten, en Patreon laat het ons weten als het verandert. Je GameLake-naam kan op de supportersmuur staan (nooit het bedrag); je kunt hem verbergen of Patreon ontkoppelen in Ik › Instellingen, en het wordt met je account verwijderd.",
        ],
      },
      {
        heading: "Waarom we het gebruiken",
        body: [
          "We gebruiken deze gegevens alleen om de spellen te laten werken, je voortgang op te slaan, ranglijsten te tonen, de site veilig te houden en te begrijpen welke spellen mensen leuk vinden. Onze rechtsgrond is het leveren van de dienst waar je om vraagt en ons gerechtvaardigd belang om die veilig te houden en te verbeteren.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "GameLake gebruikt geen cookies om te kunnen spelen. We plaatsen één beveiligingscookie voor beheerders van de site. Daarnaast gebruiken we Google Analytics (Google Ireland Limited en Google LLC), dat de cookies _ga en _ga_ gevolgd door een code plaatst. Die gaan tot 2 jaar mee en helpen ons zien welke pagina’s en spellen mensen gebruiken, met een geanonimiseerd IP-adres. Waar de wet je toestemming vereist (de EU/EER, het Verenigd Koninkrijk, Zwitserland, Türkiye en Brazilië) vragen we die één keer met een kleine melding, en er wordt niets van Google geladen tenzij je accepteert; “Weigeren” werkt net zo goed als “Accepteren”. Elders, ook in de Verenigde Staten, draait Google Analytics tenzij je je afmeldt. Overal kun je je keuze op elk moment wijzigen via “Cookie-instellingen” in de voettekst (weigeren verwijdert de cookies), en we houden rekening met het Global Privacy Control-signaal van je browser. In de EU/EER, het VK en Zwitserland kan deze melding het toestemmingsbericht van Google zijn, dat ook vraagt naar de advertenties op onze uitlegpagina's (zie \"Advertenties op uitlegpagina's\"). Onze eigen bezoekersteller zet ook één cookie, gl_v (een willekeurige code om terugkerende bezoekers te tellen, 13 maanden), onder dezelfde toestemmingsregels. Onze melding heeft ook \"Meer opties\", waar je analyse en gepersonaliseerde advertenties apart kunt toestaan; met gepersonaliseerde advertenties uit gebruiken de advertenties op GameLake geen cookies om een profiel van je te maken.",
        ],
      },
      {
        heading: "Advertenties op uitlegpagina's",
        body: [
          "Onze strategie-uitleg kan advertenties van Google AdSense (Google Ireland Limited en Google LLC) tonen. De spellen zelf en de homepage tonen nooit advertenties. Spelpagina's kunnen ze rond het spel tonen (ernaast, onder de rij spellen en naast de uitleg), nooit in het spel; alles wat dit deel over gidspagina's zegt, geldt ook voor hen. Op uitlegpagina's kunnen Google en zijn advertentiepartners cookies en vergelijkbare technieken gebruiken om advertenties te tonen, te beperken hoe vaak je ze ziet, ze te meten en fraude te voorkomen, en, als je dat toestaat, advertenties te kiezen op basis van je interesses. Google is hiervoor zelf verwerkingsverantwoordelijke; hoe Google gegevens gebruikt, lees je op [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).",
          "In de EU/EER, het VK en Zwitserland vragen we je toestemming met het bericht van Google, dat de doelen en advertentiepartners noemt; je kunt accepteren, weigeren of kiezen, en je keuze altijd wijzigen via \"Cookie-instellingen\" onderaan de pagina. Als je weigert, kunnen uitlegpagina's nog eenvoudige advertenties tonen die geen cookies gebruiken om een profiel van je te maken. In de Verenigde Staten kun je gepersonaliseerde advertenties uitzetten via de privacylink die Google op uitlegpagina's toont, of altijd via [myadcenter.google.com](https://myadcenter.google.com).",
          "Externe leveranciers, waaronder Google, gebruiken cookies om advertenties te tonen op basis van je eerdere bezoeken aan GameLake of andere websites. Met advertentiecookies kunnen Google en zijn partners je advertenties tonen op basis van je bezoeken aan GameLake en/of andere sites op internet. Je kunt gepersonaliseerde advertenties uitzetten in de [Advertentie-instellingen](https://adssettings.google.com) van Google, en cookies van sommige externe leveranciers voor gepersonaliseerde advertenties uitzetten op [aboutads.info](https://www.aboutads.info/choices/) (in Europa [youronlinechoices.eu](https://www.youronlinechoices.eu)).",
        ],
      },
      {
        heading: "Wie er nog meer gegevens verwerkt",
        body: [
          "De site wordt gehost door Cloudflare, dat de pagina’s levert en de database bewaart. Zoals elke webhost verwerkt Cloudflare je IP-adres om de site te leveren en tegen aanvallen te beschermen. Als je analytische cookies accepteert, ontvangt ook Google (Google Analytics) je paginaweergaven en een geanonimiseerd IP-adres, en treedt Google op als onze verwerker; gegevens kunnen buiten je land worden doorgegeven onder de standaardwaarborgen van Google. Onder dezelfde keuze telt Ahrefs (Ahrefs Pte. Ltd., Singapore) paginaweergaven voor ons met Ahrefs Web Analytics: het plaatst geen cookies en slaat niets op je apparaat op, ontvangt het paginaadres, waar je vandaan kwam en je IP-adres (alleen om je land te bepalen, niet bewaard), en treedt op als onze verwerker. Verder delen we je gegevens met niemand anders.",
          "Op uitlegpagina's ontvangen Google (AdSense) en de advertentiepartners uit het toestemmingsbericht van Google gegevens zoals je IP-adres en apparaatinformatie om advertenties te tonen en te meten, zoals beschreven onder \"Advertenties op uitlegpagina's\".",
        ],
      },
      {
        heading: "Hoe lang we het bewaren",
        body: [
          "We bewaren je profiel, account en scores totdat je ze verwijdert. Gastspelers die lange tijd niet hebben gespeeld, kunnen worden verwijderd. Beveiligingsgegevens worden na 24 uur verwijderd.",
        ],
      },
      {
        heading: "Je keuzes en rechten",
        body: [
          "Je kunt op elk moment je bijnaam wijzigen, uitloggen, of je account en al je scores verwijderen op de pagina Mijn spellen. Afhankelijk van waar je woont heb je mogelijk ook het recht om je gegevens in te zien, te corrigeren, te exporteren of te laten verwijderen, of bezwaar te maken tegen het gebruik ervan; schrijf naar hello@gamelake.com en we helpen je verder. Je kunt ook een klacht indienen bij je nationale toezichthouder voor gegevensbescherming.",
        ],
      },
      {
        heading: "Kinderen",
        body: [
          "GameLake is een site voor een breed publiek en iedereen kan als gast spelen. We verzamelen niet bewust persoonsgegevens van kinderen onder de 13, behalve wat nodig is om de spellen te laten werken. Denk je dat een kind een account heeft aangemaakt? Neem contact met ons op en we verwijderen het.",
        ],
      },
      {
        heading: "Wijzigingen",
        body: ["Als we veranderen hoe we met gegevens omgaan, passen we deze pagina en de datum bovenaan aan."],
      },
    ],
  },
  terms: {
    title: "Gebruiksvoorwaarden",
    description: "De simpele regels voor het gebruik van GameLake: accounts en bijnamen, eerlijk spelen, onze content, onze spellen insluiten, ingezonden spellen en wijzigingen.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "GameLake gebruiken",
        body: [
          "GameLake is gratis te gebruiken voor persoonlijk vermaak. Door te spelen ga je akkoord met deze voorwaarden. Ben je het er niet mee eens, gebruik de site dan niet.",
        ],
      },
      {
        heading: "Accounts en bijnamen",
        body: [
          "Houd je wachtwoord geheim; je bent zelf verantwoordelijk voor wat er met je account gebeurt. Bijnamen zijn openbaar zichtbaar in de ranglijsten. Gebruik dus geen aanstootgevende namen, geen namen waarmee je je voor iemand anders uitgeeft en geen persoonlijke gegevens. We mogen elke bijnaam aanpassen en elk account verwijderen dat deze regels overtreedt.",
        ],
      },
      {
        heading: "Speel eerlijk",
        body: [
          "Vals spelen, bots of scripts gebruiken, valse scores insturen en proberen de site te laten crashen, te overbelasten of er onbevoegd toegang toe te krijgen is niet toegestaan. We mogen scores verwijderen en spelers schorsen die dat toch doen.",
        ],
      },
      {
        heading: "Chat",
        body: [
          "Wees aardig. Geen beledigingen, haat, seksuele praat, bedreigingen, spam of reclame, en vraag of deel nooit persoonlijke gegevens (echte namen, adressen, telefoonnummers, social media of andere apps). Probeer het filter niet te omzeilen.",
          "Berichten die deze regels breken worden automatisch tegengehouden, en wie ze herhaalt wordt gedempt: 2 binnen 10 minuten voor een uur, een derde op dezelfde dag voor 24 uur. Meldingen van 2 mensen dempen je tot wij ernaar hebben gekeken. We kunnen iedereen waarschuwen, dempen, uit de chat weren of het account sluiten; 3 bevestigde waarschuwingen of dempingen in een jaar betekenen een chatblokkade van 7 dagen. Je kunt één keer vanuit de chat bezwaar maken. Een nieuw account maken om een blokkade te omzeilen mag niet: nieuwe accounts die chatten vanaf het netwerk van een geblokkeerde speler worden vastgehouden tot wij ernaar hebben gekeken.",
        ],
      },
      {
        heading: "Onze content",
        body: [
          "De spellen, illustraties, personages (waaronder Hops), teksten en code op GameLake zijn van GameLake. Je mag gerust links en screenshots delen, maar kopieer of publiceer de spellen en illustraties niet opnieuw.",
        ],
      },
      {
        heading: "Onze spellen insluiten",
        body: [
          "Je mag de eigen spellen van GameLake gratis insluiten op je website, met de code van de knop Insluiten of de pagina Voor ontwikkelaars. Laat het kader, de GameLake-balk en de link met vermelding ongewijzigd: knip ze niet af, bedek ze niet, leg er niets overheen en verberg ze niet. Doe niet alsof de spellen van jou zijn en sluit ze niet in op sites met illegale, volwassen, haatdragende of gokgerelateerde content. Insluiten geeft je geen andere rechten op de spellen dan ze op deze manier tonen. We mogen insluiten uitschakelen voor sites die deze regels overtreden (het spel wordt dan vervangen door een link om het op GameLake te spelen) en we mogen spellen op elk moment wijzigen of offline halen.",
        ],
      },
      {
        heading: "Ingezonden spellen",
        body: [
          "Als je ons een spel instuurt, behoud je het auteursrecht. Je geeft GameLake een gratis, niet-exclusieve licentie, wereldwijd geldig, om het spel te hosten, aan te passen, te vertalen en te tonen met de GameLake-huisstijl, ook in insluitingen op andere sites. Ook bevestig je dat je de rechten hebt op alles wat erin zit. In ruil daarvoor vermelden we jou met je naam en een link op de pagina van het spel en in onze credits. We betalen niet voor ingezonden spellen en zijn niet verplicht een spel te publiceren. Geaccepteerde spellen beoordelen en bouwen we zelf opnieuw op; ingezonden code draait nooit ongecontroleerd op GameLake.",
        ],
      },
      {
        heading: "Geen garanties",
        body: [
          "We doen ons best om GameLake soepel draaiende te houden, maar de site wordt geleverd zoals hij is, zonder garanties. Voortgang die alleen op je apparaat is opgeslagen, kan verloren gaan als de gegevens van je browser worden gewist. Voor zover de wet het toestaat, is GameLake niet aansprakelijk voor schade die voortvloeit uit het gebruik van de site.",
        ],
      },
      {
        heading: "Wijzigingen",
        body: [
          "We kunnen de spellen en deze voorwaarden van tijd tot tijd bijwerken. De datum bovenaan geeft de laatste versie aan. Vragen? Mail naar hello@gamelake.com.",
        ],
      },
    ],
  },
};

export default nl;
