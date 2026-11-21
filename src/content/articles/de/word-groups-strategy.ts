import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-groups-strategy",
  slug: "wortgruppen-strategie",
  game: "groups",
  title: "Wortgruppen-Strategie: So knackst du jedes Feld",
  seoTitle: "Wortgruppen-Strategie: Tipps und Tricks | GameLake",
  description:
    "Tipps für Wort-Verbindungsspiele: das Wort mit nur einer Gruppe, Fallen zählen, Zusammensetzungen testen und in Wörter hineinschauen.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Die beste Strategie bei einem Wortgruppen-Spiel ist, **ein Wort zu finden, das nur zu einer Gruppe gehören kann**, und die Gruppe darum herum aufzubauen, statt die ersten vier ähnlichen Wörter zu prüfen. Passen **fünf oder mehr Wörter** in eine Gruppe, ist eins davon eine Falle, die woanders hingehört. Für die schwersten Gruppen **teste jedes Wort in einer Zusammensetzung** (___FISCH, SCHNEE___) und **schau in lange Wörter hinein**, ob sie kürzere verstecken.",
  sections: [
    {
      heading: "1. Prüf nicht die ersten vier, die dir auffallen",
      blocks: [
        {
          type: "p",
          text: "Die offensichtliche Gruppe ist oft eine Falle. Die Rätselautoren legen fünf oder sechs Wörter in die leichteste Kategorie, damit eins davon einer schwereren Gruppe den Platz stiehlt. Bevor du prüfst, **schreib alle Wörter auf, die passen könnten**. Sind es genau vier, los. Sind es fünf, denk weiter.",
        },
      ],
    },
    {
      heading: "2. Fang mit dem Wort an, das nur ein Zuhause hat",
      blocks: [
        {
          type: "p",
          text: "Such das seltsame Wort: das, das zuerst **nirgends** hinzupassen scheint, oder nur an einer Stelle. Es gehört oft zur blauen oder rosa Gruppe. Frag dich, was es mit drei anderen Wörtern auf dem Feld gemeinsam haben könnte, und oft taucht die Gruppe auf.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["MANN", "WAL", "SÄGE", "TASTATUR", "BALL", "RECHEN", "KRAKE", "KAMM", "COMPUTER", "DELFIN", "FLOCKE", "ZAHNRAD", "AKKORDEON", "BESEN", "HAI", "TELEFON"],
            picked: ["RECHEN"],
            mistakes: 0,
          },
          alt: "Ein 4-mal-4-Feld: MANN, WAL, SÄGE, TASTATUR, BALL, RECHEN, KRAKE, KAMM, COMPUTER, DELFIN, FLOCKE, ZAHNRAD, AKKORDEON, BESEN, HAI, TELEFON. RECHEN ist mit gelbem Klebeband markiert.",
          caption: "RECHEN passt kaum irgendwohin … außer zu „haben Zähne“. Such die anderen: SÄGE, KAMM, ZAHNRAD … und HAI?",
        },
      ],
    },
    {
      heading: "3. Zähl die Kandidaten",
      blocks: [
        {
          type: "p",
          text: "Hat eine Gruppe mehr als vier Kandidaten, gehören die überzähligen in eine andere Gruppe. Im Feld oben haben RECHEN, SÄGE, KAMM, ZAHNRAD **und** HAI Zähne: fünf Kandidaten für eine Vierergruppe. Einer davon ist also eine Falle.",
        },
        {
          type: "p",
          text: "Welcher? Schau, was nach den Tasten (TASTATUR, COMPUTER, AKKORDEON, TELEFON) und SCHNEE___ (MANN, BALL, FLOCKE, BESEN) übrig bleibt: WAL, KRAKE und DELFIN, alles **Meerestiere**, brauchen ein viertes. Der HAI ist auch eins, also gehört er dorthin, und die Zähne sind RECHEN, SÄGE, KAMM und ZAHNRAD. Herauszufinden, welches Wort in jeder Gruppe zu viel ist, ist der Schlüssel zu schweren Feldern.",
        },
        {
          type: "tip",
          text: "Schreib die Kandidaten auf, wenn ein Feld knifflig wird. Fünf Wörter unter einer Überschrift zu sehen, macht die Falle sofort sichtbar.",
        },
      ],
    },
    {
      heading: "4. Teste ein Wort davor und dahinter",
      blocks: [
        {
          type: "p",
          text: "Ergänzungsgruppen (Blau auf GameLake) entgehen einem am häufigsten. Sprich jedes Wort mit einem gängigen Wort davor oder dahinter: ___FISCH, HAUS___, SCHNEE___, SONNEN___. Bilden plötzlich drei oder vier Wörter Zusammensetzungen, hast du sie.",
        },
        {
          type: "table",
          head: ["Probier …", "Wörter, die passen könnten"],
          rows: [
            ["___FISCH", "GOLD, SCHWERT, KUGEL, CLOWN, MOND"],
            ["HAUS___", "TÜR, SCHUH, AUFGABE, MEISTER"],
            ["SCHNEE___", "MANN, BALL, FLOCKE, BESEN"],
            ["SONNEN___", "BLUME, BRILLE, SCHEIN, UNTERGANG"],
          ],
          caption: "Häufige Zusammensetzungen in deutschen Feldern.",
        },
      ],
    },
    {
      heading: "5. Schau in lange Wörter hinein",
      blocks: [
        {
          type: "p",
          text: "Die violette Gruppe ist oft ein Wortspiel: ein verstecktes Wort, eine Zahl, ein Teekesselchen. Lange Wörter, die nirgends passen, sind der beste Hinweis. Lies sie langsam und such kürzere Wörter darin: **HUND**ert, k**AFFE**e, sp**IEGEL** und d**REH**en verstecken Tiere. Andere Wortspielgruppen nutzen Wörter, die man vorwärts wie rückwärts liest (RENTNER, LAGERREGAL, RADAR), oder Wörter mit zwei Bedeutungen.",
        },
      ],
    },
    {
      heading: "6. Löse die leichte Gruppe zuletzt",
      blocks: [
        {
          type: "p",
          text: "Es klingt verkehrt, aber gerade die leichteste Kategorie enthält am ehesten eine Falle. Findest du zuerst die schwerste Gruppe, löst sich die leichte am Ende von selbst, weil nur noch vier Wörter übrig sind. Im Zweifel löse die Gruppe mit **genau vier** klaren Kandidaten, egal welche Farbe.",
        },
      ],
    },
    {
      heading: "7. Nutz „Eins fehlt noch!“",
      blocks: [
        {
          type: "p",
          text: "„Eins fehlt noch!“ sagt dir, dass drei deiner vier richtig sind. Tausch nicht wahllos: Überleg, welches deiner vier auch in eine andere Gruppe passen könnte und welches freie Wort es ersetzen könnte. Ein durchdachter Tausch ist besser als drei blinde.",
        },
      ],
    },
    {
      heading: "8. Misch und schau neu hin",
      blocks: [
        {
          type: "p",
          text: "Das Auge gruppiert Wörter, die nebeneinanderliegen. **Mischen** stellt sie um und bricht falsche Muster auf. Hängst du immer noch fest, lässt **Zeig's mir** Hops die leichteste übrige Gruppe nennen und dir eins ihrer Wörter geben, ohne sie für dich zu lösen.",
        },
        {
          type: "p",
          text: "Neu dabei? Fang mit den [Wortgruppen-Regeln](/de/ratgeber/wortgruppen-regeln/) an oder [spiel jetzt ein Feld](/de/spiele/wortgruppen/). Jeden Tag gibt es ein neues Tagesrätsel.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie für Wort-Verbindungsspiele?",
      "Ein Wort finden, das nur in eine Gruppe passt, und von dort ausgehen, zählen, wie viele Wörter in jede Gruppe passen, und nach Ergänzungs- und Versteckgruppen suchen, bevor du das Offensichtliche prüfst.",
    ],
    [
      "Wie erkennt man eine Falle?",
      "Passen fünf oder mehr Wörter in eine Gruppe, gehört eins in eine andere. Finde die Gruppe, die es braucht, dann wird das überzählige Wort klar.",
    ],
    [
      "Welche Gruppe ist die schwerste?",
      "Meist die Wortspielgruppe (Rosa auf GameLake): versteckte Wörter, Palindrome, Teekesselchen. Danach kommen die Ergänzungsgruppen (Blau).",
    ],
    [
      "Sollte man raten, wenn man unsicher ist?",
      "Nur, wenn du die Möglichkeiten eingegrenzt hast. Du hast vier Fehlversuche: Ein Versuch, der dir etwas verrät (wie „Eins fehlt noch!“), kann sich lohnen, aber wildes Raten ist schnell aufgebraucht.",
    ],
  ],
  related: ["how-to-play-word-groups", "how-to-unscramble-words", "5-letter-word-game-strategy", "best-starting-words"],
};

export default article;
