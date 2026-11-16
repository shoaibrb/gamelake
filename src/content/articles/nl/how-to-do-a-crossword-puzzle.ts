import type { TranslatedArticle } from "../types";

const mini = ["BUS#", "ANTI", "TIEN", "#ELK"];

const article: TranslatedArticle = {
  source: "how-to-do-a-crossword-puzzle",
  slug: "kruiswoordpuzzel-oplossen",
  game: "crossword",
  title: "Kruiswoordpuzzel oplossen: uitleg voor beginners",
  seoTitle: "Kruiswoordpuzzel oplossen: tips voor beginners | GameLake",
  description:
    "Kruiswoordpuzzel oplossen: hoe het raster werkt, horizontaal en verticaal, soorten omschrijvingen, afkortingen en een stappenplan voor beginners.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Lees een omschrijving, tel de vakjes voor het antwoord en schrijf één letter per vakje, **horizontaal** (van links naar rechts) of **verticaal** (van boven naar beneden) vanaf het genummerde vakje. Begin met de omschrijvingen waar je het zekerst van bent, vooral **zinnen waarin je een woord moet aanvullen** en korte woorden. Gebruik de letters die je zo krijgt voor de omschrijvingen die ze kruisen.",
  sections: [
    {
      heading: "Zo werkt een kruiswoordraster",
      blocks: [
        {
          type: "ul",
          items: [
            "**Witte vakjes** bevatten elk één letter. **Zwarte vakjes** (of open plekken) scheiden de woorden.",
            "**Nummers** staan bij het eerste vakje van elk antwoord. De lijst met omschrijvingen is verdeeld in **Horizontaal** en **Verticaal**, en elke omschrijving begint met het nummer van het eerste vakje.",
            "**Horizontale** antwoorden lees je van links naar rechts, **verticale** van boven naar beneden. Ze lopen nooit achterstevoren of diagonaal.",
            "**De meeste vakjes horen bij twee antwoorden**, één horizontaal en één verticaal. Dat is de kern van het oplossen: elk antwoord dat je hebt, geeft je letters in de antwoorden die het kruisen.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "crossword",
                rows: mini.map((r) => r.replace(/[A-Z]/g, ".")),
                blocks: true,
              },
              alt: "Een leeg kruiswoordraster van 4 bij 4 met zwarte vakjes rechtsboven en linksonder. De vakjes zijn genummerd: 1, 2 en 3 in de bovenste rij, 4 en 5 in de tweede rij, 6 aan het begin van de derde rij en 7 aan het begin van de onderste rij.",
              caption:
                "Het lege raster: een nummer laat zien waar elk antwoord begint.",
            },
            {
              diagram: { kind: "crossword", rows: mini, blocks: true },
              alt: "Hetzelfde raster opgelost. Horizontaal: BUS, ANTI, TIEN, ELK. Verticaal: BAT, UNIE, STEL, INK.",
              caption:
                "Opgelost. Vakje 1 is het begin van zowel 1 horizontaal als 1 verticaal.",
            },
          ],
        },
        {
          type: "table",
          head: ["Horizontaal", "Verticaal"],
          rows: [
            [
              "**1** Groot voertuig voor veel passagiers (3)",
              "**1** Slaghout bij honkbal (3)",
            ],
            [
              "**4** Tegen, het tegenovergestelde van ‘pro’ (4)",
              "**2** Verbond van landen (4)",
            ],
            ["**6** Eén meer dan negen (4)", "**3** Paartje (4)"],
            [
              "**7** Ieder, iedere (3)",
              "**5** “Een pen met blauwe ___” (3)",
            ],
          ],
          caption:
            "De omschrijvingen bij de mini hierboven. Het getal tussen haakjes is de lengte van het antwoord.",
        },
        {
          type: "p",
          text: "Kijk hoe de nummers werken. Vakje 1 begint een horizontaal en een verticaal antwoord, dus krijgt het één nummer voor beide. Vakje 5 begint alleen een verticaal antwoord en vakje 4 alleen een horizontaal. De nummers lopen gewoon in leesvolgorde, van links naar rechts en van boven naar beneden.",
        },
      ],
    },
    {
      heading: "Een stappenplan",
      blocks: [
        {
          type: "ol",
          items: [
            "**Lees eerst alle omschrijvingen één keer door** zonder te stoppen. Vul meteen in wat je al weet.",
            "**Begin met zinnen die je moet aanvullen.** Omschrijvingen als “Alle eendjes zwemmen in het ___” zijn de makkelijkste ingang.",
            "**Tel de vakjes.** De lengte sluit de meeste foute gokken uit. Een antwoord van zes letters op “Grote gestreepte kat” is TIJGER, geen LEEUW.",
            "**Werk met de letters die je hebt.** Ga naar de omschrijvingen die je eerste antwoorden kruisen. Een woord waarvan al twee of drie letters ingevuld zijn, is veel makkelijker.",
            "**Schrijf gokjes licht op** (met potlood op papier). Passen de kruisende woorden niet, bedenk dan een van de twee opnieuw.",
            "**Bewaar de moeilijkste omschrijvingen voor het laatst** en kom er later op terug. Met een frisse blik en een paar extra kruisende letters liggen ze vaak voor de hand.",
          ],
        },
      ],
    },
    {
      heading: "De belangrijkste soorten omschrijvingen",
      blocks: [
        {
          type: "table",
          head: ["Soort omschrijving", "Voorbeeld", "Antwoord"],
          rows: [
            ["Directe omschrijving", "Vogel die kwaakt", "EEND"],
            [
              "Zin aanvullen",
              "Alle eendjes zwemmen in het ___",
              "WATER",
            ],
            ["Afkorting", "Dokter, afgekort", "DR"],
            ["Meervoud", "Meer dan één boom", "BOMEN"],
            ["Verleden tijd", "Liep heel snel", "RENDE"],
            [
              "Woordspeling (met ?)",
              "Heeft veel toetsen, maar maakt geen examens?",
              "PIANO",
            ],
            ["Woord uit een andere taal", "Vriend, in Parijs", "AMI"],
          ],
        },
        {
          type: "p",
          text: "De gouden regel: **het antwoord past bij de grammatica van de omschrijving**. Een meervoud in de omschrijving geeft een meervoud als antwoord, een verleden tijd een verleden tijd, en een bijvoeglijk naamwoord een bijvoeglijk naamwoord. Kun je in een zin de omschrijving vervangen door het antwoord, dan zit je waarschijnlijk goed.",
        },
      ],
    },
    {
      heading: "Aanwijzingen verstopt in de omschrijving",
      blocks: [
        {
          type: "ul",
          items: [
            "**“afgekort”, “in het kort” of “afk.”** betekent dat ook het antwoord is ingekort: “Straat, afgekort” is STR.",
            "**Een vraagteken** aan het eind waarschuwt voor een woordgrapje of een speelse betekenis. Lees het niet letterlijk.",
            "**Aanhalingstekens** rond een omschrijving betekenen dat het antwoord iets is wat mensen zeggen: “Tot ziens!” kan DOEI zijn.",
            "**“in Parijs”, “in Madrid”** en dergelijke vragen om een woord in die taal.",
            "**“bijvoorbeeld” of “zoals”** betekent dat de omschrijving een voorbeeld is en het antwoord de groep: “Merel, bijvoorbeeld” is VOGEL.",
          ],
        },
      ],
    },
    {
      heading: "Korte antwoorden die elke puzzelaar leert kennen",
      blocks: [
        {
          type: "p",
          text: "Korte woorden met veel klinkers zijn handig voor puzzelmakers, dus ze komen steeds terug. Leer deze en de hoeken van veel puzzels vallen als vanzelf op hun plek:",
        },
        {
          type: "table",
          head: ["Omschrijving", "Antwoord"],
          rows: [
            ["Lange tijdsperiode", "ERA"],
            ["Gedolven gesteente met metaal", "ERTS"],
            ["Grote Australische loopvogel", "EMOE"],
            ["Plant met kalmerende gel", "ALOE"],
            ["Italiaanse rivier (2 letters)", "PO"],
            ["Griekse letter (3 letters)", "ETA, RHO of PSI"],
            ["Oppervlaktemaat", "ARE"],
            ["Noordse god van de donder", "THOR"],
          ],
        },
      ],
    },
    {
      heading: "De dagelijkse minipuzzel van GameLake",
      blocks: [
        {
          type: "p",
          text: "De kruiswoordpuzzel van GameLake is een vriendelijke mini in vrije vorm: woorden kruisen elkaar op een open raster, en de omschrijvingen zijn gewone definities en zinnen om aan te vullen, zonder cryptische trucjes. Zo werkt het:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossword",
            rows: [
              "##WATER",
              ".###R##",
              "ANTIEK#",
              ".#O#.##",
              ".#E#.##",
              "##N####",
            ],
            active: ["1,0", "2,0", "3,0", "4,0"],
            cursor: "1,0",
            wrong: ["4,2"],
          },
          alt: "Een kruiswoordraster in vrije vorm. WATER loopt horizontaal bovenaan en ANTIEK in het midden. De vakjes van 3 verticaal, dat de A van ANTIEK kruist, zijn gekleurd en het bovenste vakje is geselecteerd. In 5 verticaal zijn de letters T, O, E, N getypt en de E is rood als fout gemarkeerd.",
          caption:
            "3 verticaal (“Beter één vogel in de ___ dan tien in de lucht”) is geselecteerd en de A uit ANTIEK staat er al. Controleer heeft de E in 5 verticaal aangewezen: “Klank met een bepaalde hoogte” is TOON, niet TOEN.",
        },
        {
          type: "ul",
          items: [
            "**Tik op een vakje en typ.** Tik nog een keer op hetzelfde vakje om te wisselen tussen horizontaal en verticaal. De huidige omschrijving staat boven het toetsenbord.",
            "**Ga naar een andere omschrijving** met de pijltjes naast de omschrijving, of met Tab en Enter op een toetsenbord.",
            "**Controleer** markeert foute letters in het rood zonder het antwoord te verklappen. Gebruik het voordat je Onthul gebruikt.",
            "**Onthul** vult één juiste letter in. Je krijgt er drie per puzzel.",
            "**Formaten:** Makkelijk heeft 5 woorden in een raster tot 7×7, Gemiddeld 8 woorden tot 9×9 en Moeilijk 12 woorden tot 11×11. De puzzel onder **Dagelijks** is een Gemiddelde puzzel die voor iedereen hetzelfde is en om middernacht wisselt.",
            "**Sterren:** drie voor oplossen zonder onthullingen binnen de richttijd (1:30 bij Makkelijk, 3:20 bij Gemiddeld, 6:00 bij Moeilijk); twee voor hooguit twee onthullingen binnen tweemaal de richttijd.",
          ],
        },
        {
          type: "p",
          text: "De omschrijvingen worden voor elk van de zes talen van GameLake apart geschreven. De Spaanse of Duitse kruiswoordpuzzel is dus een eigen puzzel, geen vertaling.",
        },
      ],
    },
    {
      heading: "Waar kruiswoordpuzzels vandaan komen",
      blocks: [
        {
          type: "p",
          text: "De eerste kruiswoordpuzzel wordt meestal toegeschreven aan **Arthur Wynne**. Zijn ruitvormige “Word-Cross” verscheen op **21 december 1913** in de krant New York World. In de jaren twintig verspreidden kruiswoordpuzzels zich snel via kranten, en voor miljoenen mensen zijn ze sindsdien een dagelijkse gewoonte.",
        },
        {
          type: "p",
          text: "Houd je van woordpuzzels? Probeer dan ook onze [woordzoeker-tips](/guides/how-to-find-words-in-a-word-search/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Hoe lees je een kruiswoordpuzzel?",
      "Elke omschrijving heeft een nummer dat bij een genummerd vakje in het raster hoort. Horizontale antwoorden lopen vanaf dat vakje van links naar rechts, verticale antwoorden van boven naar beneden.",
    ],
    [
      "Waar begin je als beginner met een kruiswoordpuzzel?",
      "Met zinnen die je moet aanvullen en korte antwoorden waar je zeker van bent. Hun letters helpen je dan bij de omschrijvingen die ze kruisen.",
    ],
    [
      "Wat betekent een vraagteken aan het eind van een omschrijving?",
      "Dat de omschrijving speels is: een woordgrapje of een onverwachte betekenis. Neem het niet letterlijk.",
    ],
    [
      "Wat betekent afk. in een omschrijving?",
      "Het staat voor afkorting: het antwoord is een verkorte vorm, zoals STR voor straat. “Afgekort” en “in het kort” betekenen hetzelfde.",
    ],
    [
      "Is er een gratis dagelijkse kruiswoordpuzzel op GameLake?",
      "Ja. De minipuzzel onder Dagelijks is gratis, verandert om middernacht en is voor elke speler hetzelfde. Je kunt ook onbeperkt Makkelijke, Gemiddelde en Moeilijke puzzels spelen.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
