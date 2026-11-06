import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dots-and-boxes",
  slug: "kaesekaestchen-regeln",
  game: "dotsandboxes",
  title: "Käsekästchen Regeln: so spielt man das Spiel",
  seoTitle: "Käsekästchen Regeln und Tipps | GameLake",
  description: "Käsekästchen Regeln einfach erklärt: Striche ziehen, Kästchen schließen, der Extrazug, wie man gewinnt, Größen für Papier und die ersten Tipps.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Beim Käsekästchen ziehen die Spieler abwechselnd **einen Strich zwischen zwei benachbarten Punkten**, waagerecht oder senkrecht. **Wer die vierte Seite eines Kästchens zieht, bekommt es und ist noch einmal dran.** Sind alle Kästchen vergeben, **gewinnt, wer die meisten hat**. Die goldene Regel für Anfänger: **Zieh nie die dritte Seite eines Kästchens**, denn der nächste Spieler schnappt es sich.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [{ type: "p", text: "Kariertes Papier und zwei Stifte in verschiedenen Farben, oder [spiel Käsekästchen online](/de/spiele/kaesekaestchen/). Zeichne ein Punkteraster: **4 × 4 Punkte** ergeben ein schnelles Spiel mit 9 Kästchen, **6 × 6 Punkte** ein klassisches mit 25. Meist spielen zwei, es können aber auch 3 oder 4 mitmachen." }],
    },
    {
      heading: "Die Regeln",
      blocks: [
        {
          type: "ol",
          items: [
            "Legt fest, wer anfängt.",
            "Zieh in deinem Zug **einen geraden Strich** zwischen zwei benachbarten Punkten, waagerecht oder senkrecht (nie diagonal).",
            "**Schließt dein Strich ein Kästchen** (seine vierte Seite), schreib deinen Anfangsbuchstaben hinein oder mal es aus und **zieh noch einmal**. Schließt du mit einem Strich zwei Kästchen, bekommst du beide.",
            "Schließt dein Strich kein Kästchen, ist dein Zug vorbei.",
            "Sind alle Kästchen vergeben, wird gezählt. **Die meisten Kästchen gewinnen**; bei Gleichstand ist es unentschieden.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 3, rows: 3, h: ["-..", "-.-", "...", "..-"], v: ["|g..", "...|", "|..."] },
          alt: "Ein Raster mit 3 mal 3 Kästchen. Beim Kästchen oben links sind Ober-, linke und Unterseite gezogen; die rechte Seite ist hellgrün als der Strich markiert, den man ziehen sollte. Ein paar andere Striche sind auf dem Brett verteilt.",
          caption: "Das Kästchen oben links hat drei Seiten. Zieh die vierte (hellgrün), um es zu bekommen, dann zieh noch einmal.",
        },
      ],
    },
    {
      heading: "Deine ersten Strategietipps",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zieh keine dritte Seite.** Das ist ein Geschenk: Der nächste Spieler schließt das Kästchen und ist wieder dran.",
            "**Zieh am Anfang Striche, die kein Kästchen mit drei Seiten berühren.** Das sind die sicheren Züge; nutze sie, solange es sie gibt.",
            "**Am Ende verschenkt jeder Strich etwas.** Dann gib die **kleinste** Gruppe Kästchen her, die geht.",
            "**Achte auf Ketten:** Reihen von Kästchen, bei denen das eine dir das nächste gibt. Wer die langen Ketten kontrolliert, gewinnt meistens.",
          ],
        },
        { type: "p", text: "Ketten, den Doppelzug und die Regel der langen Ketten erklären wir in [so gewinnst du beim Käsekästchen](/de/ratgeber/kaesekaestchen-strategie/)." },
        { type: "tip", text: "Beim [Käsekästchen von GameLake](/de/spiele/kaesekaestchen/) wählst du ein Raster mit 3×3, 5×5 oder 7×7 Kästchen, spielst gegen Hops auf drei Stufen oder online mit Freunden und tippst auf Zeig's mir für einen guten Strich samt Grund." },
      ],
    },
  ],
  faq: [
    ["Wie spielt man Käsekästchen?", "Die Spieler ziehen abwechselnd einen Strich zwischen zwei benachbarten Punkten. Wer die vierte Seite eines Kästchens zieht, bekommt es und ist noch einmal dran. Sind alle Kästchen vergeben, gewinnt, wer die meisten hat."],
    ["Ist man nach einem geschlossenen Kästchen noch einmal dran?", "Ja. Jedes Mal, wenn dein Strich ein Kästchen schließt, musst du noch einen Strich ziehen. So kann ein Spieler eine ganze Kette am Stück holen."],
    ["Darf man beim Käsekästchen diagonal ziehen?", "Nein. Striche verbinden nur waagerecht oder senkrecht benachbarte Punkte."],
    ["Wie groß sollte das Käsekästchen-Raster sein?", "Für ein schnelles Spiel 4 × 4 Punkte (9 Kästchen), für ein klassisches 6 × 6 Punkte (25 Kästchen). Größere Raster ergeben längere, strategischere Partien."],
    ["Wer fängt beim Käsekästchen an?", "Egal; wechselt euch bei jeder neuen Partie ab. Auf den meisten Rastern hat der zweite Spieler keinen großen Nachteil."],
    ["Wie heißt Käsekästchen noch?", "Man kennt es auch als Kästchenspiel oder Punkte und Kästchen. Auf Englisch heißt es Dots and Boxes, auf Spanisch Timbiriche und auf Französisch Pipopipette."],
  ],
  related: ["how-to-win-dots-and-boxes", "how-to-win-tic-tac-toe", "how-to-play-nine-mens-morris"],
};

export default article;
