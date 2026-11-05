import type { CardsDiagram, TranslatedArticle } from "../types";

/** A Golf deal, column by column from the top card to the bottom (playable) one. */
const DEAL = [
  ["K♠", "4♦", "9♣", "2♥", "7♣"],
  ["3♣", "J♥", "6♠", "Q♦", "5♥"],
  ["8♦", "A♠", "10♣", "4♥", "9♦"],
  ["6♦", "Q♣", "2♠", "J♣", "8♠"],
  ["A♥", "7♦", "K♣", "3♥", "10♠"],
  ["5♣", "9♠", "4♣", "7♥", "J♦"],
  ["10♥", "2♣", "8♣", "A♦", "6♥"],
];

const piles: Pick<CardsDiagram, "top" | "topLabels"> = {
  top: [{ backs: 16 }, { card: "6♣" }, null, null, null, null, null],
  topLabels: [
    { from: 0, to: 0, text: "Talon" },
    { from: 1, to: 1, text: "Ablage" },
  ],
};

const article: TranslatedArticle = {
  source: "how-to-play-golf-solitaire",
  slug: "golf-solitaer-regeln",
  game: "golf",
  title: "Golf-Solitär: Regeln, Wertung und Par",
  seoTitle: "Golf-Solitär: Regeln und Wertung | GameLake",
  description:
    "Die Regeln von Golf-Solitär: sieben Spalten zu fünf Karten, einen Rang höher oder tiefer auf die Ablage, der Talon, König und Ass, Par und neun Löcher.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Bei Golf-Solitär (englisch Golf Solitaire) liegen **35 Karten offen in sieben Spalten zu je fünf**, und du räumst sie auf einen einzigen Ablagestapel ab. Die unterste Karte jeder Spalte darf auf den Ablagestapel, wenn sie **genau einen Rang höher oder niedriger** ist als dessen oberste Karte, egal welche Farbe: Eine 7 passt auf eine 6 oder eine 8. Passt nichts, deckst du eine neue Karte vom Talon auf. Wie beim echten Golf gilt: **weniger ist besser**, denn jedes Loch zählt die Karten, die liegen bleiben.",
  sections: [
    {
      heading: "Der Aufbau",
      blocks: [
        {
          type: "p",
          text: "Golf wird mit einem Blatt aus 52 Karten gespielt. Leg **sieben Spalten zu fünf Karten** aus, alle offen und so überlappend, dass du jede Karte lesen kannst: insgesamt 35 Karten. Die übrigen **17 Karten** bilden den Talon. Deck seine erste Karte auf, um den **Ablagestapel** zu beginnen; im Talon bleiben 16 Karten.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", ...piles, columns: DEAL.map((up) => ({ up })), numbers: true },
          alt: "Ein Golf-Solitär-Spiel: sieben Spalten mit je fünf offenen Karten. Darüber der verdeckte Talon und der Ablagestapel mit der Kreuz 6 obenauf.",
          caption: "Ein neues Spiel: sieben Spalten zu fünf, der Talon und die 6♣, mit der der Ablagestapel beginnt.",
        },
        {
          type: "p",
          text: "Auf GameLake liegen Talon und Ablagestapel unter den Spalten, und ein kleines Abzeichen am Talon zeigt, wie viele Karten noch darin sind.",
        },
      ],
    },
    {
      heading: "Die Regel: einen Rang höher oder niedriger",
      blocks: [
        {
          type: "p",
          text: "Bewegen lässt sich nur **die unterste Karte jeder Spalte** (die, auf der nichts liegt). Sie darf auf den Ablagestapel, wenn sie **genau einen Rang über oder unter** dessen oberster Karte liegt. Farbe und Rot oder Schwarz sind egal. Dann wird sie zur neuen obersten Karte, und die nächste muss auf sie passen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...piles,
            columns: DEAL.map((up) => ({ up })),
            ring: ["c0", "c1"],
            arrows: [["c1", "t1"]],
            numbers: true,
          },
          alt: "Dasselbe Spiel. Die Kreuz 7 unten in Spalte 1 und die Herz 5 unten in Spalte 2 sind hellgrün umrandet, und ein Pfeil legt die Herz 5 auf die Kreuz 6 auf dem Ablagestapel.",
          caption: "Auf die 6♣ kannst du die 7♣ oder die 5♥ spielen. Jede gespielte Karte legt die Karte darüber frei.",
        },
        {
          type: "p",
          text: "Du kannst also beliebig hoch und runter gehen: 6, 5, 6, 7, 8, 7… Jede gespielte Karte ist eine Karte weniger auf dem Tisch, und mehrere Züge hintereinander, ohne den Talon anzurühren, heißen **Serie**. Tippe eine freie Karte an oder zieh sie auf den Ablagestapel. Auf **Leicht** leuchten die passenden Karten auf.",
        },
      ],
    },
    {
      heading: "König und Ass auf jeder Stufe",
      blocks: [
        {
          type: "p",
          text: "An den Enden des Blatts unterscheiden sich die Golf-Regeln von Tisch zu Tisch am meisten. GameLake nutzt auf jeder Stufe eine andere Königsregel, von der freundlichsten bis zur strengsten traditionellen:",
        },
        {
          type: "table",
          head: ["Stufe", "Auf einen König", "Auf ein Ass", "Die Regel"],
          rows: [
            ["Leicht", "Dame oder Ass", "2 oder König", "König und Ass sind Nachbarn (Q–K–A–2)"],
            ["Mittel", "Dame", "2", "Nichts geht rundherum"],
            ["Schwer", "Nichts", "2", "Ein König auf der Ablage beendet die Serie"],
          ],
          caption: "Das Loch des Tages nutzt die Regeln von Mittel. Ein König darf immer auf eine Dame.",
        },
        {
          type: "tip",
          text: "Auf Schwer musst du nach einem König auf der Ablage als Nächstes vom Talon ziehen. Spiel Könige, wenn sowieso nichts anderes passt.",
        },
      ],
    },
    {
      heading: "Der Talon",
      blocks: [
        {
          type: "p",
          text: "Passt keine unterste Karte, tippe auf den Talon: Seine oberste Karte kommt offen auf den Ablagestapel und ist die Karte, auf die du spielst. Der Talon wird **nur einmal** durchgespielt, neu gemischt wird nicht. Du darfst auch ziehen, wenn noch etwas passt, und manchmal ist genau das der klügste Zug (siehe [Strategie-Ratgeber](/de/ratgeber/golf-solitaer-strategie/)).",
        },
        {
          type: "p",
          text: "Das Loch endet, wenn die Spalten leer sind oder der Talon aufgebraucht ist und keine unterste Karte mehr auf den Ablagestapel passt.",
        },
      ],
    },
    {
      heading: "Die Wertung eines Lochs",
      blocks: [
        {
          type: "p",
          text: "Golf wird gezählt wie Golf: **je weniger, desto besser**. Ein Loch zählt **einen Punkt für jede Karte, die in den Spalten bleibt**. Räumst du alle 35 ab, zählt es **minus eins für jede Talonkarte, die du nicht gebraucht hast**.",
        },
        {
          type: "table",
          head: ["Wie das Loch endete", "Wertung"],
          rows: [
            ["4 Karten in den Spalten übrig", "4"],
            ["1 Karte in den Spalten übrig", "1"],
            ["Spalten mit der letzten Talonkarte abgeräumt", "0"],
            ["Spalten abgeräumt, 5 Talonkarten übrig", "−5"],
          ],
          caption: "Das bestmögliche Loch ist −16: alle Karten abgeräumt, ohne eine einzige Talonkarte aufzudecken.",
        },
        {
          type: "p",
          text: "Jedes Loch hat außerdem ein **Par von 3, 4 oder 5**: ungefähr die Wertung, die ein solider Spieler bei diesem Spiel schafft. Einen besser nennt das Spiel **Birdie**, zwei besser **Eagle**; einen schlechter ist ein **Bogey**, zwei schlechter ein **Doppelbogey**.",
        },
      ],
    },
    {
      heading: "Eine Runde mit neun Löchern",
      blocks: [
        {
          type: "p",
          text: "Eine Runde hat **neun Löcher**, jedes mit einem anderen Spiel. Die Leiste über dem Tisch zeigt das **Loch** (1/9, 2/9…), sein **Par** und deinen bisherigen Stand gegenüber Par (E heißt: genau auf Par). Die **Scorekarte** unter dem Tisch füllt sich Loch für Loch: Löcher unter Par werden eingekreist, Löcher über Par eingerahmt, und am Ende steht das **Gesamt**. Nach jedem Loch tippst du auf **Nächstes Loch**.",
        },
        {
          type: "ul",
          items: [
            "Beende die Runde **auf Par oder darunter**, um sie zu gewinnen. Über Par zählt die Runde trotzdem als beendet.",
            "**Zurück** nimmt Züge während eines Lochs zurück. Gehen dir in einem Loch die Züge aus, kannst du immer noch zurücknehmen und einen anderen Weg probieren; ein abgeräumtes Loch ist eingetragen.",
            "**Neue Runde** teilt neun neue Löcher aus.",
          ],
        },
      ],
    },
    {
      heading: "Stufen, Loch des Tages und Zeig's mir",
      blocks: [
        {
          type: "table",
          head: ["Modus", "Königsregel", "Spiele"],
          rows: [
            ["Leicht", "König und Ass sind Nachbarn", "Die freundlichsten Spiele; passende Karten leuchten auf"],
            ["Mittel", "Eine Dame darf auf einen König", "Alle Spiele, die der Löser abräumen kann"],
            ["Schwer", "Nichts auf einen König", "Härtere Spiele, Par 4 oder 5"],
            ["Täglich", "Wie Mittel", "Ein Loch, jeden Tag für alle gleich"],
          ],
        },
        {
          type: "p",
          text: "Viele zufällige Golf-Spiele lassen sich gar nicht abräumen. Jedes Spiel auf GameLake wurde **von einem Löser** mit den Regeln seiner Stufe **geprüft**, also können alle 35 Karten immer weg. Das **Loch des Tages** zählt erst als geschafft, wenn du jede Karte abräumst; gehen dir die Züge aus, spiel das Loch noch einmal oder nimm ein paar Züge zurück.",
        },
        {
          type: "p",
          text: "Du kommst nicht weiter? Tippe auf **Zeig's mir**. Hops fragt den Löser nach dem Zug, der den Tisch abräumbar hält, hebt ihn hervor und sagt in einer Zeile, warum, zum Beispiel weil er die längere Serie startet oder eine nützliche Karte freilegt. Lässt sich nicht mehr alles abräumen, zeigt er den Zug, der die wenigsten Karten übrig lässt.",
        },
      ],
    },
    {
      heading: "Das erste Loch, Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "Schau dir die oberste Karte des Ablagestapels an und such alle untersten Karten, die einen Rang darüber oder darunter liegen.",
            "Bevor du tippst, verfolge jede Wahl ein paar Karten weiter: Welche hält die Serie länger am Laufen?",
            "Spiel die Serie, bis nichts mehr passt.",
            "Deck eine Talonkarte auf und schau noch einmal.",
            "Wiederhole das, bis die Spalten leer sind oder der Talon aufgebraucht ist, und tippe dann auf **Nächstes Loch**.",
          ],
        },
        {
          type: "p",
          text: "Lust auf mehr? Der [Golf-Solitär-Strategie-Ratgeber](/de/ratgeber/golf-solitaer-strategie/) zeigt, wie du lange Serien planst und wann du ziehst. Wenn dir solche Spiele gefallen: [TriPeaks-Solitär](/de/ratgeber/tripeaks-solitaer-regeln/) nutzt dieselbe Regel „einen höher oder tiefer“ auf drei Gipfeln, und bei [Solitär Pyramide](/de/ratgeber/solitaer-pyramide-regeln/) legst du Paare mit der Summe 13 ab. Oder [spiel jetzt Golf-Solitär](/de/spiele/golf-solitaer/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Golf-Solitär?",
      "Leg sieben Spalten mit je fünf offenen Karten aus und deck eine Talonkarte auf den Ablagestapel auf. Leg die unterste Karte einer beliebigen Spalte auf den Ablagestapel, wenn sie einen Rang höher oder niedriger ist als dessen oberste Karte, egal welche Farbe. Passt nichts, deck eine neue Talonkarte auf. Räum die Spalten ab, um die beste Wertung zu holen.",
    ],
    [
      "Wie wird Golf-Solitär gezählt?",
      "Weniger ist besser. Ein Loch zählt einen Punkt für jede Karte, die in den Spalten bleibt. Räumst du alle ab, zählt jede ungenutzte Talonkarte minus eins. Auf GameLake hat eine Runde neun Löcher, jedes mit Par 3, 4 oder 5.",
    ],
    [
      "Darf bei Golf-Solitär ein König auf ein Ass?",
      "Nur auf Leicht, wo König und Ass Nachbarn sind. Auf Mittel (und im Täglich-Modus) geht nichts rundherum, aber eine Dame darf auf einen König. Auf Schwer kommt auf einen König gar nichts.",
    ],
    [
      "Spielt die Farbe bei Golf-Solitär eine Rolle?",
      "Nein. Nur der Rang zählt: Jede 8 passt auf jede 7 oder 9.",
    ],
    [
      "Darf man den Talon mehrmals durchspielen?",
      "Nein. Beim Golf wird jede Talonkarte nur einmal aufgedeckt. Ist der Talon leer und passt keine unterste Karte, ist das Loch vorbei.",
    ],
    [
      "Ist jedes Golf-Solitär-Spiel lösbar?",
      "Nicht jedes zufällige Spiel, vor allem nicht mit strengen Königsregeln. Jedes Spiel auf GameLake wurde von einem Löser mit den Regeln seiner Stufe geprüft, also lassen sich immer alle Karten abräumen.",
    ],
  ],
  related: ["golf-solitaire-strategy", "how-to-play-tripeaks-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-solitaire"],
};

export default article;
