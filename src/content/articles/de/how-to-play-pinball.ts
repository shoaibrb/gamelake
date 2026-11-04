import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "flipper-spielen",
  game: "pinball",
  title: "Flipper spielen: Regeln, Steuerung und Punkte",
  seoTitle: "Flipper spielen: Regeln, Steuerung, Punkte | GameLake",
  description:
    "So spielst du Flipper: Kugel mit dem Abzug starten, mit den Flippern im Spiel halten, Punkte an Bumpern, Bahnen und Zielen, Multiball. Gratis online.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Beim Flipper **schießt du die Kugel mit dem Abzug ab** und hältst sie dann mit den **zwei Flippern** unten im Spiel. Alles, was die Kugel berührt (Bumper, Ziele, Bahnen, Rampen oder Löcher), bringt Punkte. Fällt die Kugel an den Flippern vorbei, ist sie **im Aus**; meistens hast du **drei Kugeln**, und das Spiel endet, wenn die letzte ins Aus geht. Ziel ist die höchste Punktzahl.",
  sections: [
    {
      heading: "Was ist Flipper?",
      blocks: [
        {
          type: "p",
          text: "Flipper (englisch Pinball) wird auf einem schrägen Tisch mit einer Stahlkugel gespielt. Die Schwerkraft zieht die Kugel zu dir herunter, und die einzige Möglichkeit, sie wieder hochzuschicken, sind zwei flache Hebel, die **Flipper**. Auf dem Tisch verteilt gibt es Dinge zum Treffen, die jeweils Punkte bringen, und die meisten Tische haben eine Reihe von Aufgaben (diese Bahnen aufleuchten lassen, jene Ziele umwerfen), die größere Belohnungen freischalten.",
        },
        {
          type: "p",
          text: "Eine Ziellinie gibt es nicht. Jedes Spiel ist ein Wettlauf gegen das Aus: Je länger du die Kugel im Spiel hältst und je besser du zielst, desto höher deine Punktzahl. Deshalb kann ein Spiel 30 Sekunden dauern und das nächste zehn Minuten.",
        },
      ],
    },
    {
      heading: "Die Teile eines Flippertischs",
      blocks: [
        {
          type: "p",
          text: "Jeder Tisch ist anders, aber die meisten haben dieselben Grundteile. Hier sind sie auf dem See-Tisch von GameLake:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "hop",
              "drops",
              "saucer",
              "orbits",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "Der Flippertisch von GameLake von oben. Oben drei Bahnen zwischen vier Pfosten. Darunter drei rosa Lotus-Bumper. An der linken Wand drei rosa Ziele mit H, O und P. In der Mitte eine Reihe aus vier Seerosen-Zielen. Rechts ein rundes Loch in einem Baumstamm. Zwei Seitenkanäle führen an der linken und rechten Wand hinauf. Unten zwei dreieckige Schleudern über zwei limettengrünen Flippern, und zwischen den Flippern das Aus.",
          caption:
            "Die wichtigsten Teile des Tischs. Die Abschussbahn mit dem Abzug verläuft an der rechten Seite hinauf.",
        },
        {
          type: "ul",
          items: [
            "**Abzug und Abschussbahn:** die Feder rechts, die jede neue Kugel abschießt.",
            "**Flipper:** deine Steuerung. Jeder schwingt nach oben, wenn du seine Taste drückst.",
            "**Bumper:** runde Pfosten, die die Kugel wegschießen, sobald sie sie berühren. Auf GameLake sind es Lotusblüten.",
            "**Schleudern (Slingshots):** die Dreiecke über den Flippern. Ihre Gummiseiten schleudern die Kugel quer über den Tisch.",
            "**Bahnen und Rollover:** schmale Kanäle, durch die die Kugel rollt. Hier die drei Seerosen-Bahnen oben.",
            "**Ziele:** Dinge zum Treffen. Stehziele (H, O und P) bleiben stehen; Fallziele (die Seerosen) klappen beim Treffer nach unten weg.",
            "**Saucer:** ein Loch, das die Kugel kurz festhält und wieder hinausschießt. Auf diesem Tisch ist es Hops' hohler Baumstamm.",
            "**Orbits:** lange Schleifen rund um den oberen Teil des Tischs, mit Eingang links oder rechts.",
            "**Innenbahnen, Außenbahnen und das Aus:** die Kanäle unten. Innenbahnen bringen die Kugel zurück zu einem Flipper; über die Außenbahnen und durch die Lücke zwischen den Flippern geht sie verloren.",
          ],
        },
      ],
    },
    {
      heading: "Die Kugel abschießen",
      blocks: [
        {
          type: "p",
          text: "Jede Kugel startet am Abzug in der Abschussbahn. Zieh den Abzug zurück und lass los: Je weiter du ziehst, desto kräftiger fliegt die Kugel die Bahn hinauf und rund um den oberen Teil des Tischs.",
        },
        {
          type: "table",
          head: ["Gerät", "So schießt du auf GameLake ab"],
          rows: [
            [
              "Handy oder Tablet",
              "Irgendwo auf dem Tisch nach unten ziehen und loslassen (oder auf die Abschussbahn tippen für einen mittleren Schuss).",
            ],
            [
              "Computer",
              "Leertaste (oder ↓) halten und loslassen. Je länger du hältst, desto weiter ziehst du.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Viele Tische belohnen einen perfekten Abschuss mit einem **Skill Shot**. Auf GameLake blinkt eine der drei oberen Bahnen orange, während die Kugel wartet. Zieh genau richtig weit, damit die Kugel durch diese Bahn fällt, und du bekommst **3.000 Punkte**.",
        },
      ],
    },
    {
      heading: "Die Flipper benutzen",
      blocks: [
        {
          type: "p",
          text: "Die linke Taste bewegt den linken Flipper, die rechte den rechten. Ein Flipper bleibt nur oben, solange du seine Taste hältst: Kurzes Tippen gibt einen kurzen Schlag, Halten hält den Flipper oben.",
        },
        {
          type: "table",
          head: ["Gerät", "Linker Flipper", "Rechter Flipper"],
          rows: [
            [
              "Handy oder Tablet",
              "Linke Tischhälfte berühren",
              "Rechte Hälfte berühren",
            ],
            ["Computer", "← oder Z", "→ oder M"],
          ],
        },
        {
          type: "p",
          text: "Du weißt nicht weiter? Drück auf **Zeig's mir**, und Hops markiert den nächsten Schuss und die Stelle auf dem Flipper, von der aus du ihn spielst (angeleitete Spiele zählen nicht für den Rekord). Zwei Dinge solltest du von Anfang an wissen. Erstens **fängt** ein hochgehaltener Flipper die Kugel: Lass sie auf einen Flipper rollen, den du oben hältst, dann bleibt sie unten am Flipper liegen, und du hast Zeit. Zweitens entscheidet die **Stelle**, an der die Kugel auf dem Flipper liegt, wohin sie fliegt. Das erklären die [Flipper-Tipps](/de/ratgeber/flipper-tipps/) mit Diagrammen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: ["up", "down"],
            balls: [{ x: 116, y: 609 }],
            labels: ["inlanes", "outlanes", "slings"],
          },
          alt: "Der untere Teil des Flippertischs. Der linke Flipper ist oben, und die Kugel liegt dort, wo der Flipper auf die Innenbahn darüber trifft. Beschriftungen zeigen auf die linke Innenbahn, die linke Außenbahn an der Wand und die Schleudern.",
          caption:
            "Wer den linken Flipper oben hält, fängt die Kugel dort, wo Flipper und Innenbahn sich treffen.",
        },
      ],
    },
    {
      heading: "So funktionieren die Punkte",
      blocks: [
        {
          type: "p",
          text: "Punkte gibt es für alles, was die Kugel trifft, aber die großen Punktzahlen kommen vom Erfüllen der Aufgaben. So viel ist alles auf dem Tisch von GameLake wert, vor dem Multiplikator:",
        },
        {
          type: "table",
          head: ["Was du triffst", "Punkte"],
          rows: [
            ["Schleuder", "30"],
            ["Lotus-Bumper", "100"],
            ["Seerosen-Fallziel", "400 (alle vier: +2.000)"],
            [
              "Ziel H, O oder P",
              "500, wenn es aufleuchtet (alle drei: +1.500, und Multiball leuchtet)",
            ],
            [
              "Seerosen-Bahn oben",
              "500, wenn sie aufleuchtet (alle drei: +1.000, und der Multiplikator steigt)",
            ],
            ["Orbit (linke oder rechte Schleife)", "1.000 (3.000 im Multiball)"],
            [
              "Hops' Stamm",
              "750 (2.500, wenn er Multiball startet, 5.000 für einen Jackpot im Multiball)",
            ],
            ["Skill Shot", "3.000"],
            ["Combo (zwei große Schüsse innerhalb von 4 Sekunden)", "500 × Combo-Zahl"],
          ],
          caption:
            "Jede Punktzahl wird mit dem aktuellen Multiplikator (×1 bis ×5) multipliziert.",
        },
        {
          type: "p",
          text: "Der **Multiplikator** ist die wichtigste Zahl auf dem Tisch. Jedes Mal, wenn alle drei oberen Bahnen leuchten, steigt er um eins, bis höchstens **×5**, und er multipliziert alles, Jackpots inklusive. Wenn die Kugel ins Aus geht, fällt er auf ×1 zurück, also bau ihn mit jeder Kugel früh auf. Beim Flippern wandert außerdem, welche oberen Bahnen leuchten, so kannst du die dunkle Bahn unter eine fallende Kugel schieben.",
        },
        {
          type: "p",
          text: "Geht eine Kugel ins Aus, bekommst du außerdem einen **Bonus am Ende der Kugel**: ein bisschen für jede Bahn, jedes Ziel und jeden Schuss, die du mit dieser Kugel geschafft hast, mal Multiplikator.",
        },
      ],
    },
    {
      heading: "Aus, Ball Save und Kickbacks",
      blocks: [
        {
          type: "p",
          text: "Eine Kugel ist verloren, wenn sie zwischen den Flippern (durch die Mitte) oder durch eine **Außenbahn** fällt, den äußeren Kanal an jeder Seitenwand. Der innere Kanal daneben, die **Innenbahn**, ist sicher: Er rollt die Kugel zurück auf einen Flipper.",
        },
        {
          type: "ul",
          items: [
            "**Ball Save:** In den ersten Sekunden nach jedem Abschuss kommt eine verlorene Kugel sofort zurück ins Spiel. Die Seerose zwischen den Flippern blinkt, solange er aktiv ist (15 Sekunden auf Leicht, 8 auf Mittel, 4 auf Schwer).",
            "**Kickbacks:** Leuchtet der Pfeil unten an einer Außenbahn, wird eine Kugel, die hineinfällt, wieder hochgeschossen. Wirf alle vier Seerosen um, damit beide leuchten. Auf Leicht leuchten sie immer und schalten sich von selbst wieder ein.",
          ],
        },
      ],
    },
    {
      heading: "Multiball und Jackpots",
      blocks: [
        {
          type: "p",
          text: "Multiball heißt, dass mehr als eine Kugel gleichzeitig auf dem Tisch ist, und hier gibt es die größten Punktzahlen. Triff die Ziele **H, O und P** links, damit Multiball aufleuchtet, und schieß die Kugel dann in **Hops' Stamm** rechts. Hops hält sie kurz fest, während zwei weitere Kugeln abgeschossen werden, und du bekommst 12 Sekunden Ball Save, um dich zurechtzufinden.",
        },
        {
          type: "p",
          text: "Solange mindestens zwei Kugeln im Spiel sind, zahlt der Stamm einen **Jackpot** von 5.000 Punkten (mal deinem Multiplikator). Nach einem Jackpot schießt du einen Orbit, damit er wieder aufleuchtet. Multiball endet, wenn nur noch eine Kugel übrig ist.",
        },
      ],
    },
    {
      heading: "Modi, der Tisch des Tages und der Online-Wettlauf",
      blocks: [
        {
          type: "table",
          head: ["Modus", "Kugeln", "Ball Save", "Was anders ist"],
          rows: [
            ["Leicht", "5", "15 s", "Flachere Neigung, Kickbacks immer an"],
            ["Mittel", "3", "8 s", "Der Standardtisch"],
            ["Schwer", "3", "4 s", "Steilerer, schnellerer Tisch"],
            [
              "Täglich",
              "3",
              "8 s",
              "Wie Mittel, mit demselben Tischglück für alle an diesem Tag",
            ],
            [
              "Wettlauf (online)",
              "3",
              "8 s",
              "3 Minuten gegen einen anderen Spieler auf demselben Tisch; die höchste Punktzahl gewinnt",
            ],
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Flipper als Anfänger?",
      "Schieß die Kugel mit dem Abzug ab und drück dann den Flipper auf der Seite, auf der die Kugel herunterkommt. Flippere nicht jedes Mal mit beiden; nimm nur den, auf den die Kugel zusteuert. Halte einen Flipper oben, um die Kugel zu fangen, wenn du einen Moment zum Nachdenken brauchst.",
    ],
    [
      "Was ist das Ziel beim Flipper?",
      "So viele Punkte wie möglich zu sammeln, bevor deine letzte Kugel ins Aus geht. Es gibt kein Level zum Abschließen: Die Punktzahl ist das Ergebnis, also spielst du, um deinen eigenen Rekord oder den von jemand anderem zu schlagen.",
    ],
    [
      "Wie viele Kugeln hat man beim Flipper?",
      "Die meisten Spiele geben dir drei Kugeln. Auf GameLake bekommst du drei auf Mittel und Schwer und fünf auf Leicht. Ball Save und Kickbacks können dir eine verlorene Kugel zurückgeben.",
    ],
    [
      "Was bedeutet Aus beim Flipper?",
      "Die Kugel ist im Aus (englisch drain), wenn sie unten vom Tisch fällt, entweder zwischen den Flippern oder seitlich durch eine Außenbahn, und diese Kugel ist dann vorbei.",
    ],
    [
      "Was ist Multiball beim Flipper?",
      "Multiball ist ein Modus mit zwei oder mehr Kugeln gleichzeitig im Spiel, meist mit Jackpots, die viel mehr bringen als normale Schüsse. Auf GameLake lässt du ihn mit den H-O-P-Zielen aufleuchten und startest ihn in Hops' Stamm.",
    ],
    [
      "Kann ich Flipper auf dem Handy spielen?",
      "Ja. Der Flipper auf GameLake ist fürs Handy gemacht: Berühr die linke oder rechte Tischhälfte zum Flippern und zieh nach unten zum Abschießen. Er ist kostenlos im Browser spielbar, ohne Download.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
