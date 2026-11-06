import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-dots-and-boxes",
  slug: "kaesekaestchen-strategie",
  game: "dotsandboxes",
  title: "So gewinnst du beim Käsekästchen: Ketten und Doppelzug",
  seoTitle: "Käsekästchen Strategie: so gewinnst du | GameLake",
  description: "Käsekästchen Strategie: sichere Striche, Ketten, der Doppelzug, mit dem du die Kontrolle behältst, und die Regel der langen Ketten, die den Sieger verrät.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Um beim Käsekästchen zu gewinnen, **ziehst du so lange wie möglich sichere Striche** (nie die dritte Seite eines Kästchens) und **übernimmst dann die Kontrolle über die langen Ketten**. Öffnet dein Gegner eine Kette, **nimm alles bis auf die letzten zwei Kästchen** und gib ihm diese zwei mit einem einzigen Strich zurück (der **Doppelzug**): Er bekommt 2 Kästchen, muss dir danach aber die nächste Kette öffnen. Plane mit der **Regel der langen Ketten**, damit die Ketten auf deine Seite fallen.",
  sections: [
    {
      heading: "1. Sichere Striche und das Endspiel",
      blocks: [{ type: "p", text: "Jede Partie hat zwei Teile. Zuerst ziehen beide **sichere Striche**, die keinem Kästchen eine dritte Seite geben. Irgendwann sind sie aufgebraucht, und jeder Zug verschenkt Kästchen. **Wer in diesem Endspiel als Erster ziehen muss, verliert meistens**, also geht es eigentlich darum, wem zuerst die sicheren Striche ausgehen." }],
    },
    {
      heading: "2. Ketten",
      blocks: [
        { type: "p", text: "Eine **Kette** ist eine Reihe verbundener Kästchen, bei der das Schließen des einen dir den Strich für das nächste gibt. Sobald ein Strich innerhalb einer Kette gezogen ist, kann der andere die ganze Kette Kästchen für Kästchen holen." },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 3, rows: 2, h: ["---", "---", "..."], v: ["....", "...."], boxes: ["ccc", "..."] },
          alt: "Ein Raster mit 3 mal 2 Kästchen. Bei der oberen Reihe sind Ober- und Unterseiten gezogen, sodass eine an beiden Enden offene Kette aus drei Kästchen entsteht, türkis eingefärbt.",
          caption: "Eine Kette aus drei Kästchen (türkis). Jeder Strich darin lässt den nächsten Spieler alle drei holen.",
        },
        {
          type: "ul",
          items: [
            "**Kurze Ketten** (1 oder 2 Kästchen) kann man günstig hergeben.",
            "**Lange Ketten** (3 Kästchen oder mehr) entscheiden die Partie.",
            "**Schleifen** (eine Kette, die sich schließt) sind für den, der sie bekommt, noch mehr wert.",
          ],
        },
      ],
    },
    {
      heading: "3. Der Doppelzug: zwei geben, viele gewinnen",
      blocks: [
        { type: "p", text: "Das ist der Trick, der gute Spieler von Anfängern unterscheidet. Öffnet dein Gegner eine lange Kette, **nimm nicht alle Kästchen**. Nimm alle bis auf die letzten zwei und zieh dann den Strich am **anderen Ende** der Kette. Die letzten zwei Kästchen bleiben mit einem einzigen Strich dazwischen übrig." },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 4, rows: 1, h: ["----", "----"], v: ["|||.g"], boxes: ["YY!!"] },
          alt: "Eine Kette aus vier Kästchen in einer Reihe. Die ersten zwei gehören dir (rosa). Die letzten zwei sind orange, und der Strich ganz rechts ist hellgrün als der richtige Zug markiert.",
          caption: "Du hast zwei Kästchen genommen. Zieh das Ende (hellgrün), statt den Rest zu nehmen: Dein Gegner holt die letzten zwei mit dem Strich in der Mitte und muss dann die nächste Kette öffnen.",
        },
        { type: "p", text: "Dein Gegner holt die zwei Kästchen mit einem Strich, **muss dann aber noch einmal ziehen**, und die einzigen übrigen Striche öffnen dir eine neue Kette. Gib 2, nimm den Rest: Über zwei oder drei Ketten gewinnt das die meisten Partien." },
        { type: "tip", text: "Musst du selbst eine Zweierkette hergeben, zieh den Strich **in der Mitte**, nicht an einem Ende. Dann kann dein Gegner dir keinen Doppelzug zurückspielen." },
      ],
    },
    {
      heading: "4. Die Regel der langen Ketten",
      blocks: [
        { type: "p", text: "Für zwei Spieler gibt es eine einfache Zählregel, beschrieben vom Mathematiker Elwyn Berlekamp. Auf einem Raster mit **gerader Punktzahl** (wie 4 × 4 oder 6 × 6) **will der erste Spieler eine gerade Zahl langer Ketten**, der zweite eine ungerade. Bei ungerader Punktzahl ist es umgekehrt." },
        { type: "p", text: "Solange es sichere Striche gibt, lenk das Brett: Teil eine lange Kette in zwei, oder verbinde zwei kurze zu einer langen, damit die Zählung für dich aufgeht." },
      ],
    },
    {
      heading: "5. Kurze Checkliste",
      blocks: [
        {
          type: "ol",
          items: [
            "Zieh nie eine dritte Seite, solange es sichere Striche gibt.",
            "Zähl die langen Ketten und arbeite auf deine Zahl hin.",
            "Musst du Kästchen hergeben, gib zuerst die kleinste Kette.",
            "Gib eine Zweierkette über den Strich in der Mitte her.",
            "Bekommst du eine lange Kette, spiel am Ende den Doppelzug, um die Kontrolle zu behalten.",
          ],
        },
        { type: "tip", text: "Übe beim [Käsekästchen von GameLake](/de/spiele/kaesekaestchen/): Hops auf Schwer nutzt Ketten und den Doppelzug, und Zeig's mir zeigt dir einen guten Strich samt Grund. Neu dabei? Fang mit den [Käsekästchen Regeln](/de/ratgeber/kaesekaestchen-regeln/) an." },
      ],
    },
  ],
  faq: [
    ["Was ist der Trick beim Käsekästchen?", "Der Doppelzug: Öffnet dein Gegner eine lange Kette, nimm alle Kästchen bis auf die letzten zwei und gib ihm diese zurück. Dann muss er dir die nächste Kette öffnen."],
    ["Ist es besser, beim Käsekästchen anzufangen?", "Keins von beidem ist klar besser. Entscheidend ist die Regel der langen Ketten: Auf Rastern mit gerader Punktzahl will der erste Spieler eine gerade Zahl langer Ketten."],
    ["Was ist eine Kette beim Käsekästchen?", "Eine Reihe von Kästchen, bei der jedes geschlossene Kästchen dir den Strich für das nächste gibt. Ist eine Kette geöffnet, kann ein Spieler sie ganz holen."],
    ["Was ist die Regel der langen Ketten?", "Auf einem Brett mit gerader Punktzahl sollte der erste Spieler eine gerade Zahl von Ketten mit 3 oder mehr Kästchen anstreben, der zweite eine ungerade. Bei ungerader Punktzahl dreht es sich um."],
    ["Wie vermeidet man es, Kästchen herzugeben?", "Zieh nie die dritte Seite eines Kästchens, solange es woanders noch einen sicheren Strich gibt. Gibt es keinen mehr, gib die kürzeste Kette her."],
  ],
  related: ["how-to-play-dots-and-boxes", "how-to-win-tic-tac-toe", "nine-mens-morris-strategy"],
};

export default article;
