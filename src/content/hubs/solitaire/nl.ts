import type { HubText } from "../types";

/** solitaire hub, nl (1041 words of copy). */
const text: HubText = {
  ...{
  "lead": "Klondike, Spider, FreeCell en een paar snelle voor een korte pauze. Elke dag een nieuw spel.",
  "chips": [
    "Alles",
    "Klassiekers",
    "Lange spellen",
    "Korte spellen",
    "Spel van de dag"
  ],
  "card": {
    "h2": "De spellen van vandaag",
    "sub": "Vandaag dezelfde kaarten voor iedereen. Speel ze allemaal om je reeks te laten groeien",
    "clock": "Nieuwe spellen over"
  },
  "special": [
    {
      "h2": "Kies hoe moeilijk",
      "items": [
        {
          "name": "Patience, één kaart",
          "line": "Makkelijk, één kaart tegelijk"
        },
        {
          "name": "Patience, drie kaarten",
          "line": "Zoals vroeger"
        },
        {
          "name": "Spider, 1 kleur",
          "line": "Rustig beginnen"
        },
        {
          "name": "Spider, 2 kleuren",
          "line": "Waar de meesten blijven"
        },
        {
          "name": "Spider, 4 kleuren",
          "line": "De echte test"
        },
        {
          "name": "FreeCell",
          "line": "Bijna elk spel is te winnen"
        }
      ]
    }
  ],
  "moreH2": "Meer voor kaartspelers",
  "guidesH2": "Uitleg over patience"
},
  md: `# Gratis patience spelen online

Patience is het kaartspel dat je in je eentje speelt, en er is er niet maar één. Hier staan ze allemaal: de klassieke Klondike die iedereen kent, Spider voor als je tijd hebt, FreeCell voor als je wilt nadenken en een paar snelle voor een korte pauze. Ze zijn gratis, er valt niets te downloaden en ze werken in de browser op je telefoon of computer.

## Klondike, de klassieker

Als de meeste mensen patience zeggen, bedoelen ze Klondike, en dat is onze [[solitaire]]. Je hebt zeven stapels, de bovenste kaart van elke stapel open en de rest dicht. Je legt aflopend aan in afwisselende kleuren, rood op zwart op rood, en verplaatst hele reeksen tussen de stapels. Elke aas gaat naar boven naar de aflegstapels, en daar bouw je elke kleur op van aas tot heer. Zijn alle 52 kaarten thuis, dan heb je gewonnen.

Op Makkelijk draai je de stapel steeds één kaart om. Op Gemiddeld en Moeilijk zijn het er drie tegelijk, zoals vroeger, en dan kom je lastiger door de stapel. Heb je het zo geleerd, dan is er een pagina die meteen opent met [patience met drie kaarten](#solitaire-turn-3).

## Spider Solitaire, de lange

[[spider]] speel je met twee kaartspellen en tien stapels. In plaats van kaarten één voor één af te leggen, bouw je in een stapel een hele kleur van heer tot aas, en die verdwijnt vanzelf van tafel. Doe dat acht keer en je hebt gewonnen.

Hoe moeilijk het is, hangt af van het aantal kleuren. [Spider met 1 kleur](#spider-1-suit) is een rustig spel waarin elke kaart op elke kaart past die één hoger is. Met twee kleuren, het gemiddelde niveau, blijven de meeste mensen hangen. En [Spider met 4 kleuren](#spider-4-suits) is de echte test: dat kan een uur duren, en je hebt elke lege stapel nodig die je kunt krijgen.

## FreeCell, de denker

[[freecell]] deelt vanaf het begin alle kaarten open uit, dus in wat je ziet zit geen geluk. Je hebt vier vrije vakjes om een kaart even te parkeren terwijl je bezig bent, en vier aflegstapels om op te bouwen. Bijna elk spel is te winnen, en dat maakt het de eerlijkste patience die er is. Verlies je, dan lag het aan een zet van jezelf, en de volgende keer zie je hem aankomen.

## Snelle patiences voor een korte pauze

Weinig tijd? Deze drie duren elk maar een paar minuten.

[[pyramid]] legt de kaarten neer in een driehoek. Pak paren weg die samen 13 zijn (een vrouw telt als 12, een boer als 11, een heer gaat in zijn eentje) en ruim de piramide op tot onderaan.

[[tripeaks]] heeft drie toppen van kaarten. Pak elke kaart die één hoger of lager is dan de kaart op de stapel en houd de reeks zo lang mogelijk gaande. Lange reeksen winnen het spel.

[[golf]] werkt als TriPeaks, maar de kaarten liggen open in zeven rijen van vijf. Op Makkelijk tellen heer en aas als buren; op Moeilijk stopt een heer de reeks meteen. Het is kort, en moeilijker dan het lijkt.

## Mahjong, de versie met stenen

[[mahjong]] is geen kaartspel, maar je speelt het alleen en het idee is hetzelfde: de tafel paar voor paar leegmaken. Kies twee vrije, gelijke stenen en ze verdwijnen. Een steen is vrij als er niets op ligt en één kant open is. Die van ons is beschilderd als blauw-wit porselein.

## Elke dag een nieuw spel

Elke patience hier heeft een spel van de dag. Om middernacht krijgt iedereen dezelfde kaarten, dus je kunt dat van vandaag spelen en daarna je tijd en zetten vergelijken met een vriend. Speel elke dag en je reeks groeit. Op onze pagina met [dagelijkse puzzels](@daily) staan ze allemaal bij elkaar.

## Vast? Vraag het Hops

Zie je geen zet meer, tik dan op Hops: hij laat je de beste zien en vertelt waarom. Hij is er om je te helpen leren, dus al snel zie je die zetten zelf. En als je je vergist, draait Ongedaan maken de zet terug.

## Met welke patience begin je?

- Je wilt gewoon kaarten: [[solitaire]] op Makkelijk.
- Je hebt een halfuur en een kop thee: [[spider]] met twee kleuren.
- Je houdt van spellen die je wint als je goed genoeg nadenkt: [[freecell]].
- Vijf minuten in de bus: [[tripeaks]] of [[pyramid]].
- Je hebt liever stenen dan kaarten: [[mahjong]].

## Een paar tips

**Klondike:** draai eerst de dichte kaarten om. Een zet die er een vrijmaakt, is bijna altijd beter dan een zet die alleen kaarten verschuift.

**Klondike:** vul een lege stapel niet te snel met zomaar een kaart. Bewaar hem voor een heer, het liefst een met een handige reeks eronder.

**Spider:** bouw in dezelfde kleur zodra het kan. Reeksen met gemengde kleuren lijken vooruitgang, maar je kunt ze niet in één keer verplaatsen.

**FreeCell:** elk vrij vakje dat je vult, maakt de volgende zet lastiger. Denk een paar zetten vooruit voordat je een kaart parkeert.

**TriPeaks:** heb je de keus, pak dan de kaart waardoor er een dichte kaart omgaat. Meer open kaarten betekent langere reeksen.

## Vragen die mensen stellen

**Zijn deze patiencespellen gratis?**
Ja. Ze zijn allemaal gratis te spelen en je hebt geen account nodig. Maak er een als je je beste tijden en reeksen op elk apparaat wilt bewaren.

**Wat is het verschil tussen patience, Spider en FreeCell?**
Patience (Klondike) heeft dichte kaarten en één kaartspel. Spider gebruikt twee kaartspellen en je bouwt hele kleuren in de stapels. FreeCell laat vanaf het begin alle kaarten zien en geeft je vier vakjes om kaarten te parkeren, dus het is bijna helemaal vaardigheid.

**Welke patience is het moeilijkst?**
Spider met vier kleuren duurt het langst om te winnen. Klondike met drie kaarten tegelijk is het moeilijkst om überhaupt te winnen, omdat sommige spellen gewoon niet uit te spelen zijn.

**Is elk patiencespel te winnen?**
Niet elk Klondike-spel. FreeCell is de uitzondering: bijna elk spel is met de juiste zetten te winnen.

**Werkt patience op mijn telefoon?**
Ja. Tik op een kaart om hem naar de beste plek te sturen, of sleep hem waar je hem wilt hebben. Elk spel werkt met je vinger net zo goed als met de muis.`,
};
export default text;
