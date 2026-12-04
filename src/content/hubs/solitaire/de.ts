import type { HubText } from "../types";

/** solitaire hub, de (1009 words of copy). */
const text: HubText = {
  ...{
  "lead": "Klondike, Spider, FreeCell und ein paar schnelle für die kurze Pause. Jeden Tag ein neues Spiel.",
  "chips": [
    "Alle",
    "Klassiker",
    "Lange Spiele",
    "Kurze Spiele",
    "Tagesspiel"
  ],
  "card": {
    "h2": "Die Spiele von heute",
    "sub": "Heute für alle dieselben Karten. Spiel sie alle, damit deine Serie wächst",
    "clock": "Neue Spiele in"
  },
  "special": [
    {
      "h2": "Wie schwer soll es sein?",
      "items": [
        {
          "name": "Solitär, eine Karte",
          "line": "Leicht, immer eine Karte"
        },
        {
          "name": "Solitär, drei Karten",
          "line": "Wie früher"
        },
        {
          "name": "Spider, 1 Farbe",
          "line": "Ein sanfter Einstieg"
        },
        {
          "name": "Spider, 2 Farben",
          "line": "Da bleiben die meisten"
        },
        {
          "name": "Spider, 4 Farben",
          "line": "Die echte Prüfung"
        },
        {
          "name": "FreeCell",
          "line": "Fast jedes Spiel ist lösbar"
        }
      ]
    }
  ],
  "moreH2": "Mehr für Kartenspieler",
  "guidesH2": "Solitär-Anleitungen"
},
  md: `# Kostenlose Solitär-Spiele online

Solitär ist das Kartenspiel, das du allein spielst, und es gibt mehr als eins. Hier sind alle unsere: der klassische Klondike, den jeder kennt, Spider für Tage mit Zeit, FreeCell für Momente, in denen du nachdenken willst, und ein paar schnelle für die kurze Pause. Sie sind kostenlos, es gibt nichts herunterzuladen, und sie laufen im Browser auf dem Handy oder am Computer.

## Klondike, der Klassiker

Wenn die meisten Leute Solitär sagen, meinen sie Klondike, und das ist unser [[solitaire]]. Du hast sieben Stapel, die oberste Karte jeweils offen und der Rest verdeckt. Du legst abwärts in wechselnden Farben an, Rot auf Schwarz auf Rot, und verschiebst ganze Reihen zwischen den Stapeln. Jedes Ass kommt nach oben auf die Ablagestapel, und dort baust du jede Farbe vom Ass bis zum König auf. Sind alle 52 Karten zu Hause, hast du gewonnen.

Auf Leicht deckst du vom Talon immer eine Karte auf. Auf Mittel und Schwer sind es drei auf einmal, wie früher, und dadurch kommst du schwerer durch den Talon. Wenn du es so gelernt hast, gibt es eine Seite, die gleich mit [Solitär mit drei Karten](#solitaire-turn-3) startet.

## Spider Solitär, das lange

[[spider]] spielt man mit zwei Kartenspielen und zehn Stapeln. Statt die Karten einzeln auf die Ablage zu legen, baust du in einem Stapel eine ganze Farbe vom König bis zum Ass, und die verschwindet von allein vom Tisch. Schaffst du das achtmal, hast du gewonnen.

Wie schwer es ist, hängt von den Farben ab. [Spider mit einer Farbe](#spider-1-suit) ist ein gemütliches Spiel, in dem jede Karte auf jede Karte passt, die einen Wert höher ist. Mit zwei Farben, der mittleren Stufe, bleiben die meisten hängen. Und [Spider mit vier Farben](#spider-4-suits) ist die echte Prüfung: Das kann eine Stunde dauern, und du brauchst jeden leeren Stapel, den du kriegen kannst.

## FreeCell, das zum Nachdenken

[[freecell]] teilt von Anfang an alle Karten offen aus, also steckt in dem, was du siehst, kein Glück. Du hast vier freie Zellen, in denen du beim Arbeiten eine Karte parken kannst, und vier Ablagestapel zum Aufbauen. Fast jedes Spiel ist lösbar, und das macht es zum fairsten Solitär überhaupt. Verlierst du, lag es an einem Zug von dir, und beim nächsten Mal siehst du ihn kommen.

## Schnelle Solitär-Spiele für die kurze Pause

Wenig Zeit? Diese drei dauern jeweils nur ein paar Minuten.

[[pyramid]] legt die Karten in einem Dreieck aus. Nimm Paare weg, die zusammen 13 ergeben (die Dame zählt 12, der Bube 11, der König geht allein), und räum die Pyramide bis unten ab.

[[tripeaks]] hat drei Gipfel aus Karten. Nimm jede Karte, die um eins höher oder niedriger ist als die Karte auf dem Ablagestapel, und halte die Reihe so lange wie möglich am Laufen. Lange Reihen gewinnen das Spiel.

[[golf]] funktioniert wie TriPeaks, nur liegen die Karten offen in sieben Spalten zu je fünf. Auf Leicht gelten König und Ass als Nachbarn, auf Schwer stoppt ein König die Reihe sofort. Es ist kurz und schwerer, als es aussieht.

## Mahjong, die Version mit Steinen

[[mahjong]] ist kein Kartenspiel, aber du spielst es allein, und die Idee ist dieselbe: den Tisch Paar für Paar abräumen. Such dir zwei freie, gleiche Steine aus, und sie verschwinden. Ein Stein ist frei, wenn nichts auf ihm liegt und eine Seite offen ist. Unseres ist bemalt wie blau-weißes Porzellan.

## Jeden Tag ein neues Spiel

Jedes Solitär hier hat ein Tagesspiel. Um Mitternacht bekommen alle dieselben Karten, also kannst du das heutige spielen und danach deine Zeit und deine Züge mit einem Freund vergleichen. Spiel jeden Tag, und deine Serie wächst. Auf unserer Seite mit den [täglichen Rätseln](@daily) findest du alle zusammen.

## Festgefahren? Frag Hops

Wenn du keinen Zug mehr siehst, tipp auf Hops: Er zeigt dir den besten und sagt dir, warum. Er ist da, damit du dazulernst, also wirst du solche Züge bald selbst entdecken. Und wenn du dich vertust, nimmt Rückgängig den Zug zurück.

## Mit welchem Solitär anfangen?

- Du willst einfach Karten spielen: [[solitaire]] auf Leicht.
- Du hast eine halbe Stunde und eine Tasse Tee: [[spider]] mit zwei Farben.
- Du magst Spiele, die du gewinnst, wenn du genug nachdenkst: [[freecell]].
- Fünf Minuten im Bus: [[tripeaks]] oder [[pyramid]].
- Steine sind dir lieber als Karten: [[mahjong]].

## Ein paar Tipps

**Klondike:** Deck zuerst die verdeckten Karten auf. Ein Zug, der eine freilegt, ist fast immer besser als einer, der nur Karten umschichtet.

**Klondike:** Füll einen leeren Stapel nicht vorschnell mit irgendeiner Karte. Heb ihn dir für einen König auf, am besten einen mit einer brauchbaren Reihe darunter.

**Spider:** Bau in derselben Farbe, wann immer es geht. Reihen aus gemischten Farben sehen nach Fortschritt aus, aber du kannst sie nicht am Stück verschieben.

**FreeCell:** Jede freie Zelle, die du belegst, macht den nächsten Zug schwerer. Plan ein paar Züge voraus, bevor du eine Karte parkst.

**TriPeaks:** Wenn du die Wahl hast, nimm die Karte, durch die eine verdeckte umgedreht wird. Mehr offene Karten heißen längere Reihen.

## Was Leute oft fragen

**Sind diese Solitär-Spiele kostenlos?**
Ja. Alle kannst du kostenlos spielen, und du brauchst kein Konto. Leg eins an, wenn deine Bestzeiten und Serien auf jedem Gerät erhalten bleiben sollen.

**Was ist der Unterschied zwischen Solitär, Spider und FreeCell?**
Solitär (Klondike) hat verdeckte Karten und ein Kartenspiel. Spider nutzt zwei Kartenspiele, und du baust ganze Farben in den Stapeln. FreeCell zeigt von Anfang an alle Karten und gibt dir vier Zellen zum Parken, also ist es fast reines Können.

**Welches Solitär ist das schwerste?**
Spider mit vier Farben dauert am längsten. Klondike mit drei Karten ist am schwersten überhaupt zu gewinnen, weil manche Spiele schlicht nicht lösbar sind.

**Lässt sich jedes Solitär-Spiel gewinnen?**
Nicht jedes Klondike-Spiel, nein. FreeCell ist die Ausnahme: Fast jedes Spiel lässt sich mit den richtigen Zügen gewinnen.

**Funktioniert Solitär auf dem Handy?**
Ja. Tipp eine Karte an, um sie an den besten Platz zu schicken, oder zieh sie dorthin, wo du sie haben willst. Jedes Spiel funktioniert mit dem Finger genauso gut wie mit der Maus.`,
};
export default text;
