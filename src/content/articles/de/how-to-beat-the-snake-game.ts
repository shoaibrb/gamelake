import type { TranslatedArticle } from "../types";

/** A zigzag route across whole rows, from `from` (a row the head is on) for `rows` rows. */
function zigzag(startX: number, row: number, dir: 1 | -1, rows: number) {
  const out: string[] = [];
  let x = startX;
  let d = dir;
  for (let y = row; y < row + rows; y++) {
    while (x >= 0 && x <= 14) {
      out.push(`${x},${y}`);
      x += d;
    }
    x -= d;
    d = d === 1 ? -1 : 1;
    if (y + 1 < row + rows) out.push(`${x},${y + 1}`);
    x += d;
  }
  return out;
}

const article: TranslatedArticle = {
  source: "how-to-beat-the-snake-game",
  slug: "snake-spiel-tipps",
  game: "snake",
  title: "Snake Spiel Tipps: So knackst du den Highscore",
  seoTitle: "Snake Spiel Tipps für einen Highscore | GameLake",
  description:
    "So schlägst du Snake und holst einen Highscore: am Rand bleiben, früh abbiegen, nie in zu kleine Taschen, dem Schwanz folgen, Kombos nutzen.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Snake schlägst du, indem du länger wirst und mehr Punkte holst, bevor du crashst, und ein perfektes Spiel füllt das ganze Spielfeld. Bleib an den **Rändern** und halte die Mitte frei, **bieg früh ab** statt erst im letzten Feld, steuere nie in eine **Tasche, die kleiner ist als dein Körper**, und wenn du lang bist, **folg deinem Schwanz**. Auf GameLake baust du mit schnellem Fressen eine Kombo bis ×5 auf.",
  sections: [
    {
      heading: "Was heißt es, Snake zu schlagen?",
      blocks: [
        {
          type: "p",
          text: "Snake hat kein letztes Level. Jede Runde endet, wenn die Schlange crasht, Snake zu schlagen heißt also, ein Ziel zu schlagen: deinen Rekord, ein Längenziel oder das ultimative, jedes Feld des Spielfelds zu füllen.",
        },
        {
          type: "p",
          text: "Auf GameLake beginnt die Schlange mit 3 Feldern Länge auf einem 15×15-Feld. Erreichst du eine Länge von **10**, zählt die Runde als Sieg (ein Stern); **18** bringt zwei Sterne und **30** drei. Ein perfektes Spiel würde alle 225 Felder füllen.",
        },
      ],
    },
    {
      heading: "So zählen die Punkte auf GameLake",
      blocks: [
        {
          type: "table",
          head: ["Futter", "Punkte", "Wachstum"],
          rows: [
            ["Apfel oder Beere", "10", "+1 Feld"],
            [
              "Goldene Lotusblüte",
              "50",
              "+3 Felder (verschwindet nach etwa 7 Sekunden)",
            ],
          ],
        },
        {
          type: "p",
          text: "Die Punkte werden dann zweimal vervielfacht. Das Tempo multipliziert sie mit **×1 auf Leicht, ×2 auf Mittel und ×3 auf Schwer**. Und frisst du innerhalb von **3,5 Sekunden** nach dem letzten Bissen wieder, steigt deine Kombo um eins, bis höchstens **×5**. Eine goldene Lotusblüte auf Schwer bei Kombo ×5 ist 50 × 3 × 5 = **750 Punkte** wert, so viel wie 75 normale Äpfel auf Leicht.",
        },
        {
          type: "table",
          head: ["Tempo", "Schritte pro Sekunde am Anfang", "Ränder"],
          rows: [
            ["Leicht", "etwa 7", "Durchgehend"],
            ["Mittel", "etwa 9", "Durchgehend"],
            ["Schwer", "etwa 12", "Feste Wände"],
          ],
          caption:
            "Die Schlange wird außerdem mit jeden 5 Feldern Wachstum ein bisschen schneller.",
        },
      ],
    },
    {
      heading: "Tipp 1: Bleib am Rand und halte die Mitte frei",
      blocks: [
        {
          type: "p",
          text: "Die meisten Crashs passieren, wenn der eigene Körper das Spielfeld in kleine Räume zerhackt. Fährst du an den Rändern entlang und kehrst nach jedem Bissen dorthin zurück, liegt dein Körper außen, und die Mitte bleibt eine große freie Fläche. Futter erscheint immer auf einem leeren Feld, also stoß kurz hinein und fahr wieder hinaus.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "0,9",
              "0,10",
              "0,11",
              "0,12",
              "0,13",
              "0,14",
              "1,14",
              "2,14",
              "3,14",
              "4,14",
              "5,14",
              "6,14",
              "7,14",
              "8,14",
              "9,14",
              "10,14",
            ],
            food: [
              { at: "6,4", kind: "apple" },
              { at: "11,8", kind: "berry" },
            ],
            path: [
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "1,4",
              "2,4",
              "3,4",
              "4,4",
              "5,4",
              "6,4",
            ],
          },
          alt: "Ein 15×15-Spielfeld mit Wänden. Die Schlange liegt am unteren Rand und den linken Rand hinauf, der Kopf zeigt nach oben. Eine gepunktete Linie führt den linken Rand hinauf und dann hinüber zu einem Apfel oben in der Mitte. Die Mitte des Spielfelds ist leer.",
          caption:
            "Der Körper liegt an den Rändern, die Mitte bleibt frei. Plane die Kurve zum Apfel ein paar Felder vorher.",
        },
      ],
    },
    {
      heading: "Tipp 2: Bieg früh ab, nicht erst am Futter",
      blocks: [
        {
          type: "p",
          text: "Bei hohem Tempo ist das letzte Feld vor einer Wand oder deinem Körper der schlechteste Ort für eine Entscheidung. Leg deinen Weg fest, solange du noch ein paar Felder entfernt bist: in welche Reihe oder Spalte du einbiegst und wohin du nach dem Bissen fährst.",
        },
        {
          type: "p",
          text: "Für eine schnelle Kehrtwende drückst du die beiden Richtungen direkt nacheinander (zum Beispiel hoch, dann links). GameLake merkt sich bis zu drei Richtungswechsel der Reihe nach, ein schnelles Doppeltippen wird also zu einer sauberen Kehrtwende statt zu einem Crash. Eine Richtung genau zurück in deinen eigenen Hals wird ignoriert.",
        },
      ],
    },
    {
      heading: "Tipp 3: Fahr nie in eine Tasche, die kleiner ist als dein Körper",
      blocks: [
        {
          type: "p",
          text: "Diese Regel entscheidet lange Runden. Bevor du in einen abgeschlossenen Raum einbiegst, zähl grob seine Felder. Ist der Raum kleiner als deine Schlange, geht dir der Platz aus, bevor dein Schwanz weit genug weggezogen ist, um einen Ausgang zu öffnen. Bieg in die andere Richtung ab, auch wenn das Futter in der Tasche liegt.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            walls: true,
            body: [
              "9,6",
              "8,6",
              "7,6",
              "6,6",
              "5,6",
              "5,7",
              "5,8",
              "5,9",
              "4,9",
              "3,9",
              "2,9",
              "1,9",
              "0,9",
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "0,3",
              "0,2",
              "1,2",
              "2,2",
              "3,2",
              "4,2",
            ],
            danger: ["9,7"],
            path: ["9,5", "9,4", "9,3"],
          },
          alt: "Ein 10×10-Spielfeld mit Wänden. Eine Schlange aus 24 Feldern läuft von oben links den linken Rand hinunter, unten entlang und dann hinauf und hinüber, sodass ihr Kopf an der rechten Wand steht. Unter dem Kopf liegt in der Ecke unten rechts eine geschlossene Tasche aus 12 leeren Feldern, ihr Eingang ist orange umrandet. Eine gepunktete Linie zeigt, wie der Kopf stattdessen nach oben abbiegt.",
          caption:
            "Eine Schlange aus 24 Feldern überlebt keine Tasche aus 12 Feldern: Ihr Schwanz kann nicht rechtzeitig einen Ausgang freimachen. Bieg nach oben ab.",
        },
      ],
    },
    {
      heading: "Tipp 4: Folg deinem Schwanz, wenn du lang bist",
      blocks: [
        {
          type: "p",
          text: "Dein Schwanz ist der einzige Teil der Schlange, der sich immer wegbewegt. Auf GameLake kannst du sogar in das Feld fahren, das dein Schwanz gerade verlässt, denn es ist frei, wenn dein Kopf ankommt (außer du hast gerade gefressen, dann bleibt der Schwanz einen Schritt stehen, während du wächst). Bist du eingekesselt, gewinnst du Zeit, wenn du deinem Schwanz hinterherfährst, bis sich der Raum wieder öffnet.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: [
              "4,4",
              "4,5",
              "4,6",
              "5,6",
              "6,6",
              "6,5",
              "6,4",
              "6,3",
              "5,3",
              "4,3",
            ],
            path: ["4,3", "5,3", "6,3"],
            food: [{ at: "8,1", kind: "berry" }],
          },
          alt: "Eine Schlange aus 10 Feldern, zu einer kleinen Schleife eingerollt, der Kopf zeigt nach oben auf das Feld mit ihrer eigenen Schwanzspitze. Eine gepunktete Linie folgt dem Schwanz um die Schleife.",
          caption:
            "In das Feld zu fahren, das dein Schwanz verlässt, ist sicher. Eine enge Schleife kann also kreisen, während du auf eine Lücke wartest.",
        },
      ],
    },
    {
      heading: "Tipp 5: Nutz die Ränder auf Leicht und Mittel",
      blocks: [
        {
          type: "p",
          text: "Auf Leicht und Mittel gibt es keine Wände: Verlässt du eine Seite, kommst du auf der gegenüberliegenden wieder herein. Das macht das Spielfeld zu einer Schleife und bringt dir Abkürzungen. Futter nahe am rechten Rand ist vielleicht näher, wenn du nach links durch die Wand fährst. Denk daran, dass auch dein Körper durchläuft, schau dir also die andere Seite an, bevor du hindurchfährst.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: ["1,4", "0,4", "9,4", "8,4", "7,4", "7,5", "7,6"],
            food: [{ at: "3,4", kind: "apple" }],
            path: ["2,4", "3,4"],
          },
          alt: "Ein 10×10-Spielfeld ohne Wände. Der Kopf der Schlange ist nahe am linken Rand, und der Rest ihres Körpers geht am rechten Rand weiter, weil sie gerade durch die Seite des Spielfelds gefahren ist. Ein Apfel liegt zwei Felder vor dem Kopf.",
          caption:
            "Durchgehende Ränder: Die Schlange hat das Feld rechts verlassen und kam links wieder herein, direkt neben dem Apfel.",
        },
      ],
    },
    {
      heading: "Tipp 6: Jag die Lotusblüte nur auf freiem Weg",
      blocks: [
        {
          type: "p",
          text: "Manchmal erscheint nach dem Fressen eine goldene Lotusblüte. Sie ist fünf Äpfel wert, lässt dich um drei wachsen und hält deine Kombo am Laufen, verschwindet aber nach etwa sieben Sekunden. Hol sie dir, wenn der Weg frei ist. Sich durch eine Lücke zu quetschen, um sie zu erreichen, ist der klassische Weg, eine lange Runde wegzuwerfen, zumal du auf einen Schlag drei Felder länger wirst.",
        },
      ],
    },
    {
      heading: "Die Zickzack-Route für ein fast perfektes Spiel",
      blocks: [
        {
          type: "p",
          text: "Sehr lange Schlangen brauchen eine feste Route. Die sicherste fährt das Spielfeld Reihe für Reihe ab, hin und her wie beim Rasenmähen, sodass der Körper immer in ordentlichen parallelen Linien liegt und es nie eine Tasche gibt, in die man fallen kann. Das ist langsam, du verlierst also Kombos, aber so werden die längsten Runden gespielt.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "9,1",
              "10,1",
              "11,1",
              "12,1",
              "13,1",
              "14,1",
              "14,0",
              "13,0",
              "12,0",
              "11,0",
              "10,0",
              "9,0",
              "8,0",
              "7,0",
              "6,0",
            ],
            food: [{ at: "4,5", kind: "apple" }],
            path: zigzag(8, 1, -1, 5),
          },
          alt: "Ein 15×15-Spielfeld mit Wänden. Die Schlange läuft die oberste Reihe nach rechts entlang, biegt dann nach unten ab und die zweite Reihe zurück nach links. Eine gepunktete Linie setzt das Hin-und-her-Muster über die nächsten Reihen fort.",
          caption:
            "Rasenmähen: ganze Reihen hin und her, damit der Körper nie eine Lücke lässt, in der du gefangen werden könntest.",
        },
        {
          type: "p",
          text: "Ein Haken auf Schwer: Das 15×15-Feld hat eine ungerade Zahl von Feldern, und eine geschlossene Schleife auf einem Gitter besucht immer eine gerade Zahl. Keine Schleife kann also alle 225 Felder abdecken, und ganz am Ende eines perfekten Spiels musst du immer einmal vom Muster abweichen.",
        },
      ],
    },
    {
      heading: "Steuerung und andere kleine Vorteile",
      blocks: [
        {
          type: "ul",
          items: [
            "**Lenken** kannst du durch Wischen auf dem Spielfeld, mit den Pfeiltasten oder W, A, S, D oder mit dem Steuerkreuz am Bildschirm.",
            "**Pause** machst du mit dem Pause-Knopf oder der Leertaste. Das Spiel pausiert auch von selbst, wenn du den Tab wechselst.",
            "**Fang auf Leicht an.** Langsamere Schritte und durchgehende Ränder sind der beste Ort, um Rand- und Schwanz-Gewohnheiten zu lernen, bevor die Wände auf Schwer kommen.",
            "Dein Rekord wird für jedes Tempo gespeichert, vergleich also Gleiches mit Gleichem.",
          ],
        },
        {
          type: "p",
          text: "Neugierig, woher das Spiel kommt? Lies [die Geschichte des Snake-Spiels](/de/ratgeber/snake-spiel-geschichte/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Kann man Snake wirklich durchspielen?",
      "Nur, indem man das ganze Spielfeld füllt, und das ist extrem schwer. Die meisten wollen stattdessen ihren eigenen Rekord oder ein Längenziel schlagen. Auf GameLake zählt Länge 10 als Sieg.",
    ],
    [
      "Was ist die beste Strategie bei Snake?",
      "Bleib an den Rändern, halte die Mitte frei, plane Kurven früh, fahr nie in einen Raum, der kleiner ist als dein Körper, und folg deinem Schwanz, wenn du lang bist.",
    ],
    [
      "Wie bekommt man bei Snake auf GameLake einen Highscore?",
      "Spiel Mittel oder Schwer für den Multiplikator ×2 oder ×3, friss innerhalb von 3,5 Sekunden hintereinander, um eine Kombo bis ×5 aufzubauen, und schnapp dir goldene Lotusblüten, wenn der Weg frei ist.",
    ],
    [
      "Kann die Schlange durch Wände fahren?",
      "Auf Leicht und Mittel ja: Sie kommt auf der anderen Seite wieder heraus. Auf Schwer sind die Ränder feste Wände, und wer eine trifft, beendet die Runde.",
    ],
    [
      "Kann die Schlange umkehren?",
      "Nein. Eine Richtung genau zurück, woher du kommst, wird ignoriert, du kannst also nicht in deinen Hals crashen, weil du die falsche Richtung gedrückt hast.",
    ],
  ],
  related: ["snake-game-history", "how-to-win-2048", "bubble-shooter-tips"],
};

export default article;
