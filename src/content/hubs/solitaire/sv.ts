import type { HubText } from "../types";

/** solitaire hub, sv (1018 words of copy). */
const text: HubText = {
  ...{
  "lead": "Klondike, Harpan, FreeCell och några snabba för en kort paus. En ny giv varje dag.",
  "chips": [
    "Alla",
    "Klassiker",
    "Långa spel",
    "Korta spel",
    "Dagens giv"
  ],
  "card": {
    "h2": "Dagens givar",
    "sub": "Samma kort för alla i dag. Spela alla för att få din svit att växa",
    "clock": "Nya givar om"
  },
  "special": [
    {
      "h2": "Välj hur svårt",
      "items": [
        {
          "name": "Patiens, ett kort",
          "line": "Lätt, ett kort i taget"
        },
        {
          "name": "Patiens, tre kort",
          "line": "Som förr i tiden"
        },
        {
          "name": "Harpan, 1 färg",
          "line": "En lugn början"
        },
        {
          "name": "Harpan, 2 färger",
          "line": "Där de flesta stannar"
        },
        {
          "name": "Harpan, 4 färger",
          "line": "Det riktiga provet"
        },
        {
          "name": "FreeCell",
          "line": "Nästan varje giv går att vinna"
        }
      ]
    }
  ],
  "moreH2": "Mer för kortspelare",
  "guidesH2": "Guider om patiens"
},
  md: `# Gratis patiensspel online

Patiens är kortspelet du spelar på egen hand, och det finns fler än ett. Här är alla våra: den klassiska Klondike som alla kan, Harpan för när du har tid, FreeCell för när du vill tänka och några snabba för en kort paus. De är gratis, det finns inget att ladda ner och de funkar i webbläsaren på mobilen eller datorn.

## Klondike, klassikern

När de flesta säger patiens menar de Klondike, och det är vår [[solitaire]]. Du har sju högar, med det översta kortet i varje hög uppvänt och resten nedvända. Du bygger nedåt i växlande färger, rött på svart på rött, och flyttar hela serier mellan högarna. Varje ess går upp till grundhögarna, och där bygger du varje färg från ess till kung. Har du fått hem alla 52 kort har du vunnit.

På Lätt vänder du upp ett kort i taget från leken. På Medel och Svår är det tre i taget, som förr i tiden, och det gör leken svårare att ta sig igenom. Om det var så du lärde dig finns det en sida som öppnar direkt med [patiens med tre kort](#solitaire-turn-3).

## Harpan, den långa

[[spider]] spelas med två kortlekar och tio högar. I stället för att lägga korten på grundhögarna ett och ett bygger du en hel färg i en hög, från kung till ess, och den försvinner av sig själv från bordet. Gör det åtta gånger så har du vunnit.

Hur svårt det är beror på antalet färger. [Harpan med en färg](#spider-1-suit) är ett lugnt spel där vilket kort som helst passar på vilket kort som helst som är ett högre. Med två färger, Medel, stannar de flesta. Och [Harpan med fyra färger](#spider-4-suits) är det riktiga provet: det kan ta en timme, och du behöver varenda tom hög du kan få.

## FreeCell, tänkarens patiens

[[freecell]] delar ut alla kort uppvända från början, så det finns ingen tur i det du ser. Du har fyra fria celler att parkera ett kort i medan du jobbar, och fyra grundhögar att bygga upp. Nästan varje giv går att vinna, och det gör den till den rättvisaste patiensen som finns. Förlorar du var det ett drag du själv gjorde, och nästa gång ser du det komma.

## Snabba patienser för en kort paus

Ont om tid? De här tre tar bara några minuter var.

[[pyramid]] lägger ut korten i en triangel. Ta bort par som blir 13 tillsammans (damen räknas som 12, knekten 11, kungen går för sig själv) och rensa pyramiden ända ner.

[[tripeaks]] har tre toppar av kort. Ta vilket kort som helst som är ett högre eller lägre än kortet på högen och håll serien igång så länge du kan. Det är långa serier som vinner.

[[golf]] fungerar som TriPeaks, men korten ligger uppvända i sju kolumner med fem i varje. På Lätt räknas kung och ess som grannar; på Svår stoppar en kung serien direkt. Den är kort, och svårare än den ser ut.

## Mahjong, versionen med brickor

[[mahjong]] är inget kortspel, men du spelar det ensam och idén är densamma: rensa bordet ett par i taget. Välj två fria brickor som är lika så försvinner de. En bricka är fri när inget ligger på den och en sida är öppen. Vår är målad som blått och vitt porslin.

## En ny giv varje dag

Varje patiens här har en dagens giv. Vid midnatt får alla samma kort, så du kan spela dagens och sedan jämföra din tid och dina drag med en kompis. Spela varje dag så växer din svit. På vår sida med [dagliga pussel](@daily) finns alla samlade. Missar du en dag tar sviten inte slut direkt: varje dag du klarar alla dagliga spel får du en sköld, och skölden räddar en missad dag.

## Fast? Fråga Hops

När du inte ser något drag, tryck på Hops så visar han det bästa och säger varför. Han finns där för att du ska lära dig, så snart ser du de dragen själv. Och gör du fel tar Ångra tillbaka draget.

## Vilken patiens ska du börja med?

- Du vill bara spela kort: [[solitaire]] på Lätt.
- Du har en halvtimme och en kopp te: [[spider]] med två färger.
- Du gillar spel som går att vinna om du tänker tillräckligt: [[freecell]].
- Fem minuter på bussen: [[tripeaks]] eller [[pyramid]].
- Du föredrar brickor framför kort: [[mahjong]].

## Några tips

**Klondike:** vänd upp de nedvända korten först. Ett drag som frigör ett kort är nästan alltid bättre än ett som bara flyttar runt kort.

**Klondike:** skynda inte med att fylla en tom hög med vilket kort som helst. Spara den till en kung, helst en med en användbar serie under.

**Harpan:** bygg i samma färg när du kan. Serier i blandade färger ser ut som framsteg, men du kan inte flytta dem i ett stycke.

**FreeCell:** varje fri cell du fyller gör nästa drag svårare. Planera några drag framåt innan du parkerar ett kort.

**TriPeaks:** när du kan välja, ta kortet som vänder upp ett nedvänt kort. Fler öppna kort betyder längre serier.

## Vanliga frågor

**Är de här patienserna gratis?**
Ja. Alla är gratis att spela och du behöver inget konto. Skapa ett om du vill spara dina bästa tider och sviter på alla dina enheter.

**Vad är skillnaden mellan patiens, Harpan och FreeCell?**
Patiens (Klondike) har dolda kort och en kortlek. Harpan använder två kortlekar och du bygger hela färger i högarna. FreeCell visar alla kort från början och ger dig fyra celler att parkera kort i, så det är nästan bara skicklighet.

**Vilken patiens är svårast?**
Harpan med fyra färger tar längst tid att vinna. Klondike med tre kort i taget är svårast att vinna över huvud taget, eftersom vissa givar helt enkelt inte går ut.

**Går varje patiens att vinna?**
Inte varje Klondike-giv. FreeCell är undantaget: nästan varje giv går att vinna med rätt drag.

**Funkar patiens på mobilen?**
Ja. Tryck på ett kort för att skicka det till bästa stället, eller dra det dit du vill ha det. Alla spel funkar med fingret lika bra som med musen.`,
};
export default text;
