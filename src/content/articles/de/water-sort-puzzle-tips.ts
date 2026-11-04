import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "water-sort-puzzle-tips",
  slug: "water-sort-tipps",
  game: "watersort",
  title: "Water Sort Tipps: So löst du jedes Level",
  seoTitle: "Water Sort Puzzle Tipps: Jedes Level lösen | GameLake",
  description:
    "So löst du Water Sort Level: leeres Glas schützen, prüfen, was jeder Zug freilegt, Gläser früh fertig machen, und Zurück, + Glas und Zeig's mir nutzen.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um ein Water-Sort-Rätsel zu lösen, hältst du so lange wie möglich ein **leeres Glas** frei und prüfst vor jedem Gießen, **welche Farbe darunter frei wird** und wohin sie danach kann. Mach ein Glas fertig, sobald ein Zug es füllt, verteil eine Farbe nicht auf mehrere Gläser und nimm Züge lieber früh als spät zurück. Auf GameLake wird jedes Level vorher von einem Löser geprüft, es gibt also immer einen Weg.",
  sections: [
    {
      heading: "Die Regeln in 30 Sekunden",
      blocks: [
        {
          type: "ul",
          items: [
            "Tipp ein Glas an, um es hochzunehmen, dann tipp ein anderes Glas an, um hineinzugießen.",
            "Wasser passt nur auf **dieselbe Farbe** oder in ein **leeres Glas**.",
            "Jedes Glas fasst **4 Schichten**. Alle Schichten der obersten Farbe fließen zusammen, so viele hineinpassen; der Rest bleibt zurück.",
            "Ein Glas voll mit einer Farbe bekommt einen Seerosen-Korken und ist fertig. Bring jede Farbe in ihr eigenes Glas, um zu gewinnen.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[0, 2, 1, 1], [3, 1], []],
            pour: [0, 1],
          },
          alt: "Drei Gläser. Im ersten sind Rot, Blau und oben zwei gelbe Schichten. Im zweiten ist Grün mit einer gelben Schicht oben. Das dritte ist leer. Ein Pfeil zeigt, wie aus dem ersten Glas ins zweite gegossen wird.",
          caption:
            "Beide gelben Schichten fließen zusammen auf das Gelb und füllen das zweite Glas. Gelb auf Grün zu gießen wäre nicht erlaubt.",
        },
        {
          type: "p",
          text: "Hat das Zielglas nur für einen Teil der obersten Farbe Platz, fließt auch nur so viel hinüber. Drei gelbe Schichten in ein Glas mit einem freien Platz gegossen bewegen ein Gelb und lassen zwei zurück, und das willst du selten.",
        },
      ],
    },
    {
      heading: "Tipp 1: Schütz dein leeres Glas",
      blocks: [
        {
          type: "p",
          text: "Jedes Level auf GameLake beginnt mit **zwei leeren Gläsern**, und die sind das Wertvollste auf dem Brett. Ein leeres Glas ist der einzige Ort für eine Farbe, die sonst nirgendwohin kann. So gräbst du verschüttete Schichten aus.",
        },
        {
          type: "p",
          text: "Füll ein leeres Glas möglichst nicht mit einer Farbe, die dort nur herumsteht. Gut genutzt ist ein leeres Glas für einen Zug, nach dem du es bald wieder leeren kannst, oder für einen, mit dem du ein Glas anfängst, das du fertig machen kannst: dieselbe Farbe, die in den nächsten Zügen aus zwei oder drei anderen Gläsern kommt.",
        },
      ],
    },
    {
      heading: "Tipp 2: Schau, was jeder Zug freilegt",
      blocks: [
        {
          type: "p",
          text: "Jeder Zug legt die Schicht darunter frei. Frag dich vor dem Gießen: Wenn diese Farbe weg ist, wohin kommt dann die Farbe darunter? Lautet die Antwort „nirgendwohin“, verschiebt der Zug das Problem vielleicht nur. Kann die Farbe darunter direkt auf eine passende Farbe, ist der Zug meist gut.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0, 4], [3, 0], []],
                pour: [0, 2],
              },
              alt: "Im ersten Glas sind Blau, Rot, Rot und oben Lila. Im zweiten Grün und Rot. Das dritte ist leer. Ein Pfeil zeigt, wie das Lila ins leere Glas gegossen wird.",
              caption: "Stell das Lila ins leere Glas …",
            },
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0], [3, 0], [4]],
                pour: [0, 1],
              },
              alt: "Jetzt liegen im ersten Glas oben zwei rote Schichten, und ein Pfeil zeigt, wie sie auf das Rot im zweiten Glas gegossen werden.",
              caption:
                "… und die zwei roten Schichten, die es versteckt hat, können zum anderen Rot.",
            },
          ],
        },
        {
          type: "p",
          text: "Genau so erklärt **Zeig's mir** einen solchen Zug: „Nutz das leere Glas, um das Rot darunter freizulegen: Gieß das Lila dort hinein.“",
        },
      ],
    },
    {
      heading: "Tipp 3: Mach Gläser fertig, wenn du kannst",
      blocks: [
        {
          type: "p",
          text: "Ein Zug, der ein Glas vervollständigt, lohnt sich fast immer. Ein fertiges Glas ist für immer aus dem Weg, es kann nie wieder blockiert werden, und du musst an eine Farbe weniger denken.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [
              [1, 1, 1],
              [2, 0, 1],
              [0, 0, 2],
            ],
            pour: [1, 0],
            good: [0],
          },
          alt: "Im ersten Glas sind drei gelbe Schichten. Im zweiten Blau, Rot und oben ein Gelb. Ein Pfeil zeigt, wie das Gelb ins erste Glas gegossen wird, das dann voll mit Gelb ist.",
          caption:
            "Ein Zug macht das gelbe Glas fertig, und es bekommt seinen Seerosen-Korken.",
        },
      ],
    },
    {
      heading: "Tipp 4: Halte jede Farbe zusammen",
      blocks: [
        {
          type: "p",
          text: "Verteilst du eine Farbe auf zwei halb volle Gläser, kostet dich das später zusätzliche Züge, weil du sie wieder einsammeln musst, und es verbraucht Platz, den du für andere Farben brauchst. Haben zwei Gläser oben dieselbe Farbe, gieß den **kleineren Teil auf den größeren**, damit der größere das Zuhause dieser Farbe wird.",
        },
        {
          type: "p",
          text: "Eine Farbe ganz **unten** in einem Glas ist ein natürlicher Kandidat für die endgültige Farbe dieses Glases: Sobald alles darüber weg ist, kannst du die anderen Schichten dieser Farbe direkt hineingießen.",
        },
      ],
    },
    {
      heading: "Tipp 5: Denk zwei oder drei Züge voraus",
      blocks: [
        {
          type: "ol",
          items: [
            "Such Züge, die ein Glas fertig machen. Die kommen zuerst.",
            "Such Züge auf eine passende Farbe, die außerdem eine Farbe freilegen, die irgendwohin kann.",
            "Erst dann nutz ein leeres Glas, und wähl den Zug, der die nützlichste Schicht darunter freilegt.",
            "Lässt dir jede Möglichkeit weder ein leeres Glas noch passende Farben oben, hör auf und nimm Züge zurück, bevor du eingemauert bist.",
          ],
        },
        {
          type: "tip",
          text: "Weniger Züge bringen mehr Sterne. Schaff Hops' besten Weg (das **Par** des Levels) für drei Sterne; bleibst du bei höchstens etwa einem Viertel mehr als Par, plus eins, gibt es immer noch zwei.",
        },
      ],
    },
    {
      heading: "Wenn du festhängst: Zurück, + Glas, Neustart oder Zeig's mir",
      blocks: [
        {
          type: "table",
          head: ["Modus", "Farben", "Zurück pro Level", "+ Glas"],
          rows: [
            ["Leicht", "4–5", "5", "Ja, einmal pro Level"],
            ["Mittel", "7–8", "3", "Ja, einmal pro Level"],
            ["Schwer", "10–12", "1", "Nein"],
            ["Tagesrätsel", "9", "2", "Nein"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Zurück** nimmt deinen letzten Zug zurück. Du hast nur ein paar pro Level, nutz sie also, um einen Fehler rückgängig zu machen, nicht zum Ausprobieren.",
            "**+ Glas** fügt bei Leicht und Mittel ein zusätzliches leeres Glas hinzu. Auf einem vollen Brett hilft das enorm, heb es dir also auf, bis du es wirklich brauchst.",
            "**Neustart** setzt das Level auf den Anfang zurück und gibt dir deine Zurück-Züge wieder.",
            "**Zeig's mir** berechnet von deiner Stellung aus einen Weg zum Sieg und erklärt den nächsten Zug in einfachen Worten. Gibt es keinen Weg zum Sieg mehr, sagt es dir das, damit du weißt, dass du Züge zurücknehmen oder neu starten solltest.",
          ],
        },
      ],
    },
    {
      heading: "Ist jedes Water-Sort-Level lösbar?",
      blocks: [
        {
          type: "p",
          text: "Auf GameLake ja. Jedes Level wird zufällig verteilt, dann sucht ein Löser einen Weg, es zu sortieren, bevor du es überhaupt siehst. Level, die der Löser nicht sortieren kann, und Level, die zu leicht sind, werden aussortiert. Die Zahl der Züge auf dem besten Weg des Lösers wird zum Par des Levels. Wenn du festhängst, ist das Level also nicht kaputt: Ein früherer Zug hat dich vom Gewinnweg abgebracht, und Zurück, Neustart oder Zeig's mir bringen dich wieder darauf.",
        },
        {
          type: "p",
          text: "Farbenblinde Spieler können nach Form sortieren: Jede Farbe hat auf jeder Schicht ihr eigenes Symbol, etwa ein Herz, einen Stern, einen Tropfen, ein Blatt oder einen Mond.",
        },
      ],
    },
  ],
  faq: [
    [
      "Ist jedes Water-Sort-Level lösbar?",
      "Auf GameLake ja. Jedes Level wird vor dem Spielen von einem Löser geprüft, es gibt also vom Start an immer einen Weg zum Sieg.",
    ],
    [
      "Wie viele Schichten fasst ein Glas?",
      "Vier. Ein Glas mit vier Schichten einer Farbe ist fertig und bekommt einen Seerosen-Korken.",
    ],
    [
      "Darf man bei Water Sort auf eine andere Farbe gießen?",
      "Nein. Wasser passt nur auf dieselbe Farbe oder in ein leeres Glas.",
    ],
    [
      "Was tun, wenn ich bei Water Sort festhänge?",
      "Nimm ein paar Züge zurück, hol dir bei Leicht oder Mittel das zusätzliche Glas oder starte neu. Zeig's mir zeigt einen Zug, der noch zum Sieg führt, oder sagt dir, dass es keinen Weg zum Sieg mehr gibt.",
    ],
    [
      "Wie bekommt man drei Sterne?",
      "Lös das Level mit höchstens so vielen Zügen wie Hops' bester Weg (Par). Ein paar Züge über Par bringen immer noch zwei Sterne.",
    ],
  ],
  related: [
    "how-to-play-water-sort-puzzle",
    "block-puzzle-tips",
    "how-to-solve-nonograms",
  ],
};

export default article;
