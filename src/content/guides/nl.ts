import type { GuideSet } from "./types";
const nl: GuideSet = {
  labels: { howToPlay: "Zo speel je", tips: "Tips om te winnen", faq: "Vragen", controls: "Besturing", modes: "Spelmodi" },
  games: {
    starbattle: {
      intro:
        "Speel Star Battle gratis online: een logische puzzel waarin elke rij, elke kolom en elke kleur precies één ster heeft en geen twee sterren elkaar raken. Makkelijk 6×6, Gemiddeld 8×8, Moeilijk 10×10 en elke dag een nieuwe puzzel van de dag, allemaal met logica op te lossen.",
      howTo: [
        "Zet één ster in elke rij, elke kolom en elk kleurvlak.",
        "Sterren raken elkaar nooit, ook niet schuin.",
        "Tik een vakje één keer voor een stip (hier geen ster) en twee keer voor een ster; sleep om een rij te stippen.",
        "Staat de laatste ster zonder een regel te breken, dan licht het raam op.",
      ],
      tips: [
        "Begin bij de kleinste vlakken: een kleur met weinig vakjes beperkt waar de ster kan.",
        "Elke ster sluit zijn rij, kolom, kleur en de acht vakjes eromheen uit: zet daar meteen stippen.",
        "Passen twee kleuren alleen in dezelfde twee rijen, dan kan geen andere kleur daar een ster zetten.",
        "Vast? Tik op Hops voor Leer het me: hij laat de volgende stap zien en zegt waarom.",
      ],
      faq: [
        ["Wat is Star Battle?", "Een logische puzzel op een rooster met kleurvlakken. Je zet sterren zo dat elke rij, kolom en elk vlak er één heeft en ze elkaar niet raken."],
        ["Is dit hetzelfde als het koninginnenspel?", "Het volgt dezelfde regels als de bekende koninginnenpuzzels: één per rij, kolom en vlak, zonder elkaar te raken. Hier heet het zoals het origineel: Star Battle."],
        ["Moet je gokken?", "Nee. Elke puzzel heeft één oplossing, gecontroleerd door een oplosser die alleen logica gebruikt."],
        ["Is er een puzzel van de dag?", "Ja. Elke dag om middernacht komt er een nieuwe 8×8, voor iedereen dezelfde."],
        ["Waarvoor zijn de puntjes?", "Een puntje markeert een vak waar geen ster mag. Uitgesloten vakken markeren is de snelste manier om te zien waar de volgende ster moet."],
      ],
    },
    wordhive: {
      intro:
        "Speel Woordenkorf gratis: zeven letters in een honingraat en jij maakt zo veel mogelijk woorden, altijd met de gouden letter in het midden. Elke dag een nieuwe korf van de dag en zo veel oefenkorven als je wilt.",
      howTo: [
        "Tik de letters aan (of typ ze) voor een woord van 4 letters of meer en druk op Invoeren.",
        "Elk woord bevat de gouden letter in het midden; de andere letters mag je vaker gebruiken.",
        "Woorden van 4 letters zijn 1 punt, langere een punt per letter, en een woord met alle zeven letters levert 7 punten extra op.",
        "Klim van Net binnen tot Koningin van de korf. Bezige bij maakt de korf af, en je kunt doorgaan.",
      ],
      tips: [
        "Zoek vaak voorkomende uitgangen zoals -EN, -ER, -ING of -HEID met de letters uit de korf.",
        "Schud de buitenste letters: een andere volgorde laat gemiste woorden zien.",
        "Zoek vroeg naar het woord met alle zeven letters: dat levert het meest op.",
        "Tik op Hops voor Leer het me: je krijgt de eerste twee letters en de lengte van een ontbrekend woord.",
      ],
      faq: [
        ["Hoe speel je Woordenkorf?", "Maak woorden met de zeven letters uit de honingraat. Elk woord heeft minstens 4 letters en bevat de middelste letter."],
        ["Is het zoals Spelling Bee in het Nederlands?", "Ja, het volgt hetzelfde idee als de bekende spelling bee-woordspellen: zeven letters, één verplichte letter in het midden en rangen voor je score."],
        ["Welke woorden tellen?", "Gewone woorden uit het woordenboek. Namen, afkortingen en scheldwoorden tellen niet."],
        ["Is het gratis?", "Ja. Speel gratis in je browser, met elke dag een nieuwe korf."],
        ["Wat is een pangram?", "Een woord dat alle zeven letters van de korf minstens één keer gebruikt. Elke korf heeft er minstens één, en het levert 7 bonuspunten op."],
      ],
    },
    tangram: {
      intro:
        "Speel tangram gratis online: vul elke vorm met de zeven klassieke stukken, twee grote driehoeken, een middelste, twee kleine, een vierkant en een parallellogram. Honderden vormen, drie niveaus en elke dag een nieuwe tangram van de dag.",
      howTo: [
        "Sleep de zeven stukken uit het bakje in de donkere vorm.",
        "Tik op een stuk om het een achtste slag te draaien; Spiegelen keert het parallellogram om.",
        "Dicht bij hoeken klikken de stukken vast.",
        "De vorm is opgelost als hij helemaal gevuld is en er niets uitsteekt.",
      ],
      tips: [
        "Leg eerst de twee grote driehoeken: die vullen de helft van elke vorm.",
        "Let op scherpe hoeken van 45°: alleen een driehoek of het parallellogram past daar.",
        "Bewaar het vierkant en de kleine driehoeken voor de laatste gaten.",
        "Op Makkelijk laten lijnen in de vorm zien waar elk stuk hoort.",
      ],
      faq: [
        ["Wat zijn de zeven tangramstukken?", "Twee grote driehoeken, een middelste driehoek, twee kleine driehoeken, een vierkant en een parallellogram, allemaal uit één vierkant gesneden."],
        ["Moet je alle zeven stukken gebruiken?", "Ja. Elke vorm gebruikt alle zeven stukken, zonder overlap."],
        ["Is er maar één oplossing?", "Soms meer. Elke indeling die de vorm precies vult, telt."],
        ["Is tangram goed voor kinderen?", "Ja. Het traint vormgevoel en ruimtelijk inzicht, en op Makkelijk helpen lijnen in de vorm."],
        ["Wat is een tangram?", "Een Chinese legpuzzel: een vierkant in zeven platte stukken geknipt, die je zonder overlap legt om een vorm te vullen. GameLake heeft meer dan 500 vormen en een tangram van de dag die voor iedereen hetzelfde is."],
        ["Wat verandert er tussen Makkelijk, Gemiddeld en Moeilijk?", "Makkelijk toont de naden in de vorm, Gemiddeld verbergt ze, en Moeilijk draait ook de stukken in de bak, zodat je de hoek van elk stuk zelf zoekt."],
      ],
    },
    spotdiff: {
      intro:
        "Speel gratis Zoek de verschillen online: twee plaatjes lijken hetzelfde, maar er is iets veranderd. Tik elk verschil aan op een van de twee om het level te halen. Levels herhalen zich nooit en spelen in de stijl die je draagt: Stripboek, Aquarelatelier of Kleidiorama.",
      howTo: [
        "Kijk van het ene plaatje naar het andere. Er kan iets ontbreken, een andere kleur of vorm hebben, groter of kleiner zijn, verschoven, de andere kant op gedraaid, of er kan meer of minder van iets zijn.",
        "Tik het verschil aan op een van de plaatjes. Een cirkel markeert het op allebei en de stipjes eronder tellen wat er nog over is.",
        "Een verkeerde tik kost 5 seconden, dus eerst kijken, dan tikken. Vind ze allemaal om het level af te maken.",
        "Makkelijk heeft 5 grotere verschillen, Normaal 7 en Moeilijk 9 kleinere en fijnere. De dagpuzzel is één Normaal plaatje voor iedereen, één poging per dag.",
      ],
      tips: [
        "Werk in stroken: vergelijk eerst de bovenkant, dan het midden, dan de onderkant, één ding tegelijk.",
        "Kijk eerst naar kleuren, tel dan dingen (boeken, bloemen, kaarsen) en kijk daarna welke kant iets op kijkt.",
        "Zoek op Moeilijk naar kleine veranderingen: een kleur die erop lijkt, iets dat wat kleiner is, één boek minder.",
        "Vast? Tik op Hops: hij omcirkelt waar een verschil zit. Dat potje telt niet mee voor de ranglijst.",
      ],
      faq: [
        ["Hoe speel je zoek de verschillen?", "Vergelijk twee bijna gelijke plaatjes en tik elke plek aan waar ze verschillen. Vind ze allemaal; een verkeerde tik kost 5 seconden."],
        ["Hoeveel verschillen zijn er?", "Makkelijk heeft er 5, Normaal 7 en Moeilijk 9. Het plaatje van de dag heeft er 7."],
        ["Herhalen de levels zich?", "Nee. Elk level heeft een eigen tafereel en eigen verschillen: level 12 is voor iedereen hetzelfde, maar nooit hetzelfde als level 13."],
        ["Hoe speel ik de andere stijlen vrij?", "Stripboek is gratis. Het Aquarelatelier gaat open op level 10 en het Kleidiorama op level 20; kies ze op de startkaart of in Ik › Beloningen."],
        ["Kan ik met vrienden spelen?", "Ja. Online delen 2 tot 4 spelers één plaatje: wie een verschil het eerst aantikt, krijgt het, en een verkeerde tik bevriest je 2 seconden. Wie de meeste vindt, wint."],
      ],
    },
    hidden: {"intro": "Speel gratis verborgen voorwerpen online: een drukke plaat en een lijstje met wat je moet vinden. Zoom in, kijk op de planken en onder de tafels en tik alles aan zodra je het ziet. Geen level komt terug, en je speelt in drie looks die je vrijspeelt.", "howTo": ["Kies hoe moeilijk: Makkelijk verstopt 6 dingen, Normaal 8 en Moeilijk 10, kleiner en beter verstopt.", "Kijk naar het lijstje en zoek in de plaat. Knijp of scroll om in te zoomen en sleep om rond te kijken; het kaartje laat zien waar je bent.", "Tik een ding aan zodra je het ziet. Het wordt afgevinkt en omcirkeld.", "Een foute tik telt 5 seconden op. Vind alles om het level te halen."], "tips": ["Loop elke plank, toonbank en vloer van links naar rechts af in plaats van overal tegelijk te kijken.", "Let op de vorm, niet op de kleur: dingen kunnen elke kleur hebben.", "Iets kan achter iets anders staan: is het half bedekt, dan steekt de bovenkant meestal uit.", "Kom je vast te zitten? Tik op Hops: hij omcirkelt het stuk waar een ding zit, en het level telt als oefening."], "faq": [["Is dit spel gratis?", "Ja. Alle levels, de plaat van de dag en online spelen zijn gratis, zonder downloaden."], ["Komen de levels terug?", "Nee. Elk level wordt gemaakt in een van 30 plekken, met andere rommel en andere dingen om te vinden."], ["Kan ik met vrienden spelen?", "Ja. Online zoeken 2 tot 4 mensen in dezelfde plaat; wie een ding het eerst aantikt, krijgt het, en een foute tik bevriest je 2 seconden."], ["Hoe speel ik de andere looks vrij?", "De Stickermarkt is gratis; de Rariteitenwinkel opent op level 10 en de Potloodtekeningen op level 20."]]},
    applegame: {
      intro:
        "Speel gratis het Appelspel: trek een kader over appels waarvan de getallen samen precies 10 zijn en ze vallen uit de kist. Je hebt 2 minuten om zoveel mogelijk appels te plukken uit een kist van 170.",
      howTo: [
        "Druk op de kist en sleep om een kader te trekken. Elke appel waarvan het midden in het kader ligt, telt mee.",
        "Zijn de getallen in het kader samen precies 10, dan vallen de appels eruit en is elke appel een punt. Elk ander totaal doet niets.",
        "Een kader kan twee appels of tien bevatten: 1 + 9, 2 + 3 + 5 en 1 + 1 + 2 + 2 + 4 werken allemaal. Lege plekken tellen niet.",
        "Klassiek geeft je 2 minuten. Rustig heeft geen klok en eindigt als geen kader meer 10 is. De dagpuzzel is voor iedereen dezelfde kist, met gouden appels die dubbel tellen.",
      ],
      tips: [
        "Grote kaders met veel kleine getallen leveren het meest op: pak ze terwijl de kleine getallen nog naast elkaar liggen.",
        "Bewaar de makkelijke paren (9 + 1, 8 + 2) voor later; ze zitten zelden in de weg.",
        "Geplukte appels laten gaten achter, en een kader kan over een gat heen appels verbinden die ver uit elkaar lagen.",
        "Tik op Hops voor Leer het me: hij tekent een kader dat 10 is en leest de som voor.",
      ],
      faq: [
        ["Hoe speel je het appelspel?", "Trek een kader over appels zodat hun getallen samen precies 10 zijn. Die appels verdwijnen en elke appel is een punt. Haal er zoveel mogelijk in 2 minuten."],
        ["Wat is een goede score?", "60 appels geven één ster, 90 twee en 120 drie. De hele kist leeg krijgen is heel zeldzaam."],
        ["Mag een kader over lege plekken gaan?", "Ja. Alleen de appels die nog in het kader liggen tellen mee, dus een kader mag over gaten heen."],
        ["Kan ik tegen een vriend spelen?", "Ja. Daag iemand online uit: jullie krijgen dezelfde kist en wie in 2 minuten de meeste appels plukt, wint."],
      ],
    },
    reaction: {
      intro:
        "Test je reactietijd gratis: wacht tot het scherm van rood naar groen springt en tik dan zo snel je kunt. Na vijf pogingen zie je je gemiddelde reactietijd in milliseconden. De meeste mensen zitten tussen 200 en 300 ms.",
      howTo: [
        "Tik om te beginnen. Het scherm wordt rood: blijf stil en wacht.",
        "Na een willekeurige wachttijd wordt het groen. Tik (of druk op een toets) zodra je het ziet.",
        "Tik je terwijl het nog rood is, dan telt die poging als te vroeg. Vijf pogingen vormen één test en je gemiddelde is de uitslag.",
        "Kies de test op de startkaart: Zien (rood naar groen), Horen (tik als je een piep hoort) of Mikken (tik op een doel dat ergens op het scherm verschijnt).",
      ],
      tips: [
        "Kijk naar het midden van het scherm, niet naar je vinger, en houd je vinger net boven het glas.",
        "Probeer het moment niet te raden: de wachttijd is elke keer anders en te vroeg tikken kost de poging.",
        "Een computer met muis of toetsenbord is meestal een paar milliseconden sneller dan een touchscreen.",
        "De meeste mensen reageren sneller op geluid dan op beeld. Probeer beide en vergelijk.",
      ],
      faq: [
        ["Wat is een goede reactietijd?", "Bij Zien is onder 200 ms heel snel, 200 tot 250 ms snel, en de meeste mensen halen gemiddeld tussen 250 en 300 ms."],
        ["Waarom verandert mijn tijd per poging?", "Aandacht, vermoeidheid en het apparaat spelen mee. Daarom neemt de test het gemiddelde van vijf pogingen en niet de beste."],
        ["Maakt mijn telefoon uit?", "Een beetje. Schermen en aanraakpanelen voegen een paar milliseconden toe. Vergelijk je tijden op hetzelfde apparaat."],
        ["Kan ik het tegen een vriend opnemen?", "Ja. Daag online een vriend uit: jullie krijgen allebei dezelfde vijf signalen op hetzelfde moment, en de snelste tikken winnen."],
      ],
    },
    wordtiles: {
      intro:
        "Speel Woordtegels gratis online: het klassieke bordspel met woorden waarin je met zeven lettertegels woorden legt zoals in een kruiswoordpuzzel. Leg je tegels in één lijn die aansluit op de woorden op het bord, gebruik de gekleurde vakjes om een letter of het hele woord te verdubbelen of te verdrievoudigen, en leg alle zeven tegels in één beurt voor 50 punten extra. Speel tegen Hops op Makkelijk, Normaal of Moeilijk, geef één telefoon door met z'n tweeën terwijl de tegels verborgen blijven, of speel online met 2 tot 4 mensen via een link. Elk woord wordt gecontroleerd in het woordenboek van de taal van de pagina, en de zak wordt aan het begin één keer geschud, voor iedereen even eerlijk.",
      howTo: [
        "Kies het niveau van Hops, 2 spelers op één apparaat of Online, en druk op Spelen. Je krijgt zeven tegels; het eerste woord ligt op de ster in het midden.",
        "Sleep tegels van je plankje naar het bord, of tik op een tegel en dan op een vakje. Tik op een gelegde tegel om hem terug te nemen. De tegels van één beurt liggen in één rij of kolom, zonder gaten.",
        "De knop Leggen laat zien wat de zet waard is. Druk erop: elk nieuw woord wordt gecontroleerd en geteld, en je plankje wordt aangevuld uit de zak.",
        "Vast? Ruil een paar tegels (zolang er minstens zeven in de zak zitten) of pas. Is de zak leeg en legt iemand zijn laatste tegel, dan is het spel voorbij en wint de hoogste score.",
      ],
      tips: [
        "Lichtblauw verdubbelt de letter, donkerblauw verdrievoudigt hem, lichtroze verdubbelt het woord en felroze verdrievoudigt het. Leg je duurste letter op een lettervakje dat twee woorden vormt.",
        "Korte woorden langs een ander woord tellen dubbel: elke tegel vormt ook een klein dwarswoord.",
        "Houd je plankje in balans: ongeveer drie klinkers en vier medeklinkers. Ruil een plankje vol dezelfde letters liever vroeg.",
        "Open geen driedubbel woordvakje voor de volgende speler. Laat je zet er een binnen bereik, zoek dan een rustiger plek.",
        "Alle zeven tegels in één keer levert 50 punten op: houd veelvoorkomende letters zoals E, N en R en werk naar een woord van zeven letters.",
      ],
      faq: [
        ["Hoe speel je Woordtegels?", "Om de beurt leg je woorden op een bord van 15 × 15 met de zeven tegels op je plankje. De tegels liggen in één lijn en sluiten aan op de woorden op het bord, het eerste woord ligt op de ster en elk woord moet in het woordenboek staan. Gekleurde vakjes vermenigvuldigen de punten, de hoogste score wint."],
        ["Waar is de blanco tegel voor?", "Er zitten er twee in de zak. Een blanco tegel wordt de letter die je kiest als je hem legt, maar hij is 0 punten waard."],
        ["Wanneer is het spel afgelopen?", "Als de zak leeg is en iemand zijn laatste tegel legt: die krijgt de punten op de plankjes van de anderen, en zij verliezen ze. Het stopt ook na zes beurten op rij zonder punten."],
        ["Welke woorden tellen?", "Die uit de woordenlijst van de taal van de pagina: gewone woorden en hun gebruikelijke vormen, van minstens twee letters. Geen namen, afkortingen of scheldwoorden."],
        ["Kan ik online met vrienden spelen?", "Ja. Druk op Online op de startkaart om een tafel te maken en de link te delen, of gebruik snel spelen. 2 tot 4 mensen, 90 seconden per beurt; is de tijd om, dan pas je, en Hops vult lege plekken."],
        ["Is het gratis?", "Ja, gratis op telefoon en computer, zonder account of download."],
      ],
    },
    wordchain: {
      intro:
        "Speel gratis woordketting: zeg een woord dat begint met de laatste letter van het vorige woord, zonder herhalen en binnen 15 seconden. Speel tegen Hops op Makkelijk, Normaal of Moeilijk, geef één telefoon door aan 2 tot 4 spelers of probeer de dagopdracht: hetzelfde startwoord voor iedereen en 60 seconden voor de langste ketting.",
      howTo: [
        "Kies het niveau van Hops of het aantal spelers op één apparaat en druk op Spelen.",
        "Typ een woord dat begint met de rode letter aan het eind van het laatste woord en druk op Enter.",
        "Hops (of de volgende speler) antwoordt met een woord dat met jouw laatste letter begint, enzovoort.",
        "Is de tijd op, geef je op of zit de ander zonder woord, dan is de ketting klaar. Lange woorden krijgen grotere zegels.",
      ],
      tips: [
        "Eindig op letters waar weinig woorden mee beginnen, zoals x of q. Ook Hops heeft maar 15 seconden.",
        "Houd een paar veilige woorden klaar voor veelvoorkomende letters als e en n, zodat je nooit vastloopt.",
        "Lange woorden scoren meer, maar een kort woord met een lastige eindletter kan het spel winnen.",
        "Op Moeilijk mag Hops killerwoorden spelen waar bijna niets op volgt. Denk na waar jouw woord hem laat.",
      ],
      faq: [
        ["Welke woorden tellen?", "Woorden uit het woordenboek van het spel met minstens drie letters. Namen en herhalingen tellen niet."],
        ["Tellen accenten?", "Nee. é telt als e, dus na \"café\" mag een woord met e."],
        ["Wat is een killerwoord?", "Een woord waar geen enkel woord uit het woordenboek op kan volgen. Op Makkelijk en Normaal wordt het geweigerd zodat het eerlijk blijft; op Moeilijk mag het."],
        ["Is er een dagopdracht?", "Ja. Elke dag krijgt iedereen hetzelfde startwoord en maak je 60 seconden lang alleen een ketting. Je punten gaan naar de dagranglijst."],
        ["Kan ik woordketting online spelen met vrienden?", "Ja. Tik op Online op de startkaart om een tafel te openen en je vrienden de link te sturen, of gebruik Snel spelen om iemand te treffen die in jouw taal speelt. 2 tot 4 mensen zijn om de beurt; is je tijd op of geef je op, dan lig je eruit, en wie als laatste over is wint. Hops neemt lege plekken in."],
      ],
    },
    arrowwords: {
      intro:
        "Speel gratis een Zweedse puzzel online: de omschrijvingen staan in de puzzel zelf, en elk omschrijvingsvakje wijst met een pijl naar zijn woord, horizontaal of verticaal. Kies Makkelijk, Gemiddeld of Moeilijk (puzzels van 9, 11 en 13 vakjes), speel de dagpuzzel die voor iedereen gelijk is, of daag een vriend uit: jullie krijgen dezelfde puzzel en wie hem als eerste foutloos invult, wint. Zonder account, zonder download, op telefoon en computer.",
      howTo: [
        "Tik op een blauw omschrijvingsvakje of een wit vakje om een woord te kiezen. De pijl toont waar het woord begint en welke kant het op gaat: → horizontaal, ↓ verticaal.",
        "Typ het antwoord met het toetsenbord. De vakjes van het woord worden geel en de cursor schuift na elke letter vanzelf door.",
        "Tik nog eens op hetzelfde vakje of druk op de spatiebalk om te wisselen tussen het horizontale en het verticale woord. Tab springt naar het volgende woord.",
        "Vul alle vakjes in. Is de puzzel vol, dan controleert het spel hem: foute letters worden rood doorgestreept, en een foutloze puzzel is opgelost.",
      ],
      tips: [
        "Begin met de korte woorden: antwoorden van twee of drie letters geven letters aan de lange woorden die ze kruisen.",
        "De IJ telt hier als twee letters, I en J, elk in een eigen vakje.",
        "Op de computer streept Puzzel controleren foute letters door zonder iets te verklappen. Gebruik het voordat je helemaal vastzit.",
        "Zit je nog vast? Tik op het gezicht van Hops en hij vult één goede letter in. De puzzel telt dan als oefening.",
      ],
      faq: [
        ["Hoe werkt een Zweedse puzzel?", "Kies een omschrijving, volg de pijl en vul het woord in de vakjes in waar hij naar wijst. De woorden kruisen elkaar zoals in een kruiswoordpuzzel, dus elk antwoord helpt bij de andere. Vul alle vakjes goed in om de puzzel op te lossen."],
        ["Wat is het verschil met een kruiswoordpuzzel?", "Bij een kruiswoordpuzzel staan de omschrijvingen genummerd in een lijst naast de puzzel. Bij een Zweedse puzzel staan ze in de puzzel zelf en wijst een pijl het woord aan."],
        ["Is de Zweedse puzzel gratis?", "Ja. Alle puzzels zijn gratis, zonder account en zonder download, op telefoon en computer."],
        ["Is er elke dag een nieuwe puzzel?", "Ja. Elke dag krijgt iedereen dezelfde puzzel van 9 × 9. Je hebt één poging, en wie hem oplost, houdt zijn dagreeks vast."],
        ["Hoe werkt het duel?", "Kies Duel, stuur de link of gebruik Snel spelen. Jullie krijgen tegelijk dezelfde puzzel, en wie hem als eerste foutloos invult, wint."],
      ],
    },
    guessfootballer: {
      intro:
        "Speel gratis Raad de Voetballer: elke dag wacht er een mysteriespeler in een scoutingdossier en je hebt 8 pogingen om hem te vinden. Elke naam die je probeert geeft vijf hints: land, competitie, club, positie en geboortejaar. Groen is gelijk, oranje is dichtbij en pijlen vertellen of hij jonger of ouder is. Elke dag een nieuwe speler voor iedereen, Onbeperkt om door te spelen, en SPEEL EEN DUEL zet je tegenover een tegenstander die dezelfde speler zoekt: minder pogingen wint.",
      howTo: [
        "Typ de naam van een voetballer en kies hem uit de lijst. Alleen spelers van clubs uit de Premier League, LaLiga, Serie A, Bundesliga en Ligue 1 staan erin.",
        "Lees de vijf vakjes. Groen met ✓ is raak. Oranje is dichtbij: dezelfde confederatie, hooguit 2 jaar verschil of een club waar hij eerder speelde.",
        "Het jaarvakje heeft een pijl: omhoog is later geboren, omlaag eerder.",
        "Je hebt 8 pogingen. Hops geeft twee hints per dag: eerst het rugnummer, dan de eerste letter van de naam op zijn shirt.",
      ],
      tips: [
        "Begin met een bekende speler uit een grote competitie: één poging laat competitie, positie en leeftijd zien.",
        "Is de competitie groen, probeer dan spelers van verschillende clubs daaruit en let op het clubvakje: oranje betekent dat hij er speelde.",
        "De positie is goed of fout: kies pogingen die ook de twijfelpositie testen.",
        "In een duel telt de tijd alleen bij evenveel pogingen: denk na voor elke naam.",
      ],
      faq: [
        ["Hoe speel je Raad de Voetballer?", "Typ een voetballer uit de vijf grote Europese competities en het spel laat zien hoe dichtbij hij is: land, competitie, club, positie en geboortejaar. Vind hem in 8 pogingen."],
        ["Waar komt de spelerslijst vandaan?", "Uit Wikidata, de vrije kennisbank: meer dan 2.000 spelers met een huidige club in de vijf grote competities."],
        ["Is het gratis?", "Ja, op telefoon en computer, zonder download. SPEEL EEN DUEL vindt binnen seconden een tegenstander."],
      ],
    },
    footballbingo: {
      intro:
        "Speel gratis Voetbalbingo: elke 7 seconden komt er een voetbalsticker en die plak je op een albumpagina met 16 vakken. Elk vak vraagt iets: een club waar hij heeft gespeeld, zijn land, de competitie waarin hij nu speelt, zijn positie, het decennium waarin hij geboren is of een prijs zoals het WK of de Champions League. Vul de pagina voordat je 3 levens op zijn. Elke dag is er een nieuwe pagina voor iedereen, en SPEEL EEN WEDSTRIJD zet je tegenover een tegenstander met dezelfde pagina en hetzelfde pakje.",
      howTo: [
        "Open het pakje. Het ledbord toont de sticker die aan de beurt is, zijn klok van 7 seconden en hoeveel van de 24 stickers er al geweest zijn.",
        "Sleep de sticker naar een vak waar hij past of tik op het vak. Een club telt als hij er nu speelt of eerder speelde; de competitie is die van nu.",
        "Een verkeerd vak scheurt een van je 3 levens. Te langzaam en de sticker gaat onderaan het pakje; de tweede keer is hij weg.",
        "Twee ruilbeurten sturen een sticker meteen terug. Elke goede sticker op rij verhoogt je reeks tot x5.",
      ],
      tips: [
        "Vul eerst de moeilijke vakken: een kleine club of een prijs past bij weinig spelers.",
        "Elk vak heeft minstens één eigen speler in het pakje.",
        "Een verkeerd vak stopt de klok niet: twijfel je, dan kost ruilen minder dan een leven.",
      ],
      faq: [
        ["Hoe speel je voetbalbingo?", "Elke 7 seconden komt er een voetballer en plak je hem op een vak waar hij past: club, land, competitie, positie, decennium of prijs. Vul alle 16 vakken voordat je 3 levens op zijn."],
        ["Is er elke dag een nieuwe bingo?", "Ja. De pagina van de dag is voor iedereen hetzelfde en je hebt één poging."],
      ],
    },
    goalkeeper: {
      intro:
        "Speel Keeper gratis online: je staat op een regenachtige avond onder de lichtmasten in het doel en de ene schutter na de andere probeert het tegen je. Elke schutter neemt anders een aanloop en die aanloop is je beste aanwijzing: een lange aanloop betekent kracht, een rustige een geplaatst schot of een stiftje, een schuine aanloop draait de bal naar buiten. Duik, vang, pluk een lage bal van het gras of tik een schot in de kruising langs de paal. Drie tegengoals en je beurt is voorbij. SPELEN zoekt een tegenstander die precies dezelfde schoten moet stoppen: wie meer redt, wint.",
      howTo: [
        "Houd je telefoon liggend en veeg van de keeper naar waar de bal heen gaat: hoe langer de veeg, hoe verder hij zich strekt. Een korte tik laat hem groot blijven voor een schot recht op hem af.",
        "Op de computer druk je op de pijltjes of W A S D (twee tegelijk voor een hoek, bijvoorbeeld omhoog en links), klik je op de plek in het doel die je wilt dekken of druk je op de spatiebalk om groot te blijven.",
        "Je kunt kiezen vóór het schot: hij kiest zijn kant en duikt op het moment dat de schutter trapt. Wacht je het schot af, dan gaat hij meteen, iets sneller als de bal al dichtbij is, maar niet onbeperkt.",
        "Twee handschoenen op de bal houden hem vast: gevangen, in de duik gevangen of laag van de grond geplukt. Eén handschoen of de vingertoppen duwen hem weg. Langs de paal of over de lat getikt is ook een redding.",
        "Elke redding is 100 punten waard; een gevangen bal geeft 30 extra, een redding met de vingertoppen 50 en een redding uit de kruising 50. Reddingen op rij verhogen de reeksvermenigvuldiger tot vijf keer.",
      ],
      tips: [
        "Let in de laatste passen op de heupen van de schutter. Meestal wijzen ze waar de bal heen gaat, maar die van de Bluffer liegen: wacht bij hem het schot af.",
        "Lage schoten naast de paal zijn het moeilijkst te halen. Ga tegen de Goaltjesdief vroeg naar beneden, niet laat.",
        "Afstandsschoten fladderen en zakken aan het eind. Duik niet bij de eerste blik op de bal: geef hem even.",
        "Een bal die je niet kunt vangen, tik je beter opzij dan terug in het midden. Mik je duik iets buiten de lijn van de bal.",
        "De Redding van de dag heeft vijftien schoten, voor iedereen dezelfde. Hops kan laten zien waar elk schot de lijn passeert, maar dan telt je beurt als oefening.",
      ],
      faq: [
        ["Hoe speel je het keepersspel?", "Veeg (op je telefoon) of gebruik de pijltjes of een klik (op de computer) om naar het schot te duiken, en tik of druk op de spatiebalk om groot te blijven. Stop zoveel schoten op rij als je kunt; drie tegengoals beëindigen je beurt."],
        ["Is er elke dag een nieuwe keepersuitdaging?", "Ja. De Redding van de dag geeft iedereen één keer per dag dezelfde vijftien schoten, en je punten gaan naar de dagranglijst."],
        ["Tegen wie speel ik?", "SPELEN zoekt een tegenstander die precies dezelfde schoten krijgt als jij; wie meer reddingen heeft, wint, en de uitslag telt op de online ranglijst. Speel met een vriend geeft je een code om naar iemand te sturen die je kent."],
        ["Is het gratis?", "Ja. Keeper is gratis op telefoon en computer, zonder download en zonder account om te spelen."],
      ],
    },
    footballquiz: {
      intro:
        "Speel gratis de Voetbalquiz: een strafschoppenserie waarin elk schot een vraag over voetballers is. De vier antwoorden staan in de vier hoeken van het doel; het goede is een goal, een fout antwoord houdt de keeper tegen. Er zijn vragen over clubs, landen, competities, posities, leeftijd, selecties en winnaars van het WK of de Champions League. Neem de tien strafschoppen van vandaag of speel een wedstrijd: vijf schoten elk, dan sudden death.",
      howTo: [
        "Lees de vraag en tik op het antwoord in de hoek waarin je wilt schieten. Op een computer kan het ook met 1 tot 4.",
        "Je hebt 8 seconden per schot. Goed is een goal, fout of geen antwoord is gekeerd.",
        "In een wedstrijd schieten jullie om de beurt. Bij het schot van de tegenstander houd je hem als je eerder goed antwoordt.",
        "Na vijf schoten wint wie het vaakst scoorde; bij gelijkspel sudden death.",
      ],
      tips: [
        "Clubvragen tellen alle clubs waar hij gespeeld heeft.",
        "De competitie is waar hij nu speelt.",
        "Bij het schot van de tegenstander telt alleen snelheid.",
      ],
      faq: [
        ["Hoe werkt de strafschoppenserie van de quiz?", "Elke strafschop is een vraag met vier antwoorden in de hoeken. Goed is een goal, fout is gekeerd."],
        ["Is er elke dag een nieuwe quiz?", "Ja, tien dezelfde strafschoppen voor iedereen, één poging per dag."],
      ],
    },
    gkquiz: {
      intro:
        "Speel de algemene kennis quiz gratis online: elke dag tien vragen over wetenschap, geschiedenis, aardrijkskunde, kunst en boeken, sport, natuur, eten en ruimte. Elke vraag heeft vier antwoorden en 15 seconden; een goed antwoord levert 100 punten op en tot 50 extra voor snelheid, en na elke vraag zie je een weetje. De quiz van vandaag is voor iedereen gelijk en wisselt om middernacht, oefenrondes staan altijd open, en SPEEL EEN WEDSTRIJD zet je tegenover een tegenstander met dezelfde tien vragen.",
      howTo: [
        "Lees de vraag en tik op een van de vier antwoorden voor de tijd om is. Op een computer kun je ook 1 tot 4 indrukken.",
        "Een goed antwoord levert 100 punten op en tot 50 extra voor snelheid. Fout of geen antwoord levert niets op.",
        "Na elk antwoord kleurt het goede groen en verschijnt een weetje. Tik op Volgende voor de volgende vraag.",
        "Eén keer per dag kan Hops twee foute antwoorden wegstrepen in de quiz van vandaag of een oefenronde. Goed met zijn hulp telt half.",
      ],
      tips: [
        "Antwoord zodra je het zeker weet: de snelheidsbonus zakt elke seconde, en over tien vragen scheelt dat veel.",
        "Lees alle vier de antwoorden voor je tikt. De foute lijken goed, zoals een buurland of een schilder uit dezelfde tijd.",
        "Bewaar de hulp van Hops voor een lastig onderwerp: je krijgt die maar één keer per dag.",
        "Het register op de computer (of de eindkaart op je telefoon) laat zien welke onderwerpen je goed had. Oefen de rest.",
      ],
      faq: [
        ["Hoe werkt de algemene kennis quiz?", "Elke dag zijn er tien vragen uit acht onderwerpen, met vier antwoorden en 15 seconden. Een goed antwoord is 100 punten plus tot 50 voor snelheid, dus het maximum is 1.500."],
        ["Is er elke dag een nieuwe quiz?", "Ja. De tien vragen van vandaag zijn voor iedereen gelijk en wisselen om middernacht. De 200 vragen komen elke ronde in een nieuwe volgorde, dus je ziet wekenlang geen vraag terug."],
        ["Kan ik met een vriend spelen?", "Ja. Speel met een vriend geeft je een code en een link; jullie krijgen dezelfde tien vragen, ook in verschillende talen, en de meeste punten winnen."],
        ["Wie schrijft de vragen?", "Ze zijn geschreven voor GameLake en gecontroleerd in naslagwerken, met een weetje bij elk antwoord. Elke vraag staat in alle twaalf talen van de site."],
      ],
    },
    footballgrid: {
      intro:
        "Speel gratis Football Grid: voetbal boter-kaas-en-eieren waarin elk vakje een vraag is. Elke rij en elke kolom is een land, een club of een prestatie zoals het WK winnen, en jij noemt een voetballer die bij allebei past. Elke dag verschijnt er een nieuw rooster voor iedereen, hoe zeldzamer je antwoorden hoe beter je score, en SPEEL EEN WEDSTRIJD zet je tegenover een tegenstander in een 1 tegen 1 waarin drie op een rij wint.",
      howTo: [
        "Tik op een leeg vakje. De badges boven de kolom en aan het begin van de rij vertellen wat de speler nodig heeft: een club in zijn shirtkleuren, de vlag van een land of een trofee.",
        "Typ een naam en kies hem uit de lijst. Hij telt als hij voor de club speelde (ergens in zijn loopbaan), het land vertegenwoordigt of de prijs won.",
        "Het dagrooster geeft twaalf pogingen voor negen vakjes: een foute naam kost een poging en elke speler mag maar één keer.",
        "SPEEL EEN WEDSTRIJD zoekt een tegenstander. Om de beurt tik je op een vrij vakje en noem je een speler om het te pakken. Een foute naam of 20 seconden stilte geeft de beurt weg, en drie op een rij (of de meeste vakjes) wint.",
      ],
      tips: [
        "Begin met het vakje dat je het best kent. Elk gevuld vakje opent het rooster en spaart pogingen voor de moeilijke.",
        "Denk aan spelers die vaak van club wisselden: een rondreizende spits past vaak bij twee clubs tegelijk.",
        "Zeldzaamheid is het deel van de spelers dat dezelfde naam koos. Een ster is veilig, een vergeten naam scoort beter.",
        "In een wedstrijd ligt het middelste vakje in vier lijnen: pak het vroeg en blokkeer het vakje dat je tegenstander nodig heeft.",
      ],
      faq: [
        ["Hoe speel je voetbal boter-kaas-en-eieren?", "Elk vakje ligt waar een rij en een kolom elkaar kruisen. Noem een voetballer die bij allebei past, bijvoorbeeld een Braziliaan die bij Real Madrid speelde. In het dagrooster vul je alle negen; in een wedstrijd pakken twee spelers om de beurt vakjes en wint drie op een rij."],
        ["Waar komt de spelerslijst vandaan?", "Uit Wikidata en de lijsten van WK- en Champions League-winnaars op Wikipedia: meer dan 23.000 voetballers die voor de 48 grootste clubs speelden."],
        ["Wat betekent het percentage?", "Het laat zien hoeveel spelers van vandaag die voetballer voor dat vakje kozen. 5% of minder is zeldzaam, en je zeldzaamheid telt alle vakjes op (100 voor een gemist vakje): lager is beter."],
        ["Is het gratis, en wie is mijn tegenstander?", "Het is gratis op telefoon en computer, zonder download. SPEEL EEN WEDSTRIJD vindt binnen seconden een tegenstander, en Speel met een vriend geeft je een code om te sturen."],
      ],
    },
    colorlines: {
      intro:
        "Speel Kleurballen gratis online: schuif glazen ballen over een bord van 9 × 9 en zet vijf of meer van één kleur op een rij, in een kolom of diagonaal om ze weg te spelen en punten te scoren. Elke zet die niets wegspeelt, laat drie nieuwe ballen binnen, dus het bord loopt langzaam vol. Kies Makkelijk, Normaal of Moeilijk, speel het dagbord dat voor iedereen gelijk is of daag een vriend uit voor 75 zetten met dezelfde ballen.",
      howTo: [
        "Tik op een bal om hem op te tillen en dan op een leeg vak. Hij rolt er alleen heen als lege vakken een weg vormen (omhoog, omlaag, links of rechts).",
        "Zet vijf of meer ballen van dezelfde kleur op een rij, in een kolom of diagonaal: ze verdwijnen en leveren punten op.",
        "Speelt je zet niets weg, dan vallen de drie volgende ballen op willekeurige lege vakken.",
        "Het spel is uit als het bord vol is. Makkelijk heeft vijf kleuren, Normaal zes en Moeilijk zeven.",
      ],
      tips: [
        "Houd het midden vrij: ballen in de hoeken zijn lastig te verplaatsen.",
        "Bouw twee of drie rijen tegelijk, elk één of twee ballen van af.",
        "Kijk voor je zet naar de volgende drie en laat ruimte voor de kleur die eraan komt.",
        "Vast? Tik op het gezicht van Hops: hij wijst een goede zet aan, maar het spel telt dan als oefening.",
      ],
      faq: [
        ["Hoe speel je Kleurballen?", "Je verplaatst elke beurt één bal naar een leeg vak dat hij kan bereiken. Vijf of meer van één kleur op een lijn verdwijnen en leveren punten op. Speel je niets weg, dan komen er drie ballen bij; het spel stopt als het bord vol is."],
        ["Hoeveel punten levert een rij op?", "Vijf ballen geven 10 punten, zes 12, zeven 16, acht 22 en negen 30."],
        ["Is het gratis?", "Ja, gratis op telefoon en computer, zonder account en zonder download."],
        ["Hoe werkt de uitdaging?", "Jij en een vriend krijgen dezelfde ballen op dezelfde plekken. Ieder speelt 75 zetten en de hoogste score wint."],
      ],
    },
    colorbynumber: {
      intro:
        "Speel gratis kleuren op nummer online: kies een kleur, kleur elk vakje met dat nummer en zie de plaat verschijnen. 25 platen getekend voor GameLake in drie maten, elke dag een nieuwe plaat en een modus waarin tot vier vrienden samen dezelfde plaat kleuren.",
      howTo: [
        "Kies op de startkaart een maat (20, 32 of 48 vakjes per kant) en een plaat uit de galerij, of druk op Begin met kleuren.",
        "Tik op een kleur. De vakjes ervan lichten zacht op zodat je ze vindt.",
        "Tik op een vakje met dat nummer om het te kleuren, of sleep over een heel stuk. Alleen vakjes met het juiste nummer krijgen de kleur.",
        "Is een kleur af, dan wordt de volgende voor je gekozen. Kleur alle vakjes om de plaat af te maken.",
      ],
      tips: [
        "Sleep langs de rijen: één veeg kleurt alle juiste vakjes onder je vinger en slaat de rest over.",
        "Knijp, gebruik het scrollwiel of de toetsen + en - om in te zoomen op de grote platen van 48 × 48; de toetsen 1 tot 9 kiezen kleuren.",
        "Mis je nog een paar vakjes? Tik op Hops: hij wijst het dichtstbijzijnde aan en brengt het in beeld.",
        "Je voortgang wordt bij elke plaat bewaard, dus je kunt er een half af laten en later verdergaan.",
      ],
      faq: [
        ["Hoe werkt kleuren op nummer?", "Elk vakje van de plaat heeft een nummer en elk nummer is een kleur in de lijst. Kies een kleur, kleur alle vakjes met dat nummer en de plaat verschijnt terwijl de kleuren zich vullen."],
        ["Is het gratis?", "Ja. Alle platen en maten zijn gratis, zonder account en zonder download, op telefoon of computer."],
        ["Kan ik samen met vrienden kleuren?", "Ja. Kies Samen kleuren, stuur de link en tot vier mensen kleuren tegelijk dezelfde plaat, ieder met een penseel en een cursor die de anderen zien. Op lege plekken kleurt Hops mee."],
        ["Is er een plaat van de dag?", "Ja. Iedereen krijgt elke dag dezelfde plaat in de maat Normaal. Maak hem af om je dagelijkse reeks vast te houden."],
      ],
    },
    stop: {
      intro:
        "Speel het categorieënspel gratis online: één letter, acht categorieën en een race om ze allemaal te vullen. Schrijf een land, een stad, een dier en meer met die beginletter en druk op STOP voor iemand anders dat doet. Tegen Hops op Makkelijk, Normaal of Moeilijk, met de letter van vandaag of online met 2 tot 8 vrienden.",
      howTo: [
        "Kies het niveau van Hops en druk op Spelen. Op de gouden tegel verschijnt een letter.",
        "Schrijf bij elke categorie een antwoord dat met die letter begint. Het groene vinkje betekent dat de beginletter klopt.",
        "Zijn alle acht gevuld, druk dan op STOP. De anderen hebben nog drie seconden voor hun woord.",
        "Daarna vergelijken we: een antwoord dat niemand anders heeft is 10 punten, een gedeeld antwoord 5, leeg of fout 0. Een spel heeft vijf letters.",
      ],
      tips: [
        "Vul eerst de makkelijke categorieën (voornamen, landen, dieren) en kom dan terug voor de lastige.",
        "Bijzondere antwoorden tellen dubbel: Malta wint van Marokko als iedereen Marokko schrijft.",
        "Let op de anderen: is iemand bijna klaar, schrijf dan liever iets in elke regel dan het perfecte woord.",
        "Kleuren en dingen in huis zijn bij sommige letters schaars. Tinten tellen mee: mint, mosterd, magenta.",
      ],
      faq: [
        ["Hoe speel je het categorieënspel?", "Er wordt een letter getrokken en iedereen schrijft bij elke categorie een woord met die beginletter: land, stad, dier, naam enzovoort. Wie als eerste alles heeft, roept STOP, en unieke antwoorden leveren het meest op."],
        ["Is dit hetzelfde als Pim Pam Pet of Stad Land Rivier?", "Het lijkt er sterk op: het is het klassieke spel met pen en papier. Hier speel je het gratis en zonder kaartjes."],
        ["Wat als mijn antwoord niet wordt goedgekeurd?", "Hops controleert de antwoorden met zijn boekje. Staat het jouwe er niet in terwijl het klopt, tik dan op Telt mee: het telt, en dat spel wordt een oefenspel zodat de ranglijst eerlijk blijft."],
        ["Kan ik online met vrienden spelen?", "Ja. Tik op Online op de startkaart en stuur de link. 2 tot 8 mensen krijgen dezelfde letter, niemand ziet de woorden van de anderen voor het einde en iedereen kan een twijfelachtig antwoord doorstrepen. Hops neemt lege plekken."],
        ["Is er een dagopdracht?", "Ja. Elke dag krijgt iedereen dezelfde letter en categorieën, met 90 seconden om ze te vullen. Je punten komen op de dagranglijst."],
      ],
    },
    yutnori: {
      intro:
        "Speel Yut Nori gratis online, het Koreaanse bordspel van het maannieuwjaar (Seollal). Gooi vier houten stokjes, zet je vier pionnen over het bord met 29 plekken en breng ze allemaal eerder thuis dan de rest. Speel tegen Hops op Makkelijk, Normaal of Moeilijk, om de beurt met 2 tot 4 spelers op één apparaat of online met vrienden.",
      howTo: [
        "Druk op Gooi de stokjes. De platte kanten die boven liggen bepalen de zet: Do 1, Gae 2, Geol 3, Yut 4 (alle vier) en Mo 5 (geen). Ligt alleen het gemerkte stokje plat boven, dan is het Back-do: één vak terug.",
        "Yut en Mo gooien nog een keer, dus een beurt kan meerdere worpen sparen. Gebruik ze in elke volgorde: kies een worp en tik de pion aan. Op een telefoon toont de eerste tik waar hij landt, de tweede zet hem.",
        "Land op een pion van een ander om hem terug naar de start te sturen en gooi opnieuw. Land op je eigen pion om ze te stapelen: daarna lopen ze samen.",
        "Stop precies op een hoek en die pion neemt de volgende keer de kortere weg door het midden. Ga voorbij de starthoek en de pion is thuis. Wie eerst alle vier pionnen thuis heeft, wint.",
      ],
      tips: [
        "Stoppen op de eerste hoek (5 plekken) is de beste worp: de diagonaal door het midden maakt de reis 11 plekken in plaats van 20.",
        "Stapels zijn snel maar riskant: één keer geslagen en alle pionnen van de stapel moeten terug.",
        "Bewaar Back-do voor een pion net voorbij de start: één vak terug zet hem op de starthoek, één stap van thuis.",
        "Met meerdere worpen gespaard: gebruik de grote om een hoek te halen en de kleine om te slaan.",
      ],
      faq: [
        ["Hoeveel pionnen heeft elke speler?", "Vier. Ze wachten naast het bord tot een worp ze binnenhaalt."],
        ["Wat is Back-do?", "Als alleen het gemerkte stokje plat boven ligt: één pion gaat één vak terug. Zonder pion op het bord gebeurt er niets."],
        ["Kan ik met vrienden spelen?", "Ja. Tot vier spelers om de beurt op één apparaat, of online: nodig vrienden uit of gebruik snel spel, Hops vult lege plekken."],
        ["Is het eerlijk?", "Elke worp is toeval. Online gooit de tafel de stokjes, dus niemand kan een worp kiezen."],
      ],
    },
    shogi: {
      intro:
        "Speel shogi gratis online: Japans schaken. Elke kant heeft een koning, twee gouden en twee zilveren generaals, twee paarden, twee lansen, een toren, een loper en negen pionnen op een bord van 9 bij 9. Het bijzondere: stukken die je slaat wisselen van kant en kun je terug op het bord plaatsen. Speel tegen Hops op Makkelijk, Normaal of Moeilijk, met z'n tweeën op één apparaat of online met een vriend.",
      howTo: [
        "Kies het niveau van Hops en druk op Spelen. Jij bent sente (▲) en zet als eerste vanaf onderen.",
        "Tik een van je stukken aan: groene velden tonen waar het heen kan. Tik er een aan om te zetten.",
        "Geslagen stukken gaan naar je standaard (komadai). Tik er in je beurt een aan en dan een leeg veld om het te plaatsen.",
        "Komt een stuk in de laatste drie rijen, zet het daarbinnen of gaat het eruit, dan mag het promoveren: het bord vraagt het. Pionnen, lansen en paarden die anders geen zet meer hebben, moeten promoveren.",
        "Zet de koning mat om te winnen. Je mag je koning niet schaak laten staan, geen twee ongepromoveerde pionnen op één lijn hebben en niet matzetten door een pion te plaatsen.",
      ],
      tips: [
        "Bouw een kasteel: zet je koning opzij achter goud en zilver voordat je aanvalt.",
        "Toren en loper zijn je sterkste stukken; gepromoveerd worden ze draak en drakenpaard, die ook één veld in elke richting gaan.",
        "Een stuk in de hand is vaak meer waard dan een op het bord: je plaatst het precies waar het pijn doet.",
        "Gebruik Hint als je leert: Hops laat een goede zet zien en zegt waarom. Terugnemen draait je laatste zet terug.",
      ],
      faq: [
        ["Hoe verschilt shogi van schaken?", "Geslagen stukken komen terug als die van jou, de meeste promoveren in de laatste drie rijen en er is geen rokade of pat: wie geen geldige zet heeft, verliest."],
        ["Wat doet promoveren?", "Pion, lans, paard en zilver gaan gepromoveerd als goud. De toren krijgt een stap schuin (draak), de loper een stap recht (drakenpaard). Goud en koning promoveren nooit."],
        ["Wat is nifu?", "Je mag geen twee eigen ongepromoveerde pionnen op dezelfde lijn hebben, dus je plaatst geen pion waar je er al een hebt."],
        ["En als de stelling zich herhaalt?", "Vier keer dezelfde stelling is sennichite, remise, tenzij één kant elke zet schaak gaf: dan verliest die kant."],
      ],
    },
    go: {
      intro:
        "Speel gratis Go online, het eeuwenoude bordspel om gebied. Twee spelers leggen om de beurt zwarte en witte stenen op de snijpunten; stenen bewegen nooit, maar een groep zonder leeg punt ernaast wordt geslagen. Wie meer van het bord omsluit, wint. Speel op 9×9, 13×13 of 19×19 tegen Hops op Makkelijk, Normaal of Moeilijk, met z'n tweeën op één apparaat of online met een vriend.",
      howTo: [
        "Kies de bordgrootte en het niveau van Hops en druk op Spelen. Jij bent Zwart en begint.",
        "Tik op een punt om een steen te leggen (op een telefoon toont de eerste tik de steen en legt de tweede hem neer).",
        "De lege punten naast een groep zijn haar vrijheden. Bezet je de laatste, dan wordt de groep geslagen en gaan de stenen als gevangenen in je kom.",
        "Je mag geen steen leggen die geen vrijheden heeft, tenzij hij slaat, en een losse steen niet meteen terugslaan (ko): speel eerst ergens anders.",
        "Is er niets groots meer over, pas dan. Twee keer achter elkaar passen beëindigt het spel: gebied en gevangenen tellen, en Wit krijgt 6,5 punt komi omdat het als tweede speelt.",
      ],
      tips: [
        "Begin in de hoeken en daarna langs de randen: daar maken stenen het goedkoopst gebied.",
        "Houd je groepen verbonden en geef elke groep ruimte voor twee losse ogen: een groep met twee ogen kan nooit geslagen worden.",
        "Tel de vrijheden voor je aanvalt. Wie er meer heeft, wint meestal de race.",
        "Gebruik de tip terwijl je leert: Hops wijst een goed punt aan en zegt waarom. Terugnemen draait je laatste zet terug. Begin op 9×9.",
      ],
      faq: [
        ["Hoe win je bij Go?", "Met de meeste punten aan het eind: de lege punten die je stenen omsluiten (gebied) plus de geslagen stenen. Wit telt 6,5 punt komi mee, dus gelijkspel bestaat niet."],
        ["Wat is ko?", "Als een losse steen één steen slaat en meteen teruggeslagen kan worden, moet de ander eerst ergens anders spelen. Zo herhaalt het spel zich niet eindeloos."],
        ["Met welk bord begin ik?", "9×9 duurt ongeveer tien minuten en leert je snel de regels. 13×13 is de volgende stap en 19×19 is het volle toernooibord."],
        ["Hoe worden dode stenen geteld?", "Als jullie allebei passen, telt GameLake het bord: stenen die niet kunnen ontsnappen gaan eraf als gevangenen en hun punten tellen als gebied. Het eindscherm laat het gebied van beide kanten zien."],
      ],
    },
    janggi: {
      intro:
        "Speel Janggi gratis online, het Koreaanse schaken. Elke kant heeft een generaal in een paleis, twee wachters, twee olifanten, twee paarden, twee wagens, twee kanonnen en vijf soldaten op een bord van 9 bij 10 punten. Zet de andere generaal klem voordat de jouwe valt. Speel tegen Hops op Makkelijk, Normaal of Moeilijk, met z'n tweeën op één apparaat of online met een vriend.",
      howTo: [
        "Kies het niveau van Hops en je opstelling (aan welke kant paarden en olifanten beginnen) en druk op Spelen. Groen (Cho) begint.",
        "Tik een van je stukken aan: stippen tonen waar het heen kan, een ring markeert wat je kunt slaan. Tik een stip om te zetten.",
        "De generaal en de wachters blijven in het paleis en gaan één punt langs de lijnen, ook diagonaal. De wagen gaat in een rechte lijn zo ver hij wil. Het kanon moet precies één stuk overspringen, nooit een ander kanon.",
        "Paarden gaan één punt recht en één schuin, olifanten één recht en twee schuin. Een stuk op de weg blokkeert ze. Soldaten gaan vooruit of opzij.",
        "Schaakmat wint. Sta je niet schaak, dan mag je passen. Staan de generaals tegenover elkaar op een open lijn, dan moet de volgende zet dat breken, anders beslissen de punten.",
      ],
      tips: [
        "De wagens zijn je sterkste stukken: open hun lijnen vroeg en breng ze naar het midden.",
        "Het kanon heeft een scherm nodig. Houd een stuk ervoor om aan te vallen, en haal het scherm weg als een kanon van de ander op jou mikt.",
        "Let op de diagonalen van het paleis: wagens, kanonnen en soldaten breken daar binnen.",
        "Ruil stukken als je op punten voor staat; rood (Han) begint met 1,5 punt voorsprong omdat het als tweede zet.",
      ],
      faq: [
        ["Is Janggi hetzelfde als Chinees schaken?", "Ze hebben een gezamenlijke voorouder en bijna dezelfde stukken, maar Janggi heeft geen rivier, het kanon springt altijd, olifanten gaan verder en de generaal begint in het midden van het paleis."],
        ["Hoeveel zijn de stukken waard?", "Wagen 13, kanon 7, paard 5, olifant 3, wachter 3, soldaat 2. Rood telt er 1,5 bij omdat het als tweede zet, dus gelijkspel bestaat niet."],
        ["Mag ik passen?", "Ja, als je niet schaak staat. Passen beide kanten na elkaar, dan beslissen de punten."],
        ["Wat is bikjang?", "Als de twee generaals tegenover elkaar staan op een lijn zonder iets ertussen. De andere kant moet dat met de volgende zet breken, anders beslissen de punten."],
      ],
    },
    lanternnight: {
      intro:
        "Speel Lantern Night gratis online: een idle clicker over kettingreacties, in een 3D-grachtenstad op feestavond. De stad begint donker, met een paar papieren lantaarns aan een touw en een paallantaarn op de kade. Tik op een lantaarn en zijn gloed steekt elke lantaarn binnen bereik aan; die steken hun buren aan en de vlam loopt door. Elke lantaarn die aangaat levert licht op, en elke lantaarn in een keten levert iets meer op dan de vorige, dus één goede tik is meer waard dan honderd snelle. Geef licht uit aan meer lantaarns, een langere gloed en opstekers die doorgaan terwijl je weg bent. Lange ketens sturen wensballonnen omhoog, en is de lucht vol, dan trekt het feest naar een nieuwe stad. Geen download.",
      howTo: [
        "Druk op Spelen en tik op een lantaarn. Zijn gloed steekt de buren aan, en die de volgende: de lengte van de keten staat boven de stad.",
        "Open onderaan het tabblad Lantaarns en koop papieren lantaarns. Elke lantaarn komt naast de andere aan de touwen, zo worden ketens langer. Paallantaarns, bruglichten, drijvende lantaarns, vliegerlantaarns en de grote lantaarn gaan open als je licht verzamelt.",
        "Een lantaarn brandt een paar seconden, gaat uit en kan weer aan. Een lantaarn die nog brandt, geeft de vlam door maar levert niets op.",
        "Het tabblad Stad maakt alle lantaarns beter: Langere gloed reikt verder, Helderder papier vermenigvuldigt het licht, Trage vlam houdt ze langer aan en de Feesttrom laat lange ketens meer opleveren.",
        "Bij Helpers neem je lantaarnopstekers aan. Ze steken om de paar seconden een lantaarn aan en werken tot acht uur op halve snelheid door terwijl je weg bent.",
        "Ketens van 40 lantaarns of meer sturen een wensballon omhoog en leveren een kwart meer op. Is de lucht vol, tik dan op Volgend feest en kies de volgende stad.",
      ],
      tips: [
        "Sluiten twee groepen lantaarns niet aan, dan maakt één stap Langere gloed er vaak één grote keten van.",
        "Wacht tot de lantaarns uitgaan voor je weer tikt: een brandende groep levert niets op.",
        "Neem vroeg een opsteker aan: zelfs één houdt de stad aan de praat.",
        "Vliegerlantaarns reiken drie keer zo ver en brengen de keten naar de overkant.",
        "Vast? Tik op Hops: Teach me omcirkelt de lantaarn met de langste keten of de aankoop die zich het snelst terugbetaalt.",
      ],
      faq: [
        ["Wat is een idle clicker?", "Een spel waarin je begint met tikken en daarna je verdiensten uitgeeft aan dingen die zelf blijven verdienen, zodat het doorgaat als je weg bent. In Lantern Night is licht het geld."],
        ["Hoe werken ketens?", "Elke lantaarn heeft een bereik. Een brandende lantaarn steekt elke donkere binnen bereik aan, de een na de ander, en elke levert iets meer op dan de vorige."],
        ["Wat houd ik als het feest verhuist?", "Een blijvende bonus van 50% licht per voltooid feest, je lantaarnboek en je records. Licht, lantaarns en verbeteringen beginnen opnieuw in een stad met een andere indeling."],
        ["Wat is het lantaarnboek?", "Ketens van 20 lantaarns of meer vinden soms een ontwerp. Er zijn er 30 en elk geeft voorgoed 3% meer licht."],
        ["Gaat het door als ik het spel sluit?", "Ja, als je opstekers hebt: ze steken tot acht uur lang op halve snelheid lantaarns aan (langer met Lange nacht)."],
        ["Kan ik tegen een vriend spelen?", "Ja. Met Daag een vriend uit krijgen jullie drie minuten lang dezelfde stad; wie het meeste licht verzamelt, wint."],
      ],
    },
    candycounter: {
      intro:
        "Speel Candy Counter gratis online: een idle clicker-spel in een snoepwinkel. Je begint met een hoekkraampje en een lege toonbank. Tik op de toonbank om suiker te trekken, geef het uit aan snoepmachines die zelf suiker maken en laat het kraampje uitgroeien tot snoepwinkeltje, snoepwinkel, banketbakkerij en uiteindelijk een snoeppaleis. Elke machine heeft een eigen smaak, en twee machines naast elkaar maken een mengsel: aardbei naast citroen is roze limonade, chocolade naast munt is muntchocolade. Sleep de machines langs de toonbank om alle 21 mengsels te vinden, serveer bestellingen, start het spitsuur en open daarna een winkel in een grotere stad, met suikersterren die voorgoed blijven. Geen download, en de machines werken door terwijl je weg bent.",
      howTo: [
        "Druk op Spelen en tik op de toonbank: elke tik trekt suiker. Spatie of Enter op een toetsenbord doen hetzelfde.",
        "Open onderaan het tabblad Machines en koop de toffeehaak. Die maakt elke seconde suiker. Opnieuw kopen verhoogt zijn niveau; elke 25 niveaus verdubbelt hij.",
        "Elke fase van de winkel heeft plek voor meer machines: twee bij het kraampje, vier in het snoepwinkeltje, vijf in de snoepwinkel en zeven in de banketbakkerij.",
        "Machines naast elkaar maken een mengsel en allebei maken ze meer. Sleep een machine naar links of rechts om haar buren te veranderen. De labels op de toonbank tonen elk mengsel en hoeveel het vermenigvuldigt.",
        "De eerste keer dat twee smaken naast elkaar staan, komt het mengsel in het receptenboek: +4% suiker voorgoed, in elke winkel die je opent.",
        "Af en toe wil een klant een mengsel. Zet die twee smaken naast elkaar en tik op Serveren voordat de balk op is.",
        "Het spitsuur vult zich terwijl je speelt. Start het voor vijf keer zoveel suiker gedurende 30 seconden. In het snoeppaleis kun je een winkel in een grotere stad openen en suikersterren krijgen (elk +50% suiker, voorgoed).",
      ],
      tips: [
        "Zet je grootste machine tussen de twee smaken die het best bij haar passen: elke machine telt de mengsels aan beide kanten.",
        "Chocoladesinaasappel en muntchocolade zijn de sterkste mengsels. Vanille past bij bijna alles.",
        "Probeer vroeg nieuwe paren. Elk mengsel in het receptenboek geeft +4% suiker voorgoed, ook als je de machines daarna weer uit elkaar zet.",
        "Bewaar het spitsuur voor vlak na een grote aankoop, als je machines het meest maken.",
        "Bestellingen betalen goed: komt er een binnen, schuif dan een machine, serveer en zet haar terug als je wilt.",
        "Vast? Tik op Hops: Teach me laat zien welke machine je waarheen moet schuiven, welke bestelling je kunt serveren of welke aankoop zich het snelst terugverdient.",
      ],
      faq: [
        ["Wat is een idle clicker-spel?", "Een spel waarin je begint met tikken en daarna wat je verdient uitgeeft aan dingen die zelf blijven verdienen, zodat het doorgaat als je weg bent. In Candy Counter is suiker het geld en bouw je een snoepwinkel op."],
        ["Hoe werken mengsels?", "Elke machine heeft een smaak. Twee machines naast elkaar op de toonbank maken een mengsel en allebei maken ze meer: van ×1,25 bij een mild mengsel tot ×2 bij chocoladesinaasappel of muntchocolade. Een machine in het midden telt de mengsels aan beide kanten."],
        ["Hoeveel mengsels zijn er?", "21: alle paren van de zeven smaken (aardbei, citroen, sinaasappel, bosbes, vanille, chocolade en pepermunt). Het receptenboek toont de mengsels die je hebt gevonden."],
        ["Wat houd ik als ik een nieuwe winkel open?", "De suikersterren, het receptenboek en de winkelverbeteringen. Suiker en machines beginnen opnieuw, en de nieuwe winkel groeit sneller."],
        ["Gaat het spel door als ik het sluit?", "Ja. Als je terugkomt, hebben je machines tot acht uur lang op halve snelheid suiker gemaakt (langer met Suikerzakken)."],
        ["Waar wordt mijn voortgang bewaard?", "Om de paar seconden in deze browser, en op je GameLake-account als je er een hebt, zodat je op een ander apparaat verder kunt."],
        ["Is het spel voor iedereen hetzelfde?", "Ja. Prijzen, bestellingen en het spitsuur volgen vaste regels; niets verandert naargelang hoeveel of hoe vaak je speelt."],
      ],
    },
    starseed: {
      intro:
        "Speel Starseed gratis: een idle clicker game in een echt ogend 3D-sterrenstelsel. Je begint als een kleine rode dwerg. Tik waar je wilt en je ster trekt sterrenstof aan; geef het uit aan werelden die zelf stof winnen en zie je ster uitgroeien tot gele ster, witte ster en blauwe reus. Sleep de banen van de werelden in resonantie zodat ze elkaar vermenigvuldigen, tik op de ster als ze op een rij staan voor een ×10-vlam, vang kometen voor boosts en word een supernova om opnieuw te beginnen met een grotere ster en sterrenzaden die voor altijd blijven. De planeten dragen echte kaarten van Mars, de aarde, Saturnus, Jupiter en Neptunus. Zonder download, en je werelden werken door terwijl je weg bent.",
      howTo: [
        "Druk op Spelen en tik ergens in het stelsel: elke tik trekt sterrenstof naar je ster. Spatie of Enter op een toetsenbord doen hetzelfde.",
        "Open het tabblad Werelden in de balk onderaan en koop een rotswereld. Die wint elke seconde sterrenstof. IJswerelden, ringwerelden, verre werelden, oceaanwerelden en gasreuzen gaan open terwijl de ster groeit. Een maan verdubbelt de wereld waar hij omheen draait.",
        "Sleep een wereld naar binnen of naar buiten. Als twee naburige banen vastklikken op 2 : 1 of 3 : 2, wordt de baan goud en wordt alles wat je maakt vermenigvuldigd. Het paneel Resonantie toont elk paar.",
        "Afgestemde werelden staan elke 90 seconden op een rij. Tik precies dan op de ster voor een ×10-vlam (×3 als je net iets te vroeg of te laat bent).",
        "Tik op kometen als ze door het stelsel trekken: elke komeet geeft een flinke hoeveelheid sterrenstof en soms een boost.",
        "Het tabblad Ster verbetert de ster zelf: sterkere tikken, een corona die voor je tikt, meer kometen, sterkere resonantie en langer tellende tijd weg.",
        "Bij 500B massa kan je blauwe reus supernova worden. Je krijgt sterrenzaden (elk +50% stof, voor altijd) en begint een nieuw, sneller stelsel.",
      ],
      tips: [
        "Stem vroeg af. Twee werelden op 2 : 1 maken alles al 1,5 keer sterker, en elk nieuw paar vermenigvuldigt opnieuw.",
        "Niet elk paar past op 2 : 1: er is maar zoveel ruimte. Met een mix van 2 : 1 en 3 : 2 passen alle zes werelden afgestemd.",
        "Houd de uitlijningsklok rechtsboven in de gaten en houd je vinger klaar: een perfecte vlam vertienvoudigt alles gedurende 15 seconden.",
        "Manen zijn goedkoop voor wat ze doen. Koop er een zodra een wereld een groot deel van je opbrengst levert.",
        "Bewaar je boosts voor een goed moment: een Zonnevlam vlak na een grote aankoop, Baanslot terwijl je werelden verplaatst.",
        "Iets langer wachten dan 500B levert meer zaden op. Meer zaden maken het volgende stelsel veel sneller.",
        "Weet je niet wat je moet doen? Tik op Hops: Leer het me wijst de komeet, de baan om te slepen of de aankoop die zich het snelst terugbetaalt aan.",
      ],
      faq: [
        ["Wat is een idle clicker game?", "Een spel waarin je begint met tikken en daarna je opbrengst uitgeeft aan dingen die vanzelf blijven verdienen, zodat het doorgaat terwijl je weg bent. In Starseed is het geld sterrenstof en bouw je een sterrenstelsel."],
        ["Wat is baanresonantie?", "In echte stelsels draaien buurplaneten vaak in eenvoudige verhoudingen, zoals Neptunus en Pluto in 3 : 2. In Starseed vermenigvuldigen twee werelden waarvan de banen op 2 : 1 of 3 : 2 vastklikken al je sterrenstof."],
        ["Wat houd ik na een supernova?", "Je sterrenzaden, het leven dat je oceaanwerelden vonden, je boosts en je sterverbeteringen. Werelden en stof beginnen opnieuw, en het nieuwe stelsel groeit sneller."],
        ["Gaat het spel door als ik het sluit?", "Ja. Als je terugkomt, hebben je werelden tot acht uur lang op halve snelheid stof gewonnen (langer met Lange nacht)."],
        ["Zijn de planeten echt?", "De aarde wel: die gebruikt de Blue Marble- en Black Marble-kaarten van NASA, verlicht door je eigen ster. De andere werelden zijn voor GameLake gemaakt, naar Mars, Saturnus, Jupiter, Neptunus, een ijzige dwergplaneet en de maan."],
        ["Waar wordt mijn voortgang bewaard?", "Om de paar seconden in deze browser, en op je GameLake-account als je er een hebt, zodat je op een ander apparaat verder kunt."],
        ["Is het spel voor iedereen hetzelfde?", "Ja. Prijzen, kometen en uitlijningen volgen vaste regels; niets verandert door hoeveel of hoe vaak je speelt."],
      ],
    },
    puddle: {
      intro:
        "Speel Van Plas tot Zee gratis online: een idle klikspel in een echt ogende 3D-vallei. Tik op de regenwolk om het op een klein plasje te laten regenen, geef de druppels uit aan motregen, beekjes, rivieren en watervallen die vanzelf regenen, en zie het water een vijver, een meer, een groot meer en uiteindelijk een zee worden. Elke druppel blijft in de vallei, dus uitgeven maakt het water nooit kleiner, en de camera zoomt telkens verder uit. Geen download, en de vallei blijft regenen terwijl je weg bent.",
      howTo: [
        "Druk op Spelen en tik op de wolk (of ergens in de vallei). Elke tik laat druppels regenen; op een toetsenbord kan het ook met Spatie of Enter.",
        "Koop in het tabblad Regen regen die vanzelf valt: eerst motregen en dauw, daarna beekjes, bronnen, rivieren, watervallen, smeltende gletsjers, moessons en getijden als het water groeit.",
        "Laat ook de wolk groeien: elk niveau maakt elke tik sterker.",
        "Koop in het tabblad Vallei dingen voor de vallei: stapstenen, riet, een steiger, eenden, een roeiboot en meer. Alles verschijnt in de vallei en maakt alle regen sterker.",
        "Is de storm opgeladen, druk erop (of S) voor 30 seconden vijf keer zoveel regen.",
        "De ladder links toont plas, vijver, meer, groot meer en zee. Zoom met + en −, het muiswiel of twee vingers.",
      ],
      tips: [
        "Koop vroeg en vaak: regen die vanzelf valt laat het water groeien, ook als je niet tikt.",
        "Dingen voor de vallei vermenigvuldigen alles en zijn vaak beter dan nog een niveau regen.",
        "Tik veel in de eerste minuten: in het begin komt bijna alle regen van je tikken.",
        "Bewaar de storm voor vlak na een grote regenaankoop: hij vermenigvuldigt alles.",
        "Tik vaak om het valleiboek te vullen: elke vondst geeft 3% meer regen.",
        "Weet je niet wat je moet kopen? Tik op Hops: Leer het me licht de aankoop op die zich het snelst terugverdient.",
        "Kom later terug: terwijl je weg bent regent het tot acht uur lang op halve kracht.",
      ],
      faq: [
        ["Wat is een idle klikspel?", "Een spel waarin je eerst tikt en daarna je opbrengst uitgeeft aan dingen die vanzelf blijven opbrengen, zodat het doorgaat als je er niet bent. Hier is het geld regendruppels en bouw je een meer."],
        ["Wordt het meer kleiner als ik druppels uitgeef?", "Nee. Het water groeit met alle druppels die je ooit hebt verzameld; de druppels die je hebt bepalen alleen wat je kunt kopen."],
        ["Gaat het door als ik het spel sluit?", "Ja. Als je terugkomt, heeft het tot acht uur lang op halve kracht geregend."],
        ["Wat is het valleiboek?", "Een verzameling van 28 vondsten: vogels, vissen, planten, dieren en rare dingen. Ze duiken op terwijl je tikt en elke vondst maakt de regen 3% sterker."],
      ],
    },
    maze: {
      intro:
        "Speel gratis een doolhof online: breng de lantaarn 's nachts door een heggendoolhof, van de stenen lantaarn in de ene hoek naar de lichtende maanpoort in de andere. Elk doolhof heeft precies één weg naar buiten. Kies Makkelijk, Normaal of Moeilijk (een donkere nacht waarin alleen je lantaarn licht geeft), probeer het doolhof van de dag of speel tegen een vriend in hetzelfde doolhof.",
      howTo: [
        "Kies een grootte op de startkaart en druk op Spelen.",
        "Sleep je vinger of muis langs de paden. De lantaarn volgt het pad onder je vinger en gaat nooit door een heg. Met het toetsenbord glijdt een pijltjestoets je naar de volgende afslag.",
        "Vind de maanpoort in de andere hoek. De klok start bij je eerste stap en stopt bij de poort.",
        "In sommige doodlopende paden wachten vuurvliegjes. Vang de helft voor een tweede ster en ze allemaal voor de derde.",
      ],
      tips: [
        "Kijk voor je loopt: volg een pad met je ogen en kijk of het bij de poort komt.",
        "Loop je vast, ga dan terug naar de laatste splitsing. Het lichtspoor wordt korter als je teruggaat, dus je ziet altijd waar je vandaan kwam.",
        "Op Moeilijk is de nacht donker. Loop in korte stappen en let op de rand van het lantaarnlicht voor openingen.",
        "Vast? Leer het me verlicht de volgende stappen naar de uitgang, maar die ronde telt niet mee voor de ranglijst.",
      ],
      faq: [
        ["Is er altijd een uitgang?", "Ja. Elk doolhof is zo gemaakt dat er tussen twee plekken precies één weg is, dus er is altijd een weg van de start naar de poort."],
        ["Is het doolhof van de dag voor iedereen hetzelfde?", "Ja. Iedereen krijgt elke dag hetzelfde Normale doolhof en één poging. Je tijd gaat naar de dagranglijst."],
        ["Waar zijn de vuurvliegjes voor?", "Ze zijn niet verplicht. Eruit komen geeft één ster, de helft van de vuurvliegjes een tweede en allemaal een derde. De ranglijsten tellen alleen je tijd."],
        ["Kan ik tegen een vriend spelen?", "Ja. Daag een vriend online uit: jullie krijgen op hetzelfde moment hetzelfde doolhof, en wie het eerst bij de maanpoort is, wint."],
      ],
    },
    typing: {
      intro:
        "Oefen typen gratis: typ de regel op het papier zo snel en precies als je kunt en zie je snelheid in woorden per minuut en je nauwkeurigheid. Kies toetsposities, veelgebruikte woorden, korte zinnen of lange teksten, en probeer de dagopdracht: vijf zinnen, voor iedereen hetzelfde.",
      howTo: [
        "Kies een soort oefening op de startkaart en druk op Spelen.",
        "Typ de regel van het papier in het vak eronder. De tijd loopt vanaf je eerste toets.",
        "Goede letters worden groen, foute rood. Met Backspace kun je verbeteren, maar de fout telt mee voor je nauwkeurigheid.",
        "Is een regel klaar, dan komt de volgende. Aan het eind zie je je snelheid, nauwkeurigheid, tijd en de letters die je het vaakst miste.",
      ],
      tips: [
        "Leg je wijsvingers op de F en de J; de bobbeltjes op die toetsen helpen je ze te vinden zonder te kijken.",
        "Kijk naar het scherm, niet naar het toetsenbord. Op de computer licht de kaart onder het papier de volgende toets op en de vinger die hem indrukt.",
        "Ga langzamer tot je bijna geen fouten meer maakt. Nauwkeurigheid bouwt de gewoontes op die je snel maken.",
        "Kijk je naar het toetsenbord tijdens het typen, begin dan met Toetsposities.",
      ],
      faq: [
        ["Wat is een goede typsnelheid?", "Zo'n 40 woorden per minuut is gemiddeld. 60 of meer is snel, en veel professionals halen 70 tot 90."],
        ["Hoe wordt de snelheid geteld?", "Elke goede aanslag telt, en 5 aanslagen zijn één woord. Fouten die in een regel blijven tellen niet mee voor je snelheid."],
        ["Werkt het op een telefoon?", "Ja. Het toetsenbord van je telefoon typt in het vak. De toetsenbordkaart zie je alleen op een computer, en Toetsposities heeft een echt toetsenbord nodig."],
        ["Kan ik het tegen een vriend opnemen?", "Ja. Daag online een vriend uit: jullie typen dezelfde drie zinnen en wie het eerst klaar is, wint."],
      ],
    },
    fruitmerge: {
      intro:
        "Speel het watermeloen spel gratis online: laat fruit in de kist vallen en als twee dezelfde elkaar raken, smelten ze samen tot een grotere, van kers tot watermeloen. Houd het fruit zo lang mogelijk onder de rode lijn.",
      howTo: [
        "Schuif boven de kist en tik (of druk op spatie) om de vrucht te laten vallen.",
        "Twee dezelfde vruchten die elkaar raken worden de volgende.",
        "Grotere vruchten leveren meer punten op; de watermeloen is de grootste.",
        "Het spel stopt als er fruit boven de rode lijn blijft liggen.",
      ],
      tips: [
        "Houd grote vruchten onderin en langs de randen, kleine in het midden.",
        "Kijk naar de volgende vrucht (in het mandje) voor je loslaat.",
        "Laat kleine vruchten naast hun tweeling vallen zodat ze meteen samensmelten.",
        "Tik op Hops voor Leer het me: hij wijst een goede plek voor de vrucht in je hand.",
      ],
      faq: [
        ["Hoe maak je een watermeloen?", "Door twee meloenen samen te smelten. Elke vrucht smelt met zijn tweeling samen tot de volgende: kers, aardbei, druif, citroen, sinaasappel, appel, peer, perzik, ananas, meloen, watermeloen."],
        ["Is dit het watermeloen spel?", "Ja, het speelt als het bekende fruit-samensmeltspel: laten vallen, samensmelten en de watermeloen halen."],
        ["Wanneer is het spel afgelopen?", "Als een vrucht twee seconden boven de rode lijn blijft."],
        ["Is er een spel van de dag?", "Ja. De kist van de dag geeft iedereen hetzelfde fruit in dezelfde volgorde, met één poging per dag."],
        ["Wat betekent suika?", "Suika is Japans voor watermeloen; daarom heet het oorspronkelijke fruitspel Suika Game. Het Watermeloen Spel speel je hetzelfde: samenvoegen tot de watermeloen."],
        ["Kiest het spel fruit zodat ik verlies?", "Nee. Het fruit komt in een vaste willekeurige volgorde die nooit naar je kist kijkt: een goed potje hangt af van waar je laat vallen."],
      ],
    },
    lingle: {
      intro: "Speel Endless Lingle gratis: raad een woord van vijf letters in zes beurten, dan het volgende en het volgende, tot je er een mist. Raad je snel, dan gaan je overgebleven beurten mee naar het volgende woord. Gemaakt door Bastiaan Burghardt.",
      howTo: [
        "Typ een echt woord van vijf letters en druk op Enter. Groen: letter op de goede plek. Goud (met een stip): zit in het woord, maar elders. Grijs: zit er niet in.",
        "Raad het woord in zes beurten en het volgende woord verschijnt er direct onder. Het bord bewaart alle woorden die je hebt geraden.",
        "Houd je beurten over, dan gaan er tot drie mee naar het volgende woord. Je ziet ze als gestippelde rijen en als +1, +2 of +3 in de teller.",
        "Het potje eindigt bij het eerste woord dat je niet vindt. Je score is hoeveel woorden je op rij hebt geraden.",
        "De Dagreeks geeft iedereen vandaag dezelfde woorden, één poging. Zet extra beurten uit op het startscherm voor een moeilijker spel, of daag een vriend online uit met dezelfde woorden: de langste reeks wint.",
      ],
      tips: [
        "Raden in drie of vier beurten levert dubbel op: je scoort eerder en spaart beurten voor een lastig woord.",
        "Begin met een woord van vijf verschillende veelvoorkomende letters en probeer bij je tweede beurt vijf nieuwe.",
        "Vast? «Leer het me» laat een woord zien dat bij alle hints past; het potje telt dan als oefening.",
      ],
      faq: [
        ["Is Endless Lingle gratis?", "Ja. Speel gratis in de browser op je telefoon, tablet of computer, zonder downloaden."],
        ["Wie heeft Endless Lingle gemaakt?", "Bastiaan Burghardt, een onafhankelijke maker uit Nederland. Het origineel staat op endlesslingle.com."],
        ["Hoe werken extra beurten?", "Raad je een woord voor je zesde beurt, dan gaan je ongebruikte beurten mee naar het volgende woord, tot drie."],
        ["Kan ik tegen een vriend spelen?", "Ja. Kies Uitdaging op het startscherm en stuur de link: jullie krijgen dezelfde woorden en wie het langst doorgaat, wint."],
      ],
    },
    wordguess: {
      intro:
        "Speel Woord raden gratis online: raad het verborgen woord van 5 letters in 6 beurten, net als in het bekende woordspel van tv. Na elke gok zie je welke letters goed staan, welke in het woord zitten maar elders, en welke er niet in zitten. Elke dag een nieuw woord, plus onbeperkt oefenen van Makkelijk tot Moeilijk.",
      howTo: [
        "Typ een echt woord van 5 letters met het toetsenbord op het scherm (of je eigen toetsenbord) en druk op Enter.",
        "Elke tegel krijgt een kleur: groen betekent dat de letter op de goede plek staat, goud (met een klein puntje) betekent dat de letter in het woord zit maar op een andere plek, en grijs betekent dat de letter helemaal niet in het woord zit.",
        "Gebruik die hints voor je volgende gok. Je hebt 6 pogingen om het woord te vinden.",
        "Dubbele letters tellen apart: heeft het woord één E en gok je er twee, dan licht er maar één E op.",
        "Het dagelijkse woord is voor iedereen hetzelfde en verandert elke dag. Makkelijk, Gemiddeld en Moeilijk zijn oefenspellen die je zo vaak kunt herhalen als je wilt. Bij Moeilijk moet je elke hint die je hebt gevonden ook echt gebruiken.",
      ],
      tips: [
        "Begin met een woord met vijf verschillende, veelvoorkomende letters, zoals TOREN, KRANT of LADEN.",
        "Probeer bij je tweede gok vijf nieuwe letters in plaats van de letters die grijs werden opnieuw te gebruiken.",
        "Houd er rekening mee dat letters dubbel kunnen voorkomen. Zit je vast, dan kan een woord als APPEL of STEEN het antwoord zijn.",
        "Kom je er niet uit? Tik op Leer het me (Makkelijk en Gemiddeld) en Hops legt uit wat je al weet en stelt een woord voor dat bij alle hints past.",
      ],
      faq: [
        ["Is Woord raden gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Wanneer verandert het dagelijkse woord?", "Om middernacht, in je eigen tijd. Iedereen die in dezelfde taal speelt krijgt hetzelfde dagelijkse woord, dus je kunt je uitslag met vrienden vergelijken via de knop Delen."],
        ["Wat betekenen de kleuren?", "Groen: juiste letter, juiste plek. Goud met een puntje: de letter zit in het woord, maar ergens anders. Grijs: de letter zit niet in het woord."],
        ["Wat is het beste eerste woord?", "Een woord met vijf verschillende, veelvoorkomende letters, zoals TOREN, KRANT of LADEN, levert je de meeste informatie op. Gebruik bij je eerste gok liever geen dubbele letter."],
        ["Kan ik meer dan één woord per dag spelen?", "Ja. Het dagelijkse woord is er één keer per dag, maar met Makkelijk, Gemiddeld en Moeilijk krijg je een vers oefenwoord wanneer je maar wilt."],
        ["Lijkt Woord raden op Lingo?", "Ja, het werkt zoals het tv-spel Lingo: je raadt een verborgen woord en de kleuren laten zien welke letters op de goede plek staan, welke elders in het woord zitten en welke er niet in zitten. Hier speel je gratis online, alleen of tegen een vriend, met elke dag een nieuw woord."],
      ],
    },
    battleship: {
      intro:
        "Speel Zeeslag gratis online tegen Hops de schildpad: verstop je houten bootjes op de zeekaart en schiet om de beurt tot een vloot is gezonken. Het klassieke spel van schepen raden, gemaakt voor je telefoon. Je kunt Zeeslag ook online spelen met een vriend: stuur een link en je vriend doet mee vanaf elke telefoon of computer.",
      howTo: [
        "Jij en Hops verstoppen elk vijf bootjes op een zeekaart van 10×10: met een lengte van 5, 4, 3, 3 en 2. Bootjes raken elkaar nooit.",
        "Schud je bootjes door elkaar tot je tevreden bent over de opstelling en druk dan op Start het gevecht.",
        "Tik op een vakje in de wateren van Hops om te schieten. Een oranje markering is een treffer, een witte ring is mis.",
        "Na een treffer (of als je een bootje laat zinken) mag je nog een keer schieten. Na een misser is Hops aan de beurt om op jouw wateren te schieten.",
        "Laat alle bootjes van Hops zinken voordat hij de jouwe laat zinken en je wint. Makkelijk, Gemiddeld en Moeilijk bepalen hoe slim Hops mikt.",
      ],
      tips: [
        "Begin met een dambordpatroon: elk bootje is minstens twee vakjes lang, dus je hoeft maar om het andere vakje te raken om ze te vinden.",
        "Schiet na een treffer op de vier vakjes eromheen en volg de lijn zodra je een tweede treffer hebt.",
        "Bootjes raken elkaar nooit, dus de vakjes rondom een gezonken bootje zijn leeg. Verspil daar geen schoten aan.",
        "Bedenk laat in het spel waar het grootste bootje dat nog drijft zou passen en mik daar.",
        "Om online tegen een vriend te spelen, open je het tabblad Online, kies je Speel tegen een vriend en stuur je de link. Het spel begint zodra je vriend de link opent: jullie zetten allebei tegelijk je bootjes neer en drukken op Klaar!, daarna loopt er voor elk schot een klok van 30 seconden. Met Snel spelen word je gekoppeld aan de volgende speler die zoekt; komt er binnen 20 seconden niemand, dan neemt Hops de plek in.",
      ],
      faq: [
        ["Is Zeeslag gratis te spelen?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Hoe slim is Hops?", "Bij Makkelijk schiet Hops willekeurig, maar maakt hij bootjes af die hij raakt. Bij Gemiddeld zoekt hij volgens een patroon. Bij Moeilijk berekent hij waar jouw bootjes het meest waarschijnlijk liggen."],
        ["Is dit hetzelfde als Battleship?", "Het is het klassieke Zeeslag-spel, dat veel mensen ook kennen als Battleship, gespeeld op een zeekaart met speelgoedbootjes."],
        ["Kan ik Zeeslag online spelen met een vriend?", "Ja. Kies Online, dan Speel tegen een vriend, en stuur de link per bericht of chat. Je vriend tikt erop en het spel begint op zijn of haar telefoon of computer. Met Snel spelen krijg je juist een willekeurige tegenstander, en je winst tegen anderen komt op de online ranglijst."],
        ["Heb ik een account nodig om online te spelen?", "Nee. Het is gratis en je hoeft je nergens voor aan te melden: GameLake geeft elke speler automatisch een gastnaam. Er is geen open chat, alleen een paar vriendelijke emoticons. Later kun je een account maken om je voortgang op een ander apparaat te bewaren."],
      ],
    },
    "2048": {
      intro:
        "Speel 2048 gratis online in je browser: schuif de tegels, voeg gelijke getallen samen en werk toe naar de gouden 2048-tegel. Snel te leren, lastig om mee te stoppen en gemaakt voor swipen op je telefoon.",
      howTo: [
        "Swipe omhoog, omlaag, naar links of naar rechts (of gebruik de pijltjestoetsen) om alle tegels op het bord zo ver mogelijk te laten schuiven.",
        "Raken twee tegels met hetzelfde getal elkaar, dan smelten ze samen tot één tegel met de dubbele waarde: 2 en 2 worden 4, 4 en 4 worden 8, enzovoort.",
        "Na elke zet verschijnt er een nieuwe 2 (soms een 4) op een leeg vakje.",
        "Haal de 2048-tegel om te winnen en ga daarna gerust door voor een hogere score. Het spel is afgelopen als het bord vol is en er niets meer samen kan.",
        "Makkelijk gebruikt een ruimer bord van 5×5, Gemiddeld het klassieke 4×4. Bij beide kun je je laatste zet ongedaan maken. Moeilijk en de Dagelijkse puzzel zijn 4×4 zonder ongedaan maken.",
      ],
      tips: [
        "Kies een hoek en houd je grootste tegel daar. In de meeste goede potjes wordt alles naar één hoek toe opgebouwd.",
        "Gebruik vooral twee richtingen (bijvoorbeeld omlaag en naar links) en pak de derde alleen als het echt niet anders kan.",
        "Houd de rij naast je grote tegel vol en op volgorde, zodat de tegels als een kettingreactie naar de hoek samensmelten.",
        "Jaag niet op kleine combinaties midden op het bord: ze verspreiden je tegels en vullen de ruimte.",
      ],
      faq: [
        ["Is 2048 gratis te spelen?", "Ja. Speel 2048 gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Wat gebeurt er als ik 2048 haal?", "Dan heb je gewonnen! Je kunt doorspelen om 4096 en hoger te bouwen en je score verder op te krikken."],
        ["Is er een dagelijkse 2048?", "Ja. In de Dagelijkse puzzel krijgt iedereen dezelfde nieuwe tegels op dezelfde plekken, dus de scores op de ranglijst zijn een eerlijke strijd."],
        ["Kan ik een zet ongedaan maken?", "Bij Makkelijk en Gemiddeld kun je je laatste zet ongedaan maken. Bij Moeilijk en de Dagelijkse puzzel kan dat niet."],
      ],
    },
    nonograms: {
      intro:
        "Speel Nonogram gratis online in je browser: gebruik de getallen als aanwijzing om te bepalen welke vakjes je invult en maak zo een verborgen plaatje, van een kikkertje tot een vuurtoren. Elke puzzel los je op met pure logica, zonder gokken, met Makkelijk, Gemiddeld, Moeilijk en een Dagelijkse puzzel.",
      howTo: [
        "De getallen naast elke rij en boven elke kolom geven de blokken ingevulde vakjes in die lijn, op volgorde. “3 1” betekent een blok van 3, minstens één leeg vakje, en dan een blok van 1.",
        "Tik op een vakje om het in te vullen, of sleep over een rij of kolom om er meerdere tegelijk in te vullen.",
        "Schakel over naar ✕ (of houd ingedrukt) om vakjes te markeren die je zeker leeg weet. Kruisjes laten zien waar blokken nog kunnen komen.",
        "Kloppen alle rijen en kolommen met hun getallen, dan verschijnt het verborgen plaatje in kleur.",
        "Makkelijk (5×5 tot 8×8) en Gemiddeld (10×10) tonen fouten meteen; bij Gemiddeld en de Dagelijkse puzzel heb je drie levens. Moeilijk (15×15) controleert niets totdat het plaatje klopt.",
      ],
      tips: [
        "Begin met de grote getallen. In een rij van 10 beslaat een 7 altijd de middelste 4 vakjes, waar hij ook begint: tel van beide kanten en vul de overlap in.",
        "Zoek lijnen die precies vol zijn: in 10 vakjes is “4 5” plus één leeg vakje samen 10, dus de hele rij ligt vast.",
        "Zijn alle blokken van een lijn getekend, kruis dan de rest af. Met Auto ✕ gebeurt dat vanzelf.",
        "Kruis vakjes af die geen enkel blok kan bereiken, en de vakjes aan weerszijden van een blok dat al compleet is.",
        "Wissel af tussen rijen en kolommen: elk vakje dat je invult of afkruist geeft nieuwe informatie voor de andere richting.",
        "Zit je vast? Tik op Leer het me en Hops laat zien welk vakje je als volgende kunt bepalen, en welke truc je daarvoor gebruikt.",
      ],
      faq: [
        ["Wat is een nonogram?", "Een nonogram, ook wel Japanse puzzel, is een logische plaatjespuzzel. Getallen bij elke rij en kolom vertellen hoeveel vakjes achter elkaar zijn ingevuld, en als je alles oplost, verschijnt er een pixelplaatje. Je kent ze misschien ook als hanjie, griddlers of picross."],
        ["Hoe los je een nonogram op?", "Begin met de grootste getallen en vul de vakjes in die sowieso gevuld moeten zijn, waar het blok ook komt (de overlap). Kruis vakjes af die niet gevuld kunnen zijn en wissel dan steeds af tussen rijen en kolommen, zodat je met wat je hebt gevonden meer kunt invullen."],
        ["Moet je bij nonogrammen gokken?", "Hier niet. Elke nonogram op GameLake is door een oplosprogramma gecontroleerd: er is één enkele oplossing, die je lijn voor lijn kunt bereiken. Gokken hoeft dus nooit."],
        ["Wat betekent een 0 in een nonogram?", "Een 0 betekent dat er in die lijn helemaal geen vakjes zijn ingevuld, dus je kunt elk vakje erin afkruisen."],
        ["Is Nonogram gratis te spelen?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account. Elke dag is er een nieuwe Dagelijkse puzzel."],
      ],
    },
    blockpuzzle: {
      intro:
        "Speel Blokpuzzel gratis online: sleep blokken van gekleurd glas in een 9×9-glas-in-loodraam, vul rijen, kolommen en 3×3-vakken om ze te wissen en maak combo’s voor een hoge score. Geen download, gemaakt voor je telefoon en elke dag een nieuwe Dagelijkse puzzel. Ken je Block Blast? Dit is hetzelfde vul-en-wis-plezier, gratis in je browser.",
      howTo: [
        "Je krijgt steeds drie stukken. Sleep er een naar het bord en laat los waar de schaduw laat zien dat hij komt te liggen.",
        "Vul een hele rij, een hele kolom of een van de negen 3×3-vakken, dan verdwijnen die blokken en is er weer ruimte.",
        "Wis met één stuk meerdere lijnen tegelijk voor een combo, en blijf zet na zet wissen voor een reeksbonus.",
        "Heb je alle drie de stukken geplaatst, dan krijg je drie nieuwe. Stukken kun je niet draaien.",
        "Het spel is afgelopen als geen enkel stuk meer past. Makkelijk geeft kleinere stukken en één keer ongedaan maken; Moeilijk geeft lastigere vormen. In het Dagelijks spel krijgt iedereen dezelfde stukken.",
      ],
      tips: [
        "Houd het midden van het bord vrij: grote stukken zoals de balk van 5 en de grote hoek hebben ruimte nodig.",
        "Bekijk eerst alle drie de stukken en speel het grootste als eerste, zolang het nog past.",
        "Bouw langs de randen en hoeken en laat geen losse lege vakjes over waar alleen een stukje van 1 blok in past.",
        "Bereid twee lijnen voor die tegelijk verdwijnen voor een combo, in plaats van steeds één lijn te wissen.",
        "Weet je even niet wat je moet doen? Tik op Leer het me en Hops laat een goede plek zien en legt uit waarom.",
      ],
      faq: [
        ["Is Blokpuzzel gratis?", "Ja. Speel Blokpuzzel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Hoe krijg je punten bij Blokpuzzel?", "Elk blok dat je plaatst is een punt waard. Een lijn wissen levert 20 punten op, twee tegelijk 50, drie tegelijk 90, en een reeks opeenvolgende wisbeurten vermenigvuldigt je punten tot wel vier keer."],
        ["Wanneer is het spel afgelopen?", "Als geen van de drie stukken in je vak ergens op het bord past. Ruimte overhouden voor grote stukken is de sleutel tot lange spellen."],
        ["Kun je de blokken draaien?", "Nee. Net als bij de klassieke blokpuzzel behouden de stukken hun vorm, dus je moet vooruitdenken over waar ze passen."],
        ["Is er een dagelijkse Blokpuzzel?", "Ja. In het Dagelijks spel krijgt iedereen dezelfde stukken in dezelfde volgorde, dus je kunt scores eerlijk vergelijken. Haal de doelscore om je dagelijkse reeks vast te houden."],
        ["Geeft het spel expres slechte stukken?", "Nee. De stukken komen alleen uit de startwaarde en de vaste mix van de moeilijkheid, voor iedereen hetzelfde. Het spel kijkt nooit hoe je speelt om het moeilijker te maken; het controleert het bord alleen zodat je nooit een rij stukken krijgt waarvan niets past. Alleen je vaardigheid telt."],
      ],
    },
    mahjong: {
      intro:
        "Gratis Mahjong Solitaire, de puzzel waarin je gelijke stenen koppelt, in GameLake's Porselein & Pioen-stijl: de klassieke tekens, cirkels en bamboes beschilderd als blauw-wit porselein, in een rustig theehuis. Elk bord is zo gemaakt dat je het kunt uitspelen.",
      howTo: [
        "Maak het bord leeg door paren van gelijke stenen te koppelen.",
        "Je kunt alleen een vrije steen kiezen: een steen waar niets bovenop ligt en waarvan de linker- of rechterkant open is.",
        "Tik op een vrije steen en dan op zijn tweeling, en allebei verdwijnen ze. Elke bloem past bij elke andere bloem en elk seizoen bij elk ander seizoen.",
        "Makkelijk heeft 72 stenen en dimt de stenen die je nog niet kunt kiezen. Gemiddeld heeft 108 stenen en Moeilijk 144, zonder dimmen.",
        "Zit je vast en zijn er geen paren meer? Met Husselen worden de overgebleven stenen opnieuw verdeeld, zodat het bord nog uit te spelen is.",
      ],
      tips: [
        "Begin bovenaan en bij de lange rijen; stenen midden in een rij blijven het langst geblokkeerd.",
        "Zie je drie of vier gelijke vrije stenen, denk dan even na voor je kiest: neem het paar dat de meeste nieuwe stenen vrijmaakt.",
        "Haal de makkelijke paren aan de randen niet te vroeg weg als ze niets tegenhouden.",
        "Als je snel achter elkaar paren koppelt, bouw je een combo op voor extra punten.",
      ],
      faq: [
        ["Kun je elk Mahjong-bord uitspelen?", "Ja. Elk bord wordt gemaakt door een volledig spel achterstevoren te spelen, dus er is altijd een manier om het leeg te maken. Husselen verandert daar niets aan."],
        ["Welke stenen kan ik koppelen?", "Gelijke stenen, zoals twee cirkels-5. De vier bloemen passen allemaal bij elkaar, en de vier seizoenen ook."],
        ["Is dit Mahjong-spel gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Is er een dagelijkse Mahjong?", "Ja. Het Dagelijkse bord is die dag voor elke speler hetzelfde en heeft een eigen ranglijst."],
        ["Wat is het verschil tussen Mahjong en Mahjong Solitaire?", "Klassiek Mahjong speel je met vier: je pakt en gooit stenen weg om een hand te vormen. Mahjong Solitaire gebruikt dezelfde stenen voor een puzzel alleen: paren vrije stenen wegspelen tot het bord leeg is."],
        ["Is Mahjong moeilijk om te leren?", "Mahjong Solitaire leer je in een minuut: tik twee gelijke vrije stenen aan (niets erop, één kant open). Bloemen passen bij bloemen, seizoenen bij seizoenen, en op Makkelijk zijn geblokkeerde stenen donkerder."],
      ],
    },
    solitaire: {
      intro:
        "Gratis online Patience (solitaire), het klassieke kaartspel Klondike, gemaakt voor telefoon en computer. Elke deal op GameLake is gecontroleerd door een solver, dus elk spel dat je start is te winnen.",
      howTo: [
        "Breng alle 52 kaarten naar de vier eindstapels bovenaan en bouw elke soort op van aas tot koning.",
        "Bouw op de zeven kolommen naar beneden in wisselende kleuren: een rode 9 gaat op een zwarte 10. Je kunt een hele rij open kaarten tegelijk verplaatsen.",
        "Alleen een koning (of een rij die met een koning begint) mag op een lege kolom.",
        "Tik op de stapel om kaarten om te draaien. Makkelijk en het Dagelijks spel trekken één kaart tegelijk; Gemiddeld en Moeilijk trekken er drie.",
        "Tik op een kaart om hem automatisch naar de beste plek te sturen, of sleep hem waar je wilt. Ongedaan maken kan altijd, en bij Leer het me laat Hops een goede zet zien en legt hij uit waarom.",
      ],
      tips: [
        "Draai dichte kaarten om wanneer je kunt; die houden een spel meestal tegen.",
        "Maak een kolom pas leeg als je een koning klaar hebt om erheen te verplaatsen.",
        "Speel kaarten van de kolommen voordat je van de stapel trekt, als je de keuze hebt.",
        "Stuur lage kaarten niet te snel naar de eindstapels als je ze nog nodig hebt om een rij van de andere kleur vast te houden.",
      ],
      faq: [
        ["Is elk spel Patience te winnen?", "Op GameLake wel. Elke deal is vooraf door een computer opgelost voordat je hem krijgt, dus er is altijd een manier om te winnen."],
        ["Wat is het verschil tussen 1 kaart trekken en 3 kaarten trekken?", "Bij 1 kaart draai je steeds één kaart van de stapel om en dat is makkelijker. Bij 3 kaarten draai je er drie om en kun je alleen de bovenste spelen, waardoor plannen lastiger is."],
        ["Is Patience gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Is er een dagelijkse Patience?", "Ja. De Dagelijkse deal is die dag voor iedereen hetzelfde en heeft een eigen ranglijst."],
      ],
    },
    spider: {
      intro:
        "Spider Solitaire speel je gratis in je browser, met 1, 2 of 4 kleuren. Twee sets kaarten, tien kolommen en een heerlijk tevreden gevoel elke keer dat een complete reeks van tafel verdwijnt.",
      howTo: [
        "Ruim de tafel op door acht complete reeksen te maken, van koning tot aas en allemaal in één kleur.",
        "Je kunt elke kaart op een kaart leggen die één waarde hoger is, welke kleur dan ook. Maar alleen reeksen van dezelfde kleur verplaats je samen.",
        "Zodra een complete reeks van koning tot aas in één kleur klaar is, verdwijnt die automatisch van tafel.",
        "Tik op de stapel om op elke kolom één nieuwe kaart te delen. Delen kan niet zolang een kolom leeg is.",
        "Makkelijk heeft 1 kleur, Gemiddeld 2 kleuren en Moeilijk alle 4. De dagelijkse puzzel heeft 2 kleuren.",
      ],
      tips: [
        "Bouw waar het kan in dezelfde kleur; reeksen met gemengde kleuren kun je niet als groep verplaatsen.",
        "Lege kolommen zijn goud waard. Gebruik ze om reeksen te ontwarren in plaats van ze meteen weer te vullen.",
        "Draai eerst kaarten om die met de rug naar boven liggen voordat je een nieuwe rij deelt, want elke keer delen begraaf je de kolommen verder.",
        "Bij 2 en 4 kleuren is Ongedaan maken je beste vriend: probeer een route en ga een stap terug als die nergens heen leidt.",
      ],
      faq: [
        ["Met hoeveel kleuren kan ik het best spelen?", "Begin met 1 kleur (Makkelijk) om het spel te leren, ga daarna naar 2 kleuren (Gemiddeld) en probeer 4 kleuren (Moeilijk) als je een echte uitdaging wilt."],
        ["Waarom kan ik geen nieuwe kaarten delen?", "Elke kolom moet minstens één kaart hebben voordat je een nieuwe rij deelt. Verplaats eerst een kaart naar de lege kolom."],
        ["Is Spider Solitaire gratis?", "Ja, je speelt gratis in je browser op elk apparaat, zonder te downloaden."],
        ["Wat is Spider Solitaire?", "Een patience met twee kaartspellen en tien kolommen. Je bouwt reeksen van Heer tot Aas, en elke complete reeks in één kleur verlaat de tafel."],
        ["Is er een dagelijkse Spider Solitaire?", "Ja. Het spel van de dag heeft twee kleuren, is die dag voor iedereen hetzelfde en heeft een eigen ranglijst."],
      ],
    },
    freecell: {
      intro:
        "Speel FreeCell gratis online met de klassieke genummerde spellen. Alle kaarten liggen vanaf het begin open, dus het draait om plannen en bijna elk spel is op te lossen.",
      howTo: [
        "Verplaats alle kaarten naar de vier eindstapels en bouw elke kaartsoort op van aas tot koning.",
        "Bouw omlaag op de acht kolommen met afwisselende kleuren, zoals een zwarte 7 op een rode 8.",
        "Gebruik de vier vrije cellen bovenaan om losse kaarten even te parkeren terwijl je dingen verschuift.",
        "Je kunt meerdere kaarten tegelijk verplaatsen als je genoeg vrije cellen en lege kolommen hebt om het één voor één te doen.",
        "Tik op een kaart om hem naar de beste plek te sturen, of sleep hem. Kaarten die je niet meer nodig hebt, gaan vanzelf naar de eindstapel.",
      ],
      tips: [
        "Vrije cellen zitten snel vol. Gebruik ze alleen als een zet je duidelijk dichter bij een vrijgemaakte aas of lage kaart brengt.",
        "Een lege kolom is meer waard dan een vrije cel: je kunt er langere reeksen mee verplaatsen.",
        "Maak eerst azen en tweeën vrij; begraven lage kaarten houden de meeste spellen tegen.",
        "Kijk een paar zetten vooruit voordat je begint. Alle kaarten liggen open, dus verrassingen zijn er niet.",
      ],
      faq: [
        ["Kun je elk FreeCell-spel winnen?", "Bijna. Van de klassieke genummerde spellen staat alleen nummer 11982 bekend als onoplosbaar, en dat gebruiken we hier niet."],
        ["Wat betekenen de spelnummers?", "Het zijn de klassieke FreeCell-nummers, zodat je hetzelfde spel met vrienden kunt vergelijken."],
        ["Is FreeCell gratis?", "Ja. Speel gratis in je browser op telefoon of computer, zonder te downloaden."],
        ["Wat is FreeCell?", "Een patience met één spel waarbij alle 52 kaarten open in acht kolommen liggen, met vier vrije vakken om kaarten neer te leggen. Niets is verborgen en er is geen stapel: plannen wint, geen geluk."],
        ["Is er een dagelijkse FreeCell?", "Ja. Het spel van de dag is die dag voor iedereen hetzelfde en heeft een eigen ranglijst."],
      ],
    },
    minesweeper: {
      intro:
        "Klassiek Mijnenveger, opnieuw gebouwd voor je telefoon: ruim de wei op zonder de mijnen onder de vakjes op te graven. Elk bord is met logica alleen op te lossen, dus je hoeft nooit te gokken.",
      howTo: [
        "Tik op een vakje om te graven. Je eerste tik is altijd veilig en opent meestal een flink stuk van het veld.",
        "Een getal laat zien hoeveel mijnen dat vakje raken, schuin meegeteld.",
        "Weet je zeker dat er onder een vakje een mijn ligt, houd het dan ingedrukt (of kies de Vlag-modus) om een vlag te zetten.",
        "Open alle veilige vakjes om het veld te ruimen. Graaf je een mijn op, dan is het spel voorbij.",
        "Kies Makkelijk (9×9, 10 mijnen), Gemiddeld (14×10, 21) of Moeilijk (18×12, 36), of speel het Dagveld, voor iedereen hetzelfde.",
      ],
      tips: [
        "Begin aan de randen van het open gebied: een 1 die maar één dicht vakje raakt, betekent dat dat vakje een mijn is.",
        "Heeft een getal al al zijn mijnen gemarkeerd, dan zijn alle andere vakjes eromheen veilig.",
        "Let langs de randen op de patronen 1-2-1 en 1-2-2-1; die lossen altijd op dezelfde manier op.",
        "Vast? Tik op Leer het me: Hops licht de getallen op die je moet lezen en de vakjes die ze bepalen, legt uit waarom, en het klavertje vier redt je één keer per spel.",
      ],
      faq: [
        ["Is deze Mijnenveger gratis?", "Ja. Mijnenveger op GameLake is gratis in je browser op telefoon, tablet en computer, zonder download en zonder account."],
        ["Moet ik ooit gokken?", "Nee. Elk bord is zo gemaakt dat het vanaf je eerste tik met logica op te lossen is."],
        ["Hoe zet ik een vlag op mijn telefoon?", "Houd een vakje ingedrukt, of zet de modusknop op Vlag en tik."],
        ["Wat is het Dagveld?", "Eén bord per dag, voor iedereen hetzelfde. Je tijd en score komen op de ranglijst van vandaag, en elke dag oplossen bouwt je reeks op."],
        ["Wat betekenen de cijfers bij Mijnenveger?", "Elk cijfer zegt hoeveel mijnen dat vak raken, geteld over alle acht buren, schuin inbegrepen. Een 1 naast maar één dicht vak betekent dat daar een mijn ligt."],
        ["Hoe speel je Mijnenveger?", "Tik op een vak om te graven; het eerste is altijd veilig. Leid uit de cijfers af waar de mijnen liggen, markeer ze met vlaggen en open alle veilige vakken om te winnen."],
      ],
    },
    sudoku: {
      intro:
        "Sudoku speel je hier gratis online, met elke dag een verse puzzel en drie moeilijkheidsniveaus. Elke puzzel heeft precies één oplossing en is beoordeeld op de technieken die je nodig hebt, dus Makkelijk is echt makkelijk en Moeilijk echt moeilijk.",
      howTo: [
        "Vul het 9×9-raster zo in dat elke rij, elke kolom en elk blok van 3×3 de cijfers 1 tot en met 9 precies één keer bevat.",
        "Tik op een vakje en tik daarna op een cijfer om het te plaatsen. Op een computer kun je de pijltjestoetsen en de toetsen 1–9 gebruiken.",
        "Zet Notities aan om kandidaten in potlood bij te houden terwijl je nadenkt.",
        "Een fout cijfer kost een leven; je hebt er drie. Zit je vast? Tik op Leer het me: Hops omcirkelt de cijfers om naar te kijken, laat het vakje zien dat je kunt invullen en legt uit waarom. Zo leer je de truc in plaats van alleen het antwoord te krijgen.",
      ],
      tips: [
        "Scan eerst elk cijfer van 1–9 over de blokken: met deze ‘verborgen singles’ kraak je de meeste makkelijke puzzels.",
        "Gebruik notities bij Gemiddeld en Moeilijk. Als twee vakjes in een rij alleen dezelfde twee cijfers kunnen zijn, haal die cijfers dan weg bij de rest van de rij.",
        "Werk aan de rij, kolom of het blok dat het meest is ingevuld; daar zijn de minste mogelijkheden.",
        "Twijfel je? Laat het vakje dan leeg. Een gok die een leven kost is erger dan even pauzeren.",
      ],
      faq: [
        ["Hoeveel sudoku’s zijn er?", "Onbeperkt. Er wordt elke keer een nieuwe puzzel gemaakt als je op Nieuw spel drukt, plus één dagelijkse puzzel die iedereen deelt."],
        ["Wat is het verschil tussen de niveaus?", "Makkelijk los je op door singles te vinden, Gemiddeld heeft paren nodig en Moeilijk vraagt lastigere paar- en blok-rijtechnieken."],
        ["Kan ik een puzzel later afmaken?", "Ja. Je spel wordt op je apparaat bewaard en je gaat verder waar je gebleven was."],
        ["Hoe speel je sudoku?", "Vul het 9×9-rooster zo dat elke rij, elke kolom en elk 3×3-vak de cijfers 1 tot en met 9 precies één keer bevat. Begin bij de volste rijen en vakken: daar zijn de minste mogelijkheden."],
        ["Is sudoku goed voor je hersenen?", "Het is een goede dagelijkse training voor logica, concentratie en werkgeheugen, vooral als je het oplost door te redeneren in plaats van te gokken. Een leuke gewoonte, geen behandeling."],
      ],
    },
    wordsearch: {
      intro:
        "Woordzoeker is gratis te spelen in je browser, met puzzels met een thema in acht talen. Zoek alle verborgen woorden in het lettervak, van rustige borden van 8×8 tot lastige rasters van 12×12 waarin de woorden alle kanten op lopen. Je kunt ook online racen tegen een vriend: jullie krijgen dezelfde puzzel en wie als eerste alle woorden vindt, wint.",
      howTo: [
        "Bekijk de woordenlijst en zoek elk woord in het raster.",
        "Sleep met je vinger of muis over het woord, of tik op de eerste letter en daarna op de laatste letter.",
        "Gevonden woorden krijgen een cirkel en worden van de lijst doorgestreept. Vind ze allemaal om de puzzel af te ronden.",
        "Bij Makkelijk staan 6 woorden horizontaal en verticaal; Gemiddeld voegt diagonalen toe; Moeilijk gebruikt een raster van 12×12 met woorden in alle acht richtingen, ook achterstevoren.",
      ],
      tips: [
        "Zoek eerst naar zeldzame letters, zoals Q, Z, X of J. Die zie je snel en ze beperken waar een woord kan staan.",
        "Zoek naar de eerste twee letters van een woord samen in plaats van alleen naar de eerste letter.",
        "Denk er bij Moeilijk aan dat woorden ook van rechts naar links en van onder naar boven kunnen lopen.",
        "Wil je racen tegen iemand, open dan het tabblad Race. Met Speel tegen een vriend krijg je een link om te versturen; Snel spelen zoekt de volgende speler die in jouw taal speelt, en als er binnen 20 seconden niemand komt, speel je tegen Hops. Jullie krijgen hetzelfde raster en wie als eerste alle woorden vindt, wint.",
      ],
      faq: [
        ["Is Woordzoeker gratis te spelen?", "Ja, het is gratis in je browser en je hoeft niets te downloaden. Bij elk spel wordt een nieuwe puzzel gemaakt, en er is ook een Dagelijkse puzzel."],
        ["Welke thema’s zijn er?", "De puzzels hebben een thema, bijvoorbeeld leven aan het meer, dieren, fruit, weer en sport, met woorden in jouw taal."],
        ["Kan ik Woordzoeker op mijn telefoon spelen?", "Ja. Het spel is gemaakt voor touchscreens: sleep over een woord of tik op de eerste en de laatste letter."],
        ["Is er een woordzoeker voor meerdere spelers?", "Ja. Kies Race en dan Speel tegen een vriend om een link te versturen, of Snel spelen om te racen tegen iemand die in jouw taal een spel zoekt. Jullie krijgen dezelfde puzzel en wie als eerste klaar is, wint. Het is gratis en je hebt geen account nodig."],
      ],
    },
    scramble: {
      intro:
        "Letters husselen (anagram oplossen) kun je gratis online spelen: zet de letters in de juiste volgorde om elk woord te spellen, met een thema als aanwijzing. Je krijgt acht woorden per ronde van Makkelijk tot Moeilijk, elke dag een nieuwe dagelijkse puzzel en je kunt racen tegen een vriend.",
      howTo: [
        "Elke ronde heeft een thema, zoals Fruit of Onder water, en een rij woorden om op te lossen.",
        "Tik de zwevende letters in de juiste volgorde aan om het woord te spellen, of typ ze met een toetsenbord. Tik op een geplaatste letter om hem terug te sturen.",
        "Zodra alle vakjes gevuld zijn, wordt het woord gecontroleerd. Een ander bestaand woord van dezelfde letters telt ook mee.",
        "Met Husselen komen de letters weer door elkaar, met Overslaan ga je naar een ander woord en een Hint zet de volgende juiste letter op zijn plek (drie per ronde).",
        "Makkelijk heeft korte woorden waarvan de eerste letter al staat; Gemiddeld heeft woorden van 4 tot 8 letters; Moeilijk van 6 tot 10. De dagelijkse puzzel is voor iedereen hetzelfde.",
      ],
      tips: [
        "Zoek eerst de eerste letter. Als die op zijn plek staat, zie je de rest van het woord veel makkelijker.",
        "Zoek naar lettercombinaties die vaak samen voorkomen, zoals CH, SCH, IJ, EN, ER of ING.",
        "Gebruik het thema: bedenk een paar woorden die erbij passen en kijk welk woord uit deze letters bestaat.",
        "Kom je er niet uit? Hussel de letters. Als je ze in een andere volgorde ziet, springt het woord er vaak uit.",
      ],
      faq: [
        ["Hoe los je een anagram op?", "Begin met het thema en de eerste letter, zoek naar veelvoorkomende lettercombinaties en probeer dan de overgebleven letters. Door de letters te husselen zie je het woord soms ineens op een andere manier."],
        ["Is Letters husselen gratis?", "Ja. Je speelt het gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
        ["Is er een dagelijks anagram?", "Ja. De dagelijkse puzzel heeft voor iedereen dezelfde dag hetzelfde thema en dezelfde woorden, en telt mee voor je dagelijkse reeks."],
        ["Kan ik Letters husselen met een vriend spelen?", "Ja. Kies Race en dan Speel tegen een vriend om een link te versturen. Jullie krijgen dezelfde letters en wie als eerste alle woorden oplost, wint."],
      ],
    },
    memory: {
      intro:
        "Memory is gratis online te spelen in je browser: draai twee kaarten tegelijk om en vind elk paar. Kies een bord van 6 tot 18 paren met bazaarschatten (de kaarten Kosmische ansichtkaarten en Eilandverkenner speel je vrij door levels te halen), verbeter je record in Solo, neem het op tegen Hops op Makkelijk, Gemiddeld of Moeilijk, speel met vrienden op één apparaat of online, en probeer hetzelfde dagelijkse bord als alle anderen.",
      howTo: [
        "Alle kaarten liggen met de achterkant naar boven. Tik op een kaart om hem om te draaien en tik daarna op een tweede kaart.",
        "Passen de twee plaatjes bij elkaar, dan is het paar van jou en mag je nog een keer. Zo niet, dan draaien beide kaarten weer om, dus onthoud waar ze lagen!",
        "In Solo ruim je het bord op in zo min mogelijk beurten. Minder beurten levert meer sterren op en je record per bordgrootte wordt bewaard.",
        "Tegen Hops of vrienden spelen jullie om de beurt. Wie de meeste paren heeft als het laatste paar gevonden is, wint.",
        "Het dagelijkse bord heeft voor iedereen die dag dezelfde 12 paren, dus je kunt je aantal beurten met vrienden vergelijken.",
      ],
      tips: [
        "Begin in een hoek en werk het bord in volgorde af: plekken op een rij onthoud je makkelijker dan een willekeurige verspreiding.",
        "Benoem de plaatjes in jezelf als ze verschijnen (reiger, linksboven; eend, midden) en je onthoudt ze beter.",
        "Is de tweeling van je eerste kaart nog niet verschenen, draai dan een kaart om die nog niemand heeft gezien: zo leer je hoe dan ook iets nieuws.",
        "Let ook op de beurten van Hops: elke kaart die hij omdraait is gratis informatie voor jou.",
        "Kom je er niet uit? Tik op Leer het me en Hops wijst een paar aan dat je al hebt gezien, of vertelt je welke kaart je kunt proberen.",
      ],
      faq: [
        ["Hoe speel je memory?", "Leg alle kaarten met de achterkant naar boven. Draai elke beurt twee kaarten om. Een passend paar is van jou en je mag nog een keer; twee verschillende plaatjes gaan weer met de achterkant naar boven. Als alle paren gevonden zijn, wint de speler met de meeste paren."],
        ["Hoeveel kaarten zitten er in een memoryspel?", "Hier kies je zelf: 12 kaarten (6 paren), 16 (8 paren), 20 (10 paren), 24 (12 paren) of 36 kaarten (18 paren). Kleine borden passen bij jonge kinderen; 36 kaarten is een echte geheugentraining."],
        ["Is memory goed voor kinderen?", "Ja. Paren zoeken traint het korte-termijngeheugen, de concentratie en de aandacht, en voor de plaatjes hoef je niet te kunnen lezen. Begin met 6 paren en ga naar een groter bord als het te makkelijk wordt."],
        ["Wat is de beste strategie bij memory?", "Draai nieuwe kaarten om als je geen paar weet, en pak eerst de paren die je al hebt gezien. Onthoud ook de kaarten die je tegenstanders omdraaien."],
        ["Kan ik memory met vrienden spelen?", "Ja. Kies Vrienden voor 2 tot 4 spelers die om de beurt op één apparaat spelen, of Online om overal met vrienden te spelen via een link of een code, of met snel spelen."],
      ],
    },
    drawtogether: {
      intro:
        "Speel Samen tekenen gratis online in je browser: met z’n tweeën teken je tegelijk op één tekening, elk op je eigen telefoon of computer, en je ziet de lijnen van de ander live verschijnen. Je krijgt simpele, snelle gereedschappen (pen, doorzichtige stift, waskrijt, regenboog, stempels en vullen) die soepel blijven hoe gedetailleerd je tekening ook wordt, en een gratis uitnodigingslink zonder account. Je kunt ook alleen op dit apparaat tekenen en de tekening opslaan.",
      howTo: [
        "Kies Online, maak een tafel en stuur je partner de link. Zodra die opent, zitten jullie allebei op hetzelfde canvas.",
        "Kies onder het canvas een gereedschap: Pen, Stift, Waskrijt, Regenboog, Stempels, Gum of Vullen. Tik daarna op een kleur, of op de laatste om zelf een kleur te mengen.",
        "Teken met je vinger, een muis of een stylus. De lijnen van je partner verschijnen terwijl die tekent, met de naam erbij naast de pen.",
        "Ongedaan maken haalt alleen je eigen lijnen weg. Via het menu kun je het papier wisselen of een nieuw canvas starten (online moeten jullie allebei eerst ja zeggen).",
        "Tik op Opslaan om de klaar tekening op je apparaat te bewaren. Er wordt niets geüpload.",
      ],
      tips: [
        "Kleur grote vlakken eerst in met de doorzichtige Stift en teken daarna de omtrekken er met de Pen overheen.",
        "Teken een gesloten vorm met de Pen en vul hem met één tik. Met Stempels strooi je harten, sterren of bloemen langs een lijn.",
        "Zoom in met twee vingers voor kleine details en tik op het percentage om weer de hele tekening te zien.",
        "Geen idee wat je moet tekenen? Tik op Een idee nodig? en Hops bedenkt iets om samen te schilderen.",
        "Verdeel het werk: de één schildert de achtergrond, de ander wat ervoor staat. Een leuke manier om te praten zonder te praten.",
      ],
      faq: [
        ["Kunnen twee mensen online op hetzelfde canvas tekenen?", "Ja. Kies **Online**, maak een tafel en stuur de link door. Jullie tekenen allebei op je eigen apparaat en zien elkaars streken terwijl ze ontstaan, zonder account of app."],
        ["Is Samen tekenen gratis?", "Ja, het is gratis in je browser op telefoons, tablets en computers. Er zijn geen aankopen in de app en je hoeft niets te installeren."],
        ["Kan mijn partner mijn lijnen ongedaan maken?", "Nee. Ongedaan maken haalt alleen je eigen lijnen weg, nooit die van de ander. De gum werkt voor jullie allebei overal op de tekening, net als op papier."],
        ["Hoe sla ik onze tekening op?", "Tik op **Opslaan**. De afbeelding wordt op je apparaat gemaakt, met het papier dat je hebt gekozen, en vanaf daar opgeslagen of gedeeld. Er wordt niets geüpload."],
        ["Wat gebeurt er als mijn partner weggaat?", "De tekening blijft staan. Je kunt alleen verder tekenen, of je partner opnieuw uitnodigen: de nieuwe tafel begint dan met dezelfde tekening."],
      ],
    },
    lovetester: {
      intro:
        "Speel de Love Tester gratis online in je browser: een retro arcade-liefdesmachine voor twee. Hij raadt niet op basis van jullie namen, maar test iets echts: kunnen jullie op dezelfde beat tikken? Ieder krijgt een duimpad; hoe dichter jullie tikken bij elkaar liggen, hoe hoger de meter stijgt, van Ijskoud tot Zielsverwanten. Speel op één telefoon of toetsenbord, of op twee telefoons met een uitnodigingslink.",
      howTo: [
        "Typ jullie namen, kies een track (Slow dance, Pop crush of Speed date) en druk op Start de machine.",
        "Na het aftellen vliegen er ringen naar het hart toe. Tik op je pad zodra een ring het hart bereikt. Op een toetsenbord is het linkerpad A en het rechterpad L.",
        "Bij elke beat telt hoe dicht jullie twee tikken bij elkaar lagen en bij de beat. Tikken die dicht bij elkaar liggen vullen de meter het snelst.",
        "Na 30 seconden geeft de machine zijn oordeel: jullie liefdesniveau, hoe vaak jullie in sync waren, jullie beste reeks en wie meestal te vroeg of te laat tikt.",
      ],
      tips: [
        "Kijk naar dezelfde ring, niet naar elkaars duimen.",
        "Begin met Slow dance en probeer een snellere track zodra je de beat te pakken hebt.",
        "Tel de beat samen hardop mee. Dat werkt beter dan je denkt.",
      ],
      faq: [
        ["Hoe werkt de Love Tester?", "Hij meet timing, geen namen. Bij elke beat tikken jullie allebei, en hoe dichter jullie tikken bij elkaar en bij de beat liggen, hoe hoger jullie liefdesscore."],
        ["Kunnen we op twee telefoons spelen?", "Ja. Kies Online en stuur je partner de link. Jullie drukken allebei op Klaar en de machine telt jullie op hetzelfde moment af."],
        ["Hoe haal je 100% bij de Love Tester?", "Tik de hele ronde precies tegelijk met je partner, op de maat. Hoe dichter jullie tikken bij elkaar vallen, hoe heter de meter; blijf tot het eind in de maat en de machine zegt Zielsverwanten."],
      ],
    },
    escaperoom: {
      intro:
        "Speel gratis een online escape room voor twee in je browser: Het huis van de klokkenmaker. Jij zit opgesloten in de studeerkamer, je vriend in de werkplaats ernaast, en elke kamer heeft de aanwijzingen voor de sloten van de andere. Lees je klokken voor, laat je vriend zijn potten voorlezen, geef een tandwiel en een sleutel door het luikje en draai samen aan de klinken om eruit te komen. Ongeveer 20 minuten, zonder download, elke kamer in echt 3D. Er zijn vier zaken: Het huis van de klokkenmaker, De Nachttrein (twee coupés van een nachttrein), Suite 214 (twee suites van een grand hotel uit de jaren twintig) en de moeilijke, De Nachtgalerie: een museum na sluitingstijd, drie zalen en veertien sloten.",
      howTo: [
        "Kies een zaak, tik op Speel met een vriend en stuur de uitnodigingslink. Jullie krijgen ieder een van de twee kamers.",
        "Sleep om de hele kamer rond te kijken en tik op alles wat opvalt voor een close-up. Sloten open je vanuit de close-ups.",
        "Jouw aanwijzingen openen zijn sloten en die van hem de jouwe, dus praat: typ in de spreekbuis, stuur een snel berichtje of bel elkaar.",
        "Geef spullen door het luikje in de muur. Zijn beide deuren open, draai dan op hetzelfde moment aan de klinken om te ontsnappen.",
      ],
      tips: [
        "Beschrijf precies wat je ziet: maten, kleuren, symbolen en de volgorde tellen.",
        "Vast? Elk slot heeft drie hints, van een duwtje tot het antwoord. Elke drie hints kosten een ster.",
        "Speel op een computer en een telefoon, of met twee telefoons op dezelfde bank: ieder heeft een eigen scherm nodig.",
      ],
      faq: [
        ["Hoe speel je een online escape room met z'n tweeën?", "Ieder opent de eigen kamer op het eigen apparaat. De aanwijzingen voor de sloten van de ene kamer zitten in de andere, dus jullie vertellen elkaar wat je ziet en geven spullen door een luikje tot beide deuren open zijn."],
        ["Is deze online escape room gratis?", "Ja. Hij is gratis, werkt in de browser op telefoon en computer en heeft geen download of account nodig."],
        ["Kan ik de escape room alleen spelen?", "Ja. Tik bij een zaak op Alleen spelen en je speelt beide kamers zelf: met de kamerknop bovenaan wissel je, en wat je door het luik geeft, komt meteen in je andere kamer. Een slot dat jullie allebei nodig heeft, geeft je 15 seconden om van de ene deur naar de andere te gaan. Solo-ontsnappingen tellen op hetzelfde scorebord als die met z'n tweeën."],
        ["Hoe lang duurt het?", "De meeste duo's ontsnappen in 15 tot 30 minuten uit het huis van de klokkenmaker. Binnen 18 minuten met weinig hints levert drie sterren op."],
        ["Hoeveel zaken zijn er?", "Vier: Het huis van de klokkenmaker, De Nachttrein, Suite 214 en De Nachtgalerie. Elke zaak heeft eigen kamers, eigen puzzels en een eigen manier om spullen door te geven: een luikje, de kier onder een deur, een etenslift of de gleuf van gevonden voorwerpen."],
        ["Waarom is De Nachtgalerie moeilijk?", "Elke aanwijzing is over de twee zalen verdeeld, dus niemand opent een slot alleen. Drie foute codes op rij zetten dat slot 20 seconden vast, hints gaan na drie minuten open en elke hint kost twee minuten. Aan het eind zien jullie elkaar in de kluis en trekken jullie binnen twee seconden aan beide hendels."],
      ],
    },
    twotruths: {
      intro:
        "Speel Twee waarheden en een leugen gratis online: het klassieke kennismakingsspel voor stellen, vrienden en feestjes. Schrijf drie dingen over jezelf, twee waar en één gelogen, en de anderen proberen de leugen te vinden. Geen inspiratie? Tik op Geef me een idee voor zinsbeginnetjes uit vijf pakketten, van Vrienden tot Feestje. Geef één telefoon door of speel ieder op je eigen telefoon met een uitnodigingslink.",
      howTo: [
        "Voer de namen in (2 tot 8), kies een pakket en hoeveel beurten per speler, en tik op Open het dossier.",
        "Wie vertelt, schrijft drie zinnen over zichzelf, kiest de leugen en legt die vast. De rest kijkt niet.",
        "Geef de telefoon door: iedereen kiest de zin die volgens hem de leugen is. Je mag eerst één vraag stellen.",
        "De leugen krijgt een stempel: 10 punten voor iedereen die hem vond, en 10 voor de verteller per speler die erin trapte. Daarna vertelt die het verhaal achter een waarheid.",
      ],
      tips: [
        "De beste leugens zijn saai: een klein, geloofwaardig detail werkt beter dan een wild verhaal.",
        "Laat een waarheid zo onwaarschijnlijk klinken dat iedereen denkt dat het de leugen is.",
        "Online schrijft iedereen tegelijk, dus een ronde gaat snel, ook met acht spelers.",
      ],
      faq: [
        ["Hoe speel je Twee waarheden en een leugen?", "Iedere speler vertelt drie dingen over zichzelf: twee zijn waar en één is gelogen. De anderen raden welke de leugen is. Wie hem vindt, scoort punten; wie anderen erin luist ook."],
        ["Wat zijn goede ideeën voor twee waarheden en een leugen?", "Kleine, concrete feitjes werken het best: je eerste baantje, eten dat je niet lust, een plek waar je bent geweest. Tik in het spel op Geef me een idee voor zinsbeginnetjes over je jeugd, reizen, jullie relatie en meer."],
        ["Kun je Twee waarheden en een leugen online spelen?", "Ja. Kies Online, nodig je vrienden of partner uit met een link en ieder speelt op zijn eigen telefoon. Gratis en zonder download."],
      ],
    },
    minddial: {
      intro:
        "Speel Mind Dial gratis online in je browser: een hintspel voor 2 tot 8 spelers, in de geest van het bordspel Wavelength. Elke kaart is een schaal tussen twee uitersten, zoals Koud en Heet. Eén speler ziet in het geheim waar het doel ligt en geeft een hint; de anderen draaien de naald naar de plek die ze denken. Jullie scoren samen, dus het is perfect voor koppels, vrienden en familie. Geef één telefoon door, of speel op aparte telefoons met een uitnodigingslink.",
      howTo: [
        "Voeg de namen van de spelers toe (2 tot 8), kies 6 of 10 kaarten en druk op Start.",
        "De hintgever pakt de telefoon, bekijkt het geheime doel en bedenkt een hint die past bij die plek op de schaal. Zeg hem hardop of typ hem.",
        "Geef de telefoon door: de anderen lezen de hint en slepen de naald naar waar ze het doel denken, en zetten hem vast.",
        "Het doel verschijnt: 4 punten voor precies raak, 3 voor dichtbij, 2 voor in de buurt. De hintgever wisselt bij elke kaart. Tel aan het eind de punten van het team op.",
      ],
      tips: [
        "Een goede hint zit ergens in het midden: bij Koud tot Heet wijst “soep” warmer dan “ijs”.",
        "Overleg voordat je de naald vastzet. Ruziën over de naald is het halve plezier.",
        "Op aparte telefoons zet elke gisser zijn eigen naald en krijgt het team het gemiddelde.",
      ],
      faq: [
        ["Hoe speel je Mind Dial?", "Eén speler ziet een verborgen plek op een schaal tussen twee uitersten en geeft een hint. De anderen draaien de naald naar waar ze denken dat die ligt. Hoe dichterbij, hoe meer punten het hele team scoort."],
        ["Hoeveel spelers kunnen meedoen?", "Van 2 tot 8, op één gedeelde telefoon of ieder op je eigen telefoon met een uitnodigingslink."],
        ["Is het hetzelfde als Wavelength?", "Het is onze eigen versie van hetzelfde idee: een schaal, een verborgen doel en een hint. Het is gratis en speelt gewoon in je browser."],
      ],
    },
    mash: {
      intro:
        "Speel MASH gratis online in je browser: het klassieke voorspelspelletje van school, op een velletje schriftpapier. MASH staat voor Mansion, Apartment, Shack en House (villa, appartement, hutje en huis). Vul vier opties in voor je huwelijksreis, baan, huisdier, auto en droomdate (of houd onze ideeën), teken de spiraal en MASH telt zich een weg naar jouw toekomst. Speel je als koppel? Verzin elkaars opties en je hebt gegarandeerd veel te lachen.",
      howTo: [
        "Typ van wie de toekomst is en vul op elke regel vier opties in, of tik op de dobbelsteen voor nieuwe ideeën.",
        "Druk op Teken de spiraal en tik op Stop wanneer je wilt. Het aantal ringen is je magische getal.",
        "MASH telt rond langs alle opties en streept elke optie door waar het op uitkomt. Regels met nog maar één optie slaat het over.",
        "Als er op elke regel nog één optie over is, is dat jouw toekomst. Deel hem, draai opnieuw of doe die van je partner.",
      ],
      tips: [
        "Meng droomopties met gekke opties: de grappigste toekomsten deel je het leukst.",
        "Voor koppels: schrijf stiekem de opties van je partner op en laat hem of haar daarna de spiraal tekenen.",
      ],
      faq: [
        ["Waar staat MASH voor?", "Mansion, Apartment, Shack en House: de vier plekken waar je later kunt wonen. De andere regels bepaal je zelf."],
        ["Hoe werkt het tellen?", "Je magische getal uit de spiraal telt rond langs alle opties die nog meedoen en streept elke optie door waar het op uitkomt, tot er op elke regel nog één over is."],
        ["Wat is het spel MASH?", "Een waarzeggerijspel op papier van het schoolplein: je schrijft keuzes op voor je huis, baan, huisdier en meer, tekent een spiraal voor een tovergetal en telt af tot één toekomst. Gewoon voor de lol."],
        ["Hoe speel je MASH op papier?", "Schrijf MASH bovenaan, vier keuzes per lijst en teken een spiraal tot iemand stop zegt; tel de rondjes. Tel met dat getal de keuzes af en streep door waar je uitkomt, tot er in elke lijst één over is."],
      ],
    },
    fortune: {
      intro:
        "Speel Happertje gratis online in je browser: het gevouwen papieren happertje (of hemel en hel) van school, gemaakt voor twee. De een bedient het papier, de ander kiest een kleur en twee getallen, en het laatste flapje onthult een voorspelling. Kies uit vier sets (Liefde, Onze toekomst, Durfopdrachten voor twee en Date-ideeën), of schrijf zelf acht voorspellingen en stuur de link naar je partner.",
      howTo: [
        "Kies een set. Je partner kiest een van de vier kleuren.",
        "Het happertje gaat open voor elke letter van de kleur, om en om heen en weer. Je partner kiest een van de getallen die je ziet.",
        "Het gaat zo vaak open als dat getal. Je partner kiest nog een laatste getal en dat flapje gaat omhoog en toont de voorspelling.",
        "Vraag nog eens met hetzelfde happertje, of vouw een nieuwe voor acht verse voorspellingen.",
      ],
      tips: [
        "Wissel elkaar af: de een bedient het papier, de ander kiest, en dan omdraaien.",
        "Durfopdrachten voor twee en Date-ideeën zijn leuk om echt te doen: probeer er vanavond een.",
        "Maak je eigen happertje: schrijf acht lieve zinnen en stuur de link, zodat je partner het happertje opent dat jij hebt gemaakt.",
      ],
      faq: [
        ["Hoe werkt een papieren happertje?", "Kies een kleur en het happertje gaat open voor elke letter, kies een getal en het gaat zo vaak open, kies dan een laatste getal en til het flapje op om de voorspelling te lezen."],
        ["Kan ik zelf voorspellingen schrijven?", "Ja. Kies Maak je eigen, schrijf acht voorspellingen en speel ze zelf of stuur de link naar je partner."],
        ["Is het gratis?", "Ja. Je speelt gratis in je browser op je telefoon of computer, zonder iets te downloaden."],
        ["Hoe vouw je een happertje?", "Neem een vierkant papier, vouw de vier hoeken naar het midden, draai het om en vouw de hoeken weer naar het midden. Vouw het dubbel in beide richtingen en steek je vingers in de vier zakjes. Schrijf kleuren buiten, cijfers binnen en onder elk flapje een boodschap."],
        ["Wat schrijf je in een happertje?", "Kleuren op de vier buitenkanten, acht cijfers aan de binnenkant en acht boodschappen onder de flapjes: vragen, opdrachten of plannen. Hier kies je een pakket of schrijf je je eigen acht boodschappen."],
      ],
    },
    coupleshow: {
      intro:
        "Speel de Koppelquiz gratis online: een retro tv-quiz voor twee, in de geest van de klassieke quizzen voor pasgetrouwden, op één telefoon. Bij elke vraag kiest degene over wie het gaat stiekem het eigen antwoord, geeft de telefoon door en de partner raadt. Goed geraden levert punten op: 10 in ronde 1, 20 in ronde 2 en 30 in de finale. Drie rondes, twaalf vragen, twee spreekgestoelten en een grote rode buzzer.",
      howTo: [
        "Typ jullie namen en tik op Start de show.",
        "De vraagkaart zegt over wie de vraag gaat. Die persoon kiest het eigen antwoord terwijl de ander wegkijkt.",
        "Geef de telefoon door. De partner raadt; goed geraden levert de punten van de ronde op.",
        "Druk op de buzzer voor de volgende vraag. Na drie rondes laat de finale zien hoeveel jullie goed hadden.",
      ],
      tips: [
        "Denk niet te lang na: je eerste ingeving over je partner klopt meestal.",
        "Praat over elke misser. De verrassingen zijn het leukst.",
        "Ronde 3 gaat over jullie samen en telt drie keer, dus alles kan nog draaien.",
      ],
      faq: [
        ["Hoe speel je een koppelquiz thuis?", "De een beantwoordt stiekem een vraag over zichzelf, de ander raadt, en goed geraden levert punten op. De Koppelquiz regelt vragen, beurten en punten op één telefoon."],
        ["Scoren we allebei?", "Ja. Wie goed raadt, krijgt de punten, dus jullie scoren allebei."],
        ["Is het gratis?", "Ja. Het is gratis in je browser, zonder download en zonder account."],
        ["Hoeveel vragen zijn er?", "Elke show heeft drie rondes van vier vragen uit een grotere verzameling, dus de volgende vraagt andere dingen."],
      ],
    },
    duet: {
      intro:
        "Duet Ritme is een gratis ritmespel voor twee in je browser. De één speelt de melodie op de keytar, de ander de drums, en de noten vallen in de maat van de muziek over twee banen naar beneden. Gouden duetnoten komen op beide banen tegelijk: raak ze samen, dan loopt Harmonie vol en gaat de Duetstand met dubbele punten aan. 24 eigen nummers van wals tot disco, drie niveaus en een schildpaddenband. Speel op één toetsenbord, op één telefoon met drie knoppen elk, of online op twee telefoons met een uitnodigingslink.",
      howTo: [
        "Speler 1 (roze, de melodie) speelt met A, S en D. Speler 2 (blauw, de drums) speelt met J, K en L of de pijltjes. Op een telefoon krijgt ieder onderaan drie knoppen.",
        "Druk op de toets van de baan precies als de noot de lijn onderaan raakt. Perfect, Super en Goed leveren punten op; een noot die erdoor glipt is Mis.",
        "Gouden noten vallen op beide banen tegelijk. Raak ze samen en Harmonie schiet omhoog; perfecte tikken vullen hem ook, missers laten hem leeglopen.",
        "Is Harmonie vol, dan begint de Duetstand: acht tellen lang telt elk punt dubbel. Speel het nummer uit voor een cijfer van S tot D; elk nummer opent het volgende.",
      ],
      tips: [
        "Luister ook, niet alleen kijken: de melodienoten volgen het liedje, de drumnoten de basdrum, snare en hi-hat.",
        "Tel elkaar in voor de gouden noten, desnoods hardop. Ze samen raken levert veel meer op dan een lange solocombo.",
        "Begin op Makkelijk: minder noten, geen hi-hats, en ze vallen langzamer.",
      ],
      faq: [
        ["Kunnen we op twee telefoons spelen?", "Ja. Kies Online, maak een tafel en stuur je partner de link: ieder speelt zijn eigen partij op zijn eigen telefoon, en het nummer start op beide tegelijk."],
        ["Kan ik alleen spelen?", "Nee, Duet Ritme is voor twee gemaakt: de één speelt de melodie, de ander de drums. Online speel je met iemand die niet naast je zit."],
        ["Hoe halen we een S?", "Raak samen zo'n 94% van de noten. Perfecte tikken tellen het zwaarst, en een volle Harmonie verdubbelt je score."],
      ],
    },
    armory: {
      intro:
        "Speel Armory Range gratis: een first-person schietspel waarin je een wapenkamer opbouwt en een schietbaan vrijmaakt van tegenstanders. Koop wapens, laat een wapen op zijn tweeling vallen om het te upgraden en klim van een klein pistool naar geweren met kijker, een machinegeweer met patroonband en een minigun: 16 modellen in drie series, daarna eindeloos sterren. Op de baan vuurt het wapen vanzelf zolang je vizier op een doelwit staat, dus het draait om waar je richt en wanneer je herlaadt. Hoofdschoten leveren dubbel op, reeksen vermenigvuldigen je munten en de bevoorradingskist geeft om de paar minuten een gratis wapen. Zonder download, op computer of telefoon.",
      howTo: [
        "Druk op Spelen om de volgende missie te beginnen. Tegenstanders komen door de deuren binnen en dekken zich achter kisten en vaten.",
        "Richt met de muis of sleep met je vinger op een telefoon. Het wapen vuurt vanzelf zolang het vizier op iemand staat; een klik of ingedrukte knop vuurt ook.",
        "De ring van elke tegenstander loopt vol voordat hij op je schiet. Schakel eerst uit wie zijn ring bijna vol heeft en houd je levensbalk boven nul.",
        "Druk op R (of Herladen op een telefoon) om te herladen. Druk nog eens als de balk in het gouden vak staat voor perfect herladen: meteen een vol magazijn en meer schade tot het leeg is.",
        "Open de Wapenkamer (de knop bovenaan of E) om wapens te kopen. Laat een wapen op zijn tweeling vallen voor het volgende niveau en tik een wapen aan om het vast te houden. Elk wapen in het rek levert ook munten op.",
        "Het tabblad Munitie verkoopt zware kogels, grotere magazijnen, snelle handen en hollepuntkogels. Haal missies voor munten en tot drie sterren, en speel gehaalde missies opnieuw.",
      ],
      tips: [
        "Richt op het hoofd: een hoofdschot doet dubbele schade en een hoofdschot-kill levert dubbel op.",
        "Houd je reeks vast: elke drie kills zonder geraakt te worden verhogen je muntvermenigvuldiger, tot ×2,5.",
        "Voeg een paar samen voordat je opnieuw koopt: prijzen stijgen met elk gekocht wapen, samenvoegen kost niets.",
        "Open de bevoorradingskist zodra hij schudt: hij geeft een gratis wapen, soms een niveau hoger.",
        "Schilden houden lichaamsschoten tegen: wacht op het hoofd of pak een sluipschuttersgeweer.",
        "Met een sluipschuttersgeweer zoomt een dodelijk hoofdschot in, en een kill in één schot vertraagt de tijd even.",
        "Herlaad tussen de golven, niet midden in een gevecht, en mik elke keer op het gouden vak.",
      ],
      faq: [
        ["Is Armory Range gratis?", "Ja. Het speelt in je browser op gamelake.com, zonder download of account, op computer, tablet of telefoon."],
        ["Hoe upgrade ik een wapen?", "Laat in de wapenkamer een wapen op een ander van hetzelfde niveau vallen. Het paar wordt één wapen van het volgende niveau, met meer schade en meer munten per seconde."],
        ["Hoeveel wapens zijn er?", "Zestien modellen, van het pistool Pip tot de minigun Spinner, in drie series: Field, Mk II met gouden ring en Mk III met cyaan ring. Na niveau 48 verdienen wapens sterren."],
        ["Houd ik munten als een missie mislukt?", "Ja. Elke kill betaalt meteen en blijft van jou, of je nu wint of verliest. Een gehaalde missie geeft een bonus en tot drie sterren."],
        ["Verdien ik als ik niet speel?", "Ja. Je rek blijft tot twee uur lang op halve snelheid verdienen terwijl het spel dicht is."],
        ["Moet ik klikken om te schieten?", "Nee. Het wapen vuurt vanzelf zolang het vizier op een doelwit staat, zodat jij je op richten, hoofdschoten en herladen richt."],
        ["Kan ik tegen een vriend spelen?", "Ja. Daag een vriend uit geeft jullie allebei twee minuten lang dezelfde tegenstanders en hetzelfde leenwapen; kills, hoofdschoten en een snelle finish met veel HP beslissen."],
      ],
    },
    riftpatrol: {
      intro:
        "Speel Rift Patrol gratis: een rail-shooter waarin monsters door scheuren over een hele straat in de stad stromen. De camera brengt je de straat door, stop voor stop, en draait naar waar ze vandaan komen: een scheur in het wegdek, een scheur bij een garagedeur, de poort van een donkere binnenplaats of een gat in de lucht waar een duiveltje vlak voor je uit valt. Jij richt en schiet. Wil een monster toeslaan, dan trekt er een vizier om hem samen, groen, geel, rood: schiet voordat het vastklikt. Maak een stop schoon en de scheur sluit zich. Kopschoten vullen de Woede, die de tijd vertraagt. Kaart 1 eindigt met de Brute Koning.",
      howTo: [
        "Druk op Spelen: de camera loopt de Vierde Straat op naar de eerste scheur.",
        "Richt en klik om te schieten, of tik op je telefoon. Zes kogels: R, rechtsklik of de knop Herladen.",
        "Wil een monster toeslaan, dan trekt het vizier van groen naar rood samen. Schiet voordat het vastklikt, anders verlies je een leven.",
        "Maak elke stop schoon en de camera draait naar de volgende. Schiet aan het eind de Brute Koning in de ogen als hij de knots heft.",
      ],
      tips: [
        "Richt op het hoofd: dubbele schade, dubbele punten en je Woede loopt op.",
        "Schiet eerst het roodste vizier, niet het dichtstbijzijnde monster.",
        "Gaat er een scheur open in de lucht, dan valt er zo een duiveltje vlak voor je.",
        "Herlaad terwijl de camera rijdt, niet als een vizier rood is.",
      ],
      faq: [
        ["Is Rift Patrol gratis?", "Ja. Je speelt het in de browser, zonder download of account, op een computer of telefoon."],
        ["Wat betekent het vizier om een monster?", "Dat het gaat toeslaan. Het begint wijd en groen, trekt samen via geel en wordt vlak voor de klap rood."],
        ["Hoe versla ik de Brute Koning?", "Schiet op zijn gloeiende ogen als hij de knots heft: twee treffers maken hem versuft. Schiet de duiveltjes neer die hij roept."],
      ],
    },
    hardest: {
      intro:
        "Speel Het Moeilijkste Spel gratis online: een ontwijkspel van bovenaf waarin je een rode kubus van het groene startvak naar de gouden finish stuurt terwijl blauwe bollen in vaste banen over de vloer vegen. Pak elke munt, rust uit op de groene vakken en tel je missers in 40 levels verdeeld over vier werelden. Zonder download, op de computer en op je telefoon.",
      howTo: [
        "Kies op het startscherm een wereld en een level en druk op Spelen. Elk level dat je haalt, opent het volgende.",
        "Beweeg met de pijltjestoetsen of WASD. Op je telefoon zet je je vinger ergens neer en sleep je de kant op die je wilt; de kubus beweegt zolang je vasthoudt en stopt als je loslaat.",
        "Een blauwe bol raken is een misser: je gaat terug naar het laatste groene vak dat je bereikte, en de munten die je sindsdien pakte gaan ook terug. Een rode spookkubus markeert de plek.",
        "Pak alle gouden munten en bereik de gouden finish om het level te halen. Druk op R of op de herstartknop in de balk om het level wanneer je wilt opnieuw te beginnen.",
      ],
      tips: [
        "Kijk eerst, ga dan. Elke bol herhaalt dezelfde baan met dezelfde snelheid, dus een opening die één keer opengaat, gaat weer open.",
        "Blijf op een groen vak staan tot de bollen staan zoals jij wilt en ga dan in één keer.",
        "Pak een munt en ga meteen terug naar een veilig vak: een munt telt pas als je er een groen vak mee bereikt.",
        "Volg een bol in zijn baan in plaats van hem tegemoet te lopen. Vlak achter een bol is de veiligste plek.",
        "Gebruik de spookkubussen. Waar ze zich ophopen, zit je timing ernaast.",
        "Schuin is niet sneller dan recht: snijd een hoek alleen af als de weg echt korter wordt.",
        "Vast? Leer het me stuurt Hops' geest naast je door het level. Volg hem één keer en probeer het dan zelf; dat potje telt niet mee voor de ranglijst.",
      ],
      faq: [
        ["Is het spel eerlijk?", "Ja. De bollen volgen vaste banen die alleen van de tijd afhangen, nooit van waar jij bent. Elk level is gehaald door een testspeler die bij elke zet net te vroeg of te laat mag zijn, dus elk level is met vaardigheid te halen."],
        ["Kosten missers iets?", "Nee. Missers worden geteld, niet bestraft. Zonder missers krijg je drie sterren, met hooguit drie twee, anders één."],
        ["Hoeveel levels zijn er?", "Veertig levels in vier werelden van tien: Patrouille, Uurwerk, Doolhof en Storm."],
        ["Kan ik op mijn telefoon spelen?", "Ja. Houd je telefoon rechtop en het level draait zodat de start onderaan staat; sleep ergens op het scherm om te sturen."],
        ["Wat telt de ranglijst?", "Je sterren uit alle gehaalde levels: minder missers in meer levels brengt je omhoog."],
      ],
    },
    streetfootball: {
      intro:
        "Straatvoetbal is een gratis 3D-voetbalspel in je browser: een één tegen één op een veldje in een oude loods. Ren, spring, kop de bal, neem hem op de volley, zet een sliding in en vul je Super-balk voor een schot in vuur en vlam dat de ander omver blaast. Druk op Spelen en je hebt binnen seconden een tegenstander, of stuur een vriend de link op het startscherm en speel online. Een wedstrijd duurt 90 seconden; bij gelijkspel wint de volgende goal. Zonder download en zonder account.",
      howTo: [
        "Loop met A en D (of de pijltjes) en spring met W. Het doel waar je op speelt is aan de overkant; je eigen doel ligt achter je.",
        "Druk op Spatie om te schieten. Op de grond is het een schot op doel, in de lucht een volley. Houd richting het doel voor een hard, laag schot, of naar achteren voor een lobje.",
        "Druk op E om te springen en te koppen. Een kopbal bovenin je sprong stuurt de bal richting het doel.",
        "Druk op S voor een sliding. Ben je eerst bij de bal, dan schiet hij weg; haal je alleen de speler neer, dan is het een overtreding. De tweede is geel, de derde rood, en de ander krijgt een goal.",
        "Ligt de bal achter je, druk dan op Spatie: vanaf kniehoogte een omhaal over je hoofd, op de grond een draai die eindigt in een schot. Ren je achteruit op een rollende bal, dan draai je vanzelf met hem mee.",
        "Elke goede balaanraking vult je Super-balk. Is hij vol, dan is je volgende schot of kopbal een Super: de bal vat vlam en gooit iedereen die hij raakt omver.",
      ],
      tips: [
        "Jaag de bal niet tot voor je eigen doel: loop erlangs en laat de draai hem eruit halen.",
        "Bewaar je Super voor een bal voor het doel. Raakt hij de ander, dan valt die om, maar de bal stuitert terug.",
        "Ga alleen sliden als je eerst bij de bal bent. Na twee overtredingen ben je één sliding verwijderd van een cadeaugoal.",
        "Kopballen winnen de hoge ballen. Spring vroeg als de bal naar je toe valt.",
      ],
      faq: [
        ["Kan ik met een vriend spelen?", "Ja. Op het startscherm staat een link klaar voor je vriend: stuur hem door en de wedstrijd begint op beide schermen zodra hij hem opent."],
        ["Kan ik op mijn telefoon spelen?", "Ja. Draai je telefoon op z'n kant; met de knoppen op het scherm loop, spring, kop, slide en schiet je."],
        ["Waarom telde de bal boven op het doel niet?", "Een goal telt alleen als de bal onder de lat door gaat. De bovenkant van elk doel is dicht met een net, en de bal rolt terug in het spel."],
        ["Is het spel af?", "Het is een speltest: nieuw en nog in de maak. Klopt er iets niet, laat het weten met Probleem melden onder het spel."],
      ],
    },
    penalty: {
      intro:
        "Penaltyserie is een gratis 3D-penaltyspel in je browser. Vijf penalty's per kant tegen Hops, dan sudden death: je schiet en je keept. Veeg door de bal om je schot te plaatsen, buig je veeg om hem met effect in de kruising te krullen, of stift hem over een keeper die te vroeg duikt. In het doel lees je de aanloop van de nemer en duik je bij het schot. Speel tegen Hops op Makkelijk, Normaal of Moeilijk, of online tegen een vriend met een link. Geen download, geen account en geen geld: gewoon voetbal.",
      howTo: [
        "Om te schieten veeg je van de bal naar de plek in het doel die je wilt raken. Hoe sneller je veegt, hoe harder het schot; alleen de laatste beweging telt, dus laat los terwijl je vinger nog beweegt.",
        "Buig je veeg voor effect: een boog naar links krult de bal naar links, naar rechts naar rechts. Een rechte veeg gaat recht.",
        "Druk op Stiftje (of houd Shift ingedrukt op de computer) voor een lobje dat onder de lat valt, ideaal tegen een keeper die vroeg gaat.",
        "In het doel veeg je naar waar je wilt duiken. Duik precies bij het schot: te vroeg, en een goede nemer ziet het en kiest de andere hoek.",
        "Elke kant neemt vijf penalty's. Staat het gelijk, dan volgt sudden death: om de beurt één penalty tot de een scoort en de ander mist.",
      ],
      tips: [
        "Laag en hard in de hoek verslaat de keeper vaker dan een slap schot in de kruising. Bewaar de kruising voor echt harde schoten.",
        "Wissel van hoek. Op Normaal en Moeilijk onthoudt Hops waar je schiet en gaat hij goed gokken.",
        "Let op de aanloop: een brede aanloop van één kant gaat meestal schuin. Tik op het gezicht van Hops voor een tip.",
      ],
      faq: [
        ["Kan ik penalty's nemen tegen een vriend?", "Ja. Kies Online spelen en stuur je vriend de link. Jullie kiezen tegelijk, schot en duik, en dan volgt de penalty op beide schermen."],
        ["Is dit een gokspel?", "Nee. Penaltyserie is een gratis voetbalspel zonder geld, zonder weddenschappen en zonder prijzen. Je speelt voor de score en je plek op de ranglijst."],
        ["Kan ik op mijn telefoon spelen?", "Ja. Houd je telefoon rechtop en veeg met je duim. Op de computer speel je met de muis."],
        ["Hoe geef ik de bal effect?", "Maak je veeg gebogen. Hoe sterker de boog, hoe meer de bal draait; je ziet het op de effectmeter terwijl je veegt."],
      ],
    },
    pool: {
      intro:
        "Pool is een gratis potje 8-ball pool in je browser. Breek de driehoek, kies hele of halve ballen, werk je groep weg en pot de 8 in het gat dat je aanwijst. De tafel speelt als een echte: de witte bal krijgt rolleffect, trekeffect en zij-effect, ballen nemen elkaar mee bij het raken en kaatsen netjes van de banden. Speel tegen Hops op Makkelijk, Gemiddeld of Moeilijk, of geef één telefoon door aan een tweede speler. Geen download, geen account nodig.",
      howTo: [
        "Sleep ergens op de tafel om de keu rond de witte bal te draaien. De keu springt niet naar je vinger toe, maar draait mee met hoe ver je beweegt. Tik op een bal om er recht op te richten en gebruik de balk onder de tafel om heel precies bij te stellen.",
        "Trek de krachtbalk rechts naar beneden en laat los om te stoten. Hoe verder je trekt, hoe harder de stoot. In de bovenaanzicht kun je de keu ook achter de bal vastpakken en naar achteren trekken.",
        "Tik op de witte bal in de hoek om effect mee te geven: raak je hem laag, dan trekt de witte bal terug (trekbal). Raak je hem hoog, dan rolt hij door (rolbal). Links of rechts geeft zij-effect.",
        "De eerste bal die je na de break pot, bepaalt je groep: hele ballen (1–7) of halve ballen (9–15). Pot ze alle zeven en dan pas de 8. Voor de 8 wijs je het gat aan. Pot je hem in een ander gat, dan verlies je het spel.",
        "Bij een fout krijgt je tegenstander bal in hand. Dat is zo als je de witte bal pot, eerst een bal van de verkeerde groep raakt, niets raakt, of als er na de aanstoot geen bal een band raakt.",
      ],
      tips: [
        "Denk altijd een stoot vooruit: waar komt de witte bal na je pot te liggen? Met een beetje trek- of rolbal heb je meteen een makkelijke volgende pot.",
        "Raak bij de break de voorste bal vol en hard. Een zachte break laat de driehoek te dicht liggen en geeft je tegenstander een open tafel.",
        "Heb je geen goede pot, speel dan safe: laat de witte bal achter je eigen ballen stoppen, zodat je tegenstander geen vrij schot heeft.",
      ],
      faq: [
        ["Kan ik pool spelen met een vriend?", "Ja. Kies Pass & play en geef de telefoon na elke beurt door, of speel samen op één computer."],
        ["Wat gebeurt er als ik de 8 te vroeg pot?", "Dan verlies je het spel, net als bij echte 8-ball. De enige uitzondering is de 8 potten bij de break: die wordt dan teruggezet op de stip."],
        ["Hoe geef ik effect aan de witte bal?", "Tik op de witte bal in de hoek en sleep het rode puntje: laag voor trekeffect, hoog voor rolbal, links of rechts voor zij-effect. De keu beweegt mee."],
        ["Kan ik op mijn telefoon spelen?", "Ja. Pool speelt rechtop op een telefoon, met de tafel langs het scherm en de bediening onder je duimen."],
      ],
    },
    seesaw: {
      intro:
        "Wipwap is een gratis coöp-balansspel voor twee in je browser. Twee vrienden delen een plank op een steunpunt: spring op het ene uiteinde en het andere lanceert je maatje de lucht in. Gebruik die worpen om alle lekkernijen op het scherm te pakken. Speel op één toetsenbord, op één telefoon met knoppen voor ieder, of online op twee telefoons met een uitnodigingslink. 36 levels in drie werelden, met pinguïns, konijntjes of zout en peper.",
      howTo: [
        "Speler 1 loopt met A en D, springt met W en stampt met S. Speler 2 gebruikt de pijltjestoetsen. Op een telefoon neemt ieder een kant van het scherm.",
        "Ga op een uiteinde van de wipwap staan. Landt je maatje op het andere uiteinde, dan schiet jouw kant omhoog en vlieg jij de lucht in.",
        "Hoe harder de landing, hoe hoger de worp: laat je van een hoog blok vallen of druk in de lucht omlaag om op de plank te stampen.",
        "Stuur in de lucht naar links of rechts om een lekkernij of een richel te halen. Pak alle lekkernijen om het level te halen; snel zijn levert drie sterren op.",
      ],
      tips: [
        "Kijk voor een worp of degene die vliegt helemaal aan het uiteinde staat: daar gooit hij het hoogst.",
        "Mis? De plank blijft naar jouw kant hangen, dus je maatje hoeft alleen opnieuw te springen.",
        "Niet bij elkaar? Kies Online en stuur de link: ieder speelt op zijn eigen telefoon.",
      ],
      faq: [
        ["Kunnen we op twee telefoons spelen?", "Ja. Kies Online, maak een tafel en stuur je maatje de link: ieder speelt op zijn eigen telefoon."],
        ["Kunnen twee mensen op één telefoon spelen?", "Ja. Bij Twee spelers heeft ieder knoppen aan zijn eigen kant van het scherm: links, rechts, springen en stampen."],
        ["Hoe krijg ik drie sterren?", "Pak alle lekkernijen snel. Elk level heeft een doeltijd: versla die voor drie sterren, iets langer geeft er twee."],
      ],
    },
    threelegged: {
      intro:
        "Driebeenrace is een gratis driebeenrace-spel voor duo's, gewoon in je browser. Jij en je partner hebben de binnenste benen vastgebonden met een rood lint, en jullie rennen alleen goed als jullie als één bewegen: allebei tik je op elke tel van de muziek op Stap en bij elke horde druk je samen op Spring. Race tegen de teams van Hops in de Sportdagbeker van drie races, op één toetsenbord (een of twee duo's), op één telefoon op z'n kant of online met tot vier duo's, ieder op een eigen apparaat. Zonder download.",
      howTo: [
        "Tik op elke tel op Stap. De tellen wisselen elkaar af: bij VAST stappen de vastgebonden benen naar voren, bij BUITEN de buitenste. Volg de vakjes op het stappenspoor en tik als er een bij de gele lijn komt.",
        "Jullie tikken allebei op elke tel. Precies op de tel en samen zet je een hele pas; net ernaast wiebel je en ga je langzamer; een gemiste tel (of twee keer tikken) is struikelen, en twee keer achter elkaar en jullie liggen allebei.",
        "Als „Samen springen!” verschijnt, drukken jullie allebei binnen een kwart seconde op Spring, vlak voor de horde. Te laat en je loopt erop en valt.",
        "Op één toetsenbord stapt speler 1 met A en springt met W, speler 2 stapt met L en springt met I; een tweede duo gebruikt V en F, N en J. Op een telefoon op z'n kant heeft ieder een grote Stap-knop en een Spring-knop in de eigen hoek.",
        "Een beker is drie races: Opwarmen, Horden en De finale, elke keer iets sneller. Elke race geeft 4, 3, 2 of 1 punt per plek, en het duo met de meeste punten wint de beker.",
      ],
      tips: [
        "Tik op de tel, niet zo snel als je kunt: een tik te veel telt als struikelen.",
        "Tel hardop mee: „vast, buiten, vast, buiten”. Duo's die praten blijven in de maat.",
        "Een lange reeks passen op de tel maakt jullie elke keer een beetje sneller: een nette race verslaat een hectische.",
      ],
      faq: [
        ["Met hoeveel kun je het spelen?", "Twee spelers vormen een duo. Speel één duo op een telefoon, een of twee op één toetsenbord, of met 2 tot 8 mensen online, twee per duo. Hops rent in lege banen en vormt een duo met wie alleen komt."],
        ["Hoe win je een driebeenrace?", "Door in de maat te blijven: jullie bewegen eerst samen de vastgebonden benen en dan samen de buitenste, op een vaste telling. Korte, gelijke passen winnen van lange, gehaaste, en praten („vast, buiten”) houdt jullie bij elkaar."],
        ["Is het gratis?", "Ja. Het is gratis in de browser op telefoon en computer, zonder download en zonder account."],
        ["Kan ik online met vrienden spelen?", "Ja. Kies Online en nodig vrienden uit met een link of code, of gebruik snel spelen. Ieder bestuurt één been van een duo op een eigen apparaat."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush is een gratis io-spel voor 16 spelers in je browser, en iedereen speelt voor zichzelf. Je rent over een grote papieren vloer en zet bij elke stap een dominosteen achter je neer: je rij. Pakjes op de vloer vullen je hand. Gooi je rij om en een golf loopt erdoorheen vanaf het eind dat het dichtst bij je is; elke steen die valt is een punt voor jou. Een vallende steen gooit ook elke staande steen vlak ernaast om, ook die van anderen, en die punten zijn van jou, dus ren eerst door de rij van een tegenstander voor je omgooit. Maar loopt een golf die iemand anders begon je hele rij op terwijl je bij het eind staat, dan word je omvergegooid. Speel nu en je komt op een vloer waar al gespeeld wordt, of open een feestkamer en nodig vrienden uit. Geen klok, geen download en geen account nodig.",
      howTo: [
        "Stuur met de muis, de pijltjestoetsen of WASD. Op je telefoon sleep je ergens op de vloer en je rent die kant op.",
        "Ren over pakjes om je hand te vullen. Elk pakje geeft vijf stenen en zolang je er hebt, zet je er bij elke stap een neer.",
        "Gooi om met de spatiebalk, een klik of de grote knop Omgooien op je telefoon. Een golf loopt vanaf het dichtste eind door je rij en elke vallende steen is een punt. Je volgende steen begint een nieuwe rij.",
        "Een vallende steen gooit elke staande steen vlak ernaast om, van wie die ook is. Ren door de rij van een tegenstander en gooi dan om: je golf springt naar zijn rij en elke steen van hem die valt is jouw punt.",
        "Houd je rij in de gaten. Knippert je loper rood, dan loopt er een golf op die jij niet begon. Gooi meteen om: je eigen golf vanaf jouw eind beschermt je.",
        "Bereikt de golf van een ander de nieuwste steen van je rij terwijl je ernaast staat, dan word je omvergegooid en zie je je eindkaart: punten, grootste val, beste plek en tijd.",
      ],
      tips: [
        "Gooi vaak om als er andere lopers in de buurt zijn. Een lange rij is veel waard, maar ook een lange lont.",
        "De beste punten zitten in andermans rijen. Zoek een lange rij in de buurt, ren erdoorheen en gooi om.",
        "Houd je hand vol. Zonder stenen laat je geen rij achter en heb je niets om om te gooien.",
        "Rijen die elkaar kruisen, vallen samen. Denk voor je door een lange rij rent na welke golf er het eerst bij kan zijn.",
        "Een rode ring om je loper betekent gevaar. Meteen omgooien is bijna altijd het antwoord.",
      ],
      faq: [
        ["Wat is Domino Rush?", "Domino Rush is een io-spel in de browser voor 16 spelers. Je legt al rennend een rij dominostenen en gooit die om voor punten, en een golf kan van jouw rij naar die van anderen springen."],
        ["Speel je in teams?", "Nee. Iedereen speelt voor zichzelf. Hops vult de lege plekken onder gewone namen, zodat de vloer altijd vol is."],
        ["Hoe lig ik eruit?", "Alleen door een golf die iemand anders begon. Loopt die je rij op tot de nieuwste steen terwijl je ernaast staat, dan word je omvergegooid. Eerst zelf omgooien beschermt je."],
        ["Verlies ik mijn punten als ik omver word gegooid?", "Nee. Elke steen die voor jou viel, blijft op je score staan. Het spel stopt en je eindkaart toont je totaal."],
        ["Hoe speel ik met vrienden?", "Kies Feestkamer, nodig vrienden uit met de link of code en kies hoeveel plekken voor mensen zijn. Jullie rennen allemaal op dezelfde vloer en Hops speelt de lege plekken."],
        ["Is Domino Rush gratis?", "Ja. Het is gratis in de browser op telefoon, tablet en computer, zonder download of account. Log in om op het scorebord te komen."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag is een gratis io-tikspel voor 16 spelers, gewoon in je browser, en iedereen speelt voor zichzelf. De zon trekt over een schoolplein en elke speler werpt een schaduw van haar af: lang in de ochtend en bij zonsondergang, kort rond het middaguur en langer naarmate je groter bent. Leg je schaduw op een tegenstander en zijn gloed stroomt naar jou. Houd je een kleinere speler even helemaal in je schaduw, dan is hij af en is de helft van zijn gloed van jou. Boomschaduw is veilig en 's nachts kan niemand worden afgetikt. Speel meteen en je komt op een plein waar al gespeeld wordt, of open een feestruimte en nodig vrienden uit. Geen timer, geen download, geen account nodig.",
      howTo: [
        "Stuur met de muis, de pijltjestoetsen of WASD. Op een telefoon sleep je ergens op het plein en ren je die kant op.",
        "Ren over de zonnevonkjes op het plein om ze op te rapen. Elk vonkje geeft gloed, en meer gloed maakt je groter.",
        "Kijk naar de zon bovenaan het scherm. Schaduwen wijzen van haar af: 's ochtends naar het westen, 's middags naar het noorden, bij zonsondergang naar het oosten, en ze zijn het langst aan het begin en het eind van de dag.",
        "Ga zo staan dat je schaduw op een andere speler valt, dan stroomt zijn gloed naar jou. Staat een kleinere speler even helemaal in je schaduw, dan is hij af en krijg jij de helft van zijn gloed.",
        "Blijf uit de schaduw van grotere spelers. Terwijl er een helemaal op je ligt, loopt er een ring om je heen vol: sprint weg voor hij dicht is, of ren de schaduw onder een boom in, waar niets je gloed afpakt of je aftikt.",
        "Sprint met de spatiebalk, een klik of de ronde Sprint-knop op een telefoon. Hij is kort en moet even opladen, dus gebruik hem om te ontsnappen of om iemand in te halen.",
        "Word je afgetikt, dan zie je je eindkaart: je felste gloed, hoeveel spelers je aftikte, je beste plek en je tijd in de zon.",
      ],
      tips: [
        "Jaag bij zonsopgang en zonsondergang. Lange schaduwen reiken ver: dan pakken de groten de kleintjes, en dan moet je je verstoppen als je klein bent.",
        "Rond het middaguur raap je veilig vonkjes in het open veld: schaduwen zijn kort en het is lastig iemand af te tikken.",
        "Alleen een grotere speler kan je aftikken, maar ieders schaduw pakt gloed af. Blijf niet stilstaan naast anderen.",
        "Boomschaduw schuift mee met de zon. Kijk waar hij valt voordat je erheen rent.",
        "Heel veel gloed lekt langzaam als vonkjes achter je weg. Blijf bewegen en blijf aftikken om bovenaan te blijven.",
      ],
      faq: [
        ["Wat is Shadow Tag?", "Shadow Tag is een io-game in de browser voor 16 spelers waarin schaduwen tikken. Je schaduw pakt gloed af van iedereen waar hij op valt, en de schaduw van een grotere speler kan een kleinere aftikken."],
        ["Speel je in teams?", "Nee. Iedereen speelt voor zichzelf. Hops neemt de lege plekken onder gewone namen, dus het plein is altijd vol."],
        ["Waarom kan ik iemand die groter is niet aftikken?", "Om af te tikken moet de andere speler helemaal in je schaduw staan, en een schaduw is maar een beetje breder dan de speler die hem werpt. Gloed afpakken van een grotere speler kan wel."],
        ["Wat gebeurt er 's nachts?", "Aan het eind van elke dag gaat de zon een paar seconden onder. 's Nachts zijn er geen schaduwen, dus niemand pakt gloed af of tikt af, en daarna begint een nieuwe ochtend."],
        ["Hoe speel ik met vrienden?", "Kies Feestruimte, nodig vrienden uit met de link of code en kies hoeveel plekken voor mensen zijn. Iedereen rent op hetzelfde plein en Hops speelt de lege plekken."],
        ["Is Shadow Tag gratis?", "Ja. Het is gratis in de browser op telefoon, tablet en computer, zonder download en zonder account. Log in om je felste gloed op het scorebord te zetten."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir is een gratis ritme-io-game voor 16 spelers, gewoon in je browser. Je leidt een koor van vuurvliegjes door een ommuurde tuin om middernacht, en de hele tuin houdt één maat. Knipper op de maat en je koor zingt: een ring van licht verspreidt zich en alle wilde vuurvliegjes erin sluiten zich bij je aan. Blijf op de maat knipperen voor een reeks, want hoe langer die is, hoe sterker je lied, en een sterker lied vlak bij een ander koor neemt een paar van zijn vuurvliegjes over. Knipper je naast de maat, dan zakt je reeks één stap en ben je even stil: timing wint, niet snelheid. Speel en je komt in een tuin die al bezig is, of open een feestkamer en nodig vrienden uit. Geen tijdslimiet, geen download, geen account nodig.",
      howTo: [
        "Stuur je voorste vuurvliegje met de muis, de pijltjestoetsen of WASD. Op je telefoon sleep je ergens in de tuin en je koor draait die kant op.",
        "Luister naar de maat of kijk naar de gestippelde ring om je koor: die sluit zich bij elke tel om je heen, en de stippen onderaan tellen de tellen van elke frase.",
        "Knipper op de maat met de spatiebalk, een klik of de ronde Knipper-knop op je telefoon. Je koor zingt en alle wilde vuurvliegjes in de lichtring komen erbij.",
        "Knipper tel na tel voor een reeks. Elke knipper op de maat speelt een hogere noot, je ring reikt verder en je lied wordt sterker.",
        "Zing bij een ander koor met een sterker lied en een paar van zijn vuurvliegjes stappen over. Een knipper naast de maat kost je reeks één stap en maakt je even stil, en een koor dat stopt met zingen valt langzaam uit elkaar.",
        "Word je overstemd terwijl je koor bijna leeg is, dan valt het uiteen en zie je je overzicht: je grootste koor, hoeveel tuin je verlichtte, je beste reeks en je tijd.",
      ],
      tips: [
        "Tel mee: een, twee, drie, vier. Rustig knipperen op elke tel is veel meer waard dan snel tikken, dat maakt je alleen stil.",
        "Ga alleen op een ander koor af als jouw reeks langer is dan die van hen. Kijk voordat je dichterbij komt.",
        "Hele grote koren vliegen langzamer en zijn makkelijk in te halen. Een klein koor met een lange reeks kan een reus vuurvliegjes afpakken.",
        "Blijf knipperen, ook als er niets in de buurt is. Je reeks blijft klaar voor het volgende gevecht en je koor valt niet uit elkaar.",
        "Zet het geluid aan: de maat tikt zachtjes en de noten die je zingt klimmen mee met je reeks, zo hoor je of je op de maat zit.",
      ],
      faq: [
        ["Wat is Firefly Choir?", "Firefly Choir is een io-game in de browser die je op de maat speelt. Iedereen leidt een koor van vuurvliegjes, en op de maat knipperen is hoe je er meer verzamelt en ze van andere koren afpakt."],
        ["Helpt snel tikken?", "Nee. Een knipper naast de maat kost je reeks één stap en maakt je even stil, dus gelijkmatige timing wint altijd."],
        ["Hoeveel mensen spelen in één tuin?", "Zestien koren. Mensen komen erbij wanneer ze willen en Hops leidt elk vrij koor, dus de tuin is altijd vol."],
        ["Hoe speel ik met vrienden?", "Kies Feestkamer, nodig vrienden uit met de link of code en kies hoeveel plekken voor mensen zijn. Iedereen leidt een eigen koor."],
        ["Is Firefly Choir gratis?", "Ja. Het is gratis in de browser op telefoon, tablet en computer, zonder download en zonder account. Log in om je grootste koor op het scorebord te zetten."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight is een gratis io-game met vliegergevechten voor 16 spelers in teams van twee, gewoon in je browser. Je vlieger vliegt boven een gouden wolkenzee en trekt zijn touw achter zich aan. Pak klosjes om dat touw langer te maken en snijd dan andere vliegers los door over hun touw te vliegen. Het gouden stuk van elk touw, vlak bij de vlieger, is de nek: kruis je die, dan vliegt die vlieger voorgoed weg. Kruis je een touw verder naar achteren, dan valt alleen het oude eind eraf, als klosjes die iedereen kan pakken. Speel nu en je komt meteen in een lucht waar al gevlogen wordt, of open een feestkamer en nodig vrienden uit. Geen tijdslimiet, geen download, geen account nodig.",
      howTo: [
        "Stuur met de muis, de pijltjestoetsen of WASD. Op je telefoon sleep je ergens over de lucht en je vlieger draait die kant op.",
        "Je vlieger staat nooit stil. Overal waar hij vliegt laat hij zijn touw achter, en het touw is zo lang als het getal bovenaan het scherm.",
        "Vlieg over de klosjes op de wolken om ze te pakken: elk klosje geeft een meter touw. Gouden klosjes komen van doorgesneden touwen en verdwijnen na een halve minuut.",
        "Vlieg over het touw van een andere vlieger om het door te snijden. Bij de glinsterende gouden nek vlak bij de vlieger vliegt hij weg; verder naar achteren snijd je het oude eind eraf en valt het als klosjes.",
        "Houd Trekken ingedrukt (spatie, de linkermuisknop of de ronde knop op je telefoon) om sneller te vliegen. Trekken kost touw, dus bewaar het om te ontsnappen en aan te vallen.",
        "Het touw van je maatje is altijd veilig voor jou, en het jouwe voor hem. Wordt je nek doorgesneden, dan zie je je eindkaart: je langste touw, losgesneden vliegers, je tijd in de lucht en je beste plek.",
      ],
      tips: [
        "Let op waar andere vliegers heen gaan, niet alleen waar ze zijn. Draait er een naar je gouden nek, draai dan scherp weg of trek.",
        "Een lang touw levert veel op, maar is ook een lang doelwit. Houd het opgerold in de buurt van je maatje.",
        "Snijd de oude einden van anderen eraf als ze dichtbij zijn: de klosjes vallen recht voor je neer.",
        "Val een nek van opzij aan, niet van voren, zodat je eigen nek achter je blijft.",
        "Gebruik Trekken in korte stoten. Twee seconden op het goede moment zijn beter dan tien seconden verspild touw.",
      ],
      faq: [
        ["Wat is Kite Fight?", "Kite Fight is een io-game in je browser, gebaseerd op het oude vliegervechten, waarbij iedereen elkaars touw probeert door te snijden. Hier is het touw van elke vlieger de weg die hij gevlogen heeft, en als je het met je vlieger kruist, is het door."],
        ["Wat is het gouden stuk van het touw?", "Dat is de nek: de laatste 15 meter touw vlak bij elke vlieger. Kruis de nek van een ander en zijn vlieger vliegt weg; houd die van jou weg bij andere vliegers."],
        ["Met hoeveel mensen speel je in één lucht?", "Zestien vliegers in acht teams van twee. Mensen komen erbij wanneer ze willen en Hops vliegt elke lege plek, dus de lucht is altijd vol."],
        ["Hoe speel ik met vrienden?", "Kies Feestkamer, nodig vrienden uit met de link of code en kies hoeveel plekken voor mensen zijn. Vrienden op plekken naast elkaar vliegen in hetzelfde team."],
        ["Is Kite Fight gratis?", "Ja. Het is gratis in de browser op telefoon, tablet en computer, zonder download en zonder account. Log in om je langste touw op de ranglijst te zetten."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad is een gratis io-game voor 16 spelers in teams van twee, gewoon in je browser. Elke blob is een glanzende druppel slijm op een groene snijmat: verlaat het gebied van je team, trek een lijn en kom terug om alles te veroveren wat die lijn insluit. Plet rivalen door hun lijnen te raken, red je partner als die geplet wordt en naai jullie rondjes aan elkaar voor enorme veroveringen. Als je speelt, kom je in een kamer die al bezig is, of je opent een feestkamer en nodigt vrienden uit. Geen timer, geen download, geen account nodig.",
      howTo: [
        "Stuur met de muis, de pijltjestoetsen of WASD. Op je telefoon sleep je ergens op de mat en je blob gaat die kant op.",
        "Op het gebied van je team ben je veilig. Zodra je het verlaat, trekt je blob een slijmlijn achter zich aan.",
        "Kom terug op je gebied: de lijn, en alles wat die van de rand van de mat afsluit, wordt slijm van je team. Het gestreepte vlak laat zien wat je nu zou veroveren.",
        "Raak de lijn van een ander team om die blob te pletten. Raakt iemand jouw lijn, of kruis je je eigen lijn, dan word jij geplet.",
        "Raakt de lijn van je partner de jouwe, dan veroveren jullie samen in één keer: een naad. Een geplette blob laat 5 seconden een spookje achter; je partner redt het door het aan te raken, een tegenstander laat het knappen. Redden kan maar één keer per 45 seconden.",
        "Is je spookje weg, dan zie je je kaart: je grootste deel van de mat, hoeveel je er pletste en hoe lang je het volhield. Nog een keer zet je terug naast je partner.",
      ],
      tips: [
        "Begin met korte rondjes die dicht bij elkaar vertrekken en terugkomen: veel kleine, veilige veroveringen tellen snel op.",
        "Kijk wie er in de buurt van je lijn komt, niet alleen waar je heen gaat. Ga naar huis zodra een rivaal jouw kant op draait.",
        "Plan rondjes samen: de een trekt de linkerkant, de ander de rechterkant, en in het midden maken jullie een naad.",
        "Rivalen zijn het kwetsbaarst ver van hun gebied, met een lange lijn achter zich. Dan snijd je die door.",
        "Blijf dicht genoeg bij je partner om te kunnen redden; een geredde blob houdt het gebied en krijgt 3 seconden een schild.",
      ],
      faq: [
        ["Wat is een io-game?", "Een io-game is een snel multiplayerspel in de browser waarin veel spelers één kaart delen en je op elk moment kunt instappen. Goo Squad is een io-game over gebied: je groeit door rondjes te trekken en verliest als iemand je lijn doorsnijdt."],
        ["Hoeveel mensen spelen in een kamer?", "Zestien: acht teams van twee. In een feestkamer nemen je vrienden plekken in en vult Hops elke lege plek, zodat de kamer altijd vol is."],
        ["Hoe speel ik met vrienden?", "Kies Feestkamer, nodig vrienden uit met de link of code en kies hoeveel plekken voor mensen zijn. Vrienden op plekken naast elkaar spelen in hetzelfde team."],
        ["Heeft het spel een timer?", "Tijdens het spelen loopt er geen klok, maar de kamer speelt in rondes. Is het grootste deel van de mat bezet, dan komen er geen nieuwe bases meer: geplet ben je eruit, tenzij je partner je redt, en het laatste team (of na drie minuten het grootste) wint de ronde. Daarna begint iedereen opnieuw op een schone mat."],
        ["Is Goo Squad gratis?", "Ja. Het is gratis in de browser op telefoon, tablet en computer, zonder download en zonder account. Log in om je grootste gebied op het scorebord te zetten."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up is een gratis online partyspel voor 2 tot 8 vrienden, gewoon in je browser. Iedereen speelt een rond vriendje van klei, en een level is pas klaar als jullie allemaal door de deur zijn. Zware kisten hebben meerdere vrienden nodig die tegelijk duwen, hoge randen haal je alleen via iemands hoofd, en platen houden hekken alleen open zolang er iemand op wacht. Speel met z'n vieren op één toetsenbord, met z'n tweeën op één liggende telefoon of met 2 tot 8 online, ieder op een eigen apparaat. Tien zelfgemaakte levels in de Zonsondergangheuvels, zonder download.",
      howTo: [
        "Loop naar links en rechts en spring. Op één toetsenbord gebruikt speler 1 A, D en W, speler 2 de pijltjes, speler 3 J, L en I en speler 4 F, H en T. Op een liggende telefoon heeft elke vriend knoppen aan zijn eigen kant.",
        "Pak de sleutel en breng hem naar de deur. Is die open, dan moet iedereen naar binnen: het level is klaar als de laatste vriend erdoor is.",
        "Een kist laat zien hoeveel vrienden hem tegelijk moeten duwen (nooit meer dan er meespelen). In een put wordt hij een brug, tegen een rand een opstapje.",
        "Is een rand te hoog, dan blijft één vriend stilstaan en springt een ander op zijn hoofd en omhoog.",
        "Platen houden hun hek open, of hun brug op zijn plek, alleen zolang er genoeg vrienden of een kist op staan. Stekels sturen wie ze raakt terug naar het begin.",
      ],
      tips: [
        "Overleg voordat je gaat lopen: bijna elk level vraagt iemand die op een plaat wacht of de opstap voor de rest is.",
        "Ga niet op een vriend staan die net wil springen: jouw gewicht blokkeert zijn sprong.",
        "Drie sterren: iedereen binnen, niemand valt en jullie verslaan de tijd van het level.",
      ],
      faq: [
        ["Met hoeveel kun je Huddle Up spelen?", "Met 2 tot 8. Tot vier op één toetsenbord, twee op één telefoon of 2 tot 8 online, ieder op een eigen apparaat."],
        ["Hoe spelen we online?", "Kies Online en nodig vrienden uit met een link of code, of zoek met Snel spelen een groep. Ieder stuurt zijn eigen vriendje."],
        ["Is Huddle Up gratis?", "Ja. Het is gratis in de browser op telefoon en computer, zonder download en zonder account."],
        ["Wat als iemand halverwege weggaat?", "Het level gaat door met wie er nog is, en kisten en platen vragen om minder vrienden."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove is een gratis vuur-en-waterspel voor twee, gewoon in je browser. Wick is van vuur en Drip van water: Wick loopt door lava, Drip door de zee, en elk eiland kom je alleen over door elkaar te helpen. Speel op één toetsenbord (WASD en de pijltjes), op één dwars gehouden telefoon met ieder een eigen knoppenset, of online op twee apparaten, met de link van een vriend of via snel spelen. Tien handgemaakte levels op de Vuurtoreneilanden, zonder download.",
      howTo: [
        "Wick loopt met A en D en springt met W. Drip gebruikt de pijltjestoetsen. Op een dwars gehouden telefoon zitten Wicks knoppen links en die van Drip rechts.",
        "Lava doet Wick niets en de zee doet Drip niets. Stapt iemand in de poel van de ander, dan gaan jullie allebei terug naar het begin. Paarse teer stuurt iedereen terug.",
        "Wick pakt de oranje vonken, Drip de blauwe parels.",
        "Ga op een plaat staan om het hek te openen of de lichtbrug aan te zetten. Vaak houdt de een de plaat vast terwijl de ander erdoor gaat.",
        "Staat Wick op een stoomgat, dan stijgt er stoom op die Drip omhoog draagt. Je bent klaar als ieder in de eigen deur staat: de zondeur voor Wick, de golvendeur voor Drip.",
      ],
      tips: [
        "Overleg: bijna elk level vraagt dat de een op een plaat of stoomgat wacht terwijl de ander loopt.",
        "De poel van de ander is nooit breder dan één sprong: neem een aanloop.",
        "Drie sterren: thuiskomen, alle vonken en parels pakken en de tijd van het level verslaan.",
      ],
      faq: [
        ["Is Cinder Cove een vuur-en-waterspel?", "Ja. Het is een eigen coöpspel met vuur en water, gemaakt voor GameLake: de een is vuur, de ander water, en ieder kan alleen door de eigen poelen."],
        ["Kunnen we op twee apparaten spelen?", "Ja. Kies Online en stuur je vriend de link, of gebruik snel spelen om met iemand nieuws te spelen. Ieder speelt het eigen figuurtje op het eigen apparaat."],
        ["Kunnen twee mensen op één telefoon spelen?", "Ja. Houd de telefoon dwars: Wicks knoppen zitten links, die van Drip rechts."],
        ["Lijkt Cinder Cove op Fireboy and Watergirl?", "Hou je van vuur-en-waterpuzzels zoals Fireboy and Watergirl, dan speelt Cinder Cove in dezelfde sfeer: twee vrienden, een van vuur en een van water, elk met eigen poelen, edelstenen en deur. Het is een eigen spel met eigen figuren en levels en hoort niet bij die reeks."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring is een gratis coöperatief platformspel voor twee, gewoon in je browser. Rosa en Blu, twee kleine lantaarngeesten, zijn met één gloeiend touwtje aan elkaar vastgebonden, en elk dak gaat pas open als jullie samen bij de lantaarndeur komen. Speel op één toetsenbord (WASD en de pijltjes), op één telefoon met elk een eigen set knoppen, of online op twee telefoons met een uitnodigingslink. 48 handgemaakte levels in vier werelden (Lantaarndaken, Uurwerktoren, Besneeuwde pas en Feestnacht), zonder download.",
      howTo: [
        "Rosa loopt met A en D, springt met W en trekt met S. Blu gebruikt de pijltjestoetsen. Op een telefoon pakt ieder één kant van het scherm.",
        "Het touwtje is kort: als het strak staat, houdt het je tegen, en wie op vaste grond staat, houdt degene in de lucht vast.",
        "Roze blokken dragen alleen Rosa en blauwe blokken alleen Blu. Steen draagt jullie allebei. Roze muren houden Rosa tegen maar laten Blu door, en blauwe muren andersom.",
        "Ga op een drukplaat staan om het bijbehorende hek te openen of een gloeibrug te laten oplichten. Stekels sturen jullie allebei terug naar het begin van het level.",
        "Sta op vaste grond en houd Trek ingedrukt om je partner naar je toe te halen, zelfs een muur op die te hoog is om te springen. Breng jullie allebei door de lantaarndeur om het level af te ronden en pak onderweg de drie sterren.",
      ],
      tips: [
        "Overleg samen: bij de meeste levels moet een van jullie wachten, een drukplaat indrukken of het touwtje verankeren terwijl de ander beweegt.",
        "Net te kort voor een richel? Laat degene die kan klimmen eerst gaan en trek daarna de ander omhoog.",
        "Bungel je aan het touwtje? Druk links of rechts om richting een ster te zwaaien.",
      ],
      faq: [
        ["Kunnen we op twee telefoons spelen?", "Ja. Kies Online, maak een tafel en stuur je maatje de link: ieder speelt op zijn eigen telefoon."],
        ["Kunnen twee mensen op één telefoon spelen?", "Ja. Bij Twee spelers krijgt ieder een set knoppen aan de eigen kant van het scherm: lopen, springen en trekken."],
        ["Hoe haal ik drie sterren?", "Verzamel alle drie de sterren in een level voordat jullie allebei de deur in stappen. Sommige sterren hangen op plekken die alleen Rosa of alleen Blu kan bereiken."],
        ["Wat is er nieuw in Feestnacht?", "Ballonnen die je omhoog gooien (hou Springen in als je landt voor een hogere stuiter), papieren lantaarns die de lantaarnbruggen een paar seconden laten gloeien, en haken: hou in de lucht Trekken ingedrukt om te blijven hangen, dan kan je partner onder je door naar de overkant slingeren."],
      ],
    },
    thisorthat: {
      intro:
        "Speel Dit of dat gratis online met je partner: kies de kaart die je het leukst vindt en raad dan welke kaart je partner koos. Zo kom je op een ontspannen manier erachter hoe goed jullie elkaar kennen. Speel op één telefoon, samen online via een link, of probeer de Dagelijkse 5: elke dag dezelfde vijf vragen voor iedereen. 100 vragen in vijf sets: Dagelijks leven, Date night, Reizen, Eten en Dromen.",
      howTo: [
        "Kies een vragenset (of Mix) en het aantal rondes en druk op Start. Op één telefoon wisselen jullie af en geven jullie hem door; online gebruikt ieder zijn eigen telefoon.",
        "Tik elke ronde op de kaart die je het leukst vindt en bevestig je keuze. Je keuze blijft geheim tot de onthulling.",
        "Raad daarna welke kaart je partner koos. Elke goede gok levert jou een punt op.",
        "Bij de onthulling zie je allebei de keuzes. Dezelfde keuzes zijn een lief momentje; verschillende keuzes geven je iets nieuws om over te vragen.",
        "Aan het einde laat Hops zien hoe goed jullie op één lijn zaten en stelt hij een onderwerp voor om over te praten. Tik op Blijf elkaar ontdekken voor een nieuwe reeks vragen.",
      ],
      tips: [
        "Er zijn geen foute antwoorden. Een andere keuze is geen misser, maar een verhaal dat je nog niet kende.",
        "Vraag waarom. Het leukste van het spel is het gesprek na elke onthulling.",
        "Probeer een set die je normaal niet zou kiezen: Dromen levert grote antwoorden op en Date night werkt goed voor een eerste date.",
        "Speel de Dagelijkse 5 elke avond samen: vijf vragen kosten ongeveer drie minuten en de vragen veranderen elke dag.",
        "Op afstand? Maak een online tafel en stuur de link. Jullie zien elkaars antwoorden op hetzelfde moment.",
      ],
      faq: [
        ["Hoe speel je Dit of dat met een partner?", "Elke ronde zie je twee kaarten. Jullie kiezen allebei stiekem de kaart die je het leukst vindt en raden dan wat de ander koos. Na de onthulling zie je de overeenkomsten, de verrassingen en wie goed raadde."],
        ["Kunnen we Dit of dat online als koppel spelen?", "Ja. Kies **Online**, maak een tafel en stuur je partner de link. Jullie spelen allebei op je eigen telefoon en beide antwoorden worden tegelijk onthuld."],
        ["Is er een dagelijkse versie?", "Ja. De Dagelijkse 5 bestaat uit vijf nieuwe vragen per dag, voor iedereen dezelfde, en telt mee voor je dagelijkse reeks. Speel hem samen op één telefoon."],
        ["Hoeveel vragen zijn er?", "Er zijn 100 vragen in vijf sets: Dagelijks leven, Date night, Reizen, Eten en Dromen. Een spel gebruikt er 8 of 12 van en vermijdt vragen die je onlangs hebt gehad, zodat het fris blijft."],
        ["Wat als we vaak iets anders kiezen?", "Dat is een goed teken, geen slecht. Verschillende keuzes zijn het interessantst: elke keuze is iets kleins dat je net over elkaar leert."],
      ],
    },
    bingo: {
      intro:
        "Speel gratis online bingo in je browser: kies bingo met 75 ballen (de Amerikaanse variant, een kaart van 5 × 5 met een gratis vak) of bingo met 90 ballen (de Britse variant met tickets van drie rijen). Hops roept de nummers om, jij markeert ze en roept als eerste bingo voor elke prijs: een rij en dan een volle kaart, of één rij, twee rijen en een volle kaart. Speel tegen Hops en twee vrienden, speel online met maximaal 8 mensen, of gebruik de bingomachine om thuis een potje te leiden met kaarten om uit te printen. Geen geld, geen account.",
      howTo: [
        "Kies 75 of 90 ballen, één of twee kaarten en de snelheid van het omroepen, en start.",
        "Hops roept om de paar seconden een bal om. Staat het nummer op je kaart? Tik erop om het te markeren (of zet Automatisch markeren aan).",
        "De prijs waar je voor speelt licht op: eerst een rij, dan twee rijen (90 ballen) en de volle kaart. Heb je hem vol, tik dan als eerste op de grote knop.",
        "De bingomachine-modus is voor bingo thuis: trek de ballen, laat het bord zien op een tv of laptop, lees de nummers hardop voor en print zes kaarten om mee te spelen.",
      ],
      tips: [
        "Speel met twee kaarten voor meer kans, als je snel genoeg bent met markeren.",
        "Met Leer het me lichten omgeroepen nummers op die je gemist hebt, en zie je wat je nog nodig hebt voor de prijs.",
        "Let bij tickets met 90 ballen op de rij waar de minste nummers nog ontbreken: daar maak je de meeste kans op een rij.",
        "De vrienden van Hops roepen pas een moment nadat ze gewonnen hebben, dus met een snelle tik pak je de prijs nog.",
      ],
      faq: [
        ["Hoe speel je bingo?", "Iedereen heeft een kaart met nummers. Een bingomaster trekt de ballen een voor een en jij streept elk nummer af dat op je kaart staat. Wie als eerste het gevraagde patroon vol heeft (een rij of een volle kaart), roept bingo en wint die prijs."],
        ["Wat is het verschil tussen bingo met 75 en met 90 ballen?", "Bingo met 75 ballen speel je in de VS op een kaart van 5 × 5 onder de letters B I N G O, met een gratis vak in het midden. Bingo met 90 ballen is de Britse en Europese variant, met tickets van 3 rijen en 9 kolommen en prijzen voor één rij, twee rijen en een volle kaart."],
        ["Kan ik online bingo spelen met vrienden?", "Ja. Kies Online spelen, dan Speel tegen een vriend, en stuur de link door. Er kunnen maximaal 8 mensen meedoen; de tafel roept de nummers om en controleert elke winst."],
        ["Kan ik dit als bingomachine gebruiken?", "Ja. De bingomachine-modus trekt de ballen, toont elk omgeroepen nummer op een bord, leest ze hardop voor en print kaarten, zodat je thuis of in de klas bingo kunt spelen."],
        ["Is dit bingo om echt geld?", "Nee. Bingo op GameLake is gewoon voor de lol: gratis, zonder geld, zonder inzetten en zonder account."],
      ],
    },
    xmasquiz: {
      intro:
        "Speel de Kerstquiz gratis online in je browser: 130 kerstvragen in vijf pakketten (kerstkennis, kerstfilms, kerstliedjes, raadsels en een emojiquiz), elk met vier antwoorden en een klok voor bonuspunten. Speel alleen, geef in de partymodus één telefoon door aan de familietafel, doe elke dag de Dagelijkse vijf, of speel online met maximaal 8 vrienden die allemaal tegelijk dezelfde vraag beantwoorden. Bij elk antwoord hoort een leuk weetje, en je hoeft je niet aan te melden of iets te downloaden.",
      howTo: [
        "Kies een pakket: kerstkennis, films, liedjes, raadsels, emoji of een mix, en kies 10, 15 of 20 vragen.",
        "Lees de vraag en tik op een van de vier antwoorden voordat de tijdbalk leeg is. Goede antwoorden leveren 100 punten op, plus tot 100 extra voor snelheid.",
        "Na elke vraag zie je het goede antwoord en een leuk weetje. Tik op Volgende vraag om verder te gaan.",
        "Partymodus: 2 tot 6 mensen spelen om de beurt op één telefoon, elk met eigen vragen. Online: iedereen beantwoordt tegelijk dezelfde vraag, en de eerste goede antwoorden krijgen extra punten.",
      ],
      tips: [
        "Lees alle vier de antwoorden voordat je tikt: de foute liggen er vaak dichtbij.",
        "Zeg bij de emojiquiz de emoji’s hardop: meestal vormen ze op volgorde de titel.",
        "Raadsels beschrijven iets wat je met Kerst ziet: stel je de kamer op eerste kerstdag voor.",
        "Zit je vast? Leer het me laat het goede antwoord zien en het verhaal erachter (maar Dagelijks speel je zonder hulp).",
      ],
      faq: [
        ["Wat zijn goede kerstquizvragen?", "Goede kerstvragen mengen tradities (waar de kerstboom vandaan komt: Duitsland), films (waar de familie in Home Alone naartoe vliegt: Parijs), liedjes en raadsels. Deze quiz heeft er 130 in vijf pakketten, elk met een leuk weetje."],
        ["Hoe speel je de kerstquiz met de familie?", "Kies Party, selecteer 2 tot 6 spelers en geef de telefoon door. Ieder beantwoordt zijn eigen vraag terwijl de anderen wachten, en de hoogste score wint. Of speel Online, dan beantwoordt iedereen de vragen op zijn eigen telefoon."],
        ["Kunnen we de kerstquiz online samen spelen?", "Ja. Kies Online en Speel tegen een vriend, stuur de link door en maximaal 8 mensen doen mee. Iedereen krijgt tegelijk dezelfde vraag, in zijn eigen taal."],
        ["Is er elke dag een nieuwe kerstquiz?", "Ja. Dagelijks bevat elke dag vijf nieuwe vragen, voor iedereen dezelfde, zodat je scores kunt vergelijken."],
        ["Is het gratis?", "Ja. Je speelt gratis in je browser op telefoon, tablet en computer, zonder account en zonder download."],
      ],
    },
    hopsketch: {
      intro:
        "Speel Hopsketch, een gratis tekenen-en-raden-spel in je browser voor 2 tot 8 spelers: per beurt kiest één speler een woord en tekent het, en de rest probeert het zo snel mogelijk te typen. Letters die op de juiste plek staan, vullen je streepjes in, en wie als eerste het hele woord typt, wint de beurt. Online doen vrienden mee via een link op hun eigen telefoon of computer; op één apparaat geef je het door. Met een timer, letterhints en prijzen aan het eind is het een topspel voor een feestje, zonder account of download.",
      howTo: [
        "Kies Online en Speel tegen een vriend, bepaal het aantal spelers, beurten en seconden, en stuur de link. De host start het spel als iedereen er is (of kies Op één telefoon en geef het door).",
        "Als jij aan de beurt bent, kies je een van drie woorden: makkelijk, gemiddeld of moeilijk. Moeilijkere woorden leveren meer punten op.",
        "Teken het voordat de tijd om is. Geen letters of cijfers! Je hebt een pen, een stift, vullen, een gum, kleuren en drie formaten.",
        "De anderen typen hun gok. Letters op de juiste plek vullen je eigen streepjes in en leveren een paar punten op; wie als eerste het hele woord typt, wint de beurt. Foute gokken zijn voor iedereen zichtbaar en Hops laat je privé weten als je dichtbij bent.",
        "De streepjes laten zien hoeveel letters het woord heeft. Halverwege en als er nog een kwart van de tijd over is, verschijnen er letters voor iedereen. Als iedereen heeft getekend, wint de hoogste score.",
      ],
      tips: [
        "Teken eerst de grote vorm en voeg dan één detail toe dat het verraadt: met oren en snorharen wordt een cirkel een kat.",
        "Teken bij moeilijke woorden de losse delen: ‘zandkasteel’ is een emmer zand en een kasteel.",
        "Raders: blijf typen. Elke letter op de juiste plek vult je streepjes in en foute gokken kosten niets.",
        "Kijk goed naar de streepjes: het aantal letters en de spaties beperken de keuze enorm.",
      ],
      faq: [
        ["Hoe speel je tekenen en raden?", "Eén speler krijgt een geheim woord en tekent het zonder letters of cijfers; de anderen typen gokken. Letters op de juiste plek worden ingevuld en wie als eerste het hele woord typt, wint de beurt en de meeste punten. Iedereen mag een keer tekenen."],
        ["Met hoeveel mensen kun je spelen?", "Met 2 tot 8 spelers. Online speelt iedereen op zijn eigen apparaat met een uitnodigingslink. Op één apparaat tekent de tekenaar en typen de anderen om de beurt hun gok."],
        ["Hoe werkt de puntentelling?", "Het woord typen wint de beurt: tot 150 punten, minder naarmate de tijd verstrijkt. Elke letter die je daarvoor op de juiste plek krijgt, is 5 punten waard. Moeilijkere woorden vermenigvuldigen de punten en de tekenaar krijgt de helft van de punten van de winnaar."],
        ["Is Hopsketch gratis?", "Ja. Je speelt gratis in de browser op telefoon, tablet en computer, zonder account, zonder download en zonder advertenties in het spel."],
        ["Kan ik online tekenen en raden met vrienden?", "Ja. Kies Online en dan Speel tegen een vriend en stuur de link of code door. Er kunnen maximaal 8 mensen aan één tafel meedoen."],
      ],
    },
    hangman: {
      intro:
        "Speel Galgje gratis online: raad het verborgen woord letter voor letter voordat het mannetje aan de galg af is. Bij elk woord krijg je een categorie als hint, zoals Fruit of Vogels. Bij Makkelijk mag je 10 keer missen, bij Normaal 7 en bij Moeilijk 5. Elke dag is er een nieuw Dagelijks woord, je kunt met 2 spelers op één apparaat spelen en er zijn online tafels voor 2 tot 6 vrienden.",
      howTo: [
        "Naast de galg wacht een verborgen woord, met één tegel per letter. De categorie erboven vertelt je wat voor soort woord het is.",
        "Tik op een letter op het toetsenbord of typ hem. Zit hij in het woord, dan verschijnt hij in elk vakje waar hij hoort.",
        "Zit hij er niet in, dan wordt er een stukje bijgetekend: het hoofd, het lijf, de armen en de benen van het mannetje (bij Makkelijk wordt eerst de galg gebouwd).",
        "Vind het hele woord voordat je fouten op zijn. Eén hint per ronde draait een letter voor je om, en de gestippelde omtrekken laten zien hoeveel pogingen je nog hebt.",
        "Minder fouten levert meer sterren op. Het Dagelijkse woord is die dag voor iedereen hetzelfde; bij 2 spelers typt de een een geheim woord dat de ander moet raden.",
      ],
      tips: [
        "Begin met de klinkers: de E en de A zitten in de meeste woorden en laten snel zien hoe het woord eruitziet.",
        "Probeer daarna de veelvoorkomende medeklinkers, zoals N, T, R, D en S, vóór de zeldzame zoals Q, X en Y.",
        "Gebruik de categorie: als er een paar letters zichtbaar zijn, bedenk dan woorden uit die groep die in de gaten passen.",
        "Zit je vast? Tik op Leer het me en Hops stelt de letter voor die in de meeste woorden zit die nog passen.",
      ],
      faq: [
        ["Hoe speel je Galgje?", "Eén speler bedenkt een woord en laat voor elke letter een streepje zien; de ander raadt letters. Een goede letter vult zijn vakjes in, een foute voegt een streep toe aan de tekening. Raad het woord voordat de tekening af is en je wint."],
        ["Wat is de beste eerste letter bij Galgje?", "De E is de meest voorkomende letter in Nederlandse woorden, gevolgd door de N, A, T en I. Beginnen met klinkers laat het snelst de vorm van het woord zien."],
        ["Hoeveel fouten mag je maken?", "Hier mag je 10 keer missen bij Makkelijk (ook de galg wordt getekend), 7 keer bij Normaal en bij het Dagelijkse woord, en 5 keer bij Moeilijk, waar armen en benen per twee komen."],
        ["Kan ik Galgje met een vriend spelen?", "Ja. Kies 2 spelers om om de beurt een geheim woord te typen op één apparaat, of kies Online en dan Speel tegen een vriend om met 2 tot 6 mensen te spelen: één persoon typt een geheim woord, de anderen raden om de beurt letters en de taak om het woord te kiezen gaat elke ronde langs de tafel."],
      ],
    },
    wordladder: {
      intro:
        "Speel Woordladder gratis online: maak van het startwoord het doelwoord door telkens één letter te veranderen, en elke stap moet een echt woord zijn, zoals BANK, BAND, HAND, HARD, HART. Makkelijk heeft woorden van 3 letters, Gemiddeld van 4 en Moeilijk van 5, met elke dag een nieuwe dagelijkse ladder en races tegen een vriend.",
      howTo: [
        "Je begint onderaan de ladder met het startwoord. Het doelwoord wacht bovenaan.",
        "Tik op een letter in je woord en tik daarna op het toetsenbord op de nieuwe letter. Is het nieuwe woord echt, dan wordt het de volgende sport. Je kunt ook een heel woord typen en op Enter drukken.",
        "Verander per stap precies één letter en laat de letters op hun plek staan. Een woord dat niet in de lijst staat, of een wijziging van meer dan één letter, wordt geweigerd.",
        "Par is het kleinste aantal stappen waarmee de ladder te beklimmen is. Haal je het doel in par, dan krijg je drie sterren; met Ongedaan maken neem je altijd een stap terug.",
        "Toon stap speelt de volgende sport voor je, maar kost een ster. De dagelijkse ladder heeft woorden van 4 letters en is die dag voor iedereen hetzelfde.",
      ],
      tips: [
        "Kijk eerst naar het doelwoord en tel de letters die al kloppen. Verander de letters die verschillen één voor één.",
        "Klinkers zijn het lastigst om te wisselen. Plan de stap met een klinkerwissel vroeg, zolang je nog ruimte hebt.",
        "Zit je vast? Verander dan één stap lang een letter die al goed is: een omweg van één sport opent vaak de weg.",
        "Let op Hops: hij vertelt je of een stap je dichterbij bracht, gelijk liet of verder weg bracht.",
      ],
      faq: [
        ["Hoe werkt een woordladder?", "Je verandert telkens één letter om van het startwoord bij het doelwoord te komen, en elk woord ertussen moet een echt woord zijn. Van BANK naar HART gaat zo: BANK, BAND, HAND, HARD, HART."],
        ["Wie heeft de woordladder bedacht?", "Lewis Carroll, de schrijver van Alice in Wonderland, publiceerde ze in 1879 als “Doublets”. Hij maakte van HEAD het woord TAIL en van APE het woord MAN."],
        ["Is Woordladder gratis?", "Ja. Je speelt gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
        ["Kan ik Woordladder met een vriend spelen?", "Ja. Kies Race en dan Speel tegen een vriend om een link te sturen. Jullie krijgen allebei dezelfde ladder, en wie als eerste het doel bereikt, wint."],
      ],
    },
    groups: {
      intro:
        "Woordgroepen is een gratis spel om woorden te verbinden: zestien woorden verbergen vier groepen van vier, en jij ontdekt wat ze met elkaar verbindt. Sommige woorden passen bij twee groepen, dus denk goed na voordat je indient. Na vier fouten is de ronde voorbij. Speel van Makkelijk tot Moeilijk, met elke dag een nieuw dagelijks bord, of race tegen een vriend.",
      howTo: [
        "Bekijk de zestien woorden en zoek vier woorden die iets gemeen hebben: een soort ding, een woord dat in een open plek past, of een verborgen patroon.",
        "Tik op de vier woorden en dan op Indienen. Een goede gok verandert ze in een gekleurde balk met de naam van de groep.",
        "Een foute gok kost je een van je vier lelieblaadjes. Had je er drie van de vier goed, dan laat Hops je weten dat je er één naast zit.",
        "Groepen hebben vier niveaus, gekleurd geel (het makkelijkst), groen, blauw en roze (woordspel). Makkelijke borden gebruiken de eerste twee; Gemiddeld heeft van elk één; Moeilijk leunt op de lastigste.",
        "Husselen schudt de woorden door elkaar, wat je vaak een gemiste link laat zien. Bij Leer het me noemt Hops de makkelijkste groep die nog over is en geeft hij je één van de woorden.",
      ],
      tips: [
        "Zoek eerst een woord dat maar in één groep kan, en bouw die groep eromheen.",
        "Pas op voor afleiders: lijken er vijf woorden bij één groep te passen, dan hoort er één ergens anders thuis.",
        "Zeg de woorden met een open plek ervoor of erachter, zoals ___VIS of VUUR___. Groepen met een open plek zijn eerst lastig te zien.",
        "Zoek in lange woorden naar verborgen dieren, getallen of andere woorden. De roze groep is meestal woordspel.",
      ],
      faq: [
        ["Hoe speel je een spel waarbij je woorden moet verbinden?", "Zoek vier groepen van vier woorden die iets gemeen hebben. Kies vier woorden en dien ze in; je mag vier fouten maken voordat de ronde eindigt."],
        ["Is Woordgroepen net als andere woordverbindspellen?", "Ja. Vind je Connections van de New York Times leuk, dan komt het idee bekend voor. Woordgroepen heeft eigen borden, geschreven in acht talen, een knop Leer het me en races tegen een vriend."],
        ["Is er een dagelijkse puzzel van Woordgroepen?", "Ja. Het dagelijkse bord is die dag voor iedereen hetzelfde, en je kunt je resultaat delen als gekleurde vierkantjes zonder de antwoorden te verklappen."],
        ["Is het gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    crossword: {
      intro:
        "Elke dag een gratis kruiswoordpuzzel op een vol 9×9-rooster, en nieuwe puzzels wanneer je wilt, in Makkelijk, Gemiddeld en Moeilijk. Het rooster is altijd vol; het niveau verandert alleen hoe moeilijk de woorden en omschrijvingen zijn. Los hem alleen op, neem het op hetzelfde rooster op tegen een vriend of vul er samen een in.",
      howTo: [
        "Kies Makkelijk, Gemiddeld of Moeilijk en tik op Spelen. Elk niveau heeft hetzelfde volle 9×9-rooster; de moeilijkere gebruiken zeldzamere woorden en slimmere omschrijvingen.",
        "Tik op een vakje en typ met de toetsen op het scherm of je eigen toetsenbord. Tik nog eens op hetzelfde vakje om te wisselen tussen horizontaal en verticaal.",
        "De omschrijving van het woord waarin je zit, staat boven het rooster (op de computer ernaast). Met de pijltjes, of Tab en Enter, ga je naar de volgende.",
        "Controleren kleurt foute letters rood, Onthullen vult het vakje waarin je staat en Potlood schrijft grijs zolang je twijfelt. Tik op de klok om te pauzeren: het rooster verdwijnt tot je terug bent.",
        "Vul elk vakje goed in om klaar te zijn. Speel met een vriend geeft je een tafelcode: bij Uitdaging lossen jullie elk hetzelfde rooster op en wint de snelste, bij Samen vul je één rooster zij aan zij.",
      ],
      tips: [
        "Begin met de omschrijvingen waar je zeker van bent; kruisende letters maken de rest veel makkelijker.",
        "Korte woorden met veelvoorkomende letters (klinkers, S, T, R) zijn de beste plek om te beginnen.",
        "Gebruik Controleren vóór Onthullen: het laat zien welke letters fout zijn zonder het antwoord te verklappen.",
      ],
      faq: [
        ["Is er elke dag een nieuwe kruiswoordpuzzel?", "Ja. De dagelijkse kruiswoordpuzzel verandert om middernacht en is voor elke speler hetzelfde, met een eigen ranglijst."],
        ["Is de kruiswoordpuzzel gratis?", "Ja, helemaal gratis in je browser, zonder download of account."],
        ["In welke talen zijn de omschrijvingen?", "Engels, Spaans, Portugees, Turks, Frans en Duits. Elke versie heeft eigen woorden en omschrijvingen, geen vertalingen."],
        ["Hoe begin je aan een kruiswoordpuzzel?", "Lees alle omschrijvingen één keer en vul eerst in wat je zeker weet, te beginnen met korte woorden. Elk antwoord geeft letters aan de woorden die het kruisen, dus de rest wordt makkelijker."],
        ["Hoe word je beter in kruiswoordpuzzels?", "Speel elke dag een beetje: de puzzel van de dag duurt een paar minuten. Gebruik Controleer voor Onthul zodat je het antwoord zelf vindt, en ga van Makkelijk naar Moeilijk als Makkelijk snel gaat."],
      ],
    },
    bubbleshooter: {
      intro:
        "Speel Bubble Shooter gratis online in je browser: richt de gloeiende kanonnier, laat je schoten van de muren afketsen en combineer drie bubbels van dezelfde kleur om ze te laten knappen. Speel eindeloos veel levels op een rustig middernachtbord, elk met een eigen doel en een beperkt aantal schoten: maak het bord leeg, bevrijd de gevangen lantaarns, laat bubbels vallen of haal een score. Met speciale bubbels, verdiende boosters en tot drie sterren per level. Geen download, gemaakt voor je telefoon.",
      howTo: [
        "Sleep ergens boven de kanonnier om te richten en laat los om te schieten. Op een touchscreen kun je ook zijwaarts schuiven over de strook onderaan (waar de vakjes zitten) en daar loslaten, zodat je duim de richtlijn nooit bedekt. Op een computer richt je met de pijltjestoetsen en schiet je met de spatiebalk.",
        "Je bubbel blijft plakken waar hij een andere bubbel of het plafond raakt. Verbind er drie of meer van dezelfde kleur en ze knappen. Bubbels die nergens meer aan vastzitten, vallen in de vijf scorevakjes onderaan, die 100, 250, 500, 250 en 100 punten waard zijn.",
        "Bovenaan zie je per level het doel en hoeveel schoten je nog hebt: Maak het bord leeg, Bevrijd de gevangen lantaarns (laat hun bubbels vallen), Laat een aantal bubbels vallen of Haal een score. Schoten die je overhoudt als je wint, leveren een bonus op.",
        "Tik op de kanonnier (of druk op S) om te wisselen met de volgende bubbel. Je krijgt alleen kleuren die nog op het bord staan.",
        "Gaandeweg doen er speciale bubbels mee: Bom, Regenboog, Ster, IJs en Geketend. Je boosters (Vuurbal, Bomschot, Regenboogschot en Lang richten) staan onder het bord: tik op een booster, of druk op 1 tot en met 4, om hem te laden.",
        "In latere levels zakt het plafond om de paar schoten een rij (bij Moeilijk al vanaf het allereerste level). Komt er een bubbel over de lijn onderaan, of zijn je schoten op voordat je het doel haalt? Probeer het level dan gewoon opnieuw.",
      ],
      tips: [
        "Knip, knap niet alleen: als je de paar bubbels laat knappen waaraan een grote groep hangt, valt alles in één keer naar beneden. Elke vallende bubbel levert meer op dan een geknapte.",
        "Laat groepen boven het midden vallen: vallende bubbels komen ongeveer onder hun plek terecht en het middelste vakje is 500 punten waard.",
        "Houd de combo vast. Elk schot achter elkaar dat iets laat knappen verhoogt de vermenigvuldiger, tot dubbele punten. Een schot dat niets raakt kost je dus meer dan je denkt.",
        "Gebruik de muren. Met een bandstoot kom je achter obstakels en in gaten die je recht niet kunt bereiken.",
        "Ontdooi IJsbubbels en bevrijd Geketende bubbels door iets vlak ernaast te laten knappen voordat je op ze rekent.",
        "Bewaar je boosters voor levels waar je ze echt nodig hebt: een Vuurbal dwars door de dikste laag van een Bossnivau is veel meer waard dan op een makkelijk bord.",
        "Elke kleur heeft een eigen symbool (hart, ster, blad, druppel, maan en bloem), dus je kunt ook op vorm combineren. Kom je er niet uit? Tik op Leer het me en Hops laat je het beste schot zien.",
      ],
      faq: [
        ["Hoe win je bij Bubble Shooter?", "Haal het doel van het level voordat je schoten op zijn en voordat een bubbel de lijn onderaan raakt. Het hele bord leegmaken is altijd winst, wat het doel ook is. Mik op bubbels die grote groepen omhooghouden: alles eronder valt in één keer."],
        ["Hoeveel levels zijn er?", "Er komt geen einde aan. Makkelijk, Gemiddeld en Moeilijk zijn elk een eigen reeks levels 1, 2, 3 enzovoort, en je voortgang en sterren worden voor elk apart bewaard. Elk level is opgebouwd uit een vorm (rijen, hart, ruit, boog, kolommen, zigzag, trechter, ringen of vleugels) en is voor alle spelers hetzelfde. Het wordt stap voor stap moeilijker en elk 10e level is een lastiger Bosslevel."],
        ["Hoe bevrijd ik de lantaarns?", "Lantaarns zitten gevangen in bubbels die nooit bij een kleur horen. Om er een te bevrijden, moet je zijn bubbel laten vallen: laat de bubbels knappen of knip ze weg die hem aan het plafond vasthouden, dan valt hij los en zweeft hij weg. Kijk dus naar wat de lantaarn omhooghoudt, niet naar de lantaarn zelf."],
        ["Wat doen de speciale bubbels?", "Bom laat twee ringen bubbels eromheen ontploffen als je schot hem raakt of er iets naast knapt. Regenboog sluit aan bij elke kleurgroep. Ster laat alle bubbels knappen in de kleur waarmee je hem raakt. IJs doet niet mee totdat een bubbel ernaast knapt en hem ontdooit. Geketend blijft hangen, zelfs als alles eromheen losgeknipt is, totdat een bubbel ernaast knapt."],
        ["Hoe krijg ik boosters?", "Je begint met een paar en verdient er meer door te spelen, nooit door te betalen: haal voor het eerst 3 sterren in een level, speel elk 5e level uit en win de Dagelijkse. Vuurbal brandt dwars door elke bubbel op zijn pad en kaatst van de muren; Bomschot laat de plek waar hij landt ontploffen; Regenboogschot laat elke kleurgroep knappen die hij raakt; Lang richten laat 4 schoten lang de volledige richtlijn zien en waar de bubbel landt."],
        ["Hoe werken de sterren?", "Een level winnen levert één ster op. De sterrenbalk bovenaan toont de scores voor de tweede en derde ster. Grote vallers, het middelste vakje, combo's en overgebleven schoten (elk levert een bonus op) zorgen voor drie sterren."],
        ["Wat is het verschil tussen Makkelijk, Gemiddeld en Moeilijk?", "Makkelijk begint met minder kleuren, toont de volledige richtlijn en laat het plafond tot veel later stilstaan. Gemiddeld en Moeilijk beginnen met meer kleuren en rijen en tonen een kortere richtlijn, en bij Moeilijk zakt het plafond vanaf het eerste level om de paar schoten."],
        ["Is er een dagelijks Bubble Shooter-level?", "Ja. De Dagelijkse is elke dag één speciaal level, voor alle spelers hetzelfde, met een eigen ranglijst. Als je het wint, verdien je er ook boosters mee."],
        ["Is Bubble Shooter gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download, zonder account en zonder iets te kopen."],
        ["Kunnen kleurenblinde spelers meedoen?", "Ja. Elke bubbelkleur heeft ook een eigen symbool, dus je kunt bubbels op vorm combineren."],
      ],
    },
    watersort: {
      intro:
        "Speel Water Sort gratis online: giet gekleurd water tussen glazen potten totdat elke pot maar één kleur bevat. Een rustige puzzel waarin je kleuren sorteert, met honderden levels, een Dagelijkse puzzel, een extra pot als je die nodig hebt en een Leer het me-knop die de volgende giet laat zien. Zonder download en gemaakt voor je telefoon.",
      howTo: [
        "Tik op een pot om hem op te pakken en tik daarna op een andere pot om erin te gieten.",
        "Water kun je alleen op dezelfde kleur gieten of in een lege pot. Alle lagen van de bovenste kleur gaan samen mee, zoveel als er past.",
        "Elke pot bevat 4 lagen. Een pot vol met één kleur krijgt een gouden dop en is klaar.",
        "Sorteer elke kleur in een eigen pot om te winnen. Met minder gietbeurten krijg je meer sterren: haal de beste route van Hops (par) voor drie sterren.",
        "Makkelijk heeft 4 tot 5 kleuren, Gemiddeld 7 tot 8 en Moeilijk 10 tot 12. Maak een paar gietbeurten ongedaan of voeg bij Makkelijk en Gemiddeld per level één extra lege pot toe. De dagelijkse puzzel is voor iedereen dezelfde.",
      ],
      tips: [
        "Houd zo lang mogelijk minstens één pot leeg. Een lege pot is je handigste hulpmiddel om een verstopte kleur naar boven te halen.",
        "Maak een pot af als het kan: een volle pot zit je niet meer in de weg en je hoofd blijft vrij voor de rest.",
        "Kijk voordat je in een lege pot giet welke kleur er daaronder zichtbaar wordt en zorg dat die ergens heen kan.",
        "Verdeel een kleur niet over twee potten als het niet nodig is. Alles weer bij elkaar krijgen kost later extra gietbeurten.",
        "Zit je vast? Tik op Leer het me: Hops zoekt een winnende route en legt de volgende giet in gewone woorden uit.",
      ],
      faq: [
        ["Hoe speel je Water Sort?", "Tik op een pot en daarna op een andere om water van de eerste in de tweede te gieten. Water kan alleen op dezelfde kleur of in een lege pot. Je wint als elke kleur in een eigen pot zit."],
        ["Is elk level van Water Sort oplosbaar?", "Ja. Elk level wordt door een solver gecontroleerd voordat je het speelt en te makkelijke levels worden weggegooid. Par is het aantal gietbeurten in de beste route van de solver."],
        ["Wat moet ik doen als ik vastzit bij Water Sort?", "Maak een paar gietbeurten ongedaan, voeg bij Makkelijk en Gemiddeld de extra pot toe of start het level opnieuw. Leer het me laat altijd een giet zien die nog tot winst leidt, of vertelt je dat er vanaf hier geen winnende route meer is."],
        ["Is Water Sort gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Kunnen kleurenblinde spelers Water Sort spelen?", "Ja. Elke kleur heeft ook een eigen symbool (hart, ster, druppel, blad, maan en meer) op elke laag, dus je kunt op vorm sorteren."],
      ],
    },
    rivercrossing: {
      intro:
        "Speel Rivier oversteken gratis online: roei vossen en kippen in een klein bootje over de rivier zonder dat iemand wordt opgegeten. Een rustige logicapuzzel met zeven levels, van de boer en de vos tot zes paar, met sterren voor zo min mogelijk overtochten, een Dagelijkse rivier en een Leer het me-knop die de volgende overtocht laat zien. Zonder download en gemaakt voor je telefoon.",
      howTo: [
        "Iedereen begint aan de startoever (links op een computer, onderaan op een telefoon). Tik op een dier om het in de boot te zetten, of tik er in de boot nog eens op om het eruit te halen.",
        "Tik op “Steek over”. De boot vaart naar de andere oever en de dieren stappen uit.",
        "Laat aan geen enkele oever meer vossen dan kippen achter, anders worden de kippen opgegeten. Hops waarschuwt je en de overtocht telt niet mee.",
        "In de boot passen maar een paar dieren (er staat hoeveel) en hij kan niet varen zonder iemand aan boord. In het eerste level roeit de boer, dus de boot mag leeg varen en de vos mag nooit alleen zijn met de kip, of de kip met het graan.",
        "Breng iedereen naar de veilige oever rechts. Met minder overtochten krijg je meer sterren: haal het best mogelijke aantal (par) voor drie sterren. Rond een level af met een ster om het volgende te openen.",
      ],
      tips: [
        "Controleer na elke overtocht beide oevers, niet alleen de boot: het gevaar zit op de oever die je net hebt verlaten en op de oever waar je net aankomt.",
        "Eerst vossen overzetten is vaak veilig, want een oever zonder kippen kan evenveel vossen hebben als je wilt.",
        "Een dier terugbrengen is geen fout. Bijna elke oplossing roeit minstens één keer iemand terug om beide oevers veilig te houden.",
        "Zit je vast? Tik op Ongedaan maken om een overtocht terug te draaien, of op Leer het me: Hops laadt de boot met de volgende dieren uit een kortste oplossing en vertelt waarom.",
        "Level 4, Drie en drie, is de klassieke puzzel. Het best mogelijke is 11 overtochten en onze uitleg laat ze allemaal zien.",
      ],
      faq: [
        ["Hoe speel je Rivier oversteken?", "Tik op dieren om de boot te laden, tik op “Steek over” en breng iedereen naar de andere oever. Als er aan een oever ooit meer vossen dan kippen zijn, worden de kippen opgegeten, dus kies zorgvuldig wie er meevaart."],
        ["Is Rivier oversteken de puzzel van de missionarissen en kannibalen?", "Ja. Level 4 is die klassieke puzzel, met kippen in plaats van missionarissen en vossen in plaats van kannibalen. De andere levels zijn de puzzel met de vos, de kip en het graan en grotere versies met grotere boten."],
        ["Is elk level oplosbaar?", "Ja. Elk level wordt door een solver gecontroleerd voordat je het speelt en par is het aantal overtochten in de kortste oplossing. Leer het me laat altijd een overtocht zien die nog tot winst leidt, of vertelt je dat de stelling vastzit."],
        ["Hoe werkt de Dagelijkse rivier?", "Elke dag is er één nieuwe rivier, voor alle spelers dezelfde, met een eigen ranglijst. Hij verandert om middernacht en komt weken niet terug."],
        ["Is Rivier oversteken gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    snake: {
      intro:
        "Snake is het klassieke slangenspel, gratis online te spelen in je browser, op een zacht tuingazon. Stuur de slang, eet appels, bessen en gouden peren en word zo lang mogelijk zonder in je eigen staart te bijten.",
      howTo: [
        "Veeg over het speelveld, gebruik de pijltjestoetsen of WASD, of tik op de pijltjes op het scherm om te draaien.",
        "Appels en bessen leveren 10 punten op en maken je één stukje langer. Een gouden peer is 50 punten waard en laat je met drie groeien.",
        "Eet snel achter elkaar om een combo-multiplier tot ×5 op te bouwen.",
        "Bij Makkelijk en Gemiddeld kom je aan de andere kant van het veld weer binnen. Bij Moeilijk zijn de randen muren en gaat de slang het snelst.",
        "Het spel is afgelopen als de slang in zichzelf bijt (of bij Moeilijk tegen een muur botst). Haal lengte 10 en het telt als winst.",
      ],
      tips: [
        "Blijf aan de buitenkant van het veld zolang je lang bent en laat het midden vrij.",
        "Plan je bocht vóór het eten, niet erbij; een scherpe bocht op hoge snelheid is waar de meeste rondes op eindigen.",
        "Gouden peren blijven niet lang staan. Ga ervoor als de weg vrij is, niet door een smalle opening.",
      ],
      faq: [
        ["Kan ik Snake op mijn telefoon spelen?", "Ja. Veeg ergens over het speelveld om te draaien, of gebruik de pijltjes op het scherm."],
        ["Is Snake gratis?", "Ja. Je speelt gratis in je browser, zonder iets te downloaden. Je record wordt per snelheid bewaard."],
        ["Wat is het verschil tussen de snelheden?", "Makkelijk is langzaam met randen waar je doorheen kunt, Gemiddeld is sneller, en Moeilijk is het snelst met vaste muren en meer punten."],
        ["Hoe win je bij Snake?", "Snake heeft geen laatste level: je speelt voor de hoogste score, en een lengte van 10 telt als winst. Wil je ver komen, blijf dan langs de randen als je lang bent en draai vóór het eten, niet erop."],
        ["Hoe werkt de combo?", "Eet je het volgende hapje kort na het vorige, dan stijgt de vermenigvuldiger tot ×5. Wacht je te lang, dan valt hij terug naar ×1."],
      ],
    },
    tictactoe: {
      intro:
        "Boter, kaas en eieren is gratis online te spelen in je browser, op een zacht kleibord: speel tegen Hops de schildpad op drie niveaus, of geef de telefoon door en speel tegen een vriend op hetzelfde scherm. Je kunt ook online boter, kaas en eieren spelen met een vriend: stuur een link en je vriend doet mee vanaf elke telefoon of computer.",
      howTo: [
        "Jij bent de witte krijt-X en Hops speelt de gele krijt-O. Om en om zet je één teken in een leeg vakje.",
        "Zet drie van je tekens op een rij (horizontaal, verticaal of diagonaal) om te winnen.",
        "Zijn alle negen vakjes gevuld zonder rij van drie, dan is het gelijkspel.",
        "Kies Makkelijk, Gemiddeld of Moeilijk tegen Hops, of 2 spelers om tegen een vriend te spelen op één apparaat.",
      ],
      tips: [
        "Pak het midden bij je eerste zet als dat kan; het zit in vier mogelijke lijnen.",
        "Is het midden niet vrij, kies dan een hoek en geen zijkant.",
        "Check altijd of Hops bijna drie op een rij heeft voordat je voor je eigen lijn gaat.",
        "Maak een vork: twee lijnen die allebei nog maar één teken nodig hebben. Hops kan er maar één blokkeren.",
        "Om online tegen een vriend te spelen, open je het tabblad Online, kies je Speel tegen een vriend en stuur je de link. Het spel begint zodra je vriend de link opent, en elke zet heeft een klok van 30 seconden. Snel spelen koppelt je aan de eerstvolgende speler die zoekt; komt er binnen 20 seconden niemand, dan neemt Hops de plek in.",
      ],
      faq: [
        ["Kun je Hops verslaan op Moeilijk?", "Hops speelt op Moeilijk foutloos, dus het beste resultaat is gelijkspel. Op Makkelijk en Gemiddeld maakt Hops fouten waar je van kunt profiteren."],
        ["Kan ik met een vriend spelen?", "Ja. Kies 2 spelers en speel om en om op dezelfde telefoon of computer."],
        ["Is boter, kaas en eieren gratis?", "Ja, het is gratis in je browser, zonder download."],
        ["Kan ik online boter, kaas en eieren spelen met een vriend?", "Ja. Kies Online, dan Speel tegen een vriend, en stuur de link per bericht of chat. Je vriend tikt erop en het spel start op zijn of haar telefoon of computer. Met Snel spelen krijg je juist een willekeurige tegenstander, en je winst tegen echte spelers komt op de online ranglijst."],
        ["Heb ik een account nodig om online te spelen?", "Nee. Het is gratis en je hoeft je nergens voor aan te melden: GameLake geeft elke speler automatisch een gastnaam. Er is geen open chat, alleen een paar vriendelijke emoji-reacties. Later kun je een account maken om je voortgang op een ander apparaat te bewaren."],
      ],
    },
    karuta: {
      intro:
        "Speel gratis Hyakunin Isshu-karuta: het Japanse kaartspel rond een verzameling van 100 klassieke gedichten. De voorlezer leest een gedicht en jij probeert vóór Hops de kaart met de tweede helft aan te tikken. Met romaji aan kun je spelen zonder Japans te lezen.",
      howTo: [
        "Elke kant legt zijn kaarten neer (8, 12 of 15, afhankelijk van het niveau). Een kaart toont alleen de tweede helft van een gedicht, in kana.",
        "De voorlezer leest een gedicht: eerst de eerste, dan de tweede helft. Sommige gedichten horen bij kaarten die niet op tafel liggen: dode kaarten.",
        "Tik de juiste kaart aan vóór Hops. Ligt hij aan jouw kant, dan gaat hij van tafel; pak je hem van de kant van Hops, dan stuur je hem een van de jouwe.",
        "Een verkeerde kaart aantikken, of welke kaart dan ook bij een dode kaart, is een fout: Hops stuurt je een kaart en dat gedicht kun je niet meer pakken.",
        "Wie als eerste zijn kant leeg heeft, wint.",
      ],
      tips: [
        "Elk gedicht ligt vast na de eerste klanken, de beslissende lettergrepen (kimariji). Zet de optie aan om ze te leren.",
        "Zeven gedichten liggen al vast na de eerste klank: mu, su, me, fu, sa, ho, se. Leer die eerst.",
        "Op Makkelijk kun je op de tweede helft wachten; op Moeilijk pakt Hops vlak na de beslissende lettergrepen.",
      ],
      faq: [
        ["Wat is de Hyakunin Isshu?", "Een verzameling van 100 gedichten van 100 dichters uit de 13e eeuw. Het kaartspel karuta is in Japan geliefd, vooral rond Nieuwjaar."],
        ["Moet ik Japans kunnen lezen?", "Nee. Zet romaji aan en de voorlezer en de kaarten tonen de gedichten in Latijnse letters."],
        ["Wat zijn dode kaarten?", "Gedichten waarvan de kaart niet op tafel ligt. Ze worden ook voorgelezen: raak niets aan tot er een komt die je ziet."],
      ],
    },
    daifugo: {
      intro:
        "Speel gratis Presidenten, het kaartspel dat in Japan Daifugō (大富豪) heet. Ben je kaarten eerder kwijt dan de anderen door elke zet te overtroeven, veeg de tafel schoon met een 8 en draai de volgorde om met een revolutie. Speel tegen drie tegenstanders op Makkelijk, Gemiddeld of Moeilijk, over 3 of 5 potjes.",
      howTo: [
        "53 kaarten worden verdeeld over vier spelers: de 52 en een joker. Wie ruiten 3 heeft, begint het eerste potje.",
        "Je komt uit met een losse kaart, een groep van dezelfde waarde (2 tot 4) of een reeks van 3 of meer in één kleur. De volgenden moeten dezelfde vorm hoger leggen of passen.",
        "3 is de laagste kaart en 2 de hoogste; de joker telt als elke kaart. Passen alle anderen, dan wordt de tafel leeg en komt wie het laatst speelde weer uit.",
        "Elke zet met een 8 veegt de tafel meteen schoon. Vier gelijke starten een revolutie: tot de volgende winnen lage kaarten van hoge.",
        "Wie het eerst klaar is, wordt President, dan Vicepresident, Arme en Bedelaar. In het volgende potje geeft de Bedelaar zijn 2 beste kaarten aan de President en krijgt er 2 terug; de Arme en de Vicepresident ruilen er 1.",
      ],
      tips: [
        "Speel losse lage kaarten vroeg weg, zolang de anderen nog laag spelen.",
        "Houd een 2 of de joker achter de hand om de tafel terug te pakken.",
        "Tel de gespeelde jokers en tweeën: zijn ze op, dan heersen je azen.",
      ],
      faq: [
        ["Is Presidenten hetzelfde als Daifugō?", "Ja. Daifugō (大富豪) is de Japanse naam; elders heet het President."],
        ["Wat doet een 8?", "Elke zet met een 8 maakt de ronde meteen af en jij komt weer uit."],
        ["Wat is een revolutie?", "Vier gelijke kaarten draaien de volgorde om: 3 wordt de sterkste en 2 de zwakste, tot de volgende revolutie."],
      ],
    },
    tarot: {
      intro:
        "Speel gratis Frans tarot, het kaartspel van de Franse cafés, niet het waarzeg-tarot. Met 78 kaarten (vier kleuren met een ruiter, 21 troeven en de Excuse) neemt één speler een contract en speelt tegen de anderen om de punten te halen die zijn oudlers vragen. Met 3, 4 of 5 tegen Hops of online met vrienden.",
      howTo: [
        "Iedereen krijgt evenveel kaarten (24 met 3, 18 met 4, 15 met 5) en een paar liggen dicht in het midden: de hond.",
        "Om de beurt bied je Petite, Garde, Garde zonder of Garde tegen, steeds hoger, of je past. De hoogste speelt alleen tegen de anderen (met 5 roept hij een heer en wie die heeft, speelt met hem).",
        "Bij Petite of Garde laat de nemer de hond zien, neemt hem op en legt evenveel kaarten weg: geen heren of oudlers.",
        "Je moet kleur bekennen. Zonder die kleur moet je troeven, en zo mogelijk overtroeven; zonder troef speel je wat je wilt. De Excuse mag altijd.",
        "Aan het eind telt de nemer zijn punten. De oudlers (troef 1, troef 21 en de Excuse) bepalen het doel: 56 punten zonder, 51 met één, 41 met twee, 36 met drie.",
      ],
      tips: [
        "Bied op troeven en oudlers: zo'n tien troeven met een of twee oudlers is met 4 een goede Garde.",
        "Geef in de verdediging je punten mee aan slagen die jouw kant wint.",
        "Bescherm de troef 1: valt die aan de andere kant, dan verliest de nemer een oudler.",
      ],
      faq: [
        ["Is dit het waarzeg-tarot?", "Nee. Frans tarot is een slagenspel met 78 kaarten; niemand voorspelt hier de toekomst."],
        ["Hoe tel je de punten?", "Oudlers en heren 4,5, vrouwen 3,5, ruiters 2,5, boeren 1,5 en de rest 0,5: samen 91. Een spel is 25 plus het verschil waard, maal het contract."],
        ["Wat is een handvol?", "Met veel troeven mag je ze bij je eerste kaart laten zien: 20, 30 of 40 punten voor de kant die wint."],
        ["Hoe speel je met 5?", "Iedereen heeft 15 kaarten en de hond 3. De nemer roept een heer en wie die heeft, speelt in het geheim met hem."],
      ],
    },
    koikoi: {
      intro:
        "Speel gratis Koi-Koi, de klassieker voor twee met hanafuda (Japanse bloemenkaarten). Combineer kaarten van dezelfde maand, verzamel combinaties die yaku heten en kies bij elke nieuwe: stoppen en scoren, of koi-koi roepen en doorspelen voor meer. Speel tegen Hops op Makkelijk, Gemiddeld of Moeilijk over 3, 6 of 12 maanden.",
      howTo: [
        "De 48 kaarten tonen bloemen van 12 maanden, vier kaarten per maand. Iedereen krijgt 8 kaarten en er liggen er 8 open op tafel.",
        "Speel in je beurt een kaart. Ligt dezelfde bloem (maand) op tafel, dan pak je ze allebei; passen er twee, dan kies je er één; passen er drie, dan pak je alle vier. Anders blijft je kaart op tafel liggen.",
        "Daarna wordt de bovenste kaart van de stapel omgedraaid en doet hetzelfde.",
        "Gepakte kaarten vormen combinaties (yaku): Drie lichten, Klaver-hert-vlinders, de rode gedichtlinten, de blauwe linten, 5 dieren, 5 linten, 10 gewone en meer.",
        "Bij een nieuwe combinatie kies je: Stoppen en nu scoren, of Koi-koi en doorspelen. Scoort Hops na jouw koi-koi eerst, dan krijg je niets. Vanaf 7 punten telt het dubbel.",
      ],
      tips: [
        "Lichten en de sakekom zijn het meest waard: pak ze als het kan.",
        "Let op de kaarten van Hops: mist Hops één kaart voor een combinatie, pak die dan of leg hem niet op tafel.",
        "Roep vroeg koi-koi met een kleine score; stop als Hops bijna een combinatie heeft of je hand bijna leeg is.",
      ],
      faq: [
        ["Hoe speel je Koi-Koi?", "Speel een kaart om een tafelkaart van dezelfde maand te pakken, draai dan de stapel om en doe hetzelfde. Verzamel yaku en stop of roep koi-koi als je er een maakt."],
        ["Wat betekent koi-koi?", "Zoiets als „kom op”: je speelt door om meer te scoren. Scoort de ander eerst, dan krijg je die maand niets."],
        ["Welke yaku zijn het best?", "Vijf lichten (10 punten), Vier lichten (8), Vier lichten in de regen (7), dan Drie lichten, Klaver-hert-vlinders en de linten (elk 5)."],
        ["Speel je om geld?", "Nee. Hier speel je Koi-Koi alleen om punten tegen Hops. Er wordt niets ingezet of gekocht."],
      ],
    },
    gomoku: {
      intro:
        "Speel vijf op een rij gratis online, het Japanse spel gomoku (五目並べ). Om de beurt zet je een steen op een bord van 15×15, en wie als eerste vijf op een rij heeft, wint. Speel tegen Hops op Makkelijk, Gemiddeld of Moeilijk, tegen een vriend op hetzelfde apparaat of online met een link.",
      howTo: [
        "Het bord heeft 15 × 15 punten. De ene kant speelt zwart, de andere wit, en zwart begint.",
        "Zet om de beurt één steen op een leeg punt. Stenen worden nooit verschoven of geslagen.",
        "Wie als eerste vijf stenen zonder gat op een rij heeft, wint: horizontaal, verticaal of diagonaal. Hier winnen zes of meer ook (vrije regels).",
        "Is het bord vol zonder vijf op een rij, dan is het gelijkspel.",
        "Op je telefoon laat de eerste tik je steen zien en zet de tweede hem neer, zodat een uitgeschoten vinger je de partij niet kost. Met een muis is één klik genoeg.",
      ],
      tips: [
        "Begin in de buurt van het midden: een steen daar kan in elke richting tot vijf groeien.",
        "Let op de open drie van de ander (drie op een rij met beide kanten vrij). Sluit meteen één kant af, anders wordt het een open vier die niet meer te stoppen is.",
        "Een open vier wint: er zijn twee plekken om hem af te maken en er kan er maar één geblokt worden.",
        "De sterkste aanval is een dubbele dreiging, zoals een vier en een open drie met één steen. Zoek punten waar twee van je lijnen elkaar kruisen.",
        "Vast? Tik op Leer het me: Hops wijst een goed punt aan en zegt waarom, zoals een drie blokkeren of een vier maken.",
      ],
      faq: [
        ["Hoe win je vijf op een rij?", "Door als eerste vijf eigen stenen zonder gat op een rij te zetten, horizontaal, verticaal of diagonaal. Hier winnen zes of meer ook."],
        ["Wie begint bij gomoku?", "Zwart begint altijd. Tegen Hops wisselen de kleuren na elke partij, zodat jullie om de beurt de eerste zet hebben."],
        ["Wat is een open drie?", "Drie van je stenen op een rij met beide uiteinden leeg. Nog één steen maakt een open vier, die niet te blokken is, dus je moet er meteen op reageren."],
        ["Is vijf op een rij hetzelfde als gomoku?", "Ja. Gomoku betekent in het Japans vijf stenen op een rij. Het heet ook gobang of renju (renju heeft extra regels voor zwart)."],
        ["Kan ik vijf op een rij met een vriend spelen?", "Ja. Kies 2 spelers om op één telefoon of computer te spelen, of Online om een vriend een link te sturen."],
      ],
    },
    connect4: {
      intro:
        "Vier op een rij is gratis online te spelen in je browser, tegen Hops de schildpad of een vriend. Laat je schijven vallen, blokkeer je tegenstander en zet als eerste vier op een rij. Het is het klassieke spel dat veel mensen kennen als Connect 4. Je kunt ook online vier op een rij spelen met een vriend: stuur een link en je vriend doet mee vanaf elke telefoon of computer.",
      howTo: [
        "Tik op een kolom om een schijf te laten vallen. Die zakt naar de onderste lege plek.",
        "Jij speelt met de rode schijven en Hops met gele. Om en om zet je één schijf.",
        "Zet vier van je schijven op een rij, horizontaal, verticaal of diagonaal, om te winnen.",
        "Is het bord vol zonder vier op een rij, dan is het gelijkspel. Kies Makkelijk, Gemiddeld of Moeilijk, of 2 spelers op één apparaat.",
      ],
      tips: [
        "Speel vroeg in de middelste kolom; die zit in de meeste mogelijke lijnen.",
        "Check voor elke zet of Hops de volgende beurt kan winnen, en blokkeer die zet.",
        "Zoek naar dreigingen die boven elkaar liggen: heb je dezelfde kolom twee keer nodig, dan moet je tegenstander je misschien de tweede plek geven.",
        "Laat geen schijf vallen direct onder een vakje dat je tegenstander nodig heeft.",
        "Om online tegen een vriend te spelen, open je het tabblad Online, kies je Speel tegen een vriend en stuur je de link. Het spel begint zodra je vriend de link opent, en elke zet heeft een klok van 45 seconden. Snel spelen koppelt je aan de eerstvolgende speler die zoekt; komt er binnen 20 seconden niemand, dan neemt Hops de plek in.",
      ],
      faq: [
        ["Hoe sterk is Hops?", "Makkelijk kijkt een paar zetten vooruit, Gemiddeld vier en Moeilijk zes, en dat is een echte uitdaging."],
        ["Kan ik vier op een rij met twee spelers spelen?", "Ja. Kies 2 spelers en geef het apparaat na elke beurt door."],
        ["Is het gratis?", "Ja. Je speelt gratis in je browser op telefoon of computer, zonder download."],
        ["Kan ik online vier op een rij spelen met een vriend?", "Ja. Kies Online, dan Speel tegen een vriend, en stuur de link per bericht of chat. Je vriend tikt erop en het spel start op zijn of haar telefoon of computer. Met Snel spelen krijg je juist een willekeurige tegenstander, en je winst tegen echte spelers komt op de online ranglijst."],
        ["Heb ik een account nodig om online te spelen?", "Nee. Het is gratis en je hoeft je nergens voor aan te melden: GameLake geeft elke speler automatisch een gastnaam. Er is geen open chat, alleen een paar vriendelijke emoji-reacties. Later kun je een account maken om je voortgang op een ander apparaat te bewaren."],
      ],
    },
    towerdefense: {
      intro:
        "Speel Tower Defense gratis online in 3D. Skeletten komen uit vervallen poorten en volgen de wegen van een eiland van zeshoeken naar je kasteel. Bouw boogschutters, katapulten, magiërs en ridders op de grasvakken naast de weg, verbeter ze met het goud dat binnenkomt en houd het kasteel tot de laatste golf. Twaalf met de hand gemaakte kaarten gaan één voor één open, elk met eigen rivieren, bruggen, heuvels en bossen, op Makkelijk, Normaal of Moeilijk. Houd genoeg levens over voor drie sterren, of verdedig een kaart samen met een vriend online.",
      howTo: [
        "Kies een kaart en hoe moeilijk je het wilt. Makkelijk geeft 20 levens en meer goud, Normaal is het klassieke spel en Moeilijk geeft 10 levens en zwaardere golven.",
        "Tik op een gras- of heuvelvak naast de weg en kies een toren: Boogschutters (snelle schoten op één skelet), Katapult (trage stenen in de groep), Magiër (magie door schilden, vertraagt) of Ridders (ze stappen de weg op, houden skeletten tegen en vechten).",
        "Tik op Start de eerste golf als je klaar bent. Elk gevallen skelet levert goud op; elk skelet dat het kasteel bereikt kost een leven, en de Bottenheer kost er vijf.",
        "Tik op een toren om hem twee keer te verbeteren of te verkopen voor 70% van wat hij kostte. De volgende golf komt na een korte pauze vanzelf, of stuur hem eerder voor extra goud.",
        "Houd het kasteel alle golven lang om de kaart te winnen. Verlies hooguit een tiende van je levens voor drie sterren; de volgende kaart gaat open zodra je wint.",
      ],
      tips: [
        "Bouw waar de weg een bocht maakt. Een toren aan de binnenkant van een bocht ziet dezelfde skeletten twee keer zo lang.",
        "Wissel je torens af. Schilddragers kunnen tegen pijlen en stenen, dus een of twee magiërs lonen vanaf de eerste golf met necromancers.",
        "Zet ridders vlak voor je beste schutters: elke seconde dat een skelet stilstaat om te vechten, raken je torens het.",
        "Heuvels geven torens 20% meer bereik, en de gouden ring van Hops' hint toont het vak dat de meeste weg bestrijkt.",
        "Verbeter voordat je je verspreidt. Een boogschutter op niveau 3 doet meer dan twee nieuwe en neemt geen plek naast de weg in.",
      ],
      faq: [
        ["Is deze Tower Defense gratis?", "Ja. Hij werkt in de browser op je telefoon, tablet en computer, zonder download, zonder account en zonder aankopen."],
        ["Wat doet elke toren?", "Boogschutters schieten snel op één skelet, de katapult gooit trage stenen die alles raken waar ze landen, de magie van de magiër gaat door schilden en vertraagt, en ridders versperren de weg en vechten. Magie raakt necromancers dubbel zo hard."],
        ["Wat zijn necromancers?", "Skeletmagiërs met een rode hoed die om de paar seconden gevallen skeletten in de buurt laten opstaan. Schakel ze als eerste uit, het liefst met een magiërtoren."],
        ["Hoe haal ik drie sterren?", "Win de kaart en verlies hooguit een tiende van je levens: twee op Makkelijk of Normaal, één op Moeilijk. Elke kaart onthoudt zijn beste sterren per moeilijkheid."],
        ["Kan ik Tower Defense met een vriend spelen?", "Ja. Kies Samen verdedigen op de startkaart en stuur de link. Jullie bouwen op hetzelfde eiland met gedeeld goud, en jullie kunnen allebei de volgende golf sturen."],
        ["Zijn alle kaarten hetzelfde?", "Nee. De twaalf kaarten liggen in drie werelden van vier. In de Groene Weiden reiken torens op heuvels 20% verder; op de ijzige wegen van de IJspas lopen skeletten 8% sneller, maar je begint met meer goud; in de Herfsthooglanden reiken torens op heuvels 40% verder, dus hoge grond is veel waard."],
      ],
    },
    dirtflip: {
      intro:
        "Speel Dirt Flip, een gratis motorspel in 3D. Rijd een crossmotor over een parcours van houten schansen, gaten, kratten, boomstammen en tonnen, van de start tot de finishboog. Leun achterover en naar voren om op beide wielen te landen, maak salto's in de lucht om tijd van je klok te halen en verdien tot drie sterren op elk van de 20 levels in twee werelden: Dennenrug in de ochtendzon en Gouden Uur bij zonsondergang. Elke dag is er een nieuw parcours van de dag en een Uitdaging tegen een vriend op hetzelfde level.",
      howTo: [
        "Houd gas vast om te rijden: de koraalrode GAS-knop op je telefoon, ↑ of W op het toetsenbord. Rem met de andere knop, ↓ of S.",
        "Leun achterover met ← of A en naar voren met → of D. In de lucht draait de hele motor; op de grond leun je met gas achterover voor een wheelie en spring je over stammen en kisten.",
        "Land met beide wielen. Raakt het hoofd of de rug van de rijder iets, dan val je en begin je opnieuw bij de laatste gele vlag.",
        "Elke volle draai in de lucht met een nette landing haalt 1,5 seconde van je tijd. Rijd door de finishboog om het level af te maken.",
      ],
      tips: [
        "Blijf op de schansen gas geven: een trage sprong komt te kort, in de kuil.",
        "Volg de hoek van de landingsschans: laat de neus iets zakken als hij afloopt.",
        "Maak alleen salto's op de grote sprongen: een draai kost bijna een seconde in de lucht.",
        "Kom je vast te zitten? Tik op Hops: zijn geest rijdt naast je en laat zien wanneer hij leunt (die rit telt als oefening).",
      ],
      faq: [
        ["Is Dirt Flip gratis?", "Ja. Het draait in de browser op telefoon, tablet en computer, zonder download, account of aankopen."],
        ["Hoe maak je een salto?", "Houd in de lucht achterover (of voorover) leunen vast. De motor draait zolang je vasthoudt; laat net voor de landing los."],
        ["Wat gebeurt er als ik val?", "Na een seconde ga je verder bij de laatste vlag. De klok loopt door: vallen kost tijd, nooit het level."],
        ["Kan ik op mijn telefoon spelen?", "Ja, liggend: gas en rem onder je rechterduim, leunen onder je linker."],
        ["Kan ik tegen een vriend racen?", "Ja. Kies Uitdaging en stuur de link: jullie rijden tegelijk hetzelfde level en wie het eerst finisht wint."],
      ],
    },
    goose: {
      intro:
        "Speel ganzenbord gratis online in 3D. Drieënzestig vakjes slingeren een heuvel op naar het kasteel. Gooi twee dobbelstenen, loop de weg op en race tegen Hops en zijn vrienden naar vakje 63. Ganzen vliegen je verder, en de brug, de herberg, de put, het doolhof, de toren en de storm veranderen je weg. Speel tegen 1 tot 3 tegenstanders, met 2 tot 4 mensen op één apparaat of online met een link.",
      howTo: [
        "Tik op Gooien. De stenen rollen op de weg en je pion loopt het totaal, vakje voor vakje.",
        "Ganzen staan bij vakjes 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 en 59: land je daar, dan vlieg je hetzelfde aantal nog eens.",
        "Vakje 6 is de brug naar 12, vakje 19 de herberg (één beurt rust), vakje 31 de put: vast tot iemand anders erin valt, of drie beurten.",
        "Vakje 42 is het doolhof terug naar 30, vakje 52 de toren met twee beurten rust, vakje 58 de storm terug naar 46.",
        "Land je op een andere pion, dan gaat die terug naar waar jij begon. Wie 63 haalt of passeert, wint.",
      ],
      tips: [
        "Er valt niets te kiezen: de stenen beslissen alles, eerlijk voor iedereen.",
        "Met meer spelers is de put minder eng: valt iemand erin, dan ben jij vrij.",
        "Online spelen: kies Online, Speel met een vriend en deel de link. Tot vier spelers.",
      ],
      faq: [
        ["Hoe speel je ganzenbord?", "Gooi twee dobbelstenen en loop het totaal. Ganzen laten je hetzelfde aantal verder vliegen; brug, herberg, put, doolhof, toren en storm veranderen je weg. Wie als eerste 63 haalt, wint."],
        ["Kan ik online met vrienden spelen?", "Ja: kies Online, Speel met een vriend en stuur de link. 2 tot 4 spelers."],
      ],
    },
    isolation: {
      intro:
        "Speel Isolatie gratis online, het bordspel dat ze in Turkije Abluka noemen. Elke beurt heeft twee stappen: zet je stuk één vakje in een van de acht richtingen en blokkeer daarna een leeg vakje voor de rest van het spel. Het bord wordt elke beurt kleiner, en wie aan de beurt is en niet meer kan zetten, verliest. Speel tegen Hops op Makkelijk, Normaal of Moeilijk, met z'n tweeën op één scherm of online via een link. Een wedstrijd is één set of best of drie of vijf.",
      howTo: [
        "Het bord heeft 7 × 7 witte tegels in een stenen bak. Je zonnebloemgele stuk begint in het midden van de onderste rij, het blauwgroene in het midden van de bovenste.",
        "Tik als je aan de beurt bent op een van de donkere stippen om je stuk één vakje te zetten: opzij, vooruit, achteruit of schuin, naar een vrij vakje zonder het andere stuk.",
        "Tik daarna op een willekeurig leeg vakje om het te blokkeren. De tegel zakt weg in een donker gat en niemand kan er meer staan.",
        "Heeft de speler die aan de beurt is geen vrij vakje meer naast zijn stuk, dan zit hij opgesloten en verliest hij de set. Win genoeg sets voor de wedstrijd.",
      ],
      tips: [
        "Blijf in het begin dicht bij het midden. In het open veld heb je tot acht uitwegen, aan de rand vijf, in een hoek maar drie.",
        "Blokkeer waar het pijn doet: het beste vakje ligt meestal naast het andere stuk, een vakje dat het nodig heeft om te ontsnappen.",
        "Tel voor allebei. Kijk voor je zet hoeveel uitwegen jij houdt en hoeveel je tegenstander er na jouw blokkade nog heeft.",
        "Let op muren. Als de gaten het bord in tweeën delen, wint meestal wie in het grootste deel staat.",
      ],
      faq: [
        ["Wat is Abluka?", "Abluka is de Turkse naam van dit spel, jarenlang verkocht als houten bordspel: twee stukken op een klein bord, één stap en één blokkade per beurt, tot iemand ingesloten is. Het heet ook wel Isolation."],
        ["Bewegen de stukken als een dame?", "Nee. Hier zet elk stuk precies één vakje per beurt in een van de acht richtingen, net als bij Abluka."],
        ["Kan het gelijk eindigen?", "Nee. Elke beurt haalt een vakje weg, dus aan het eind zit altijd iemand opgesloten. Sluit één zet beide stukken op, dan wint wie hem deed."],
        ["Hoe sterk is Hops?", "Op Makkelijk zet en blokkeert hij zonder veel plan, op Normaal kijkt hij één beurt vooruit, op Moeilijk rekent hij meerdere beurten. Tik op Leer het me voor zijn beste zet; het spel telt dan als oefening."],
        ["Kan ik online met een vriend spelen?", "Ja. Kies Online, dan Speel met een vriend, en stuur de link. Snel spel zoekt iemand anders die wacht. Je eigen stuk staat op je scherm altijd onderaan."],
      ],
    },
    reversi: {
      intro:
        "Speel Reversi gratis online in je browser, tegen Hops de schildpad of tegen een vriend op hetzelfde scherm. Plaats je zwarte stenen om de witte stenen van Hops in te sluiten, draai ze om naar jouw kleur en eindig met de meeste stenen op het bord. Kies uit Makkelijk, Gemiddeld en Moeilijk, met een Leer het me-knop die een goede zet laat zien en uitlegt waarom. Je kunt Reversi ook online spelen met een vriend: stuur een link en je vriend doet mee vanaf elke telefoon of computer.",
      howTo: [
        "Het bord is groen laken met 8×8 vakjes en begint met vier stenen in het midden, twee van elke kleur. Jij speelt zwart en begint; Hops speelt wit.",
        "Tik op een van de stippen om een steen te plaatsen. De stippen laten alle toegestane zetten zien: met elke zet moet je minstens één rij witte stenen van Hops insluiten tussen je nieuwe steen en een steen die je al hebt, horizontaal, verticaal of diagonaal.",
        "Elke ingesloten steen draait om naar jouw kleur, in alle richtingen tegelijk. Met één zet kun je meerdere rijen omdraaien.",
        "Als je geen geldige zet hebt, sla je een beurt over en is Hops weer aan de beurt. Het spel is afgelopen als geen van beide spelers meer kan zetten, meestal wanneer het bord vol is.",
        "Wie aan het einde de meeste stenen heeft, wint. Kies Makkelijk, Gemiddeld of Moeilijk, of 2 spelers op één apparaat, en tik op Leer het me wanneer je een hint wilt.",
      ],
      tips: [
        "Pak de hoeken. Een steen in een hoek kan nooit meer worden omgedraaid, en hij helpt je om de randen ernaast vast te houden.",
        "Vermijd de vakjes vlak naast een lege hoek, vooral het diagonale vakje. Als je daar speelt, geef je de hoek meestal cadeau aan je tegenstander.",
        "Draai in het begin niet zoveel mogelijk stenen om. Minder stenen betekent vaak minder zetten voor je tegenstander, en zonder goede zetten verlies je het spel.",
        "Tel de antwoorden van je tegenstander voordat je zet: een zet waarbij hij of zij nog maar één of twee keuzes overhoudt, is meestal sterk.",
        "Speel voorzichtig op de randen. Een veilige steen op de rand is goed, maar een randsteen die van twee kanten kan worden ingesloten, is een cadeautje.",
        "Wil je online tegen een vriend spelen? Open het tabblad Online, kies Speel tegen een vriend en stuur de link. Het spel begint zodra je vriend de link opent, en elke zet heeft een klok van 45 seconden. Snel spelen koppelt je aan de volgende speler die zoekt; komt er binnen 20 seconden niemand, dan neemt Hops de plek in.",
      ],
      faq: [
        ["Wat zijn de regels van Reversi?", "Twee spelers plaatsen om en om stenen op een bord van 8×8 vakjes dat begint met vier stenen in het midden. Met elke zet moet je minstens één rechte rij stenen van de tegenstander insluiten tussen de nieuwe steen en een andere steen van jou; de ingesloten stenen worden jouw kleur. Kun je niet zetten, dan sla je een beurt over, en als niemand meer kan zetten wint de speler met de meeste stenen."],
        ["Hoe win je bij Reversi?", "Pak de hoeken, blijf weg van de vakjes naast lege hoeken en zorg dat je tegenstander weinig goede zetten overhoudt. Veel stenen hebben in het midden van het spel is veel minder belangrijk dan de hoeken en de laatste goede zetten."],
        ["Is Reversi hetzelfde als Othello?", "Othello is een beschermd merk van hetzelfde spel. De regels hier zijn de standaardregels: hetzelfde bord van 8×8, dezelfde start met vier stenen en dezelfde regel voor het omdraaien."],
        ["Wat gebeurt er als je niet kunt zetten bij Reversi?", "Dan sla je een beurt over en is je tegenstander weer aan de beurt. Kan geen van beide spelers zetten, dan is het spel afgelopen en worden de stenen geteld."],
        ["Hoe sterk is Hops?", "Makkelijk maakt veel fouten en geeft vaak hoeken weg, Gemiddeld kijkt twee zetten vooruit, en Moeilijk kijkt vijf zetten vooruit en speelt de laatste tien vakjes perfect."],
        ["Is Reversi gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
        ["Kan ik Reversi online spelen met een vriend?", "Ja. Kies Online, dan Speel tegen een vriend, en stuur de link per bericht of chat. Je vriend tikt erop en het spel begint op zijn of haar telefoon of computer. Met Snel spelen vind je juist een willekeurige tegenstander, en je winstpartijen tegen mensen komen op de online Ranglijst."],
        ["Heb ik een account nodig om online te spelen?", "Nee. Het is gratis en je hoeft je nergens voor aan te melden: GameLake geeft elke speler automatisch een gastnaam. Er is geen open chat, alleen een paar vriendelijke emoji's. Later kun je een account maken om je voortgang op een ander apparaat te bewaren."],
      ],
    },
    chess: {
      intro:
        "Speel gratis online schaken in je browser tegen Hops op drie niveaus, of tegen een vriend op hetzelfde scherm. Alle regels zitten erin, zoals rokeren, en passant en promotie. Je kunt ook online schaken met een vriend: stuur een link en je vriend doet mee vanaf elke telefoon of computer.",
      howTo: [
        "Je speelt met wit en begint. Tik op een stuk om te zien welke zetten kunnen, tik dan op een gemarkeerd veld, of sleep het stuk gewoon.",
        "Elk stuk beweegt op zijn eigen manier: pionnen vooruit, paarden in een L, lopers diagonaal, torens in rechte lijnen, de dame in alle richtingen en de koning één veld.",
        "Zet de koning van je tegenstander schaak zonder dat hij kan ontsnappen (schaakmat) en je wint.",
        "Het spel eindigt in remise bij pat, driemaal dezelfde stelling, de 50-zettenregel of als er te weinig materiaal over is om mat te zetten.",
        "Komt een pion aan de overkant, dan kies je in welk stuk hij verandert. Ongedaan maken kan op Makkelijk en Gemiddeld.",
      ],
      tips: [
        "Beheers het centrum met je pionnen en ontwikkel je paarden en lopers vroeg.",
        "Rokeer in de eerste tien zetten om je koning veilig te zetten.",
        "Vraag jezelf voor elke zet af waar de laatste zet van je tegenstander mee dreigt.",
        "Verplaats in de opening niet twee keer hetzelfde stuk zonder goede reden.",
        "Tik na afloop op Partij-analyse: Hops beoordeelt elke zet van beste zet tot blunder, laat de nauwkeurigheid van beide kanten zien en tekent een betere zet als pijl.",
        "Wil je online tegen een vriend spelen? Open het tabblad Online, kies Speel tegen een vriend en stuur de link. Het spel begint zodra je vriend de link opent. Voordat je de link verstuurt kies je de klok: 1, 3 + 2, 5, 10, 10 + 5 of 30 minuten, en je vriend ziet die voor de eerste zet. De kleuren wisselen elk spel, en bij Snel spelen krijg je 10 minuten plus 5 seconden per zet. Je kunt remise voorstellen of opgeven. Bij Snel spelen word je gekoppeld aan de volgende speler die zoekt; komt er binnen 20 seconden niemand, dan neemt Hops de plek in.",
      ],
      faq: [
        ["Kan ik schaken tegen de computer?", "Ja. Hops speelt op Makkelijk, Gemiddeld en Moeilijk. Op Moeilijk rekent Hops dieper door en kun je zetten niet ongedaan maken."],
        ["Kunnen twee mensen op één apparaat schaken?", "Ja. Kies 2 spelers en het bord wordt gedeeld op één scherm. Tik vóór de eerste zet op de klokknop om een klok toe te voegen (3 + 2, 5 of 10 minuten)."],
        ["Is dit schaakspel gratis?", "Ja. Het is gratis in je browser, zonder download of account."],
        ["Kan ik online schaken met een vriend?", "Ja. Kies Online, dan Speel tegen een vriend, en stuur de link per bericht of chat. Je vriend tikt erop en het spel start op zijn of haar telefoon of computer. Met Snel spelen vind je juist een willekeurige tegenstander, en je winstpartijen tegen echte spelers komen op de online ranglijst."],
        ["Heb ik een account nodig om online te spelen?", "Nee. Het is gratis en je hoeft je nergens voor aan te melden: GameLake geeft elke speler automatisch een gastnaam. Er is geen open chat, alleen een paar vriendelijke emoji-reacties. Later kun je een account maken om je voortgang op een ander apparaat te bewaren."],
      ],
    },
    checkers: {
      intro:
        "Speel gratis dammen online in je browser: tegen Hops de schildpad op drie niveaus, of tegen een vriend op hetzelfde scherm. Het is klassiek Amerikaans dammen (checkers) op een bord van 8×8, met verplicht slaan, meervoudig slaan en dammen, gemaakt voor telefoons. Het internationale damspel wordt op 10×10 gespeeld, dus de regels wijken iets af. Je kunt ook online dammen met een vriend: stuur een link en je vriend doet mee vanaf elke telefoon of computer.",
      howTo: [
        "Je speelt met de zwarte stenen onderaan en begint zelf; Hops speelt met ivoorkleurige stenen. Stenen staan alleen op de donkerrode velden.",
        "Tik op een steen en dan op een van de oplichtende velden, of sleep de steen gewoon. Een gewone steen zet één veld diagonaal vooruit.",
        "Spring diagonaal over een steen van de tegenstander naar het lege veld erachter om hem te slaan. Kun je slaan, dan moet je dat ook doen, en je blijft springen zolang het kan. Stenen die moeten slaan krijgen een oranje stippellijn eromheen.",
        "Bereik de overkant en je steen wordt gekroond tot dam. Een dam beweegt en slaat diagonaal vooruit en achteruit, steeds één veld per keer.",
        "Je wint door alle stenen van Hops te slaan of hem zonder geldige zet achter te laten. 40 zetten per speler zonder slag, of drie keer dezelfde stand, is remise.",
      ],
      tips: [
        "Houd je achterste rij zo lang mogelijk bezet: zolang die velden bewaakt zijn, kan Hops geen dam halen.",
        "Stenen op de zijrand kunnen niet worden geslagen, dus het zijn veilige tussenstops.",
        "Check voor je zet of er diagonaal voor je steen een steen van de tegenstander staat met een leeg veld erachter.",
        "Gebruik de slagplicht: offer één steen zodat Hops moet slaan, en zet daarna zelf een dubbele slag klaar.",
        "Sta je voor? Ruil dan steen voor steen. Met minder stenen op het bord telt je voorsprong zwaarder.",
        "Kom je er niet uit? Druk op Leer het me en Hops licht een goede zet uit en legt uit waarom.",
        "Om online tegen een vriend te spelen open je het tabblad Online, kies je Speel tegen een vriend en stuur je de link. Het spel begint zodra je vriend de link opent, en elke zet heeft een klok van 45 seconden. Snel spelen koppelt je aan de eerstvolgende speler die zoekt; komt er binnen 20 seconden niemand, dan neemt Hops de plek in.",
      ],
      faq: [
        ["Wat zijn de regels van dammen?", "Elke speler begint met 12 stenen op de donkere velden van een bord van 8×8. Stenen zetten één veld diagonaal vooruit en slaan door over een steen van de tegenstander te springen. Slaan is verplicht, meervoudig slaan mag, en een steen die de overkant bereikt wordt een dam die ook achteruit mag. Je wint als je tegenstander geen stenen of geen geldige zetten meer heeft. Dit zijn de regels van Amerikaans dammen; internationaal dammen wordt gespeeld op 10×10 met iets andere regels."],
        ["Moet je slaan bij dammen?", "Ja. Kun je slaan, dan moet je dat ook. Zijn er meerdere slagen mogelijk, dan mag je kiezen welke, maar je moet alle sprongen van die reeks afmaken."],
        ["Mag een gewone steen achteruit slaan?", "Nee. Volgens de klassieke 8×8-regels die hier gelden, zetten en slaan gewone stenen alleen vooruit. Alleen dammen bewegen en slaan ook achteruit. Bij internationaal dammen op 10×10 mogen gewone stenen wel achteruit slaan, dus let daarop als je die regels gewend bent."],
        ["Hoe win je met dammen?", "Sla alle stenen van je tegenstander of blokkeer ze zodat ze niet meer kunnen zetten. Houd je achterste rij bezet, laat geen gaten vallen waarmee je een dubbele slag toestaat, en haal vroeg een dam."],
        ["Kan ik dammen tegen de computer?", "Ja. Hops speelt op Makkelijk, Gemiddeld en Moeilijk. Makkelijk is ideaal om te leren en Moeilijk denkt vele zetten vooruit."],
        ["Kunnen twee mensen op één apparaat spelen?", "Ja. Kies 2 spelers en speel om de beurt op dezelfde telefoon, tablet of computer."],
        ["Is dit damspel gratis?", "Ja. Het is gratis in je browser, zonder download en zonder account."],
        ["Kan ik online dammen met een vriend?", "Ja. Kies Online, dan Speel tegen een vriend, en stuur de link per bericht of chat. Je vriend tikt erop en het spel start op de telefoon of computer van je vriend. Snel spelen zoekt in plaats daarvan een willekeurige tegenstander, en je winst tegen andere spelers komt op de online ranglijst."],
        ["Heb ik een account nodig om online te spelen?", "Nee. Het is gratis en je hoeft je nergens voor aan te melden: GameLake geeft elke speler automatisch een gastnaam. Er is geen open chat, alleen een paar vriendelijke reacties. Later kun je een account maken om je voortgang op een ander apparaat te bewaren."],
      ],
    },
    jigsaw: {
      intro:
        "Speel gratis legpuzzels online in je browser: echte puzzelstukjes met uitsteeksels en uitsparingen, gesneden uit 16 gedetailleerde illustraties: vossen, panda's, papegaaiduikers, een koraalrif, een havenstad en meer. Sleep de stukjes naar het bord, hoor ze op hun plek klikken en kies uit 12 tot 63 stukjes. Zonder download, gemaakt voor telefoons.",
      howTo: [
        "Kies een niveau: Makkelijk heeft 12 stukjes, Gemiddeld 35 en Moeilijk 63. De Dagelijkse puzzel heeft voor iedereen dezelfde afbeelding en snede.",
        "De losse stukjes wachten in de bak onder het bord (op een groot scherm ernaast). Veeg de bak opzij om er meer te zien.",
        "Sleep een stukje naar het bord. Zit het dicht bij zijn plek, dan klikt het vast en blijft het zitten.",
        "Twee losse stukjes die bij elkaar horen, koppelen zich als je de ene naast de andere loslaat, en bewegen dan als één geheel.",
        "Kom je er niet uit? Schim toont een vage kopie van de afbeelding op het bord, Randen laat alleen de stukjes met een rechte kant zien, en Leer het me licht een stukje uit en laat zien waar het heen moet.",
      ],
      tips: [
        "Begin met de vier hoeken en daarna de rest van de rand: stukjes met een rechte kant horen altijd aan de buitenkant.",
        "Sorteer op kleur. Stukjes met lucht horen bovenaan, water en gras eerder onderaan.",
        "Bouw uit vanaf wat al op het bord ligt: de stukjes naast een afgemaakt stuk zijn het makkelijkst te vinden.",
        "Kijk ook naar de vorm. Een stukje met uitsteeksels aan beide kanten past tussen twee stukjes met uitsparingen.",
        "Koppel kleine groepjes losse stukjes buiten het bord aan elkaar en leg dan het hele groepje in één keer op zijn plek.",
      ],
      faq: [
        ["Zijn deze legpuzzels gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
        ["Hoeveel stukjes zijn er?", "Makkelijk heeft 12 stukjes, Gemiddeld 35, Moeilijk 63 en de Dagelijkse puzzel 30."],
        ["Kan ik zelf de afbeelding kiezen?", "Ja. Tik bij Makkelijk, Gemiddeld en Moeilijk op Afbeelding om een van de 16 taferelen te kiezen. Bij de Dagelijkse puzzel wordt de afbeelding voor je gekozen."],
        ["Wat is de schim-afbeelding?", "Een vage kopie van de complete afbeelding op het bord, zodat je ziet waar elk stukje heen moet. Bij Makkelijk staat die aan, bij Gemiddeld en de Dagelijkse puzzel kun je hem aanzetten, en bij Moeilijk is er geen."],
        ["Is er een dagelijkse legpuzzel?", "Ja. Elke dag is er een nieuwe Dagelijkse puzzel: voor alle spelers dezelfde afbeelding en dezelfde snede, met een eigen ranglijst."],
        ["Hoe speel ik legpuzzels op mijn telefoon?", "Het bord past op je scherm en de stukjes wachten in een bak eronder. Veeg de bak opzij om de stukjes te bekijken en sleep een stukje omhoog naar het bord."],
      ],
    },
    ludo: {
      intro:
        "Speel gratis Ludo online in je browser tegen Hops de schildpad en zijn vrienden, of geef de telefoon door met 2 tot 4 spelers. Gooi de dobbelsteen, laat je vier pionnen over het bord laten lopen en breng ze als eerste thuis, net als bij Mens erger je niet. Je kunt ook online Ludo spelen met vrienden, met 2 tot 4 spelers: stuur een link en ze doen mee vanaf elke telefoon of computer.",
      howTo: [
        "Kies Makkelijk, Gemiddeld of Moeilijk om tegen 1 tot 3 bots te spelen, of Vrienden om met 2 tot 4 mensen op één apparaat te spelen. Kies het aantal spelers en tik op Start.",
        "Tik op de dobbelsteen om te gooien. Je hebt een 6 nodig om een pion uit je basis op je startvak te zetten.",
        "Tik op een oplichtende pion om hem vooruit te zetten met het aantal ogen dat je gooide. Is er maar één zet mogelijk, dan gaat die vanzelf.",
        "Met een 6 mag je nog een keer gooien, maar na drie keer 6 achter elkaar verlies je je beurt. Kom je op de pion van een tegenstander terecht, dan gaat die terug naar zijn basis. Sterren en startvakken zijn veilig.",
        "Ga één keer rond het bord en loop daarna de gekleurde thuisbaan op. Je moet precies het juiste aantal gooien om thuis te komen. Wie als eerste alle vier de pionnen thuis heeft, wint.",
      ],
      tips: [
        "Gebruik een 6 om vroeg een nieuwe pion binnen te halen: meer pionnen op het bord betekent meer keuzes bij elke worp.",
        "Blijf niet één tot zes vakken voor een tegenstander staan, want precies daar kan hij je slaan. Sterren en startvakken zijn veilige plekken.",
        "Een pion slaan die al een flink stuk heeft afgelegd, doet je tegenstander het meeste pijn.",
        "Zodra een pion op je thuisbaan staat, kan niemand hem meer aanraken. Haast je dus met pionnen die in gevaar zijn en laat veilige pionnen even wachten.",
        "Zet Leer het me aan en Hops wijst elke beurt een goede zet aan en legt uit waarom.",
        "Wil je online tegen een vriend spelen? Open het tabblad Online, kies Speel tegen een vriend, kies 2, 3 of 4 spelers en stuur de link. Zodra een vriend meedoet, kun je op Start nu met Hops drukken. Hops vult dan de lege plekken op. Snel spelen koppelt je aan de eerstvolgende speler die zoekt, en komt er binnen 20 seconden niemand, dan neemt Hops de plek in. Elke beurt heeft een klok van 20 seconden.",
      ],
      faq: [
        ["Hoe krijg je een pion op het bord bij Ludo?", "Je moet een 6 gooien. De pion gaat naar je startvak en omdat je een 6 gooide, mag je nog een keer gooien."],
        ["Wat gebeurt er als je drie keer achter elkaar 6 gooit?", "Je beurt is meteen voorbij en de derde 6 wordt niet gespeeld. De volgende speler gooit."],
        ["Kun je een pion op een ster slaan?", "Nee. Sterren en de gekleurde startvakken zijn veilig: pionnen daar kunnen niet terug naar huis worden gestuurd en verschillende kleuren mogen er samen staan."],
        ["Moet je precies het juiste aantal gooien om te finishen?", "Ja. Een pion kan alleen met het exacte aantal ogen de thuisdriehoek in. Is de worp te groot, zet dan een andere pion."],
        ["Met hoeveel mensen kun je Ludo spelen?", "Met twee tot vier. Speel tegen 1, 2 of 3 bots (Hops, Pip de eend en Shelly de slak), of kies Vrienden en geef het apparaat door met 2 tot 4 spelers."],
        ["Hoe slim zijn de bots?", "Makkelijk zet bijna willekeurig, Gemiddeld speelt verstandig met af en toe een misser, en Moeilijk zoekt altijd naar slagmogelijkheden, veilige vakken en de snelste weg naar huis."],
        ["Is Ludo gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account. Je spel wordt bewaard als je tussendoor weggaat."],
        ["Kan ik online Ludo spelen met vrienden?", "Ja. Kies Online, dan Speel tegen een vriend, en stuur de link per bericht of chat. Je vriend tikt erop en het spel start op zijn of haar telefoon of computer. Er kunnen maximaal vier mensen aan één tafel zitten. Met Snel spelen vind je een willekeurige tegenstander, en je winst tegen mensen komt op de online ranglijst."],
        ["Hebben we een account nodig om online te spelen?", "Nee. Het is gratis en je hoeft je nergens voor aan te melden: GameLake geeft elke speler automatisch een gastnaam. Er is geen open chat, alleen een paar vriendelijke emotes. Later kun je een account maken om je voortgang op een ander apparaat te bewaren."],
      ],
    },
    dominoes: {
      intro:
        "Domino is hier gratis online te spelen in je browser, tegen Hops de schildpad. Je speelt klassiek domino met trekken en een set tot dubbel-zes: leg stenen aan, maak als eerste je hand leeg en race naar 100 punten, op Makkelijk, Gemiddeld of Moeilijk. Liever niet trekken? Schakel over op blokdomino. Gemaakt voor je telefoon, zonder download. Je kunt ook online domino spelen met een vriend: stuur een link en je vriend doet mee vanaf elke telefoon of computer.",
      howTo: [
        "Jij en Hops krijgen elk 7 stenen uit een set van 28 (tot dubbel-zes). De rest gaat met de beeldzijde naar beneden in de voorraad.",
        "Wie de hoogste dubbele steen heeft (6-6, daarna 5-5…) legt als eerste neer. Heeft niemand een dubbele, dan begint de zwaarste steen.",
        "Als je aan de beurt bent, leg je een steen aan met hetzelfde getal als een van de twee open uiteinden van de rij. Stenen die kunnen, komen omhoog: tik erop of sleep ze naar een uiteinde. Past de steen aan beide kanten, tik dan op het uiteinde dat je wilt.",
        "Past er geen steen? Tik op de voorraad en trek tot je een steen hebt die past. Is de voorraad leeg, dan pas je. Bij blokdomino trek je niet: je past gewoon.",
        "Maak je hand leeg om de ronde te winnen en de ogen in de hand van Hops te scoren. Kan niemand meer spelen, dan zit het spel op slot en wint de lichtste hand. Wie als eerste 100 punten haalt (50 op Makkelijk), wint de wedstrijd.",
      ],
      tips: [
        "Raak zware stenen zoals 6-6 en 6-5 vroeg kwijt. Is Hops als eerste klaar, dan telt elk oog in je hand voor hem mee.",
        "Speel dubbele stenen ook vroeg: een dubbele past maar bij één getal, dus die blijft het vaakst zitten.",
        "Houd verschillende getallen in je hand, zodat je kunt antwoorden op elk uiteinde dat Hops openlaat.",
        "Heb je meerdere stenen met hetzelfde getal? Maak van dat getal een open uiteinde: dan kun je er steeds op blijven aanleggen.",
        "Let op wanneer Hops trekt of past: dan heeft hij op dat moment geen van de getallen aan de uiteinden. Laat die getallen open om hem opnieuw te laten trekken.",
        "Zit je vast? Tik op Leer het me: Hops licht een goede steen uit en legt uit waarom.",
        "Wil je online tegen een vriend spelen? Open het tabblad Online, kies Speel tegen een vriend en stuur de link. Het spel begint zodra je vriend de link opent, en elke zet heeft een klok van 45 seconden. Snel spelen koppelt je aan de volgende speler die zoekt; komt er binnen 20 seconden niemand, dan neemt Hops de plek in.",
      ],
      faq: [
        ["Hoe speel je domino?", "Elke speler trekt 7 stenen. De hoogste dubbele steen begint, daarna leggen de spelers om de beurt een steen aan met hetzelfde getal als een open uiteinde van de rij. Kun je niet spelen, dan trek je uit de voorraad (of je past als die leeg is). Wie als eerste al zijn stenen heeft uitgespeeld, wint de ronde en scoort de ogen die in de hand van de tegenstander overblijven."],
        ["Hoe tel je de punten bij domino?", "In dit klassieke spel met trekken scoort de winnaar van de ronde het totaal aantal ogen (stippen) dat in de hand van de ander overblijft. Zit het spel op slot, dan wint de speler met de minste ogen en scoort hij de andere hand. De wedstrijd gaat tot 100 punten, of 50 op Makkelijk."],
        ["Wat gebeurt er als niemand meer kan spelen?", "Dan zit het spel op slot. Beide handen worden geteld en de speler met de laagste score aan ogen wint de ronde. Is het totaal gelijk, dan scoort niemand."],
        ["Wat is het verschil tussen domino met trekken en blokdomino?", "Bij domino met trekken pak je stenen uit de voorraad als je niet kunt spelen. Bij blokdomino is er geen voorraad om uit te trekken, dus je past gewoon. Daardoor wordt het blokkeren van je tegenstander belangrijker."],
        ["Hoeveel stenen zitten er in een set tot dubbel-zes?", "28 stenen: elk paar getallen van 0 tot en met 6 komt precies één keer voor, inclusief de zeven dubbele stenen van 0-0 tot 6-6. In de hele set zitten 168 ogen."],
        ["Wat is de beste strategie bij domino?", "Raak zware stenen en dubbele stenen vroeg kwijt, houd een mix van getallen vast, speel richting getallen waarvan je er veel hebt en onthoud op welke getallen je tegenstander niet kon aanleggen."],
        ["Is dit dominospel gratis?", "Ja. Je speelt gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Kan ik online domino spelen met een vriend?", "Ja. Kies Online, dan Speel tegen een vriend, en stuur de link via een berichtje of chat. Je vriend tikt erop en het spel start op zijn of haar telefoon of computer. Met Snel spelen vind je juist een willekeurige tegenstander, en je overwinningen op andere spelers komen op de online ranglijst."],
        ["Heb ik een account nodig om online te spelen?", "Nee. Het is gratis en je hoeft je nergens voor aan te melden: GameLake geeft elke speler automatisch een gastnaam. Er is geen openbare chat, alleen een paar vriendelijke emoji-reacties. Later kun je nog een account maken om je voortgang op een ander apparaat te bewaren."],
      ],
    },
    spacerocks: {
      intro:
        "Space Rocks is een gratis asteroidenspel in je browser: vlieg met een neonlichtgevend ruimteschip door een sterrenhemel in de diepe ruimte en schiet de ruimtestenen kapot voordat ze je raken. Grote stenen breken in middelgrote, middelgrote in kleine, en vliegende schotels duiken op om terug te schieten. Speel op je telefoon of computer, ga de dagelijkse wave aan of race online tegen een vriend.",
      howTo: [
        "Draai met de pijltjes links en rechts (of A en D), vlieg met het pijltje omhoog (of W) en schiet met de spatiebalk. Op een telefoon kies je Aim (tik op de lucht waar je wilt schieten en je schip draait en schiet zelf) of Pad (knoppen voor draaien en vliegen links, Vuur rechts).",
        "Je schip blijft doordrijven als je Vlieg loslaat, net zoals in de ruimte. Draai om en vlieg de andere kant op om af te remmen.",
        "Alles loopt door aan de randen: vlieg je links het scherm uit, dan kom je rechts weer binnen. Stenen en schoten doen hetzelfde.",
        "Grote stenen leveren 20 punten op en splitsen in tweeën, middelgrote 50, kleine 100. Een grote schotel is 200 punten waard en een kleine 1.000.",
        "Ruim alle stenen op om de wave uit te spelen; de volgende heeft meer en snellere stenen. Elke 10.000 punten krijg je er een schip bij (op Makkelijk elke 5.000). Wordt je laatste schip geraakt, dan is het spel afgelopen.",
      ],
      tips: [
        "Blijf in de buurt van het midden en laat de stenen naar je toe komen: de meeste schepen gaan verloren door hard in een drukte te vliegen.",
        "Breek grote stenen één voor één. Als je alles tegelijk kapotschiet, zit de lucht vol snelle kleine brokstukken.",
        "Schiet schotels meteen neer zodra ze verschijnen. Ze schieten terug en de kleine mikt op jou.",
        "Ook jouw schoten lopen door aan de randen, dus je kunt een steen aan de andere kant van het scherm raken.",
        "Zit je vast? Zet Leer het me aan: Hops zet een cirkel om de steen waar je op moet letten en trekt een stippellijn naar de plek waar je schot heen moet. Gecoachte potjes zijn oefening en tellen niet mee voor je record.",
        "Wil je online racen, open dan het tabblad Race. Jullie krijgen allebei 3 minuten dezelfde stenen en de hoogste score wint.",
      ],
      faq: [
        ["Hoe speel je het asteroidenspel op een telefoon?", "Kies Aim of Pad onder de lucht. Bij Aim tik je waar je wilt schieten en het schip draait en schiet zelf; houd Vlieg ingedrukt om te bewegen. Bij Pad krijg je links knoppen voor draaien en vliegen en rechts een Vuur-knop."],
        ["Is Space Rocks gratis?", "Ja. Je speelt het gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
        ["Is dit het originele arcadespel?", "Nee. Space Rocks is een eigen spel van GameLake in de stijl van de arcadeklassieker Asteroids uit 1979, met dezelfde soort regels: slingerbeweging, schermrand die doorloopt, stenen die splitsen, schotels en extra schepen."],
        ["Hoeveel punten is elke steen waard?", "Grote stenen 20, middelgrote 50 en kleine 100. Schotels leveren 200 (groot) of 1.000 (klein) punten op."],
        ["Wat is het verschil tussen Makkelijk, Gemiddeld en Moeilijk?", "Makkelijk heeft 5 schepen, tragere stenen, mildere schotels en een kleiner doelgebied. Gemiddeld speelt zoals in de arcadehal. Moeilijk begint met meer, snellere stenen en vanaf wave 2 met scherpschietende kleine schotels."],
        ["Wat is de dagelijkse wave?", "Elke dag krijgt iedereen hetzelfde spel op Gemiddeld, met in elke wave dezelfde stenen. Speel mee om je dagelijkse reeks vol te houden en je score te vergelijken."],
      ],
    },
    minigolf: {
      intro:
        "Speel Minigolf gratis online in 3D, direct in je browser, op vier banen van 9 holes: de tuingazons en heggenlabyrinten van Hedgerow Park, de doolhoven boven een stad bij nacht in Neon City, de rode-rotspuzzels van Canyon Mesas en de sneeuwvelden van Frost Peak. Zoek je weg door de doolhoven, laat de bal van trappen rollen, timing je slag langs windmolens, grasmaaiers, laserbalken, sneeuwballen en wandelende sneeuwpoppen en pak items uit ?-blokken. De dagelijkse ronde bestaat uit zes holes die voor iedereen hetzelfde zijn. Speel online met maximaal 8 vrienden op dezelfde hole, of een party tegen Hops. Geen download en gemaakt voor je telefoon.",
      howTo: [
        "Sleep achteruit vanaf je bal, als bij een katapult: hoe verder je trekt, hoe harder de slag. Laat los om te putten. Op een computer stel je richting en kracht in met de pijltjestoetsen en putt je met de spatiebalk.",
        "Sleep ergens anders om de camera te draaien en knijp of scroll om in te zoomen. Met 🔭 kijk je vooruit naar de volgende hole en met ⟲ zet je de camera terug op je bal. Elke hole begint met een overzicht van het geheel, zodat je je lijn kunt plannen.",
        "Werk de bal in zo min mogelijk slagen in het gat. Elke hole heeft een par: het aantal slagen dat een goede speler nodig heeft. De 9 holes van Hedgerow Park zijn samen par 29. Eindig op of onder par voor drie sterren.",
        "Door een opening in de rand van een trede rolt de bal naar het niveau eronder, zonder straf. Kuilen kosten een slag en de bal gaat terug naar waar je putte. Bloembedden, zand en sneeuwhopen remmen de bal flink af, ijs laat hem glijden, speedpads duwen hem vooruit, bumpers schoppen hem weg, en spinners, windmolens en alles wat beweegt gooit hem uit zijn lijn. Op Makkelijk en Gemiddeld wordt de bal na 8 slagen opgepakt, op Moeilijk na 6.",
        "Rol door een ?-blok om een item te winnen (in je tas passen er drie): een Ghost ball gaat dwars door bumpers, windmolens en bewegende dingen, de Magnet cup trekt de bal van verder weg het gat in, een Sticky ball blijft sneller liggen en met een Mulligan doe je je laatste putt over. Tik op een item om het te activeren voor je volgende slag.",
      ],
      tips: [
        "Snelheid gaat voor alles. Een langzaam rollende bal valt erin, een snelle raakt de rand en rolt voorbij. Mik erop dat de bal net voorbij het gat stopt.",
        "Gebruik de randen. De bal verlaat een rand onder ongeveer dezelfde hoek als waarmee hij erop botst, dus je kunt hem om bochten en obstakels heen kaatsen.",
        "Zoek vóór je putt naar de openingen in de randen. Naar het niveau eronder vallen is vaak de snelle route, maar bedenk waar de bal landt en blijft rollen.",
        "Kijk één keer hoe een windmolen draait en putt dan zo dat de bal de opening bereikt als de wieken omhoog staan. Het duurt even voor hij er is, dus putt vlak voordat de opening vrijkomt.",
        "Bewaar de Ghost ball voor Windmill Gate en Mower Lane, en de Sticky ball voor ijsholes waar de bal anders voorbij glijdt. Houd een Mulligan achter de hand voor de putt die in een kuil eindigt.",
        "Zit je vast? Druk op Leer het me: Hops plant een putt met de echte natuurkunde, tekent de lijn op de baan en legt het uit. Tik op Neem de putt van Hops om hem te spelen. Een ronde waarin Leer het me heeft geholpen telt als oefening.",
      ],
      faq: [
        ["Hoe speel je minigolf?", "Putt de bal vanaf de afslag in zo min mogelijk slagen in het gat en speel hem steeds vanaf de plek waar hij blijft liggen. Elke hole heeft een par, de score die van een goede speler wordt verwacht. Na alle holes wint het laagste totaal."],
        ["Wat betekent par bij minigolf?", "Par is het aantal slagen dat een goede speler voor een hole nodig heeft, bij minigolf meestal 2 tot 4. Eén onder par is een birdie, twee eronder een eagle en één erboven een bogey. In Hedgerow Park zijn de 9 holes samen par 29."],
        ["Wat gebeurt er als de bal in het water valt?", "Je krijgt een strafslag en speelt opnieuw vanaf de plek waar je putte. Een plons kost je dus in totaal twee slagen: de putt en de straf."],
        ["Wat doen de ?-blokken?", "Rol erdoorheen om een item te winnen. In je tas passen er drie: een Ghost ball (gaat één putt lang dwars door bumpers, windmolens en bewegende dingen), een Magnet cup (het gat trekt de bal van verder weg naar binnen), een Sticky ball (blijft sneller liggen) en een Mulligan (je laatste putt overdoen)."],
        ["Kan ik minigolf met vrienden spelen?", "Ja. Kies Online en deel de link: maximaal 8 spelers putten tegelijk op dezelfde hole, op elke baan, met een timer per hole, en Hops vult lege plekken op. De ballen duwen elkaar weg en uit ?-blokken komen ook sabotage-items: Freeze, Gust, Fog, Swap, Mud en Tiny Cup. Party tegen Hops is hetzelfde spel offline tegen drie Hops-spelers."],
        ["Wat is het verschil tussen Makkelijk, Gemiddeld en Moeilijk?", "Op alle drie speel je alle 9 holes. Makkelijk toont stippen waar je bal heen rolt, inclusief kaatsen, en de gaten trekken de bal van verder weg naar binnen. Gemiddeld heeft alleen de richtingspijl (groen zacht, geel gemiddeld, rood vol). Moeilijk heeft een gewone witte pijl en snellere windmolens en bewegende obstakels, en de bal wordt na 6 slagen opgepakt in plaats van na 8."],
        ["Zijn er nog andere minigolfbanen?", "Ja, vier banen van 9 holes, die je kiest op de baankaart die voor een ronde opent (en via de knop Menu): Hedgerow Park, tuingazons met heggenlabyrinten, grasmaaiers, sproeiers, windmolens en bloembedden; Neon City, doolhoven boven een stad bij nacht met draaiende balken, schuivende laserbalken, speedpads, afdalingen en trage paarse smurrie; Canyon Mesas, puzzelholes die trapsgewijs langs rode rotsplateaus naar beneden gaan, met afdalingen, springschansen, kuilen, plankenbruggen, spinners, mijnkarretjes en rollende rotsblokken; en Frost Peak, heuvelachtige winterholes op en neer over besneeuwde hellingen met rollende sneeuwballen, wandelende sneeuwpoppen, bumpers, ijsbanen en sneeuwhopen. Elke baan houdt zijn eigen ronde en records bij, en bij online tafels kun je elke baan kiezen. De dagelijkse ronde speel je op Hedgerow Park."],
        ["Hoe werken de sprongen en kloven op Canyon Mesas?", "Een springschans laat een snelle bal over een afgrond of muur vliegen; een langzame bal rolt er gewoon overheen. Kloven hebben geen rand: een bal die erin rolt of landt valt naar beneden, kost een slag en gaat terug naar waar je putte, net als bij water. Steek over via de touwbruggen, of waag de sprong."],
        ["Kan ik rondkijken op de grote holes?", "Ja. Sleep over de baan om de camera te draaien, knijp of scroll om uit te zoomen over de hele hole en schuif met twee vingers (of sleep met de rechtermuisknop of Shift) om over de baan te bewegen. Met de knop ⟲ zet je de camera terug op je bal."],
        ["Is er een dagelijkse minigolfbaan?", "Ja. De dagelijkse ronde bestaat uit zes holes van Hedgerow Park, voor alle spelers die dag hetzelfde, zodat je scores met vrienden kunt vergelijken."],
        ["Is dit minigolfspel gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    brickbreaker: {
      intro:
        "Speel Brick Breaker gratis online in je browser: schuif het houten dienblad heen en weer, laat de crèmekleurige bal stuiteren en sloop alle stenen in een knus hoekcafé. Eindeloze levels op Makkelijk, Gemiddeld en Moeilijk met elke 10e level een eindbaas, acht power-ups, TNT-kettingen, combo’s tot ×5, elke dag een nieuw dagelijks level en online scoreraces met vrienden. Zonder download en gemaakt voor je telefoon.",
      howTo: [
        "Sleep ergens op het scherm om het batje naar links en rechts te schuiven. Op een telefoon kun je ook met je duim over de strook onder het speelveld schuiven, zodat je de bal niet afdekt. Op een computer gebruik je de muis, de pijltjestoetsen of A en D.",
        "Tik, klik of druk op de spatiebalk om de bal te lanceren. Waar de bal het batje raakt, bepaalt de hoek: het midden stuurt hem recht omhoog, de uiteinden sturen hem schuin naar de zijkant.",
        "Haal het doel van het level: ruim het veld leeg, bevrijd de kittens, verzamel de munten, versla de eindbaas of haal een bepaalde score. Gekleurde stenen breken in één klap, stalen in twee en kristallen in drie. Muren breken nooit, dus mik eromheen.",
        "Vang de capsules die uit gebroken stenen vallen: Breed batje, Drie ballen, Trage bal, Plakbatje, Laser, Vuurbal, Schild en Magneet. Ontwijk de twee slechte: Krimp en Snelle bal.",
        "Valt de bal onderaan weg, dan verlies je een leven: je hebt er 5 per level op Makkelijk en 3 op Gemiddeld en Moeilijk. Haal een level om 1–3 sterren te verdienen en het volgende te openen. Druk op P of Esc om te pauzeren.",
      ],
      tips: [
        "Richt met de uiteinden van het batje. Raak je de bal vlak bij de rand, dan vliegt hij onder een scherpe hoek weg. Zo kom je bij de zijkanten en de gaten tussen de muren.",
        "Breng de bal boven de stenen. Zodra hij tussen de bovenmuur en de achterkant van de stenen stuitert, breekt hij er gratis een hoop en bouw je een grote combo op.",
        "Je combo groeit zolang de bal stenen blijft breken zonder het batje te raken: ×2 vanaf de 4e steen, ×3 vanaf de 7e, tot ×5. Grote combo’s en overgebleven levens leveren meer sterren op.",
        "Raak TNT als het naast taaie stenen of nog meer TNT zit: één explosie kan een hele kettingreactie starten.",
        "Jaag niet op elke capsule. Houd eerst de bal in de gaten, pak de goede als de bal hoog zit en laat Krimp en Snelle bal gewoon vallen.",
        "Elk 10e level is een eindbaas: een groot stenen monster dat over de bovenkant schuift en veel treffers nodig heeft. Ontwijk wat hij laat vallen. Met een Vuurbal of Laser is het gevecht stukken korter.",
        "Aan het leren? Tik op Leer het me: Hops laat zien waar de bal neerkomt, waar je het batje neer moet zetten en welke steen hij raakt.",
      ],
      faq: [
        ["Hoe speel je Brick Breaker?", "Houd het batje onder de bal, zodat hij weer omhoog stuitert, en sloop de stenen boven je tot je het doel van het level haalt. Waar de bal op het batje landt, bepaalt de hoek waaronder hij wegvliegt. Valt hij onderaan weg, dan verlies je een leven."],
        ["Hoe richt je in Brick Breaker?", "Gebruik het deel van het batje waarop de bal landt. Het midden stuurt hem bijna recht omhoog; hoe verder naar een uiteinde, hoe schuiner hij naar die kant gaat. Met het Plakbatje kun je de bal vasthouden en richten voordat je hem opnieuw lanceert."],
        ["Wat doen de power-ups?", "Breed batje maakt het batje breder, Drie ballen geeft je drie ballen, Trage bal vertraagt de bal, Plakbatje vangt de bal zodat je kunt richten, Laser schiet op de stenen erboven, Vuurbal gaat dwars door stenen heen, Schild legt een lijn onder het batje die één bal redt en Magneet trekt capsules naar je toe. Krimp en Snelle bal zijn slecht, dus ontwijk die."],
        ["Hoeveel levels zijn er?", "Er is geen einde. Makkelijk, Gemiddeld en Moeilijk beginnen elk met 5 handgemaakte levels, daarna komen er steeds nieuwe bij die moeilijker worden. Level 25 is voor iedereen hetzelfde, elk 10e level is een eindbaas en met de levelkaart speel je elk level opnieuw dat je hebt bereikt."],
        ["Is Brick Breaker gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Is er een dagelijks Brick Breaker-level?", "Ja. Elke dag verschijnt om middernacht een nieuw dagelijks level. Het is voor alle spelers hetzelfde, dus je kunt je score vergelijken met vrienden en op de ranglijst."],
        ["Kan ik Brick Breaker tegen een vriend spelen?", "Ja. Kies Race, dan Speel tegen een vriend en stuur de link. Jullie krijgen allebei dezelfde levels en dezelfde power-ups, twee en een halve minuut lang. Wie de hoogste score heeft als de tijd om is, wint."],
      ],
    },
    pinball: {
      intro:
        "Flipperkast is een gratis flipperspel in je browser, gemaakt voor telefoon en computer, onder een sterrenhemel. Schiet de bal de telescoopbaan en de linkerorbit op, naar de Komeetbaai en de Sterrennevel, vang drie ballen voor multiball, werk zes missies af en ga voor een hoge score. Je kiest uit drie moeilijkheidsniveaus, er is een dagelijkse tafel die voor iedereen hetzelfde is en een online scorerace van 3 minuten.",
      howTo: [
        "Lanceer de bal met de plunger: sleep omlaag op de tafel en laat los (of houd Spatie ingedrukt en laat los). Hoe verder je trekt, hoe harder de bal gaat.",
        "Tik op de linker- of rechterhelft van de tafel om die flipper omhoog te brengen. Houd vast om hem omhoog te houden. Op een toetsenbord gebruik je ← en → (of Z en M).",
        "Scoor door de bumpers, doelen, orbits en de Komeetbaai te raken. Rol door alle vier de S-T-A-R-banen bovenaan om je scoremultiplier te verhogen, tot ×5.",
        "Schakel de drie drop targets uit om het slot van de Sterrennevel te laten oplichten en schiet dan een bal in de Sterrennevel om hem vast te zetten. Zet je er drie vast, dan start multiball: er komen twee ballen bij en de Sterrennevel geeft een jackpot.",
        "Als de bal tussen de flippers door valt of via een outlane aan de zijkant verdwijnt, ben je hem kwijt. Je hebt 3 ballen (5 op Makkelijk). Het spel is afgelopen als de laatste bal weg is.",
      ],
      tips: [
        "Nieuw met flipperen? Tik op Leer het me: Hops omcirkelt de volgende schot om voor te gaan, zet een gouden stip op de flipper en roept wanneer je moet flipperen. Spellen met coaching tellen als oefening en niet mee voor je records.",
        "Houd een flipper omhoog om de bal op te vangen en stil te leggen. Dan kun je rustig mikken in plaats van wild te slaan.",
        "Waar de bal op de flipper ligt, bepaalt het schot: dicht bij de basis gaat hij bijna recht omhoog, bij de punt gaat hij dwars over de tafel.",
        "De zijbanen zijn gekruiste schoten: de linkerflipper voor de telescoopbaan, de rechterflipper voor de linkerorbit, telkens dicht bij de punt. Haal gewoon de gestippelde plaat onderaan: de scoop schiet de bal de baan op.",
        "Volg de missiebalk boven de tafel: elke missie wijst je de volgende schoten die het proberen waard zijn en geeft een flinke bonus als je klaar bent.",
        "Flipper niet uit gewoonte met beide flippers tegelijk: dan blijft er een gat in het midden en heb je minder controle over de bal.",
        "Lanceer met precies de juiste trek om door de knipperende baan bovenaan te rollen: dat is een skill shot van 5.000 punten.",
        "Door te flipperen schuiven de verlichte banen bovenaan naar links of rechts. Gebruik dat om de niet-verlichte baan onder de bal te krijgen.",
        "Spel M-O-O-N met de vier doelen rechts om beide kickbacks te laten oplichten. Die redden een bal die door een outlane valt.",
      ],
      faq: [
        ["Hoe speel je flipperkast?", "Lanceer de bal met de plunger en houd hem in het spel met de twee flippers onderaan. Elke bumper, elk doel en elke baan die de bal raakt levert punten op. Valt de bal langs de flippers, dan ben je hem kwijt. Is je laatste bal weg, dan is het spel afgelopen. Het doel is de hoogste score."],
        ["Hoe bedien ik de flippers op een telefoon?", "Tik en houd de linkerhelft van de tafel ingedrukt voor de linkerflipper en de rechterhelft voor de rechterflipper. Je kunt beide duimen tegelijk gebruiken. Om te lanceren sleep je ergens op de tafel omlaag en laat je los, of tik je gewoon op de schietbaan rechts."],
        ["Wat is multiball?", "Schakel de drie drop targets in het midden uit om het slot van de Sterrennevel te laten oplichten en schiet dan de bal in de Sterrennevel om hem vast te zetten. Zet je drie ballen vast, dan worden er twee extra ballen gelanceerd. Zolang je meer dan één bal hebt, geeft de Sterrennevel een jackpot van 7.500 punten (keer je multiplier). Een orbit of een schot in de Komeetbaai laat hem weer oplichten."],
        ["Wat is een skill shot?", "Terwijl de bal op de plunger ligt, knippert één baan bovenaan. Lanceer met precies de juiste trek, zodat de bal door die baan valt en je een bonus van 5.000 punten krijgt."],
        ["Heeft deze flipperkast een tilt?", "Nee. Je kunt hier niet tegen de tafel stoten en er is geen tilt, dus je raakt geen bal kwijt door te schudden. Op Makkelijk heb je ook een altijd actieve kickback en een langere ballenredding."],
        ["Is deze flipperkast gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account. Je record wordt per level bewaard."],
        ["Kan ik online flipperen tegen iemand anders?", "Ja. Kies Race voor een scorerace van 3 minuten: jullie krijgen allebei dezelfde tafel en hetzelfde geluk, en wie een hogere score heeft als de tijd om is, wint. Stuur een link om tegen een vriend te spelen."],
      ],
    },
    whackamole: {
      intro:
        "Mollen meppen is het klassieke tikspel waarin je mollen raakt, gratis te spelen in je browser. Het speelt zich af in een kermiskraam bij avond: de mollen steken hun kop uit de gaten in de toonbank en jij mept ze met een zachte speelgoedhamer voordat ze weer wegduiken. Gouden mollen leveren extra punten op, het slapende molletje kost je punten en elke ronde duurt 60 seconden. Speel gratis op je telefoon of computer, doe de Dagelijkse ronde of race online tegen een vriend.",
      howTo: [
        "Tik op een mol (of klik erop) zolang hij uit zijn hol steekt. Op een computer kun je ook de toetsen Q W E, A S D en Z X C gebruiken, één toets per hol, in dezelfde indeling als de holen.",
        "Een bruine mol is 10 punten waard en een gouden mol met een kroon 50. Gouden mollen verdwijnen sneller, dus pak die als eerste.",
        "Mep het slapende molletje met de slaapmuts niet: dat kost 25 punten en breekt je combo af. Laat het gewoon weer wegzakken.",
        "Raak mollen achter elkaar voor een combo: 5 op een rij verdubbelt je punten, 10 verdrievoudigt ze en bij 20 krijg je vier keer zoveel. Als er een mol ontsnapt, begint je combo opnieuw. Tikken op een leeg hol kost niets.",
        "Naarmate de 60 seconden verstrijken, komen de mollen sneller op en duiken ze eerder weg. Als de tijd om is, krijg je sterren voor je score. Makkelijk heeft 6 holen, Gemiddeld en Moeilijk hebben er 9.",
      ],
      tips: [
        "Houd je vinger of hamer in het midden van het veld: dan is elk hol maar een kleine beweging weg.",
        "Zijn er twee mollen tegelijk boven, raak dan eerst de mol die als eerste opkwam. Die duikt ook als eerste weg.",
        "Pak altijd eerst de gouden mol: één gouden mol is evenveel waard als vijf bruine, en met een combo nog meer.",
        "Kijk goed voordat je tikt als er een slaapmuts opduikt. Het molletje is kleiner en lichter dan een mol, heeft de ogen dicht en draagt een blauwe slaapmuts.",
        "Je combo is belangrijker dan één enkele mol: bij een combo van 20 is elke mol 40 punten waard.",
        "Kom je er niet uit? Zet Leer het me aan: Hops wijst de volgende mol aan voordat hij opkomt, waarschuwt je voor het molletje en vertraagt de ronde een beetje. Ronden met hulp zijn oefenrondes en tellen niet mee voor je record.",
      ],
      faq: [
        ["Hoe speel je mollen meppen?", "Mollen steken heel even hun kop uit een hol en jij raakt ze voordat ze weer wegduiken. Elke mol die je raakt levert punten op. Op GameLake duurt een ronde 60 seconden, een gouden mol is 50 punten waard, een bruine mol 10, en het slapende molletje raken kost 25 punten."],
        ["Is dit mollen meppen spel gratis?", "Ja. Je speelt gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
        ["Hoe haal je een hoge score bij mollen meppen?", "Bouw combo's op. Vijf treffers achter elkaar verdubbelen je punten en twintig op een rij maken ze vier keer zo groot, dus geen enkele mol laten ontsnappen is meer waard dan alleen snelheid. Pak elke gouden mol en raak nooit het molletje."],
        ["Wat is het verschil tussen Makkelijk, Gemiddeld en Moeilijk?", "Makkelijk heeft 6 holen en trage mollen die bijna twee seconden blijven staan. Gemiddeld heeft 9 holen en maximaal drie mollen tegelijk. Moeilijk heeft 9 holen, mollen die tegen het einde al na ongeveer een halve seconde wegduiken en meer molletjes."],
        ["Kan ik mollen meppen met een vriend spelen?", "Ja. Open het tabblad Race en stuur je vriend de link, of wacht op een snelle wedstrijd. Jullie krijgen 60 seconden lang precies dezelfde mollen op dezelfde momenten, je ziet elkaars score live en wie de meeste punten heeft, wint."],
        ["Wat is de Dagelijkse ronde?", "Elke dag krijgt iedereen dezelfde ronde op Gemiddeld, met dezelfde mollen die in dezelfde holen opkomen. Speel hem om je dagelijkse reeks vol te houden en je score met vrienden te vergelijken."],
      ],
    },
    airhockey: {
      intro:
        "Speel Airhockey gratis online in je browser: schuif je glanzende mallet over een gloeiende neontafel en schiet de parelwitte puck in het doel van Hops. Wie als eerste 7 punten heeft, wint. Geef de puck effect, speel krachtschoten, pak power-ups in Party-modus, speel tegen Hops op Makkelijk, Gemiddeld of Moeilijk, met 2 spelers op één apparaat of in realtime online tegen een vriend. Geen download, gemaakt voor telefoons.",
      howTo: [
        "Sleep je mallet (de limegroene) over jouw helft van de tafel: op een telefoon de onderste helft, op een computer de linkerhelft. Met een muis beweeg je hem gewoon; je kunt ook sturen met W A S D of de pijltjestoetsen. Op een telefoon wordt de tafel groter in volledig scherm.",
        "Sla de parel (de puck) in het doel van Hops, de opening aan de andere kant van de tafel. Hops speelt met de roze mallet. Je mag de middenlijn niet over, dus wacht tot de parel naar jouw kant komt.",
        "Zwaai door de parel heen in plaats van hem alleen aan te raken: de snelheid van je mallet gaat mee in de parel. Een echt harde slag is een krachtschot: de parel gloeit amberkleurig, trekt een spoor en de snelheid verschijnt in km/u. De meter op de rechterrand laat zien hoe hard je sloeg; de score licht op de spelersborden naast de tafel.",
        "Veeg opzij terwijl je slaat om de parel effect te geven, dan buigt hij onderweg af. Het effect neemt af naarmate de parel verder gaat, en de rand haalt er het meeste van weg.",
        "Bewaak je eigen doel tussen de schoten door. Ga op de lijn staan tussen de parel en het midden van je doel, een stukje naar voren.",
        "Elk doelpunt is een punt, en de speler tegen wie gescoord is, begint met de volgende. Wie als eerste 7 doelpunten heeft, wint de wedstrijd, en het winnende doelpunt zie je nog eens in slow motion (tik om over te slaan).",
      ],
      tips: [
        "Een bandenschot is lastiger te stoppen dan een schot recht op een keeper in het midden: mik op de zijrand en de parel kaatst onder een lastige hoek naar binnen.",
        "Buig hem om een verdediger heen: met een zijwaartse veeg krijgt de parel effect, dus een schot dat richting de mallet van Hops gaat, kan er nog omheen zwaaien. Sla van dichterbij, want de bocht wordt kleiner naarmate de parel verder gaat.",
        "Bewaar krachtschoten voor een open hoek. Een parel op volle snelheid is moeilijk te stoppen, maar komt net zo hard terug als hij tegen de mallet van Hops botst.",
        "Ren de parel niet achterna naar de helft van Hops. Sla hem weg en schuif meteen terug voor je doel.",
        "Duw de parel nooit van voren richting je eigen doel. Zit hij achter je mallet, ga er dan eerst omheen.",
        "Op Makkelijk ziet Hops bandenschoten niet aankomen. Op Moeilijk wel, dus wissel rechte schoten, bandenschoten en effectballen af om hem te laten gokken.",
        "Stuur de parel in Party-modus door de gloeiende tokens: Twee parels geeft je 12 seconden een tweede parel, Groot doel maakt het doel van Hops 10 seconden breder en Schild zet een barrière voor jouw doel die één schot tegenhoudt.",
        "Aan het leren? Tik op Leer het me: Hops laat zien waar je moet staan of welk schot je kunt nemen, met een stippellijn voor de parel en één regel uitleg. De parel gaat iets langzamer en wedstrijden met uitleg zijn oefenpartijen, dus ze tellen niet mee voor je record.",
      ],
      faq: [
        ["Hoe speel je airhockey?", "Elke speler heeft een mallet op zijn eigen helft van de tafel. Sla de puck (hier de parel) in het doel van de tegenstander en voorkom dat hij in het jouwe belandt. Elk doelpunt is een punt, en wie als eerste 7 punten heeft, wint."],
        ["Wat zijn de regels van airhockey?", "Blijf op je eigen helft, scoor door de puck helemaal in het doel van de ander te krijgen, en de speler tegen wie gescoord is, begint met de volgende. In dit spel duurt een wedstrijd tot 7 doelpunten, net als op echte tafels meestal het geval is."],
        ["Hoe win je bij airhockey?", "Verdedig eerst: houd je mallet tussen de puck en het midden van je doel. Val daarna aan met bandenschoten via de zijrand, effectschoten en snelle rechte schoten naast de kant van het doel die je tegenstander niet dekt."],
        ["Hoe geef je de puck effect?", "Beweeg je mallet opzij terwijl je slaat. Door die veeg krijgt de parel draai en buigt hij onderweg af. Het effect neemt langzaam af en een botsing tegen de rand haalt het meeste weg."],
        ["Kan ik online airhockey spelen met een vriend?", "Ja. Kies Online en dan Snel spelen om tegen de eerstvolgende speler te spelen die zoekt, of nodig een vriend uit met een link of code voor een privétafel. Het gaat in realtime, één tegen één, en wie als eerste 7 punten haalt, wint."],
        ["Wat doet de Party-modus?", "Party is een wedstrijd tegen Hops met power-up-tokens op de tafel. Raak er een met de parel voor Twee parels (12 seconden een tweede parel), Groot doel (het doel van je tegenstander wordt 10 seconden breder) of Schild (10 seconden een barrière voor je doel die één schot tegenhoudt). Gewone wedstrijden hebben geen power-ups."],
        ["Kunnen twee mensen airhockey spelen op één apparaat?", "Ja. Kies 2 spelers. Op een telefoon heeft de ene speler de onderste helft en de andere de bovenste. Op een computer gebruikt speler 1 de muis of W A S D en speler 2 de pijltjestoetsen."],
        ["Is airhockey gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
        ["Is er een versie voor kinderen?", "Ja. Op Makkelijk is Hops langzaam en vaak een stap te laat, dus jonge spelers kunnen winnen, en Leer het me laat zien waar je moet staan en waarheen je moet schieten."],
      ],
    },
    dinorun: {
      intro:
        "Speel Dino Run gratis online in je browser: een endless runner waarin een schattige dino over een vulkaanpad rent. Spring over riet, stenen en boomstammen, buk onder de libellen door en kijk hoe ver je komt terwijl het tempo oploopt en de dag overgaat in nacht. Werkt op telefoon en computer.",
      howTo: [
        "Tik op het pad (of druk op spatie of ↑) om te springen. Houd ingedrukt voor een hogere, langere sprong: die heb je nodig voor lange boomstammen en voor twee obstakels achter elkaar.",
        "Veeg omlaag (of druk op ↓, of op de bukknop op telefoons) om te bukken. Buk onder libellen door die op hoofdhoogte vliegen; lage libellen spring je over, hoge vliegen gewoon over je heen.",
        "Bukken in de lucht laat de dino snel zakken, handig als je te vroeg sprong.",
        "Je score is het aantal meters dat je rent plus 10 punten voor elke bes die je pakt. Sommige bessen zweven hoog, dus daar moet je voor springen.",
        "De run wordt steeds sneller en elke 700 m valt er een tijdje de nacht. Op Makkelijk heb je 3 hartjes; op Gemiddeld, Moeilijk, de Dagelijkse puzzel en online races is één botsing het einde van je run.",
      ],
      tips: [
        "Kijk naar de rechterkant van het scherm, niet naar je dino: hoe eerder je een obstakel ziet, hoe rustiger je sprong.",
        "Tik voor riet en stenen; houd ingedrukt voor lange boomstammen. Een lange sprong blijft langer in de lucht, dus je komt er ook over een paar obstakels heen.",
        "Buk alleen voor libellen op hoofdhoogte. Een lage libelle spring je over zoals een steen, en een hoge kun je gewoon negeren.",
        "Spring niet te vroeg: een sprong die te vroeg begint, landt op het obstakel, maar een snelle sprong werkt nog tot vlak voordat je er bent. En een sprong die je net voor het landen indrukt, start zodra je voeten de grond raken.",
        "Zet Leer het me aan om te oefenen: Hops wijst het volgende obstakel aan en roept op het juiste moment “spring” of “buk”, met uitleg erbij. Runs met coaching tellen niet mee voor je record.",
      ],
      faq: [
        ["Hoe speel je het dino-spel?", "Tik of druk op spatie om te springen en veeg omlaag of druk op ↓ om te bukken. Spring over riet, stenen en boomstammen, buk onder libellen door en blijf zo lang mogelijk rennen. Hoe verder je komt, hoe hoger je score."],
        ["Houdt het dino-spel ooit op?", "Nee, het is een endless runner: het parcours is nooit af. Het wordt steeds sneller tot het zijn topsnelheid bereikt, dus je run eindigt pas als je ergens tegenaan botst."],
        ["Hoe spring je hoger in Dino Run?", "Houd de sprong ingedrukt (houd je vinger op het scherm, of houd spatie vast) in plaats van te tikken. Hoe langer je vasthoudt, tot een kort moment, hoe hoger en langer de sprong."],
        ["Kan ik tegen een vriend racen?", "Ja. Kies Race om tegelijk met een andere speler hetzelfde parcours te rennen. Je ziet de spookdino van je tegenstander naast je rennen en wie het verst komt, wint. De ranglijst speelt elke sprong en elke buk opnieuw af om de afstand te controleren, dus scores zijn niet te vervalsen."],
        ["Is Dino Run gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    pingpong: {
      intro:
        "Speel Pingpong gratis online in je browser: snelle arcade-rally’s op een blauwe wedstrijdtafel in een clubsporthal, van bovenaf gezien. Schuif je batje heen en weer, speel de bal onder een hoek van de rand, geef hem effect met een veeg en scoor als de bal langs het batje van de ander komt. Speel tegen Hops de schildpad op Makkelijk, Gemiddeld of Moeilijk, tegen een vriend op hetzelfde apparaat, of tegen iemand online. Wil je de echte sport, met stuiters op de tafel en spin? Probeer dan Tafeltennis 3D.",
      howTo: [
        "Schuif je batje langs jouw kant van de tafel: sleep ergens op het scherm op een telefoon, of gebruik de muis (of W/S, ↑/↓) op een computer. Tik, klik of druk op spatie om op te slaan.",
        "Raak de bal met je batje. Het midden stuurt hem recht terug; hoe dichter bij de rand je raakt, hoe groter de hoek.",
        "Beweeg je batje tijdens het raken om de bal effect te geven. Rally’s worden sneller naarmate ze langer duren.",
        "Je scoort als de bal langs het batje van je tegenstander komt. Wie als eerste 11 punten heeft, wint, met twee punten verschil; de service wisselt elke 2 punten, en elk punt vanaf 10–10.",
      ],
      tips: [
        "Raak de bal met de rand om hem naar de verste hoeken te sturen en mik de volgende dan op de andere kant.",
        "Een veeg tijdens het raken laat de bal weg buigen van het batje van je tegenstander: top voor winnende ballen, riskant als je onder druk staat.",
        "Blijf tussen de slagen dicht bij het midden van jouw kant, zodat je beide kanten kunt halen.",
        "Aan het leren? Druk op Leer het me en Hops laat zien waar de bal heen gaat en waar je batje moet staan. Games met coaching zijn oefening, dus ze komen niet op de ranglijst.",
      ],
      faq: [
        ["Hoe speel je online pingpong?", "Schuif je batje naar de bal en speel hem terug langs je tegenstander. Met de rand van het batje geef je de bal een hoek en met een veeg tijdens het raken geef je hem effect. Je scoort als de bal langs het andere batje komt; wie als eerste 11 punten heeft met twee punten verschil, wint."],
        ["Kan ik pingpongen met een vriend?", "Ja. Kies 2 spelers om één apparaat te delen: op een telefoon sleept speler 1 in de onderste helft en speler 2 in de bovenste helft; op een computer gebruikt speler 1 W en S, speler 2 de pijltjestoetsen. Of kies Online spelen, dan Speel tegen een vriend, en stuur de link; met Snel spelen vind je een willekeurige tegenstander."],
        ["Wat is het verschil tussen Pingpong en Tafeltennis 3D?", "Pingpong is het snelle arcadespel van bovenaf gezien: de bal stuitert niet op de tafel en je scoort als hij langs het andere batje komt. Tafeltennis 3D is de echte sport in een neonclub, gezien vanachter je batje, met stuiters, het net, topspin, backspin en zijspin, en een tour langs rivalen."],
        ["Is dit pingpongspel gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    stickragdoll: {
      intro:
        "Speel Ragdoll Ruckus, een gratis stickman-ragdollvechtspel, online in je browser: acht slappe stickfighters, elk met een eigen karakter, een spotzin en een wilde Special, slaan er op vier podia flink op los. Ketting stoten aan trappen, lanceer en juggle je tegenstander, grijp en gooi, en pak de wapens die neervallen, van een honkbalknuppel tot een rubberen kip. Versla een rivaal op Makkelijk, Gemiddeld of Moeilijk, of speel online tegen een vriend of een willekeurige tegenstander.",
      howTo: [
        "Kies je vechter, een podium en of er wapens neervallen. Elk gevecht is best of 3 rondes: sla je tegenstander knock-out of heb meer gezondheid als de tijd om is, en je wint de ronde.",
        "Loop naar links en rechts, spring en duik. Houd achteruit (weg van je tegenstander) ingedrukt om te blokkeren; tik achteruit precies op het moment dat een klap landt om te pareren. Duik en houd achteruit ingedrukt om lage trappen te blokkeren. Tik twee keer op een richting om te rennen.",
        "Blijf Stoot indrukken voor een combo van jab, jab, rechte en uppercut; Trap sluit een combo af met een draaitrap waarmee je tegenstander van de muur afketst; Lanceer slaat hem omhoog, zodat je erachteraan kunt springen en hem kunt juggelen.",
        "Met Grijp neem je je tegenstander in een houdgreep: geef hem een knie en gooi hem dan weg. Grijpen wint van blokkeren. Word je zelf gegrepen? Druk snel op Grijp om los te komen. Neergeslagen? Houd een richting ingedrukt om weg te rollen.",
        "Je chi-meter loopt vol terwijl je vecht. Zodra hij gloeit, druk je op Special. Als wapens aanstaan, vallen ze op het podium: ga erop staan en druk op Grijp om het op te pakken, op Stoot of Trap om te zwaaien en nog een keer op Grijp om het te gooien.",
      ],
      tips: [
        "Blokkeer en sla dan terug. De meeste combo’s eindigen met een zware klap die je ziet aankomen: blokkeer of pareer hem en sla terug voordat je tegenstander is bijgekomen.",
        "Grijp een vechter die steeds blokkeert. Een grijper gaat dwars door een verdediging heen en de worp stuurt je tegenstander de kant op waar jij naartoe keek.",
        "Leer de Special van je vechter kennen. Scripts Lag Spike bevriest, teleporteert en laat de klap pas laat landen; Tricksters Hat Trick laat je krimpen, waardoor je niet kunt aanvallen; Samon eet om te herstellen, maar raak je hem midden in zijn hapje, dan krijg je een buikklap voor dubbele schade; bij Syla’s Inner Peace gaat ze zitten terwijl ze herstelt.",
        "Wapens slijten na een paar zwaaien en de stoel breekt al na één keer. Gooi een wapen weg als het bijna kapot is en pas op voor bananenschillen.",
        "Wil je oefenen? Zet Coach-tips aan op het titelscherm of in de pauze: een tip tijdens het gevecht vertelt je wanneer je moet blokkeren, vegen, grijpen of je Special moet gebruiken. Gevechten met coach zijn oefenen, dus ze komen niet op de ranglijst.",
      ],
      faq: [
        ["Hoe speel je stickman-ragdollvechtspellen?", "Loop, spring en duik, blokkeer door van je tegenstander weg te houden en val aan met Stoot, Trap, Lanceer en Grijp. Klappen ketenen aan elkaar tot combo’s en de ragdoll-stickmannetjes vliegen door de lucht, kaatsen van muren en tuimelen over de grond. Win 2 rondes om het gevecht te winnen."],
        ["Wie zijn de vechters?", "Er zijn er acht: Script, serieus en altijd last van lag; Trickster, de grappenmaker met hoge hoed; Syla, die zich nergens druk om maakt; Samon, die altijd honger heeft; Kuro de goochelaar; en drie nieuwkomers die net zijn komen opdagen: Volt, Ronin en Juno. Ze kennen elkaar allemaal (nou ja, behalve de nieuwkomers), dus ze kletsen tijdens het vechten."],
        ["Welke wapens zijn er?", "Een honkbalknuppel, een koekenpan, nunchucks, een rubberen kip, een klapstoel, een banaan, een verkeerskegel, een paraplu en een hark, afhankelijk van het podium. Elk wapen zwaait anders en slijt na een paar klappen; je kunt ze ook gooien."],
        ["Kan ik Ragdoll Ruckus online met een vriend spelen?", "Ja. Kies op het titelscherm Online spelen, dan Speel tegen een vriend en stuur de link door, of Snel spelen om te vechten tegen de eerstvolgende speler die zoekt. Kies je vechters; het podium en de wapens volgen de instellingen van de tafel."],
        ["Kan ik op een telefoon spelen?", "Ja. Op een telefoon krijg je onder het gevecht een bedieningspaneel: een stick om te lopen, springen, duiken en blokkeren, en knoppen voor Stoot, Trap, Lanceer, Grijp, Special en Spot, zodat je duimen de vechters nooit bedekken. Op een computer gebruik je A en D om te lopen, W om te springen, S om te duiken, J voor stoot, K voor trap, U voor lanceer, O voor grijp, I voor special en E voor spot."],
        ["Is Ragdoll Ruckus gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble is een gratis parkourspel dat je in je browser speelt: een eindeloze renrace over de daken van de stad voor maximaal 8 spelers. Wissel van baan, spring over hindernissen en gaten, glij onder de waslijnen door, neem elke bocht en blijf voor de duivenzwerm die de achterhoede van de race achtervolgt. Speel solo tegen Hops, werk samen in Duos waar teamgenoten elkaar vooruit lanceren, of maak een party en race online tegen je vrienden.",
      howTo: [
        "Veeg op een telefoon naar links of rechts om van baan te wisselen, omhoog om te springen en omlaag om te glijden. Op een computer gebruik je ← → (A D) om te bewegen, ↑ / W / spatiebalk om te springen en ↓ / S / Shift om te glijden.",
        "Elk dak eindigt in een bocht. Veeg (of druk) richting de bocht terwijl je erop af rent: de pijl wordt groen als de bocht telt, en je komt uit de bocht in dezelfde baan als waarin je erin ging. Mis je hem, dan ren je tegen de muur.",
        "Met Q laat je de loper naast of net voor je uit balans raken (in Duos lanceer je in plaats daarvan je teamgenoot, en je pareert er ook een duw mee die op jou gericht is). Met E gebruik je je power-up en met R geef je hem aan iemand anders.",
        "Power-ups: Speed Boost, Bubble Shield en Double Jump helpen jou; Sticky Grenade en Ice Rink laten iedereen achter je struikelen; Bread Bag en Water Balloon gooi je naar iemand voor je (een rode ring laat zien waar ze landen).",
        "De duivenzwerm achtervolgt de achterhoede en wordt na verloop van tijd sneller. Raak je te ver achterop, dan krijgt hij je te pakken. De laatste loper (of het laatste team) die nog rent, wint. Om met vrienden te racen tik je op Speel met vrienden, deel je de uitnodiging, kiest iedereen een stoel en start de host de race; Hops vult de lege stoelen.",
      ],
      tips: [
        "Veeg voor de bocht ongeveer een seconde van tevoren. Je kunt tijdens het aanlopen nog van baan wisselen: de veeg richting de bocht verplaatst je een baan en telt ook als de bocht zelf.",
        "Brood laat de duiven neerdalen op wie je raakt, en op jou als je door je eigen kruimels rent.",
        "Ga in Duos vlak achter je teamgenoot staan en druk op Q om hem of haar een grote sprong vooruit te laten maken.",
        "Geduwd? Druk op tijd op Q om te pareren, dan valt je tegenstander in plaats van jou.",
        "Kisten achter in de race bevatten meer gooispullen, dus achterop raken is niet het einde.",
      ],
      faq: [
        ["Met hoeveel mensen kun je Rooftop Scramble tegelijk spelen?", "Met maximaal 8 in één party, online. Lege stoelen worden overgenomen door Hops, dus je kunt al met twee mensen beginnen."],
        ["Wat is Duos?", "Teams van twee: jij en je teamgenoot lopen dwars door elkaar heen, jullie duwen elkaar nooit om en jullie kunnen elkaar vooruit lanceren. Het laatste team dat nog rent, wint."],
        ["Kan ik Rooftop Scramble op een telefoon spelen?", "Ja. Het is gemaakt om te vegen: links en rechts om van baan te wisselen en te draaien, omhoog om te springen, omlaag om te glijden, met knoppen voor duwen en power-ups. Op een computer speel je ook met het toetsenbord."],
        ["Is Rooftop Scramble gratis?", "Ja. Speel gratis in je browser, zonder download en zonder account. Met de munten uit je runs koop je hoodies en schoenen bij Looks."],
      ],
    },
    drift: {
      intro:
        "Speel Drift Racing, een gratis driftspel in je browser: acht auto’s, twee rondes en twee 3D-circuits, gezien vanachter je auto. Race door Midnight Circuit, een neonstad bij nacht, of Sakura City, zonnige straten onder kersenbomen. Kies in de Garage een GT-coupé, een hatchback of een muscle car, slide door de bochten om driftpunten te scoren en je Nitro te vullen, geef gas op de rechte stukken en blijf uit de buurt van de muren en de andere auto’s, want elke botsing kost je snelheid en je combo. Race tegen Hops en zes tegenstanders op Makkelijk, Gemiddeld of Moeilijk, of online met maximaal zeven anderen, op je telefoon of computer.",
      howTo: [
        "Op een telefoon geef je automatisch gas: je stuurt met de pijltjesknoppen. Op een computer gebruik je ↑ voor gas, ↓ om te remmen en ← → om te sturen.",
        "Houd Drift ingedrukt (spatiebalk op een computer) terwijl je een bocht in gaat en blijf de bocht in sturen: de achterkant breekt uit en de auto slidet door de bocht. Laat los en stuur recht om weer grip te krijgen.",
        "Driften levert punten op: een grotere hoek en meer snelheid scoren meer, en de vermenigvuldiger loopt op zolang je de slide volhoudt. De punten worden bijgeschreven als de drift eindigt.",
        "Driften vult ook je Nitro. Tik op een recht stuk op Boost (Shift) voor een snelheidsboost.",
        "Muren en andere auto’s hebben gevolgen: een botsing kost snelheid, een harde klap laat je spinnen en wist de combo die je aan het opbouwen was, en een duwtje tegen de achterkant kan een tegenstander laten uitbreken. De plassen op twee bochten hebben minder grip en de berm naast de weg is traag en glad. Wie als eerste twee rondes voltooit, wint.",
      ],
      tips: [
        "Draai wat eerder in, tik op Drift en stuur dan de slide in. Te grote hoeken kosten snelheid; een constante hoek van 30 tot 40 graden is het snelst.",
        "Bewaar je Nitro voor het lange startstuk en de uitgang van de haarspeldbocht, want daar werkt de boost het langst.",
        "Haal in aan de binnenkant van een bocht. Een tik tegen de achterhoek van een tegenstander laat die spinnen, maar bij een harde klap raak je zelf ook je combo kwijt.",
        "Wil je het leren? Tik op Leer het me: Hops noemt de bochten en vertelt je wanneer je moet driften en wanneer je moet boosten. Races met uitleg zijn oefening, dus ze komen niet op de Ranglijst.",
      ],
      faq: [
        ["Hoe drift je in Drift Racing?", "Houd Drift ingedrukt (spatiebalk op een computer) terwijl je een bocht in gaat en blijf de bocht in sturen. De achterkant van de auto breekt uit; houd het gas erop en stuur om de hoek vast te houden. Laat daarna Drift los en stuur recht om weer grip te krijgen."],
        ["Wat doet Nitro?", "Nitro geeft je een kort moment extra snelheid. Je Nitro vult zich terwijl je drift: hoe meer je slidet, hoe meer boost je hebt. Tik op een recht stuk op Boost (Shift); na een paar seconden is hij op."],
        ["Wat gebeurt er als ik crash?", "Een botsing met een muur kost snelheid, afhankelijk van hoe hard je hem raakt. Bij een harde of schuine klap spin je weg, verlies je wat Nitro en raak je de driftcombo kwijt die je aan het opbouwen was. Auto’s botsen ook tegen elkaar: een duw van achteren schuift de auto voor je op, en een klap op de achterhoek kan hem laten spinnen."],
        ["Is Drift Racing gratis?", "Ja. Je speelt gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
        ["Welke circuits en auto’s zijn er?", "Er zijn twee circuits: Midnight Circuit, een neonstad bij nacht met plassen op twee bochten, en Sakura City, zonnige straten in Tokio-stijl. In de Garage kies je een GT-coupé, een hatchback of een muscle car, elk met eigen topsnelheid, acceleratie en grip, in acht kleuren."],
        ["Kan ik dit driftspel online met vrienden spelen?", "Ja. Kies Online spelen en dan Speel tegen een vriend en stuur de link, of kies Snel spelen om te racen tegen wie er op zoek is. Maximaal acht coureurs delen het circuit, elk in de auto die ze hebben gekozen, en de bots van Hops vullen lege plekken op."],
        ["Kan ik Drift Racing spelen zonder download of installatie?", "Het draait gewoon in je browser op gamelake.com, zonder download, installatie of account. Je kunt het ook opslaan met Downloaden om offline te spelen in de speler, zodat het zonder internet blijft werken (online races hebben wel een verbinding nodig)."],
      ],
    },
    tabletennis: {
      intro:
        "Tafeltennis 3D is een gratis tafeltennisspel dat je online in je browser speelt, in een neonclub met lasers, een publiek met gloeistaafjes en een oplichtende tafel, in 3D gezien vanaf achter je batje. De bal heeft echte hoogte: hij stuitert op de tafel, raakt het net en kan uit gaan, dus elk punt voelt als de echte sport. Geef topspin, backspin en zijspin, vul de krachtmeter en smash. Klim op in de eindeloze Tour tegen rivalen met elk hun eigen stijl, of speel tegen Hops de schildpad op Makkelijk, Gemiddeld of Moeilijk.",
      howTo: [
        "Beweeg je batje opzij en naar voren of achteren: schuif omhoog om een stap naar voren te zetten, omlaag om een stap terug te doen (op een telefoon sleep je ergens op het scherm, op een computer gebruik je de muis of de pijltjestoetsen). Je batje raakt de bal waar die het na de stuit tegenkomt, dus stap naar voren om hem vroeg te nemen. Tik, klik of druk op spatie om op te slaan.",
        "Sla de bal zo dat hij aan de andere kant van het net stuitert. Het midden van je batje is een veilige terugslag; met de rand gaat de bal wijd, en kan hij naast de tafel belanden.",
        "Spin komt uit je zwaai: duw je batje naar voren tegen de bal (schuif omhoog, of houd ↑ ingedrukt) voor topspin, die sneller, lager en dieper gaat, en trek terug (↓) voor backspin, die langzamer, hoger en korter is. Veeg naar rechts of links terwijl je slaat en de bal gaat die kant op met zijspin en maakt een bocht in de lucht. Zelfs een klein beetje terugtrekken geeft al backspin.",
        "Je verliest het punt als je bal het net raakt, uit gaat of naast de tafel valt, of als de bal twee keer stuitert aan jouw kant. Veeg bij het slaan schuin (naar voren en opzij) om te smashen; elke terugslag in een rally vult ook de krachtmeter: als die vol is, tik je op SMASH (of druk je op S) en is je volgende slag een snelle, diepe smash.",
        "Een set gaat tot 11 punten en je moet met 2 punten verschil winnen. De opslag wisselt om de 2 punten, en na elk punt vanaf 10–10. Kies de Tour, of Makkelijk, Gemiddeld of Moeilijk tegen Hops.",
      ],
      tips: [
        "Gebruik het midden van je batje als je onder druk staat. De rand is voor winnende slagen: de bal gaat wijd, maar zo valt hij ook naast de tafel.",
        "Mik weg van je tegenstander. Een wijde bal trekt hem naar één kant, en de volgende kan naar de andere kant.",
        "Wissel je spin af. Topspin komt snel en diep aan, backspin valt kort en langzaam. Door af te wisselen breek je het ritme van je tegenstander.",
        "Bewaar je smash voor de juiste bal. De meter vult zich bij elke terugslag in een rally, dus houd de bal eerst in het spel en smash als je goed staat. Een smash is heel moeilijk terug te slaan.",
        "Leer je rivalen in de Tour kennen: Pinch de krab laat elke bal draaien, Hoot de uil krijgt alles terug (heb geduld en mik wijd), Zap de kikker smasht hoge ballen (houd de jouwe laag) en Dash de vos speelt korte dropshots.",
        "Wil je het leren? Druk op Leer het me: Hops laat zien waar de bal gaat stuiteren en met een gloeiende ring waar je batje moet staan, en legt het veilige midden, de rand en spin uit. Spellen met uitleg zijn oefening, dus ze komen niet op de ranglijst.",
      ],
      faq: [
        ["Hoe speel je online pingpong?", "Schuif je batje naar de bal en sla hem zo dat hij aan de andere kant stuitert. Gebruik het midden van het batje voor een veilige terugslag en de rand om wijd te gaan, en duw naar voren of trek terug terwijl je slaat voor spin. Je wint het punt als je tegenstander mist, het net raakt of de bal uit gaat; wie het eerst 11 heeft met 2 punten voorsprong wint."],
        ["Is pingpong hetzelfde als tafeltennis?", "Ja. Tafeltennis is de officiële naam van de sport en pingpong de alledaagse; de regels zijn dezelfde. Dit spel volgt ze: de bal moet aan de andere kant stuiteren, twee keer stuiteren aan jouw kant kost je het punt, een set gaat tot 11 en de opslag wisselt om de 2 punten."],
        ["Hoe geef je spin aan de bal?", "Spin komt uit je zwaai. Duw je batje naar voren tegen de bal terwijl je slaat (schuif omhoog, of houd ↑ ingedrukt) voor topspin: de bal gaat sneller, lager en dieper. Trek terug (↓) voor backspin: de bal gaat langzamer, met een hogere boog, en korter. Veeg naar rechts of links terwijl je slaat en de bal gaat die kant op en maakt een bocht door zijspin."],
        ["Wat is de Tour?", "Een eindeloze ladder van rivalen: Pip de pinguïn speelt van alles een beetje, Pinch de krab laat elke bal draaien, Hoot de uil krijgt alles terug, Zap de kikker smasht hoge ballen en later speelt Dash de vos korte dropshots. Elke 5e wedstrijd is de eindbaas, DJ Octo, over de best of 3 sets. Rivalen worden sterker naarmate je hoger komt, elke overwinning levert 1 tot 3 sterren op (3 als de tegenstander gemiddeld 3 punten of minder per set scoort, 2 bij 6 of minder), en op de Tour-kaart kun je elke wedstrijd die je hebt bereikt opnieuw spelen."],
        ["Kan ik online tafeltennis spelen met een vriend?", "Ja. Kies Online en dan Speel tegen een vriend en stuur de link door, of kies Snel spelen om te spelen tegen de volgende speler die zoekt. Jij speelt op je scherm aan de dichtste kant en je vriend op zijn of haar scherm, slag voor slag in realtime, met dezelfde spin en smashes. Wie het eerst 11 heeft met 2 punten verschil wint."],
        ["Is dit pingpongspel gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account. De club heeft zijn eigen muziek en op volledig scherm wordt de tafel groter."],
      ],
    },
    mancala: {
      intro:
        "Speel Mancala (ook bekend als kalaha) gratis online in je browser, op een uitgesneden houten bord. Pak de glazen steentjes uit een van je kuiltjes en verdeel ze over het bord, één per kuiltje. Eindig met de laatste in je opslagkuil voor een extra beurt, of in een leeg kuiltje van jezelf om te slaan. Speel tegen Hops de schildpad op Makkelijk, Gemiddeld of Moeilijk, tegen een vriend op één scherm of online, of los de Dagelijkse puzzel op.",
      howTo: [
        "Het bord heeft twee rijen van zes kuiltjes met elk vier stenen, en aan elk uiteinde een opslagkuil. Jouw kuiltjes zijn de onderste rij en jouw opslagkuil is die aan de rechterkant.",
        "Tik op een van je kuiltjes om alle stenen eruit te pakken. Ze worden één voor één in de volgende kuiltjes gelegd: naar rechts langs jouw rij, in je opslagkuil en verder over de bovenste rij. De opslagkuil van je tegenstander sla je over.",
        "Komt de laatste steen in je opslagkuil terecht, dan mag je nog een keer.",
        "Komt de laatste steen in een leeg kuiltje aan jouw kant en liggen er stenen in het kuiltje ertegenover, dan sla je ze allemaal, samen met je eigen steen, en gaan ze rechtstreeks naar je opslagkuil.",
        "Als één rij leeg is, is het spel afgelopen en telt iedereen de stenen die nog aan zijn kant liggen bij zijn opslagkuil. Wie de meeste stenen in de opslagkuil heeft, wint.",
      ],
      tips: [
        "Zoek eerst naar extra beurten. Een kuiltje levert je een extra beurt op als het aantal stenen gelijk is aan de afstand tot je opslagkuil: 1 steen in het kuiltje naast de opslagkuil, 2 in het kuiltje ervoor, enzovoort.",
        "Speel het kuiltje dat het dichtst bij je opslagkuil ligt vroeg uit als het klaar is. Als je eerst de verre kuiltjes speelt, kan er een steen bij komen en is je extra beurt weg.",
        "Let op je lege kuiltjes. Een leeg kuiltje met een vol kuiltje ertegenover is een slag die op je wacht, en dat geldt ook voor je tegenstander.",
        "Laat geen grote stapel liggen tegenover een leeg kuiltje van je tegenstander. Speel hem weg, of leg een steen in hun lege kuiltje om de slag te blokkeren.",
        "Houd laat in het spel nog wat stenen aan jouw kant. Als een rij leeg raakt, gaan de overgebleven stenen naar hun eigenaar, dus een volle rij aan het eind is punten waard.",
        "Zit je vast? Druk op Leer het me: Hops laat het beste kuiltje oplichten en vertelt waarom, of het nu een extra beurt, een slag of een kuiltje om te beschermen is. Spellen met hulp tellen als oefening.",
      ],
      faq: [
        ["Hoe speel je Mancala?", "Pak op jouw beurt alle stenen uit een van je zes kuiltjes en leg ze één voor één in de volgende kuiltjes, tegen de klok in, inclusief je eigen opslagkuil maar zonder die van je tegenstander. Eindig met de laatste steen in je opslagkuil om nog een keer te spelen, of in een leeg kuiltje van jezelf om de stenen ertegenover te slaan. Het spel eindigt als één kant leeg is en wie de meeste stenen heeft, wint."],
        ["Hoe win je bij Mancala?", "Maak ketens van extra beurten door de kuiltjes te spelen die precies in je opslagkuil eindigen, bereid slagen voor met je lege kuiltjes en bescherm je grote stapels tegen de lege kuiltjes van je tegenstander. Leer het me laat de beste zet zien en vertelt waarom."],
        ["Wat gebeurt er als je in een leeg kuiltje eindigt?", "Is het je eigen kuiltje en liggen er stenen in het kuiltje ertegenover, dan sla je die stenen en gaan ze samen met je laatste steen naar je opslagkuil. Is het kuiltje ertegenover leeg, of ligt het lege kuiltje aan de kant van je tegenstander, dan gebeurt er niets en is je beurt voorbij."],
        ["Welke regels gebruikt deze Mancala?", "De gebruikelijke Kalah-regels: 6 kuiltjes per kant, 4 stenen in elk, een extra beurt als je in je opslagkuil eindigt, slaan vanuit je eigen lege kuiltjes, en aan het eind gaan de overgebleven stenen naar de opslagkuil van hun eigenaar. Verwante spellen zoals Oware en Congkak hebben hun eigen regels."],
        ["Wat is de Dagelijkse Mancala-puzzel?", "Elke dag krijgt iedereen dezelfde eindspelstand. Jij begint en Hops speelt perfect, maar er is altijd een manier om te winnen. Los hem op om je dagelijkse reeks vol te houden, en probeer het zo vaak als je wilt."],
        ["Kan ik online Mancala spelen met een vriend?", "Ja. Kies Online spelen, dan Speel tegen een vriend, en stuur de link door. Je vriend opent hem en het spel begint; elke zet wordt gecontroleerd. Snel spelen zoekt een willekeurige tegenstander, en komt er binnen 20 seconden niemand, dan neemt Hops de plek in."],
        ["Hoe sterk is Hops?", "Op Makkelijk kiest Hops vaak willekeurig een kuiltje, dus dat is een fijne start voor kinderen. Gemiddeld kijkt drie zetten vooruit en Moeilijk ongeveer elf zetten."],
        ["Is Mancala gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    hearts: {
      intro:
        "Speel Hartenjagen gratis online in je browser tegen Hops de schildpad en zijn vijvervrienden Pip en Shelly. Geef drie kaarten door, bekijk de kleur en ontwijk alle harten en de schoppenvrouw: elke hartenkaart kost 1 punt en de schoppenvrouw kost 13. Pak je ze alle 26, dan schiet je de maan. Het spel stopt zodra iemand 100 punten haalt, en de laagste score wint. Kies Makkelijk, Gemiddeld of Moeilijk, probeer de dagelijkse deal of speel Hartenjagen online met 2 tot 4 vrienden.",
      howTo: [
        "Elke ronde krijg je 13 kaarten. Tik eerst op 3 kaarten om door te geven en druk op Geef door. Eerst geef je naar links, dan naar rechts, dan naar de overkant, en elke vierde ronde geeft niemand door.",
        "Wie klaveren twee heeft, komt ermee uit en start de eerste slag. Met de klok mee speelt iedereen één kaart.",
        "Je moet kleur bekennen: speel een kaart van de kleur waarmee is uitgekomen, als je die hebt. Heb je die niet, dan mag je elke kaart spelen. Dat is je kans om de schoppenvrouw of een hartenkaart kwijt te raken.",
        "De hoogste kaart van de uitgekomen kleur wint de slag, en de winnaar komt uit voor de volgende. Je mag pas met harten uitkomen als er in een eerdere slag al een hartenkaart is gespeeld.",
        "Na 13 slagen telt elke hartenkaart die je hebt gepakt 1 punt en de schoppenvrouw 13. Pak je alles, dan schiet je de maan: jij scoort 0 en alle anderen krijgen 26. Bij 100 punten wint de laagste score.",
      ],
      tips: [
        "Geef de schoppenvrouw door, tenzij je vier of meer lagere schoppen hebt om haar achter te verstoppen. Geef ook schoppen aas en heer door: dat zijn de kaarten die haar uiteindelijk vangen.",
        "Geef een korte kleur weg, zoals twee klaveren, zodat je die kleur snel kwijt bent. Als die kleur wordt uitgespeeld, kun je de vrouw of een hoge hartenkaart weggooien.",
        "Duik eronder: moet je kleur bekennen, speel dan je hoogste kaart die nog lager is dan de winnende kaart. Je verliest de slag, maar bent een gevaarlijke kaart kwijt.",
        "In de eerste slag mag niemand strafpunten weggooien, dus dat is een gratis moment om je hoogste klaveren kwijt te raken.",
        "Heb je de vrouw niet, speel dan lage schoppen uit. Wie haar heeft, moet haar misschien spelen, en met kaarten lager dan de vrouw ben je veilig.",
        "Houd de punten bij die elke speler deze ronde heeft gepakt (het kleine getal bij de score). Heeft één speler tot nu toe alle punten, pak dan zelf een hartenkaart om te voorkomen dat die de maan schiet.",
        "Aan het leren? Druk op Leer het me: Hops licht de kaarten uit om door te geven of de kaart om te spelen en legt in één zin uit waarom. Spellen met uitleg zijn oefening, dus ze tellen niet als winst.",
      ],
      faq: [
        ["Hoe speel je Hartenjagen?", "Elke speler krijgt 13 kaarten, geeft er 3 door en speelt dan per slag één kaart, waarbij je kleur bekent als dat kan. Elke hartenkaart die je wint is 1 punt en de schoppenvrouw is 13. Haalt iemand 100 punten, dan wint de speler met de minste punten."],
        ["Wat betekent de maan schieten bij Hartenjagen?", "Pak je in één ronde alle 13 hartenkaarten en de schoppenvrouw, dan schiet je de maan: je scoort 0 voor die ronde en alle andere spelers krijgen 26 punten."],
        ["Hoeveel is de schoppenvrouw waard?", "13 punten, evenveel als alle hartenkaarten samen. Daarom geven de meeste spelers haar door of gooien ze haar op een slag die ze toch niet winnen."],
        ["Wanneer mag je met harten uitkomen?", "Pas als harten zijn aangebroken, dus als er in een eerdere slag een hartenkaart is gespeeld omdat iemand geen kleur kon bekennen. Heb je alleen nog harten, dan mag je er toch mee uitkomen."],
        ["Wat is de dagelijkse deal?", "Iedereen krijgt elke dag dezelfde deal, met dezelfde kaarten om door te geven. Par is het aantal punten dat Hops haalt op jouw plek; haal je er evenveel of minder, dan versla je par."],
        ["Kan ik Hartenjagen online spelen met vrienden?", "Ja. Kies Online spelen, dan Speel tegen een vriend, kies 2, 3 of 4 spelers en stuur de link. Hops en zijn vijvervrienden vullen lege plekken aan en de tafel controleert elke doorgegeven en gespeelde kaart. Met Snel spelen vind je een andere speler."],
      ],
    },
    spades: {
      intro:
        "Speel Spades gratis online in je browser, als team met Hops de schildpad tegen Pip en Shelly. Bied hoeveel slagen je gaat halen, bekijk de kleur en troef met schoppen, die alle andere kleuren verslaan. Haal het bod van je team voor 10 punten per slag, ontwijk te veel extra slagen (bags) of bied Nil en pak er geen enkele. Het eerste team met 500 punten wint, of met 250 in een kort spel. Kies Makkelijk, Gemiddeld of Moeilijk, probeer de Dagelijkse deal of speel Spades online met vrienden.",
      howTo: [
        "Iedereen krijgt 13 kaarten. Jij zit onderaan en Hops, je teamgenoot, zit tegenover je; Pip en Shelly vormen het andere team.",
        "Bied hoeveel slagen je denkt te winnen, van 1 tot 13, of Nil als je denkt er geen te halen. Jouw bod en dat van Hops vormen samen het contract van je team.",
        "De speler links van de gever komt uit. Bekijk de kleur die is uitgekomen als je kunt; kun je dat niet, speel dan wat je wilt, ook een schoppen om te troeven.",
        "De hoogste schoppen wint de slag, of als er geen schoppen is gespeeld, de hoogste kaart van de uitgekomen kleur. Je mag pas met schoppen uitkomen nadat er schoppen op een andere kleur zijn gespeeld.",
        "Haal je contract en je krijgt 10 punten per geboden slag, plus 1 punt voor elke extra slag (een bag). Haal je het niet, dan verlies je 10 punten per geboden slag. Elke 10 bags kosten 100 punten.",
        "Een Nil is 100 punten waard als die speler geen slagen pakt, en kost 100 punten als hij er één pakt. Blind Nil, geboden voordat je je kaarten bekijkt, levert 200 op en mag alleen als je team 100 punten of meer achterstaat.",
      ],
      tips: [
        "Tel je zekere slagen: azen, gedekte heren (met nog een kaart van die kleur) en hoge schoppen. Tel er ongeveer één bij op voor een lange schoppenkleur en bied liever iets te laag dan te hoog.",
        "Luister naar het bod van Hops. Biedt hij hoog, dan heeft je team minder slagen van jou nodig; biedt hij Nil, pak dan de slagen die hij anders zou krijgen.",
        "Kort in een kleur? Zodra die op is, kun je hem troeven met een lage schoppen. Eén of twee kaarten in een kleur zijn een slag waard als je schoppen over hebt.",
        "Verzamel geen bags die je niet nodig hebt. Is je contract eenmaal veilig, speel dan laag en laat het andere team de slagen winnen.",
        "Zet het andere team een slag achter: als zij elke slag nodig hebben, bewaar dan je hoge kaarten en troef hun winnaars.",
        "Nil bieden? Dat lukt het best zonder azen of heren, met weinig schoppen en lage kaarten in elke kleur. Gooi je hoogste kaarten weg zodra je niet kunt bekennen.",
        "Aan het leren? Tik op Leer het me: Hops stelt een bod voor of licht de kaart uit die je moet spelen en legt in één zin uit waarom. Spellen met uitleg zijn oefening en tellen dus niet als winst.",
      ],
      faq: [
        ["Hoe speel je Spades?", "Vier spelers in twee teams van twee bieden elk hoeveel slagen ze gaan halen. Daarna speel je 13 slagen en bekijk je de kleur als je kunt; schoppen zijn altijd troef. Haal het bod van je team en je krijgt 10 punten per slag. Het eerste team met 500 punten wint."],
        ["Hoe werkt de puntentelling in Spades?", "Een team dat zijn bod haalt, krijgt 10 punten per geboden slag plus 1 punt per extra slag. Een team dat tekortkomt, verliest 10 punten per geboden slag. Nil is +100 of −100, Blind Nil +200 of −200."],
        ["Wat zijn bags in Spades?", "Bags zijn de slagen die een team boven zijn bod haalt. Elke bag is 1 punt waard, maar elke 10 bags kosten 100 punten, dus ze expres verzamelen loont zelden."],
        ["Wanneer mag je met schoppen uitkomen?", "Pas als schoppen zijn aangebroken, dat wil zeggen dat iemand een schoppen op een andere kleur heeft gespeeld omdat hij niet kon bekennen. Heb je alleen schoppen in je hand, dan mag je er toch mee uitkomen."],
        ["Wat is de Dagelijkse deal?", "Iedereen krijgt elke dag dezelfde Spades-deal en speelt één hand samen met Hops. Par is de score die het team van Hops haalt als hij jouw plek speelt; evenaar of verbeter die."],
        ["Kan ik Spades online met vrienden spelen?", "Ja. Kies Online, dan Speel tegen een vriend, en stuur de link. Met z'n tweeën speel je tegen elkaar, met de vijvervrienden van Hops als teamgenoten; met z'n vieren is het twee tegen twee. Lege plekken worden opgevuld door Hops en zijn vrienden. Met Snel spelen vind je een andere speler."],
      ],
    },
    pyramid: {
      intro:
        "Speel Piramide patience gratis online in je browser: 28 kaarten liggen open in een piramide van zeven rijen. Je ruimt hem op door paren vrije kaarten weg te halen die samen 13 zijn. Een heer is in zijn eentje al 13. Elke deal hier is door een solver gecontroleerd en kun je winnen. Kies Makkelijk, Gemiddeld of Moeilijk (hoe vaak je de stapel mag doorlopen) of speel de dagelijkse deal.",
      howTo: [
        "Haal twee vrije kaarten weg die samen 13 zijn. Een aas telt als 1, een boer als 11 en een vrouw als 12. De paren zijn dus aas+vrouw, 2+boer, 3+10, 4+9, 5+8 en 6+7. Een heer is in zijn eentje 13: tik erop en hij verdwijnt.",
        "Een kaart in de piramide is vrij als er geen kaart bovenop ligt. Bedekte kaarten zijn gedimd, dus je ziet meteen wat je kunt spelen.",
        "Tik op een kaart en dan op zijn partner, of sleep de ene kaart op de andere. Op Makkelijk lichten de partners van de gekozen kaart op.",
        "Tik op de stapel om een kaart op de aflegstapel ernaast te draaien. De bovenste kaart van de aflegstapel kun je ook spelen: combineer hem met een kaart uit de piramide, of haal hem los weg als het een heer is.",
        "Is de stapel op, tik dan op de lege stapel om de aflegstapel om te draaien en opnieuw door te lopen: op Makkelijk zo vaak je wilt, op Gemiddeld en de dagelijkse deal twee keer, op Moeilijk één keer. Het label op de stapel laat zien hoeveel keer je nog mag omdraaien.",
        "Haal alle 28 kaarten uit de piramide om te winnen. Kaarten die in de stapel overblijven, tellen niet mee.",
      ],
      tips: [
        "Maak eerst paren binnen de piramide. Kaarten van de aflegstapel komen terug bij de volgende ronde door de stapel, maar kaarten uit de piramide verdwijnen alleen als je ze koppelt.",
        "Werk van de onderste rijen naar boven: elke lage kaart bedekt twee kaarten erboven, dus als je onderaan opruimt, komen de meeste kaarten vrij.",
        "Kijk voordat je een paar pakt wat het vrijmaakt. Zijn er twee paren mogelijk, kies dan het paar dat meer kaarten vrijmaakt of de kaarten die je nodig hebt.",
        "Pas op als twee kaarten van hetzelfde paar elkaar blokkeren, zoals een 4 die bovenop zijn enige 9 ligt. Je hebt de andere 4'en en 9'en daarvoor nodig, dus gebruik die niet voor iets anders.",
        "Gebruik op Gemiddeld en Moeilijk een kaart van de aflegstapel zodra hij past: als je geen omdraaiingen meer hebt, komt hij niet meer terug.",
        "Zit je vast? Druk op Leer het me: Hops vraagt de solver om een zet waarbij je deal te winnen blijft, markeert die en legt in één zin uit waarom. Is er geen winnende lijn meer, dan zegt hij dat je een paar zetten ongedaan moet maken.",
      ],
      faq: [
        ["Hoe speel je Piramide patience?", "Haal paren vrije kaarten weg die samen 13 zijn (aas 1, boer 11, vrouw 12). Heren gaan los weg. Draai kaarten van de stapel om als je nieuwe partners nodig hebt, en haal alle 28 kaarten uit de piramide om te winnen."],
        ["Welke kaarten maken 13 in Piramide patience?", "Aas en vrouw, 2 en boer, 3 en 10, 4 en 9, 5 en 8, 6 en 7. Een heer is zelf al 13 waard."],
        ["Kun je elk spel Piramide patience winnen?", "Nee, veel willekeurige deals zijn niet uit te spelen. Elke deal op GameLake is door een solver gecontroleerd volgens de regels van het level, dus je kunt ze allemaal winnen."],
        ["Hoe vaak mag ik de stapel doorlopen?", "Op Makkelijk zo vaak je wilt, op Gemiddeld en de dagelijkse deal twee keer, en op Moeilijk één keer."],
        ["Wat is de dagelijkse Piramide?", "Iedereen krijgt elke dag dezelfde deal, die je speelt met de regels van Gemiddeld. Speel hem uit om je dagelijkse reeks vast te houden en vergelijk je tijd met vrienden."],
        ["Is Piramide patience gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    toepen: {"intro": "Speel gratis Toepen online, het kroegspel waarbij alleen de laatste slag telt en bluffen de helft van de lol is. Je speelt tegen Pip, Hops en Shelly met elk vier kaarten: haal de vierde slag en de rest krijgt strafpunten. Toep om de inzet te verhogen en kijk wie meegaat en wie past. Bereik je de grens, dan ben je af; wie als laatste overblijft, wint. Van Makkelijk tot Moeilijk, of toep online met vrienden.", "howTo": ["32 kaarten, van 7 tot en met aas. Iedereen krijgt 4 kaarten en speelt voor zichzelf; er wordt met de klok mee gespeeld.", "In elke kleur is de volgorde 10, 9, 8, 7, aas, heer, vrouw, boer: de 10 is de hoogste, de boer de laagste. Er is geen troef.", "Beken kleur als je kunt, anders mag je elke kaart spelen. De hoogste kaart van de gevraagde kleur wint de slag en komt de volgende keer uit.", "Alleen de vierde slag telt: wie die haalt, wint de hand, en iedereen die nog meedoet krijgt strafpunten ter waarde van de inzet.", "Als je aan de beurt bent mag je toepen: de inzet gaat 1 omhoog. De anderen gaan mee of passen; passen kost de inzet van voor de toep. Je mag niet twee keer achter elkaar toepen.", "Vuile was: zijn je vier kaarten allemaal azen en plaatjes, dan mag je ze laten zien en vier nieuwe kaarten pakken voordat het spel begint.", "Heb je 10 strafpunten (of 15), dan ben je af. Wie als laatste overblijft, wint het spel."], "tips": ["Bewaar je sterkste kaart voor de laatste slag en gebruik de eerste drie om zwakke kaarten kwijt te raken.", "Haal je de derde slag, dan kom jij uit in de laatste: met een 10 op hand is dat vaak de hele hand.", "Toep als je de 10 hebt van een kleur waarmee je kunt uitkomen, of bluf de anderen eruit zolang de inzet nog laag is.", "Pas op tijd als de inzet nog laag is en je kaarten slecht zijn; meegaan met een zwakke hand kan je in één keer meerdere punten kosten.", "Let op wie er past: zijn de sterke spelers eruit, dan kan een middelmatige kaart de laatste slag halen.", "Nog aan het leren? Druk op Leer het me: Hops zegt of je moet toepen, meegaan of passen, of wijst de kaart aan, met de reden in één zin."], "faq": [["Hoe werkt toepen?", "Iedereen krijgt vier kaarten en speelt vier slagen, met kleur bekennen als het kan. Alleen de laatste slag telt: wie die haalt, wint de hand en de anderen krijgen strafpunten. Wie aan de beurt is mag toepen om de inzet te verhogen; de anderen gaan mee of passen. Bij 10 strafpunten ben je af, en wie als laatste overblijft wint."], ["Wat is de hoogste kaart bij toepen?", "De 10. De volgorde is 10, 9, 8, 7, aas, heer, vrouw, boer, dus de boer is de laagste kaart."], ["Wat betekent toepen?", "Toepen verhoogt de inzet met één punt. De anderen beslissen dan of ze meegaan, met het risico op de hogere inzet, of passen en de inzet van voor de toep krijgen."], ["Wat is vuile was bij toepen?", "Een hand met alleen azen, heren, vrouwen en boeren. Voordat het spel begint mag je die laten zien en vier nieuwe kaarten pakken."], ["Kan ik online toepen met vrienden?", "Ja. Kies Online, dan Speel met een vriend, en stuur de link. Je speelt met twee tot vier mensen; Hops vult de lege plekken."], ["Is toepen hier gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."]]},
    plump: {"intro": "Speel gratis Boerenbridge online, het kaartspel waarbij je precies voorspelt hoeveel slagen je haalt. Tegen Pip, Hops en Shelly krijg je elke ronde een kaart meer, van 1 tot 10 en weer terug. Tel je slagen, bied, en haal er precies zoveel: één slag te veel is net zo erg als één te weinig. Met gedraaide troef en de echte Boerenbridge-telling, of speel de Zweedse of Engelse regels. Alleen of online met vrienden.", "howTo": ["Een gewoon spel van 52 kaarten, aas hoog. Iedereen speelt voor zichzelf; er wordt met de klok mee gespeeld.", "In ronde 1 krijgt iedereen 1 kaart, in ronde 2 twee, tot en met 10, en dan weer terug naar 1 (19 rondes, of 10 in een kort spel).", "De volgende kaart van de stapel wordt omgedraaid: die kleur is deze ronde troef.", "Links van de deler begint iedereen te bieden hoeveel slagen hij haalt. De deler biedt als laatste en mag het totaal niet gelijk maken aan het aantal slagen.", "Beken kleur als je kunt, anders mag je elke kaart spelen; je hoeft niet te troeven. De hoogste troef wint, anders de hoogste kaart van de gevraagde kleur.", "Precies goed geboden: 10 punten plus 2 per slag. Zit je ernaast, dan krijg je min 2 per slag verschil.", "Na de laatste ronde wint de hoogste score."], "tips": ["Tel azen en hoge troeven als zekere slagen; heren alleen met andere kaarten van die kleur, of in kleine rondes.", "Nul bieden is vaak het beste bod met alleen lage kaarten: gooi dan je hoge kaarten weg als je de slag toch niet haalt.", "Heb je je slagen binnen, duik dan: speel onder de winnende kaart en loos je hoge kaarten op de slagen van anderen.", "Door de regel voor de deler moet er altijd iemand misgrijpen: let op wie er nog slagen nodig heeft en wie er geen wil.", "Nog aan het leren? Druk op Leer het me: Hops stelt een bod voor met de reden, of wijst de kaart aan."], "faq": [["Hoe werkt Boerenbridge?", "Elke ronde krijgt iedereen evenveel kaarten en zegt hoeveel slagen hij haalt. Daarna speel je de slagen, met kleur bekennen als het kan. Wie precies goed zit, krijgt 10 punten plus 2 per slag; wie ernaast zit, krijgt min 2 per slag verschil. Na de laatste ronde wint de hoogste score."], ["Waarom mag de deler niet alles bieden?", "De deler biedt als laatste en mag het totaal van de biedingen niet gelijk maken aan het aantal slagen. Zo zit er elke ronde minstens één speler mis."], ["Moet je troeven bij Boerenbridge?", "Nee. Je moet kleur bekennen als je kunt, maar als je niet kunt bekennen mag je elke kaart spelen."], ["Wat is het verschil met Plump en Oh Hell?", "Plump is de Zweedse versie zonder troef, Oh Hell de Engelse met 10 plus het aantal slagen en 0 punten bij een mis. Je kunt ze voor elk spel kiezen."], ["Kan ik online Boerenbridge spelen met vrienden?", "Ja. Kies Online, dan Speel met een vriend, en stuur de link. Je speelt met twee tot vier mensen; Hops vult de lege plekken."], ["Is het gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."]]},
    klaverjassen: {"intro": "Speel gratis Klaverjassen online, het bekendste cafékaartspel van Nederland, met Hops de schildpad als maat tegen Pip en Shelly. Kies troef, beken kleur, troef en overtroef, en pak roem voor drie of vier op een rij, stuk en vier gelijke in één slag. Het team dat speelt moet meer dan de helft halen, anders gaat het nat. Speel een hele boom van 16 potjes (of 8), Rotterdams of Amsterdams, van Makkelijk tot Moeilijk, of klaverjas online met vrienden.", "howTo": ["32 kaarten, van 7 tot en met aas. Jij en Hops (tegenover je) spelen tegen Pip en Shelly. Iedereen krijgt 8 kaarten en er wordt met de klok mee gespeeld.", "Er wordt een kleur gedraaid. Om de beurt speel je die als troef of pas je. Past iedereen, dan moet voorhand (links van de deler) een andere kleur kiezen. Bij Verplicht kiest voorhand altijd zelf de troef.", "Beken kleur. Wordt er troef gevraagd, dan moet je hoger troeven als dat kan. Kun je niet bekennen, dan moet je troeven, en overtroeven als er al getroefd is. Ondertroeven mag alleen als je niets anders dan troef hebt.", "Rotterdams: je moet altijd troeven als je niet kunt bekennen. Amsterdams: gaat je maat, dan mag je elke kaart bijspelen.", "Troef: boer 20, nel (9) 14, aas 11, tien 10, heer 4, vrouw 3. Andere kleuren: aas 11, tien 10, heer 4, vrouw 3, boer 2. De laatste slag levert 10 extra op: samen 162.", "Roem in een slag is voor wie de slag haalt: drie op een rij 20, vier op een rij 50, stuk (heer + vrouw van troef) 20, vier azen, tienen, heren of vrouwen 100, vier boeren 200.", "Het spelende team moet meer dan de helft van alle punten halen, roem meegerekend, anders is het nat: de tegenpartij krijgt 162 plus alle roem. Alle 8 slagen is pit: 100 roem extra. Na 16 potjes wint het team met de meeste punten."], "tips": ["Speel met de troefboer en nog minstens twee troeven, het liefst de nel. Zonder boer heb je een heel sterke hand nodig.", "Speelt jouw team? Haal dan vroeg troef op, zodat de tegenstanders je azen niet kunnen aftroeven.", "Haalt Hops de slag zeker? Leg er punten bij: een tien of aas die je kunt missen, of een kaart die roem maakt.", "Let op roem als de tegenpartij de slag haalt: geef ze geen drie op een rij of stuk als je iets anders kunt bijspelen.", "Tel de troeven: er zijn er 8. Zijn de boer en de nel weg, dan is jouw troefaas de baas.", "Nog aan het leren? Druk op Leer het me: Hops zegt of je moet spelen of passen, of wijst de kaart aan, en legt in één zin uit waarom. Een geholpen potje telt als oefening, niet als winst."], "faq": [["Hoe werkt klaverjassen?", "Klaverjassen speel je met vier spelers in twee teams en 32 kaarten. Eén team kiest troef, daarna spelen jullie 8 slagen: kleur bekennen en troeven als je niet kunt bekennen. De kaarten zijn samen 162 punten per potje, plus roem. Het spelende team moet meer dan de helft halen, en na 16 potjes wint het team met de meeste punten."], ["Wat is roem bij klaverjassen?", "Extra punten voor combinaties in één slag, voor het team dat de slag haalt: drie op een rij van één kleur 20, vier op een rij 50, heer en vrouw van troef (stuk) 20, vier azen, tienen, heren of vrouwen 100 en vier boeren 200. De volgorde voor rijtjes is 7 8 9 10 B V H A."], ["Wat betekent nat?", "Haalt het spelende team niet meer dan de helft van alle punten (kaarten plus roem), dan gaat het nat: het krijgt dat potje niets en de tegenpartij krijgt alle 162 punten plus alle roem."], ["Wat is pit?", "Alle 8 slagen halen. Pit levert 100 roem op, bovenop de 162 punten van de kaarten."], ["Wat is het verschil tussen Rotterdams en Amsterdams klaverjassen?", "Bij Rotterdams moet je altijd troeven als je niet kunt bekennen. Bij Amsterdams hoef je niet te troeven als je maat de slag al heeft. Ondertroeven mag bij geen van beide, behalve als je alleen nog troef hebt."], ["Kan ik online klaverjassen met vrienden?", "Ja. Kies Online, dan Speel met een vriend, en stuur de link. Met z'n vieren is het twee tegen twee; met twee of drie vullen Hops en zijn vrienden de lege plekken. Online speel je 8 potjes (16 als de gastheer dat kiest), Rotterdams of Amsterdams."], ["Is klaverjassen hier gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."]]},
    belote: {
      intro:
        "Belote is het klassieke Franse kaartspel, en hier speel je het gratis online in je browser, met Hops de schildpad als maat tegen Pip en Shelly. Neem de kleur van de opengedraaide kaart als troef of pas, bekijk de kleur, troef als je moet en roep belote en rebelote met de heer en de vrouw van troef. Het team dat neemt moet meer punten halen dan de verdedigers, anders gaat het dedans. Het eerste team met 1000 punten wint (of 500 of 1500). Kies Makkelijk, Gemiddeld of Moeilijk, zet annonces aan als je wilt, of speel Belote online met vrienden.",
      howTo: [
        "32 kaarten, van 7 tot en met aas. Jij en Hops (tegenover je) spelen tegen Pip en Shelly. Iedereen krijgt 5 kaarten en één kaart wordt opengedraaid.",
        "Neem de kleur van de opengedraaide kaart als troef, of pas. Passen alle spelers, dan mag je in een tweede ronde een andere kleur kiezen.",
        "Wie neemt krijgt de opengedraaide kaart en 2 extra kaarten, de anderen krijgen er 3. Het spel gaat naar rechts.",
        "Bekennen: speel de gevraagde kleur. Kun je dat niet, dan troef je, behalve als Hops de slag al wint. Overtroef een tegenstander als je kunt; bij troef uitgekomen speel je hoger.",
        "Troef: boer 20, 9 14, aas 11, 10 10, heer 4, vrouw 3. Andere kleuren: aas 11, 10 10, heer 4, vrouw 3, boer 2. Laatste slag +10: samen 162.",
        "Heer + vrouw van troef: belote, +20. Het team dat neemt moet meer halen dan de verdedigers, anders gaat het dedans (162 voor de anderen). Alle 8 slagen: capot, 252.",
      ],
      tips: [
        "Neem met de boer van troef en minstens twee andere troeven, vooral de 9 of de aas. Zonder de boer heb je een heel sterke hand nodig.",
        "Heeft jouw team genomen, speel dan vroeg troef uit om de troeven van de tegenstanders eruit te halen en maak daarna je azen binnen.",
        "Wint Hops zeker een slag, geef hem dan punten: speel een 10 of een aas die je kunt missen.",
        "Speel geen 10 uit zolang de aas van die kleur nog niet gevallen is: je geeft het andere team 21 punten cadeau.",
        "Tel de troeven mee: er zijn er 8 in totaal. Zijn de boer en de 9 eenmaal gevallen, dan is jouw aas van troef de hoogste.",
        "Aan het leren? Tik op Leer het me: Hops stelt voor of je moet nemen of passen, of licht de kaart uit die je moet spelen, en legt in één regel uit waarom. Spellen met uitleg zijn oefening en tellen dus niet mee als winst.",
      ],
      faq: [
        ["Hoe speel je Belote?", "Belote speel je met vier spelers in twee teams met 32 kaarten. Na een biedronde om de troef te bepalen speel je 8 slagen, waarbij je de kleur bekent en troeft als dat niet kan. De kaartpunten tellen op tot 162 per ronde en het team dat de troef koos moet meer punten halen dan het andere team. Het eerste team met 1000 punten wint."],
        ["Wat zijn de kaartwaarden in Belote?", "In troef: boer 20, 9 14, aas 11, 10 10, heer 4, vrouw 3, 8 en 7 niets. In andere kleuren: aas 11, 10 10, heer 4, vrouw 3, boer 2, 9, 8 en 7 niets. De laatste slag levert 10 punten extra op."],
        ["Wat betekent belote-rebelote?", "Heb je de heer en de vrouw van troef, dan scoor je 20 punten. Je zegt belote als je de eerste van de twee speelt en rebelote als je de tweede speelt."],
        ["Wat betekent dedans bij Belote?", "Haalt het team dat de troef koos niet meer punten dan de verdedigers, dan gaat het dedans: de verdedigers krijgen alle 162 punten (plus eventuele annonces). Bij gelijkspel is het litige: de verdedigers krijgen hun punten en de punten van de nemers gaan naar wie de volgende ronde wint."],
        ["Wat is een capot?", "Alle 8 slagen halen. Het team dat een capot maakt scoort 252 punten in plaats van 162."],
        ["Zijn annonces inbegrepen?", "Deze Belote speel je standaard zonder annonces, zoals in de meeste online spelkamers. Zet ze aan voor het spel begint om tierce (20), cinquante (50), cent (100) en vier gelijke kaarten (100, tot 200 voor vier boeren) te scoren."],
        ["Kan ik online Belote spelen met vrienden?", "Ja. Kies Online spelen, dan Speel tegen een vriend, en stuur de link door. Met z'n vieren is het twee tegen twee; met twee of drie spelers vullen Hops en zijn vrienden de lege plekken aan. Online spellen gaan tot 500 punten. Met Snel spelen vind je andere spelers."],
      ],
    },
    chinesecheckers: {
      intro:
        "Speel Chinees dammen gratis online met 2, 3, 4 of 6 spelers: druk op Spelen en het spel zoekt je tegenstanders, of speel allemaal op hetzelfde apparaat. Laat je tien knikkers over de zespuntige ster springen en vul als eerste de driehoek aan de overkant. Je kunt ook online met vrienden spelen: stuur je code en ze doen mee vanaf elke telefoon of computer.",
      howTo: [
        "Kies 2, 3, 4 of 6 spelers en druk op Spelen in het midden van de ster: de punt van elke speler licht op zodra die gaat zitten. Met Zelfde apparaat speelt iedereen op één telefoon of computer.",
        "Zet in je beurt één knikker: tik erop (of sleep hem) en tik dan op een gouden ring. Kies je een sprong, dan staat elke sprong van de ketting genummerd op het bord.",
        "Bij een stap schuift een knikker naar een leeg gaatje er direct naast. Bij een sprong spring je over één knikker, van welke kleur ook, naar het lege gaatje er recht achter.",
        "Na een sprong mag je vanaf je landingsplek blijven springen, zo vaak als je kunt en in elke richting. Overgesprongen knikkers blijven gewoon liggen: er wordt niets geslagen.",
        "Wie als eerste de driehoek tegenover zijn startpunt vult, wint. Staan er nog knikkers van tegenstanders in jouw doel, dan win je zodra alle gaatjes daar gevuld zijn en er minstens één knikker van jou bij zit.",
      ],
      tips: [
        "Bouw ladders: knikkers die op één gaatje afstand op een rij staan, laten je lange sprongen achter elkaar maken over de ster.",
        "Laat geen achterblijver achter. Eén knikker die achterin vastzit, kost aan het eind veel langzame stappen.",
        "Knikkers van tegenstanders zijn ook prima opstapjes: over elke kleur kun je springen.",
        "Vul eerst de verste punt van je doel, zodat de knikkers die erachter aankomen nog ruimte hebben.",
        "Haal je knikkers op tijd uit je startdriehoek: volgens de moderne regel kunnen knikkers die thuis blijven staan een tegenstander helpen te winnen.",
        "Zit je vast? Druk op Leer het me en Hops laat een goede zet zien en legt uit waarom, bijvoorbeeld hoeveel rijen een reeks sprongen oplevert.",
        "Wil je online tegen vrienden spelen? Stuur de code op het beginscherm: die is klaar zodra de pagina open is. Elke beurt heeft een klok, en als iemand weggaat, neemt een andere speler de plek over.",
      ],
      faq: [
        ["Hoe speel je Chinees dammen?", "Elke speler heeft 10 knikkers in één punt van de ster. Om de beurt verplaats je één knikker: een stap naar een aangrenzend gaatje, of sprongen over losse knikkers naar de lege gaatjes erachter, zoveel achter elkaar als je kunt. Wie als eerste het tegenoverliggende punt vult, wint."],
        ["Mag je over je eigen knikkers springen?", "Ja. Je mag over elke losse knikker springen, van jou of van een tegenstander, zolang het gaatje er direct achter leeg is. Er wordt niets geslagen."],
        ["Mag je eerst een stap zetten en dan springen in dezelfde beurt?", "Nee. Een beurt is óf één stap, óf één of meer sprongen achter elkaar. Zodra je een stap hebt gezet, is je beurt voorbij."],
        ["Wat als een tegenstander knikkers in mijn doeldriehoek laat staan?", "GameLake gebruikt de gangbare moderne regel tegen blokkeren: je wint zodra alle gaatjes van je doeldriehoek gevuld zijn en minstens één van die knikkers van jou is. Knikkers in iemands doel parkeren kan hem dus niet tegenhouden."],
        ["Kan een knikker de doeldriehoek weer verlaten?", "Nee. Een knikker die je doeldriehoek heeft bereikt, mag nog wel binnen die driehoek bewegen, maar kan er niet meer uit."],
        ["Met hoeveel mensen kun je spelen?", "Met twee, drie, vier of zes. Bij twee spelers beginnen jullie tegenover elkaar, bij drie gebruik je om het andere punt, bij vier twee tegenoverliggende paren en bij zes is de hele ster gevuld. De kaart van elke speler staat bij zijn punt, met tien stipjes voor de knikkers die al thuis zijn."],
        ["Komt Chinees dammen uit China?", "Nee. Het is in 1892 in Duitsland bedacht als Stern-Halma, een stervormige versie van het oudere spel halma. Amerikaanse verkopers gaven het eind jaren twintig de naam Chinese Checkers."],
        ["Tegen wie speel ik?", "Druk op Spelen en het spel zoekt tegenstanders voor het aantal spelers dat je koos. Elke partij brengt nieuwe spelers van jouw niveau. Kies Zelfde apparaat om met vrienden op één scherm te spelen; daar kan Hops je een goede zet laten zien."],
        ["Kan ik Chinees dammen online met vrienden spelen?", "Ja. Stuur de code of link vanaf het beginscherm; er kunnen tot zes mensen aan één tafel zitten. Je hebt geen account nodig."],
        ["Is Chinees dammen gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account. Je spel wordt bewaard als je halverwege stopt."],
      ],
    },
    batak: {
      intro:
        "Speel Batak gratis online in je browser, het geliefde Turkse slagenspel, tegen Hops de schildpad en zijn vijverfriends Shelly en Pip. Win de veiling, kies de troef en haal minstens evenveel slagen als je hebt geboden, anders ga je down en verlies je je bod. Speel Batak met bieden (İhaleli Batak, ieder voor zich) of Batak met partners (Eşli Batak) met Hops, kies Makkelijk, Gemiddeld of Moeilijk, probeer de dagelijkse deal of speel Batak online met maximaal drie vrienden. Ken je Spades of Whist, dan voel je je meteen thuis.",
      howTo: [
        "Iedereen krijgt 13 kaarten. Er wordt rechtsom gespeeld (tegen de klok in), zoals in Turkije, en de speler rechts van de gever begint met bieden.",
        "De veiling: bied hoeveel slagen je gaat halen, hoger dan het vorige bod, of pas. Het bieden begint bij 4 (7 bij Batak met partners) en loopt op tot 13. Heb je gepast, dan ben je eruit; passen alle anderen, dan moet de gever het spel nemen op 4.",
        "De hoogste bieder kiest de troefkleur en komt uit voor de eerste slag. Je mag pas met troef uitkomen als er al een troef is gespeeld, tenzij je alleen nog troeven hebt.",
        "Bekijk de kleur die is gevraagd en speel hoger dan de hoogste kaart van die kleur op tafel als je dat kunt. Heb je de kleur niet, dan moet je troeven en zo mogelijk overtroeven. Heb je geen van beide, dan speel je een willekeurige kaart.",
        "De hoogste troef wint de slag, of anders de hoogste kaart van de gevraagde kleur. Elke slag is 1 punt. De bieder die minstens zijn bod haalt, scoort alle slagen die hij heeft gehaald; wie tekortkomt, gaat down en verliest het bod. Alle anderen scoren hun slagen.",
        "Een spel duurt 3, 5 of 10 handen (standaard 5). Wie in totaal de meeste punten heeft, wint; bij gelijke stand bovenaan wordt er nog één hand gespeeld.",
      ],
      tips: [
        "Tel je slagen met je beste kleur als troef: azen, heren met een aas erbij, de hoogste troeven en een extra slag voor elke troef boven de vijf. Bied alleen wat je echt kunt tellen.",
        "Het bod winnen is veel waard: jij kiest de troef en komt uit. Maar een mislukt contract kost je het hele bod, dus laat bij een matige hand een ander het bod nemen en pak gewoon je slagen mee.",
        "Haal als bieder vroeg de troeven eruit: zodra er troef is gespeeld, speel je je hoogste troeven uit tot de anderen er geen meer hebben. Dan zijn je azen en je lange kleur veilig.",
        "Gebruik de verplichting om hoger te spelen: kom uit met een lage kaart en iedereen na jou met die kleur moet hoger, waardoor hun heren en vrouwen vroeg vallen.",
        "Let op wie niet hoger kan. Een speler die een lage kaart bijspeelt, laat zien dat hij niets hogers heeft in die kleur.",
        "Kort in een bijkleur? Zodra die op is, moet je troeven, waardoor lage troeven slagen worden.",
        "Aan het leren? Tik op Leer het me: Hops stelt een bod, de troefkleur of de te spelen kaart voor en legt in één zin uit waarom. Spellen met uitleg zijn oefening en tellen dus niet mee als winst.",
      ],
      faq: [
        ["Hoe speel je Batak?", "Vier spelers krijgen elk 13 kaarten en bieden hoeveel slagen ze gaan halen. De hoogste bieder kiest de troef en komt uit. Je moet kleur bekennen en de kaart op tafel overtreffen als je kunt, en troeven als je de kleur niet hebt. De bieder scoort zijn slagen als het bod gehaald is en verliest het bod als dat niet lukt; de anderen scoren hun slagen."],
        ["Wat is İhaleli Batak?", "İhaleli Batak is Batak met bieden, de populairste manier om te spelen in Turkije: spelers bieden op het recht om de troef te kiezen en iedereen speelt voor zichzelf. Op GameLake begint het bieden bij 4, het gebruikelijke minimum online."],
        ["Wat betekent batmak bij Batak?", "Een bieder die minder slagen haalt dan zijn bod “batar”: hij gaat down. Het bod wordt van zijn score afgetrokken, dus een mislukt bod van 6 kost 6 punten."],
        ["Moet je bij Batak een hogere kaart spelen?", "Ja. Heb je de gevraagde kleur, dan moet je hoger spelen dan de hoogste kaart van die kleur op tafel als je dat kunt. Heb je de kleur niet, dan moet je troeven, en zo mogelijk een hogere troef spelen dan er al in de slag ligt."],
        ["Wanneer mag je met troef uitkomen?", "Pas als er in een eerdere slag al een troef is gespeeld (de troef is gebroken), of als je alleen nog troeven hebt."],
        ["Wat is Eşli Batak?", "Batak met partners: jij en Hops, die tegenover je zit, tegen Shelly en Pip. Jullie slagen tellen samen, ook voor het contract, en het bieden begint bij 7."],
        ["Kan ik Batak online met vrienden spelen?", "Ja. Kies Online spelen, dan Speel tegen een vriend, kies 2, 3 of 4 spelers en stuur de link. De vijverfriends van Hops vullen lege plekken aan en de tafel controleert elk bod en elke kaart. Met Snel spelen vind je een andere speler."],
        ["Wat is de dagelijkse deal?", "Iedereen krijgt elke dag dezelfde deal voor één hand Batak met bieden. Par is wat Hops scoort als hij jouw plek speelt; haal minstens evenveel om hem te verslaan."],
      ],
    },
    farkle: {
      intro:
        "Speel Farkle gratis online in je browser, het klassieke dobbelspel waarbij je je geluk op de proef stelt, ook bekend als Zilch of 10.000. Gooi zes dobbelstenen, leg de stenen die punten opleveren apart en kies: nog een keer gooien voor meer punten, of je punten veiligstellen voordat een Farkle je hele beurt wegvaagt. Race tegen schildpad Hops en zijn vrienden naar 10.000, geef de telefoon door met 2 tot 4 spelers, of speel Farkle online met vrienden.",
      howTo: [
        "Kies Makkelijk, Gemiddeld of Moeilijk om tegen 1 tot 3 bots te spelen, of Vrienden om één apparaat door te geven met 2 tot 4 spelers. Kies het aantal spelers en druk op Start.",
        "Druk op Gooi om zes dobbelstenen te werpen en tik dan op de stenen die punten opleveren om ze apart te leggen: elke 1 is 100, elke 5 is 50 en drie gelijke is het aantal ogen × 100 (drie keer 1 is 1.000). Tik op één steen van een drietal en alle drie worden gekozen.",
        "Grotere combinaties leveren meer op: vier, vijf of zes gelijke zijn 1.000, 2.000 of 3.000; een straat 1–6, drie paren of vier gelijke met een paar zijn 1.500; twee drietallen zijn 2.500. Tik op ? naast het beurttotaal voor de volledige lijst.",
        "Druk daarna op Gooi om met de overgebleven stenen te gooien, of op Bewaar om de punten van deze beurt bij je score op te tellen. Een worp zonder scorende stenen is een Farkle en dan ben je de hele beurt kwijt. Scoren alle zes de stenen, dan heb je hot dice: je gooit alle zes opnieuw.",
        "De eerste speler die 10.000 haalt, zet de lat en alle anderen krijgen nog één laatste beurt om die te verslaan; de hoogste score wint. In de Dagelijkse puzzel krijgt iedereen dezelfde worpen: haal in 5 beurten zoveel mogelijk punten en versla Hops.",
      ],
      tips: [
        "Met 6 of 5 stenen kun je gerust doorgooien: de kans op een Farkle is maar zo’n 2% of 8%. Met 2 stenen is het 44% en met 1 steen 67%, dus bewaar je punten tenzij je beurt nog klein is.",
        "Je hoeft niet elke scorende steen te houden. Heb je een 1 en een 5, dan laat je door alleen de 1 te houden vijf stenen over om te gooien in plaats van vier. Dat is veiliger en levert gemiddeld meer op.",
        "Sta je bijna aan het eind achter? Neem dan grotere risico’s. Sta je ver voor? Bewaar dan kleinere beurten en laat de anderen achter je aan jagen.",
        "In de laatste ronde moet je de koploper verslaan, dus blijf gooien tot je erlangs bent: minder bewaren is hetzelfde als verliezen.",
        "Zet Leer het me aan en Hops vertelt je welke stenen je moet houden en of je moet gooien of bewaren, inclusief de kans op een Farkle.",
        "Liever de huisregel waarbij je eerste bewaarbeurt minstens 500 moet zijn? Zet 500 aan om op het bord te komen voordat je op Start drukt.",
        "Wil je online tegen vrienden spelen? Open Online spelen, kies Speel tegen een vriend, kies 2, 3 of 4 spelers en stuur de link. Hops kan lege plekken opvullen. De tafel gooit de dobbelstenen voor iedereen, dus vals spelen kan niet, en elke zet heeft een klok van 30 seconden.",
      ],
      faq: [
        ["Hoe speel je Farkle?", "Gooi zes dobbelstenen en leg minstens één scorende steen apart. Daarna gooi je met de rest verder om je beurt op te bouwen, of je bewaart de punten. Levert een worp niets op, dan is dat een Farkle en ben je de punten van die beurt kwijt. Wie als eerste 10.000 haalt, start een laatste ronde en de hoogste score wint."],
        ["Wat levert punten op in Farkle?", "Elke 1 is 100 en elke 5 is 50. Drie gelijke is het aantal ogen × 100, behalve drie keer 1: dat is 1.000. Vier, vijf en zes gelijke zijn 1.000, 2.000 en 3.000. Een straat 1–6, drie paren of vier gelijke met een paar zijn 1.500 en twee drietallen zijn 2.500. De scorende stenen moeten uit dezelfde worp komen."],
        ["Wat is een Farkle?", "Een worp waarin geen enkele steen punten oplevert: geen 1, geen 5, geen drie gelijke en geen combinatie van zes stenen. Je beurt is meteen voorbij en alle punten die je die beurt had verzameld, ben je kwijt."],
        ["Wat zijn hot dice?", "Als je in één beurt alle zes de stenen als scorende stenen apart hebt gelegd, pak je ze allemaal weer op en gooi je opnieuw met zes, met behoud van de punten die je al had. Je kunt doorgaan zolang je geen Farkle gooit."],
        ["Hoe groot is de kans op een Farkle?", "Dat hangt af van met hoeveel stenen je gooit: ongeveer 2,3% met 6 stenen, 7,7% met 5, 15,7% met 4, 27,8% met 3, 44,4% met 2 en 66,7% met 1."],
        ["Is Farkle hetzelfde als Zilch of 10.000?", "Ja, het zijn namen voor dezelfde familie van dobbelspellen, en de puntentelling verschilt per tafel een beetje. GameLake gebruikt de meest gangbare moderne puntentelling, met als doel als eerste 10.000 en een laatste ronde."],
        ["Hoe slim is Hops?", "Op Makkelijk speelt Hops op gevoel en bewaart bij ruwe grenzen. Op Gemiddeld houdt Hops elke scorende steen en bewaart wanneer de gemiddelde punten daarom vragen. Op Moeilijk speelt Hops voor de winst: soms houdt Hops minder stenen om er meer te kunnen gooien, en het bewaren hangt af van de overgebleven stenen en ieders score."],
        ["Kan ik Farkle online met vrienden spelen?", "Ja. Kies Online spelen, dan Speel tegen een vriend, kies 2 tot 4 spelers en stuur de link. Je vrienden tikken erop en doen mee vanaf elke telefoon of computer, zonder app en zonder account. Met Snel spelen vind je juist een tegenstander."],
        ["Is Farkle gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account. Je spel wordt bewaard als je tussendoor weggaat."],
      ],
    },
    shutthebox: {
      intro:
        "Speel Shut the Box gratis online in je browser: gooi met twee dobbelstenen en klap tegels om die samen precies de worp vormen, tot er niets meer past. De tegels die open blijven zijn je score, dus lager is beter, en sluit je alle tegels, dan win je meteen. Speel een solo-ronde, neem het op tegen Hops en zijn vrienden, geef de telefoon door, speel online of probeer de Dagelijkse dobbelstenen van vandaag.",
      howTo: [
        "Gooi de dobbelstenen. Zolang een van de tegels 7 of hoger nog open ligt, gooi je met twee dobbelstenen. Zijn die allemaal dicht, dan mag je kiezen tussen één of twee dobbelstenen.",
        "Tik op open tegels die samen precies de worp vormen, met zoveel tegels als je wilt (een 9 kan 9, 8+1, 5+4 of 6+2+1 zijn).",
        "Gooi opnieuw en blijf tegels sluiten. Past er geen enkele combinatie van open tegels bij je worp, dan is je ronde voorbij.",
        "Je score is de som van de tegels die nog open zijn. Iedereen speelt één ronde en de laagste score wint.",
        "Sluit je alle tegels, dan sluit je de box: score 0 en meteen gewonnen. De lange box heeft tegels van 1 tot 12 voor een moeilijker spel.",
      ],
      tips: [
        "Sluit eerst de hoge tegels. Een 9 of een 8 sluit je alleen met een hoge worp, terwijl lage tegels op veel manieren te combineren zijn.",
        "Heb je bij een worp de keuze, houd je open tegels dan goed verspreid, zodat meer van je volgende worpen nog passen.",
        "Liggen de 7, 8 en 9 eenmaal dicht, gooi dan met één dobbelsteen zodra je open tegels allemaal 6 of lager zijn: kleine totalen passen veel vaker.",
        "Tel wat er over is: een ronde die eindigt op 4 is beter dan een die eindigt op 12. Ook als je de box niet kunt sluiten, telt dus elke tegel.",
        "Kom je er niet uit? Tik op Leer het me: Hops laat de beste tegels voor je worp zien en vertelt hoe vaak je volgende worp nog past.",
      ],
      faq: [
        ["Hoe speel je Shut the Box?", "Gooi met twee dobbelstenen en sluit open tegels die samen het totaal vormen, met één tegel of meerdere. Blijf gooien tot er niets meer past. De tegels die open blijven zijn je score en de laagste score wint."],
        ["Wanneer mag je met één dobbelsteen gooien?", "Op GameLake mag je met één dobbelsteen gooien zodra de 7, 8 en 9 allemaal dicht zijn (en in de lange box ook de tegels erboven). Daarvoor gooi je altijd met twee."],
        ["Wat betekent de box sluiten?", "Dat je alle tegels hebt gesloten. Je score is dan 0 en je wint meteen, wat de anderen ook scoren."],
        ["Wat is de beste strategie?", "Sluit de hoogste tegels die je kunt, houd een mix van getallen open en schakel over op één dobbelsteen zodra er alleen nog kleine tegels over zijn. Leer het me laat de beste zet bij elke worp zien."],
        ["Kan ik Shut the Box met vrienden spelen?", "Ja. Geef de telefoon door met 2 tot 4 spelers op één scherm, of kies Online en stuur een link. Je kunt ook tegen Hops en zijn vrienden spelen, of een solo-ronde doen."],
      ],
    },
    morris: {
      intro:
        "Speel Molenspel gratis online in je browser, een van de oudste bordspellen ter wereld. Plaats je negen stukken, schuif ze langs de lijnen en zet er drie op een rij voor een molen, zodat je een stuk van de tegenstander mag afpakken. Druk op Spelen om een tegenstander te vinden, speel met een vriend op hetzelfde apparaat of stuur je code om online te spelen.",
      howTo: [
        "Het bord heeft 24 punten op drie in elkaar liggende vierkanten, verbonden door vier lijnen. Jij speelt wit en begint; elke kant heeft 9 stukken.",
        "Eerst zet je om en om één stuk op een leeg punt, tot alle 18 stukken op het bord staan.",
        "Daarna schuif je om en om een van je stukken langs een lijn naar het volgende lege punt.",
        "Drie van je stukken op een rij langs een lijn vormen een molen: tik op een stuk van de tegenstander om het weg te nemen. Stukken in een molen zijn veilig, tenzij alle stukken in een molen staan.",
        "Heeft een kant nog maar drie stukken, dan mag die vliegen naar elk leeg punt (zet Springen uit op het beginscherm). Je wint zodra de tegenstander nog maar twee stukken heeft of niet meer kan zetten.",
      ],
      tips: [
        "Neem tijdens het plaatsen de punten waar lijnen kruisen (het midden van de zijden): die hebben vier buren, hoeken maar twee.",
        "Haast je niet om tijdens het plaatsen een molen te maken. Een stuk dat twee op een rij van Hops blokkeert, is vaak meer waard.",
        "Bouw een dubbele molen: een stuk dat heen en weer kan schuiven tussen twee molens pakt elke zet een stuk af.",
        "Zorg dat je stukken kunnen bewegen. Wie niet meer kan zetten verliest, ook met nog veel stukken op het bord.",
        "Kom je er niet uit? Tik op Leer het me: Hops laat een goede zet zien en legt uit waarom, zoals een molen blokkeren of er een openen voor de volgende beurt.",
      ],
      faq: [
        ["Hoe win je bij Molenspel?", "Laat de tegenstander achter met nog maar twee stukken, of met geen enkele zet meer. Elke molen die je sluit pakt een van hun stukken af."],
        ["Wat is een molen?", "Drie stukken van dezelfde kleur op een rij langs één lijn. Sluit je een molen, dan neem je een stuk van de tegenstander weg, maar geen stuk uit een molen, tenzij ze allemaal in een molen staan."],
        ["Wat is vliegen?", "Heeft een kant nog maar drie stukken, dan mag die een stuk naar elk leeg punt zetten in plaats van langs een lijn. Zet Springen uit op het beginscherm om zonder vliegen te spelen."],
        ["Kan een potje op remise eindigen?", "Ja. Een stelling die drie keer voorkomt, of 50 zetten achter elkaar zonder molen, is remise."],
        ["Kan ik Molenspel met een vriend spelen?", "Ja. Kies Zelfde apparaat om op één telefoon of computer te spelen, of stuur je code vanaf het beginscherm om online te spelen."],
      ],
    },
    truco: {
      intro:
        "Truco is een gratis kaartspel vol bluf uit Argentinië en Uruguay, dat je online in je browser speelt. Elke ronde krijg je drie kaarten uit het Spaanse kaartspel: win twee van de drie slagen, roep Envido voor punten op je beste paar van één kleur en roep Truco om de ronde meer waard te maken. Speel tegen Hops op Makkelijk, Gemiddeld of Moeilijk, of online tegen een vriend.",
      howTo: [
        "Truco wordt gespeeld met het Spaanse kaartspel van 40 kaarten: zwaarden, knotsen, munten en bekers, genummerd van 1 tot 7 en van 10 tot 12. Jullie krijgen allebei drie kaarten.",
        "De kaarten hebben een eigen rangorde. Van hoog naar laag: de 1 van zwaarden, de 1 van knotsen, de 7 van zwaarden, de 7 van munten, alle 3en, alle 2en, de 1en van munten en bekers, de 12en, 11en, 10en, de andere 7en, de 6en, 5en en 4en.",
        "Per slag speelt ieder één kaart; de hoogste kaart wint de slag. Win twee van de drie slagen en je wint de ronde. Kaarten van gelijke sterkte zijn gelijk (parda); dan beslist de volgende slag.",
        "In de eerste slag mag je, voordat je een kaart speelt, Envido roepen: de hoogste envido scoort. Je envido is 20 plus je twee beste kaarten van één kleur (10, 11 en 12 tellen als 0), of je hoogste kaart als je geen twee kaarten van dezelfde kleur hebt.",
        "Als je aan de beurt bent, mag je Truco roepen: de ronde is dan 2 punten waard. De tegenstander antwoordt met Quiero (accepteren), No quiero (jij scoort 1 punt en de ronde is voorbij) of verhoogt naar Retruco (3); jij mag dan verhogen naar Vale cuatro (4). Wie als eerste het doel haalt, 15 of 30 punten, wint.",
      ],
      tips: [
        "Tel je envido meteen na het delen: vanaf 27 is roepen de moeite waard, vanaf 30 is het sterk.",
        "Envido gaat voor: als er in de eerste slag Truco wordt geroepen, mag je nog steeds met Envido antwoorden en wacht de Truco even.",
        "Begin de eerste slag met een middelhoge kaart. Je hoogste kaart bewaren voor de tweede slag levert vaak de ronde op.",
        "Een No quiero kost alleen wat de ronde waard was vóór de oproep, dus weiger een flinke verhoging als je kaarten zwak zijn.",
        "Kom je er niet uit? Tik op Leer het me: Hops kiest een kaart of een oproep voor je en legt uit waarom.",
      ],
      faq: [
        ["Welke kaart is de hoogste in Truco?", "De 1 van zwaarden (ancho de espadas), daarna de 1 van knotsen, de 7 van zwaarden en de 7 van munten. Daarna komen alle 3en en alle 2en."],
        ["Hoe wordt envido geteld?", "Twee kaarten van dezelfde kleur zijn samen 20 plus hun nummers, waarbij 10, 11 en 12 voor nul tellen. Het maximum is dus 33 (de 7 en de 6 van één kleur). Heb je geen twee kaarten van dezelfde kleur, dan is je envido je hoogste losse kaart."],
        ["Wat gebeurt er als een slag gelijkspel is?", "Bij een gelijkspel (parda) in de eerste slag beslist de tweede slag de ronde. Win je de eerste slag en is de tweede gelijk, dan win je de ronde. Is elke slag gelijk, dan wint de speler die de ronde opende."],
        ["Wat betekenen Quiero en No quiero?", "Quiero betekent dat je een oproep accepteert en hem uitspeelt. No quiero betekent dat je weigert: de roeper scoort wat de ronde of de envido waard was vóór de oproep, en bij een geweigerde Truco is de ronde meteen voorbij."],
        ["Kan ik Truco met een vriend spelen?", "Ja. Kies Online en stuur de link naar een vriend; de host kiest een spel tot 15 of tot 30 punten."],
      ],
    },
    yatzy: {
      intro:
        "Speel Yatzy gratis online in je browser, het klassieke dobbelspel met vijf dobbelstenen: gooi per beurt maximaal drie keer, houd de stenen die je wilt en vul de 13 vakjes van je scoreblad, van Enen tot Yatzy, vijf gelijke voor 50 punten. Versla schildpad Hops op Makkelijk, Gemiddeld of Moeilijk, geef de telefoon door met 2 tot 4 spelers, speel online met vrienden of probeer het Dagelijks spel, waarbij iedereen dezelfde worpen krijgt.",
      howTo: [
        "Kies Makkelijk, Gemiddeld of Moeilijk om tegen 1 tot 3 bots te spelen, of Vrienden om één apparaat door te geven aan 2 tot 4 spelers. Kies het aantal spelers, het scoreblad (Klassiek of Scandinavisch) en tik op Start.",
        "Tik op Gooi om vijf dobbelstenen te werpen. Tik op de dobbelstenen die je wilt houden (ze komen omhoog en tonen Houden) en gooi de rest opnieuw. Je mag maximaal drie keer gooien per beurt; de stipjes op de Gooi-knop laten zien hoeveel worpen je nog hebt.",
        "Na elke worp laten de open vakjes op je blad zien wat de dobbelstenen daar zouden opleveren. Tik op een vakje om te scoren. Elk vakje gebruik je precies één keer, dus soms moet je een 0 invullen: tik er twee keer op om het door te strepen.",
        "Bovenste deel: Enen tot Zessen tellen de stenen met dat getal. Haal je daar 63 of meer (drie van elk), dan krijg je een bonus van 35 punten. Onderste deel: Drie gelijke en Vier gelijke (alle vijf de stenen opgeteld), Full house 25, Kleine straat (vier op een rij) 30, Grote straat (vijf op een rij) 40, Yatzy 50 en Chance (elke worp, alle stenen opgeteld).",
        "Elke extra Yatzy na een 50 is +100 waard en werkt als joker. Als alle 13 vakjes vol zijn, wint de hoogste score. De tabbladen bovenaan tonen ieders totaal; tik op een tabblad om het blad van die speler te zien.",
      ],
      tips: [
        "Mik op drie van elk getal in het bovenste deel: dat is precies 63 en levert de bonus op. Vier vijven of zessen bovenaan maken een zwak vakje elders goed.",
        "Jaag niet op straten vanaf een paar: houd runs als 3-4-5 of 2-3-4-5, maar heb je een paar en drie losse stenen, dan is het paar meestal de betere keuze.",
        "Gebruik Chance als vangnet voor een hoge worp die nergens anders past, niet vroeg in het spel voor een laag totaal.",
        "Gaat een beurt slecht, streep dan een vakje door dat je weinig oplevert, zoals Enen of laat in het spel Yatzy, in plaats van een vakje dat gemiddeld goed scoort.",
        "Een Grote straat is 40 waard en een Full house 25, welke getallen het ook zijn: noteer ze meteen als je ze gooit.",
        "Zet Leer het me aan en Hops vertelt welke stenen je moet houden of welk vakje je moet invullen, met een reden in één regel. Hops op Moeilijk speelt op basis van verwachte waarde en is een pittige tegenstander.",
        "Liever de Scandinavische regels? Kies dat scoreblad vóór Start: er komen Eén paar en Twee paar bij, alleen de bijpassende stenen tellen, de straten zijn 1-2-3-4-5 (15) en 2-3-4-5-6 (20) en de bonus is 50.",
      ],
      faq: [
        ["Hoe speel je Yatzy?", "Op jouw beurt gooi je vijf dobbelstenen maximaal drie keer en houd je tussen de worpen de stenen die je wilt. Daarna noteer je het resultaat in één van de 13 vakjes op je blad. Elk vakje gebruik je één keer, dus na 13 beurten is het blad vol en wint de hoogste score."],
        ["Hoe werkt de puntentelling bij Yatzy?", "Enen tot Zessen tellen de stenen met dat getal, met een bonus van 35 bij 63 of meer. Drie gelijke en Vier gelijke tellen alle vijf de stenen, Full house is 25, Kleine straat 30, Grote straat 40, Yatzy (vijf gelijke) 50 en Chance telt alle vijf de stenen."],
        ["Wat is de Yatzy-bonus?", "Als je Enen tot Zessen samen 63 of meer opleveren, krijg je 35 extra punten (50 bij Scandinavische Yatzy). 63 is drie van elk getal, dus met minstens drie gelijke in elk bovenste vakje haal je het."],
        ["Wat gebeurt er als je een tweede Yatzy gooit?", "Staat er al 50 in je Yatzy-vakje, dan is elke extra Yatzy +100 waard. Het is ook een joker: hij moet in het bijbehorende vakje bovenaan als dat nog leeg is; anders mag hij in elk vakje onderaan, waar Full house en de straten de volle waarde krijgen."],
        ["Is Yatzy hetzelfde als Yahtzee?", "Het is hetzelfde spel met vijf dobbelstenen onder een andere naam. Yatzy is de gangbare naam; het klassieke blad hier heeft de bekende 13 vakjes en het Scandinavische blad volgt de Noordse regels met paren en vaste straten."],
        ["Hoe groot is de kans op een Yatzy?", "Met drie worpen en steeds het meest voorkomende getal houden, eindigt zo’n 4,6% van de beurten met vijf gelijke. Met één worp van vijf dobbelstenen is het maar 6 op 7.776, ongeveer 0,08%."],
        ["Wat is de hoogst mogelijke score?", "Zonder extra Yatzy’s is dat 375 op het klassieke blad en 374 op het Scandinavische blad. Met +100 voor elke extra Yatzy kan de klassieke score veel hoger uitvallen."],
        ["Hoe slim is Hops?", "Op Makkelijk houdt Hops het getal dat het vaakst voorkomt en kiest het vakje met de meeste punten. Op Gemiddeld kijkt Hops één worp vooruit. Op Moeilijk berekent Hops de verwachte waarde van elke manier om stenen te houden over de resterende worpen, inclusief de bonus bovenaan, en haalt gemiddeld ongeveer 250."],
        ["Kan ik online Yatzy spelen met vrienden?", "Ja. Kies Online spelen en dan Speel tegen een vriend, kies 2 tot 4 spelers en stuur de link. De tafel gooit de dobbelstenen voor iedereen, dus vals spelen kan niet, en Hops vult lege plekken op. Met Snel spelen vind je juist een tegenstander."],
      ],
    },
    okey: {
      intro:
        "Speel Okey gratis online in je browser, het Turkse steenspel dat in elk café op tafel komt: 106 stenen en vier spelers. Je speelt met Hops de schildpad en zijn vijvervrienden Pip en Shelly. Pak een steen, gooi een steen weg en leg als eerste al je 14 stenen in reeksen en groepen, of in zeven paren. De okey is een joker en de indicator laat zien welke steen dat is. Kies Makkelijk, Gemiddeld of Moeilijk, of speel Okey online met vrienden, met maximaal vier mensen aan tafel.",
      howTo: [
        "Er zijn 106 stenen: de cijfers 1 tot en met 13 in rood, geel, blauw en zwart, van elk twee, plus twee valse jokers. Na het delen ligt er één steen open als indicator.",
        "De okey is de steen die één hoger is dan de indicator, in dezelfde kleur (na 13 komt 1). Beide okeys zijn jokers en kunnen voor elke steen staan. De valse jokers staan voor het cijfer en de kleur van de okey zelf. In het midden van de tafel zie je de okey met een gouden randje.",
        "De startspeler krijgt 15 stenen en gooit er één weg, de anderen hebben er 14. Er wordt naar rechts gespeeld. Als je aan de beurt bent, pak je de bovenste steen van de stapel in het midden of de steen die de speler links van je net heeft weggegooid. Daarna gooi je een steen weg in jouw hoek.",
        "Rangschik je plankje. Een reeks is 3 of meer stenen van één kleur op volgorde (1 mag na 13, zoals 12-13-1). Een groep is 3 of 4 stenen met hetzelfde cijfer in verschillende kleuren. Sleep stenen om ze te verplaatsen, of tik op Reeksen, Groepen of Paren om te sorteren.",
        "Vormen je 14 stenen sets, of zeven paren? Tik dan op Klaar: je 15e steen gaat in het midden en de ronde is van jou. Alle anderen verliezen 2 punten, 4 als je uitgaat met het weggooien van de okey of met zeven paren, en 8 als je allebei doet.",
        "Heb je in je eerste beurt de tweeling van de indicator in handen? Tik dan op Toon en alle anderen verliezen 1 punt. Iedereen begint met 20 punten (10 in een kort spel). Wie 0 bereikt, beëindigt het spel en de hoogste score wint.",
      ],
      tips: [
        "Zoek eerst de okey: kijk naar de indicator, tel één op in dezelfde kleur en bewaar beide okeys. Als je er een weggooit, geef je de speler rechts van je gratis een joker.",
        "Houd paren vast die aan beide kanten kunnen groeien (een rode 5-6 wacht op een 4 of een 7) en liever geen gaten (een rode 5-7 heeft precies de 6 nodig).",
        "Let op de steen van je linkerbuur: als je die pakt, ziet iedereen wat je verzamelt. Pak hem dus alleen als hij een set afmaakt of een sterk paar vormt.",
        "Voed de speler rechts van je niet. Heeft die eerder een blauwe 8 gepakt, denk dan twee keer na voordat je een blauwe 7, een blauwe 9 of nog een 8 weggooit.",
        "Tel wat er al weg is. Als beide exemplaren van een steen in de hoeken liggen, is elke set die erop wacht kansloos. Breek die dus als eerste af.",
        "Heb je al vroeg vijf of meer paren? Dan is voor zeven paren gaan vaak sneller, en het kost iedereen 4 punten.",
        "Bewaar de okey voor het einde: uitgaan met het weggooien van de okey verdubbelt je winst.",
        "Aan het leren? Druk op Leer het me: Hops wijst de steen aan die je kunt pakken of weggooien, of vertelt dat je kunt uitgaan, en legt in één regel uit waarom.",
      ],
      faq: [
        ["Hoe speel je Okey?", "Vier spelers krijgen elk 14 stenen en de startspeler 15. Je pakt om de beurt een steen uit het midden of de steen die je linkerbuur net heeft weggegooid, en gooit dan zelf een steen weg. Wie als eerste 14 stenen in reeksen en groepen of in zeven paren kan leggen, legt de 15e steen in het midden en wint de ronde."],
        ["Wat is de okey-steen?", "De okey is de steen die één hoger is dan de open indicator, in dezelfde kleur. Na 13 komt 1. Beide exemplaren zijn jokers. De twee valse jokers (sahte okey) nemen het cijfer en de kleur van de okey over."],
        ["Mogen 13 en 1 samen in een reeks?", "Ja. De 1 mag na de 13, dus 11-12-13-1 is een reeks. Je mag alleen niet om de hoek heen: 13-1-2 is geen reeks."],
        ["Hoe werkt de puntentelling bij Okey?", "In het klassieke puntenspel begint iedereen met 20 punten. Als iemand uitgaat, verliest elke andere speler 2 punten. Uitgaan met het weggooien van de okey, of met zeven paren, kost iedereen 4 punten, en allebei tegelijk 8. Als je in je eerste beurt de tweeling van de indicator toont, verliezen alle anderen 1 punt. Als een speler 0 bereikt, wint de hoogste score."],
        ["Wat betekent de indicator tonen?", "Als je het andere exemplaar van de open indicator hebt, mag je die in je eerste beurt tonen en verliezen alle anderen 1 punt. Na je eerste beurt is het te laat."],
        ["Wat gebeurt er als de stapel in het midden op is?", "Als niemand uitgaat voordat de laatste steen is gepakt en weggegooid, eindigt de ronde zonder winnaar en verliest niemand punten."],
        ["Kan ik Okey online met vrienden spelen?", "Ja. Kies Online, dan Speel tegen een vriend, kies 2, 3 of 4 spelers en stuur de link. De vijvervrienden van Hops nemen de lege plekken in, zodat er altijd vier plankjes zijn. Met Snel spelen vind je een andere speler."],
        ["Is dit 101 Okey?", "Nee. Dit is gewone Okey, waarbij je uitgaat met een complete hand. 101 Okey, waarbij je opent met sets ter waarde van 101 punten, is een ander spel."],
      ],
    },
    okey101: {
      intro:
        "Speel 101 Okey gratis online, het Turkse stenenspel waarbij je je hand op tafel opent: 106 stenen, vier spelers en een race om alles kwijt te raken. Je speelt met Hops de schildpad en zijn vrienden Pip en Shelly, alleen of als koppel (eşli), en na de laatste ronde wint het laagste totaal. Open met reeksen en groepen van 101 punten, of vijf paren, en leg daarna aan op tafel tot je rek leeg is. Kies Makkelijk, Gemiddeld of Moeilijk, of speel online met vrienden, tot vier aan een tafel.",
      howTo: [
        "Er zijn 106 stenen: 1 tot en met 13 in rood, geel, blauw en zwart, twee van elk, plus twee nepjokers. Eén steen wordt open gelegd als aanwijzer; de volgende in zijn kleur is de okey, en beide okeys zijn jokers. De nepjokers tellen als de okey-steen zelf.",
        "Wie begint krijgt 22 stenen en speelt zonder te pakken; de rest heeft er 21. In je beurt pak je uit het midden, of neem je de steen die de speler links van je net weggooide, maar alleen als je hem die beurt op tafel legt.",
        "Combinaties zijn reeksen (minstens drie stenen van één kleur op volgorde; de 1 telt alleen laag, dus 12-13-1 telt niet), groepen (drie of vier van hetzelfde getal in verschillende kleuren) en paren (twee dezelfde stenen).",
        "Om te openen leg je in één beurt reeksen en groepen van samen 101 of meer (tel de getallen op; een joker telt als de steen die hij vervangt), of vijf paren. Tik stenen aan, tik Leggen om elke combinatie in je bakje te zetten en tik Openen als het 101 toont.",
        "Na het openen mag je meer combinaties van jouw soort leggen en stenen aanleggen bij elke reeks of groep op tafel: tik een steen, dan de oplichtende combinatie. Bij paren legt niemand aan, en een joker op tafel blijft liggen.",
        "Elke beurt eindigt met één weggegooide steen. Een joker weggooien, of een steen die op tafel past, kost 101 punten. Leg alles op één na en gooi de laatste weg om de ronde te winnen: −101 voor jou, de rest telt wat ze nog hebben (202 wie niet opende). Uitgaan met de okey of na een opening met paren telt dubbel; alles in één beurt (elden) is −202.",
      ],
      tips: [
        "Tel voor je opent: de knop Combi's legt je beste reeksen en groepen klaar, zo zie je hoeveel er nog aan 101 ontbreekt.",
        "Hoge stenen openen sneller: een groep van 13'en is alleen al 39 waard. Maar hoge stenen die je overhoudt kosten het meest als iemand uitgaat.",
        "Bewaar de okey voor je opening: hij maakt van twee halve reeksen één, en een joker die in je hand blijft kost 101.",
        "Kijk voor je weggooit naar de tafel: een steen die bij een reeks of groep past is een fout van 101 punten. Het spel waarschuwt en vraagt het nog eens.",
        "Let op de steen links van je. Je mag hem alleen pakken als je hem meteen gebruikt, het best als hij je opening rond maakt.",
        "Openen met paren is een gok: ga je uit, dan betaalt iedereen dubbel, maar wat in jouw hand blijft telt ook dubbel.",
        "Als koppel help je je team: gooi de tegenstander rechts van je niet toe wat zijn combinaties nodig hebben.",
        "Aan het leren? Tik Leer het me: Hops wijst de steen om te pakken, de combinatie om te leggen of de steen om weg te gooien aan, en vult je bakje als je kunt openen.",
      ],
      faq: [
        ["Hoe speel je 101 Okey?", "Iedereen heeft 21 stenen (wie begint 22). In je beurt pak je, leg je combinaties als je kunt en gooi je een steen weg. Je opent door in één beurt reeksen en groepen van minstens 101 punten, of vijf paren, te leggen; daarna mag je aanleggen op tafel. Wie alles legt behalve de steen die hij weggooit wint de ronde, en het laagste totaal wint het spel."],
        ["Hoeveel punten heb je nodig om te openen?", "101 punten uit reeksen en groepen die je in dezelfde beurt legt, geteld met het getal op elke steen; een joker telt als de steen die hij vervangt. Je kunt ook openen met vijf paren."],
        ["Hoe werkt de telling bij 101 Okey?", "De winnaar van de ronde schrijft −101. De rest schrijft de getallen die ze overhouden, of 202 als ze niet openden. Uitgaan met de okey of na een opening met paren verdubbelt de punten, beide tegelijk is vier keer. Een joker of een passende steen weggooien kost 101 strafpunten."],
        ["Wat gebeurt er als het midden op is?", "De ronde eindigt zonder winnaar: iedereen telt zijn stenen (dubbel na een opening met paren), en 202 wie niet opende."],
        ["Mogen 13 en 1 samen in een reeks?", "Nee. Bij 101 Okey telt de 1 alleen laag: 1-2-3 is een reeks, 12-13-1 niet."],
        ["Wat is 101 als koppel (eşli)?", "Jij en Pip spelen tegen Hops en Shelly, tegenover elkaar. Iedereen wordt gewoon geteld, de maat van de winnaar schrijft die ronde 0, en het koppel met het laagste totaal wint."],
        ["Kan ik 101 Okey online met vrienden spelen?", "Ja. Kies Online en dan Speel met een vriend, 2 tot 4 spelers, solo of als koppel en 3, 5 of 11 rondes, en stuur de link. Hops' vrienden spelen de lege plekken, dus er zijn altijd vier rekken."],
        ["Is dit hetzelfde als Okey?", "Nee. Bij gewoon Okey ga je uit door 14 stenen op je rek te ordenen. Bij 101 leg je je combinaties op tafel, heb je 101 punten nodig om te openen en tel je wat overblijft: het laagste totaal wint."],
      ],
    },
    golf: {
      intro:
        "Speel Golf patience gratis online in je browser: 35 kaarten liggen open in zeven kolommen en je ruimt ze op door kaarten op de stapel te leggen die één hoger of lager zijn, ongeacht de kleur. Het spel gaat over negen holes, net als echt golf: elke hole telt de kaarten die je overhoudt, dus hoe lager, hoe beter. Elke deal is hier met een solver gecontroleerd en is uit te spelen. Kies Makkelijk, Gemiddeld of Moeilijk, of speel de dagelijkse hole.",
      howTo: [
        "De onderste kaart van elke kolom ligt vrij. Leg hem op de stapel als hij één hoger of één lager is dan de bovenste kaart van de stapel: een 7 kan op een 6 of een 8. De kleur maakt niet uit.",
        "Tik op een vrije kaart om hem te verplaatsen, of sleep hem naar de stapel. Bij Makkelijk lichten de kaarten die passen op.",
        "Past er niets meer, tik dan op de voorraad om een nieuwe kaart op de stapel te draaien. De teller op de voorraad laat zien hoeveel kaarten er nog in zitten.",
        "Wat met de koning gebeurt, hangt af van het level: bij Makkelijk zijn koning en aas buren (vrouw–koning–aas–2), bij Gemiddeld mag een vrouw op een koning maar loopt de reeks niet rond, en bij Moeilijk mag er helemaal niets op een koning.",
        "De hole is afgelopen als de kolommen leeg zijn, of als de voorraad op is en er niets meer past. De kaarten die in de kolommen blijven liggen tellen mee; ruim je alles op, dan telt elke ongebruikte voorraadkaart als min één.",
        "Een ronde bestaat uit negen holes, elk met een par van 3, 4 of 5. Op je scorekaart krijgen birdies een cirkel en bogeys een vierkantje. Eindig je op of onder de par, dan win je de ronde.",
      ],
      tips: [
        "Passen er twee kaarten, kies dan die waarmee je de langste reeks start. Een 6 waarna je 5, 4, 3 kunt leggen is beter dan een 6 die nergens toe leidt.",
        "Begin met de hoge kolommen. In een kolom van vijf liggen vier kaarten die je nog niet kunt bereiken; korte kolommen zijn later zo klaar.",
        "Houd bij wat al weg is: van elke waarde zijn er vier kaarten. Liggen er al drie achten op de stapel, dan heeft een 7 of 9 die op een 8 wacht misschien een andere uitweg nodig.",
        "Ga zuinig om met de voorraad: zodra de kolommen leeg zijn, haalt elke voorraadkaart die je niet nodig had er nog een slag van je score af.",
        "Bij Moeilijk maakt een koning op de stapel een einde aan je reeks. Speel koningen dus uit als er toch niets anders past.",
        "Zit je vast? Druk op Leer het me: Hops vraagt de solver om de zet waarmee de tafel uitspeelbaar blijft, licht hem op en legt in één regel uit waarom.",
      ],
      faq: [
        ["Hoe speel je Golf patience?", "Leg de onderste kaart van een van de zeven kolommen op de stapel als hij één waarde hoger of lager is dan de bovenste kaart van de stapel, ongeacht de kleur. Past er niets, draai dan een nieuwe kaart van de voorraad. Ruim alle 35 kaarten op voor de beste score op de hole."],
        ["Hoe werkt de score bij Golf patience?", "Net als bij golf geldt: hoe lager, hoe beter. Een hole telt de kaarten die in de kolommen blijven liggen; ruim je alles op, dan telt elke ongebruikte voorraadkaart als min één. Een ronde bestaat uit negen holes, elk met een par van 3, 4 of 5."],
        ["Mag je bij Golf patience een koning op een aas leggen?", "Bij Makkelijk wel: koning en aas zijn buren, dus koning op aas en aas op koning passen allebei. Bij Gemiddeld niet, maar daar mag wel een vrouw op een koning. Bij Moeilijk mag er helemaal niets op een koning, de strengste traditionele regel."],
        ["Kun je elk spel Golf patience winnen?", "Nee. Met de strenge regels is minder dan de helft van alle willekeurige deals uit te spelen. Elke deal op GameLake is met een solver gecontroleerd volgens de regels van het level, dus elke deal is uit te spelen."],
        ["Wat is de dagelijkse hole?", "Iedereen krijgt elke dag dezelfde deal, gespeeld met de regels van Gemiddeld en een eigen par. Speel hem uit om je dagelijkse reeks te behouden en vergelijk je score met vrienden."],
        ["Is Golf patience gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    tripeaks: {
      intro:
        "Speel TriPeaks patience gratis online in je browser: 28 kaarten vormen drie overlappende pieken. Die maak je leeg door kaarten op de aflegstapel te leggen die één hoger of lager zijn dan de bovenste kaart, welke soort het ook is. Lange series leveren steeds meer punten op en elke piek geeft een bonus. Elke deal is gecontroleerd door een solver en is te winnen. Kies Makkelijk, Gemiddeld of Moeilijk, of speel de dagelijkse deal.",
      howTo: [
        "De onderste rij van tien kaarten ligt open. Een kaart mag je spelen als er niets op ligt: tik erop of sleep hem naar de aflegstapel.",
        "De kaart moet één hoger of één lager zijn dan de bovenste kaart van de stapel: een 9 past op een 8 of een 10. De soort maakt niet uit. Bij Makkelijk en Gemiddeld zijn Heer en Aas buren (V–H–A–2), bij Moeilijk niet.",
        "Een kaart die met de rug naar boven ligt, draait om zodra beide kaarten die erop lagen weg zijn.",
        "Past er niets meer, tik dan op de voorraad om een nieuwe kaart op de aflegstapel te draaien. Het getal op de voorraad laat zien hoeveel kaarten er nog in zitten.",
        "Elke kaart in een serie is 10 punten meer waard dan de vorige, dus lange series scoren groot. Een kaart uit de voorraad trekken start een nieuwe serie. Elke piek geeft een bonus en ongebruikte voorraadkaarten tellen mee als je wint.",
        "Maak alle drie de pieken leeg om te winnen. Is de voorraad op en past er niets meer, maak dan een paar zetten ongedaan of probeer de deal opnieuw.",
      ],
      tips: [
        "Speel eerst de kaarten waarmee je gesloten kaarten omdraait: elke nieuwe kaart is een nieuwe kans om je serie voort te zetten.",
        "Kijk voordat je een serie begint naar de langste route: 7, 8, 9, 10 levert veel meer op dan stoppen bij de 8.",
        "Passen er twee kaarten, bewaar dan degene die later de beste brug vormt, zeker als het de laatste kaart van die waarde op tafel is.",
        "Werk aan alle drie de pieken. Een piek die je negeert, houdt zijn gesloten kaarten tot het einde op slot.",
        "Trek alleen een kaart als er niets bruikbaars past: elke voorraadkaart die je niet nodig hebt, is punten waard als je wint.",
        "Zit je vast? Druk op Leer het me: Hops vraagt de solver om een zet waarmee de deal winbaar blijft, licht die uit en legt in één regel uit waarom, zonder een gesloten kaart te verklappen.",
      ],
      faq: [
        ["Hoe speel je TriPeaks patience?", "Leg een open kaart waar niets op ligt op de aflegstapel als hij één hoger of lager is dan de bovenste kaart, welke soort het ook is. Kaarten draaien om zodra ze vrijkomen. Past er niets meer, draai dan een kaart uit de voorraad. Maak alle drie de pieken leeg om te winnen."],
        ["Mag een Heer op een Aas bij TriPeaks?", "Bij Makkelijk en Gemiddeld wel: de waarden lopen rond, dus een Heer past op een Aas of een Vrouw, en een Aas op een Heer of een 2. Bij Moeilijk lopen ze niet rond."],
        ["Hoe werkt de score bij TriPeaks?", "Elke kaart in een serie levert 10 punten meer op dan de vorige (10, 20, 30…), dus lange series lonen. Een kaart uit de voorraad trekken start een nieuwe serie. Elke piek geeft 150 bonus, de laatste 500, en elke voorraadkaart die je overhoudt als je wint voegt 25 toe. Snel klaar geeft extra bonus. Gemiddeld en de dagelijkse deal verdubbelen het totaal, Moeilijk verdrievoudigt het."],
        ["Kun je elke TriPeaks-deal winnen?", "Niet elke willekeurige deal, maar de meeste wel als je weet waar elke kaart ligt. Elke deal op GameLake is door een solver gecontroleerd met de regels van het level, dus je kunt ze allemaal winnen."],
        ["Wat is de dagelijkse TriPeaks?", "Iedereen krijgt elke dag dezelfde deal, gespeeld met de regels van Gemiddeld. Maak hem leeg om je dagreeks vol te houden en vergelijk je score met vrienden."],
        ["Is TriPeaks patience gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    backgammon: {
      intro:
        "Speel backgammon gratis online in je browser, op een houten bord. Gooi de dobbelstenen, race met je 15 stenen over het bord, sla de losse stenen van je tegenstander en speel als eerste al je stenen uit. Speel een match tot 1, 3 of 5 punten tegen Hops de schildpad op Makkelijk, Gemiddeld of Moeilijk, met of zonder dubbelkubus. Of speel tegen een vriend op hetzelfde scherm of online.",
      howTo: [
        "Jij speelt met de groene stenen en beweegt ze naar je thuisbord rechtsonder, van punt 24 naar punt 1. Hops speelt met de houten stenen de andere kant op.",
        "Om te beginnen gooit elke speler met één dobbelsteen. De hoogste worp mag beginnen en speelt beide getallen. Daarna worden je dobbelstenen aan het begin van elke beurt automatisch voor je gegooid.",
        "Tik op een steen en dan op een oplichtend punt, of sleep de steen erheen. Elke dobbelsteen verplaatst één steen zoveel punten, en met beide dobbelstenen mag je dezelfde steen verplaatsen. Bij een dubbele worp speel je het getal vier keer. Je moet beide dobbelstenen gebruiken als dat kan, en als je er maar één kunt spelen, moet dat de hoogste zijn.",
        "Je mag landen op een leeg punt, op je eigen stenen of op één enkele steen van de tegenstander (een blot). Land je op een blot, dan sla je die steen: hij gaat naar de bar en moet via het thuisbord van de tegenstander terugkomen voordat die speler iets anders mag verzetten. Op een punt met twee of meer stenen kun je niet landen.",
        "Met Ongedaan maken neem je een zet terug. Tik op Klaar als je beurt af is. Staan al je stenen in je thuisbord, dan speel je ze uit naar de bak rechts. Wie als eerste alle 15 stenen heeft uitgespeeld, wint het spel.",
        "Een gewone winst levert 1 punt op, een gammon (de verliezer heeft nog geen enkele steen uitgespeeld) 2 punten en een backgammon (de verliezer heeft nog een steen op de bar of in het thuisbord van de winnaar) 3 punten. Met de dubbelkubus mag je vóór je gooit verdubbelen: je tegenstander accepteert en speelt door voor het dubbele, of past en verliest het spel voor de huidige waarde.",
      ],
      tips: [
        "Maak punten, vooral je 5-punt, 4-punt en barpunt (7). Twee stenen bij elkaar kunnen niet geslagen worden en ze versperren Hops de weg naar huis.",
        "Laat zo min mogelijk blots staan binnen zes punten van de stenen van Hops: zo’n blot wordt in ongeveer één worp op de drie geslagen. Blots die verder weg staan, worden veel minder vaak geslagen.",
        "Bouw een prime. Zes punten op een rij sluiten een steen er helemaal achter op, en zelfs vier of vijf op een rij maken ontsnappen lastig.",
        "Haal je achterste stenen op tijd in beweging, of maak een anker op het 5-punt of 4-punt van Hops, zodat ze altijd een veilige plek hebben om te landen.",
        "Houd de pipcounts in de bak in de gaten. Loop je ver voor in de race? Stop met vechten en ren naar huis. Sta je achter? Houd je anker vast en wacht op een kans om te slaan.",
        "Sta je achter en dreig je een gammon te verliezen? Haal snel één steen van het bord: met één uitgespeelde steen verlies je niet dubbel.",
        "Verdubbel als je duidelijk voorstaat maar het spel nog niet gewonnen is. Accepteer een verdubbeling als je nog ongeveer een kwart van de spellen zou winnen.",
        "Zit je vast? Tik op Leer het me: Hops laat de beste zet voor jouw worp oplichten en legt hem in één regel uit. Ook vertelt hij je wanneer je moet verdubbelen, accepteren of passen. Partijen met coaching tellen als oefening.",
      ],
      faq: [
        ["Hoe speel je backgammon?", "Elke speler heeft 15 stenen en verplaatst ze met de worp van twee dobbelstenen naar zijn eigen thuisbord. Je kunt niet landen op een punt met twee of meer stenen van de tegenstander, en landen op een enkele steen stuurt die naar de bar. Staan al je stenen thuis, dan speel je ze uit. Wie als eerste alle 15 stenen uitspeelt, wint."],
        ["Hoe win je bij backgammon?", "Maak punten om je tegenstander te blokkeren, sla zijn blots als dat veilig is, laat zelf geen blots binnen bereik staan en race naar huis als je voorstaat in de pipcount. Een prime van meerdere punten op een rij kan de stenen van je tegenstander de rest van het spel gevangen houden."],
        ["Wat zijn een gammon en een backgammon?", "Speel je al je stenen uit voordat je tegenstander er een heeft uitgespeeld, dan win je een gammon, goed voor 2 punten. Heeft hij daarbij ook nog een steen op de bar of in jouw thuisbord, dan is het een backgammon, goed voor 3 punten. De dubbelkubus vermenigvuldigt deze punten."],
        ["Hoe werkt de dubbelkubus?", "Vóór het gooien mag de speler die de kubus mag gebruiken de inzet verdubbelen. De tegenstander accepteert en speelt door voor het dubbele aantal punten, waarna hij de kubus bezit (alleen hij mag daarna verdubbelen), of past en verliest het spel voor de huidige waarde. In een match wordt het spel direct nadat iemand binnen één punt van de winst komt het Crawford-spel genoemd. Dat wordt zonder verdubbelen gespeeld."],
        ["Wat gebeurt er als ik niet kan zetten?", "Kan geen enkele steen met jouw worp bewegen, dan gaat je beurt voorbij. Kun je maar één van de twee getallen spelen, dan speel je dat getal. Kun je het ene of het andere getal spelen maar niet allebei, dan moet je het hoogste spelen. Het spel toont alleen de zetten die volgens de regels mogen."],
        ["Wat betekenen de cijfers op het bord?", "Elk punt is genummerd vanaf jouw kant, van 1 tot 24, in de volgorde waarin jouw stenen reizen. De bak rechts toont de pipcount van elke speler: het totale aantal punten dat zijn stenen nog moeten afleggen."],
        ["Kan ik online backgammon spelen met een vriend?", "Ja. Kies Online en dan Speel tegen een vriend, en stuur de link door. Online spellen zijn een match tot 3 punten met de dubbelkubus, en de tafel gooit de dobbelstenen en controleert elke zet. Je hebt 60 seconden per beurt. Met Snel spelen vind je een andere speler, en komt er binnen 20 seconden niemand, dan neemt Hops de plek in."],
        ["Hoe sterk is Hops?", "Op Makkelijk speelt Hops slordig en maakt hij vaak fouten, wat fijn is voor beginners. Op Gemiddeld weegt hij elke mogelijke zet voor zijn worp af, en op Moeilijk kijkt hij ook hoe jij op elk daarvan kunt antwoorden."],
        ["Is backgammon gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    dotsandboxes: {
      intro:
        "Speel Kamertje verhuren gratis online in je browser tegen Hops de schildpad, of geef de telefoon door met 2 tot 4 spelers. Teken om de beurt lijntjes tussen stippen, sluit de vierde zijde van een vakje om het te pakken en ga meteen nog een keer. Kies een klein, gemiddeld of groot speelveld, of speel Kamertje verhuren online met vrienden: stuur een link en ze doen mee vanaf elke telefoon of computer.",
      howTo: [
        "Kies Makkelijk, Gemiddeld of Moeilijk om tegen Hops te spelen (bij 3 of 4 spelers doen zijn vrienden mee), of Vrienden om op één apparaat te spelen. Kies een speelveld van 3×3, 5×5 of 7×7 vakjes en druk op Start.",
        "Teken als je aan de beurt bent één lijn tussen twee stippen die naast elkaar liggen: tik op de ruimte ertussen, of sleep van de ene stip naar de volgende.",
        "Teken je de vierde zijde van een vakje, dan is het van jou: het vakje krijgt jouw kleur en je mag nog een lijn tekenen.",
        "Je beurt is voorbij zodra je een lijn tekent die geen vakje sluit. Geef je met een lijn een vakje de derde zijde, dan krijgt de volgende speler dat vakje cadeau.",
        "Zijn alle vakjes verdeeld, dan wint de speler met de meeste vakjes.",
      ],
      tips: [
        "Teken in het begin nooit de derde zijde van een vakje: de volgende speler pakt het gewoon af.",
        "Vroeg of laat geeft elke lijn vakjes weg. Geef dan eerst de kleinste keten weg.",
        "Geef een keten van twee vakjes weg met de middelste lijn, zodat je ze niet teruggekaatst krijgt.",
        "De double-cross: als je tegenstander een lange keten opent, pak je alle vakjes behalve de laatste twee en laat je die twee achter met één lijn ertussen. Je tegenstander pakt ze, maar moet daarna de volgende keten voor jou openen.",
        "Lange-ketenregel voor twee spelers: op alle drie de speelvelden hier (een even aantal stippen) wil de speler die begon een even aantal lange ketens (3 vakjes of meer), en de ander een oneven aantal. Vecht ervoor zolang er nog veilige lijnen zijn.",
        "Lussen zijn duur om de controle te houden: vier vakjes in plaats van twee.",
        "Zit je vast? Druk op Leer het me en Hops laat een goede lijn zien en legt uit waarom, bijvoorbeeld “Deze lijn geeft niets weg”.",
        "Wil je online tegen vrienden spelen? Open het tabblad Online, kies Speel tegen een vriend, kies 2, 3 of 4 spelers en stuur de link. Online spellen gebruiken het speelveld van 5×5, met 30 seconden per lijn.",
      ],
      faq: [
        ["Hoe speel je Kamertje verhuren?", "Je begint met een speelveld vol stippen. Om de beurt trekken spelers een lijn tussen twee stippen die naast elkaar liggen. Wie de vierde zijde van een vakje tekent, pakt het vakje en mag nog een keer. Zijn alle vakjes verdeeld, dan wint wie de meeste vakjes heeft."],
        ["Mag je nog een keer als je een vakje afmaakt?", "Ja. Sluit je een vakje (of twee tegelijk), dan moet je nog een lijn tekenen. Je beurt eindigt met de eerste lijn die geen vakje sluit."],
        ["Wat is de beste strategie bij Kamertje verhuren?", "Geef geen derde zijden weg zolang je dat kunt vermijden. Geeft elke lijn vakjes weg, begin dan met de kleinste ketens en probeer de controle over de lange te winnen: pak van elke keten die je tegenstander opent alle vakjes behalve twee en geef die laatste twee terug, zodat je tegenstander de volgende keten moet openen."],
        ["Wat is de lange-ketenregel?", "Een regel voor twee spelers die vertelt wie de lange ketens gaat krijgen. Op een speelveld met een even aantal stippen, zoals alle drie de speelvelden hier, wil de eerste speler een even aantal lange ketens (3 vakjes of meer) en de tweede speler een oneven aantal."],
        ["Wat is een double-cross bij Kamertje verhuren?", "Pak je alle vakjes van een keten behalve de laatste twee en laat je die achter met één lijn ertussen, dan kan je tegenstander ze allebei met één lijn pakken: dat is de double-cross. Daarna moet hij weer een zet doen, meestal door een nieuwe keten voor jou te openen."],
        ["Hoe heet Kamertje verhuren in andere talen?", "In het Spaans heet het Timbiriche (of puntos y cajas), in het Portugees Jogo dos Pontinhos, in het Turks Kutu Kapmaca, in het Frans Pipopipette en in het Duits Käsekästchen. De Franse wiskundige Édouard Lucas beschreef het spel voor het eerst in 1889."],
        ["Hoe slim is Hops?", "Makkelijk speelt ontspannen en geeft soms vakjes weg. Gemiddeld pakt elk gratis vakje en vermijdt derde zijden. Moeilijk telt ketens en lussen, vecht om de controle met de lange-ketenregel en pakt je in het eindspel af met een double-cross."],
        ["Kan ik Kamertje verhuren online met vrienden spelen?", "Ja. Kies Online, dan Speel tegen een vriend, kies 2, 3 of 4 spelers en stuur de link. Hops en zijn vrienden vullen lege plekken. Met Snel spelen vind je juist een andere speler. Je hebt geen account nodig."],
        ["Is Kamertje verhuren gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account. Je spel wordt bewaard als je halverwege weggaat."],
      ],
    },
    cribbage: {
      intro:
        "Speel cribbage gratis online in je browser tegen Hops, met een echt scorebord aan het meer. Gooi twee kaarten in de crib, scoor vijftienen, paren en reeksen op weg naar 31 en tel daarna je hand met de startkaart, terwijl Hops hardop meetelt: vijftien twee, vijftien vier. Wie als eerste 121 haalt, wint. Kies Makkelijk, Gemiddeld of Moeilijk, of speel online tegen een vriend.",
      howTo: [
        "Jij en Hops krijgen elk 6 kaarten. Kies er 2 om in de crib te leggen, een extra hand die van de gever is. De gever wisselt elke ronde.",
        "Er wordt een kaart van de stapel opengedraaid: de startkaart. Die telt als vijfde kaart mee voor beide handen en voor de crib. Is het een boer, dan scoort de gever 2 punten (His Heels).",
        "Pegging: de speler die niet gaf, begint. Om en om leg je een kaart, terwijl het totaal oploopt. Maak je 15 of 31, dan scoor je 2, een paar levert 2 op, drie gelijke 6, vier gelijke 12 en een reeks van drie of meer kaarten 1 per kaart.",
        "Het totaal mag niet boven 31 komen. Kun je niet leggen, dan zeg je Go en gaat de ander door. Wie als laatste legt, scoort 1 (2 bij precies 31). Daarna begint het totaal weer bij 0, en de allerlaatste kaart levert 1 punt op.",
        "De telling: eerst telt wie niet gaf, dan de gever, dan de crib, telkens met de startkaart. Elke combinatie die samen 15 is geeft 2, een paar 2, een reeks 1 per kaart, een flush van 4 kaarten in je hand 4 (5 met de startkaart; in de crib moeten het er 5 zijn) en de boer in de kleur van de startkaart 1 (His Nobs).",
        "Je achterste pin springt voor de voorste uit, zoveel punten als je scoort. Wie als eerste 121 haalt, wint meteen, zelfs midden in een ronde. Win je voordat Hops 91 haalt, dan is het een skunk; voor 61 een dubbele skunk.",
      ],
      tips: [
        "Leg in je eigen crib kaarten die goed samenwerken: een 5, een paar, twee kaarten die samen 15 maken of kaarten die dicht bij elkaar liggen. Leg in de crib van Hops kaarten die ver uit elkaar liggen, zoals een heer en een 9, en liever geen 5.",
        "Houd de kaarten die punten opleveren: vijven met tienwaardige kaarten, paren en reeksen. Tienwaardig zijn de 10, boer, vrouw en heer, dus een 5 maakt met veel startkaarten 15.",
        "Begin zo mogelijk met een kaart lager dan 5: wat Hops daarna ook legt, hij kan er geen 15 mee maken.",
        "Laat het totaal liever niet op 5 of 21 staan: zestien kaarten in het spel tellen voor 10 en geven Hops dan 15 of 31.",
        "Denk goed na voordat je een kaart van Hops met een paar beantwoordt: hij kan met drie gelijke terugslaan voor 6.",
        "Bewaar een lage kaart voor later in de telling: daarmee haal je misschien 31 of het punt voor de Go.",
        "Leer je het nog? Tik op Leer het me: Hops kiest de twee beste kaarten om weg te gooien, of de beste kaart om te leggen, en legt uit waarom. Spellen met uitleg tellen als oefening.",
        "Zet Snel aan voor vlottere beurten en tellingen.",
      ],
      faq: [
        ["Hoe speel je cribbage?", "Twee spelers krijgen elk 6 kaarten en leggen er 2 in de crib van de gever, daarna wordt een startkaart opengedraaid. Om en om leg je kaarten zonder boven 31 uit te komen, en je scoort voor vijftienen, paren, reeksen en de laatste kaart. Dan worden elke hand en de crib geteld met de startkaart. De punten zet je op een bord, en wie als eerste 121 haalt, wint."],
        ["Hoe tel je een cribbagehand?", "Elke combinatie van kaarten die samen 15 is, scoort 2, elk paar 2, elke reeks van drie of meer 1 per kaart, een flush van 4 kaarten in je hand 4 (5 als de startkaart ook past) en de boer in de kleur van de startkaart 1. Spelers zeggen het hardop terwijl ze tellen: vijftien twee, vijftien vier, een paar is zes, enzovoort."],
        ["Wat is de hoogste hand in cribbage?", "29: drie vijven en de boer van de vierde kleur in je hand, met de 5 van die kleur als startkaart. Dat zijn acht vijftienen, vier gelijke en His Nobs."],
        ["Wat is een skunk in cribbage?", "Win je voordat de verliezer 91 punten heeft, dan is het een skunk, en voor 61 een dubbele skunk. Streepjes op het bord markeren beide, en de eindkaart laat het zien als het gebeurt."],
        ["Wat zijn His Heels en His Nobs?", "His Heels: is de startkaart een boer, dan scoort de gever meteen 2 punten. His Nobs: de boer in de kleur van de startkaart is in een hand of de crib 1 punt waard bij de telling."],
        ["Wat betekent Go in cribbage?", "Kun je geen kaart leggen zonder boven 31 uit te komen, dan zeg je Go. De ander legt alle kaarten die hij kan, en wie als laatste legt, scoort 1 punt (2 bij precies 31). Daarna begint het totaal opnieuw. Het spel zegt Go voor je."],
        ["Kan ik online cribbage spelen met een vriend?", "Ja. Kies Online spelen, dan Speel tegen een vriend, en stuur de link door, of kies Snel spelen. Elk spel tot 121 is één ronde. De tafel schudt en deelt, houdt je kaarten verborgen tot de telling en controleert elke zet. Je hebt 30 seconden per beurt. Komt er niemand opdagen, dan neemt Hops de plek in."],
        ["Hoe sterk is Hops?", "Op Makkelijk houdt Hops wat meteen punten oplevert en speelt hij de pegging slordig. Op Gemiddeld houdt hij rekening met de startkaart en geeft hij je geen makkelijke punten cadeau. Op Moeilijk weegt hij elke worp af over alle 46 mogelijke startkaarten, crib inbegrepen, en plant hij zijn pegging tot het einde van de ronde."],
        ["Is cribbage gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    burraco: {
      intro:
        "Speel Burraco gratis online in je browser tegen Hops: het Italiaanse kaartspel in de stijl van rummy voor twee spelers, met twee pakken kaarten en vier jokers. Leg reeksen en sets neer, bouw een burraco van zeven kaarten, pak je pozzetto en maak als eerste je hand leeg. Kies een snel spel tot 1005 of een volledig spel tot 2005 en tik op Leer het me als je wilt dat Hops de beste zet aanwijst. Speel één tegen één, in teams (twee tegen twee, waarbij Hops, Pip en Shelly de andere stoelen vullen) of online met vrienden en andere spelers.",
      howTo: [
        "Elke speler krijgt 13 kaarten. Twee extra stapels van 11 kaarten, de pozzetti, liggen klaar op tafel. Eén kaart start de aflegstapel; de rest is de trekstapel.",
        "Trek in je beurt een kaart van de trekstapel, of pak de hele aflegstapel als de bovenste kaart bij een combinatie past (je moet hem meteen gebruiken).",
        "Leg combinaties neer: 3 of meer kaarten van dezelfde waarde, of van dezelfde kleur (harten, ruiten, klaveren of schoppen) in volgorde (de aas kan laag of hoog zijn). Jokers en 2en zijn jokers voor alles, maar slechts één per combinatie.",
        "Een combinatie van 7 of meer kaarten is een burraco: +200 punten zonder wildcard (schoon), +100 met wildcard (vuil). Je kunt altijd kaarten aan je combinaties toevoegen.",
        "Sluit je beurt af met een afgelegde kaart. Maak je je hand leeg, dan pak je je pozzetto. Om echt uit te gaan heb je een burraco op tafel nodig: je krijgt +100 en de ronde wordt geteld. Wie als eerste het doel haalt, wint.",
      ],
      tips: [
        "Pak de stapel als hij groot is of als de bovenste kaart een combinatie verlengt: al die kaarten zijn extra materiaal en extra punten.",
        "Ga vroeg voor een schone burraco: die is twee keer zoveel waard als een vuile. Bewaar jokers en 2en dus voor gaten die je echt niet anders kunt vullen.",
        "Gooi geen kaarten weg die je aan een combinatie op tafel kunt toevoegen, en gooi nooit een wildcard weg tenzij het moet: Hops pakt de stapel meteen.",
        "Let op wat Hops oppakt en wat hij weggooit. Pakt hij steeds de stapel, houd dan kaarten vast die bij zijn combinaties passen in plaats van ze af te leggen.",
        "Pak je pozzetto op tijd. Eindigt je ronde zonder dat je hem hebt gepakt, dan verlies je 100 punten.",
        "Kaarten die in je hand blijven, tellen tegen je. Leg de hoge kaarten (azen, jokers) dus neer voordat de ronde eindigt.",
        "Aan het leren? Tik op Leer het me: Hops laat zien of je moet trekken of de stapel moet pakken, welke kaarten je neerlegt en wat je weggooit, met de reden in één regel. Spellen met uitleg tellen als oefening en niet als winst.",
      ],
      faq: [
        ["Hoe speel je Burraco?", "Twee spelers krijgen 13 kaarten uit twee pakken plus vier jokers. Elke beurt trek je een kaart (of pak je de aflegstapel), leg je reeksen en sets neer en leg je een kaart af. Combinaties van 7 kaarten zijn burraco’s en leveren flinke bonuspunten op. Pak je pozzetto zodra je hand leeg is en ga uit met een burraco op tafel. De rondes worden geteld en wie als eerste het doel haalt, wint."],
        ["Wat is een burraco?", "Een combinatie van zeven of meer kaarten. Een schone (pure) burraco heeft geen wildcard en levert +200 op; een vuile (halfschone) gebruikt een joker of een 2 als invulling en levert +100 op. De kaarten zelf tellen daar nog bij op."],
        ["Wat is de pozzetto?", "Een aparte stapel van 11 kaarten voor elke kant. Maak je je hand leeg (door te combineren of af te leggen), dan pak je je pozzetto en speel je door. Eindig je de ronde zonder hem ooit te pakken, dan verlies je 100 punten."],
        ["Mag ik de aflegstapel altijd pakken?", "Als je aan de beurt bent, mag dat als de bovenste kaart meteen in een combinatie past: óf aan een combinatie die je al hebt, óf samen met twee kaarten uit je hand. Je pakt de hele stapel en moet die bovenste kaart gebruiken voordat je beurt eindigt."],
        ["Hoe werkt de puntentelling bij Burraco?", "Elke kaart in een combinatie telt mee met zijn waarde: aas 15, 2 20, joker 30, 8 t/m koning 10, 3 t/m 7 vijf punten. Daar tel je burraco-bonussen bij (+200 schoon, +100 vuil) en +100 voor uitgaan, en je trekt de kaarten af die je nog in je hand hebt, plus 100 als je je pozzetto nooit hebt gepakt."],
        ["Kan ik Burraco in teams of online spelen?", "Ja. Kies Teams (2 tegen 2) voor het spel met vier spelers: jij en Hops tegen Pip en Shelly, met 11 kaarten elk, gedeelde combinaties en één pozzetto per team. Tik op Online om te spelen tegen een vriend of een andere speler aan een tafel voor twee of vier; Hops vult lege stoelen."],
      ],
    },
    scopa: {
      "intro": "Scopa is een Italiaans kaartspel dat je gratis online in je browser speelt, tegen Hops. Je speelt met twee, of met vier in teams (2 tegen 2). Je speelt elke beurt één kaart uit het Italiaanse spel van 40 kaarten en pakt tafelkaarten met dezelfde waarde, of die samen optellen tot jouw kaart. Maak je de tafel helemaal leeg, dan scoor je een scopa. Je scoort punten voor de meeste kaarten, de meeste munten, de 7 van munten en de beste primiera. Wie als eerste 11 punten haalt, wint. Kies Makkelijk, Gemiddeld of Moeilijk, tik op Leer het me voor een hint, of open een online tafel met een vriend.",
      "howTo": [
        "Het Italiaanse spel heeft 40 kaarten in vier kleuren (munten, bekers, zwaarden, stokken): aas, 2 t/m 7, knecht (8), ridder (9) en koning (10). Elke speler krijgt 3 kaarten en er liggen 4 kaarten open op tafel.",
        "Je speelt elke beurt één kaart. Ligt er een tafelkaart met dezelfde waarde, dan moet je die pakken (bij meerdere kies je er één).",
        "Anders pak je een groep tafelkaarten die samen optelt tot jouw kaart (jij kiest welke), bijvoorbeeld een 3 en een 4 met een 7. Kun je niets pakken, dan blijft je kaart op tafel liggen.",
        "Pak je alle kaarten van tafel, dan is dat een scopa en levert het een punt op (niet met de laatste kaart van een deel). Zijn alle handen leeg, dan deel je opnieuw 3 kaarten per speler, tot het spel op is. Wie als laatste iets pakte, krijgt ook de kaarten die nog op tafel liggen.",
        "Na elk deel krijg je een punt voor de meeste kaarten, de meeste munten, de 7 van munten (settebello) en de beste primiera, plus een punt voor elke scopa. Wie als eerste 11 punten heeft, wint."
      ],
      "tips": [
        "Pak de 7 van munten zodra je kunt: dat is in je eentje al een punt, en bijna alle zevens tellen mee voor de primiera.",
        "Laat niet in totaal 10 of minder op tafel liggen: met één kaart met de juiste waarde veegt je tegenstander de tafel leeg voor een scopa.",
        "Speel lage kaarten uit die geen munten zijn en bewaar zevens, zessen en munten om mee te pakken.",
        "Kun je op twee manieren pakken? Kies dan de groep met de meeste munten en zevens, niet per se met de meeste kaarten.",
        "Houd bij welke zevens en munten al gespeeld zijn: die bepalen de primiera en het muntenpunt.",
        "Ben je nog aan het leren? Tik op Leer het me: Hops laat de beste pak zien en legt uit waarom. Spellen met uitleg zijn oefenspellen en tellen niet mee als winst."
      ],
      "faq": [
        [
          "Hoe speel je Scopa?",
          "Elke speler heeft 3 kaarten in de hand en er liggen 4 kaarten op tafel. Je speelt een kaart uit en pakt een tafelkaart met dezelfde waarde, of tafelkaarten die samen optellen tot jouw kaart. Kan dat niet, dan blijft je kaart liggen. Een lege tafel is een scopa. Punten zijn er voor de meeste kaarten, de meeste munten, de 7 van munten, de primiera en de scope. Wie het eerst 11 punten heeft, wint."
        ],
        [
          "Hoeveel kaarten krijg je bij Scopa?",
          "Je krijgt 3 kaarten uit een Italiaans spel van 40 kaarten, en er liggen 4 kaarten open op tafel. Zijn de handen leeg, dan krijgt iedereen er weer 3 tot het spel op is."
        ],
        [
          "Wat is een scopa?",
          "Alle kaarten van tafel pakken in één zet. Dat levert een punt op, behalve met de allerlaatste kaart van het deel."
        ],
        [
          "Wat is de primiera?",
          "Een punt voor de beste set van vier kaarten, één per kleur: 7 = 21, 6 = 18, aas = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 en plaatjes = 10. Je hebt dus een kaart van elke kleur nodig om mee te doen."
        ],
        [
          "Kun je Scopa met 4 spelers spelen?",
          "Ja: 2 tegen 2 in teams, waarbij je tegenover je teamgenoot zit. Teamgenoten tellen hun kaarten en punten bij elkaar op."
        ]
      ]
    },
    tressette: {
      "intro": "Speel Tressette gratis online tegen Hops: de Italiaanse klassieker met slagen en zonder troef, voor twee spelers of met vier in koppels (2 tegen 2). Je krijgt allebei 10 kaarten uit het Italiaanse spel van 40 kaarten. De hoogste kaart van de uitgespeelde kleur wint de slag, en de Drie verslaat zelfs de Aas. Met twee spelers trek je na elke slag een kaart van de stapel. Is die op, en met vier spelers altijd, dan moet je kleur bekennen. Win slagen vol Azen, Drieën en Tweeën, bewaar een zekere winnaar voor de laatste slag en haal 21 punten (of 11 in een kort spel). Kies Makkelijk, Gemiddeld of Moeilijk, druk op Leer het me voor een hint, of open een online tafel met een vriend.",
      "howTo": [
        "Het Italiaanse spel heeft 40 kaarten in vier kleuren (munten, bekers, zwaarden, knotsen): Aas, 2 t/m 7, Boer, Ruiter en Koning. Elke speler krijgt 10 kaarten. Met twee spelers vormen de andere 20 kaarten de stapel.",
        "Je speelt per beurt één kaart en de hoogste kaart van de uitgespeelde kleur wint de slag. De volgorde is 3, 2, Aas, Koning, Ruiter, Boer, 7, 6, 5, 4. Er is geen troef: een kaart van een andere kleur wint nooit.",
        "De winnaar van de slag pakt de kaarten, trekt als eerste van de stapel (met twee spelers) en speelt de volgende slag uit. Zolang er een stapel is, mag je elke kaart spelen. Is die op, en met vier spelers altijd, dan moet je kleur bekennen als je kunt.",
        "Punten tel je in derden: Aas = 1 punt; 3, 2, Koning, Ruiter en Boer = ⅓ elk; de laatste slag = 1 punt. Elk team laat aan het einde van de ronde de breuk vallen, dus een ronde is in totaal 11 punten waard.",
        "Je speelt rondes tot een kant 21 punten haalt (11 in het korte spel). Met vier spelers speel je 2 tegen 2: teamgenoten zitten tegenover elkaar en tellen hun punten bij elkaar op."
      ],
      "tips": [
        "Speel geen Aas uit zolang de 3 en de 2 van die kleur nog niet gevallen zijn: die winnen ervan. Speel hem uit als hij de beste kaart is die nog over is.",
        "Bewaar een zekere winnaar voor de laatste slag: die is een heel punt waard.",
        "Wint je teamgenoot de slag? Voeg er een kaart met punten aan toe (een Aas, 3, 2 of plaatje) en gooi geen goede kaart weg op een slag die al van jullie is.",
        "Kun je een slag niet winnen, gooi dan je zwakste kaart af en bewaar de 3’en, 2’en en Azen voor later.",
        "Aan het leren? Druk op Leer het me: Hops laat de beste kaart zien en legt uit waarom. Spellen met uitleg zijn oefenen en tellen niet mee als winst."
      ],
      "faq": [
        [
          "Hoe speel je Tressette?",
          "Elke speler heeft 10 kaarten uit het Italiaanse spel van 40 kaarten. Je speelt per beurt één kaart en de hoogste kaart van de uitgespeelde kleur wint de slag (3, 2, Aas, Koning, Ruiter, Boer, 7, 6, 5, 4). Een Aas is 1 punt waard, 3’en, 2’en en plaatjes ⅓ elk, de laatste slag 1 punt. Wie als eerste 21 haalt, wint."
        ],
        [
          "Is de Drie echt hoger dan de Aas bij Tressette?",
          "Ja. De volgorde is 3, 2, Aas, Koning, Ruiter, Boer, 7, 6, 5, 4. De Drie is dus de sterkste kaart en de Aas pas de derde, ook al is de Aas wel een heel punt waard."
        ],
        [
          "Moet je kleur bekennen bij Tressette?",
          "Ja, zodra de stapel op is. Met twee spelers mag je elke kaart spelen zolang er kaarten op de stapel liggen. Met vier spelers is er geen stapel, dus moet je vanaf de eerste slag kleur bekennen."
        ],
        [
          "Hoeveel punten is een ronde Tressette waard?",
          "11: de vier Azen (4), twintig ⅓-kaarten (6⅔) en de laatste slag (1) samen zijn 11⅔, en elke kant laat de breuk vallen. Het spel gaat tot 21, of tot 11 in het korte spel."
        ],
        [
          "Kun je Tressette met 4 spelers spelen?",
          "Ja: 2 tegen 2 in koppels, waarbij je tegenover je teamgenoot zit. Elke speler heeft 10 kaarten en er is geen stapel, dus je moet elke keer kleur bekennen."
        ]
      ]
    },
    wordquad: {
      "intro": "Speel Vier woorden raden gratis online: vier verborgen woorden van 5 letters tegelijk, met één toetsenbord en 9 pogingen. Elk woord dat je typt komt op alle vier de borden te staan en elk bord kleurt het voor zijn eigen antwoord, dus één goede gok kan meerdere woorden verraden. Kies 8 woorden voor de grote uitdaging met 13 pogingen, kom terug voor de Dagelijkse puzzel (elke dag dezelfde vier woorden voor iedereen) en druk op Leer het me als je vastzit: Hops kiest het bord dat het dichtst bij de oplossing is en laat een woord zien dat past.",
      "howTo": [
        "Typ een bestaand woord van 5 letters en druk op Enter. Het komt op alle vier de borden tegelijk.",
        "Elk bord kleurt je gok voor zijn eigen verborgen woord: groen = juiste letter op de juiste plek, geel (met een stipje) = zit in dat woord maar op een andere plek, donker = zit niet in dat woord.",
        "Een bord is opgelost als je het woord typt. Dat bord stopt dan en de andere borden gaan door.",
        "Los alle vier de borden op binnen 9 pogingen om te winnen. In de modus met 8 woorden heb je 13 pogingen voor acht borden.",
        "Het toetsenbord toont per bord een klein vlakje, zodat je in één oogopslag ziet wat elke letter op elk bord deed."
      ],
      "tips": [
        "Open met twee of drie woorden met verschillende veelvoorkomende letters, zoals KRANT en PLUIS: samen testen ze tien letters op elk bord.",
        "Maak na de openers eerst het bord af waar de minste mogelijke woorden over zijn en gebruik wat je daar leerde voor de rest.",
        "Verspil je laatste pogingen niet aan borden die je nog niet kunt oplossen: richt elke gok op een bord waar hij het antwoord kan zijn.",
        "Let op de vlakjes op het toetsenbord: een letter die op drie borden donker is en op één groen, vertelt precies waar hij hoort.",
        "Aan het leren? Druk op Leer het me: Hops zegt aan welk bord je moet werken en geeft een woord dat bij alle aanwijzingen past. Spellen met uitleg tellen gewoon mee als winst."
      ],
      "faq": [
        [
          "Hoe speel je Vier woorden raden?",
          "Typ een woord van 5 letters en druk op Enter. De gok verschijnt op alle vier de borden en elk bord kleurt hem voor zijn eigen verborgen woord. Vind alle vier de woorden in 9 pogingen om te winnen."
        ],
        [
          "Hoeveel pogingen heb je?",
          "9 pogingen voor vier woorden en 13 pogingen voor acht woorden. Een bord stopt zodra je het hebt opgelost."
        ],
        [
          "Is er een dagelijkse puzzel?",
          "Ja. De Dagelijkse puzzel bestaat uit vier woorden, elke dag hetzelfde voor iedereen in jouw taal, met een reeks op GameLake."
        ],
        [
          "Wat laat het toetsenbord zien?",
          "Elke toets heeft per bord een klein vlakje: groen, geel of donker voor wat die letter op dat bord deed, en een leeg vlakje zodra een bord is opgelost."
        ],
        [
          "Lijkt het op Quordle en Octordle?",
          "Het is hetzelfde idee: meerdere woorden van 5 letters tegelijk oplossen met gedeelde gokken, met de eigen woordenlijsten van GameLake in 8 talen en een gratis dagelijkse puzzel."
        ]
      ]
    },
    flags: {
      "intro": "Speel de Vlaggenquiz gratis online: noem het land bij elke vlag en werk je door de levels heen. Makkelijk gebruikt de bekendste vlaggen met 4 keuzes, Gemiddeld gebruikt alle 194 landen met lijkende antwoorden van hetzelfde continent, en bij Moeilijk typ je de naam zelf. Probeer daarna het Dagelijks land: raad het land van vandaag aan de hand van de omtrek in 6 pogingen, met na elke gok de afstand, de richting en hoe dichtbij je bent.",
      "howTo": [
        "Kies Makkelijk, Gemiddeld of Moeilijk. Er verschijnt een vlag en je kiest (of typt) het land waar die bij hoort.",
        "Elk level heeft 10 vlaggen: heb er 8 goed om het level uit te spelen en het volgende te ontgrendelen, met steeds minder bekende vlaggen. Drie fouten en het level is voorbij.",
        "Gemiddeld houdt de foute antwoorden op hetzelfde continent, zodat de vlaggen meer op elkaar lijken.",
        "Typ in het Dagelijks land een willekeurig land om de omtrek van vandaag te raden. Elke gok laat zien hoeveel km het antwoord verderop ligt, met een pijl die de richting aanwijst en een score voor hoe dichtbij je bent (100% = gevonden).",
        "Leer het me: in de quiz noemt Hops het continent en haalt hij twee foute antwoorden weg; in het Dagelijks land geeft hij eerst het continent, dan de eerste letter en dan de vlag."
      ],
      "tips": [
        "Leer vlaggen in families: de Scandinavische kruisen, het pan-Arabische rood, wit, zwart en groen, het pan-Afrikaanse groen, geel en rood, en het pan-Slavische wit, blauw en rood.",
        "Let op de details die tweelingen uit elkaar houden: Tsjaad en Roemenië zijn bijna hetzelfde, maar Andorra en Moldavië hebben een wapen in het midden.",
        "Begin in het Dagelijks land met een groot, centraal land om snel een richting te krijgen, en volg dan de pijl.",
        "Een score boven de 90% betekent een buurland: denk aan de landen die een grens delen met je gok.",
        "Speel het Dagelijks land elke dag: het land is voor iedereen hetzelfde en je reeks groeit."
      ],
      "faq": [
        [
          "Hoe speel je de Vlaggenquiz?",
          "Er verschijnt een vlag en je kiest uit 4 antwoorden het land waar die bij hoort (of je typt het bij Moeilijk). Elk level heeft 10 vlaggen; heb er 8 goed om het level uit te spelen en het volgende level te ontgrendelen."
        ],
        [
          "Hoeveel vlaggen zijn er?",
          "194 landen, van de grootste tot de kleinste. Makkelijk gebruikt ongeveer 130 van de grootste en bekendste."
        ],
        [
          "Wat is het Dagelijks land?",
          "Een land dat je in 6 pogingen raadt aan de hand van de omtrek. Na elke gok zie je de afstand in km, de richting en hoe dichtbij je bent. Het is elke dag hetzelfde land voor iedereen."
        ],
        [
          "Moet ik de landnamen in het Engels typen?",
          "Nee: typ in je eigen taal. Gangbare korte vormen zoals USA of UK werken ook, en de lijst stelt namen voor terwijl je typt."
        ],
        [
          "Lijkt het op Worldle?",
          "Het Dagelijks land werkt op dezelfde manier (een omtrek, afstand en richting), en de vlaggenquiz is een aparte modus met drie levels."
        ]
      ]
    },
    mapquiz: {
      "intro": "Speel de Topografie quiz gratis online in je browser: de naam van een land verschijnt en jij tikt het aan op de kaart. Leer level voor level Europa, Afrika, Azië, het Midden-Oosten, Noord-, Midden- en Zuid-Amerika, Oceanië of de hele wereld, met eerst de grote landen en naarmate je hoger komt de kleinere. Bij Moeilijk noem je de naam van het land dat oplicht, en in de Dagelijkse puzzel krijgt iedereen dezelfde 10 landen op de wereldkaart.",
      "howTo": [
        "Kies bovenaan een kaart: de wereld of een regio zoals Europa of Afrika.",
        "Boven de kaart verschijnt de naam van een land. Tik dat land aan. Je hebt 3 pogingen per land en na een foute tik zie je welk land je hebt geraakt.",
        "Elk level heeft 10 landen: vind er 8 om het level te halen en het volgende te ontgrendelen. In de eerste levels zitten de grootste landen, later de kleine.",
        "Zoom in met twee vingers, het muiswiel of de knoppen + en −, en sleep om over de kaart te bewegen. Heel kleine landen zijn gemarkeerd met een cirkel die je kunt aantikken.",
        "Moeilijk: een land licht op en jij typt de naam, met suggesties terwijl je typt. Leer het me trekt een cirkel rond het gebied waar het land ligt (bij Moeilijk krijg je de eerste letter)."
      ],
      "tips": [
        "Leer een regio eerst via de grote landen en plaats daarna de kleine ertussen: Slovenië ligt tussen Italië, Oostenrijk en Kroatië; Rwanda en Burundi liggen tussen Oeganda, Tanzania en Congo-Kinshasa.",
        "Gebruik kustlijnen en zeeën als oriëntatiepunten: welke landen aan de Oostzee, de Rode Zee of de Caribische Zee grenzen, onthoud je makkelijker dan grenzen op land.",
        "Tik je ernaast, lees dan de naam van het land dat je hebt aangetikt: zo weet je in welke richting je verder moet zoeken.",
        "Zoom in voordat je een klein land aantikt, zodat je het in één keer raakt.",
        "Speel elke dag de Dagelijkse puzzel: 10 landen van over de hele wereld, voor iedereen hetzelfde."
      ],
      "faq": [
        [
          "Hoe speel je de Topografie quiz?",
          "De naam van een land verschijnt en jij tikt het aan op de kaart. Je hebt 3 pogingen per land; vind 8 van de 10 landen in een level om het te halen."
        ],
        [
          "Welke kaarten zijn er?",
          "De wereld, Europa, Afrika, Azië, het Midden-Oosten, Noord-Amerika, Midden-Amerika en het Caribisch gebied, Zuid-Amerika en Oceanië."
        ],
        [
          "Hoe tik ik een heel klein land aan?",
          "Zoom in met twee vingers, het muiswiel of de knop +. Piepkleine landen zoals Malta, Monaco of de eilandstaten in de Stille Oceaan hebben ook een cirkel die je kunt aantikken."
        ],
        [
          "Wat is de modus Moeilijk?",
          "Een land licht op de kaart op en jij typt de naam in je eigen taal. Terwijl je typt verschijnen er suggesties."
        ],
        [
          "Is er een dagelijkse puzzel?",
          "Ja: 10 landen op de wereldkaart, elke dag voor iedereen dezelfde. Deel je score en kom morgen terug voor 10 nieuwe landen."
        ]
      ]
    },
    briscola: {
      "intro": "Speel Briscola gratis online in je browser tegen Hops: het Italiaanse slagenspel voor twee spelers, of vier in koppels (2 tegen 2). Speel per beurt één kaart met het Italiaanse spel van 40 kaarten, win slagen met de hoogste kaart van de gevraagde kleur of met een troef en verzamel de azen en drieën. Haal 61 van de 120 punten om te winnen. Kies Makkelijk, Gemiddeld of Moeilijk, tik op Leer het me voor een hint, of open online een tafel met een vriend.",
      "howTo": [
        "Het Italiaanse spel heeft 40 kaarten in vier kleuren (munten, bekers, zwaarden, knotsen): Aas, 2 tot en met 7, Boer, Ridder en Koning. Elke speler krijgt 3 kaarten en onder de stapel wordt één kaart open gelegd: die kleur is troef.",
        "De speler links van de gever komt uit (tegen Hops begin jij). Iedereen speelt per slag één kaart en je hoeft de kleur niet te volgen.",
        "De hoogste kaart van de gevraagde kleur wint de slag, tenzij er troef is gespeeld: dan wint de hoogste troef. De volgorde is Aas, 3, Koning, Ridder, Boer, 7, 6, 5, 4, 2.",
        "De winnaar pakt de kaarten, trekt als eerste en komt uit voor de volgende slag. Aan het eind pakt de laatste die trekt de open troefkaart.",
        "Punten: Aas 11, Drie 10, Koning 4, Ridder 3, Boer 2, de rest 0 (samen 120). Met 61 of meer win je; 60–60 is gelijkspel."
      ],
      "tips": [
        "Speel klein uit: leg een kaart zonder punten neer en bewaar troeven, azen en drieën voor later.",
        "Pak een slag met een kleine troef als er een Aas of een Drie in zit, niet voor een paar punten.",
        "Verspil geen troef op een slag van 0 punten: laat die slag gewoon gaan met een goedkope kaart.",
        "Tel de azen en drieën: als ze allemaal gevallen zijn, zijn je Koningen de beste kaarten die er nog zijn.",
        "In koppels: geef je teamgenoot een kaart met punten als die de slag al aan het winnen is.",
        "Als de stapel op is, ligt alles open: tel wat er nog is en speel de laatste drie slagen zorgvuldig.",
        "Aan het leren? Tik op Leer het me: Hops laat zien welke kaart je moet spelen en waarom. Spellen met uitleg zijn oefening en tellen niet mee als winst."
      ],
      "faq": [
        [
          "Hoe speel je Briscola?",
          "Elke speler krijgt 3 kaarten en er wordt een troefkleur open gelegd. Om de beurt speel je één kaart; de hoogste kaart van de gevraagde kleur wint, tenzij iemand troef speelt. De winnaar pakt de kaarten, trekt en komt uit. Aan het eind wint wie 61 of meer van de 120 punten heeft."
        ],
        [
          "Hoeveel kaarten krijg je bij Briscola?",
          "Elk 3 kaarten, uit een Italiaans spel van 40 kaarten. Na elke slag trek je weer bij tot 3 kaarten, tot de stapel op is."
        ],
        [
          "Hoeveel punten is elke kaart waard bij Briscola?",
          "Aas 11, Drie 10, Koning 4, Ridder 3, Boer 2. De andere kaarten (2, 4, 5, 6, 7) zijn niets waard. Samen zijn er 120 punten."
        ],
        [
          "Kun je Briscola met 4 spelers spelen?",
          "Ja: 2 tegen 2 in koppels, waarbij je tegenover je teamgenoot zit. Jij en je teamgenoot tellen jullie punten samen op."
        ],
        [
          "Wat is de briscola?",
          "De troefkleur: de kaart die open onder de stapel ligt, bepaalt die. Elke troef verslaat een kaart van een andere kleur."
        ]
      ]
    },
    machiavelli: {
        "intro": "Speel Machiavelli gratis online in je browser tegen Hops: het Italiaanse rummyspel voor twee tot vier spelers waarbij de tafel gedeeld is en je die mag afbreken en opnieuw opbouwen. Speel elke beurt minstens één kaart uit je hand, splits rijen, leen kaarten uit sets en wissel jokers om, zolang elke combinatie geldig is als je klaar bent. Kun je niet spelen? Trek een kaart. Wie als eerste zijn hand leeg heeft, wint.",
        "howTo": [
              "Elke speler krijgt 13 kaarten uit twee spellen plus vier jokers (108 kaarten). De rest is de stapel en de tafel begint leeg.",
              "In je beurt mag je elke combinatie op tafel herschikken: rijen splitsen, samenvoegen, kaarten van de ene combinatie naar de andere verplaatsen en kaarten uit je hand toevoegen.",
              "Als je klaar bent, moet elke combinatie geldig zijn: een set van 3 of 4 kaarten van dezelfde waarde in verschillende kleuren, of een rij van 3 of meer kaarten van één kleur op volgorde. De Aas is laag of hoog, nooit allebei (Vrouw-Koning-Aas kan, Koning-Aas-2 niet). Eén joker per combinatie.",
              "Je moet minstens één kaart uit je hand toevoegen en mag geen kaart van de tafel kwijtraken. Kun je dat niet (of wil je niet), trek dan één kaart en je beurt is voorbij.",
              "Wie als eerste zijn hand leeg heeft, wint. Is de stapel op en kan niemand meer spelen, dan wint wie de minste punten in zijn hand heeft."
        ],
        "tips": [
              "Zoek een manier om één kaart tegelijk te spelen: één kaart aan een combinatie toevoegen is de veiligste zet.",
              "Splits een lange rij (7+ kaarten) in tweeën om een middelste kaart vrij te maken voor een eigen set.",
              "Leen een kaart uit een set van vier, of van het uiteinde van een rij van vier of meer, om met twee kaarten uit je hand een nieuwe combinatie te maken.",
              "Bewaar een joker voor de zet waarmee je uitgaat; met een joker kun je ook een kaart van de tafel halen.",
              "Wissel een joker in een combinatie om voor de echte kaart en gebruik de joker dan ergens anders.",
              "Heeft een tegenstander nog maar een paar kaarten, speel dan de kaarten die nu op tafel passen: als je wacht, is die eerder klaar.",
              "Aan het leren? Tik op Leer het me: Hops laat zien welke kaart je als volgende speelt en waar. Spellen met uitleg zijn oefening en tellen niet mee als winst."
        ],
        "faq": [
              [
                    "Hoe speel je Machiavelli?",
                    "Elke speler krijgt 13 kaarten uit twee spellen plus vier jokers. In je beurt mag je de hele tafel herschikken, zolang elke combinatie aan het eind geldig is en je minstens één kaart uit je hand toevoegt. Lukt dat niet, dan trek je een kaart. De eerste speler met een lege hand wint."
              ],
              [
                    "Hoeveel kaarten deel je bij Machiavelli?",
                    "13 kaarten per speler, uit een pak van 108 kaarten (twee spellen en vier jokers). De rest vormt de stapel."
              ],
              [
                    "Mag ik kaarten uit andere combinaties pakken?",
                    "Ja. Je mag elke kaart van de ene combinatie naar de andere verplaatsen, rijen splitsen en combinaties samenvoegen, zolang elke combinatie geldig is als je beurt eindigt."
              ],
              [
                    "Wat doet een joker?",
                    "Een joker vervangt elke kaart, één per combinatie. Heb je de echte kaart, dan kun je die op de plek van de joker leggen en de joker ergens anders gebruiken."
              ],
              [
                    "Wat als niemand kan spelen?",
                    "Als de stapel leeg is en iedereen moet passen, wint de speler met de minste punten in zijn hand (Aas 11, 10 en plaatjes 10, joker 25, andere kaarten hun waarde)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Speel Pesten gratis online in je browser, het klassieke kaartspel uit de Crazy Eights-familie: leg een kaart met dezelfde kleur of waarde als de bovenste kaart, speel een 8 als wildcard om de kleur te veranderen en wees de eerste zonder kaarten. Kies klassieke regels, actieregels met pak-twee-, overslaan- en richting-omdraaien-kaarten, of de Duitse en Poolse varianten Mau Mau en Makao. Speel tegen Hops en zijn vrienden op Makkelijk, Gemiddeld of Moeilijk, of online met maximaal drie vrienden.",
      howTo: [
        "Iedereen krijgt 7 kaarten (6 bij Mau Mau, 5 bij Makao) en één kaart begint de aflegstapel.",
        "Speel als je aan de beurt bent één kaart met dezelfde kleur of waarde als de bovenste kaart. Tik erop, of tik op de trekstapel als je niet kunt (of niet wilt) spelen.",
        "Past de kaart die je pakt, dan mag je hem meteen spelen. Zo niet, dan is je beurt voorbij.",
        "Wildcards veranderen de kleur: de 8 bij klassiek en actie, de boer bij Mau Mau, de aas bij Makao. Kies de kleur nadat je de kaart hebt gespeeld.",
        "Actiekaarten: bij de actieregels is 2 = pak twee, vrouw = overslaan, aas = richting omdraaien. Bij Mau Mau is 7 = pak twee en 8 = overslaan. Bij Makao laten 2, 3 en de harten- en schoppenheer je kaarten pakken, laat een 4 je wachten en laat de boer je een waarde vragen. Antwoord op een pakkaart met een andere pakkaart om de straf door te geven.",
        "Nog maar één kaart over? Tik op de knop voor de laatste kaart (Mau! of Makao!) voordat je speelt, anders krijg je een strafkaart. Wie als eerste zijn laatste kaart speelt, wint.",
      ],
      tips: [
        "Bewaar je wildcard voor als je vastzit of bijna klaar bent: het is je reddingsplank.",
        "Verander de kleur naar die je het vaakst in handen hebt, dan blijf je zetten houden.",
        "Houd een pakkaart vast: als iemand je een +2 geeft, kun je hem doorgeven in plaats van te pakken.",
        "Houd het aantal kaarten van de andere spelers in de gaten: raak wie nog één of twee kaarten heeft met een pak- of overslaankaart.",
        "Raak hoge kaarten vroeg kwijt: die tellen mee als iemand anders uitspeelt.",
        "Aan het leren? Tik op Leer het me: Hops laat zien welke kaart je speelt en legt uit waarom. Spellen met begeleiding zijn oefening en tellen niet als winst.",
      ],
      faq: [
        ["Hoe speel je Pesten?", "Leg een kaart met dezelfde kleur of waarde als de bovenste kaart van de aflegstapel. Achten zijn wild: speel er een op alles en kies de volgende kleur. Kun je niet spelen, dan pak je een kaart. Wie als eerste al zijn kaarten kwijt is, wint."],
        ["Is Pesten hetzelfde als Uno?", "Uno is een merkspel dat op Crazy Eights is gebaseerd. Hier speel je met een gewoon kaartspel: kies de actieregels voor pak-twee-, overslaan- en omdraaikaarten in dezelfde geest."],
        ["Wat zijn de regels van Mau Mau en Makao?", "Dit zijn de Duitse en Poolse varianten. Bij Mau Mau is de boer wild, laat een 7 de volgende speler 2 kaarten pakken en slaat een 8 hem over. Bij Makao laten 2, 3 en de harten- en schoppenheer spelers kaarten pakken, laat een 4 ze wachten, vraagt de boer om een waarde en verandert de aas de kleur."],
        ["Wat gebeurt er als ik vergeet mijn laatste kaart te melden?", "Dan krijg je een strafkaart: 2 kaarten, of 5 bij Makao. Tik op de meldknop voordat je je een-na-laatste kaart speelt."],
        ["Kan ik Pesten met vrienden spelen?", "Ja. Kies Online spelen, dan Speel tegen een vriend en stuur de link door: maximaal vier mensen aan één tafel, met vrienden van Hops op de lege plekken. De gastheer kiest de regels."],
        ["Is het gratis?", "Ja. Speel gratis in je browser op je telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    scala40: {
      intro:
        "Speel Scala 40 gratis online in je browser tegen Hops: het Italiaanse rummyspel voor twee tot vier spelers met twee kaartspellen en vier jokers. Kom uit met 40 punten, leg kaarten bij elke combinatie op tafel, ruil jokers voor de echte kaart en speel als eerste je hand leeg. Kom je op 101, dan ben je af, dus elke hand telt. Tik op Leer het me en Hops laat de beste zet zien, of speel online met vrienden.",
      howTo: [
        "Elke speler krijgt 13 kaarten uit twee kaartspellen plus vier jokers. Eén kaart begint de aflegstapel.",
        "Pak als je aan de beurt bent een kaart van de stapel, of neem de bovenste kaart van de aflegstapel als je hem meteen kunt gebruiken (om uit te komen, of in een combinatie als je al uit bent gekomen).",
        "Je eerste keer uitleggen moet in één keer minstens 40 punten waard zijn: sets van 3–4 kaarten met dezelfde waarde in verschillende kleuren, of series van 3 of meer kaarten in één kleur. Een aas is laag of hoog, nooit allebei (vrouw-heer-aas mag, heer-aas-2 niet). Aas 11 (1 in aas-2-3), plaatjes 10, een joker telt als de kaart die hij vervangt.",
        "Ben je eenmaal uitgekomen, dan mag je kaarten bijleggen bij elke combinatie op tafel, ook die van je tegenstanders, nieuwe combinaties uitleggen en een joker ruilen voor de echte kaart die hij vervangt (de joker houd je zelf).",
        "Sluit je beurt af met een kaart op de aflegstapel. Heb je geen kaarten meer, dan ben je uit. De anderen tellen de kaarten die ze nog hebben (aas 11, plaatjes 10, joker 25, 100 als ze nooit zijn uitgekomen). Bij 101 ben je af; wie als laatste overblijft, wint.",
      ],
      tips: [
        "Tel je punten voordat je uitkomt: 40 haal je makkelijker met een set hoge kaarten (drie heren is 30) plus een serie.",
        "Kom niet te vroeg uit met precies 40: met meer kaarten in je hand kun je in één keer meer bijleggen en sneller uitgaan.",
        "Bewaar jokers voor series en sets die je anders niet af krijgt: ze kosten je 25 punten als je ermee blijft zitten.",
        "Neem de aflegkaart als je daarmee kunt uitkomen of een combinatie afmaakt; hem alleen nemen om te kijken mag niet.",
        "Ruil een joker uit een combinatie zodra je de echte kaart hebt: dan heb je een wildcard om te gebruiken.",
        "Gooi hoge kaarten die je niet kunt gebruiken vroeg weg: azen en heren in je hand kosten veel punten.",
        "Aan het leren? Tik op Leer het me: Hops laat zien of je moet pakken of de aflegkaart moet nemen, waarmee je uitkomt en wat je weggooit. Spellen met begeleiding zijn oefening en tellen niet als winst.",
      ],
      faq: [
        ["Hoe speel je Scala 40?", "Twee tot vier spelers krijgen elk 13 kaarten uit twee kaartspellen plus vier jokers. Je pakt een kaart of neemt de bovenste aflegkaart, legt combinaties uit (sets met dezelfde waarde in verschillende kleuren, of series in één kleur) en legt een kaart af. Je eerste keer uitleggen moet 40 punten halen. Wie als eerste zijn hand leeg heeft, wint de hand; de anderen krijgen de punten van hun resterende kaarten, en wie 101 haalt, is af."],
        ["Waarom heet het Scala 40?", "Scala betekent ladder of reeks, en 40 is het aantal punten dat je nodig hebt om uit te komen. Het spel is een klassiek rummyspel uit Italië."],
        ["Mag ik kaarten bijleggen bij de combinaties van mijn tegenstanders?", "Ja, zodra je bent uitgekomen mag je kaarten bijleggen bij elke combinatie op tafel, van wie hij ook is."],
        ["Wat doet een joker?", "Hij vervangt elke kaart, één per combinatie. Heb je de echte kaart die hij verving, dan ruil je hem in de combinatie en neem je de joker zelf."],
        ["Hoe wordt een hand geteld?", "Wie uitgaat, krijgt 0 punten. Alle anderen tellen de kaarten die ze nog hebben: aas 11, 10 en plaatjes 10, andere kaarten hun waarde, joker 25. Wie nooit is uitgekomen, krijgt in plaats daarvan 100. Haal je 101, dan ben je af."],
      ],
    },
    pinochle: {
      intro:
        "Speel Pinochle gratis online in je browser: het klassieke Amerikaanse kaartspel voor twee koppels, met een deck van 48 kaarten. Jij en je partner Shelly spelen tegen Hops en Pip. Bied op wat jullie kunnen scoren, kies troef, leg je meld neer en win slagen met azen, tienen en heren erin. Kies Makkelijk, Gemiddeld of Moeilijk, leer onderweg met Leer het me, of speel Pinochle online met maximaal drie vrienden.",
      howTo: [
        "48 kaarten: van elke kleur twee keer de 9, boer, vrouw, heer, 10 en aas, dus 12 per kleur. De volgorde is aas, 10, heer, vrouw, boer, 9. Je partner zit tegenover je.",
        "Bied wat jullie samen denken te scoren met meld en slagen. Je begint bij 250 en gaat omhoog met 10; passen is definitief.",
        "Wie het hoogste bod doet, kiest troef, en iedereen laat zijn meld zien, zoals een rij (150), azen rond (100) of een pinochle: schoppenvrouw en ruitenboer, Q♠ J♦ (40).",
        "Volg de kleur en overtroef de winnende kaart als je kunt. Heb je de kleur niet, dan moet je troeven.",
        "Azen, tienen en heren in slagen zijn elk 10 punten waard, de laatste slag nog eens 10. Haal je bod met meld plus slagpunten, anders verlies je het. Wie als eerste 1500 punten heeft, wint.",
      ],
      tips: [
        "Tel voordat je biedt: je meld met je beste kleur als troef, zo’n 100 tot 150 uit slagen en een beetje voor de meld van je partner.",
        "Een lange troefkleur met azen is meer waard dan je denkt: trek eerst de troeven van de tegenpartij, dan zijn je azen en tienen veilig.",
        "Speel je azen uit de andere kleuren vroeg uit, voordat de tegenpartij die kleur niet meer heeft en ze overtroeft.",
        "Wint je partner de slag zeker, gooi dan een punten-kaart bij: een heer of tien is 10 punten extra voor jullie. Wint de tegenpartij, speel dan een 9, boer of vrouw.",
        "Je moet de slag overnemen als je kunt, dus met een lage kaart uitkomen dwingt de spelers na jou om hun grote kaarten uit te spelen.",
        "Onthoud de meld die je hebt gezien: die kaarten zitten nog in hun hand. Wie azen rond liet zien, heeft in elke kleur een aas.",
        "Aan het leren? Tik op Leer het me: Hops stelt een bod, de troefkleur of de te spelen kaart voor en legt in één zin uit waarom. Spellen met coaching zijn oefening en tellen dus niet mee als winst.",
      ],
      faq: [
        ["Hoe speel je Pinochle?", "Vier spelers, verdeeld in twee koppels, krijgen elk 12 kaarten uit een deck van 48. Ze bieden op wat hun koppel gaat scoren, de hoogste bieder kiest troef, iedereen laat zijn meld zien en daarna worden 12 slagen gespeeld: kleur volgen, de winnende kaart overtroeven als je kunt en troeven als je de kleur niet hebt. Azen, tienen en heren in slagen zijn elk 10 punten waard. Het bepalende koppel moet zijn bod halen met meld plus slagpunten, anders verliest het dat bod."],
        ["Hoeveel kaarten zitten er in een Pinochle-deck?", "48: van alle vier de kleuren twee keer de 9, boer, vrouw, heer, 10 en aas. Bij Pinochle staat de 10 boven de heer, net onder de aas."],
        ["Wat is een pinochle?", "De schoppenvrouw samen met de ruitenboer, goed voor 40 punten meld. Beide schoppenvrouwen met beide ruitenboeren vormen een dubbele pinochle, goed voor 300."],
        ["Wat zijn de meldwaarden bij Pinochle?", "Rij (A, 10, K, Q, J van troef) 150; azen rond (een aas in elke kleur) 100, dubbel 1000; heren rond 80; vrouwen rond 60; boeren rond 40; pinochle 40, dubbel 300; koninklijk paar (K en Q van troef) 40; paar (K en Q van een andere kleur) 20; dix (9 van troef) 10."],
        ["Wat betekent het als je bij Pinochle het bod niet haalt?", "Het biedende koppel haalt het bod niet als de meld plus de punten uit slagen minder is dan het bod. Dan scoort het niets in die ronde en wordt het bod van de score afgetrokken."],
        ["Moet je bij Pinochle een hogere kaart spelen?", "Ja. Als je de kleur kunt volgen, moet je de winnende kaart van de slag overtroeven als je kunt, ook die van je partner. Heb je de kleur niet, dan moet je troeven en zo mogelijk hoger troeven."],
        ["Kan ik Pinochle online met vrienden spelen?", "Ja. Kies Online spelen, dan Speel tegen een vriend, kies 2, 3 of 4 spelers en stuur de link door. Partners zitten tegenover elkaar, Hops en zijn vrienden vullen lege stoelen en de tafel controleert elk bod en elke kaart. Online spellen worden tot 1000 gespeeld."],
        ["Is Pinochle gratis?", "Ja. Speel gratis in je browser op telefoon, tablet of computer, zonder download en zonder account. Je spel wordt bewaard als je halverwege weggaat."],
      ],
    },
  },
};

export default nl;
