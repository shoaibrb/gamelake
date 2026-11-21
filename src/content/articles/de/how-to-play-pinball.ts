import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "flipper-spielen",
  game: "pinball",
  title: "Flipper spielen: Regeln, Steuerung und Punkte",
  seoTitle: "Flipper spielen: Regeln, Steuerung, Punkte | GameLake",
  description: "So spielst du Flipper: Kugel mit dem Abzug starten, mit den Flippern im Spiel halten, Punkte an Bumpern, Bahnen und Zielen, Multiball. Gratis online.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer: "Beim Flippern **schießt du die Kugel mit dem Abzug ab** und hältst sie mit den **zwei Flippern** unten im Spiel. Alles, was die Kugel trifft (Bumper, Ziele, Bahnen, Orbits oder Löcher), bringt Punkte. Fällt die Kugel an den Flippern vorbei, ist sie **im Aus**; meist hast du **drei Kugeln**, und das Spiel endet, wenn die letzte weg ist. Ziel ist der höchste Punktestand.",
  sections: [
    {
      heading: "Was ist Flipper?",
      blocks: [
        {
          type: "p",
          text: "Flipper wird auf einem schrägen Tisch mit einer Stahlkugel gespielt. Die Schwerkraft zieht die Kugel zu dir herunter, und dein einziges Mittel, sie wieder nach oben zu schicken, sind zwei flache Hebel: die **Flipper**. Überall auf dem Tisch gibt es etwas zu treffen, jedes mit eigenen Punkten, und die meisten Tische haben Aufgaben (diese Bahnen aufleuchten lassen, jene Ziele umwerfen, diesen Schuss treffen), die größere Belohnungen freischalten.",
        },
        {
          type: "p",
          text: "Es gibt keine Ziellinie. Jedes Spiel ist ein Wettlauf gegen das Aus: Je länger du die Kugel im Spiel hältst und je besser du zielst, desto höher dein Punktestand. Darum dauert ein Spiel mal 30 Sekunden und das nächste zehn Minuten.",
        },
      ],
    },
    {
      heading: "Die Teile eines Flippertischs",
      blocks: [
        {
          type: "p",
          text: "Jeder Tisch ist anders, aber die meisten haben dieselben Grundteile. Hier sind sie auf dem Tisch Mitternachtshimmel von GameLake:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "bay",
              "whirlpool",
              "light",
              "orbits",
              "scoops",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "Der Flippertisch Mitternachtshimmel von GameLake von oben. Oben vier Bahnen mit den Buchstaben S, T, A und R, darunter drei Bumper in Planetenform. Links die Kometenbucht: eine ummauerte Kammer mit drei kleinen Bumpern darin und einer breiten Öffnung, die zum rechten Flipper zeigt. An jeder Seite des Tischs führt eine Bahn hinauf und oben herum: links der linke Orbit mit einem Spinner, rechts die Teleskop-Bahn, jede mit einem Auswurfloch an ihrem Fuß. Rechts von der Mitte das runde Loch des Sternenstrudels, daneben an der Wand vier Ziele mit M, O, O und N. In der Mitte eine Reihe aus drei Fallzielen. Unten die Multiplikator-Lampen, zwei Schleudern über zwei elfenbeinfarbenen Flippern, auf jeder Seite eine Innen- und eine Außenbahn und dazwischen das Aus.",
          caption: "Die wichtigsten Teile des Tischs. Die Abschussbahn mit dem Abzug läuft rechts hoch.",
        },
        {
          type: "ul",
          items: [
            "**Abzug und Abschussbahn:** die Feder rechts, die jede neue Kugel abschießt.",
            "**Flipper:** deine Steuerung. Jeder geht hoch, wenn du seine Taste drückst.",
            "**Bumper:** runde Pfosten, die die Kugel wegstoßen, sobald sie sie berührt. Hier drei leuchtende Planeten unter den Bahnen oben und drei kleine in der Kometenbucht.",
            "**Schleudern (Slingshots):** die Dreiecke über den Flippern. Ihre Gummiseiten schießen die Kugel quer über den Tisch.",
            "**Bahnen:** schmale Gassen, durch die die Kugel rollt. Hier die vier S-T-A-R-Bahnen oben.",
            "**Orbits:** Bahnen, die an den Seiten des Tischs hinauf und oben herum führen. Im linken Orbit sitzt ein Spinner; der rechte ist die Teleskop-Bahn. Am Fuß jeder Bahn liegt ein **Auswurfloch**: Eine Kugel, die auf seine gestrichelte Platte rollt, fällt hinein und wird gerade die Bahn hinaufgeschossen. Eine Kugel, die einen Orbit hinaufgeht, kommt durch den anderen wieder herunter und rollt dabei über dessen Auswurfloch hinweg.",
            "**Kometenbucht:** eine ummauerte Tasche links mit drei kleinen Bumpern darin. Ihre breite Öffnung zeigt zum rechten Flipper, und ein Schuss hinein bringt viel.",
            "**Ziele:** Dinge zum Treffen. Feste Ziele (M, O, O und N, rechts) bleiben stehen; Fallziele (die drei in der Mitte) klappen beim Treffen weg.",
            "**Fangloch:** ein Loch, das die Kugel festhält. Auf diesem Tisch ist es der Sternenstrudel rechts von der Mitte. Er fängt die Kugel jedes Mal, hält sie kurz fest und schießt sie zum linken Flipper zurück; sind alle drei Fallziele unten, sperrt er die Kugel stattdessen ein.",
            "**Spinner:** die Klappe quer im linken Orbit. Sie dreht sich, wenn die Kugel durchrollt, und zählt jede Umdrehung.",
            "**Innenbahnen, Außenbahnen und Aus:** die Gassen unten. Innenbahnen führen die Kugel zu einem Flipper zurück; die Außenbahnen an den Rändern und die Lücke zwischen den Flippern kosten sie.",
          ],
        },
      ],
    },
    {
      heading: "Die Kugel abschießen",
      blocks: [
        {
          type: "p",
          text: "Jede Kugel liegt zuerst auf dem Abzug in der Abschussbahn. Zieh den Abzug zurück und lass los: Je weiter du ziehst, desto kräftiger fliegt die Kugel die Bahn hinauf und oben um den Tisch herum.",
        },
        {
          type: "table",
          head: [
            "Gerät",
            "So schießt du bei GameLake ab",
          ],
          rows: [
            [
              "Handy oder Tablet",
              "Irgendwo auf dem Tisch nach unten ziehen und loslassen (oder für einen mittleren Schuss auf die Abschussbahn tippen).",
            ],
            [
              "Computer",
              "Leertaste (oder ↓) halten und loslassen. Je länger du hältst, desto weiter ziehst du.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Viele Tische belohnen einen perfekten Abschuss mit einem **Skill Shot**. Bei GameLake blinkt eine der vier Bahnen oben, solange die Kugel wartet. Schieß mit genau der richtigen Kraft, damit sie durch diese Bahn fällt, und du bekommst **5.000 Punkte**.",
        },
      ],
    },
    {
      heading: "Die Flipper benutzen",
      blocks: [
        {
          type: "p",
          text: "Die linke Taste bewegt den linken Flipper, die rechte den rechten. Ein Flipper bleibt nur oben, solange du seine Taste hältst: Kurz tippen gibt einen kurzen Schlag, Halten lässt den Flipper oben.",
        },
        {
          type: "table",
          head: [
            "Gerät",
            "Linker Flipper",
            "Rechter Flipper",
          ],
          rows: [
            [
              "Handy oder Tablet",
              "Linke Tischhälfte berühren",
              "Rechte Hälfte berühren",
            ],
            [
              "Computer",
              "← oder Z",
              "→ oder M",
            ],
          ],
        },
        {
          type: "p",
          text: "Keine Ahnung, was als Nächstes? Tippe auf **Zeig's mir**, und Hops markiert den nächsten Schuss und die Stelle auf dem Flipper, von der aus du ihn triffst (angeleitete Spiele zählen nicht für den Rekord). Zwei Dinge solltest du von Anfang an wissen. Erstens **fängt** ein hochgehaltener Flipper die Kugel: Lass sie auf einen Flipper rollen, den du oben hältst, dann bleibt sie unten am Flipper liegen und du hast Zeit. Zweitens entscheidet die **Stelle**, an der die Kugel auf dem Flipper liegt, wohin sie fliegt. Das erklärt der [Ratgeber mit Flipper-Tipps](/de/ratgeber/flipper-tipps/) mit Grafiken.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: [
              "up",
              "down",
            ],
            balls: [
              { x: 155, y: 898 },
            ],
            labels: [
              "inlanes",
              "outlanes",
              "slings",
            ],
          },
          alt: "Der untere Teil des Flippertischs. Der linke Flipper ist oben, und die Kugel liegt dort, wo der Flipper an die Innenbahn darüber stößt. Beschriftungen zeigen die linke Innenbahn, die rechte Außenbahn neben der Abschussbahn und die Schleudern.",
          caption: "Wer den linken Flipper oben hält, fängt die Kugel dort, wo der Flipper an die Innenbahn stößt.",
        },
      ],
    },
    {
      heading: "So gibt es Punkte",
      blocks: [
        {
          type: "p",
          text: "Alles, was die Kugel trifft, bringt Punkte, aber die großen Punktzahlen kommen vom Erfüllen der Aufgaben. So viel ist auf dem GameLake-Tisch alles wert, vor dem Multiplikator:",
        },
        {
          type: "table",
          head: [
            "Was du triffst",
            "Punkte",
          ],
          rows: [
            [
              "Schleuder",
              "30",
            ],
            [
              "Spinner",
              "50 pro Umdrehung",
            ],
            [
              "Planeten-Bumper",
              "100, 50 oder 25 (jeder Planet zahlt seinen eigenen Wert)",
            ],
            [
              "Bumper in der Kometenbucht",
              "50",
            ],
            [
              "Fallziel",
              "400 (alle drei: +2.000 und das Einsperren im Sternenstrudel leuchtet)",
            ],
            [
              "Ziel M, O, O oder N",
              "500, wenn es aufleuchtet (alle vier: +2.500 und beide Kickbacks leuchten)",
            ],
            [
              "S-T-A-R-Bahn oben",
              "500, wenn sie aufleuchtet (alle vier: +1.500 und der Multiplikator steigt)",
            ],
            [
              "Linker Orbit",
              "1.000 (3.000 im Multiball)",
            ],
            [
              "Schuss in die Kometenbucht",
              "1.500 (3.000 im Multiball)",
            ],
            [
              "Teleskop-Bahn",
              "2.000 (4.000 im Multiball)",
            ],
            [
              "Sternenstrudel",
              "1.000; leuchtet das Einsperren, 1.500 pro eingesperrter Kugel und 5.000, wenn Multiball startet; 7.500 für einen Jackpot",
            ],
            [
              "Skill Shot",
              "5.000",
            ],
            [
              "Combo (große Treffer innerhalb von 4 Sekunden)",
              "500 × die Combo-Zahl",
            ],
          ],
          caption: "Jede Punktzahl wird mit dem aktuellen Multiplikator (×1 bis ×5) malgenommen.",
        },
        {
          type: "p",
          text: "Der **Multiplikator** ist die wichtigste Zahl auf dem Tisch. Jedes Mal, wenn du alle vier Bahnen oben aufleuchten lässt, steigt er um eins, bis höchstens **×5**, und er multipliziert alles, auch Jackpots. Wenn die Kugel ins Aus geht, fällt er auf ×1 zurück, also bau ihn bei jeder Kugel früh auf. Jeder Flipperschlag verschiebt außerdem die leuchtenden Bahnen, so kannst du eine dunkle Bahn unter eine fallende Kugel bringen.",
        },
        {
          type: "p",
          text: "Geht eine Kugel ins Aus, bekommst du außerdem einen **Kugel-Bonus**: ein paar Punkte für jede Bahn, jedes Ziel und jeden Treffer mit dieser Kugel, mal Multiplikator.",
        },
      ],
    },
    {
      heading: "Missionen",
      blocks: [
        {
          type: "p",
          text: "Die Leiste über dem Tisch zeigt immer deine aktuelle **Mission**. Schaffst du sie, gibt es einen dicken Bonus, und die nächste beginnt. Sie kommen in dieser Reihenfolge:",
        },
        {
          type: "table",
          head: [
            "Mission",
            "Was zu tun ist",
            "Bonus",
          ],
          rows: [
            [
              "1",
              "Alle vier S-T-A-R-Bahnen aufleuchten lassen",
              "5.000",
            ],
            [
              "2",
              "25-mal von den Bumpern in der Kometenbucht abprallen",
              "7.500",
            ],
            [
              "3",
              "3 Kugeln im Sternenstrudel einsperren",
              "10.000",
            ],
            [
              "4",
              "5-mal die Teleskop-Bahn schaffen",
              "15.000",
            ],
            [
              "5",
              "M-O-O-N mit den Zielen rechts komplett machen",
              "20.000",
            ],
            [
              "6",
              "Mitternachtshimmel: 3 große Treffer (Orbits, Kometenbucht oder Sternenstrudel) in 40 Sekunden, je 10.000 wert",
              "50.000",
            ],
          ],
          caption: "Missionsboni werden ebenfalls multipliziert. Nach der sechsten beginnen die Missionen von vorn und zahlen doppelt, dann dreifach und so weiter.",
        },
        {
          type: "p",
          text: "Missionen laufen von Kugel zu Kugel weiter, ein Aus kostet dich also nicht deinen Fortschritt. Nur die Bahnen oben werden zurückgesetzt, wenn eine Kugel verloren geht.",
        },
      ],
    },
    {
      heading: "Aus, Ball Save und Kickback",
      blocks: [
        {
          type: "p",
          text: "Eine Kugel ist verloren, wenn sie zwischen den Flippern (durch die Mitte) oder durch eine **Außenbahn** fällt, die äußere Gasse auf jeder Seite: links an der Gehäusewand, rechts neben der Abschussbahn. Die inneren Gassen, die **Innenbahnen**, sind sicher: Sie rollen die Kugel zurück auf einen Flipper. Eine Kugel, die einen Orbit herunterkommt, rollt an einer Führung entlang in die Innenbahn, nicht in die Außenbahn.",
        },
        {
          type: "ul",
          items: [
            "**Ball Save:** In den ersten Sekunden nach jedem Abschuss kommt eine verlorene Kugel sofort zurück ins Spiel. Solange er aktiv ist, blinkt das Licht zwischen den Flippern (15 Sekunden auf Leicht, 8 auf Mittel, 4 auf Schwer).",
            "**Kickback:** Jede Außenbahn hat einen. Leuchtet die Lampe unten an einer Außenbahn, wird eine Kugel, die dort hineinfällt, wieder nach oben geschossen. Mach M-O-O-N komplett, um beide aufzuleuchten. Auf Leicht leuchten sie von Anfang an und gehen von selbst wieder an.",
          ],
        },
      ],
    },
    {
      heading: "Multiball und Jackpots",
      blocks: [
        {
          type: "p",
          text: "Multiball heißt: mehr als eine Kugel gleichzeitig auf dem Tisch, und dort gibt es die höchsten Punktzahlen. Wirf die **drei Fallziele** um, damit das Einsperren im **Sternenstrudel** aufleuchtet, und schieß die Kugel hinein, um sie einzusperren. Nach jeder eingesperrten Kugel kommen die Ziele wieder hoch. Sperrst du die dritte ein, werden zwei weitere Kugeln abgeschossen, und du hast 12 Sekunden Ball Save zum Einfinden.",
        },
        {
          type: "p",
          text: "Multiball startet mit leuchtendem **Jackpot**: Schieß in den Sternenstrudel für 7.500 Punkte (mal Multiplikator). Nach einem Jackpot triffst du einen Orbit oder die Kometenbucht, um ihn wieder aufzuleuchten. Solange Multiball läuft, zahlen diese Schüsse außerdem mehr. Er endet, wenn nur noch eine Kugel übrig ist.",
        },
      ],
    },
    {
      heading: "Modi, der Tisch des Tages und das Online-Rennen",
      blocks: [
        {
          type: "table",
          head: [
            "Modus",
            "Kugeln",
            "Ball Save",
            "Was anders ist",
          ],
          rows: [
            [
              "Leicht",
              "5",
              "15 s",
              "Sanftere Neigung, Kickback immer an",
            ],
            [
              "Mittel",
              "3",
              "8 s",
              "Der Standardtisch",
            ],
            [
              "Schwer",
              "3",
              "4 s",
              "Steilerer, schnellerer Tisch",
            ],
            [
              "Täglich",
              "3",
              "8 s",
              "Mittel, mit demselben Tischglück für alle an diesem Tag",
            ],
            [
              "Wettlauf (online)",
              "3",
              "8 s",
              "3 Minuten gegen eine andere Person auf demselben Tisch; die höchste Punktzahl gewinnt",
            ],
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Flipper als Anfänger?",
      "Schieß die Kugel mit dem Abzug ab und drück dann den Flipper auf der Seite, auf der die Kugel herunterkommt. Schlag nicht jedes Mal mit beiden Flippern; nimm nur den, auf den die Kugel zurollt. Halt einen Flipper oben, um die Kugel zu fangen, wenn du kurz nachdenken willst.",
    ],
    [
      "Was ist das Ziel beim Flipper?",
      "So viele Punkte wie möglich, bevor deine letzte Kugel ins Aus geht. Es gibt kein Level zum Abschließen: Die Punktzahl ist das Ergebnis, also spielst du gegen deinen eigenen Rekord oder den von jemand anderem.",
    ],
    [
      "Wie viele Kugeln hat man beim Flipper?",
      "Die meisten Spiele geben dir drei Kugeln. Bei GameLake hast du drei auf Mittel und Schwer und fünf auf Leicht. Ball Save und Kickback können dir eine verlorene Kugel zurückgeben.",
    ],
    [
      "Was bedeutet Aus beim Flipper?",
      "Die Kugel fällt unten vom Tisch, entweder zwischen den Flippern oder durch eine Außenbahn an der Seite, und diese Kugel ist vorbei.",
    ],
    [
      "Was ist Multiball beim Flipper?",
      "Ein Modus mit zwei oder mehr Kugeln gleichzeitig im Spiel, meist mit Jackpots, die viel mehr wert sind als normale Treffer. Bei GameLake startest du ihn, indem du drei Kugeln im Sternenstrudel einsperrst; das geht, solange alle drei Fallziele unten sind.",
    ],
    [
      "Kann ich auf dem Handy flippern?",
      "Ja. Der Flipper von GameLake ist fürs Handy gemacht: Tippe auf die linke oder rechte Tischhälfte, um zu flippern, und zieh nach unten, um abzuschießen. Kostenlos im Browser, ohne Download.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
