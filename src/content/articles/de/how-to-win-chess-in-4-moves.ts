import type { TranslatedArticle } from "../types";
import { START_POSITION } from "../en/how-to-set-up-a-chess-board";

/** Replace pieces in the start position: moves like ["Pe2", "Pe4"]. */
function after(moves: [string, string][], removed: string[] = []) {
  let pos = START_POSITION.filter((p) => !removed.includes(p));
  for (const [from, to] of moves) pos = pos.map((p) => (p === from ? to : p));
  return pos;
}

const afterQh5 = after([
  ["Pe2", "Pe4"],
  ["pe7", "pe5"],
  ["Bf1", "Bc4"],
  ["nb8", "nc6"],
  ["Qd1", "Qh5"],
]);

const mate = after(
  [
    ["Pe2", "Pe4"],
    ["pe7", "pe5"],
    ["Bf1", "Bc4"],
    ["nb8", "nc6"],
    ["Qd1", "Qf7"],
    ["ng8", "nf6"],
  ],
  ["pf7"],
);

const defended = after([
  ["Pe2", "Pe4"],
  ["pe7", "pe5"],
  ["Bf1", "Bc4"],
  ["nb8", "nc6"],
  ["Qd1", "Qh5"],
  ["pg7", "pg6"],
]);

const article: TranslatedArticle = {
  source: "how-to-win-chess-in-4-moves",
  slug: "schaefermatt-in-4-zuegen",
  game: "chess",
  title: "Schachmatt in 4 Zügen: das Schäfermatt (und wie du es abwehrst)",
  seoTitle: "Schachmatt in 4 Zügen: das Schäfermatt | GameLake",
  description:
    "Das Schäfermatt Schritt für Schritt: die vier Züge, warum f7 die Schwachstelle ist, wie du es mit einem Zug abwehrst und was Partien wirklich gewinnt.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Das Schachmatt in 4 Zügen heißt **Schäfermatt**: 1. e4 e5 2. Lc4 Sc6 3. Dh5 Sf6?? 4. Dxf7#. Die weiße Dame und der Läufer zielen beide auf f7, das Feld, das nur der schwarze König schützt. Es klappt nur, wenn dein Gegner die Drohung übersieht; abwehren lässt es sich mit einem einzigen Zug wie 3…g6 oder 3…De7.",
  sections: [
    {
      heading: "Die vier Züge Schritt für Schritt",
      blocks: [
        {
          type: "p",
          text: "Schachzüge werden mit dem Buchstaben der Figur (K König, D Dame, T Turm, L Läufer, S Springer, kein Buchstabe für einen Bauern) und dem Zielfeld notiert. „x“ bedeutet Schlagen und „#“ Schachmatt. Falls das neu für dich ist: Wie die Felder heißen, erklären wir in [Schachfiguren aufstellen](/de/ratgeber/schachfiguren-aufstellen/).",
        },
        {
          type: "ol",
          items: [
            "**1. e4 e5.** Beide Seiten ziehen den Königsbauern zwei Felder vor. Das öffnet eine Diagonale für den weißen Läufer und einen Weg für die Dame.",
            "**2. Lc4 Sc6.** Der weiße Läufer geht nach c4, von wo er direkt auf f7 zielt. Schwarz entwickelt einen Springer.",
            "**3. Dh5 Sf6??** Die weiße Dame kommt nach h5. Jetzt greifen Dame und Läufer beide f7 an, und die Dame hat auch den Bauern auf e5 im Visier. Schwarz greift die Dame mit dem Springer an, tut aber nichts gegen die Drohung auf f7. Das ist der entscheidende Fehler.",
            "**4. Dxf7#.** Die Dame schlägt den Bauern auf f7 mit Schach. Der Läufer auf c4 deckt sie, der König kann sie also nicht schlagen, und er hat kein sicheres Feld. Schachmatt.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: afterQh5,
            arrows: [
              ["h5", "f7"],
              ["c4", "f7"],
            ],
            captures: ["f7"],
          },
          alt: "Stellung nach 1. e4 e5 2. Lc4 Sc6 3. Dh5. Pfeile zeigen, dass die weiße Dame auf h5 und der weiße Läufer auf c4 beide auf den schwarzen Bauern auf f7 zielen.",
          caption:
            "Nach 3. Dh5: Dame und Läufer zielen beide auf f7 (umrandet). Schwarz muss das Feld jetzt verteidigen.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: mate, highlight: ["f7", "e8"] },
          alt: "Schlussstellung des Schäfermatts. Die weiße Dame auf f7, gedeckt vom Läufer auf c4, gibt dem schwarzen König auf e8 Schach. Der König kann die Dame nicht schlagen und auf kein sicheres Feld ziehen: Schachmatt.",
          caption:
            "4. Dxf7#. Der König kann die Dame nicht schlagen (der Läufer auf c4 deckt sie), und d7, d8 und f8 sind von eigenen schwarzen Figuren besetzt.",
        },
      ],
    },
    {
      heading: "Warum f7 das Ziel ist",
      blocks: [
        {
          type: "p",
          text: "Zu Beginn der Partie ist der Bauer auf f7 (f2 bei Weiß) der schwächste Punkt der Stellung. Jeder andere Bauer der zweiten Reihe wird von mindestens einer Figur außer dem König gedeckt, aber f7 schützt **nur der König**. Zwei Angreifer gegen einen Verteidiger heißt, dass der Bauer fällt, und wenn er mit Schach direkt neben dem König fällt, gibt es oft kein Entkommen, weil der König von seinen eigenen Figuren eingesperrt ist.",
        },
        {
          type: "p",
          text: "Dieselbe Idee gibt es mit der Dame auf f3 statt h5 (1. e4 e5 2. Lc4 Lc5 3. Df3 mit der Drohung Dxf7#). Die Antwort ist dieselbe: f7 decken oder die Linie sperren, zum Beispiel mit 3…Sf6.",
        },
      ],
    },
    {
      heading: "So wehrst du das Schachmatt in 4 Zügen ab",
      blocks: [
        {
          type: "p",
          text: "Die Verteidigung ist einfach, wenn du danach suchst. Nach 1. e4 e5 2. Lc4 Sc6 3. Dh5 hält jeder dieser Züge Schwarz sicher:",
        },
        {
          type: "ul",
          items: [
            "**3…g6.** Der Bauer sperrt die Diagonale der Dame nach f7 und greift die Dame an, die nochmal ziehen muss. Geht sie nach f3, um die Drohung zu erneuern, sperrt 4…Sf6 auch diese Linie.",
            "**3…De7.** Die Dame deckt f7 und den Bauern auf e5. Das ist solide, blockiert aber eine Weile den Läufer auf f8.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: defended,
            highlight: ["g6"],
            captures: ["h5"],
          },
          alt: "Stellung nach 3…g6. Der schwarze Bauer auf g6 versperrt der Dame den Weg nach f7 und greift die weiße Dame auf h5 an.",
          caption:
            "3…g6 sperrt die Diagonale von h5 nach f7 und greift die Dame an (umrandet). Weiß muss einen weiteren Zug für sie aufwenden.",
        },
        {
          type: "tip",
          text: "Vorsicht mit 3…g6, wenn dein Bauer auf e5 ungedeckt ist (zum Beispiel nach 2…Lc5 statt 2…Sc6). Dann gewinnt Dxe5+ einen Bauern mit Schach und greift zugleich den Turm auf h8 an. Mit dem Springer auf c6, der e5 deckt, ist g6 in Ordnung.",
        },
        {
          type: "p",
          text: "Die allgemeine Gewohnheit, die diese und viele andere Fallen verhindert: **Frag dich nach jedem Zug deines Gegners, was er angreift.** Stehen Dame und Läufer gemeinsam auf ein Feld nahe deinem König gerichtet, zähl Angreifer und Verteidiger, bevor du irgendetwas anderes tust.",
        },
      ],
    },
    {
      heading: "Ist das Schäfermatt ein guter Weg zu gewinnen?",
      blocks: [
        {
          type: "p",
          text: "Gegen absolute Anfänger klappt es überraschend oft, deshalb lohnt es sich, es zu kennen. Gegen jeden, der richtig verteidigt, geht es nach hinten los: Die früh ausgezogene Dame wird herumgejagt, während Schwarz mit Tempo Figuren entwickelt, und Weiß liegt in der Entwicklung zurück. Nutze es als Lektion darüber, was du verteidigen musst, nicht als Hauptplan.",
        },
        {
          type: "p",
          text: "Übrigens: Das schnellstmögliche Schachmatt ist das **Narrenmatt** in zwei Zügen: 1. f3 e5 2. g4 Dh4#. Es passiert nur, wenn Weiß die Diagonale vor dem König mit zwei schlechten Bauernzügen schwächt.",
        },
      ],
    },
    {
      heading: "Was Schachpartien wirklich gewinnt",
      blocks: [
        {
          type: "p",
          text: "Schnelle Matts machen Spaß, aber die meisten Partien unter Anfängern werden durch einfachere Dinge entschieden:",
        },
        {
          type: "ol",
          items: [
            "**Verschenk keine Figuren.** Prüf vor jedem Zug, ob die Figur, die du ziehst, oder eine Figur, die sie gedeckt hat, umsonst geschlagen werden kann.",
            "**Achte auf Schachs, Schlagzüge und Drohungen** beider Seiten, in jedem Zug.",
            "**Kontrolliere das Zentrum** mit Bauern auf e4/d4 (e5/d5 bei Schwarz) und bring Springer und Läufer früh ins Spiel.",
            "**Rochiere früh**, um deinen König aus der Mitte zu holen (siehe [Rochade erklärt](/de/ratgeber/rochade-en-passant-patt/)).",
            "**Tausche, wenn du vorn liegst.** Hast du mehr Material, bringt dir jeder Tausch deinen Vorteil näher, und das Endspiel wird leichter zu gewinnen.",
          ],
        },
        {
          type: "p",
          text: "Du kannst das Schäfermatt auf Leicht gegen Hops ausprobieren und dann sehen, wie die Bots auf Mittel und Schwer es bestrafen. Auf Leicht und Mittel gibt es Rückgängig, so kannst du einen Schritt zurückgehen und auch die Verteidigung üben.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie heißt das Schachmatt in 4 Zügen?",
      "Schäfermatt. Die Züge sind 1. e4 e5 2. Lc4 Sc6 3. Dh5 Sf6 4. Dxf7#, wobei Dame und Läufer f7 angreifen.",
    ],
    [
      "Wie verhindert man das Schäfermatt?",
      "Deck f7 oder sperr den Angriff, bevor die Dame schlägt. Nach 3. Dh5 halten sowohl 3…g6 als auch 3…De7 es auf.",
    ],
    [
      "Was ist das schnellste Schachmatt?",
      "Das Narrenmatt in zwei Zügen: 1. f3 e5 2. g4 Dh4#. Dafür muss Weiß zwei schwächende Bauernzüge machen.",
    ],
    [
      "Funktioniert das Schäfermatt gegen gute Spieler?",
      "Nein. Wer die Drohung erkennt, wehrt sie mit einem Zug ab, und der frühe Ausflug der Dame kostet Weiß dann Zeit.",
    ],
    [
      "Kann Schwarz auch ein Schäfermatt spielen?",
      "Ja, dieselbe Idee funktioniert gegen f2, wenn Weiß sie übersieht. Schwarz ist aber einen Zug hinterher, deshalb ist es noch leichter abzuwehren.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-set-up-a-chess-board",
  ],
};

export default article;
