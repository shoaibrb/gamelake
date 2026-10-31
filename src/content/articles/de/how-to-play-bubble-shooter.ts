import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "bubble-shooter-anleitung",
  game: "bubbleshooter",
  title: "Bubble Shooter spielen: Regeln und Tipps",
  seoTitle: "Bubble Shooter spielen: Regeln und Tipps | GameLake",
  description:
    "Bubble Shooter Regeln für Anfänger: zielen und Bandenschüsse, drei verbinden, fallende Blasen, die sinkende Decke, Punkte, Sterne und Schwierigkeitsstufen.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bei Bubble Shooter zielst du mit einer Schleuder unten am Bildschirm und schießt farbige Blasen nach oben aufs Feld. Eine Blase bleibt dort hängen, wo sie etwas berührt, und kommt sie an **drei oder mehr derselben Farbe**, platzen sie. Blasen, die danach an nichts mehr hängen, fallen herunter und bringen Bonuspunkte. Alle paar Schüsse **sinkt die Decke um eine Reihe**: Räum jede Blase ab, bevor eine die Linie unten überquert.",
  sections: [
    {
      heading: "Das Ziel",
      blocks: [
        {
          type: "p",
          text: "Ein Feld aus Blasen hängt oben am Bildschirm. Deine Aufgabe ist es, alle abzuräumen. Du gewinnst, wenn die letzte Blase platzt oder fällt, und verlierst, wenn eine Blase unterhalb der gestrichelten Linie nahe der Schleuder landet. Die Idee geht auf das Arcade-Spiel Puzzle Bobble von 1994 zurück, und unzählige Versionen sind gefolgt. Dieser Ratgeber erklärt die Regeln von [Bubble Shooter auf GameLake](/de/spiele/bubble-shooter/), das bei der klassischen Formel bleibt.",
        },
      ],
    },
    {
      heading: "Zielen und schießen",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ziel**, indem du irgendwo über der Schleuder ziehst (oder hältst). Eine gepunktete Linie zeigt, wohin die Blase fliegt.",
            "**Schieß**, indem du loslässt. Am Computer kannst du auch mit den Pfeiltasten zielen und mit der Leertaste schießen.",
            "**Lass Schüsse** von den Seitenwänden **abprallen**, um Blasen zu erreichen, die du direkt nicht triffst. Die Ziellinie zeigt den ersten Abprall.",
            "Die Blase fliegt, bis sie eine andere Blase oder die Decke berührt, und bleibt dann in der nächsten Lücke hängen.",
          ],
        },
        {
          type: "p",
          text: "Das Feld ist wie eine Bienenwabe gepackt: Reihen mit 9 Blasen wechseln sich mit Reihen aus 8 ab, die eine halbe Blase nach rechts versetzt sind, sodass jede Blase bis zu sechs andere berühren kann.",
        },
      ],
    },
    {
      heading: "Drei verbinden: wie Blasen platzen",
      blocks: [
        {
          type: "p",
          text: "Landet deine Blase neben anderen **derselben Farbe**, zähl die ganze verbundene Gruppe, inklusive der neuen Blase. Bei drei oder mehr platzt die Gruppe. Zwei reichen nicht: Die Blase bleibt einfach hängen, was als Anfang einer künftigen Dreiergruppe trotzdem nützlich sein kann.",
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
          alt: "Ein Feld aus farbigen Blasen. In der Schleuder liegt eine blaue Tropfen-Blase, die auf eine Lücke neben zwei blauen Blasen zielt. Die neue Blase und die zwei blauen, die sie berührt, sind hellgrün umrandet.",
          caption:
            "Die blaue Blase landet neben zwei blauen. Das ergibt eine Dreiergruppe, also platzen alle drei.",
        },
        {
          type: "p",
          text: "Auf GameLake hat jede Farbe außerdem ihr eigenes Symbol: ein rosa Herz, ein gelber Stern, ein grünes Blatt, ein blauer Tropfen, ein lila Mond und eine orange Blume, du kannst also nach Form und nach Farbe verbinden.",
        },
      ],
    },
    {
      heading: "Fallende Blasen",
      blocks: [
        {
          type: "p",
          text: "Nach dem Platzen fallen alle Blasen vom Feld, die nicht mehr über eine Kette anderer Blasen mit der Decke verbunden sind. Ihre Farbe ist egal. Fallende Blasen zählen doppelt, und mit ihnen werden große Level schnell abgeräumt.",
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
          alt: "Ein Feld, auf dem ein Haufen aus sieben Blasen an zwei blauen Blasen oben hängt. Der Schuss vervollständigt eine blaue Dreiergruppe, hellgrün umrandet, und die sieben Blasen darunter sind orange gestrichelt umrandet.",
          caption:
            "Das Platzen der drei blauen (hellgrün) löst die sieben Blasen darunter (orange gestrichelt). Auf GameLake bringt dieser Schuss 240 Punkte vor dem Multiplikator der Stufe.",
        },
      ],
    },
    {
      heading: "Die Decke und die Linie",
      blocks: [
        {
          type: "p",
          text: "Jeder Schuss zählt auf das nächste **Absinken der Decke** herunter: Ist der Zähler abgelaufen, rückt das ganze Feld eine Reihe nach unten. Die Punkte unter der Schleuder zeigen, wie viele Schüsse noch bleiben, und **jeder** Schuss zählt, auch Schüsse, die etwas platzen lassen.",
        },
        {
          type: "p",
          text: "Landet eine Blase unterhalb der gestrichelten Linie, ist das Spiel vorbei. Achte also auf deine **tiefsten** Blasen, nicht auf die durchschnittliche Höhe des Felds: Eine einzelne Kette, die in der Mitte herunterhängt, erreicht die Linie zuerst.",
        },
      ],
    },
    {
      heading: "Tauschen und die nächste Blase",
      blocks: [
        {
          type: "p",
          text: "Die **nächste** Blase siehst du immer neben der Schleuder. Tippe auf die Schleuder (oder auf Tauschen, oder S auf der Tastatur), um die beiden zu tauschen. Tauschen ist kostenlos, und du darfst es vor dem Schuss so oft tun, wie du willst.",
        },
        {
          type: "p",
          text: "Die Schleuder lädt nur Farben, die **noch auf dem Feld** sind. Räumst du die letzte Blase einer Farbe ab, kommt diese Farbe nicht mehr, das Ende eines Levels wird also leichter, je mehr Farben verschwinden.",
        },
      ],
    },
    {
      heading: "Schwierigkeitsstufen und das Tageslevel",
      blocks: [
        {
          type: "table",
          head: [
            "Stufe",
            "Farben",
            "Startreihen",
            "Decke sinkt alle",
            "Ziellinie",
            "Punkte ×",
          ],
          rows: [
            ["Leicht", "4", "6", "10 Schüsse", "Voll, bis zum Haftpunkt", "1"],
            ["Mittel", "5", "7", "7 Schüsse", "Mittellang", "2"],
            ["Schwer", "6", "8", "6 Schüsse", "Kurz", "3"],
            ["Tageslevel", "5", "7", "7 Schüsse", "Mittellang", "2"],
          ],
          caption:
            "Das Tageslevel ist für alle Spieler gleich, wechselt um Mitternacht und hat eine eigene Bestenliste.",
        },
        {
          type: "p",
          text: "Auf Leicht gibt es außerdem zu Beginn größere Klumpen derselben Farbe, also mehr fertige Treffer. Auf Schwer sind die Farben stärker gemischt, und durch die kürzere Ziellinie musst du lange Schüsse und Bandenschüsse selbst einschätzen.",
        },
      ],
    },
    {
      heading: "Punkte und Sterne",
      blocks: [
        {
          type: "table",
          head: ["Was passiert", "Punkte"],
          rows: [
            ["Jede Blase, die platzt", "10"],
            ["Jede Blase, die fällt", "20"],
            ["Sechs oder mehr fallen mit einem Schuss", "+10 extra für jede"],
            ["Das Feld leer räumen", "500 Bonus"],
          ],
          caption:
            "Alles wird dann mit dem Multiplikator der Stufe vervielfacht: ×1 auf Leicht, ×2 auf Mittel und beim Tageslevel, ×3 auf Schwer.",
        },
        {
          type: "p",
          text: "Räumst du das Feld leer, bekommst du außerdem **einen bis drei Sterne**, je nachdem, wie viele Schüsse du im Verhältnis zu den Blasen am Anfang gebraucht hast. Brauch höchstens so viele Schüsse wie 30 % der Startblasen für drei Sterne oder 50 % für zwei. Auf Leicht mit 51 Startblasen sind das 15 Schüsse oder weniger für drei Sterne.",
        },
      ],
    },
    {
      heading: "Fünf Tipps für Anfänger",
      blocks: [
        {
          type: "ol",
          items: [
            "**Ziel auf das, was alles hält.** Drei Blasen weit oben platzen zu lassen, kann einen ganzen Haufen abwerfen, für viel mehr Punkte als drei Blasen ganz unten.",
            "**Nutz die Wände.** Ein Bandenschuss bringt deine Blase hinter Hindernisse und unter Überhänge.",
            "**Schau dir vor dem Schuss die nächste Blase an.** Hat die aktuelle keinen guten Platz, tausche.",
            "**Park sperrige Farben** neben Blasen derselben Farbe oder außen an den Seiten, nie in der Mitte, wo sie künftige Schüsse blockieren.",
            "**Achte auf den Countdown.** Kurz bevor die Decke sinkt, kümmere dich um das, was am tiefsten hängt.",
          ],
        },
        {
          type: "p",
          text: "Mehr zu Bandenschüssen, zum Planen zwei Blasen voraus und zu drei Sternen findest du in unseren [Bubble Shooter Tipps](/de/ratgeber/bubble-shooter-tipps/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Bubble Shooter?",
      "Ziel mit der Schleuder und schieß Blasen aufs Feld. Kommt eine Blase an drei oder mehr derselben Farbe, platzen sie, und Blasen, die danach an nichts mehr hängen, fallen herunter. Räum das ganze Feld ab, bevor eine Blase die Linie unten überquert.",
    ],
    [
      "Wie viele Blasen muss man verbinden?",
      "Drei oder mehr derselben Farbe, die gerade geschossene Blase mitgezählt. Zwei einer Farbe bleiben auf dem Feld.",
    ],
    [
      "Warum fallen Blasen, ohne zu platzen?",
      "Blasen müssen über andere Blasen mit der Decke verbunden sein. Lässt du die platzen, die eine Gruppe halten, fällt alles darunter herunter, egal welche Farbe.",
    ],
    [
      "Wann sinkt die Decke?",
      "Nach einer festen Zahl von Schüssen: alle 10 auf Leicht, alle 7 auf Mittel und beim Tageslevel und alle 6 auf Schwer. Die Punkte unter der Schleuder zählen herunter.",
    ],
    [
      "Wie bekommt man bei Bubble Shooter drei Sterne?",
      "Räum das Feld mit höchstens so vielen Schüssen ab wie 30 % der Blasen am Anfang. Große abgeworfene Gruppen sind der Weg dorthin.",
    ],
    [
      "Ist Bubble Shooter auf GameLake kostenlos?",
      "Ja. Du spielst kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
