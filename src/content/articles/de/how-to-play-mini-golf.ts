import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "minigolf-regeln",
  game: "minigolf",
  title: "Minigolf Regeln: So wird gespielt, Par und Punkte zählen",
  seoTitle: "Minigolf Regeln: Par und Punkte zählen | GameLake",
  description:
    "Minigolf-Regeln einfach erklärt: wie du schlägst, was Par bedeutet, wie man Punkte zählt, Strafschlag bei Wasser, Schlaggrenze, Birdie, Bogey und das Ass.",
  published: "2026-11-01",
  updated: "2026-11-15",
  answer:
    "Beim Minigolf schlägst du einen Ball vom Abschlag mit so wenigen Schlägen wie möglich ins Loch. Jede Bahn hat ein **Par**, also die Zahl der Schläge, die ein guter Spieler braucht (meist 2 oder 3). Zähl jeden Schlag, rechne **einen Strafschlag** dazu, wenn der Ball ins Wasser geht, und nach allen Bahnen **gewinnt die niedrigste Summe**.",
  sections: [
    {
      heading: "Die Grundregeln",
      blocks: [
        {
          type: "p",
          text: "Minigolf ist Golf, bei dem nur geputtet wird. Jede Bahn ist kurz und von einer Bande umgeben, mit dem Abschlag an einem Ende, dem Loch am anderen und Hindernissen dazwischen: Hügel, Prallpfosten, Brücken, Sand, Wasser und die berühmte Windmühle.",
        },
        {
          type: "ol",
          items: [
            "Leg den Ball auf den Abschlag (die Startmatte) und putte ihn Richtung Loch.",
            "Spiel den Ball dort weiter, wo er liegen bleibt. Jeder Putt zählt als ein **Schlag**, auch ein winziger Stupser.",
            "Putte weiter, bis der Ball ins Loch fällt. Damit ist die Bahn geschafft.",
            "Schreib deine Schläge für die Bahn auf, dann gehen alle zur nächsten.",
            "Nach der letzten Bahn (meist der 9. oder 18.) zählst du die Schläge zusammen. **Die niedrigste Summe gewinnt**.",
          ],
        },
        {
          type: "p",
          text: "Echte Anlagen haben ein paar Hausregeln, und die sind überall etwas anders. Die häufigsten: Warte, bis der Ball liegt, bevor du wieder schlägst; wer am weitesten vom Loch weg ist, spielt zuerst; ein Ball an der Bande darf eine Schlägerkopflänge weggelegt werden; und es gibt eine **Höchstzahl an Schlägen pro Bahn** (oft 6), damit eine schwere Bahn nicht alle aufhält.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
          alt: "Bahn 2 im Heckenpark, Mühlentor, von oben: ein gestreifter Rasen, in der Mitte von einer Hecke geteilt, in der ein rotes Windmühlentor sitzt, rosa Blumenbeete links und rechts vom Loch und ein paar Prallpfosten. Der Abschlag ist unten, das Loch mit der roten Fahne oben. Eine limettengrüne gepunktete Linie läuft vom Ball am Abschlag geradeaus durch das Tor ins Loch.",
          caption:
            "Bahn 2, Mühlentor: Abschlag unten, Loch oben. Ein gerader Putt mit der richtigen Kraft rollt durch das Tor, solange es offen ist: ein Hole-in-one.",
        },
      ],
    },
    {
      heading: "Was bedeutet Par beim Minigolf?",
      blocks: [
        {
          type: "p",
          text: "**Par** ist die Zahl der Schläge, die ein guter Spieler für eine Bahn brauchen sollte. Beim Minigolf sind das meist 2 oder 3, ab und zu ein Par 4 für eine lange oder knifflige Bahn. Zählst du die Pars aller Bahnen zusammen, hast du das Par des ganzen Platzes.",
        },
        {
          type: "p",
          text: "Das Ergebnis wird oft im Vergleich zum Par angegeben: „E“ (even, gleich) heißt, du hast es genau getroffen, „+3“ drei Schläge mehr, „−2“ zwei weniger. Golf hat außerdem einen Namen für jedes Ergebnis auf einer Bahn:",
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
            "Bei Par 3 ist ein Hole-in-One auch ein Eagle; die meisten sagen einfach Ass dazu.",
        },
        {
          type: "p",
          text: "Auf GameLake hat ein Prüfprogramm jedes Par festgelegt, das die Bahn mit der echten Spielphysik spielt: Par ist die kleinste Zahl an Schlägen mit Putts, die auch dann noch klappen, wenn Ziel oder Kraft ein wenig danebenliegen, kein Glückstreffer eins zu tausend. Die 9 Bahnen im Heckenpark haben Par 29.",
        },
      ],
    },
    {
      heading: "Wie man Punkte zählt",
      blocks: [
        {
          type: "p",
          text: "Nimm eine Karte mit einer Zeile pro Spieler und einer Spalte pro Bahn. Schreib nach jeder Bahn auf, wie viele Schläge du gebraucht hast, Strafschläge mitgezählt. Am Ende zählst du jede Zeile zusammen. Es hilft, das Par jeder Bahn oben hinzuschreiben, damit alle sehen, wie sie stehen.",
        },
        {
          type: "table",
          head: ["Bahn", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Gesamt"],
          rows: [["Par", "3", "2", "4", "3", "3", "3", "4", "3", "4", "29"], ["Ana", "3", "2", "4", "3", "3", "2", "4", "3", "5", "29"], ["Ben", "4", "1", "4", "3", "4", "3", "5", "3", "4", "31"]],
          caption:
            "Eine ausgefüllte Karte für den Heckenpark. Ana gewinnt mit 29, genau Par, obwohl Ben auf Bahn 2 ein Hole-in-one geschafft hat.",
        },
        {
          type: "p",
          text: "Im Spiel brauchst du keinen Stift: Die Leiste über dem Platz zeigt die Bahn, ihr Par, deine Schläge darauf und deine Summe im Vergleich zum Par. Am Ende der Runde gibt es bis zu drei Sterne: drei, wenn du auf oder unter Par bleibst.",
        },
      ],
    },
    {
      heading: "Strafen: Wasser und die Schlaggrenze",
      blocks: [
        {
          type: "p",
          text: "Rollt dein Ball ins Wasser, **zählst du einen Strafschlag dazu** und spielst noch einmal von dort, wo du geschlagen hast (manche Anlagen lassen dich den Ball auch dort ablegen, wo er reingefallen ist). Ein Platscher kostet also zwei Schläge: den Putt und die Strafe.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 0, power: 95 }, { angle: 3, power: 90, tone: "bad" }] },
          alt: "Bahn 3 der Canyon-Tafelberge, Zwillingsbögen, von oben: ein breites Grün mit einem großen dunklen Schlagloch in der Mitte, einer Bretterbrücke darüber, kleinen Schlaglöchern in den Ecken und einem Drehbalken vor dem Loch rechts. Zwei gepunktete Linien starten am Abschlag links. Die limettengrüne läuft über die Brücke und bleibt auf der anderen Seite liegen. Die orange startet etwas höher, rutscht von der Brückenkante und endet im Schlagloch, markiert mit einem orangen Ring.",
          caption:
            "Bahn 3, Zwillingsbögen. Der limettengrüne Putt bleibt auf der Bretterbrücke. Ein paar Grad daneben fällt der orange ins Schlagloch, das wie Wasser zählt: der Putt plus ein Strafschlag, noch einmal von dort, wo du geputtet hast.",
        },
        {
          type: "ul",
          items: [
            "**Wasser:** +1 Schlag, noch einmal von dort spielen, wo du geschlagen hast.",
            "**Schlaggrenze:** Die meisten Anlagen haben eine Höchstzahl pro Bahn, oft 6. Auf GameLake hebt Hops den Ball nach 8 Schlägen auf Leicht, Mittel und im Modus Täglich auf, nach 6 auf Schwer, und diese Zahl zählt dann für die Bahn.",
            "**Bewegliche Hindernisse:** Wenn eine Windmühle, ein Drehbalken, ein Rasenmäher oder ein rollender Schneeball deinen Ball wegstößt, gibt es keine Strafe. Du spielst einfach von dort weiter, wo er liegen bleibt.",
          ],
        },
      ],
    },
    {
      heading: "So funktioniert ein Ass",
      blocks: [
        {
          type: "p",
          text: "Ein Ass (Hole-in-One) heißt, der Ball geht mit dem allerersten Putt ins Loch. Beim Minigolf passiert das viel öfter als beim echten Golf, weil die Bahnen kurz sind und die Banden den Ball lenken können. Das Tempo zählt genauso viel wie die Richtung: Ein Ball, der zu schnell ankommt, kann den Lochrand erwischen und vorbeirollen.",
        },
        {
          type: "p",
          text: "Manche Anlagen geben einen Preis für ein Ass auf der letzten Bahn. Auf GameLake bringt ein Ass die meisten Punkte, und Hops feiert mit dir.",
        },
      ],
    },
    {
      heading: "Minigolf auf GameLake",
      blocks: [
        {
          type: "p",
          text: "Das [Minigolf](/de/spiele/minigolf-spielen/) von GameLake ist 3D und hat vier Plätze mit je 9 Bahnen: den **Heckenpark** (Gartenrasen und Heckenlabyrinthe), **Neonstadt** (Labyrinthe über einer Stadt bei Nacht), die **Canyon-Tafelberge** (Rätsel-Bahnen aus rotem Fels, die stufenweise abfallen) und den **Frostgipfel** (verschneite Hügel). Wähl einen auf der Bahnenkarte, die sich vor jeder Runde öffnet (der Knopf Menü holt sie zurück). Wenn der Ball fällt, gleitet die Kamera zur nächsten Bahn; jede Bahn zeigt sich zuerst ganz, dann fährt die Kamera zu deinem Ball. Die Regeln sind dieselben: Wer die wenigsten Schläge braucht, gewinnt, Schlaglöcher und Abstürze kosten einen Schlag, und jede Bahn hat ein Par.",
        },
        {
          type: "ul",
          items: [
            "**Putten:** Zieh von deinem Ball nach hinten, wie bei einer Schleuder. Je weiter du ziehst, desto fester der Putt; lass los zum Putten. Am Computer zielst du mit den Pfeiltasten und stellst die Stärke ein, die Leertaste puttet.",
            "**Kamera:** Zieh irgendwo anders, um die Kamera zu drehen, und zoome mit zwei Fingern (oder dem Mausrad). 🔭 schaut voraus bis zur nächsten Bahn, ⟲ holt die Kamera zurück zu deinem Ball.",
            "**Leicht, Mittel und Schwer** spielen alle 9 Bahnen. Auf Leicht zeigen Punkte, wohin der Ball rollt, und die Löcher ziehen ihn von weiter her an. Auf Leicht und Mittel zeigt die Farbe des Pfeils die Kraft (grün sanft, gelb mittel, rot voll); auf Schwer ist er weiß, Windmühlen und bewegliche Hindernisse sind schneller, und der Ball wird nach 6 statt 8 Schlägen aufgenommen.",
            "**Tagesspiel:** sechs Bahnen aus dem Heckenpark, jeden Tag für alle gleich, damit ihr eure Ergebnisse vergleichen könnt.",
            "**Party:** Wähl Online und teil den Link, dann puttet ihr mit bis zu 8 Leuten gleichzeitig dieselbe Bahn auf jedem Platz, mit einer Zeit pro Bahn (Hops füllt freie Plätze), oder spiel Party gegen Hops offline. Die Bälle stoßen sich an, und ?-Kisten bringen Sabotage: Frost, Windstoß, Nebel, Tausch, Matsch und Mini-Loch.",
            "**Zeig's mir:** Hops plant einen Putt mit der echten Physik, zeichnet die Linie auf den Platz und erklärt sie. Runden, in denen Zeig's mir geholfen hat, zählen als Training.",
          ],
        },
        {
          type: "p",
          text: "Jeder Platz hat seine eigenen Tricks: Heckenlabyrinthe, Mühlentore, Rasenmäher und Blumenbeete im Heckenpark; drehende Balken, gleitende Laserbalken, Turbofelder und zäher Glibber in Neonstadt; Abstürze von einer Stufe, Sprungschanzen, Schlaglöcher, Grubenloren und rollende Felsen in den Canyon-Tafelbergen; Hänge, Eis, Schneewehen, rollende Schneebälle und laufende Schneemänner am Frostgipfel. Manche Bahnen haben eine **?-Kiste**: Roll hindurch, um ein Extra zu bekommen (deine Tasche fasst drei). Der **Geisterball** rollt einen Putt lang durch Prallpfosten, Mühlen und bewegliche Hindernisse, das **Magnetloch** zieht den Ball von weiter weg an, der **Klebeball** bleibt früher liegen, und mit dem **Mulligan** spielst du deinen letzten Putt noch einmal. Tippe ein Extra an, um es für den nächsten Putt einzuschalten.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 180, power: 82 }] },
          alt: "Bahn 6 der Canyon-Tafelberge, Tafelberg-Sprung, von oben: ein Grün, durch eine tiefe Schlucht zweigeteilt, mit einer schmalen Bretterbrücke oben und einer Sprungschanze in der Mitte, die hinüberzeigt. Der Abschlag ist rechts mit einem Turbofeld davor, das Loch links. Eine limettengrüne gepunktete Linie läuft über das Turbofeld und die Schanze, fliegt über die Schlucht und rollt ins Loch.",
          caption:
            "Bahn 6, Tafelberg-Sprung. Statt über die schmale Brücke fliegt ein kräftiger Putt über Turbofeld und Schanze über die Schlucht und rollt ins Loch.",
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
      "Schlag den Ball mit so wenigen Schlägen wie möglich vom Abschlag ins Loch und spiel ihn immer dort weiter, wo er liegen bleibt. Jeder Putt zählt, Wasser kostet einen Strafschlag, und nach allen Bahnen gewinnt die niedrigste Summe.",
    ],
    [
      "Was ist Par beim Minigolf?",
      "Par ist die Zahl der Schläge, die ein guter Spieler für eine Bahn brauchen sollte, beim Minigolf meist 2 bis 4. Einer unter Par ist ein Birdie, einer über Par ein Bogey. Im Heckenpark auf GameLake haben die 9 Bahnen Par 29.",
    ],
    [
      "Gibt es beim Minigolf eine Höchstzahl an Schlägen?",
      "Die meisten Anlagen haben eine, oft 6 Schläge pro Bahn, damit langsame Bahnen die Gruppe nicht aufhalten. Auf GameLake wird der Ball nach 8 Schlägen auf Leicht, Mittel und im Modus Täglich aufgehoben, nach 6 auf Schwer.",
    ],
    [
      "Was passiert, wenn der Ball beim Minigolf ins Wasser geht?",
      "Du zählst einen Strafschlag dazu und spielst noch einmal von der Stelle, an der du geschlagen hast. Der Platscher kostet also insgesamt zwei Schläge.",
    ],
    [
      "Was ist ein gutes Ergebnis beim Minigolf?",
      "Auf oder knapp über dem Par des Platzes zu landen, ist eine sehr gute Runde. Für die meisten Freizeitspieler sind ein paar Schläge über Par normal, und schon ein einziges Ass macht jede Runde zu einer guten. Auf GameLake gibt es für eine Runde auf oder unter Par drei Sterne.",
    ],
    [
      "Wie viele Bahnen hat ein Minigolfplatz?",
      "Die meisten Anlagen haben 18 Bahnen, kleinere 9. GameLake hat vier 3D-Plätze mit je 9 Bahnen (Heckenpark, Neonstadt, Canyon-Tafelberge und Frostgipfel), und das Tagesspiel sind sechs Bahnen hintereinander.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
