import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "block-puzzle-tips",
  slug: "block-puzzle-tipps",
  game: "blockpuzzle",
  title: "Block Puzzle Tipps: So knackst du den Highscore",
  seoTitle: "Block Puzzle Tipps für einen Highscore | GameLake",
  description:
    "Mehr Punkte bei Block Puzzle: Mitte freihalten, alle drei Teile einplanen, große Teile zuerst legen, keine einzelnen Löcher lassen, Kombos und Serien.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Für einen Highscore bei Block Puzzle **hältst du die Mitte des Bretts frei**, damit große Teile immer passen, **schaust dir alle drei Teile an, bevor du eins legst**, und legst meist das größte zuerst. **Lass nie einzelne leere Felder** eingemauert zurück. Punkte gibt es fürs Abräumen, also bereite **Kombos** vor (mehrere Linien mit einem Teil) und räum Zug um Zug weiter ab, um einen **Serien**-Multiplikator aufzubauen.",
  sections: [
    {
      heading: "So zählt Block Puzzle die Punkte",
      blocks: [
        {
          type: "p",
          text: "Das Brett hat 9×9 Felder und ist in neun 3×3-Felder geteilt. Du bekommst immer drei Teile und ziehst sie aufs Brett; drehen lassen sich die Teile nicht. Füllst du eine ganze **Reihe**, eine ganze **Spalte** oder ein ganzes **3×3-Feld**, verschwinden diese Blöcke. Sind alle drei Teile gelegt, bekommst du drei neue. Das Spiel endet, wenn **keins** der Teile in deiner Leiste mehr irgendwo passt.",
        },
        {
          type: "p",
          text: "Auf GameLake bringt jeder gelegte Block 1 Punkt, aber die richtigen Punkte gibt es fürs Abräumen von Linien, und die wachsen schnell, wenn du mehrere auf einmal abräumst:",
        },
        {
          type: "table",
          head: ["Von einem Teil abgeräumte Linien", "Punkte"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
          caption:
            "Reihen, Spalten und 3×3-Felder zählen alle als Linien. Eine Serie vervielfacht diese Punkte.",
        },
        {
          type: "p",
          text: "Räumst du Zug um Zug ab, baust du eine **Serie** auf: Der zweite abräumende Zug in Folge zählt ×1,5, der dritte ×2 und so weiter bis ×4. Dazwischen darfst du bis zu zwei Teile legen, die nichts abräumen, ohne die Serie zu verlieren; ein drittes beendet sie.",
        },
      ],
    },
    {
      heading: "1. Halte die Mitte frei",
      blocks: [
        {
          type: "p",
          text: "Das Problem sind die größten Teile. Der 5er-Balken braucht fünf leere Felder in einer geraden Linie, und die große Ecke, das Plus und das lange T brauchen jeweils eine 3×3-Fläche. Die Mitte des Bretts ist der eine Ort, an dem diese immer passen, und der Ort, der am schwersten wieder aufzuräumen ist, wenn er erst einmal zugestellt ist. Bau von den Rändern und Ecken nach innen und füll das mittlere 3×3-Feld als Letztes.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "112223344",
              "1.......4",
              "5.......4",
              "5..ooo...",
              "5..ooo..6",
              "...ooo..6",
              "2.......6",
              "2........",
              "22.113355",
            ],
            tray: [["#####"], ["#..", "#..", "###"], ["##", "##"]],
          },
          alt: "Ein Block-Puzzle-Brett mit Blöcken an den Rändern und leerem mittlerem 3×3-Feld. Darunter liegen in der Leiste ein 5er-Balken, eine große L-förmige Ecke und ein 2×2-Quadrat, und alle drei würden passen.",
          caption:
            "Ein gesundes Brett: Die Blöcke liegen an den Rändern, die Mitte (eingefärbt) ist frei, und selbst der 5er-Balken und die große Ecke passen leicht.",
        },
      ],
    },
    {
      heading: "2. Schau dir zuerst alle drei Teile an",
      blocks: [
        {
          type: "p",
          text: "Bevor du irgendetwas legst, schau dir die ganze Leiste an und frag dich: **Wohin kommt jedes dieser drei Teile?** Die Reihenfolge zählt. Ein kleines Teil, das du unachtsam ablegst, kann den einzigen Platz für ein großes wegnehmen, und dann hängst du mit einem Teil fest, das nicht passt, und das Spiel ist vorbei.",
        },
        {
          type: "ul",
          items: [
            "**Leg das größte oder sperrigste Teil zuerst,** solange es noch Platz hat.",
            "**Kleine Teile sind deine Lückenfüller.** Heb sie dir für Lücken auf, die die großen nicht nutzen können.",
            "**Räumt ein Teil eine Linie ab,** zähl, wie viel Platz das freimacht: Manchmal schafft gerade ein kleines Teil, das zuerst eine Reihe abräumt, Platz für das große.",
          ],
        },
      ],
    },
    {
      heading: "3. Lass keine einzelnen Löcher",
      blocks: [
        {
          type: "p",
          text: "Ein leeres Feld mit Blöcken auf allen vier Seiten kann nur noch vom einzelnen 1er-Block gefüllt werden (oder indem eine Linie durch es abgeräumt wird). Liegen zwei oder drei davon verstreut herum, wird jede Reihe und Spalte, in der sie liegen, fast unmöglich zu vervollständigen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "1.2.33..4",
              "11h2.3.44",
              "..5.6.3..",
              ".55.66h6.",
              "...2..1..",
              ".44.2...5",
              "44h12.3.5",
              "..1..6...",
              "1...66.22",
            ],
          },
          alt: "Ein unordentliches Block-Puzzle-Brett mit überall verstreuten Teilen und drei einzelnen leeren Feldern, orange umkreist, die auf allen vier Seiten eingemauert sind.",
          caption:
            "Ein Brett in Not: Blöcke über die ganze Mitte verstreut und drei eingemauerte Löcher (umkreist), die nur ein einzelner Block füllen kann.",
        },
        {
          type: "p",
          text: "Leg Teile so, dass sie dicht am Rand des Bretts oder an anderen Blöcken anliegen, mit flachen Seiten aneinander. Ein ordentliches Brett mit geraden Kanten hat Platz für jede Form; ein zerklüftetes für fast keine.",
        },
      ],
    },
    {
      heading: "4. Bereite Kombos vor",
      blocks: [
        {
          type: "p",
          text: "Eine Linie nach der anderen abzuräumen hält dich am Leben, bringt aber langsam Punkte. Bau lieber zwei Linien, denen Felder **an derselben Stelle** fehlen, also eine Reihe und eine Spalte, die sich kreuzen, oder eine Reihe und ein 3×3-Feld, und vervollständige dann beide mit einem Teil.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "22..c....",
              "2...c..3.",
              "....c..33",
              "5...c....",
              "55..c..1.",
              "5...c..1.",
              "4...c.611",
              "44..p.66.",
              "cccppcccc",
            ],
          },
          alt: "Ein Block-Puzzle-Brett, auf dem ein kleines Eckteil aus drei Blöcken, in Hellgrün, gerade die letzten Lücken der untersten Reihe und der mittleren Spalte gefüllt hat. Die Blöcke dieser Reihe und Spalte sind hervorgehoben, weil sie gleich verschwinden.",
          caption:
            "Ein kleines Eckteil (hellgrün) vervollständigt die unterste Reihe und die mittlere Spalte auf einmal: zwei Linien, 50 Punkte statt 20.",
        },
        {
          type: "p",
          text: "Vergiss die 3×3-Felder nicht. Sie sind oft die schnellsten Linien zum Vervollständigen, und ein Teil, das ein 3×3-Feld und eine Reihe zusammen abschließt, ist eine günstige Kombo.",
        },
      ],
    },
    {
      heading: "5. Halte deine Serie am Leben",
      blocks: [
        {
          type: "p",
          text: "Weil die Serie zwei Züge ohne Abräumen übersteht, ist der beste Rhythmus: abräumen, legen, legen, abräumen. Hab immer mindestens eine Linie, der nur noch ein Teil fehlt, damit du ein Abräumen parat hast, wenn deine Serie es braucht. Mehrere halb fertige Linien über das Brett verteilt sind besser als eine perfekte Linie, die einen 5er-Balken braucht.",
        },
      ],
    },
    {
      heading: "6. Räum ab, bevor das Brett voll ist",
      blocks: [
        {
          type: "p",
          text: "Ist das Brett mehr als etwa halb voll, hör auf, Kombos zu bauen, und räum ab, was du kannst. Eine Kombo ist nichts wert, wenn dir der Platz ausgeht, bevor du sie fertig hast. Linien in der Mitte des Bretts abzuräumen ist jetzt besonders wertvoll, weil das wieder den Platz schafft, den große Teile brauchen.",
        },
      ],
    },
    {
      heading: "Leicht, Mittel, Schwer und das Tagesrätsel",
      blocks: [
        {
          type: "ul",
          items: [
            "**Leicht** gibt vor allem kleine Teile, versucht dir Leisten zu geben, die alle passen, und erlaubt dir, einen Zug zurückzunehmen. Ziel: 1.000 Punkte.",
            "**Mittel** gibt größere Teile und sorgt dafür, dass in jeder neuen Leiste mindestens ein Teil passt. Ziel: 1.500 Punkte.",
            "**Schwer** gibt mehr sperrige Formen, sorgt aber auch dafür, dass in jeder Leiste mindestens ein Teil passt. Ziel: 1.200 Punkte.",
            "**Das Tagesrätsel** gibt allen dieselben Teile in derselben Reihenfolge, so lassen sich Punkte fair vergleichen. Ziel: 1.200 Punkte.",
          ],
        },
        {
          type: "p",
          text: "Erreichst du das Ziel, zählt das Spiel als Sieg, und mit dem Doppelten oder Dreifachen bekommst du mehr Sterne. Siehst du keinen guten Zug, tippe auf **Zeig's mir**: Hops markiert eine Stelle und erklärt, warum sie gut ist, zum Beispiel weil sie eine Linie abräumt, fast eine vervollständigt oder ein großes Teil legt, solange noch Platz ist. Du magst solche Rätsel? Probier unsere [Bubble Shooter Tipps](/de/ratgeber/bubble-shooter-tipps/) oder [Sudoku lösen für Anfänger](/de/ratgeber/sudoku-loesen-fuer-anfaenger/), das dasselbe 9×9-Gitter aus 3×3-Blöcken nutzt.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie bekommt man bei Block Puzzle einen Highscore?",
      "Räum mit einem Teil mehrere Linien ab für Kombos und räum Zug um Zug weiter ab für einen Serien-Multiplikator. Halte die Mitte frei und vermeide einzelne Löcher, dann kannst du lange weiterspielen.",
    ],
    [
      "Wann endet Block Puzzle?",
      "Wenn keins der Teile in deiner Leiste mehr irgendwo aufs Brett passt. Platz für große Teile zu lassen ist der Schlüssel zu langen Spielen.",
    ],
    [
      "Kann man bei Block Puzzle Teile drehen?",
      "Nein. Die Teile behalten ihre Form, du musst also planen, wo jedes hinpasst, bevor du es legst.",
    ],
    [
      "Was zählt bei Block Puzzle als Linie?",
      "Eine volle Reihe, eine volle Spalte oder ein volles 3×3-Feld. Alle drei verschwinden auf dieselbe Weise, und mehrere mit einem Teil abzuräumen ist eine Kombo.",
    ],
    [
      "Wie funktioniert die Serie?",
      "Jeder abräumende Zug in Folge erhöht den Multiplikator: ×1,5 beim zweiten, ×2 beim dritten, bis ×4. Bis zu zwei Züge ohne Abräumen dazwischen halten die Serie am Leben.",
    ],
    [
      "Sollte ich das größte Teil zuerst legen?",
      "Meistens ja. Große Teile brauchen am meisten Platz, also leg sie, solange sie noch passen, und heb dir die kleinen zum Lückenfüllen auf.",
    ],
  ],
  related: [
    "how-to-play-block-puzzle",
    "bubble-shooter-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
