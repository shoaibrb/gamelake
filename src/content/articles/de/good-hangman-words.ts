import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "good-hangman-words",
  slug: "woerter-fuer-galgenmaennchen",
  game: "hangman",
  title: "Wörter und Sprüche für Galgenmännchen, für jedes Niveau",
  seoTitle: "Wörter und Sprüche für Galgenmännchen | GameLake",
  description: "Gute Wörter für Galgenmännchen für Kinder, Familien und Partys: leichte Wörter, Kategorien, Redewendungen, lustige Sprüche und ein paar schwere.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Gute Wörter für Galgenmännchen sind **Wörter, die jeder kennt, die aber trotzdem ein paar Versuche brauchen**. Für Kinder nimmst du **Wörter mit 5 bis 10 Buchstaben und häufigen Buchstaben** wie ELEFANT oder REGENBOGEN. Für Erwachsene eignen sich **Kategorien** (Tiere, Essen, Länder) oder **Sprüche** wie BESSER SPÄT ALS NIE. Für eine echte Herausforderung nimm **kurze Wörter mit seltenen Buchstaben** wie QUIZ, UHU oder KIWI.",
  sections: [
    {
      heading: "Was ein gutes Galgenmännchen-Wort ausmacht",
      blocks: [
        {
          type: "ul",
          items: [
            "**Jeder kennt es.** Der Spaß liegt im Finden, nicht im Lernen eines neuen Wortes.",
            "**Es passt zu den Spielern.** Lange, freundliche Wörter für kleine Kinder; kürzere, gemeinere für Erwachsene.",
            "**Es hat gemischte Buchstaben.** Ein Wort nur aus häufigen Buchstaben ist schnell gelöst; ein oder zwei seltenere machen es spannend.",
            "**Eine Kategorie hilft.** „Es ist ein Tier“ macht selbst schwere Wörter fair. Das Galgenmännchen von GameLake zeigt sie immer an.",
          ],
        },
      ],
    },
    {
      heading: "Leichte Wörter für Kinder",
      blocks: [
        { type: "p", text: "Lange Wörter sind leichter, weil jeder richtige Buchstabe mehr vom Wort füllt. Alle diese haben häufige Buchstaben und sind leicht vorzustellen:" },
        {
          type: "table",
          head: ["Tiere", "Essen", "Dinge"],
          rows: [
            ["ELEFANT", "BANANE", "REGENBOGEN"],
            ["DELFIN", "PFANNKUCHEN", "LUFTBALLON"],
            ["PINGUIN", "BUTTERBROT", "TEDDYBÄR"],
            ["KÄNGURU", "POPCORN", "SCHNEEMANN"],
            ["SCHILDKRÖTE", "ERDBEERE", "FAHRRAD"],
            ["KANINCHEN", "KAROTTE", "SCHATZKISTE"],
            ["SCHMETTERLING", "NUDELN", "SANDBURG"],
            ["KROKODIL", "SCHOKOLADE", "DINOSAURIER"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EANO", used: [3], slots: "E_E_AN_", theme: "Tier" },
          alt: "Buchstaben E, A, N und O, das O ausgegraut als Fehler, über dem halb gelösten Muster E_E_AN_ für ein Tier.",
          caption: "Ein Tier mit 7 Buchstaben: Nach E, A und N (und einem Fehler) sagt die Form schon ELEFANT.",
        },
      ],
    },
    {
      heading: "Wörter nach Kategorien",
      blocks: [
        {
          type: "table",
          head: ["Kategorie", "Wörter"],
          rows: [
            ["Sport", "FUSSBALL, TENNIS, EISHOCKEY, RADFAHREN, VOLLEYBALL, SCHWIMMEN"],
            ["Länder", "MEXIKO, NORWEGEN, JAPAN, BRASILIEN, ÄGYPTEN, ISLAND"],
            ["Berufe", "PILOT, BÄCKER, ARZT, KLEMPNER, GÄRTNER, ASTRONAUT"],
            ["Wetter", "DONNER, SCHNEESTURM, NIESELREGEN, TORNADO, SONNENSCHEIN, NEBEL"],
            ["Musik", "GITARRE, GEIGE, TROMMEL, TROMPETE, KLAVIER, XYLOFON"],
            ["Meer", "WAL, HAI, KORALLE, SEEPFERDCHEN, QUALLE, HUMMER"],
            ["Weltall", "PLANET, KOMET, GALAXIE, RAKETE, ASTEROID, UMLAUFBAHN"],
            ["Feste", "KÜRBIS, SCHNEEFLOCKE, FEUERWERK, GESCHENK, KOSTÜM, UMZUG"],
          ],
        },
      ],
    },
    {
      heading: "Gute Sprüche für Galgenmännchen",
      blocks: [
        { type: "p", text: "Sprüche sind in der Gruppe super: Die Leerzeichen verraten die Wortlängen, aber es gibt viele Buchstaben zu finden. Zeig die Leerzeichen zwischen den Wörtern von Anfang an." },
        {
          type: "table",
          head: ["Redewendungen", "Lustige Sätze"],
          rows: [
            ["HALS UND BEINBRUCH", "ALLES GUTE ZUM GEBURTSTAG"],
            ["BESSER SPÄT ALS NIE", "ES WAR EINMAL"],
            ["DAS IST KEIN BEINBRUCH", "AB INS BETT"],
            ["TOMATEN AUF DEN AUGEN", "SCHOKOLADENEIS"],
            ["ALLES IN BUTTER", "SOMMERFERIEN"],
            ["ÜBER DEN BERG", "PIZZA MIT KÄSE"],
            ["DEN NAGEL AUF DEN KOPF TREFFEN", "TIEF DURCHATMEN"],
            ["DA STEPPT DER BÄR", "SPIELEABEND"],
          ],
        },
      ],
    },
    {
      heading: "Ein paar schwere zum Schluss",
      blocks: [
        { type: "p", text: "Willst du jemanden ins Schwitzen bringen? Kurze Wörter mit seltenen Buchstaben schlagen fast jeden: **QUIZ, JUX, KIWI, UHU, JUDO, LUXUS, JOGHURT und XYLOFON**. Die ganze Liste und warum sie funktionieren findest du bei den [schweren Wörtern für Galgenmännchen](/de/ratgeber/schwere-woerter-galgenmaennchen/)." },
        { type: "tip", text: "Spiel sie beim [Galgenmännchen von GameLake](/de/spiele/galgenmaennchen/): Wähle 2 Spieler, um einem Freund am selben Gerät ein geheimes Wort einzutippen, oder Online, um mit 2 bis 6 Leuten zu spielen. Jedes Wort im Einzelspiel kommt mit Kategorie." },
      ],
    },
  ],
  faq: [
    ["Welche Wörter eignen sich für Galgenmännchen mit Kindern?", "Lange, bekannte Wörter mit häufigen Buchstaben: ELEFANT, REGENBOGEN, DELFIN, LUFTBALLON, SCHOKOLADE, FAHRRAD und DINOSAURIER. Nenn auch die Kategorie, etwa Tier oder Essen."],
    ["Was ist ein guter Spruch für Galgenmännchen?", "Redewendungen, die jeder kennt, wie HALS UND BEINBRUCH, ES WAR EINMAL, ALLES IN BUTTER oder BESSER SPÄT ALS NIE. Zeig die Leerzeichen zwischen den Wörtern."],
    ["Was ist ein gutes langes Wort für Galgenmännchen?", "Lange Wörter sind eigentlich leichter. SCHMETTERLING, SEEPFERDCHEN und DINOSAURIER sind gute lange Wörter für eine schnelle, lustige Runde."],
    ["Wie lang sollte ein Wort für Galgenmännchen sein?", "Für Kinder 5 bis 10 Buchstaben. Für Erwachsene, die es schwer wollen, 3 bis 5 Buchstaben mit ein oder zwei seltenen Buchstaben."],
    ["Sollte man beim Galgenmännchen die Kategorie nennen?", "Ja, das hält das Spiel fair und lustig, besonders bei schweren Wörtern. Online-Versionen wie die von GameLake zeigen sie über dem Wort."],
  ],
  related: ["hard-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
