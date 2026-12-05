import type { TranslatedArticle, WaterSortDiagram } from "../types";

/*
 * Walkthrough level copied verbatim from the English guide (checked there with the game engine).
 * Colours: 0 red heart, 1 yellow star, 2 blue drop.
 */
const steps: { jars: number[][]; pour?: [number, number]; good?: number[] }[] =
  [
    { jars: [[0, 2, 2, 1], [0, 1, 0, 0], [2, 1, 1, 2], [], []], pour: [0, 3] },
    { jars: [[0, 2, 2], [0, 1, 0, 0], [2, 1, 1, 2], [1], []], pour: [2, 0] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2, 1, 1], [1], []], pour: [2, 3] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2], [1, 1, 1], []], pour: [0, 2] },
    { jars: [[0], [0, 1, 0, 0], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 0] },
    { jars: [[0, 0, 0], [0, 1], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 3] },
    { jars: [[0, 0, 0], [0], [2, 2, 2, 2], [1, 1, 1, 1], []], pour: [1, 0] },
    {
      jars: [[0, 0, 0, 0], [], [2, 2, 2, 2], [1, 1, 1, 1], []],
      good: [0, 2, 3],
    },
  ];
const step = (i: number): WaterSortDiagram => ({
  kind: "watersort",
  ...steps[i],
});

