import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "bubble-shooter-tipps",
  game: "bubbleshooter",
  title: "Bubble Shooter Tipps: So schaffst du jedes Level",
  seoTitle: "Bubble Shooter Tipps: Jedes Level schaffen | GameLake",
  description:
    "Bubble Shooter Level mit weniger Schüssen schaffen: hängende Trauben abwerfen, Bandenschüsse, Blasen tauschen und der sinkenden Decke voraus sein.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um ein Bubble-Shooter-Level zu schaffen, **zielst du auf die Blasen, an denen große Trauben hängen**: Lass sie platzen, und alles darunter fällt auf einmal herunter, für doppelte Punkte. **Lass Schüsse von den Wänden abprallen**, um Lücken zu erreichen, die du direkt nicht triffst, **tausche** zur nächsten Blase, wenn die aktuelle Farbe nicht passt, und lass die Blasen in der Mitte nicht nach unten wachsen, denn **die Decke sinkt alle paar Schüsse um eine Reihe**.",
  sections: [
    {
      heading: "So funktioniert ein Level",
      blocks: [
        {
          type: "p",
          text: "Du zielst mit der Schleuder unten und schießt eine Blase nach der anderen ab. Sie bleibt dort hängen, wo sie eine andere Blase oder die Decke berührt. Kommt sie an eine Gruppe von **drei oder mehr Blasen derselben Farbe**, platzt die ganze Gruppe. Alle Blasen, die danach nicht mehr mit der Decke verbunden sind, fallen ebenfalls herunter. Lass jede Blase platzen, um zu gewinnen; landet eine Blase unterhalb der gestrichelten Linie unten, ist das Spiel vorbei.",
        },
        {
          type: "p",
          text: "Auf GameLake hat jede Farbe außerdem ihr eigenes Symbol (Herz, Stern, Blatt, Tropfen, Mond und Blume), du kannst also nach Form und nach Farbe sortieren.",
        },
      ],
    },
    {
      heading: "1. Wirf Trauben ab, statt nur Blasen platzen zu lassen",
      blocks: [
        {
          type: "p",
          text: "Drei Blasen platzen zu lassen entfernt drei. Die drei platzen zu lassen, an denen ein ganzer Haufen **hängt**, kann fünfzehn entfernen. Such vor jedem Schuss kleine einfarbige Gruppen weit oben, von denen alles darunter abhängt. Das sind deine besten Ziele, auch wenn weiter unten eine größere Gruppe derselben Farbe leichter zu treffen wäre.",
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
          alt: "Ein Bubble-Shooter-Feld. Eine blaue Blase wird gerade nach oben an die Decke neben zwei blaue Blasen geschossen. An diesen zwei blauen hängt rechts ein Haufen aus zehn Blasen anderer Farben.",
          caption:
            "Schieß Blau gerade nach oben neben die zwei blauen an der Decke. Drei platzen (hellgrün), und alle zehn Blasen, die daran hängen (orange), fallen.",
        },
        {
          type: "p",
          text: "Es bringt auch mehr Punkte. Auf GameLake zählt jede geplatzte Blase 10 und jede heruntergefallene 20, und fallen sechs oder mehr mit einem Schuss, gibt es für jede 10 Bonuspunkte dazu. Der Schuss oben bringt 330 Punkte vor dem Multiplikator der Stufe; drei lose Blasen woanders platzen zu lassen brächte 30.",
        },
      ],
    },
    {
      heading: "2. Bandenschüsse über die Wände",
      blocks: [
        {
          type: "p",
          text: "Die Seitenwände sind deine besten Freunde. Eine Blase, die von einer Wand abprallt, kommt schräg herein und erreicht so Lücken hinter anderen Blasen oder unter einem Überhang. Die Ziellinie auf GameLake zeigt den Abprall: Richte sie aus, schau, wo die gepunktete Linie endet, und schieß.",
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
          alt: "Eine rosa Blase prallt von der linken Wand ab und fliegt nach oben in eine kleine Lücke unter zwei rosa Blasen auf der linken Seite. Ein gerader Schuss auf diese Lücke würde die Blasen treffen, die in der Mitte hängen.",
          caption:
            "Die Lücke unter den zwei rosa Blasen ist hinter den Blasen in der Mitte versteckt. Über die linke Wand rutscht die rosa Blase hinein, und drei platzen.",
        },
        {
          type: "tip",
          text: "Je näher dein Ziel an der Wand liegt, desto höher an der Wand muss der Abprall sein. Für ein Ziel weiter innen prallst du weiter unten ab.",
        },
      ],
    },
    {
      heading: "3. Nutze Tauschen und plane zwei Blasen voraus",
      blocks: [
        {
          type: "p",
          text: "Die nächste Blase siehst du immer neben der Schleuder. Tippe auf die Schleuder (oder auf Tauschen), um zuerst diese zu schießen. Schau dir vor dem Schuss beide an: Hat die aktuelle Farbe keinen guten Platz, die nächste aber schon, dann tausche. Passen beide, spiel die, die die andere vorbereitet, zum Beispiel jetzt eine blaue Blase setzen, damit die nächste blaue eine Gruppe platzen lässt.",
        },
      ],
    },
    {
      heading: "4. Park sperrige Blasen dort, wo sie nicht stören",
      blocks: [
        {
          type: "p",
          text: "Manchmal passt keine der beiden Blasen. Schieß sie dann nicht mitten ins Feld, wo sie eine verirrte Farbe hinzufügt, die künftige Schüsse blockiert und tiefer hängt. Setz sie neben Blasen derselben Farbe, wo sie ein Paar bildet, das später platzt, oder an die Seiten, weg von den Hauptschussbahnen.",
        },
      ],
    },
    {
      heading: "5. Bleib der Decke voraus",
      blocks: [
        {
          type: "p",
          text: "Alle paar Schüsse rückt das ganze Feld eine Reihe nach unten. Die Punkte unter der Schleuder zählen die Schüsse bis zum nächsten Absinken herunter. Auf GameLake **zählt jeder Schuss**, auch die, die etwas platzen lassen, die Decke kommt also früher oder später immer:",
        },
        {
          type: "table",
          head: [
            "Modus",
            "Farben",
            "Decke sinkt alle",
            "Ziellinie",
            "Punkte",
          ],
          rows: [
            ["Leicht", "4", "10 Schüsse", "Volle Länge", "×1"],
            ["Mittel", "5", "7 Schüsse", "Kürzer", "×2"],
            ["Schwer", "6", "6 Schüsse", "Kurz", "×3"],
            ["Tageslevel", "5", "7 Schüsse", "Kürzer", "×2"],
          ],
          caption:
            "So unterscheiden sich die Modi. Weniger Farben heißt größere einfarbige Gruppen.",
        },
        {
          type: "p",
          text: "Achte auf deine **tiefsten** Blasen, nicht auf den Durchschnitt. Eine lange Kette, die in der Mitte herunterhängt, erreicht die Linie lange vor dem Rest des Feldes. Steht der Countdown kurz vor null, opfere einen Schuss, um das wegzuholen, was am tiefsten hängt, auch wenn es nicht dein bester Punkteschuss ist.",
        },
      ],
    },
    {
      heading: "6. Räum Farben ganz ab",
      blocks: [
        {
          type: "p",
          text: "Die Schleuder lädt nur Farben, die noch auf dem Feld sind. Sobald du die letzte Blase einer Farbe abgeräumt hast, kommt sie nicht mehr, und jeder Schuss passt mit höherer Wahrscheinlichkeit irgendwo. Geh spät im Level auf die Farben los, von denen nur noch wenige Blasen übrig sind: Wenn sie weg sind, wird der Rest des Levels leichter.",
        },
      ],
    },
    {
      heading: "7. Weniger Schüsse, mehr Sterne",
      blocks: [
        {
          type: "p",
          text: "Räumst du das Feld leer, bekommst du 500 Bonuspunkte (mal den Multiplikator des Modus) und bis zu drei Sterne. Die Sterne hängen davon ab, wie viele Schüsse du im Verhältnis zur Zahl der Blasen am Anfang gebraucht hast, deshalb bringen große abgeworfene Trauben den dritten Stern. Schüsse, die nur Blasen zum Feld hinzufügen, kosten dich doppelt: einmal bei den Sternen und einmal Zeit bis zur Decke.",
        },
      ],
    },
    {
      heading: "Häufige Fehler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Die leichteste Gruppe platzen lassen** statt der, an der eine Traube hängt.",
            "**Jedes Mal gerade in die Mitte schießen,** wodurch sich Blasen in der Mitte stapeln und am schnellsten die Linie erreichen.",
            "**Vergessen, die nächste Blase anzuschauen,** bevor man die aktuelle schießt.",
            "**Den Countdown ignorieren** und eine tiefe Kette beim Absinken der Decke über die Linie rutschen lassen.",
          ],
        },
        {
          type: "p",
          text: "Fang auf Leicht an, wo die Ziellinie genau zeigt, wo die Blase hängen bleibt, und übe dort Bandenschüsse. Dann steig auf Mittel und Schwer auf, wo die Linie kürzer wird und du den Abprall selbst einschätzen musst. Wenn dir diese Art Rätsel gefällt, probier als Nächstes unsere [Block Puzzle Tipps](/de/ratgeber/block-puzzle-tipps/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie gewinnt man bei Bubble Shooter?",
      "Lass alle Blasen auf dem Feld platzen, bevor eine davon die Linie unten überquert. Ziel auf die Blasen, an denen große Gruppen hängen, damit ganze Trauben auf einmal fallen.",
    ],
    [
      "Was ist die beste Bubble Shooter Strategie?",
      "Wirf Trauben ab, indem du die Blasen platzen lässt, an denen sie hängen, nutze Abpraller an den Wänden für versteckte Lücken, tausche, wenn die aktuelle Farbe nicht passt, und halte die tiefsten Blasen von der Linie fern.",
    ],
    [
      "Wie macht man bei Bubble Shooter Bandenschüsse?",
      "Ziel auf eine Seitenwand statt auf die Blasen. Die Blase prallt im gleichen Winkel ab und erreicht so Lücken hinter anderen Blasen. Die gepunktete Ziellinie auf GameLake zeigt den Abprall.",
    ],
    [
      "Bringen fallende Blasen mehr Punkte?",
      "Ja. Auf GameLake zählt eine heruntergefallene Blase 20 Punkte, doppelt so viel wie eine geplatzte, und fallen sechs oder mehr mit einem Schuss, gibt es 10 Bonuspunkte pro Blase.",
    ],
    [
      "Wann sinkt die Decke?",
      "Alle 10 Schüsse auf Leicht, alle 7 auf Mittel und beim Tageslevel und alle 6 auf Schwer. Die Punkte unter der Schleuder zeigen, wie viele Schüsse noch bleiben.",
    ],
    [
      "Kann ich Bubble Shooter ohne Farben spielen?",
      "Ja. Jede Farbe hat ihr eigenes Symbol, farbenblinde Spieler können Blasen also nach Form verbinden.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
