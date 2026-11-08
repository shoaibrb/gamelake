import type { TranslatedArticle } from "../types";

/** Eine Wand mit einer offenen Spalte: die klassische Chance, den Ball über die Steine zu bringen. */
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
    "Brick-Breaker-Tipps, die wirken: mit den Schlägerenden zielen, hinter die Steine tunneln, Combos bauen, TNT und Extras gut nutzen und Bosse besiegen.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Um bei Brick Breaker gut zu werden, **ziel mit dem Schläger**: Die Mitte schickt den Ball gerade hoch, die Enden steil zur Seite. Nutz das, um **eine Lücke zu öffnen und den Ball über die Steine zu bringen**, wo er viele von allein knackt und eine große Combo aufbaut. Behalte den Ball im Blick statt der Kapseln, weich den schlechten aus und heb dir die steilen Schüsse von den Enden für die letzten Steine auf.",
  sections: [
    {
      heading: "1. Ziel mit dem Schläger, nicht mit Glück",
      blocks: [
        {
          type: "p",
          text: "In jedem Brick-Breaker-Spiel lenkst du den Ball mit dem Schläger. Auf GameLake bestimmt die Stelle, an der der Ball auf dem Chrom-Schläger landet, seine neue Richtung: Die Mitte schickt ihn fast gerade hoch, auf halbem Weg fliegt er leicht schräg, und ganz am Ende bekommt er den steilsten Winkel.",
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
          alt: "Der Schläger mit fünf Pfeilen: gerade nach oben aus der Mitte, leicht schräg auf halbem Weg und steil schräg an beiden Enden.",
          caption:
            "Die Mitte des Schlägers schickt den Ball gerade hoch; die Enden schicken ihn zur Seite.",
        },
        {
          type: "p",
          text: "Willst du den Ball nach links schicken, fang ihn mit dem **linken** Teil des Schlägers; nach rechts mit dem **rechten**. Beweg dich einen Moment früher und lass den Ball dort landen, wo du willst, statt ihm in letzter Sekunde hinterherzujagen, das endet fast immer mit einem Treffer in der Mitte. Am Handy schiebst du den Daumen im Streifen unter dem Spielfeld, dann siehst du das ganze Feld.",
        },
        {
          type: "tip",
          text: "Schwer vorzustellen? Schalte **Zeig's mir** ein, und Hops zeigt es dir: wo der Ball landet, wo du den Schläger hinstellst und welchen Stein er trifft.",
        },
      ],
    },
    {
      heading: "2. Tunnel dich durch und bring den Ball hinter die Steine",
      blocks: [
        {
          type: "p",
          text: "Das Beste, was in einem Level passieren kann: Der Ball kommt **hinter** die Wand. Dort oben springt er zwischen Decke und Rückseite der Steine hin und her und knackt einen nach dem anderen, ohne zu dir zurückzukommen. So entstehen auch die größten Combos.",
        },
        {
          type: "p",
          text: "Such dir dafür eine Spalte aus (am besten nah an einer Seitenwand, wo das Zielen leicht ist) und triff sie, bis sie ganz offen ist. Dann schick den Ball mit einem steilen Schuss vom Schlägerende durch diesen Tunnel. Hat das Level Mauern, such die Lücken dazwischen: Das sind fertige Tunnel.",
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
          alt: "Fünf Reihen Steine mit einer offenen Spalte nahe der rechten Seite. Eine gepunktete Linie geht vom Schläger hoch, prallt an der rechten Wand ab, fliegt durch die offene Spalte und dann im Zickzack oben entlang; viele Steine der oberen Reihe sind blass, wo sie geknackt wurden.",
          caption:
            "Ein Schuss durch die offene Spalte, und der Ball knackt sich an der Rückseite der Wand entlang (blasse Steine sind geknackt).",
        },
      ],
    },
    {
      heading: "3. Bau Combos für hohe Punktzahlen auf",
      blocks: [
        {
          type: "p",
          text: "Die Punkte vervielfachen sich, solange der Ball Steine knackt, ohne deinen Schläger zu berühren: ab dem 4. Stein ×2, ab dem 7. ×3, und der Multiplikator steigt weiter bis ×5. Ein Tunnelschuss wie oben bringt viel mehr als dieselben Steine einzeln geknackt, und mehr Punkte heißt mehr Sterne.",
        },
        {
          type: "ul",
          items: [
            "**TNT** ist ein Geschenk für die Combo: Eine Explosion knackt die Steine drumherum, und liegt weiteres TNT in Reichweite, geht die ganze Kette hoch. Triff TNT, wenn es neben harten Stahl- oder Kristallsteinen liegt.",
            "**Drei Bälle** ist eine Combo-Maschine. Mehrere Bälle knacken Steine, während die Combo steigt; sie fängt erst neu an, wenn ein Ball den Schläger berührt.",
            "Der **Feuerball** fliegt durch Steine hindurch, ein Feuerschuss in eine dicke Wand kann also eine ganze Linie auf einmal knacken.",
          ],
        },
      ],
    },
    {
      heading: "4. Nutze Extras, aber jag ihnen nie hinterher",
      blocks: [
        {
          type: "p",
          text: "Ein verlorenes Leben kostet mehr, als dir irgendein Extra bringt. Die Regel ist also einfach: **Der Ball geht vor**. Hol dir eine fallende Kapsel nur, wenn der Ball weit oben ist und sich von dir wegbewegt. Und lern die zwei schlechten Kapseln, **Schrumpfen** und **Schneller Ball**: Die lässt du fallen.",
        },
        {
          type: "table",
          head: ["Extra", "Am besten so nutzen"],
          rows: [
            [
              "Breiter Schläger",
              "Entspann dich und probier steile Schüsse von den Enden; ein breiterer Schläger verzeiht späte Fänge.",
            ],
            [
              "Drei Bälle",
              "Schick die zusätzlichen Bälle in einen Tunnel oder auf die harten Steine; versuch nicht, alle drei zu retten.",
            ],
            [
              "Langsamer Ball",
              "Perfekt für die letzten Steine, wenn du ruhig und genau fangen musst.",
            ],
            [
              "Klebeschläger",
              "Fangen, hinschieben, wo du willst, dann tippen und den Ball genau dorthin schicken, wo du zielst.",
            ],
            [
              "Laser",
              "Park den Schläger unter einer Spalte aus Stahl oder Kristall und lass die Laser sich durchfressen.",
            ],
            [
              "Feuerball",
              "Schick ihn in den dicksten Teil der Wand oder direkt auf einen Boss.",
            ],
            [
              "Schild",
              "Ein Sicherheitsnetz für einen Ball: der richtige Moment für einen riskanten, steilen Schuss.",
            ],
            [
              "Magnet",
              "Die Kapseln kommen zu dir, und du behältst den Ball im Blick. Achtung: Er zieht auch schlechte an.",
            ],
          ],
        },
        {
          type: "p",
          text: "Münzsteine lassen immer ein Extra fallen, also knack sie früh: Je eher die Kraft kommt, desto mehr vom Level hilft sie dir. In Leveln mit dem Ziel „Münzen sammeln“ sind sie sogar das Ziel selbst.",
        },
      ],
    },
    {
      heading: "5. Mach die letzten Steine schnell fertig",
      blocks: [
        {
          type: "p",
          text: "Die letzten zwei, drei Steine fressen die meiste Zeit eines Levels. Zwei Gewohnheiten helfen:",
        },
        {
          type: "ol",
          items: [
            "**Schau, wo der Stein ist, und ziel dann darauf.** Einen Stein an der Seitenwand triffst du am leichtesten mit einem steilen Schuss vom anderen Schlägerende, über die Wand. Wandernde Steine gleiten hin und her: Ziel dorthin, wo sie hinwollen, nicht wo sie gerade sind.",
            "**Ändere den Winkel, wenn du immer danebenschießt.** Fliegt der Ball immer denselben Weg hoch und runter, fang ihn mit einem anderen Teil des Schlägers.",
          ],
        },
        {
          type: "p",
          text: "Schau dir auch das Ziel des Levels an. Bei „Schildkröten befreien“ musst du nur die Käfige knacken (je 2 Treffer), und bei „Punktzahl erreichen“ ist der letzte Stein egal, sobald die Punkte da sind.",
        },
      ],
    },
    {
      heading: "6. Bleib ruhig, wenn es schneller wird",
      blocks: [
        {
          type: "p",
          text: "Spätere Level haben mehr Reihen, härtere Steine und einen etwas schnelleren Ball, und die Kapsel Schneller Ball legt noch eins drauf. Halt den Schläger nah an der Mitte, solange der Ball oben ist, dann bist du nie mehr als einen halben Bildschirm von der Stelle entfernt, wo er herunterkommt. Im Vollbild wird das Spielfeld größer, was am Handy viel bringt.",
        },
        {
          type: "p",
          text: "Jedes 10. Level ist ein **Boss**: ein großes Steinwesen, das viele Treffer aushält, oben hin und her gleitet und fiese Kapseln fallen lässt. Weich aus, was er wirft, halt den Ball im Spiel und zermürb ihn Stück für Stück; mit Feuerball oder Laser ist der Kampf viel kürzer.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie zielt man bei Brick Breaker?",
      "Mit dem Schläger. Wo der Ball landet, bestimmt den Winkel: Die Mitte schickt ihn fast gerade hoch, die Enden steil zur Seite. Fang ihn links, um ihn nach links zu schicken, und rechts, um ihn nach rechts zu schicken.",
    ],
    [
      "Was ist die beste Strategie bei Brick Breaker?",
      "Eine Spalte nah an einer Seitenwand öffnen und den Ball hindurchschicken. Ist der Ball erst über den Steinen, knackt er viele von allein und baut eine große Combo auf, während du nur wartest, bis er zurückkommt.",
    ],
    [
      "Wie bekomme ich eine hohe Punktzahl?",
      "Mit langen Combos. Die Punkte vervielfachen sich bis ×5, solange der Ball Steine knackt, ohne den Schläger zu berühren; Tunnelschüsse, TNT-Ketten und drei Bälle bringen also viel mehr als einzelne Treffer. Übrige Leben am Ende heben die Punktzahl auch.",
    ],
    [
      "Wie besiege ich einen Boss?",
      "Halt zuerst den Ball im Spiel und triff den Boss, wann immer er dem Ball in den Weg gleitet. Weich den fiesen Kapseln aus, die er fallen lässt, und fang einen Feuerball oder Laser, wenn einer kommt: Damit geht es viel schneller.",
    ],
    [
      "Sollte ich jedes Extra fangen?",
      "Nein. Nur wenn der Ball sicher weit oben ist, und nie Schrumpfen oder Schneller Ball. Ein gutes Extra zu verpassen kostet nichts, aber den Ball zu verlieren kostet ein Leben.",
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
