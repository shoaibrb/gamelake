import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "bubble-shooter-anleitung",
  game: "bubbleshooter",
  title: "Bubble Shooter spielen: Regeln und Tipps",
  seoTitle: "Bubble Shooter spielen: Regeln und Tipps | GameLake",
  description:
    "Bubble Shooter Regeln für Einsteiger: Zielen, drei gleiche verbinden, fallende Blasen und Taschen, Levelziele, Spezialblasen, Booster und Sterne.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "Bei Bubble Shooter zielst du mit einer Schleuder unten am Bildschirm und schießt bunte Blasen nach oben ins Feld. Eine Blase bleibt dort hängen, wo sie etwas berührt, und wenn sie sich mit **drei oder mehr Blasen derselben Farbe** verbindet, platzen sie. Blasen, die nichts mehr hält, **fallen** in Punktetaschen und bringen Extrapunkte. Jedes Level gibt dir **begrenzte Schüsse** und ein **Ziel**: das Feld leeren, gefangene Babyschildkröten retten, eine Anzahl Blasen abwerfen oder eine Punktzahl holen.",
  sections: [
    {
      heading: "Das Ziel",
      blocks: [
        {
          type: "p",
          text: "Oben am Bildschirm hängt ein Feld voller Blasen, und jedes Level sagt dir, was du damit tun sollst. Die Idee geht auf das Arcade-Spiel Puzzle Bobble von 1994 zurück, seitdem sind unzählige Versionen erschienen. Diese Anleitung erklärt die Regeln von [Bubble Shooter auf GameLake](/de/spiele/bubble-shooter/), gespielt auf einem ruhigen, mitternachtsblauen Feld mit endlosen Leveln. Ziel und übrige Schüsse stehen oben:",
        },
        {
          type: "ul",
          items: [
            "**Leere das Feld:** Lass alle Blasen platzen oder fallen.",
            "**Rette die Schildkröten:** Babyschildkröten stecken in Blasen fest. Bring jede zum Fallen, indem du wegschießt, was sie hält.",
            "**Wirf Blasen ab:** Bring eine bestimmte Anzahl Blasen zum Fallen.",
            "**Hol Punkte:** Erreiche die angezeigte Punktzahl, bevor die Schüsse alle sind.",
          ],
        },
        {
          type: "p",
          text: "Das ganze Feld zu leeren gewinnt immer, egal welches Ziel. Du verlierst das Level, wenn dir vorher die Schüsse ausgehen oder eine Blase unter der Linie bei der Schleuder landet. Schüsse, die beim Sieg übrig sind, bringen einen Bonus.",
        },
      ],
    },
    {
      heading: "Zielen und schießen",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zielen:** Zieh irgendwo über der Schleuder. Eine gepunktete Linie zeigt, wohin die Blase fliegt.",
            "**Schießen:** Loslassen. Auf dem Touchscreen kannst du auch auf dem Streifen ganz unten seitlich wischen und dort loslassen, so verdeckt dein Daumen nie die Ziellinie. Am Computer zielst du mit den Pfeiltasten und schießt mit der Leertaste.",
            "**Abprallen:** Lass Schüsse von den Seitenwänden abprallen, um Blasen zu erreichen, die du direkt nicht triffst. Die Ziellinie zeigt den Abpraller.",
            "Die Blase fliegt, bis sie eine andere Blase oder die Decke berührt, und bleibt dann in der nächsten Lücke hängen.",
          ],
        },
        {
          type: "p",
          text: "Das Feld ist wie eine Bienenwabe gebaut: Reihen mit 9 Blasen wechseln sich mit Reihen aus 8 ab, die eine halbe Blase nach rechts versetzt sind. So kann jede Blase bis zu sechs andere berühren.",
        },
      ],
    },
    {
      heading: "Drei gleiche: So platzen Blasen",
      blocks: [
        {
          type: "p",
          text: "Landet deine Blase neben Blasen **derselben Farbe**, zählst du die ganze verbundene Gruppe, die neue Blase eingeschlossen. Ab drei platzt die Gruppe. Zwei reichen nicht: Die Blase bleibt einfach hängen, was als Anfang einer späteren Dreiergruppe trotzdem nützlich sein kann.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: ["abcabcabc", "bcadcabc", "ca.d.bca.", "e......."],
            shooter: "d",
            next: "a",
            target: "2,4",
            pop: ["1,3", "2,3", "2,4"],
            depth: 9,
          },
          alt: "Ein Feld mit bunten Blasen. In der Schleuder liegt eine blaue Blase mit Tropfen, gezielt auf eine Lücke neben zwei blauen Blasen. Die neue Blase und die zwei blauen, die sie berührt, sind hellgrün umrandet.",
          caption:
            "Die blaue Blase landet neben zwei blauen. Das ergibt eine Dreiergruppe, also platzen alle drei.",
        },
        {
          type: "p",
          text: "Auf GameLake leuchten die Blasen sanft auf dem Nachtfeld, und jede Farbe hat ihr eigenes Symbol: ein rosa Herz, ein honiggelber Stern, ein limettengrünes Blatt, ein himmelblauer Tropfen, ein fliederfarbener Mond und eine pfirsichfarbene Blume. Du kannst also nach Form genauso wie nach Farbe zuordnen.",
        },
      ],
    },
    {
      heading: "Fallende Blasen und die Punktetaschen",
      blocks: [
        {
          type: "p",
          text: "Nach dem Platzen fallen alle Blasen vom Feld, die nicht mehr über eine Kette anderer Blasen mit der Decke verbunden sind. Ihre Farbe ist egal. Fallende Blasen sind mehr wert als geplatzte, und mit ihnen räumst du große Level schnell ab.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "abc.d.cab",
              "ab.ed.ab",
              "c..be...c",
              "..aa....",
              "..bb.....",
            ],
            shooter: "d",
            next: "c",
            target: "2,5",
            pop: ["0,4", "1,4", "2,5"],
            fall: ["1,3", "2,3", "2,4", "3,2", "3,3", "4,2", "4,3"],
            depth: 9,
          },
          alt: "Ein Feld, auf dem eine Traube aus sieben Blasen an zwei blauen Blasen oben hängt. Der Schuss vervollständigt eine blaue Dreiergruppe, hellgrün umrandet, und die sieben Blasen darunter sind orange gestrichelt umrandet.",
          caption:
            "Die drei blauen (hellgrün) platzen, und die sieben Blasen darunter lösen sich (orange gestrichelt). Jede bringt Punkte und fällt in eine Tasche, die noch mehr bringt.",
        },
        {
          type: "p",
          text: "Fallende Blasen landen in **fünf Punktetaschen** am unteren Rand, von links nach rechts **100, 250, 500, 250 und 100** Punkte wert. Eine Blase fällt ungefähr unter die Stelle, an der sie hing, mal mit einem kleinen Abpraller. Trauben, die über der Mitte fallen, bringen deshalb meist am meisten.",
        },
      ],
    },
    {
      heading: "Schüsse, die Decke und die Linie",
      blocks: [
        {
          type: "p",
          text: "Jedes Level hat eine feste Zahl an **Schüssen**, oben rechts angezeigt. Jeder Schuss zählt, auch einer, der etwas platzen lässt. Spiel also aufs Ziel, statt auf das zu schießen, was am leichtesten ist.",
        },
        {
          type: "p",
          text: "In späteren Leveln **sinkt die Decke**: Alle paar Schüsse rückt das ganze Feld eine Reihe nach unten. Auf Leicht beginnt das ab Level 20, auf Mittel ab Level 8 und auf Schwer schon ab dem ersten Level. Landet eine Blase unter der Linie, ist das Level verloren. Achte deshalb auf deine **untersten** Blasen, nicht auf die durchschnittliche Höhe des Felds: Eine einzelne Kette, die in der Mitte herunterhängt, erreicht die Linie zuerst.",
        },
      ],
    },
    {
      heading: "Tauschen und die nächste Blase",
      blocks: [
        {
          type: "p",
          text: "Die **nächste** Blase siehst du immer neben der Schleuder. Tippe auf die Schleuder (oder drück S auf der Tastatur), um die beiden zu tauschen. Tauschen kostet nichts, und du kannst es vor dem Schuss so oft machen, wie du willst.",
        },
        {
          type: "p",
          text: "Die Schleuder lädt nur Farben, die **noch auf dem Feld** sind. Räumst du die letzte Blase einer Farbe ab, kommt diese Farbe nicht mehr. Das Ende eines Levels wird also leichter, je mehr Farben verschwinden.",
        },
      ],
    },
    {
      heading: "Spezialblasen",
      blocks: [
        {
          type: "p",
          text: "Spezialblasen kommen im Lauf der Level nach und nach dazu, auf jeder Stufe in derselben Reihenfolge:",
        },
        {
          type: "table",
          head: ["Blase", "Was sie macht", "Zuerst in"],
          rows: [
            ["Bombe", "Sprengt zwei Ringe Blasen um sich herum, wenn dein Schuss sie berührt oder daneben eine Blase platzt", "Level 2"],
            ["Regenbogen", "Passt zu jeder Farbgruppe und macht so eine Dreiergruppe in jeder Farbe voll", "Level 4"],
            ["Stern", "Lässt alle Blasen der Farbe platzen, mit der du ihn triffst, auf dem ganzen Feld", "Level 6"],
            ["Eis", "Eingefroren: passt zu nichts, bis daneben eine Blase platzt und es auftaut", "Level 8"],
            ["Kette", "Hält sich allein fest, auch wenn sie losgeschnitten ist, bis daneben eine Blase platzt", "Level 14"],
          ],
          caption: "Boss-Level und das Tageslevel haben meist mehr davon.",
        },
      ],
    },
    {
      heading: "Booster",
      blocks: [
        {
          type: "p",
          text: "Booster sind Spezialschüsse, die du statt einer Blase lädst. Sie liegen in einer Leiste unter dem Feld: Tippe einen an, um ihn zu laden, oder drück am Computer 1 bis 4. Du startest mit ein paar und bekommst mehr nur durchs Spielen. Es gibt nichts zu kaufen.",
        },
        {
          type: "table",
          head: ["Booster", "Was er macht"],
          rows: [
            ["Feuerball", "Brennt sich durch jede Blase auf seinem Weg und prallt von den Wänden ab"],
            ["Bombe", "Sprengt die Blasen, wo sie landet"],
            ["Regenbogen", "Lässt jede Farbgruppe platzen, die er berührt"],
            ["Langes Zielen", "Zeigt 4 Schüsse lang die volle Ziellinie und wo die Blase landet"],
          ],
        },
        {
          type: "p",
          text: "Booster bekommst du, wenn du ein Level zum ersten Mal mit **3 Sternen** schaffst, bei **jedem 5. Level** und wenn du das **Tageslevel** gewinnst.",
        },
      ],
    },
    {
      heading: "Endlose Level, Schwierigkeit und das Tageslevel",
      blocks: [
        {
          type: "p",
          text: "Ein letztes Level gibt es nicht. Leicht, Mittel und Schwer sind jeweils eine eigene Reise mit Level 1, 2, 3 und immer weiter, und Fortschritt und Sterne werden für jede getrennt gespeichert. Jedes Level entsteht aus einer Form (Reihen, Herz, Raute, Bogen, Säulen, Zickzack, Trichter, Ringe oder Flügel) und ist für alle Spieler gleich, so kannst du Punkte mit Freunden vergleichen. Es wird Schritt für Schritt schwerer: mehr Farben, mehr Reihen, mehr Spezialblasen und später eine sinkende Decke. **Jedes 10. Level ist ein Boss-Level** mit einer Farbe mehr, einer Reihe mehr, einer schnelleren Decke und gefangenen Schildkröten zum Retten.",
        },
        {
          type: "table",
          head: ["Stufe", "Farben", "Decke", "Ziellinie"],
          rows: [
            ["Leicht", "3, bis zu 5", "Bleibt bis Level 20 stehen", "Voll, bis zur Landestelle"],
            ["Mittel", "4, bis zu 6", "Sinkt ab Level 8", "Kürzer"],
            ["Schwer", "5, bis zu 6", "Sinkt ab Level 1", "Kurz"],
            ["Tageslevel", "Ein Mittel-Level aus der Mitte der Reise", "Wie bei Mittel", "Kürzer"],
          ],
          caption:
            "Das Tageslevel ist ein besonderes Level pro Tag, für alle Spieler gleich, mit eigener Bestenliste.",
        },
      ],
    },
    {
      heading: "Punkte, Combos und Sterne",
      blocks: [
        {
          type: "table",
          head: ["Was passiert", "Punkte"],
          rows: [
            ["Jede Blase, die platzt", "50"],
            ["Jede Blase, die fällt", "80, plus ihre Tasche (100 bis 500)"],
            ["Jede gerettete Schildkröte", "500"],
            ["Jeder übrige Schuss beim Sieg", "150"],
            ["Das ganze Feld leeren", "1.000 Bonus"],
          ],
          caption:
            "Eis auftauen, Ketten sprengen und Blasen mit dem Feuerball verbrennen bringt auch ein paar Punkte.",
        },
        {
          type: "p",
          text: "Schüsse hintereinander, die etwas platzen lassen, bauen eine **Combo** auf: Der zweite zählt ×1,25, der dritte ×1,5 und so weiter bis zu doppelten Punkten. Ein Schuss ohne Treffer beendet die Combo.",
        },
        {
          type: "p",
          text: "Jedes Level gibt **einen bis drei Sterne**. Der Sieg bringt den ersten; die Sternleiste oben zeigt die Punkte für den zweiten und dritten. Große Abwürfe, die mittlere Tasche, lange Combos und Schüsse, die du bis zum Ende sparst, holen dir drei.",
        },
      ],
    },
    {
      heading: "Fünf Tipps für den Anfang",
      blocks: [
        {
          type: "ol",
          items: [
            "**Lies zuerst das Ziel.** In einem Schildkröten-Level zählen eigentlich nur die Blasen, die die Schildkröten halten.",
            "**Ziel auf das, was alles hält.** Drei Blasen weit oben platzen zu lassen kann eine ganze Traube abwerfen und bringt viel mehr Punkte als drei Blasen unten.",
            "**Nutze die Wände.** Ein Bandenschuss bringt deine Blase hinter Hindernisse und unter Überhänge.",
            "**Schau vor dem Schuss auf die nächste Blase.** Hat die aktuelle keinen guten Platz, tausche.",
            "**Festgefahren? Tippe auf Zeig's mir.** Hops, die Schildkröte neben der Schleuder, zeigt dir den besten Schuss und erklärt, warum.",
          ],
        },
        {
          type: "p",
          text: "Mehr zu Bandenschüssen, Spezialblasen, Boostern und drei Sternen findest du in unseren [Bubble Shooter Tipps](/de/ratgeber/bubble-shooter-tipps/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Bubble Shooter?",
      "Ziel mit der Schleuder und schieß Blasen ins Feld. Verbindet sich eine Blase mit drei oder mehr derselben Farbe, platzen sie, und was dann frei hängt, fällt in die Punktetaschen. Erreiche das Ziel des Levels, bevor dir die Schüsse ausgehen und bevor eine Blase über die Linie unten rutscht.",
    ],
    [
      "Wie viele Blasen muss man verbinden?",
      "Drei oder mehr derselben Farbe, die gerade geschossene mitgezählt. Zwei gleiche bleiben auf dem Feld. Eine Regenbogenblase zählt als jede Farbe.",
    ],
    [
      "Wie viele Level gibt es?",
      "Sie hören nie auf. Leicht, Mittel und Schwer haben jeweils ihre eigene endlose Reihe von Leveln, aus Formen gebaut und für alle gleich, mit einem Boss-Level alle 10 Level.",
    ],
    [
      "Wie rette ich die Schildkröten?",
      "Bring ihre Blasen zum Fallen. Schildkrötenblasen passen zu keiner Farbe, also lass die Blasen platzen oder schieß sie weg, die jede Schildkröte mit der Decke verbinden, dann fällt sie frei.",
    ],
    [
      "Wie bekomme ich Booster?",
      "Durchs Spielen: ein Level zum ersten Mal mit 3 Sternen schaffen, jedes 5. Level schaffen oder das Tageslevel gewinnen. Booster kann man nicht kaufen.",
    ],
    [
      "Wie bekommt man bei Bubble Shooter drei Sterne?",
      "Knack die dritte Marke auf der Sternleiste. Lass große Trauben über der mittleren Tasche fallen, halt Combos am Laufen und gewinne mit Schüssen übrig, denn jeder übrige Schuss bringt 150 Punkte.",
    ],
    [
      "Ist Bubble Shooter auf GameLake kostenlos?",
      "Ja. Es ist kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download, ohne Konto und ohne etwas zu kaufen.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
