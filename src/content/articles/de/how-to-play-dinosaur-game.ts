import type { TranslatedArticle } from "../types";

/*
 * Numbers and diagram specs are copied unchanged from the English guide (checked against
 * src/games/dinorun/engine.ts there); only the words are translated.
 */
const article: TranslatedArticle = {
  source: "how-to-play-dinosaur-game",
  slug: "dino-spiel-anleitung",
  game: "dinorun",
  title: "Dino-Spiel: So geht's – springen, ducken, laufen",
  seoTitle: "Dino-Spiel spielen: Anleitung und Steuerung | GameLake",
  description:
    "So funktioniert das Dino-Spiel: tippen zum Springen, halten für höhere Sprünge, nach unten wischen zum Ducken. Alle Hindernisse, Punkte und ob es je endet.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Im Dino-Spiel läuft dein Dino von selbst, und du machst nur zwei Dinge: **springen** (auf den Bildschirm tippen oder Leertaste bzw. ↑ drücken) und **ducken** (nach unten wischen oder ↓ drücken). Spring über alles am Boden, duck dich unter allem, was auf Kopfhöhe fliegt, und lauf weiter, während das Spiel schneller wird. Deine Punktzahl wächst mit jedem gelaufenen Meter, und der Lauf endet, wenn du gegen etwas stößt.",
  sections: [
    {
      heading: "Das Ziel: so weit laufen wie möglich",
      blocks: [
        {
          type: "p",
          text: "Das Dino-Spiel ist ein **Endless Runner**. Es gibt keine Level und keine Ziellinie: Das Ufer hört nie auf, und die einzige Frage ist, wie weit du kommst. In der Version von GameLake, dem [Dino-Spiel](/de/spiele/dino-spiel/), läuft ein niedlicher korallenroter Dino an einem Seeufer vorbei an Schilf, Steinen, Baumstämmen und Libellen. Es ist inspiriert vom berühmten Offline-Dinosaurierspiel, das in Webbrowsern erscheint, wenn das Internet ausfällt, und es spielt sich genauso, alles hier funktioniert also auch dort.",
        },
        {
          type: "p",
          text: "Deine **Punktzahl** ist die gelaufene Strecke in Metern plus **10 Punkte für jede Beere**, die du unterwegs einsammelst. Dein Rekord auf jedem Level wird auf deinem Gerät gespeichert.",
        },
      ],
    },
    {
      heading: "Die Steuerung",
      blocks: [
        {
          type: "table",
          head: ["Um…", "Auf Handy oder Tablet", "Auf der Tastatur"],
          rows: [
            ["Loszulaufen", "Aufs Ufer tippen", "Leertaste"],
            ["Zu springen", "Tippen", "Leertaste, ↑ oder W"],
            ["Höher zu springen", "Finger draufhalten", "Leertaste halten"],
            ["Dich zu ducken", "Nach unten wischen oder die ↓-Taste halten", "↓ oder S halten"],
            ["Aus dem Sprung schnell zu landen", "In der Luft nach unten wischen", "↓ in der Luft"],
            ["Zu pausieren", "Die Pause-Taste", "P oder Esc"],
          ],
          caption: "Mit der Maus kannst du zum Springen aufs Ufer klicken.",
        },
        {
          type: "p",
          text: "Mehr gibt es nicht: kein Laufen nach links oder rechts, keine Angriffe. Im ganzen Spiel geht es ums **Timing** dieser zwei Bewegungen.",
        },
      ],
    },
    {
      heading: "Springen: tippen für kleine Hüpfer, halten für große",
      blocks: [
        {
          type: "p",
          text: "Ein kurzes **Tippen** ergibt einen kleinen Hüpfer: Der Dino bleibt etwas länger als eine halbe Sekunde in der Luft und steigt auf etwa das Anderthalbfache seiner eigenen Höhe. Das reicht für Schilf, Steine und kurze Baumstämme.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [20, 330],
            obstacles: [{ kind: "reed", x: 120, n: 2, ring: "lime" }],
            jumps: [{ x: 40, v: 5.6 }],
            ghosts: [
              { x: 40, h: 0, pose: "run" },
              { x: 90, h: 67 },
              { x: 186, h: 62 },
            ],
            dino: { x: 135, h: 87, pose: "air" },
          },
          alt: "Das Ufer von der Seite. Der Dino springt kurz vor zwei Schilfrohren ab, folgt einem gepunkteten Bogen darüber und landet ein gutes Stück dahinter.",
          caption:
            "Ein getippter Sprung über zwei Schilfrohre. Die gepunktete Linie ist der Weg der Dino-Füße, berechnet mit der echten Sprungphysik des Spiels.",
        },
        {
          type: "p",
          text: "**Hältst** du den Sprung (Finger auf dem Bildschirm lassen oder Leertaste halten), steigt der Dino noch einen Moment länger: Ein gehaltener Sprung geht etwa anderthalbmal so hoch und bleibt etwa ein Drittel länger in der Luft. Du brauchst ihn für **lange Baumstämme** und später im Lauf für **zwei Hindernisse dicht hintereinander**, die ein Sprung schaffen muss.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [30, 360],
            obstacles: [{ kind: "log", x: 170, w: 92 }],
            jumps: [
              { x: 60, v: 5.6, color: "orange" },
              { x: 60, v: 5.6, hold: 14, color: "lime" },
            ],
            dino: { x: 60, h: 0, pose: "run" },
          },
          alt: "Zwei gepunktete Sprungbögen starten an derselben Stelle vor einem langen Baumstamm. Der niedrigere orange Bogen landet auf dem hinteren Ende des Stamms, der höhere limettengrüne landet dahinter.",
          caption:
            "Gleicher Absprung, gleiches Tempo: Ein getippter Sprung (orange) landet auf dem Ende des langen Stamms, ein gehaltener (limettengrün) kommt drüber.",
        },
        {
          type: "tip",
          text: "Das Timing zählt mehr als die Höhe. Springst du **zu früh**, landest du auf dem Hindernis; ein schneller Sprung klappt dagegen noch bis kurz davor. Drückst du kurz vor der Landung erneut auf Springen, springt der Dino sofort wieder, sobald seine Füße den Boden berühren.",
        },
      ],
    },
    {
      heading: "Ducken: nur für Libellen auf Kopfhöhe",
      blocks: [
        {
          type: "p",
          text: "Nach dem ersten Stück Ufer flitzen **Libellen** heran, etwas schneller, als sich der Boden bewegt. Sie fliegen in drei Höhen, und jede braucht etwas anderes:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 140, y: 6, ring: "lime" }],
                jumps: [{ x: 70, v: 5.6 }],
                dino: { x: 70, h: 0, pose: "run" },
              },
              alt: "Eine Libelle, die knapp über dem Boden fliegt, mit einem gepunkteten Sprungbogen darüber.",
              caption: "Tief: drüberspringen, wie über einen Stein.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 34, ring: "lime" }],
                dino: { x: 62, h: 0, pose: "duck" },
              },
              alt: "Ein geduckter Dino, über dessen Rücken eine Libelle knapp hinwegfliegt.",
              caption: "Kopfhöhe: drunter durchducken.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 66 }],
                dino: { x: 62, h: 0, pose: "run" },
              },
              alt: "Ein stehender Dino mit einer Libelle, die weit über seinem Kopf fliegt.",
              caption: "Hoch: einfach weiterlaufen.",
            },
          ],
        },
        {
          type: "p",
          text: "Auch in der Luft ist Ducken nützlich: Der Dino **fällt dann schnell**, und wenn du zu früh gesprungen bist, kommst du rechtzeitig fürs nächste Hindernis wieder runter.",
        },
      ],
    },
    {
      heading: "Alles am Ufer und was du tun musst",
      blocks: [
        {
          type: "table",
          head: ["Hindernis", "Wie es aussieht", "Was du tust"],
          rows: [
            ["Schilf", "1 bis 3 Rohrkolben mit braunen Köpfen", "Tippen zum Springen"],
            ["Stein", "Ein kleiner oder großer grauer Stein", "Tippen zum Springen"],
            [
              "Baumstamm",
              "Ein langer umgefallener Stamm, manchmal mit Pilz",
              "Bei langen halten",
            ],
            [
              "Zwei hintereinander",
              "Ein kleiner Stein direkt hinter etwas anderem",
              "Ein gehaltener Sprung schafft beide",
            ],
            ["Tiefe Libelle", "Fliegt knapp über dem Boden", "Springen"],
            ["Libelle auf Kopfhöhe", "Auf Höhe des Dino-Kopfs", "Ducken"],
            ["Hohe Libelle", "Weit über dem Dino", "Nichts: drunter durchlaufen"],
            [
              "Beeren",
              "Blaue oder rosa Büschel, manche schweben hoch",
              "Hineinlaufen oder -springen: je 10 Punkte",
            ],
          ],
        },
      ],
    },
    {
      heading: "Tempo, Nacht und: Endet es jemals?",
      blocks: [
        {
          type: "p",
          text: "Der Lauf **wird die ganze Zeit schneller**, bis er sein Höchsttempo erreicht, auf Mittel nach etwa anderthalb Minuten. Schneller heißt weniger Zeit zum Reagieren, aber auch weitere Sprünge, das Timing verändert sich also im Lauf.",
        },
        {
          type: "p",
          text: "Alle **700 Meter** bricht die Dämmerung herein, und das Ufer wird eine Weile lang Nacht, mit Sternen, Mond und dunkleren Farben; dann kommt die Sonne zurück. Sonst ändert sich nachts nichts, aber es ist ein klassischer Moment, die Konzentration zu verlieren.",
        },
        {
          type: "p",
          text: "Und nein, das Spiel **endet nie** von selbst: Die Strecke geht endlos weiter. Ein Lauf endet nur, wenn du gegen etwas stößt (auf Leicht hast du drei Herzen, es braucht also drei Zusammenstöße).",
        },
      ],
    },
    {
      heading: "Modi, Zeig's mir und der Klassische Look",
      blocks: [
        {
          type: "ul",
          items: [
            "**Leicht** startet langsamer, gibt dir 3 Herzen und hält Libellen länger fern. Gut für Kinder und die ersten Läufe.",
            "Auf **Mittel** und **Schwer** endet der Lauf beim ersten Zusammenstoß; Schwer ist von Anfang an schneller, mit mehr Libellen und engeren Lücken.",
            "Im Modus **Täglich** laufen an diesem Tag alle dieselbe Strecke, so kannst du Distanzen mit Freunden vergleichen.",
            "Beim **Wettlauf** läufst du gleichzeitig mit jemand anderem dieselbe Strecke. Sein Geister-Dino läuft neben dir, und wer am weitesten kommt, gewinnt.",
            "Bei **Zeig's mir** markiert Hops, die Schildkröte, das nächste Hindernis und ruft im richtigen Moment „Spring!“ oder „Ducken!“, mit Begründung. Läufe mit Hilfe zählen nicht für deinen Rekord.",
            "Der **Klassische Look** schaltet auf graue Pixel auf Weiß um, wie beim Offline-Browserspiel, und nachts kehren sich die Farben um.",
          ],
        },
        {
          type: "p",
          text: "Bereit, deinen Rekord zu knacken? Lies unsere [Tipps für einen Highscore im Dino-Spiel](/de/ratgeber/dino-spiel-highscore-tipps/), oder [spiel das Dino-Spiel](/de/spiele/dino-spiel/) einfach gleich.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man das Dino-Spiel?",
      "Tipp auf den Bildschirm oder drück die Leertaste zum Springen, und wisch nach unten oder drück ↓ zum Ducken. Spring über alles am Boden, duck dich unter Libellen auf Kopfhöhe und lauf so weit du kannst.",
    ],
    [
      "Wie springt man im Dino-Spiel höher?",
      "Halte den Sprung, statt nur zu tippen: Finger auf dem Bildschirm lassen oder Leertaste halten. Ein gehaltener Sprung geht etwa anderthalbmal so hoch und bleibt länger in der Luft.",
    ],
    [
      "Endet das Dino-Spiel irgendwann?",
      "Nein. Es ist ein Endless Runner: Die Strecke geht nie aus. Es wird bis zu einem Höchsttempo schneller, und der Lauf endet, wenn du gegen etwas stößt.",
    ],
    [
      "Wie duckt man sich auf dem Handy?",
      "Wisch auf dem Spiel nach unten oder halte die runde ↓-Taste in der unteren Ecke gedrückt. Lass los, um wieder aufzustehen.",
    ],
    [
      "Kann ich das Dino-Spiel spielen, ohne dass das Internet ausfällt?",
      "Ja. Das Dino-Spiel auf GameLake läuft genauso in jedem Browser, auf Handy oder Computer, wann immer du willst. Es ist kostenlos und braucht weder Download noch Konto.",
    ],
  ],
  related: [
    "dinosaur-game-high-score-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
