import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-101-okey",
  slug: "101-okey-regeln",
  game: "okey101",
  title: "101 Okey Regeln: Eröffnen, Auslegen und Zählen",
  seoTitle: "101 Okey Regeln: Eröffnen und Punkte | GameLake",
  description: "101 Okey Regeln: 106 Steine und das Okey, ziehen und abwerfen, Reihen, Gruppen und Paare, mit 101 Punkten eröffnen, am Tisch anlegen, Strafen und Punkte.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "101 Okey ist ein türkisches Steinspiel für **vier Spieler** mit **106 Steinen**. Jeder bekommt **21 Steine** (wer beginnt, 22). Bist du dran, **ziehst** du, legst aus, wenn du kannst, und **wirfst einen Stein ab**. Du **eröffnest**, indem du in einem Zug Reihen und Gruppen mit **mindestens 101 Punkten** oder **fünf Paare** auslegst; danach legst du an jede Kombination auf dem Tisch an. Wer zuerst alles abgelegt hat, gewinnt die Runde, und die **niedrigste Summe** gewinnt das Spiel.",
  sections: [
    {
      heading: "Die Steine und das Okey",
      blocks: [
        {
          type: "p",
          text: "Gespielt wird mit einem normalen Okey-Satz: **106 Steine**, **1 bis 13** in Rot, Gelb, Blau und Schwarz, **je zweimal**, dazu **zwei falsche Joker**. Ein Stein wird als **Anzeiger** aufgedeckt; der nächsthöhere seiner Farbe ist das **Okey**, beide Exemplare sind Joker. Die falschen Joker zählen als der Okey-Stein.",
        },
        {
          type: "ul",
          items: [
            "Wer beginnt, bekommt **22 Steine**, alle anderen **21**; etwa zwanzig bleiben in der Mitte.",
            "Es geht nach rechts herum. Wer beginnt, legt aus (wenn möglich) und wirft ab, ohne zu ziehen.",
            "[101 Okey spielen](/de/spiele/101-okey/) kostenlos online, einzeln oder zu zweit.",
          ],
        },
      ],
    },
    {
      heading: "Ein Zug",
      blocks: [
        {
          type: "p",
          text: "Jeder Zug hat drei Schritte: einen Stein ziehen, auslegen, wenn du willst und kannst, und einen Stein zum rechten Nachbarn abwerfen.",
        },
        {
          type: "ul",
          items: [
            "**Zieh** aus der Mitte oder nimm den Stein, den der linke Nachbar gerade abgeworfen hat, aber nur, wenn du ihn **in diesem Zug auslegst**.",
            "**Leg** Kombinationen aus oder leg am Tisch an (nach dem Eröffnen).",
            "**Wirf** einen Stein ab. Jeder Zug endet mit einem Abwurf.",
          ],
        },
      ],
    },
    {
      heading: "Reihen, Gruppen und Paare",
      blocks: [
        {
          type: "ul",
          items: [
            "Eine **Reihe** sind mindestens drei Steine einer Farbe in Folge, etwa Rot 4-5-6-7. Die **1 ist nur unten**: 12-13-1 zählt nicht.",
            "Eine **Gruppe** sind drei oder vier Steine einer Zahl in verschiedenen Farben.",
            "Ein **Paar** sind zwei gleiche Steine; Paare zählen nur, wenn du mit Paaren eröffnest.",
            "Ein Joker kann jeden Platz in einer Reihe oder Gruppe füllen.",
          ],
        },
      ],
    },
    {
      heading: "Mit 101 eröffnen",
      blocks: [
        {
          type: "p",
          text: "Bevor du den Tisch berühren darfst, musst du **eröffnen**: In einem Zug legst du Reihen und Gruppen aus, deren Zahlen zusammen **101 oder mehr** ergeben (ein Joker zählt wie der ersetzte Stein), oder **fünf Paare**, dann spielst du die ganze Runde mit Paaren.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Reihe · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Gruppe · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Reihe · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "Eine Eröffnung aus drei Kombinationen: Rot 10-11-12-13 (46 Punkte), eine Gruppe aus 12ern in Schwarz, Blau und Gelb (36) und Blau 7, das Okey und Blau 9, wobei das Okey die blaue 8 ersetzt (24). Zusammen 106 Punkte.",
          caption: "Drei Kombinationen mit zusammen 106 Punkten: genug zum Eröffnen. Das Okey (hier die gelbe 13) ersetzt die blaue 8.",
        },
        {
          type: "ul",
          items: [
            "Punkte sind einfach die Zahlen: eine Gruppe aus 13ern ist 39 wert, die Reihe 1-2-3 nur 6.",
            "Kannst du **alle Steine bis auf einen** in einem Zug auslegen, darfst du auch unter 101 eröffnen. So zu beenden (elden) zählt doppelt.",
            "Im Spiel tippst du die Steine an und Auslegen, dann liegen sie in deiner Ablage; tipp Eröffnen, wenn sie 101 zeigt.",
          ],
        },
      ],
    },
    {
      heading: "Nach dem Eröffnen",
      blocks: [
        {
          type: "ul",
          items: [
            "Leg in späteren Zügen weitere Kombinationen deiner Art aus.",
            "**Leg an** jede Reihe oder Gruppe auf dem Tisch an, deine oder die eines anderen.",
            "An Paare legt niemand an, und ein Joker auf dem Tisch bleibt liegen.",
            "Behalte einen Stein zum Abwerfen: Du wirst fertig, indem du alles bis auf einen auslegst und den letzten abwirfst.",
          ],
        },
      ],
    },
    {
      heading: "Strafen und Punkte",
      blocks: [
        {
          type: "p",
          text: "Gezählt wird wie beim Golf: **weniger ist besser**. Jede Runde kommt auf deine Summe, und die niedrigste Summe gewinnt.",
        },
        {
          type: "ul",
          items: [
            "Der Rundensieger schreibt **−101**.",
            "Alle anderen schreiben **die Zahlen ihrer Reststeine**; ein übriger Joker zählt **101**. Wer **nicht eröffnet** hat, schreibt **202**.",
            "Mit dem **Okey** zu beenden oder nach einer **Paar**-Eröffnung verdoppelt alles (beides: vierfach).",
            "**Elden** (alles in einem Zug): −202 für den Sieger, 404 für alle anderen.",
            "**101 Strafpunkte**: einen Joker abwerfen oder einen Stein, der an den Tisch passt.",
            "Ist die Mitte leer, gewinnt niemand: Jeder schreibt, was er hat, 202, wer nicht eröffnet hat.",
          ],
        },
      ],
    },
    {
      heading: "Zu zweit (eşli)",
      blocks: [
        {
          type: "p",
          text: "Zu zweit sind die Gegenübersitzenden ein Team: du und Pip gegen Hops und Shelly. Jeder wird wie gewohnt gezählt, der Partner des Siegers schreibt in der Runde **0**, und das Team mit der niedrigeren Summe gewinnt.",
        },
      ],
    },
    {
      heading: "Tipps",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zähl vor dem Eröffnen**: Sortier deine Bank in Kombinationen und rechne zusammen.",
            "**Hohe Steine eröffnen schneller**, kosten aber am meisten, wenn sie übrig bleiben.",
            "**Behalte das Okey** für die Eröffnung und wirf es nie ab: 101 Punkte.",
            "**Schau vor dem Abwerfen auf den Tisch**: Ein passender Stein ist ein 101-Punkte-Geschenk.",
            "**Paare sind ein Wagnis**: Sie eröffnen schnell, aber was übrig bleibt, zählt doppelt.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["Wie viele Steine bekommt man bei 101 Okey?", "Jeder 21, wer beginnt 22: Er legt aus, wenn er kann, und wirft ab, ohne zu ziehen."],
    ["Kann man mit weniger als 101 Punkten eröffnen?", "Nur wenn man alle Steine bis auf einen im selben Zug auslegt und fertig wird (elden). Sonst braucht man 101 Punkte oder fünf Paare."],
    ["Darf ich den Stein nehmen, den mein Nachbar abgeworfen hat?", "Ja, den Stein, den der linke Nachbar gerade abgeworfen hat, aber nur, wenn du ihn im selben Zug auslegst."],
    ["Ist 101 dasselbe wie Okey?", "Nein. Beim normalen Okey wirst du mit 14 geordneten Steinen auf deiner Bank fertig, ohne etwas auszulegen. Bei 101 eröffnest du auf dem Tisch, legst an und zählst, was übrig bleibt."],
  ],
};

export default article;
