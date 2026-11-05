import type { TranslatedArticle } from "../types";
import { START_POSITION } from "../en/how-to-set-up-a-chess-board";

const article: TranslatedArticle = {
  source: "how-to-set-up-a-chess-board",
  slug: "schachfiguren-aufstellen",
  game: "chess",
  title: "Schachfiguren aufstellen: So baust du das Schachbrett richtig auf",
  seoTitle: "Schachfiguren aufstellen: Schritt für Schritt | GameLake",
  description:
    "Brett so drehen, dass rechts unten ein helles Feld liegt, Türme in die Ecken, Dame auf ihre Farbe. Dazu: Wer fängt an und wie viele Felder hat das Brett?",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Leg das Brett so hin, dass jeder Spieler **rechts unten ein helles Feld** hat. Stell die Bauern in die zweite Reihe. In der Grundreihe kommen die Türme in die Ecken, daneben die Springer, dann die Läufer, und die **Dame auf das Feld ihrer eigenen Farbe** (weiße Dame auf Weiß, schwarze Dame auf Schwarz); der König kommt auf das letzte freie Feld. Weiß zieht immer zuerst.",
  sections: [
    {
      heading: "Schritt 1: Dreh das Brett richtig herum",
      blocks: [
        {
          type: "p",
          text: "Ein Schachbrett hat 8 Reihen und 8 Linien aus abwechselnd hellen und dunklen Feldern. Bevor die Figuren draufkommen, dreh es so, dass jeder Spieler **in der rechten Ecke ein helles Feld** hat. Die übliche Eselsbrücke lautet: „Weiß rechts unten“.",
        },
        {
          type: "p",
          text: "Das ist der häufigste Fehler beim Aufbauen, und er hat Folgen: Ist das Brett verdreht, stehen König und Dame auf den falschen Feldern, und jede Eröffnung, die du lernst, sieht falsch aus.",
        },
      ],
    },
    {
      heading: "Schritt 2: Stell die Bauern auf",
      blocks: [
        {
          type: "p",
          text: "Jeder Spieler hat acht Bauern. Stell sie in die vorletzte Reihe vor dir: die **zweite Reihe** für Weiß und die siebte Reihe für Schwarz (von der Seite von Weiß aus gezählt). Die Bauern bilden eine Mauer vor den größeren Figuren.",
        },
      ],
    },
    {
      heading: "Schritt 3: Bau die Grundreihe auf",
      blocks: [
        {
          type: "p",
          text: "Die Grundreihe ist für beide Spieler gleich, von jeder Ecke nach innen:",
        },
        {
          type: "ol",
          items: [
            "Die **Türme** kommen in die beiden Ecken.",
            "Die **Springer** (die Pferde) kommen neben die Türme.",
            "Die **Läufer** kommen neben die Springer. Einer steht auf einem hellen, einer auf einem dunklen Feld.",
            "Die **Dame** kommt auf eines der beiden mittleren Felder: auf das in ihrer Farbe. Die weiße Dame beginnt auf einem hellen Feld, die schwarze Dame auf einem dunklen. Merke: „Die Dame steht auf ihrer Farbe.“",
            "Der **König** nimmt das letzte freie Feld neben der Dame.",
          ],
        },
        {
          type: "p",
          text: "Wenn alles stimmt, stehen sich die beiden Könige auf derselben Linie gegenüber, und die beiden Damen ebenso.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: START_POSITION },
          alt: "Die Grundstellung im Schach. Weiß auf den Reihen 1 und 2: Türme a1 und h1, Springer b1 und g1, Läufer c1 und f1, Dame d1, König e1, Bauern auf Reihe 2. Schwarz spiegelt das auf den Reihen 8 und 7 mit der Dame auf d8 und dem König auf e8.",
          caption:
            "Die Grundstellung. Die weiße Dame steht auf d1 (einem hellen Feld), die schwarze auf d8 (einem dunklen Feld). Die Könige stehen sich auf der e-Linie gegenüber.",
        },
      ],
    },
    {
      heading: "Wo jede Figur startet (Spickzettel)",
      blocks: [
        {
          type: "p",
          text: "Schachspieler benennen Felder mit einem Buchstaben für die Linie (a bis h, von der linken Seite von Weiß aus) und einer Zahl für die Reihe (1 bis 8, von der Seite von Weiß aus). Mit diesem System sieht die Aufstellung so aus:",
        },
        {
          type: "table",
          head: ["Figur", "Pro Seite", "Weiß startet auf", "Schwarz startet auf"],
          rows: [
            ["König", "1", "e1", "e8"],
            ["Dame", "1", "d1", "d8"],
            ["Türme", "2", "a1, h1", "a8, h8"],
            ["Läufer", "2", "c1, f1", "c8, f8"],
            ["Springer", "2", "b1, g1", "b8, g8"],
            ["Bauern", "8", "a2 bis h2", "a7 bis h7"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ra1", "Nb1", "Bc1", "Qd1", "Ke1", "Bf1", "Ng1", "Rh1"],
            ranks: [1],
            highlight: ["d1", "h1"],
          },
          alt: "Die Grundreihe von Weiß von a1 bis h1: Turm, Springer, Läufer, Dame, König, Läufer, Springer, Turm. Das Feld der Dame d1 und die Ecke h1 sind markiert, beide hell.",
          caption:
            "Die Grundreihe von Weiß. Die zwei Kontrollen: h1 (die rechte Ecke) ist hell, und die Dame steht auf einem hellen Feld.",
        },
      ],
    },
    {
      heading: "Wer fängt beim Schach an?",
      blocks: [
        {
          type: "p",
          text: "**Weiß zieht immer zuerst.** Danach ziehen die Spieler abwechselnd, je einen Zug. In einer freundschaftlichen Partie könnt ihr eine Münze werfen oder einen Bauern in einer Hand verstecken, um zu entscheiden, wer Weiß spielt, und für die nächste Partie die Farben tauschen. Bei Turnieren entscheiden die Veranstalter und achten darauf, dass jeder gleich oft mit Weiß spielt.",
        },
        {
          type: "p",
          text: "Der erste Zug ist ein kleiner Vorteil, deshalb wechseln die Spieler über mehrere Partien die Farben.",
        },
      ],
    },
    {
      heading: "Wie viele Felder und Figuren gibt es?",
      blocks: [
        {
          type: "ul",
          items: [
            "**64 Felder:** 8 Reihen zu je 8, davon 32 helle und 32 dunkle.",
            "**32 Figuren:** 16 für jeden Spieler, nämlich 1 König, 1 Dame, 2 Türme, 2 Läufer, 2 Springer und 8 Bauern.",
            "**204 Quadrate** ist die Antwort auf die Rätselversion der Frage. Zählst du jedes Quadrat jeder Größe, das du auf dem Brett finden kannst (64 der Größe 1×1, 49 der Größe 2×2 und so weiter bis zum einen 8×8), kommst du auf 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204.",
          ],
        },
      ],
    },
    {
      heading: "Kurze Checkliste zum Aufbauen",
      blocks: [
        {
          type: "ul",
          items: [
            "Helles Feld in deiner rechten Ecke.",
            "Bauern in der zweiten Reihe.",
            "Turm, Springer, Läufer von jeder Ecke nach innen.",
            "Dame auf ihrer Farbe, König daneben.",
            "König gegenüber König, Dame gegenüber Dame.",
            "Weiß ist am Zug.",
          ],
        },
        {
          type: "p",
          text: "Stehen die Figuren, lernst du als Nächstes, [wie die Schachfiguren ziehen](/de/ratgeber/schachfiguren-zuege/). Wenn du einfach nur spielen willst: GameLake baut das Brett für dich auf, und du kannst sofort gegen Hops, die Schildkröte, auf Leicht, Mittel oder Schwer spielen oder gegen einen Freund am selben Bildschirm.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie herum liegt ein Schachbrett?",
      "So, dass jeder Spieler rechts unten ein helles Feld hat. „Weiß rechts unten“ ist die Regel.",
    ],
    [
      "Steht die Dame links oder rechts vom König?",
      "Das hängt von deiner Farbe ab. Die Dame beginnt immer auf dem Feld ihrer eigenen Farbe: die weiße Dame auf dem hellen Feld d1, aus Sicht von Weiß links vom König; die schwarze Dame auf dem dunklen Feld d8, aus Sicht von Schwarz rechts vom König.",
    ],
    [
      "Wer fängt beim Schach an, Schwarz oder Weiß?",
      "Weiß zieht immer zuerst. Meist werden nach jeder Partie die Farben getauscht.",
    ],
    [
      "Wie viele Felder hat ein Schachbrett?",
      "64 Felder, 32 helle und 32 dunkle. Zählst du Quadrate jeder Größe mit (2×2, 3×3 und so weiter), sind es 204.",
    ],
    [
      "Wie viele Figuren gibt es beim Schach?",
      "Insgesamt 32, 16 pro Spieler: 8 Bauern, 2 Türme, 2 Springer, 2 Läufer, 1 Dame und 1 König.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
