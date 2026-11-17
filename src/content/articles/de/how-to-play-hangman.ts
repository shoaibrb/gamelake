import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hangman",
  slug: "galgenmaennchen-regeln",
  game: "hangman",
  title: "Galgenmännchen Regeln (und wie du öfter gewinnst)",
  seoTitle: "Galgenmännchen Regeln und Tipps | GameLake",
  description: "Galgenmännchen einfach erklärt: wie man das Wort vorbereitet, wie Treffer und Fehler funktionieren, die beste Buchstabenfolge und Tricks zum Gewinnen.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Beim Galgenmännchen denkt sich ein Spieler ein **geheimes Wort** aus und zeichnet **einen Strich pro Buchstabe**. Der andere rät **immer einen Buchstaben**: Ein richtiger wird überall eingetragen, wo er vorkommt, ein falscher fügt **einen Strich zur Galgenzeichnung** hinzu. Wer das Wort findet, bevor die Zeichnung fertig ist, gewinnt. Auf Deutsch fängst du am besten mit **E** an, dann **N, I, R und S**, danach **A, T und H**.",
  sections: [
    {
      heading: "Die Regeln",
      blocks: [
        {
          type: "ol",
          items: [
            "Wer das Wort wählt, denkt sich eins aus und zeichnet einen Strich (_) pro Buchstabe. Die **Kategorie** zu nennen (ein Tier, ein Essen) macht es fairer.",
            "Wer rät, nennt einen Buchstaben.",
            "Kommt er im Wort vor, wird er an **jeder** Stelle eingetragen, an der er steht.",
            "Wenn nicht, wird der nächste Teil der Figur gezeichnet und der Buchstabe daneben notiert, damit ihn niemand zweimal rät.",
            "Wer rät, darf jederzeit das ganze Wort sagen. Ein falsches Wort zählt meist als Fehler.",
            "Wer rät, gewinnt mit dem fertigen Wort; wer das Wort gewählt hat, gewinnt, wenn die Zeichnung zuerst fertig ist.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EAOS", used: [2, 3], slots: "_A__E", theme: "Tier" },
          alt: "Buchstaben E, A, O und S, O und S ausgegraut als Fehler, über dem Muster _A__E für ein Tier.",
          caption: "Ein Tier, 5 Buchstaben, zwei Fehler: _A__E kann KATZE oder RATTE sein. Gute nächste Wahl: T, denn KATZE zeigt dann _AT_E und RATTE _ATTE.",
        },
      ],
    },
    {
      heading: "Wie viele Fehler hast du?",
      blocks: [{ type: "p", text: "Das hängt davon ab, wie genau gezeichnet wird. Das klassische Männchen erlaubt **6 Fehler** (Kopf, Körper, zwei Arme, zwei Beine); mit dem Galgen (Sockel, Pfahl, Balken, Seil) sind es 10. Beim [Galgenmännchen von GameLake](/de/spiele/galgenmaennchen/) hast du **10 Fehler auf Leicht, 7 auf Normal und 5 auf Schwer**." }],
    },
    {
      heading: "Die besten Buchstaben für den Anfang",
      blocks: [
        {
          type: "table",
          head: ["Reihenfolge", "Buchstaben", "Warum"],
          rows: [
            ["1.", "E", "Der häufigste Buchstabe im Deutschen."],
            ["2.", "N, I, R, S", "Sehr häufig, sie zeigen schnell die Form des Wortes."],
            ["3.", "A, T, D, H, U", "Die nächsthäufigsten Buchstaben."],
            ["Später", "L, C, G, M, O, B, W, F, K", "Mittelfeld: Lass das Muster entscheiden."],
            ["Zuletzt", "Z, P, V, J, Y, X, Q, Ä, Ö, Ü", "Seltene Buchstaben: nur, wenn das Muster sie verlangt."],
          ],
        },
        { type: "p", text: "**Achtung bei Umlauten.** Im Spiel sind Ä, Ö und Ü eigene Buchstaben: Ein U deckt das Ü in MÜTZE nicht auf. Und ß wird als SS geschrieben, STRASSE also mit zwei S." },
      ],
    },
    {
      heading: "Tricks, mit denen du gewinnst",
      blocks: [
        {
          type: "ul",
          items: [
            "**Denk in Mustern, nicht in Buchstaben.** Bei _A__E zählst du die passenden Wörter auf (KATZE, RATTE) und wählst den Buchstaben, der sie am besten trennt.",
            "**Achte auf Endungen.** -UNG, -EN, -ER, -CHEN und -LICH sind überall; ein Treffer bei G oder H kann eine ganze Endung zeigen.",
            "**Merk dir Paare.** Q kommt fast immer mit U, C fast immer mit H oder K (SCH, CH, CK).",
            "**Nutze die Kategorie.** Unter „Vögel“ ist __WE fast sicher MÖWE.",
            "**Sag das Wort, wenn du sicher bist.** Früh geraten spart Fehler für die nächste Runde.",
          ],
        },
        { type: "tip", text: "Kommst du beim [Galgenmännchen von GameLake](/de/spiele/galgenmaennchen/) nicht weiter? Tippe auf Zeig's mir, und Hops schlägt den Buchstaben vor, der in den meisten noch passenden Wörtern steckt: derselbe Trick, den die besten Spieler nutzen." },
      ],
    },
    {
      heading: "Varianten zum Ausprobieren",
      blocks: [
        {
          type: "ul",
          items: [
            "**Redewendungen:** Rate einen Spruch statt eines Wortes; zeig die Leerzeichen. Siehe [Wörter und Sprüche für Galgenmännchen](/de/ratgeber/woerter-fuer-galgenmaennchen/).",
            "**Schwerer Modus:** kurze Wörter mit seltenen Buchstaben. Probier die [schweren Wörter für Galgenmännchen](/de/ratgeber/schwere-woerter-galgenmaennchen/).",
            "**Teams:** Zwei Teams raten abwechselnd, jedes mit eigenen Fehlern.",
            "**Wort des Tages:** GameLake hat jeden Tag ein gemeinsames Wort, für alle dasselbe.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Wie spielt man Galgenmännchen?", "Ein Spieler wählt ein geheimes Wort und zeichnet einen Strich pro Buchstabe. Der andere rät Buchstaben: richtige füllen ihre Lücken, falsche fügen der Zeichnung einen Teil hinzu. Das Wort muss gefunden sein, bevor die Zeichnung fertig ist."],
    ["Wie viele Versuche hat man beim Galgenmännchen?", "Meist 6 Fehler für Kopf, Körper, zwei Arme und zwei Beine, oder mehr, wenn auch der Galgen gezeichnet wird. GameLake gibt dir 10 auf Leicht, 7 auf Normal und 5 auf Schwer. Richtige Buchstaben zählen nie gegen dich."],
    ["Welcher Buchstabe ist beim Galgenmännchen der beste Anfang?", "E. Es ist der häufigste Buchstabe im Deutschen. Danach N, I, R und S, dann A, T und H."],
    ["Was ist das schwerste Wort beim Galgenmännchen?", "Kurze Wörter mit seltenen Buchstaben und ohne E, etwa QUIZ, JUX, UHU oder JUDO. Siehe unsere Liste schwerer Wörter für Galgenmännchen."],
    ["Darf man beim Galgenmännchen das ganze Wort raten?", "Ja, jederzeit. Meist zählt ein falsches Wort als ein Fehler."],
    ["Kann ich Galgenmännchen online mit Freunden spielen?", "Ja. Wähle beim Galgenmännchen von GameLake 2 Spieler für ein gemeinsames Gerät, oder Online und Mit Freund spielen, um einen Link an 2 bis 6 Spieler zu schicken."],
  ],
  related: ["hard-hangman-words", "good-hangman-words", "how-to-play-word-ladder"],
};

export default article;
