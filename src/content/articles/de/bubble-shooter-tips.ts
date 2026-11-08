import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "bubble-shooter-tipps",
  game: "bubbleshooter",
  title: "Bubble Shooter Tipps: So schaffst du jedes Level",
  seoTitle: "Bubble Shooter Tipps: Jedes Level schaffen | GameLake",
  description:
    "Schaff Bubble Shooter Level mit weniger Schüssen: Trauben abwerfen, Bandenschüsse, Schildkröten retten, Spezialblasen und Booster nutzen, 3 Sterne holen.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "Um ein Bubble Shooter Level zu schaffen, **ziel auf die Blasen, die große Trauben halten**: Lass sie platzen, und alles, was darunter hängt, fällt auf einmal, für viel mehr Punkte. **Lass Schüsse von den Wänden abprallen**, um Lücken zu erreichen, die du direkt nicht triffst, **tausche**, wenn die aktuelle Farbe nicht passt, und **spiel aufs Ziel des Levels**, denn jedes Level gibt dir nur eine begrenzte Zahl an Schüssen.",
  sections: [
    {
      heading: "So läuft ein Level",
      blocks: [
        {
          type: "p",
          text: "Du zielst mit der Schleuder unten und schießt eine Blase nach der anderen. Sie bleibt hängen, wo sie eine andere Blase oder die Decke berührt. Verbindet sie sich mit einer Gruppe aus **drei oder mehr Blasen derselben Farbe**, platzt die ganze Gruppe, und Blasen, die nicht mehr mit der Decke verbunden sind, fallen in die Punktetaschen unten. Jedes Level hat ein Ziel (Feld leeren, gefangene Babyschildkröten retten, eine Anzahl Blasen abwerfen oder eine Punktzahl holen) und eine feste Zahl an Schüssen, oben rechts angezeigt. Gehen dir die Schüsse aus oder rutscht eine Blase über die Linie unten, versuchst du das Level noch mal.",
        },
        {
          type: "p",
          text: "Auf GameLake hat jede Farbe außerdem ihr eigenes Symbol (Herz, Stern, Blatt, Tropfen, Mond und Blume), du kannst also nach Form genauso wie nach Farbe zuordnen.",
        },
      ],
    },
    {
      heading: "1. Trauben abwerfen statt nur platzen lassen",
      blocks: [
        {
          type: "p",
          text: "Drei Blasen platzen zu lassen entfernt drei. Die drei platzen zu lassen, an denen eine ganze Traube **hängt**, kann fünfzehn entfernen. Such vor jedem Schuss nach kleinen Gruppen einer Farbe weit oben, an denen alles darunter hängt. Das sind deine besten Ziele, auch wenn eine größere gleichfarbige Gruppe weiter unten leichter zu treffen ist.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "aab..dd..",
              "ab...bff",
              "cc...eecc",
              "d....ab.",
              "......a..",
            ],
            shooter: "d",
            next: "e",
            target: "0,4",
            pop: ["0,4", "0,5", "0,6"],
            fall: [
              "1,5",
              "1,6",
              "1,7",
              "2,5",
              "2,6",
              "2,7",
              "2,8",
              "3,5",
              "3,6",
              "4,6",
            ],
          },
          alt: "Ein Bubble Shooter Feld. Eine blaue Blase wird gerade nach oben an die Decke geschossen, neben zwei blaue Blasen. Rechts hängt an diesen zwei blauen eine Traube aus zehn Blasen in anderen Farben.",
          caption:
            "Schieß die blaue gerade nach oben neben die zwei blauen an der Decke. Drei platzen (hellgrün), und alle zehn Blasen, die daran hängen (orange), fallen.",
        },
        {
          type: "p",
          text: "Es bringt auch mehr. Auf GameLake bringt jede geplatzte Blase 50 Punkte, jede fallende dagegen 80 **plus** die Tasche, in der sie landet (100 bis 500). Der Schuss oben bringt mindestens 150 fürs Platzen und 1.800 für die zehn fallenden Blasen; drei lose Blasen woanders platzen zu lassen brächte 150.",
        },
      ],
    },
    {
      heading: "2. Bandenschüsse über die Wände",
      blocks: [
        {
          type: "p",
          text: "Die Seitenwände sind deine besten Freunde. Eine Blase, die von der Wand abprallt, kommt schräg an und erreicht so Lücken, die hinter anderen Blasen oder unter einem Überhang versteckt sind. Die Ziellinie zeigt den Abpraller: Auf Leicht reicht sie bis zur Stelle, an der die Blase hängen bleibt, auf Mittel und Schwer ist sie kürzer, und den Rest schätzt du selbst.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "bbcceeddf",
              "bcceedfd",
              "baaedeff.",
              "..dfeb..",
              "..edfe...",
              "..ce.d..",
            ],
            shooter: "a",
            next: "c",
            target: "3,1",
            bounce: "left",
            pop: ["2,1", "2,2", "3,1"],
          },
          alt: "Eine rosa Blase prallt von der linken Wand ab und fliegt in eine kleine Lücke unter zwei rosa Blasen auf der linken Seite. Ein gerader Schuss in diese Lücke würde die Blasen treffen, die in der Mitte hängen.",
          caption:
            "Die Lücke unter den zwei rosa Blasen ist hinter den mittleren Blasen versteckt. Über die linke Wand rutscht die rosa hinein, und drei platzen.",
        },
        {
          type: "tip",
          text: "Je näher dein Ziel an der Wand ist, desto höher an der Wand muss der Abpraller sein. Für ein Ziel weiter innen prallst du tiefer ab. Auf dem Handy schiebst du den Daumen über den Streifen unten, um den Winkel fein einzustellen, ohne die Ziellinie zu verdecken.",
        },
      ],
    },
    {
      heading: "3. Tauschen und zwei Blasen vorausplanen",
      blocks: [
        {
          type: "p",
          text: "Die nächste Blase siehst du immer neben der Schleuder. Tippe auf die Schleuder (oder drück S), um zuerst sie zu schießen. Schau vor dem Schuss auf beide: Hat die aktuelle Farbe keinen guten Platz, die nächste aber schon, dann tausche. Passen beide, spiel die, die die andere vorbereitet, zum Beispiel jetzt eine blaue setzen, damit die nächste blaue eine Gruppe platzen lässt.",
        },
      ],
    },
    {
      heading: "4. Spiel aufs Ziel",
      blocks: [
        {
          type: "ul",
          items: [
            "**Rette die Schildkröten:** Eine Schildkrötenblase passt nie zu einer Farbe, sie ist also erst frei, wenn sie fällt. Such die Blasen, die sie mit der Decke verbinden, und schieß diese weg. Schildkröten sitzen meist weit oben, deshalb ist ein Bandenschuss bis in die oberste Reihe oft der schnellste Weg.",
            "**Wirf Blasen ab:** Es zählen nur fallende Blasen, keine geplatzten. Lass einfache Treffer liegen und ziel auf die Verbindungen, an denen große Trauben hängen.",
            "**Hol Punkte:** Lass Trauben über der mittleren Tasche fallen und halt die Combo am Laufen. Jeder Schuss, der übrig ist, wenn du die Punktzahl erreichst, bringt 150 mehr.",
            "**Leere das Feld:** Räum Farben ganz ab. Ist die letzte Blase einer Farbe weg, kommt sie nicht mehr in die Schleuder.",
          ],
        },
      ],
    },
    {
      heading: "5. Lass die Spezialblasen für dich arbeiten",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bombe:** Sie geht hoch, wenn dein Schuss sie berührt oder daneben eine Blase platzt, und räumt zwei Ringe um sich ab. Zünde sie dort, wo sie auch eine Traube löst, dann bekommst du den Abwurf gleich mit.",
            "**Regenbogen:** Er passt zu jeder Farbe, ist also ein Gratis-Treffer für alles, was in der Schleuder liegt. Heb ihn für eine Farbe auf, die sonst keinen Platz hat.",
            "**Stern:** Triff ihn mit der Farbe, von der am meisten auf dem Feld ist, und alle Blasen dieser Farbe platzen auf einmal.",
            "**Eis:** Eine gefrorene Blase passt zu nichts, bis daneben etwas platzt. Taue sie zuerst auf oder behandle sie vorerst wie eine Wand.",
            "**Kette:** Sie hält sich fest, auch wenn du sie losschneidest. Lass daneben etwas platzen, um die Kette zu sprengen, bevor du mit einem großen Abwurf darunter rechnest.",
          ],
        },
      ],
    },
    {
      heading: "6. Heb Booster für die schweren Level auf",
      blocks: [
        {
          type: "p",
          text: "Booster werden erspielt, nie gekauft: für ein Level, das du zum ersten Mal mit 3 Sternen schaffst, für jedes 5. Level und fürs Tageslevel. Setz sie also dort ein, wo es zählt. Ein **Feuerball** durch die dickste Stelle eines Boss-Levels brennt eine ganze Bahn frei und prallt von den Wänden ab. Eine **Bombe** mitten in der Menge räumt einen Ring aus gemischten Farben ab. Ein **Regenbogen** zwischen mehreren Farbgruppen lässt sie alle platzen. **Langes Zielen** zeigt 4 Schüsse lang die volle Ziellinie und die Landestelle, ideal für eine Serie kniffliger Bandenschüsse auf Mittel oder Schwer.",
        },
        {
          type: "tip",
          text: "Am Computer laden die Tasten 1 bis 4 die Booster, so musst du den Blick nicht vom Feld nehmen.",
        },
      ],
    },
    {
      heading: "7. Bleib der Decke voraus",
      blocks: [
        {
          type: "p",
          text: "In späteren Leveln rückt das ganze Feld alle paar Schüsse eine Reihe nach unten, und **jeder Schuss zählt**, auch einer, der etwas platzen lässt:",
        },
        {
          type: "table",
          head: ["Stufe", "Farben", "Decke sinkt", "Ziellinie"],
          rows: [
            ["Leicht", "3, bis zu 5", "Ab Level 20, anfangs alle 14 Schüsse", "Volle Länge"],
            ["Mittel", "4, bis zu 6", "Ab Level 8, anfangs alle 11 Schüsse", "Kürzer"],
            ["Schwer", "5, bis zu 6", "Ab Level 1, anfangs alle 9 Schüsse", "Kurz"],
          ],
          caption:
            "Mit jedem Level wird die Decke etwas schneller, in Boss-Leveln noch schneller.",
        },
        {
          type: "p",
          text: "Achte auf deine **untersten** Blasen, nicht auf den Durchschnitt. Eine lange Kette, die in der Mitte herunterhängt, erreicht die Linie lange vor dem Rest des Felds. Steht ein Absinken bevor, opfere einen Schuss, um wegzuräumen, was am tiefsten hängt, auch wenn es nicht dein bester Punkteschuss ist.",
        },
      ],
    },
    {
      heading: "8. Mehr Sterne: Combos, Taschen und übrige Schüsse",
      blocks: [
        {
          type: "p",
          text: "Ein Sieg bringt einen Stern; die Sternleiste oben zeigt die Punkte für den zweiten und dritten. Drei Dinge bringen dich nach oben. **Combos:** Jeder Schuss in Folge, der etwas platzen lässt, vervielfacht seine Punkte (×1,25, ×1,5 und bis zum Doppelten), vermeide also Fehlschüsse. **Taschen:** Trauben, die über der Mitte fallen, landen in der 500er-Tasche. **Übrige Schüsse:** Jeder Schuss, der beim Sieg übrig ist, bringt 150, und das ganze Feld zu leeren bringt 1.000 dazu.",
        },
      ],
    },
    {
      heading: "Typische Fehler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Die leichteste Gruppe platzen lassen** statt der, an der eine Traube hängt.",
            "**Das Ziel vergessen,** zum Beispiel in einem Schildkröten-Level Blasen ganz unten platzen lassen.",
            "**Jedes Mal gerade durch die Mitte schießen,** dann türmen sich die Blasen in der Mitte und erreichen die Linie am schnellsten.",
            "**Nicht auf die nächste Blase schauen,** bevor du die aktuelle schießt.",
            "**Mit einer Eis- oder Kettenblase rechnen,** bevor daneben etwas geplatzt ist.",
          ],
        },
        {
          type: "p",
          text: "Fang auf Leicht an, wo die Ziellinie genau zeigt, wo die Blase hängen bleibt, und übe dort Bandenschüsse. Wechsle dann zu Mittel und Schwer, wo die Linie kürzer wird und du den Abpraller selbst einschätzen musst. Kommst du nicht weiter, tippe auf **Zeig's mir**, und Hops zeigt dir den besten Schuss. Wenn dir solche Rätsel gefallen, probier als Nächstes unsere [Block Puzzle Tipps](/de/ratgeber/block-puzzle-tipps/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie gewinnt man bei Bubble Shooter?",
      "Erreiche das Ziel des Levels, bevor dir die Schüsse ausgehen und bevor eine Blase über die Linie unten rutscht. Ziel auf die Blasen, die große Gruppen halten, damit ganze Trauben auf einmal fallen.",
    ],
    [
      "Was ist die beste Bubble Shooter Strategie?",
      "Wirf Trauben ab, indem du die Blasen platzen lässt, an denen sie hängen, nutze Abpraller für versteckte Lücken, tausche, wenn die aktuelle Farbe nicht passt, und spiel immer aufs Ziel des Levels.",
    ],
    [
      "Wie macht man bei Bubble Shooter Bandenschüsse?",
      "Ziel auf eine Seitenwand statt auf die Blasen. Die Blase prallt im gleichen Winkel ab und erreicht so Lücken hinter anderen Blasen. Die gepunktete Ziellinie auf GameLake zeigt den Abpraller.",
    ],
    [
      "Bringen fallende Blasen mehr Punkte?",
      "Ja. Auf GameLake bringt eine geplatzte Blase 50 Punkte, eine fallende dagegen 80 plus die Tasche, in der sie landet, von 100 am Rand bis 500 in der Mitte.",
    ],
    [
      "Wie rette ich die Schildkröten?",
      "Schieß weg, was sie hält. Eine Schildkrötenblase passt nie zu einer Farbe, also lass die Blasen platzen, die sie mit der Decke verbinden, dann fällt sie frei.",
    ],
    [
      "Wann sollte ich einen Booster einsetzen?",
      "In Leveln, die du ohne nicht schaffst, zum Beispiel Boss-Leveln. Booster gibt es nur durchs Spielen, also heb sie für Stellen auf, an denen ein Feuerball oder eine Bombe viel auf einmal abräumt.",
    ],
    [
      "Kann man Bubble Shooter ohne Farben spielen?",
      "Ja. Jede Farbe hat ihr eigenes Symbol, so können farbenblinde Spieler die Blasen nach Form zuordnen.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
