import type { TranslatedArticle } from "../types";

/** One peak in the middle of a game: the 8♣ is already gone from the bottom row. */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "7s", "9s"]];

const article: TranslatedArticle = {
  source: "tripeaks-solitaire-strategy",
  slug: "tripeaks-solitaer-strategie",
  game: "tripeaks",
  title: "TriPeaks-Solitär-Strategie: 7 Tipps für längere Serien",
  seoTitle: "TriPeaks-Solitär-Strategie: 7 Tipps | GameLake",
  description:
    "Öfter gewinnen bei TriPeaks: zuerst verdeckte Karten umdrehen, die längste Serie planen, alle drei Gipfel abtragen und vor dem Ziehen vorausdenken.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Die beste TriPeaks-Strategie: **Dreh zuerst verdeckte Karten um.** Passen zwei Karten auf den Ablagestapel, spiel die, die eine verdeckte Karte freilegt, denn jede neue Karte ist eine neue Möglichkeit weiterzumachen. Such vor jedem Zug **die längste Serie**, die du sehen kannst, trag **alle drei Gipfel** ab und **denk voraus, bevor du vom Talon ziehst**, indem du Karten aufhebst, die als Brücke zur nächsten dienen. Lange Serien und übrige Talonkarten bringen außerdem die meisten Punkte.",
  sections: [
    {
      heading: "1. Leg zuerst verdeckte Karten frei",
      blocks: [
        {
          type: "p",
          text: "Bei TriPeaks kannst du nur mit den Karten planen, die du siehst, und 18 der 28 liegen am Anfang verdeckt. Ein Zug, der **eine Karte umdreht**, bringt dir neue Information und eine neue Chance weiterzumachen; ein Zug, der nichts freilegt, verbraucht nur eine Karte. Passen zwei Karten, ist die, die etwas freilegt, meistens die bessere.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PEAK,
            stock: 15,
            waste: "8d",
            labels: ["Talon", "Ablage"],
            ring: ["7s"],
            warn: ["9s"],
          },
          alt: "Ein TriPeaks-Gipfel mit der Karo 8 auf dem Ablagestapel. In der unteren Reihe ist die Pik 7 hellgrün und die Pik 9 orange umrandet. Die Karo 6 über der 7 ist abgedunkelt, noch von ihr verdeckt.",
          caption: "7♠ und 9♠ passen beide auf die 8♦. Spiel die 7♠: Sie legt die Karte darüber frei (hier die 6♦, die als Nächstes passt). Die 9♠ legt noch nichts frei.",
        },
        {
          type: "p",
          text: "Im Bild sind die abgedunkelten Karten zu sehen, damit du dem Beispiel folgen kannst; im Spiel liegen sie verdeckt. Die 6♦ dreht sich um, sobald die 7♠ weg ist, und passt sofort darauf. Hättest du die 9♠ gespielt, wäre die Serie dort zu Ende gewesen.",
        },
      ],
    },
    {
      heading: "2. Finde die längste Serie, die du sehen kannst",
      blocks: [
        {
          type: "p",
          text: "Jede Karte einer Serie bringt 10 Punkte mehr als die vorige, also bringt **eine Serie von 10 Karten 550 Punkte, zwei Serien von 5 dagegen nur 300**. Geh vor dem Spielen alle Wege durch die offenen Karten durch: 7, 8, 9, 10 ist besser, als bei der 8 aufzuhören, und eine Serie darf umkehren (7, 8, 7, 6), wann immer das weiter führt.",
        },
        {
          type: "tip",
          text: "Zähl auch die Karten mit, die du unterwegs umdrehst. Eine Serie, die neben einer frisch umgedrehten Karte endet, ist oft noch nicht vorbei.",
        },
      ],
    },
    {
      heading: "3. Trag alle drei Gipfel ab",
      blocks: [
        {
          type: "p",
          text: "Es ist verlockend, die Gipfel einzeln abzuräumen, aber ein Gipfel, den du links liegen lässt, hält seine verdeckten Karten bis zum Schluss fest, und das könnten genau die sein, die du brauchst. Verteil deine Züge so, dass sich auf **allen** Gipfeln Karten umdrehen. Je mehr offene Karten in der Auslage liegen, desto mehr Möglichkeiten hast du bei jeder neuen Karte auf dem Ablagestapel.",
        },
      ],
    },
    {
      heading: "4. Heb deine Brückenkarten auf",
      blocks: [
        {
          type: "p",
          text: "Manchmal passt eine Karte jetzt, ist aber die einzige offene Karte, die auf die nächste Talonkarte passen oder später zwei Gruppen von Karten verbinden wird. Sie als letzte Karte einer kurzen Serie zu spielen, verschenkt sie. Geht eine Serie sowieso gleich zu Ende, überleg dir, welche offenen Karten du für die Zeit nach dem nächsten Ziehen behalten willst.",
        },
        {
          type: "p",
          text: "Deshalb sagt **Zeig's mir** manchmal, dass eine Karte zwar passt, aber jetzt gespielt in eine Sackgasse führt: Zuerst zu ziehen hebt sie für später auf.",
        },
      ],
    },
    {
      heading: "5. Denk voraus, bevor du ziehst",
      blocks: [
        {
          type: "p",
          text: "Der Talon wird nur einmal durchgespielt, und jedes Ziehen beendet deine Serie. Bevor du ihn antippst:",
        },
        {
          type: "ol",
          items: [
            "Prüf **alle** freien Karten auf den drei Gipfeln. Eine Karte ganz rechts übersieht man leicht.",
            "Frag dich, was du brauchst: Welche Ränge würden unter den Karten, die du siehst, eine lange Serie starten?",
            "Denk daran, dass es jeden Rang viermal gibt. Liegen schon drei Buben auf dem Ablagestapel, verlass dich nicht auf den letzten, um eine einzelne 10 und eine Dame zu retten.",
            "Zieh, wenn nichts hilft. Jede Karte, die beim Sieg noch im Talon liegt, ist 25 Punkte wert, früh fertig zu werden lohnt sich also.",
          ],
        },
      ],
    },
    {
      heading: "6. Vorsicht mit König und Ass auf Schwer",
      blocks: [
        {
          type: "p",
          text: "Auf Leicht, Mittel und im Täglich-Modus sind König und Ass Nachbarn, Serien können also von der Dame über König und Ass bis zur 2 laufen. Auf **Schwer** nicht: Auf ein Ass passt nur eine 2 und auf einen König nur eine Dame, das macht sie zu natürlichen Sackgassen. Leg die Karten um sie herum früh frei und versuch, sie am Ende einer Serie zu spielen statt mittendrin.",
        },
      ],
    },
    {
      heading: "7. Lern mit Zurück und Zeig's mir",
      blocks: [
        {
          type: "p",
          text: "Jedes Spiel auf GameLake wurde von einem Löser geprüft, ist also immer zu gewinnen. Gehen dir die Züge aus, geh mit **Zurück** bis zur letzten großen Entscheidung und probier die andere Karte, oder tippe auf **Dieses Spiel nochmal**. **Zeig's mir** zeigt einen Zug, mit dem das Spiel gewinnbar bleibt, und erklärt ihn, ohne verdeckte Karten zu verraten. Spiel ein paar Runden damit, und du erkennst dieselben Muster bald selbst.",
        },
        {
          type: "p",
          text: "Neu dabei? Fang mit den [Regeln von TriPeaks-Solitär](/de/ratgeber/tripeaks-solitaer-regeln/) an. Dieselbe Planung hilft bei [Golf-Solitär](/de/ratgeber/golf-solitaer-strategie/) und [Solitär Pyramide](/de/ratgeber/solitaer-pyramide-strategie/), und unsere [Tricks für Solitär](/de/ratgeber/solitaer-gewinnen-tricks/) behandeln das klassische Spiel. Dann [spiel TriPeaks-Solitär](/de/spiele/tripeaks-solitaer/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie für TriPeaks?",
      "Dreh zuerst verdeckte Karten um, such vor dem Spielen die längste Serie, trag alle drei Gipfel ab und prüf alle offenen Karten, bevor du vom Talon ziehst.",
    ],
    [
      "Welche Karte spiele ich, wenn zwei passen?",
      "Meist die, die eine verdeckte Karte umdreht. Tut das keine, spiel die, die die längste sichtbare Serie startet, und heb die andere als Brücke für später auf.",
    ],
    [
      "Wie holt man bei TriPeaks viele Punkte?",
      "Mit langen Serien: Jede Karte einer Serie bringt 10 mehr als die vorige, eine Serie von 10 ist also 550 wert. Räum Gipfelkarten für die Boni ab, gewinn mit übrigen Talonkarten (je 25) und sei auf einer schwereren Stufe schnell.",
    ],
    [
      "Sollte man früh vom Talon ziehen?",
      "Nur wenn nichts Sinnvolles passt. Jedes Ziehen beendet deine Serie, und jede Talonkarte, die du nicht brauchst, bringt beim Sieg Punkte.",
    ],
    [
      "Ist TriPeaks Glück oder Können?",
      "Beides. Die verdeckten Karten und die Reihenfolge im Talon sind Glück, aber welche Karte du spielst und wann du ziehst, ist Können. Jedes Spiel auf GameLake lässt sich mit den richtigen Zügen gewinnen.",
    ],
  ],
  related: ["how-to-play-tripeaks-solitaire", "golf-solitaire-strategy", "pyramid-solitaire-strategy", "how-to-win-solitaire"],
};

export default article;
