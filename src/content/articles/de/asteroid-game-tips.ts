import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "asteroid-game-tips",
  slug: "asteroid-spiel-tipps",
  game: "spacerocks",
  title: "Asteroid-Spiel Tipps: So knackst du den Highscore",
  seoTitle: "Asteroid-Spiel Tipps für den Highscore | GameLake",
  description:
    "Mehr Punkte im Asteroid-Spiel: in der Mitte bleiben, kurz Schub geben, vorhalten, einen großen Felsen nach dem anderen zerlegen und Untertassen zuerst.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Für einen Highscore im Asteroid-Spiel **bleibst du nahe der Mitte** und lässt die Felsen zu dir kommen, gibst **kurz Schub**, statt Fliegen gedrückt zu halten, **zielst dorthin, wohin ein Felsen fliegt**, nicht dorthin, wo er gerade ist, und **zerlegst einen großen Felsen nach dem anderen**, damit sich der Himmel nie mit schnellen kleinen Stücken füllt. Schieß **Untertassen zuerst** ab: Sie schießen zurück, und die kleine bringt 1.000 Punkte.",
  sections: [
    {
      heading: "1. Bleib nahe der Mitte und flieg nicht schnell",
      blocks: [
        {
          type: "p",
          text: "Der sicherste Platz am Himmel ist der, an dem du am meisten Zeit zum Reagieren hast, und das ist meistens irgendwo in der Mitte mit freiem Raum ringsum. Felsen treiben von allen Seiten herein und wechseln über die Ränder, deshalb kann ein Schiff, das nah an einem Rand steht, von etwas getroffen werden, das es noch gar nicht gesehen hat.",
        },
        {
          type: "p",
          text: "Das Schiff behält sein Tempo, wenn du Fliegen loslässt, und ein schnelles Schiff hat weniger Zeit zum Ausweichen als ein langsames. Die meisten Schiffe gehen verloren, weil sie schnell in eine Gruppe Felsen fliegen. Gib **kurz Schub**, um dich an eine bessere Stelle zu schieben, und dreh dich und schieß dann von dort. Treibst du zu schnell, dreh dich um und gib einmal kurz Schub in die Gegenrichtung.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            wrap: true,
            ship: { at: [500, 500], heading: -30 },
            rocks: [
              { at: [760, 300], size: 2, v: [-110, 85], ring: "orange" },
              { at: [180, 230], size: 3, v: [60, -20] },
              { at: [260, 780], size: 1, v: [-80, 40] },
              { at: [820, 790], size: 3, v: [40, 30] },
            ],
            shots: [[560, 465]],
          },
          alt: "Hops' Schiff in der Mitte des Himmels. Ein mittlerer Felsen oben rechts ist orange eingekreist, sein Pfeil zeigt auf das Schiff. Die anderen Felsen bewegen sich weg.",
          caption:
            "Aus der Mitte siehst du alles kommen. Kümmere dich zuerst um den eingekreisten Felsen: Er ist der einzige, der auf dich zufliegt.",
        },
      ],
    },
    {
      heading: "2. Ziel dorthin, wo der Felsen sein wird",
      blocks: [
        {
          type: "p",
          text: "Deine Schüsse sind schnell, aber nicht sofort da. Ein Schuss legt in einer halben Sekunde etwa ein Drittel des Himmels zurück, und in dieser Zeit fliegt ein Felsen weiter. Bei einem Felsen, der seitlich treibt, zielst du ein Stück **vor ihn**, auf seiner Bahn, damit Schuss und Felsen an derselben Stelle ankommen. Kleine Felsen sind am schnellsten, also musst du bei ihnen am meisten vorhalten.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [300, 150, 600, 520],
            ship: { at: [500, 600], heading: -57 },
            rocks: [{ at: [750, 300], size: 2, v: [-90, 0], ring: "lime" }],
            lines: [
              [
                [500, 600],
                [696, 300],
              ],
            ],
            shots: [[565, 500]],
          },
          alt: "Das Schiff schießt nach rechts oben. Ein mittlerer Felsen bewegt sich nach links; eine gestrichelte Linie führt vom Schiff zu einem Punkt knapp links vom Felsen, wo der Schuss ihn trifft.",
          caption:
            "Der Felsen fliegt nach links, also zielt das Schiff auf das Ende der gestrichelten Linie, nicht auf den Felsen. Dort treffen sie sich.",
        },
        {
          type: "p",
          text: "Bei nahen Felsen musst du kaum vorhalten, bei fernen mehr. Wenn du unsicher bist, feuere eine kurze Salve, die quer über die Bahn des Felsens streicht: Mit bis zu vier Schüssen gleichzeitig in der Luft trifft meistens einer. Auf GameLake zeichnet **Zeig's mir** dir genau diese gestrichelte Linie vom Schiff zum Treffpunkt, so bekommst du schnell ein Gefühl dafür.",
        },
      ],
    },
    {
      heading: "3. Zerleg einen großen Felsen nach dem anderen",
      blocks: [
        {
          type: "p",
          text: "Jeder große Felsen wird zu zwei mittleren und dann zu vier kleinen, und mit jedem Schritt werden die Stücke schneller und schwerer zu treffen. Wenn du jeden großen Felsen sofort abschießt, ist der Himmel bald voller flinker kleiner Felsen, die in alle Richtungen fliegen.",
        },
        {
          type: "p",
          text: "Such dir stattdessen einen großen Felsen aus, zerbrich ihn und jag seine Stücke, bevor du den nächsten anrührst. So bleibt der Himmel übersichtlich, und die langsamen großen Felsen, die an den Rändern treiben, hast du leicht im Blick. Gut für deine Punkte ist es auch: Die kleinen Stücke bringen je 100, fünfmal so viel wie ein großer Felsen.",
        },
        {
          type: "tip",
          text: "Wenn nur noch ein oder zwei kleine Felsen übrig sind, hetz dich nicht. Am Ende einer Welle kommen Untertassen früher, also sorg dafür, dass du den ganzen Himmel siehst, bevor du die Welle beendest.",
        },
      ],
    },
    {
      heading: "4. Schieß Untertassen zuerst ab",
      blocks: [
        {
          type: "p",
          text: "Eine Untertasse ist das Einzige am Himmel, das zurückschießt. Die große feuert in zufällige Richtungen, was bei vollem Himmel gefährlich ist. Die kleine zielt auf dich, nur knapp daneben, und bringt **1.000 Punkte**, so viel wie zehn kleine Felsen. Wenn eine von beiden seitlich hereingleitet, dreh dich und kümmere dich um sie, bevor du zu den Felsen zurückkehrst.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [100, 200, 800, 560],
            ship: { at: [420, 600], heading: -40 },
            saucer: { at: [760, 330], small: true },
            rocks: [{ at: [250, 330], size: 2, v: [70, 40] }],
            lines: [
              [
                [420, 600],
                [745, 330],
              ],
            ],
            arrows: [{ from: [800, 330], to: [880, 360], color: "orange" }],
          },
          alt: "Eine kleine rosa Untertasse rechts, die wegfliegt. Das Schiff zielt mit einer gestrichelten Linie auf sie und lässt einen mittleren Felsen vorerst links liegen.",
          caption:
            "Die kleine Untertasse zielt auf dich und bringt 1.000. Erwisch sie, bevor sie wieder schießt, dann zurück zu den Felsen.",
        },
        {
          type: "p",
          text: "Schüsse und Zusammenstöße von Untertassen zerbrechen auch Felsen, aber dafür bekommst du keine Punkte. Fliegt eine Untertasse in einen Felsen, ist sie weg und mit ihr deine Chance auf ihre Punkte.",
        },
      ],
    },
    {
      heading: "5. Nutze die Ränder zu deinem Vorteil",
      blocks: [
        {
          type: "p",
          text: "Weil der Himmel keine Ränder hat, wechseln auch deine Schüsse die Seite. Einen Felsen knapp hinter dem linken Rand triffst du, indem du über den rechten Rand hinausschießt, oft schneller, als dich ganz umzudrehen. Derselbe Trick rettet dich, wenn es eng wird: Wenn du über einen Rand hinaustreibst, landest du auf der gegenüberliegenden Seite, weg vom Gedränge.",
        },
        {
          type: "p",
          text: "Denk nur daran, dass auch Felsen die Seite wechseln. Bevor du dich nahe an einem Rand einrichtest, wirf einen Blick auf den gegenüberliegenden Rand, ob dort gleich etwas durchkommt.",
        },
      ],
    },
    {
      heading: "6. Hol aus jedem Schiff das Beste heraus",
      blocks: [
        {
          type: "ul",
          items: [
            "**Nach einem Crash** wartet das nächste Schiff, bis die Mitte frei ist, und kann dann ein paar Sekunden lang nicht getroffen werden. Nutze die Zeit, um dich zum nächsten Felsen zu drehen, nicht um wegzufliegen.",
            "**Extraschiffe** gibt es alle 10.000 Punkte (5.000 auf Leicht). Untertassen und kleine Felsen sind der schnelle Weg dorthin.",
            "**Achte auf deine Schüsse.** Nur vier Schüsse können gleichzeitig in der Luft sein (fünf auf Leicht). Wenn du auf einen fernen Felsen ballerst, bleibt dir vielleicht keiner für einen nahen.",
            "**Einen Felsen rammen** zerbricht ihn und bringt dir seine Punkte, kostet aber ein Schiff. Das lohnt sich nie.",
          ],
        },
      ],
    },
    {
      heading: "Übe im Modus Täglich und spiel gegen Freunde",
      blocks: [
        {
          type: "p",
          text: "Im Modus **Täglich** bekommen alle in jeder Welle dieselben Felsen. So kannst du deine Punkte fair mit Freunden vergleichen und denselben Anfang ein paarmal üben. Beim **Wettlauf** spielst du mit jemand anderem drei Minuten lang dasselbe Spiel auf Mittel, und die beste Punktzahl gewinnt. Wer vorsichtig spielt und seine Schiffe behält, schlägt meistens jemanden, der schnell punktet und früh crasht.",
        },
        {
          type: "p",
          text: "Weltraumfelsen folgt den Regeln des Arcade-Spiels Asteroids von 1979, deshalb funktionieren diese Tipps in den meisten Spielen dieser Art. Neu dabei? Fang mit [den Regeln des Asteroid-Spiels](/de/ratgeber/asteroid-spiel-regeln/) an und [spiel dann Weltraumfelsen](/de/spiele/raumschiff-spiel/) auf Leicht mit eingeschaltetem Zeig's mir.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie im Asteroid-Spiel?",
      "Bleib nahe der Mitte, beweg dich mit kurzem Schub, ziel dorthin, wohin die Felsen fliegen, zerleg einen großen Felsen nach dem anderen und schieß Untertassen ab, sobald sie auftauchen.",
    ],
    [
      "Soll ich mich bewegen oder stehen bleiben?",
      "Meistens stehen bleiben und drehen. Schnelles Fliegen ist der häufigste Grund für einen Crash. Beweg dich nur, um aus der Bahn eines Felsens oder in freien Raum zu kommen, und zwar mit kurzem Schub.",
    ],
    [
      "Warum werde ich ständig von hinten getroffen?",
      "Felsen und Schüsse von Untertassen wechseln über die Ränder. Was auf einer Seite verschwindet, kommt auf der anderen zurück. Halte dich also von den Rändern fern und schau auf die andere Seite, bevor du dich einrichtest.",
    ],
    [
      "Welche Ziele bringen die meisten Punkte?",
      "Die kleine Untertasse (1.000 Punkte), dann die große Untertasse (200) und kleine Felsen (100). Mittlere Felsen bringen 50 und große 20.",
    ],
    [
      "Wie bekomme ich mehr Leben?",
      "Für jedes Extraschiff brauchst du 10.000 Punkte (5.000 auf Leicht). Du kannst bis zu 9 Schiffe haben.",
    ],
  ],
  related: [
    "how-to-play-asteroid-game",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
