import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "minigolf-regeln",
  game: "minigolf",
  title: "Minigolf Regeln: So wird gespielt, Par und Punkte zählen",
  seoTitle: "Minigolf Regeln: Par und Punkte zählen | GameLake",
  description:
    "Minigolf-Regeln einfach erklärt: wie du schlägst, was Par bedeutet, wie man Punkte zählt, Strafschläge für Wasser und Aus, Birdie, Bogey und das Ass.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Beim Minigolf schlägst du einen Ball vom Abschlag mit so wenigen Schlägen wie möglich ins Loch. Jede Bahn hat ein **Par**, also die Zahl der Schläge, die ein guter Spieler braucht (meist 2 oder 3). Zähl jeden Schlag, rechne **einen Strafschlag** dazu, wenn der Ball ins Wasser oder ins Aus geht, und nach allen Bahnen **gewinnt die niedrigste Summe**.",
  sections: [
    {
      heading: "Die Grundregeln",
      blocks: [
        {
          type: "p",
          text: "Minigolf (auch Bahnengolf oder Abenteuergolf genannt) ist Golf, bei dem nur geputtet wird. Jede Bahn ist kurz und von Banden umgeben, mit dem Abschlag an einem Ende und dem Loch am anderen, dazwischen Hindernisse: Rampen, Banden, Tunnel, Wasser und die berühmte Windmühle.",
        },
        {
          type: "ol",
          items: [
            "Leg deinen Ball auf den Abschlag (die Startmatte) und schlag ihn Richtung Loch.",
            "Spiel den Ball dort weiter, wo er liegen bleibt. Jeder Schlag zählt als ein **Schlag**, auch ein winziges Antippen.",
            "Schlag weiter, bis der Ball ins Loch fällt. Damit ist die Bahn geschafft.",
            "Schreib deine Schläge für die Bahn auf, dann gehen alle zur nächsten.",
            "Nach der letzten Bahn (meist 9 oder 18) zählst du die Schläge zusammen. Die **niedrigste Summe gewinnt**.",
          ],
        },
        {
          type: "p",
          text: "Echte Anlagen haben ein paar eigene Hausregeln, und die sind überall etwas anders. Die häufigsten: Warte, bis der Ball liegt, bevor du wieder schlägst; wer am weitesten vom Loch entfernt ist, spielt zuerst; ein Ball, der an der Bande liegt, darf eine Schlägerkopflänge davon weggelegt werden; und es gibt eine **Höchstzahl an Schlägen pro Bahn** (oft 6), damit eine knifflige Bahn nicht alle aufhält.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 270, power: 72.5 }],
          },
          alt: "Eine Minigolfbahn von oben: eine grüne Fläche mit Steinmauer ringsum, ein schmaler Holzsteg quer über offenes Wasser in der Mitte, unten der Abschlag und oben das Loch mit limettengrüner Fahne. Eine gepunktete Linie führt vom Ball auf dem Abschlag gerade über den Steg ins Loch.",
          caption:
            "Bahn 3 des Platzes Leicht auf GameLake: unten der Abschlag, oben das Loch, neben dem Steg offenes Wasser. Ein gerader, mittelstarker Schlag fällt als Ass ins Loch.",
        },
      ],
    },
    {
      heading: "Was bedeutet Par beim Minigolf?",
      blocks: [
        {
          type: "p",
          text: "**Par** ist die Zahl der Schläge, die ein guter Spieler für eine Bahn voraussichtlich braucht. Beim Minigolf ist das meist 2 oder 3, ab und zu Par 4 für eine lange oder knifflige Bahn. Zählst du die Pars aller Bahnen zusammen, hast du das Par für den ganzen Platz.",
        },
        {
          type: "p",
          text: "Dein Ergebnis wird oft im Vergleich zum Par angegeben: „E“ (für even) heißt, du hast es genau getroffen, „+3“ heißt drei Schläge darüber, „−2“ zwei darunter. Golf hat außerdem einen Namen für jedes Ergebnis auf einer einzelnen Bahn:",
        },
        {
          type: "table",
          head: ["Name", "Schläge auf der Bahn", "Beispiel bei Par 3"],
          rows: [
            ["Hole-in-One (Ass)", "1", "1"],
            ["Eagle", "2 unter Par", "1"],
            ["Birdie", "1 unter Par", "2"],
            ["Par", "Genau Par", "3"],
            ["Bogey", "1 über Par", "4"],
            ["Doppel-Bogey", "2 über Par", "5"],
          ],
          caption:
            "Bei Par 3 ist ein Hole-in-One zugleich ein Eagle; die meisten sagen einfach Ass dazu.",
        },
        {
          type: "p",
          text: "Auf GameLake wurde jedes Par von einem Solver festgelegt, der die Bahn mit der echten Spielphysik spielt: Par ist die kleinste Zahl an Schlägen mit Schlägen, die auch dann noch klappen, wenn Richtung oder Stärke ein wenig danebenliegen, kein Glückstreffer, der einmal unter tausend gelingt.",
        },
      ],
    },
    {
      heading: "Wie man Punkte zählt",
      blocks: [
        {
          type: "p",
          text: "Nimm eine Scorekarte mit einer Zeile pro Spieler und einer Spalte pro Bahn. Schreib nach jeder Bahn auf, wie viele Schläge du gebraucht hast, Strafschläge inklusive. Am Ende zählst du jede Zeile zusammen. Es hilft, das Par jeder Bahn oben hinzuschreiben, dann sieht jeder unterwegs, wie er steht.",
        },
        {
          type: "table",
          head: ["Bahn", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Gesamt"],
          rows: [
            ["Par", "2", "2", "2", "2", "2", "2", "2", "3", "3", "20"],
            ["Ana", "2", "3", "1", "2", "2", "4", "2", "3", "3", "22"],
            ["Ben", "3", "2", "2", "2", "3", "2", "2", "4", "3", "23"],
          ],
          caption:
            "Eine ausgefüllte Karte. Ana gewinnt mit 22, zwei über Par, trotz einer 4 auf Bahn 6.",
        },
        {
          type: "p",
          text: "Im Spiel füllt sich die Scorekarte unter dem Platz von selbst aus. Jedes Feld wird türkis für ein Ergebnis unter Par und golden für ein Ass, und das Gesamtergebnis zu Par steht beim Spielen über dem Platz.",
        },
      ],
    },
    {
      heading: "Strafen: Wasser, Aus und die Schlaggrenze",
      blocks: [
        {
          type: "p",
          text: "Landet dein Ball im Wasser oder springt er vom Platz, **zählst du einen Strafschlag dazu** und spielst noch einmal von dort, wo du geschlagen hast (manche Anlagen erlauben stattdessen, ihn nahe der Stelle hinzulegen, an der er ins Aus ging). Ein Platscher kostet also insgesamt zwei Schläge: den Schlag selbst und die Strafe.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 247, power: 70, tone: "bad" }],
          },
          alt: "Dieselbe Bahn. Eine gepunktete orange Linie verlässt den Abschlag zu weit nach links gezielt, rollt an der Mauer vorbei hinauf und seitlich vom Holzsteg ins Wasser, wo ein oranger Ring den Platscher markiert.",
          caption:
            "Etwas zu weit links gezielt, rollt der Ball über die Kante des Stegs. Das ist der Schlag plus ein Strafschlag, und der nächste Schlag kommt wieder vom Abschlag.",
        },
        {
          type: "ul",
          items: [
            "**Wasser oder Aus:** +1 Schlag, noch einmal von dort spielen, wo du geschlagen hast.",
            "**Schlaggrenze:** Auf den meisten Anlagen ist pro Bahn bei einer Höchstzahl Schluss, oft 6. Auf GameLake liegt die Grenze bei 10: Danach wird der Ball aufgenommen, und du bekommst 10 für die Bahn.",
            "**Bewegliche Hindernisse:** Wenn ein Windmühlenflügel oder ein beweglicher Baumstamm deinen Ball zurückschickt, gibt es keine Strafe. Du spielst einfach von dort weiter, wo er liegen bleibt.",
          ],
        },
      ],
    },
    {
      heading: "So funktioniert ein Ass",
      blocks: [
        {
          type: "p",
          text: "Ein Ass (oder Hole-in-One) heißt, den Ball mit dem allerersten Schlag ins Loch zu bringen. Beim Minigolf ist das viel häufiger als beim echten Golf, weil die Bahnen kurz sind und die Banden den Ball hineinlenken können. Das Tempo ist so wichtig wie die Richtung: Ein Ball, der zu schnell am Loch ankommt, hüpft einfach darüber.",
        },
        {
          type: "p",
          text: "Manche Anlagen geben einen Preis für ein Ass auf der letzten Bahn. Auf GameLake bringt ein Ass die meisten Punkte aller Ergebnisse, Hops zündet ein Feuerwerk, und auf deiner Scorekarte erscheint ein goldenes Feld.",
        },
      ],
    },
    {
      heading: "Minigolf auf GameLake",
      blocks: [
        {
          type: "p",
          text: "Bei [Minigolf](/de/spiele/minigolf-spielen/) auf GameLake liegen die Bahnen auf Seerosenblättern, Holzstegen und Steinwegen über einem See. Es gelten dieselben Regeln: Die wenigsten Schläge gewinnen, Wasser kostet einen Schlag, und jede Bahn hat ein Par.",
        },
        {
          type: "ul",
          items: [
            "**Schlagen:** Zieh von irgendwo auf dem Platz zurück, wie bei einer Steinschleuder, und lass los. Der Pfeil zeigt Richtung und Stärke.",
            "**Leicht, Mittel und Schwer** sind Plätze mit neun Bahnen. Leicht ist ganz von Banden umgeben und zeigt eine gepunktete Linie für den Anfang jedes Schlags; Mittel und Schwer bringen offenes Wasser, Baumstämme, Windmühlen und Hänge dazu.",
            "**Täglich:** jeden Tag ein neuer Platz mit neun Bahnen, für alle gleich, mit drei leichten, drei mittleren und drei schweren Bahnen.",
            "**2–4 Spieler:** Reicht ein Handy herum. Jeder spielt die Bahn der Reihe nach zu Ende, und die gemeinsame Scorekarte hält alle Schläge fest.",
            "**Wettlauf:** Spiel gleichzeitig mit jemandem online dieselben neun Bahnen. Die wenigsten Schläge gewinnen; wer mehr Bahnen beendet, liegt vor dem, der weniger schafft.",
            "**Zeig's mir:** Hops zeichnet eine gute Linie und Stärke für deinen nächsten Schlag ein und erklärt, warum sie funktioniert.",
          ],
        },
        {
          type: "p",
          text: "Bereit, dein Ergebnis zu verbessern? Lies unsere [Minigolf-Tipps](/de/ratgeber/minigolf-tipps/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Was sind die Grundregeln beim Minigolf?",
      "Schlag den Ball vom Abschlag mit so wenigen Schlägen wie möglich ins Loch und spiel ihn immer dort weiter, wo er liegen bleibt. Jeder Schlag zählt, Wasser oder Aus kosten einen Strafschlag, und nach allen Bahnen gewinnt die niedrigste Summe.",
    ],
    [
      "Was ist Par beim Minigolf?",
      "Par ist die Zahl der Schläge, die ein guter Spieler für eine Bahn brauchen sollte, beim Minigolf meist 2 oder 3. Einer unter Par ist ein Birdie, einer darüber ein Bogey.",
    ],
    [
      "Gibt es beim Minigolf eine Höchstzahl an Schlägen?",
      "Die meisten Anlagen legen eine fest, oft 6 Schläge pro Bahn, damit langsame Bahnen die Gruppe nicht aufhalten. Auf GameLake liegt die Grenze bei 10, danach wird der Ball aufgenommen.",
    ],
    [
      "Was passiert, wenn der Ball beim Minigolf ins Wasser fällt?",
      "Du zählst einen Strafschlag dazu und spielst noch einmal von der Stelle, an der du geschlagen hast. Der Platscher kostet also insgesamt zwei Schläge.",
    ],
    [
      "Was ist ein gutes Ergebnis beim Minigolf?",
      "Eine Runde genau auf Par oder knapp darüber ist sehr gut. Für die meisten Freizeitspieler sind ein paar Schläge über Par normal, und schon ein einziges Ass macht jede Runde zu einer guten.",
    ],
    [
      "Wie viele Bahnen hat ein Minigolfplatz?",
      "Die meisten Anlagen haben 18 Bahnen, kleinere 9. Jeder Platz auf GameLake, auch der im Modus Täglich, hat 9 Bahnen.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
