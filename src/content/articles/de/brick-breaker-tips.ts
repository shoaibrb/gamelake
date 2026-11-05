import type { TranslatedArticle } from "../types";

/** A wall with one open column: the classic chance to get the pearl above the bricks. */
const gap = [
  "............",
  "aaaaaaaaa.aa",
  "bbbbbbbbb.bb",
  "ccccccccc.cc",
  "ddddddddd.dd",
  "eeeeeeeee.ee",
];

const article: TranslatedArticle = {
  source: "brick-breaker-tips",
  slug: "brick-breaker-tipps",
  game: "brickbreaker",
  title: "Brick Breaker Tipps: Richtig zielen und Level schnell schaffen",
  seoTitle: "Brick Breaker Tipps: Richtig zielen | GameLake",
  description:
    "Brick-Breaker-Tipps, die wirken: mit den Schlägerenden zielen, hinter die Steine tunneln, Combos bauen, Extras gut nutzen und die letzten Steine knacken.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Um bei Brick Breaker gut zu werden, **zielst du mit dem Schläger**: Die Mitte schickt den Ball senkrecht nach oben, die Enden schicken ihn steil zur Seite. Nutze das, um **eine Lücke zu öffnen und den Ball hinter die Steine zu bringen**, wo er viele von ihnen ganz von selbst zerbricht. Behalt den Ball im Blick statt der Extras, und heb dir steile Schläge von den Enden für die letzten Steine auf.",
  sections: [
    {
      heading: "1. Ziel mit dem Schläger, nicht mit Glück",
      blocks: [
        {
          type: "p",
          text: "In jedem Brick-Breaker-Spiel lenkst du den Ball über den Schläger. Auf GameLake bestimmt die Stelle, an der die Perle auf dem Baumstamm landet, ihre neue Richtung: Die Mitte schickt sie fast senkrecht nach oben, die halbe Strecke nach außen gibt eine leichte Schräge, und ganz am Ende entsteht der steilste Winkel, etwa 62 Grad von der Senkrechten.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "Der Baumstamm-Schläger mit fünf Pfeilen, die von ihm aufsteigen: senkrecht nach oben aus der Mitte, leicht schräg von der halben Strecke und stark schräg von jedem Ende.",
          caption:
            "Die Mitte des Stamms schickt die Perle senkrecht nach oben, die Enden schicken sie zur Seite.",
        },
        {
          type: "p",
          text: "Soll der Ball nach links, fängst du ihn also mit dem **linken** Teil des Schlägers; soll er nach rechts, mit dem **rechten**. Beweg dich einen Moment früher und lass den Ball dort landen, wo du willst, statt ihm in letzter Sekunde hinterherzujagen, denn das endet fast immer mit einem Treffer in der Mitte.",
        },
        {
          type: "tip",
          text: "Schwer vorzustellen? Schalte **Zeig's mir** ein, und Hops zeichnet dir alles ein: wo die Perle landet, einen blassen Stamm, der zeigt, wo du sie fangen solltest, und die Linie, die sie zum ausgesuchten Stein nimmt. Runden mit Hilfe sind Training und zählen nicht für die Bestenliste.",
        },
      ],
    },
    {
      heading: "2. Tunnel dich durch und bring den Ball hinter die Steine",
      blocks: [
        {
          type: "p",
          text: "Das Beste, was in einem Brick-Breaker-Level passieren kann, ist, dass der Ball **hinter** die Wand kommt. Dort oben prallt er zwischen Decke und Rückseite der Steine hin und her und zerbricht einen nach dem anderen, ohne zu dir zurückzukommen. So entstehen auch die größten Combos.",
        },
        {
          type: "p",
          text: "Dafür suchst du dir eine Spalte aus (meist nahe einer Seitenwand, wo das Zielen leicht ist) und triffst sie so lange, bis sie ganz nach oben offen ist. Dann schickst du den Ball mit einem steilen Schlag vom Ende des Schlägers durch diesen Tunnel.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: gap,
            paddle: 200,
            shot: { u: 0.4, seconds: 4 },
            maxWidth: 340,
          },
          alt: "Fünf Reihen Muscheln mit einer offenen Spalte nahe der rechten Seite. Eine gepunktete Linie führt vom Baumstamm hinauf, prallt von der rechten Wand ab, geht durch die offene Spalte und zickzackt dann oben entlang, wobei viele Muscheln der obersten Reihe verblasst sind, weil sie zerbrochen wurden.",
          caption:
            "Mit der Physik des Spiels nachgezeichnet: ein Schlag durch die offene Spalte, und die Perle arbeitet sich an der Rückseite der Wand entlang (verblasste Muscheln sind zerbrochen).",
        },
      ],
    },
    {
      heading: "3. Bau Combos für hohe Punktzahlen auf",
      blocks: [
        {
          type: "p",
          text: "Die Punkte vervielfachen sich, solange der Ball Steine zerbricht, ohne deinen Schläger zu berühren. Auf GameLake erhöht jeder Stein die Combo um eins: Der 4. bis 6. Stein zählt ×2, der 7. bis 9. ×3, und ab dem 13. zählt jeder Stein ×5. Ein Tunnelschlag wie oben bringt viel mehr als dieselben Steine einzeln zerbrochen.",
        },
        {
          type: "ul",
          items: [
            "Zerbrich die **harten Steine** (Steine und Eis) möglichst während einer Combo: Ein Eisblock bringt 40 Punkte, mit ×5 werden daraus 200.",
            "**Drei Perlen** ist eine Combo-Maschine. Mehrere Perlen zerbrechen Steine, während die Combo steigt, und sie wird erst zurückgesetzt, wenn eine davon den Stamm berührt.",
            "Auch die Schüsse der **Laserschildkröte** zählen: Jeder Stein, den er zerbricht, erhöht die Combo.",
          ],
        },
      ],
    },
    {
      heading: "4. Nutze Extras, aber jag ihnen nie hinterher",
      blocks: [
        {
          type: "p",
          text: "Ein verlorenes Leben kostet mehr, als dir irgendein Extra bringt, und wenn du ein Leben verlierst, gehen auch alle Extras aus. Die Regel ist also einfach: **Der Ball geht vor.** Hol dir eine fallende Blase nur, wenn der Ball weit oben ist und sich von dir wegbewegt.",
        },
        {
          type: "table",
          head: ["Extra", "Am besten nutzen"],
          rows: [
            [
              "Langer Stamm",
              "Entspann dich und spiel steile Schläge von den Enden; ein breiterer Stamm verzeiht späte Fänge.",
            ],
            [
              "Drei Perlen",
              "Lenk die zusätzlichen Perlen in einen Tunnel oder auf die harten Steine; versuch nicht, alle drei zu retten.",
            ],
            [
              "Langsame Perle",
              "Perfekt für die letzten Steine, wenn du sorgfältig und genau fangen musst.",
            ],
            [
              "Klebestamm",
              "Fangen, dorthin schieben, wo du willst, dann den Finger heben und die Perle genau dorthin schicken, wohin du zielst.",
            ],
            [
              "Laserschildkröte",
              "Stell den Stamm unter eine Spalte aus Steinen oder Eis und lass die Schüsse sich durcharbeiten.",
            ],
          ],
        },
        {
          type: "p",
          text: "Goldene Muscheln lassen immer ein Extra fallen, also knack sie früh: Je eher das Extra kommt, desto mehr vom Level profitiert davon.",
        },
      ],
    },
    {
      heading: "5. Mach die letzten Steine schnell fertig",
      blocks: [
        {
          type: "p",
          text: "Mit den letzten zwei, drei Steinen verbringst du die meiste Zeit eines Levels. Zwei Gewohnheiten helfen:",
        },
        {
          type: "ol",
          items: [
            "**Schau, wo der Stein ist, und ziel dann darauf.** Einen Stein nahe einer Seitenwand triffst du am leichtesten mit einem steilen Schlag vom gegenüberliegenden Ende des Schlägers, der unterwegs von der Wand abprallt.",
            "**Ändere den Winkel, wenn du ständig danebenliegst.** Fliegt der Ball immer wieder dieselbe Bahn hoch und runter, fang ihn mit einem anderen Teil des Schlägers. (Kreist ein Ball eine Weile in derselben Schleife, ohne etwas zu zerbrechen, kippt ihn das Spiel außerdem ein wenig, damit er nicht ewig kreist.)",
          ],
        },
      ],
    },
    {
      heading: "6. Bleib ruhig, wenn es schneller wird",
      blocks: [
        {
          type: "p",
          text: "Der Ball wird mit jedem zerbrochenen Stein etwas schneller, jedes Level endet also flotter, als es begann, und Schwer startet schneller und mit einem kürzeren Stamm. Halte deinen Schläger nahe der Mitte, solange der Ball hoch ist, dann bist du nie mehr als einen halben Bildschirm von der Stelle entfernt, an der er herunterkommt. Auf dem Handy ziehst du mit dem Daumen weit unten auf dem Bildschirm: Der Stamm folgt der Bewegung deines Fingers, so bleibt deine ganze Hand aus dem Weg.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie zielt man bei Brick Breaker?",
      "Mit dem Schläger. Wo der Ball auf ihm landet, bestimmt den Winkel: Die Mitte schickt ihn fast senkrecht nach oben, die Enden schicken ihn mit bis zu etwa 62 Grad zur Seite. Fang ihn mit dem linken Teil, damit er nach links fliegt, mit dem rechten, damit er nach rechts fliegt.",
    ],
    [
      "Was ist die beste Strategie bei Brick Breaker?",
      "Öffne eine Spalte nahe einer Seitenwand und schick den Ball hindurch. Ist der Ball erst über den Steinen, zerbricht er viele von selbst und baut eine große Combo auf, während du nur wartest, bis er zurückkommt.",
    ],
    [
      "Wie bekommt man eine hohe Punktzahl?",
      "Mit langen Combos. Die Punkte vervielfachen sich, solange der Ball Steine zerbricht, ohne den Schläger zu berühren, auf GameLake bis ×5. Tunnelschläge und mehrere Bälle bringen deshalb viel mehr als einzelne Treffer. Wer eine Runde mit übrigen Leben beendet, bekommt außerdem einen Bonus.",
    ],
    [
      "Wie verhindere ich, dass der Ball immer gleich hin und her fliegt?",
      "Fang ihn mit einem anderen Teil des Schlägers, um seinen Winkel zu ändern. GameLake lässt den Ball außerdem nie flach fliegen und kippt ihn leicht, wenn er eine Weile kreist, ohne etwas zu zerbrechen.",
    ],
    [
      "Sollte ich immer alle Extras fangen?",
      "Nein. Nur wenn der Ball sicher weit oben ist. Ein verpasstes Extra kostet nichts, aber ein verlorener Ball kostet ein Leben und schaltet alle Extras aus.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-history",
    "bubble-shooter-tips",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
