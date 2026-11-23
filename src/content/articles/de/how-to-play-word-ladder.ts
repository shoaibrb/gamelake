import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-word-ladder",
  slug: "wortleiter-regeln",
  game: "wordladder",
  title: "Wortleiter spielen: Regeln, Par und ein bisschen Geschichte",
  seoTitle: "Wortleiter: Regeln und Spielanleitung | GameLake",
  description:
    "So spielst du Wortleiter: Ändere immer einen Buchstaben, bilde bei jedem Schritt ein echtes Wort und erreiche das Ziel. Regeln, Par, Sterne und Geschichte.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Bei einer Wortleiter verwandelst du ein Startwort in ein Zielwort, indem du **immer nur einen Buchstaben änderst**, und **jede Stufe muss ein echtes Wort sein**. BILD wird in vier Schritten zu LANG: BILD, BALD, BAND, LAND, LANG. Die kleinste mögliche Zahl an Schritten heißt **Par**; auf GameLake bringt dir das Ziel in Par drei Sterne.",
  sections: [
    {
      heading: "Die Regeln",
      blocks: [
        {
          type: "p",
          text: "Eine Wortleiter gibt dir zwei gleich lange Wörter: ein **Startwort** und ein **Zielwort**. Deine Aufgabe ist es, eine Kette von Wörtern dazwischen zu bauen. Die Regeln sind kurz:",
        },
        {
          type: "ol",
          items: [
            "Ändere bei jedem Schritt **genau einen Buchstaben**.",
            "Die anderen Buchstaben bleiben an ihrem Platz: nichts hinzufügen, nichts wegnehmen, nichts vertauschen.",
            "Jedes Wort der Kette muss ein **echtes Wort** sein. Namen und Abkürzungen zählen nicht.",
            "Mach weiter, bis du beim Zielwort bist.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["BILD", "BALD", "BAND", "LAND", "LANG"],
            focus: ["1,1", "2,2", "3,0", "4,3"],
            found: [["0,0", "0,3"], ["4,0", "4,3"]],
          },
          alt: "Eine Wortleiter von oben nach unten gelesen: BILD, BALD, BAND, LAND, LANG. Das Startwort BILD und das Zielwort LANG sind hervorgehoben, und in jeder Zeile ist der einzige geänderte Buchstabe golden eingekreist.",
          caption: "Von BILD zu LANG in vier Schritten. Jeder Kreis markiert den einzigen Buchstaben, der sich gegenüber dem Wort darüber geändert hat.",
        },
        {
          type: "p",
          text: "BILD und LANG unterscheiden sich in allen vier Buchstaben, also sind vier Schritte das Beste, was geht, und hier ändert sich jeder Buchstabe genau einmal. Viele Leitern sind nicht so ordentlich: Manchmal muss sich ein Buchstabe zweimal ändern, und das kostet einen Schritt mehr. Unsere [Wortleiter-Tipps](/de/ratgeber/wortleiter-tipps/) zeigen, wie du solche Umwege erkennst.",
        },
      ],
    },
    {
      heading: "So funktioniert ein Schritt auf GameLake",
      blocks: [
        {
          type: "p",
          text: "In [Wortleiter](/de/spiele/wortleiter/) steht das Startwort unten auf der Leiter, und oben wartet das Ziel. Du kletterst pro Schritt eine Sprosse höher:",
        },
        {
          type: "ul",
          items: [
            "**Tippe einen Buchstaben** deines Worts an und dann **den neuen Buchstaben** auf der Tastatur. Ist das neue Wort echt, wird es sofort die nächste Sprosse.",
            "Oder **tippe ein ganzes Wort** und drücke **Enter**. Am Computer kannst du auch deine eigene Tastatur benutzen.",
            "Ein Schritt gegen die Regeln wackelt und wird abgelehnt, mit dem Grund: Das Wort steht nicht in der Wortliste, du hast mehr als einen Buchstaben geändert, oder es ist dasselbe Wort.",
            "**Zurück** nimmt den letzten Schritt jederzeit zurück, so oft du willst.",
            "Der eben geänderte Buchstabe leuchtet golden, und Buchstaben, die schon zum Ziel passen, bekommen eine kleine Markierung darunter. So siehst du, was noch zu ändern ist.",
          ],
        },
        {
          type: "p",
          text: "Schildkröte Hops schaut bei jedem Schritt zu. Er jubelt, wenn ein Wort dich **näher** ans Ziel bringt, nennt es einen **Schritt zur Seite**, wenn es ein echtes Wort ist, das dich nicht näher bringt, und warnt dich, wenn ein Schritt dich **weiter weg** führt. Diese Kommentare sind auf langen Leitern ein guter Kompass.",
        },
      ],
    },
    {
      heading: "Par und Sterne",
      blocks: [
        {
          type: "p",
          text: "Jede Leiter hat ein **Par**: die kleinste Zahl an Schritten vom Startwort zum Ziel. Das Spiel berechnet es über seine ganze Wortliste, und jede Leiter ist so geprüft, dass sich Par mit Wörtern aus dem Alltag erreichen lässt. Deine Sterne hängen davon ab, wie nah du an Par kommst:",
        },
        {
          type: "table",
          head: ["Deine Leiter", "Sterne"],
          rows: [
            ["Ziel in Par erreicht", "3 Sterne"],
            ["Ein oder zwei Schritte über Par", "2 Sterne"],
            ["Drei oder mehr Schritte über Par", "1 Stern"],
            ["Jedes Mal **Schritt zeigen**", "1 Stern weniger (nie unter 1)"],
          ],
          caption: "So vergibt Wortleiter die Sterne.",
        },
        {
          type: "p",
          text: "Die Punkte belohnen außerdem wenige Schritte und ein schnelles Ende, mit mehr Punkten auf den schweren Stufen. Ein gezeigter Schritt senkt auch die Punktzahl, also lohnt es sich, vorher nachzudenken.",
        },
      ],
    },
    {
      heading: "Leicht, Mittel und Schwer",
      blocks: [
        {
          type: "p",
          text: "Die drei Übungsstufen unterscheiden sich in der Wortlänge. Längere Wörter haben weniger Nachbarn (Wörter, die nur einen Buchstaben entfernt sind), deshalb sind ihre Leitern länger und brauchen mehr Planung.",
        },
        {
          type: "table",
          head: ["Stufe", "Wortlänge", "Par"],
          rows: [
            ["Leicht", "3 Buchstaben (TAG, ZUG)", "3 oder 4 Schritte"],
            ["Mittel", "4 Buchstaben (BILD, LANG)", "4 oder 5 Schritte"],
            ["Schwer", "5 Buchstaben (NACHT, KÜCHE)", "5 bis 7 Schritte"],
          ],
          caption: "Jedes neue Spiel bringt eine neue Leiter auf der gewählten Stufe.",
        },
        {
          type: "p",
          text: "Die Liste nimmt übliche Wortformen wie Mehrzahl und gebeugte Verben an (WORTE, LEGEN, LAGEN), aber keine Namen und Abkürzungen. Ä, Ö und Ü sind eigene Buchstaben, und Wörter mit ß kommen im Spiel nicht vor. Wenn du dich erst auf Papier aufwärmen willst, probier unsere [Wortleiter-Beispiele mit Lösungen](/de/ratgeber/wortleiter-beispiele/), sortiert nach denselben drei Stufen.",
        },
      ],
    },
    {
      heading: "Die Tagesleiter und Online-Wettläufe",
      blocks: [
        {
          type: "ul",
          items: [
            "**Täglich**: jeden Tag eine Leiter mit 4 Buchstaben, für alle gleich, die auf Deutsch spielen. Jeden Tag kommt eine neue, und eine Leiter kehrt erst zurück, wenn alle anderen dran waren.",
            "**Wettlauf**: Wähle Wettlauf und dann **Schnelles Spiel**, um gegen die nächste Person zu spielen, die gerade sucht, oder **Mit Freund spielen**, um einen Link oder Code zu verschicken. Nach einem kurzen Countdown bekommt ihr dieselbe Leiter mit 4 Buchstaben, ein Balken zeigt, wie nah jeder dem Ziel ist, und wer zuerst ankommt, gewinnt.",
          ],
        },
        {
          type: "tip",
          text: "Im Wettlauf gibt es kein Zeig's mir und kein Schritt zeigen, aber Zurück funktioniert. Tempo zählt mehr als Par: Ein schneller Schritt zur Seite schlägt oft langes Grübeln.",
        },
      ],
    },
    {
      heading: "Zeig's mir und Schritt zeigen",
      blocks: [
        {
          type: "p",
          text: "Du steckst fest? Es gibt zwei Arten von Hilfe, und sie funktionieren unterschiedlich:",
        },
        {
          type: "ul",
          items: [
            "**Zeig's mir** lässt Hops das nächste Wort auf einem kürzesten Weg nennen und erklären, zum Beispiel \"Mach aus dem Z in ZEIT ein W: WEIT. Danach noch 2 bis WORT.\" Der zu ändernde Buchstabe und seine Taste leuchten auf, und den Zug machst du selbst. Das kostet nichts.",
            "**Schritt zeigen** spielt die nächste Sprosse für dich, kostet aber einen Stern und ein paar Punkte.",
          ],
        },
        {
          type: "p",
          text: "Zeig's mir ist die bessere Wahl, wenn du lernen willst: Es zeigt die Idee hinter dem Zug, nicht nur die Antwort. Wenn Hops auf einen Buchstaben zeigt, frag dich, warum gerade dieser, und bald siehst du dieselben Züge allein.",
        },
      ],
    },
    {
      heading: "Ein bisschen Geschichte: Lewis Carrolls Doublets",
      blocks: [
        {
          type: "p",
          text: "Erfunden hat die Wortleiter **Lewis Carroll**, der Autor von Alice im Wunderland. Er erzählte, dass er sich das Spiel zu Weihnachten 1877 für zwei junge Freundinnen ausgedacht habe, die nichts zu tun hatten, und ab dem **29. März 1879** veröffentlichte er die Rätsel in der Zeitschrift Vanity Fair unter dem Namen **Doublets**. Im selben Jahr folgte ein kleines Buch.",
        },
        {
          type: "p",
          text: "Carroll nannte die beiden vorgegebenen Wörter **Doublet**, die Wörter dazwischen **Links** (Glieder) und das Ganze **Chain** (Kette). Sein erstes Beispiel machte auf Englisch aus HEAD (Kopf) TAIL (Schwanz):",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["HEAD", "HEAL", "TEAL", "TELL", "TALL", "TAIL"],
            focus: ["1,3", "2,0", "3,2", "4,1", "5,2"],
            found: [["0,0", "0,3"], ["5,0", "5,3"]],
          },
          alt: "Lewis Carrolls englische Kette von oben nach unten: HEAD, HEAL, TEAL, TELL, TALL, TAIL, mit dem geänderten Buchstaben in jeder Zeile eingekreist. Der dritte Buchstabe ist zweimal eingekreist, in TELL und in TAIL.",
          caption: "HEAD zu TAIL in fünf Schritten. Der dritte Buchstabe ändert sich zweimal (von A zu L, dann von L zu I), deshalb sind es fünf Schritte statt vier.",
        },
        {
          type: "p",
          text: "Seitdem hatte das Spiel im Englischen viele Namen: Laddergrams, Word Links, Word Chains und **Word Golf**, ein Name, den der Schriftsteller Vladimir Nabokov in Fahles Feuer (1962) benutzte, passend für ein Spiel, in dem man Schläge gegen ein Par zählt. Der Informatiker Donald Knuth untersuchte später Leitern mit 5.757 gängigen englischen Wörtern aus fünf Buchstaben und fand heraus, dass sich manche, wie ALOOF, mit keinem anderen verbinden lassen.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man eine Wortleiter?",
      "Ändere immer einen Buchstaben, um das Startwort in das Zielwort zu verwandeln. Jedes Wort dazwischen muss es geben, und die Buchstaben bleiben an ihrem Platz. Von BILD zu LANG: BILD, BALD, BAND, LAND, LANG.",
    ],
    [
      "Was bedeutet Par bei einer Wortleiter?",
      "Par ist die kleinste Zahl an Schritten, in der sich die Leiter lösen lässt. Auf GameLake gibt Par drei Sterne, ein oder zwei Schritte mehr geben zwei, und mehr gibt einen.",
    ],
    [
      "Wer hat die Wortleiter erfunden?",
      "Lewis Carroll, der sie 1879 als \"Doublets\" in der Zeitschrift Vanity Fair veröffentlichte. Sein erstes Rätsel machte aus HEAD (Kopf) TAIL (Schwanz).",
    ],
    [
      "Darf man bei der Wortleiter Buchstaben hinzufügen oder weglassen?",
      "Nein. Alle Wörter der Leiter sind so lang wie das Startwort, und pro Schritt tauschst du nur einen Buchstaben aus.",
    ],
    [
      "Gibt es eine tägliche Wortleiter?",
      "Ja. Wortleiter auf GameLake hat jeden Tag eine neue Tagesleiter mit 4 Buchstaben, für alle gleich, die auf Deutsch spielen.",
    ],
  ],
  related: ["word-ladder-examples", "word-ladder-tips", "how-to-unscramble-words", "best-starting-words"],
};

export default article;