const article: TranslatedArticle = {
  source: "how-to-play-water-sort-puzzle",
  slug: "water-sort-anleitung",
  game: "watersort",
  title: "Water Sort Regeln: Anleitung und erste Level",
  seoTitle: "Water Sort Puzzle Regeln: Anleitung | GameLake",
  description:
    "Water Sort in fünf Minuten lernen: die Gießregeln, wie viel Wasser fließt und ein kleines Level Zug für Zug, geprüft vom Löser des Spiels.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bei Water Sort gießt du farbiges Wasser zwischen Gläsern hin und her, bis **in jedem Glas nur eine Farbe** ist. Tipp ein Glas an und dann ein anderes, um zu gießen: Wasser passt nur **auf dieselbe Farbe oder in ein leeres Glas**, und jedes Glas fasst 4 Schichten. Alle gleichen Schichten oben fließen zusammen, so viele hineinpassen.",
  sections: [
    {
      heading: "Die Regeln",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ziel:** Sortier das Wasser so, dass jedes Glas voll mit einer Farbe ist (oder leer). Ein fertiges Glas bekommt einen Goldstöpsel.",
            "**Gießen:** Tipp das Glas an, aus dem du gießt, dann das Glas, in das du gießt.",
            "**Passen:** Wasser landet nur auf **derselben Farbe** oder in einem **leeren Glas**. Ein volles Glas nimmt nichts auf.",
            "**Fassungsvermögen:** Jedes Glas fasst **4 Schichten**.",
            "**Reihenfolge:** Nur die oberste Farbe kann sich bewegen. Schichten darunter warten, bis alles darüber weg ist.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[3, 1], [2, 3, 0], [0, 0, 0, 0], []],
            good: [3],
            bad: [1, 2],
          },
          alt: "Vier Gläser. Im ersten ist Grün mit Gelb oben. Im zweiten Blau, Grün und oben Rot. Das dritte ist voll mit Rot. Das vierte ist leer und hellgrün umrandet; das zweite und dritte sind orange umrandet.",
          caption:
            "Wohin kann das Gelb? Ins leere Glas (hellgrün). Nicht auf das Rot und nicht ins volle Glas (orange).",
        },
        {
          type: "p",
          text: "Jede Farbe hat auf jeder Schicht ihr eigenes Symbol (ein Herz für Rot, ein Stern für Gelb, ein Tropfen für Blau und so weiter), du kannst also nach Form spielen, wenn Farben schwer zu unterscheiden sind.",
        },
      ],
    },
    {
      heading: "Wie viel Wasser fließt",
      blocks: [
        {
          type: "p",
          text: "Ein Zug bewegt **alle Schichten der obersten Farbe, die zusammen liegen**, solange Platz ist. Hat das Glas, in das du gießt, weniger Platz, fließt nur so viel hinüber, wie passt, und der Rest bleibt zurück.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[2, 1, 1, 1], [0, 0, 1], []],
            pour: [0, 1],
          },
          alt: "Im ersten Glas ist Blau mit drei gelben Schichten oben. Im zweiten zwei rote und eine gelbe Schicht, mit einem freien Platz. Ein Pfeil zeigt, wie aus dem ersten ins zweite Glas gegossen wird.",
          caption:
            "Drei gelbe Schichten oben, aber nur ein freier Platz: Ein Gelb fließt, zwei bleiben zurück.",
        },
        {
          type: "p",
          text: "So ein Teilguss ist erlaubt, verteilt das Gelb aber auf zwei Gläser, und das kostet dich später meist Züge. Es lohnt sich, den freien Platz zu zählen, bevor du tippst.",
        },
      ],
    },
    {
      heading: "Schritt für Schritt: ein Aufwärmlevel mit drei Farben",
      blocks: [
        {
          type: "p",
          text: "Hier ist ein kleines Level, Zug für Zug gelöst, mit Rot, Gelb und Blau und zwei leeren Gläsern. Nummeriere die Gläser von links von 1 bis 5. Es ist kleiner als jedes echte Level auf GameLake, aber jede Idee darin lässt sich übertragen. Wir haben es mit dem Löser des Spiels geprüft: Es lässt sich nicht in weniger als 7 Zügen sortieren.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: step(0),
              alt: "Start. Glas 1: Rot, Blau, Blau, oben Gelb. Glas 2: Rot, Gelb, Rot, Rot. Glas 3: Blau, Gelb, Gelb, Blau. Gläser 4 und 5 sind leer. Pfeil von Glas 1 zu Glas 4.",
              caption:
                "1. Noch passt nichts, also stell das Gelb aus Glas 1 in ein leeres Glas. Das legt zwei Blau frei.",
            },
            {
              diagram: step(1),
              alt: "Glas 1 hat jetzt Blau oben, Glas 4 hält ein Gelb. Pfeil von Glas 3 zu Glas 1.",
              caption:
                "2. Gieß das obere Blau aus Glas 3 auf das Blau in Glas 1. Das legt die Gelbs in Glas 3 frei.",
            },
            {
              diagram: step(2),
              alt: "Glas 3 hat jetzt zwei Gelb oben. Pfeil von Glas 3 zu Glas 4.",
              caption:
                "3. Beide Gelb fließen zusammen auf das Gelb in Glas 4.",
            },
            {
              diagram: step(3),
              alt: "Glas 3 hält ein einzelnes Blau, Glas 1 hat drei Blau auf Rot. Pfeil von Glas 1 zu Glas 3.",
              caption:
                "4. Alle drei Blau fließen auf das Blau in Glas 3. Das blaue Glas ist fertig.",
            },
            {
              diagram: step(4),
              alt: "Glas 1 hält ein Rot, Glas 3 ist voll Blau mit Korken. Pfeil von Glas 2 zu Glas 1.",
              caption: "5. Die zwei oberen Rot aus Glas 2 kommen zum Rot in Glas 1.",
            },
            {
              diagram: step(5),
              alt: "Glas 2 hat jetzt Gelb oben. Pfeil von Glas 2 zu Glas 4.",
              caption: "6. Das Gelb macht Glas 4 voll.",
            },
            {
              diagram: step(6),
              alt: "Glas 2 hält ein Rot. Pfeil von Glas 2 zu Glas 1.",
              caption: "7. Das letzte Rot macht Glas 1 voll.",
            },
            {
              diagram: step(7),
              alt: "Sortiert: Glas 1 voll Rot, Glas 3 voll Blau, Glas 4 voll Gelb, jedes mit Korken, und die Gläser 2 und 5 leer.",
              caption:
                "In 7 Zügen sortiert, und das zweite leere Glas wurde nie gebraucht.",
            },
          ],
        },
        {
          type: "p",
          text: "Drei Gewohnheiten haben die Arbeit gemacht: Der einzige Guss in ein leeres Glas war der, der **etwas Nützliches freigelegt** hat (das Blau), jeder andere Guss ging **auf eine passende Farbe**, und jedes Glas wurde **so früh wie möglich fertig gemacht**. Weil Glas 5 die ganze Zeit leer blieb, gab es immer einen Ausweg.",
        },
      ],
    },
    {
      heading: "Vier Anfängerfehler",
      blocks: [
        {
          type: "ol",
          items: [
            "**Beide leeren Gläser früh füllen.** Ohne leeres Glas kann eine verschüttete Farbe nur auf eine passende Farbe oben, und oft gibt es keine. Versuch, ein Glas so lange wie möglich leer zu halten.",
            "**Gießen, ohne darunter zu schauen.** Prüf vor jedem Zug, was er freilegt. Kann diese Farbe nirgendwohin, verschiebt der Zug das Problem vielleicht nur in ein anderes Glas.",
            "**Eine Farbe aufteilen.** Teilgüsse und dieselbe Farbe in zwei verschiedene Gläser zu gießen, verstreuen sie beide. Sie später wieder einzusammeln kostet Züge, und Züge kosten Sterne.",
            "**Mit Zurück ausprobieren.** Zurück ist begrenzt, denk also einen oder zwei Züge voraus, statt Dinge auszuprobieren. Ist ein Level schiefgegangen, setzt **Neustart** es zurück und füllt dein Zurück wieder auf.",
          ],
        },
      ],
    },
    {
      heading: "Deine ersten Level auf GameLake",
      blocks: [
        {
          type: "p",
          text: "Jedes Level wird zufällig verteilt und dann von einem Löser geprüft, es gibt also immer einen Weg, es zu sortieren. Jedes beginnt mit **zwei leeren Gläsern**, und die Zahl der Farben wächst mit der Zeit:",
        },
        {
          type: "table",
          head: ["Modus", "Farben", "Zurück pro Level", "+ Glas"],
          rows: [
            ["Leicht", "4 (Level 1–3), dann 5", "5", "Einmal pro Level"],
            ["Mittel", "7 (Level 1–5), dann 8", "3", "Einmal pro Level"],
            ["Schwer", "10, steigend bis 12", "1", "Nein"],
            ["Tagesrätsel", "9", "2", "Nein"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Par** ist die Zahl der Züge auf Hops' bestem Weg. Schaffst du es damit, gibt es drei Sterne; ein paar Züge mehr bringen immer noch zwei.",
            "**Zurück** nimmt einen Zug zurück, **+ Glas** fügt ein zusätzliches leeres Glas hinzu, und **Neustart** gibt dir das Level und dein Zurück wieder.",
            "**Zeig's mir** berechnet von deiner Stellung aus einen Weg zum Sieg und erklärt den nächsten Zug, zum Beispiel: „Nutz das leere Glas, um das Blau darunter freizulegen: Gieß das Gelb dort hinein.“ Gibt es keinen Weg zum Sieg mehr, sagt es dir das.",
            "Das **Tagesrätsel** ist für alle Spieler gleich, so kannst du deine Züge mit Freunden vergleichen.",
          ],
        },
        {
          type: "p",
          text: "Bereit für mehr? Die [Water Sort Tipps](/de/ratgeber/water-sort-tipps/) zeigen, wie du deine leeren Gläser schützt, ein paar Züge vorausplanst und aus einer engen Lage herauskommst.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Water Sort?",
      "Tipp ein Glas an, dann ein anderes, um zu gießen. Wasser passt nur auf dieselbe Farbe oder in ein leeres Glas, und jedes Glas fasst 4 Schichten. Sortier jede Farbe in ihr eigenes Glas, um zu gewinnen.",
    ],
    [
      "Darf man Wasser auf eine andere Farbe gießen?",
      "Nein. Ein Guss ist nur auf dieselbe Farbe oben oder in ein leeres Glas erlaubt.",
    ],
    [
      "Was passiert, wenn im Glas nicht genug Platz ist?",
      "Es fließen nur so viele Schichten, wie hineinpassen; der Rest bleibt im ersten Glas.",
    ],
    [
      "Wie viele leere Gläser bekommt man?",
      "Jedes Level auf GameLake beginnt mit zwei. Auf Leicht und Mittel kannst du pro Level mit + Glas eins dazunehmen.",
    ],
    [
      "Ist jedes Level lösbar?",
      "Ja. Jedes Level wird vor dem Spielen von einem Löser geprüft, und Par stammt von seinem besten Weg.",
    ],
  ],
  related: [
    "water-sort-puzzle-tips",
    "how-to-play-block-puzzle",
    "how-to-solve-nonograms",
  ],
};

export default article;
