import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-ladder-examples",
  slug: "wortleiter-beispiele",
  game: "wordladder",
  title: "Wortleiter-Beispiele: 14 Rätsel mit Lösungen",
  seoTitle: "Wortleiter-Beispiele: 14 Rätsel mit Lösungen | GameLake",
  description:
    "14 Wortleitern mit Lösungen in drei Stufen: mit 3 Buchstaben für Kinder, dazu mit 4 und 5 Buchstaben. Zum Ausdrucken, alle Lösungen geprüft.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Hier findest du **14 Wortleitern mit Lösungen** in drei Stufen: Leitern mit 3 Buchstaben für Kinder und Einsteiger, Leitern mit 4 Buchstaben und schwerere mit 5 Buchstaben. Ändere bei jeder immer einen Buchstaben, um vom Startwort zum Zielwort zu kommen, und bilde bei jedem Schritt ein echtes Wort. Die angegebene Schrittzahl ist die kleinstmögliche, und **die Lösungen stehen unten auf der Seite**.",
  sections: [
    {
      heading: "So löst du diese Rätsel",
      blocks: [
        {
          type: "p",
          text: "Jedes Rätsel gibt dir ein **Startwort**, ein **Zielwort** und die Zahl der Schritte der kürzesten Lösung. Ändere pro Schritt genau einen Buchstaben, lass die anderen an ihrem Platz und achte darauf, dass jedes Wort echt ist. Ä, Ö und Ü zählen als eigene Buchstaben. Hier ein gelöstes Beispiel, das nicht zu den Rätseln gehört:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["RAT", "HAT", "HUT", "MUT"],
            focus: ["1,0", "2,1", "3,0"],
            found: [["0,0", "0,2"], ["3,0", "3,2"]],
          },
          alt: "Eine Leiter mit 3 Buchstaben von oben nach unten: RAT, HAT, HUT, MUT. RAT und MUT sind hervorgehoben, und der geänderte Buchstabe jeder Zeile ist golden eingekreist.",
          caption: "Von RAT zu MUT in drei Schritten: erst das R zu H, dann das A zu U, dann das H zu M.",
        },
        {
          type: "tip",
          text: "Vergleich vor dem Start die beiden Wörter Buchstabe für Buchstabe. Unterscheiden sich drei Buchstaben, brauchst du mindestens drei Schritte. Verlangt das Rätsel mehr, muss sich ein Buchstabe zweimal ändern.",
        },
      ],
    },
    {
      heading: "Stufe 1: Wortleitern mit 3 Buchstaben (ideal für Kinder)",
      blocks: [
        {
          type: "p",
          text: "Kurze Alltagswörter machen diese Leitern zu einem guten Einstieg für Kinder und Anfänger. Sprich jedes neue Wort laut aus: So hört man leichter, ob es das Wort gibt.",
        },
        {
          type: "table",
          head: ["Nr.", "Start", "Ziel", "Schritte"],
          rows: [
            ["1", "ALT", "OFT", "3"],
            ["2", "TÜR", "TYP", "3"],
            ["3", "GUT", "TAG", "3"],
            ["4", "TEE", "NIE", "3"],
            ["5", "TUN", "ZUG", "4"],
          ],
          caption: "Stufe 1: pro Schritt einen Buchstaben ändern. Lösungen unten.",
        },
      ],
    },
    {
      heading: "Stufe 2: Wortleitern mit 4 Buchstaben",
      blocks: [
        {
          type: "p",
          text: "Mit vier Buchstaben gibt es mehr Wörter zur Auswahl, aber auch mehr Möglichkeiten, sich zu verlaufen. Achte auf den Vokalwechsel: Er ist meist der Schritt, den man am längsten sucht.",
        },
        {
          type: "table",
          head: ["Nr.", "Start", "Ziel", "Schritte"],
          rows: [
            ["6", "TURM", "WAND", "4"],
            ["7", "BALD", "ZAHL", "4"],
            ["8", "NÄHE", "HOSE", "4"],
            ["9", "GAST", "WELT", "4"],
            ["10", "HEIM", "NEUN", "4"],
          ],
          caption: "Stufe 2: Wörter mit vier Buchstaben. Mehrere brauchen einen Umweg, bei dem sich ein Buchstabe zweimal ändert.",
        },
      ],
    },
    {
      heading: "Stufe 3: Wortleitern mit 5 Buchstaben",
      blocks: [
        {
          type: "p",
          text: "Wörter mit fünf Buchstaben haben viel weniger Nachbarn, deshalb sind diese Leitern länger, und du musst ein paar Schritte vorausplanen. Rückwärts vom Ziel aus zu arbeiten hilft hier sehr.",
        },
        {
          type: "table",
          head: ["Nr.", "Start", "Ziel", "Schritte"],
          rows: [
            ["11", "NACHT", "KÜCHE", "5"],
            ["12", "LEISE", "TORTE", "5"],
            ["13", "FEDER", "NEBEL", "5"],
            ["14", "REGEL", "FADEN", "5"],
          ],
          caption: "Stufe 3: Wörter mit fünf Buchstaben. Alle vier brauchen fünf Schritte.",
        },
      ],
    },
    {
      heading: "Als Arbeitsblatt zum Ausdrucken",
      blocks: [
        {
          type: "ul",
          items: [
            "Druck diese Seite aus oder schreib jedes Start- und Zielwort auf ein Blatt, mit einer leeren Zeile pro Schritt dazwischen.",
            "Knick das Blatt oder deck den unteren Teil ab, bevor du es verteilst: Alle Lösungen stehen im letzten Abschnitt.",
            "Bleib mit kleineren Kindern bei Stufe 1 und lass sie die Wörter in einem Bildwörterbuch nachschlagen.",
            "Im Unterricht sind Wortleitern eine ruhige Übung für Rechtschreibung und Vokale. Stopp die Zeit für eine Runde oder lass Paare auf derselben Leiter gegeneinander antreten.",
            "Jede Lösung, die die Regeln einhält und gleich viele Schritte braucht, ist genauso richtig wie unsere.",
          ],
        },
      ],
    },
    {
      heading: "Lösungen",
      blocks: [
        {
          type: "p",
          text: "Jede Lösung unten ist eine kürzeste Leiter, geprüft mit den Wortlisten von GameLake. Manche Rätsel haben mehr als eine gleich kurze Lösung, deine kann also anders aussehen und trotzdem stimmen.",
        },
        {
          type: "h3",
          text: "Lösungen Stufe 1",
        },
        {
          type: "table",
          head: ["Nr.", "Lösung"],
          rows: [
            ["1", "ALT → ART → ORT → OFT"],
            ["2", "TÜR → TOR → TOP → TYP"],
            ["3", "GUT → TUT → TAT → TAG"],
            ["4", "TEE → SEE → SIE → NIE"],
            ["5", "TUN → NUN → NUR → ZUR → ZUG"],
          ],
        },
        {
          type: "h3",
          text: "Lösungen Stufe 2",
        },
        {
          type: "table",
          head: ["Nr.", "Lösung"],
          rows: [
            ["6", "TURM → WURM → WARM → WARD → WAND"],
            ["7", "BALD → WALD → WALL → WAHL → ZAHL"],
            ["8", "NÄHE → NAHE → NASE → HASE → HOSE"],
            ["9", "GAST → FAST → FEST → WEST → WELT"],
            ["10", "HEIM → BEIM → BEIN → NEIN → NEUN"],
          ],
        },
        {
          type: "h3",
          text: "Lösungen Stufe 3",
        },
        {
          type: "table",
          head: ["Nr.", "Lösung"],
          rows: [
            ["11", "NACHT → WACHT → WACHE → WOCHE → KOCHE → KÜCHE"],
            ["12", "LEISE → WEISE → WEITE → WERTE → WORTE → TORTE"],
            ["13", "FEDER → FEUER → NEUER → NEUEN → NEBEN → NEBEL"],
            ["14", "REGEL → REGEN → LEGEN → LAGEN → LADEN → FADEN"],
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["ALT", "ART", "ORT", "OFT"],
                focus: ["1,1", "2,0", "3,1"],
                found: [["0,0", "0,2"], ["3,0", "3,2"]],
              },
              alt: "Lösung 1 als Leiter: ALT, ART, ORT, OFT, mit dem geänderten Buchstaben in jeder Zeile eingekreist. Der zweite Buchstabe ist zweimal eingekreist.",
              caption: "Lösung 1: Der zweite Buchstabe wird erst R, dann F.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["NÄHE", "NAHE", "NASE", "HASE", "HOSE"],
                focus: ["1,1", "2,2", "3,0", "4,1"],
                found: [["0,0", "0,3"], ["4,0", "4,3"]],
              },
              alt: "Lösung 8 als Leiter: NÄHE, NAHE, NASE, HASE, HOSE, mit dem geänderten Buchstaben in jeder Zeile eingekreist. Der zweite Buchstabe ist zweimal eingekreist.",
              caption: "Lösung 8: Der zweite Buchstabe geht von Ä über A zu O.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["LEISE", "WEISE", "WEITE", "WERTE", "WORTE", "TORTE"],
                focus: ["1,0", "2,3", "3,2", "4,1", "5,0"],
                found: [["0,0", "0,4"], ["5,0", "5,4"]],
              },
              alt: "Lösung 12 als Leiter: LEISE, WEISE, WEITE, WERTE, WORTE, TORTE, mit dem geänderten Buchstaben in jeder Zeile eingekreist. Der erste Buchstabe ist zweimal eingekreist.",
              caption: "Lösung 12: Der erste Buchstabe geht von L über W zu T.",
            },
          ],
        },
      ],
    },
    {
      heading: "Bau deine eigene Wortleiter",
      blocks: [
        {
          type: "ol",
          items: [
            "Such dir zwei gleich lange Wörter, die zusammenpassen: ein Paar (TURM, WAND), etwas Lustiges (NACHT, KÜCHE) oder Gegensätze wie ALT und NEU.",
            "Versuch, sie zu verbinden, und schreib jeden Schritt unter den vorigen.",
            "Hast du eine Leiter gefunden, such eine kürzere. Die kürzeste, die du findest, ist dein Par.",
            "Tausch mit einem Freund und schaut, wer mit weniger Schritten hochkommt.",
          ],
        },
        {
          type: "p",
          text: "Nicht jedes Wortpaar lässt sich verbinden, und manche brauchen überraschend lange Umwege. Für endlos viele Leitern, die immer lösbar sind, spiel [Wortleiter auf GameLake](/de/spiele/wortleiter/): mit den Stufen Leicht, Mittel und Schwer und jeden Tag einer neuen Tagesleiter. Neu im Spiel? Fang mit den [Wortleiter-Regeln](/de/ratgeber/wortleiter-regeln/) an und lies dann die [Wortleiter-Tipps](/de/ratgeber/wortleiter-tipps/). Wenn dir solche Rätsel gefallen, versuch als Nächstes, [Buchstabensalat zu lösen](/de/ratgeber/buchstabensalat-loesen/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist ein Beispiel für eine Wortleiter?",
      "ALT zu OFT: ALT, ART, ORT, OFT. Jeder Schritt ändert einen Buchstaben und bildet ein echtes Wort, und die Leiter endet beim Zielwort.",
    ],
    [
      "Kann eine Wortleiter mehr als eine Lösung haben?",
      "Ja. Viele Rätsel haben mehrere gleich kurze Lösungen. Jede Leiter, die die Regeln einhält und gleich viele Schritte braucht, ist richtig.",
    ],
    [
      "Welche Wortleitern eignen sich für Kinder?",
      "Leitern mit 3 Buchstaben und bekannten Wörtern, etwa ALT zu OFT oder TEE zu NIE. Die Leitern der Stufe 1 auf dieser Seite gehen in drei oder vier Schritten mit Wörtern, die Kinder schon kennen.",
    ],
    [
      "Wie prüfe ich eine Lösung?",
      "Prüfe, ob es jedes Wort gibt, ob sich jedes vom vorigen in genau einem Buchstaben unterscheidet und ob die Buchstaben an ihrem Platz bleiben.",
    ],
    [
      "Wo kann ich Wortleiter online spielen?",
      "Wortleiter auf GameLake ist kostenlos im Browser, mit drei Stufen, einer Tagesleiter und Wettläufen gegen Freunde.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-tips", "how-to-unscramble-words", "word-search-for-kids"],
};

export default article;
