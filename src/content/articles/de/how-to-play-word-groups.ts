import type { TranslatedArticle } from "../types";

const BOARD = [
  "SCHWERT", "SCHNECKE", "KIWI", "BANK",
  "KOKOSNUSS", "CLOWN", "SCHLOSS", "MANGO",
  "EI", "KIRSCHE", "MOND", "LEITER",
  "ZITRONE", "SCHILDKRÖTE", "BIRNE", "GOLD",
];

const article: TranslatedArticle = {
  source: "how-to-play-word-groups",
  slug: "wortgruppen-regeln",
  game: "groups",
  title: "Wortgruppen spielen: Regeln des Verbindungsspiels",
  seoTitle: "Wortgruppen: Regeln des Wortspiels | GameLake",
  description:
    "So spielst du ein Wort-Verbindungsspiel: 16 Wörter, vier versteckte Gruppen und vier Fehlversuche. Regeln, Farben und ein gelöstes Beispiel.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Bei einem Wortgruppen-Spiel **verstecken 16 Wörter vier Gruppen zu je vier**. Wähle vier Wörter, die deiner Meinung nach etwas gemeinsam haben, und prüfe sie: Stimmt es, werden sie zu einer farbigen Gruppe; sonst verlierst du einen deiner **vier Fehlversuche**. Finde alle vier Gruppen, bevor dir die Fehlversuche ausgehen, um zu gewinnen. Manche Wörter scheinen in mehr als eine Gruppe zu passen, und der Trick ist, herauszufinden, wohin sie wirklich gehören.",
  sections: [
    {
      heading: "Das Spielfeld",
      blocks: [
        {
          type: "p",
          text: "Jede Runde beginnt mit sechzehn Wörtern in einem 4 × 4-Raster, in zufälliger Reihenfolge. Darin verstecken sich genau **vier Gruppen zu je vier**. Eine Gruppe kann eine einfache Kategorie sein (Obst), eine Beschreibung (haben eine harte Schale), ein Wort, das eine Zusammensetzung ergänzt (___FISCH), oder ein Wortspiel (Teekesselchen mit zwei Bedeutungen). Bekannt wurde das Spiel durch Connections der New York Times; [Wortgruppen](/de/spiele/wortgruppen/) auf GameLake ist unsere eigene Version, mit Rätseln in sechs Sprachen.",
        },
        {
          type: "diagram",
          diagram: { kind: "groups", words: BOARD, mistakes: 0 },
          alt: "Ein Feld aus 4 mal 4 Wortkacheln: SCHWERT, SCHNECKE, KIWI, BANK, KOKOSNUSS, CLOWN, SCHLOSS, MANGO, EI, KIRSCHE, MOND, LEITER, ZITRONE, SCHILDKRÖTE, BIRNE, GOLD. Darunter vier grüne Seerosen: vier Fehlversuche übrig.",
          caption: "Sechzehn Wörter, vier Gruppen. Die Seerosen unten sind deine vier Fehlversuche.",
        },
      ],
    },
    {
      heading: "So wird gespielt",
      blocks: [
        {
          type: "ol",
          items: [
            "Geh die sechzehn Wörter durch und such vier, die etwas gemeinsam zu haben scheinen.",
            "**Tipp die vier Wörter an** und dann auf **Prüfen**.",
            "Gehören alle vier zusammen, werden sie zu einem **farbigen Balken** mit dem Namen der Gruppe und verschwinden vom Feld.",
            "Wenn nicht, verlierst du einen deiner **vier Fehlversuche**. Waren drei deiner vier Wörter richtig, sagt dir das Spiel: **Eins fehlt noch!**",
            "Mach weiter, bis du alle vier Gruppen gefunden (gewonnen) oder alle Fehlversuche verbraucht hast (die Runde endet und die Lösung erscheint).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["SCHNECKE", "KIWI", "BANK", "KOKOSNUSS", "SCHLOSS", "MANGO", "EI", "KIRSCHE", "LEITER", "ZITRONE", "SCHILDKRÖTE", "BIRNE"],
            solved: [{ name: "___FISCH", level: 3, words: ["SCHWERT", "CLOWN", "MOND", "GOLD"] }],
            picked: ["KIWI", "MANGO", "KIRSCHE", "ZITRONE"],
            mistakes: 0,
          },
          alt: "Das Feld nach der ersten Gruppe: ein oranger Balken ___FISCH mit SCHWERT, CLOWN, MOND, GOLD. Darunter zwölf Wörter, KIWI, MANGO, KIRSCHE und ZITRONE grün markiert.",
          caption: "SCHWERTFISCH, CLOWNFISCH, MONDFISCH, GOLDFISCH: gefunden. Jetzt sind vier Obstsorten markiert, aber KOKOSNUSS und BIRNE sind auch Obst …",
        },
      ],
    },
    {
      heading: "Die vier Farben",
      blocks: [
        {
          type: "p",
          text: "Die Gruppen haben vier Schwierigkeitsstufen, jede mit eigener Farbe. Auf GameLake:",
        },
        {
          type: "table",
          head: ["Farbe", "Stufe", "Beispiel"],
          rows: [
            ["Limettengrün", "Einfache Kategorie", "Obst: KIWI, MANGO, KIRSCHE, ZITRONE"],
            ["Türkis", "Haben oder tun etwas", "Haben eine harte Schale: EI, SCHNECKE, SCHILDKRÖTE, KOKOSNUSS"],
            ["Orange", "Ergänzt ein Wort", "___FISCH: SCHWERT, CLOWN, MOND, GOLD"],
            ["Violett", "Wortspiel", "Teekesselchen: BANK, SCHLOSS, LEITER, BIRNE"],
          ],
          caption: "Die Lösung des Beispielfelds.",
        },
        {
          type: "p",
          text: "Leichte Felder nutzen die ersten beiden Stufen, mittlere haben von jeder eine Gruppe, und knifflige setzen auf die orangen und violetten Gruppen.",
        },
      ],
    },
    {
      heading: "Die Fallen: Wörter, die zweimal passen",
      blocks: [
        {
          type: "p",
          text: "Schwer wird das Spiel, weil manche Wörter **in mehr als eine Gruppe passen**. Im Beispiel gibt es sechs Obstsorten (KIWI, MANGO, KIRSCHE, ZITRONE, KOKOSNUSS und BIRNE), aber nur vier können die Obstgruppe bilden. Die KOKOSNUSS hat eine harte Schale, und diese Gruppe braucht sie: Ohne sie gibt es nur drei Dinge mit harter Schale. Die BIRNE ist auch eine Glühbirne, also ein Teekesselchen, und diese Gruppe braucht sie ebenfalls. Das Obst sind also die anderen vier.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["SCHNECKE", "BANK", "KOKOSNUSS", "SCHLOSS", "EI", "LEITER", "SCHILDKRÖTE", "BIRNE"],
            solved: [
              { name: "___FISCH", level: 3, words: ["SCHWERT", "CLOWN", "MOND", "GOLD"] },
              { name: "Obst", level: 1, words: ["KIWI", "MANGO", "KIRSCHE", "ZITRONE"] },
            ],
            warn: ["KOKOSNUSS", "BIRNE"],
            mistakes: 0,
          },
          alt: "Zwei gelöste Gruppen: ___FISCH in Orange und Obst in Grün. Acht Wörter bleiben: SCHNECKE, BANK, KOKOSNUSS, SCHLOSS, EI, LEITER, SCHILDKRÖTE, BIRNE; KOKOSNUSS und BIRNE sind orange markiert.",
          caption: "KOKOSNUSS und BIRNE waren die Fallen. KOKOSNUSS gehört zu EI, SCHNECKE und SCHILDKRÖTE; BIRNE zu BANK, SCHLOSS und LEITER: alles Wörter mit zwei Bedeutungen.",
        },
        {
          type: "p",
          text: "Jedes Feld auf GameLake wird geprüft, damit es **nur eine** Möglichkeit gibt, die sechzehn Wörter in vier Gruppen aufzuteilen: Mit sorgfältigem Nachdenken kannst du die Lösung immer beweisen, bevor du prüfst.",
        },
      ],
    },
    {
      heading: "Hilfe, wenn du festhängst",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mischen** stellt die Wörter um. Eine neue Anordnung zeigt oft eine Verbindung, die du übersehen hast.",
            "**Zeig's mir** lässt Hops die leichteste übrige Gruppe nennen und dir eins ihrer Wörter geben.",
            "Das **Tagesrätsel** ist für alle gleich, und du kannst dein Ergebnis als bunte Kästchen teilen, ohne etwas zu verraten.",
            "**Fordere** einen Freund auf demselben Feld heraus, indem du ihm einen Link schickst.",
          ],
        },
        {
          type: "p",
          text: "Techniken für die härtesten Felder findest du in unserem [Wortgruppen-Strategie-Ratgeber](/de/ratgeber/wortgruppen-strategie/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Fehler darf man bei Wortgruppen machen?",
      "Vier. Jeder falsche Versuch kostet eine Seerose, und die Runde endet, wenn keine mehr übrig sind.",
    ],
    [
      "Was bedeutet „Eins fehlt noch!“?",
      "Dass drei der vier gewählten Wörter zur selben Gruppe gehören. Tausch ein Wort aus und versuch es noch einmal.",
    ],
    [
      "Kann ein Wort in zwei Gruppen sein?",
      "Es kann so aussehen, als passe es in zwei, aber in der Lösung gehört es nur zu einer. Diese Wörter sind die Fallen.",
    ],
    [
      "Was bedeuten die Farben?",
      "Sie zeigen die Schwierigkeit: Limettengrün ist eine einfache Kategorie, Türkis „haben oder tun etwas“, Orange ergänzt ein Wort und Violett ist ein Wortspiel.",
    ],
    [
      "Gibt es ein tägliches Wortgruppen-Rätsel?",
      "Ja. Jeden Tag erscheint ein neues Feld, für alle dasselbe, und du kannst dein Ergebnis teilen, ohne die Lösung zu verraten.",
    ],
  ],
  related: ["word-groups-strategy", "how-to-unscramble-words", "best-starting-words", "how-to-do-a-crossword-puzzle"],
};

export default article;
