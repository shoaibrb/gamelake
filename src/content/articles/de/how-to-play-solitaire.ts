import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-solitaire",
  slug: "solitaer-spielen-anleitung",
  game: "solitaire",
  title: "Solitär spielen: Anleitung für Anfänger",
  seoTitle: "Solitär spielen: Anleitung für Anfänger | GameLake",
  description:
    "Die Regeln von klassischem Solitär (Klondike) und eine echte erste Partie Zug für Zug: Ablagestapel, absteigend anlegen, der Talon und leere Spalten.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bei Solitär versuchst du, alle 52 Karten auf **vier Ablagestapel** zu bringen, einen pro Farbe, vom **Ass bis zum König**. In den sieben Spalten legst du **absteigend und abwechselnd rot und schwarz** an (eine rote 6 auf eine schwarze 7), drehst jede verdeckte Karte um, die du freilegst, und füllst eine leere Spalte nur mit einem **König**. Gehen dir die Züge aus, deckst du Karten vom Talon auf.",
  sections: [
    {
      heading: "Was du erreichen willst",
      blocks: [
        {
          type: "p",
          text: "Das Kartenspiel, das die meisten Solitär nennen, ist **Klondike**. Du spielst es allein mit einem normalen Kartenspiel aus 52 Karten. Du gewinnst, wenn jede Karte auf die vier Ablagestapel sortiert ist: alle Pik vom Ass bis zum König auf einem Stapel, alle Herz auf einem anderen und so weiter.",
        },
        {
          type: "p",
          text: "Zu Beginn werden 28 Karten in sieben Spalten ausgelegt (das **Spielfeld**), bei jeder Spalte liegt nur die oberste Karte offen, und die übrigen 24 Karten warten verdeckt im **Talon**. Legst du mit echten Karten aus, zeigen die [Solitär Regeln](/de/ratgeber/solitaer-regeln/) das Auslegen Schritt für Schritt. Hier geht es darum, was danach passiert: die Regeln und eine erste Partie, Zug für Zug gespielt.",
        },
      ],
    },
    {
      heading: "Die Regeln von Solitär",
      blocks: [
        {
          type: "table",
          head: ["Wo", "Was du tun kannst"],
          rows: [
            [
              "Ablagestapel",
              "Beginn jeden Stapel mit einem Ass und leg dann die 2, 3, 4 … **derselben Farbe** darauf, bis zum König.",
            ],
            [
              "Spalten im Spielfeld",
              "Leg eine Karte auf eine offene Karte, die **einen Wert höher** ist und **die andere Farbe** hat (rot oder schwarz): eine schwarze 9 auf eine rote 10.",
            ],
            [
              "Folgen",
              "Verschieb eine Folge offener Karten zusammen, solange ihre oberste Karte an die neue Stelle passt.",
            ],
            [
              "Verdeckte Karten",
              "Verlässt die letzte offene Karte eine Spalte, dreh die Karte darunter um.",
            ],
            [
              "Leere Spalten",
              "Nur ein König oder eine Folge, die mit einem König beginnt, darf dorthin.",
            ],
            [
              "Talon und Ablage",
              "Deck Karten vom Talon auf die Ablage auf. Nur die oberste Karte der Ablage darf gespielt werden.",
            ],
          ],
          caption: "Die sechs Regeln, die das ganze Spiel abdecken.",
        },
        {
          type: "p",
          text: "Zwei Details bringen Anfänger durcheinander. Erstens zählt in den Spalten **nur rot oder schwarz, nicht die Farbe im Sinne von Pik, Herz, Kreuz oder Karo**: Die Herz-8 und die Karo-8 passen beide auf die Kreuz-9. Zweitens ist die Reihenfolge fest: Eine Dame kommt auf einen König, ein Bube auf eine Dame, und auf ein Ass kommt in den Spalten nichts. Asse gehören auf die Ablagestapel.",
        },
        {
          type: "p",
          text: "Ist der Talon leer, dreh die Ablage um, und sie wird wieder zum Talon. Im klassischen Spiel und auf GameLake darfst du beliebig oft durch den Talon gehen. Manche Zählweisen, etwa Vegas, begrenzen die Durchgänge.",
        },
      ],
    },
    {
      heading: "Deine erste Partie, Zug für Zug",
      blocks: [
        {
          type: "p",
          text: "Hier ist eine echte Verteilung von der Stufe Leicht auf GameLake, bei der immer eine Karte vom Talon aufgedeckt wird. Jeder Zug unten wurde mit den Regeln des Spiels geprüft, du kannst also mit echten Karten mitspielen oder einfach mitlesen. Die Bilder nutzen die internationalen Kürzel: K = König, Q = Dame, J = Bube, A = Ass.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 24 },
              {},
              null,
              { text: "A" },
              { text: "A" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Talon" },
              { from: 1, to: 1, text: "Ablage" },
              { from: 3, to: 6, text: "Ablagestapel" },
            ],
            columns: [
              { up: ["K♠"] },
              { down: 1, up: ["7♠"] },
              { down: 2, up: ["A♠"] },
              { down: 3, up: ["J♥"] },
              { down: 4, up: ["J♣"] },
              { down: 5, up: ["Q♦"] },
              { down: 6, up: ["A♣"] },
            ],
            arrows: [
              ["c2", "t3"],
              ["c6", "t4"],
              ["c5", "c0+"],
            ],
            numbers: true,
          },
          alt: "Eine frisch ausgelegte Solitär-Partie. Die Spalten 1 bis 7 zeigen offen K♠, 7♠, A♠, J♥, J♣, Q♦ und A♣. Pfeile schicken das Pik-Ass und das Kreuz-Ass auf die Ablagestapel und die Karo-Dame auf den Pik-König.",
          caption:
            "Die Ausgangslage. Beide Asse gehen sofort nach oben, und die rote Dame passt auf den schwarzen König.",
        },
        {
          type: "ol",
          items: [
            "**A♠ auf einen Ablagestapel.** Asse gehen immer sofort nach oben. In Spalte 3 kommt eine 5♥ zum Vorschein.",
            "**A♣ auf einen Ablagestapel.** In Spalte 7 kommt eine 8♦ zum Vorschein.",
            "**Q♦ auf K♠.** Rote Dame auf schwarzen König. In Spalte 6 kommt ein K♣ zum Vorschein.",
            "**J♣ auf Q♦.** Schwarzer Bube auf rote Dame, die Folge in Spalte 1 wächst. In Spalte 5 kommt eine 6♦ zum Vorschein.",
            "**7♠ auf 8♦.** Spalte 2 verliert ihre einzige verdeckte Karte und zeigt eine 6♠.",
            "**6♦ auf 7♠.** Die Folge in Spalte 7 wächst auf 8♦ 7♠ 6♦, und in Spalte 5 kommt eine 6♣ zum Vorschein.",
            "**5♥ auf 6♠.** Spalte 3 deckt ihre letzte verdeckte Karte auf, einen J♠.",
          ],
        },
        {
          type: "p",
          text: "Sieben Züge, sieben verdeckte Karten umgedreht, und der Talon ist noch unberührt. Genau diese Gewohnheit lohnt sich: **Schau zuerst in die Spalten** und zieh erst, wenn sie nichts mehr hergeben.",
        },
        {
          type: "p",
          text: "Jetzt gibt es im Spielfeld nichts Sinnvolles mehr (Q♦ und J♣ könnten auf den K♣, aber das verschiebt sie nur), also ist der Talon dran. Die erste Karte ist die 7♥, die nirgends hinkann: Sie braucht eine schwarze 8, und keine liegt offen. Die nächste ist die 5♠, die auf die 6♦ kommt. Dann die 2♥, die auf ihr Ass wartet, und die 4♠, die auf die 5♥ kommt.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 20 },
              { card: "2♥" },
              null,
              { card: "A♠" },
              { card: "A♣" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Talon" },
              { from: 1, to: 1, text: "Ablage" },
              { from: 3, to: 6, text: "Ablagestapel" },
            ],
            columns: [
              { up: ["K♠", "Q♦", "J♣"] },
              { up: ["6♠", "5♥", "4♠"] },
              { up: ["J♠"] },
              { down: 3, up: ["J♥"] },
              { down: 2, up: ["6♣"] },
              { down: 4, up: ["K♣"] },
              { down: 5, up: ["8♦", "7♠", "6♦", "5♠"] },
            ],
            ring: ["t1", "c6.0-"],
            numbers: true,
          },
          alt: "Dieselbe Partie ein paar Züge später. Pik-Ass und Kreuz-Ass liegen auf den Ablagestapeln, die Herz-2 liegt auf der Ablage, Spalte 1 hält K♠ Q♦ J♣, Spalte 2 hält 6♠ 5♥ 4♠, und Spalte 7 hat fünf verdeckte Karten unter der Folge 8♦ 7♠ 6♦ 5♠.",
          caption:
            "Neun Züge und vier gezogene Karten später. Die 2♥ wartet auf ihr Ass; Spalte 7 versteckt noch fünf Karten, dort gräbst du als Nächstes.",
        },
        {
          type: "p",
          text: "Von hier geht die Partie genauso weiter: Karten vom Talon aufdecken, spielen, was passt, und jedes Mal, wenn eine verdeckte Karte auftaucht, nochmal den ganzen Tisch anschauen. Diese Verteilung lässt sich gewinnen, wie jede Verteilung auf GameLake.",
        },
      ],
    },
    {
      heading: "Wie eine Partie endet",
      blocks: [
        {
          type: "ul",
          items: [
            "**Du gewinnst**, wenn alle 52 Karten auf den Ablagestapeln liegen. Sind alle Karten offen und ist der Talon leer, ist der Rest nur noch Formsache: Auf GameLake erscheint dann ein Knopf **Fertig**, der jede Karte für dich ablegt.",
            "**Du steckst fest**, wenn du den ganzen Talon durchgegangen bist, ohne eine einzige Karte spielen zu können. Mit echten Karten ist die Partie dann vorbei; auf GameLake kannst du Züge zurücknehmen und einen anderen Weg probieren.",
          ],
        },
        {
          type: "tip",
          text: "Eine Karte zu früh abgelegt? Auf GameLake kannst du sie zurück auf eine Spalte ziehen, was viele Anfänger nicht wissen. Oft ist genau das der Zug, der eine festgefahrene Partie löst.",
        },
      ],
    },
    {
      heading: "Solitär allein mit echten Karten spielen",
      blocks: [
        {
          type: "p",
          text: "Mit echten Karten gelten genau dieselben Regeln. Ein paar Dinge machen es einfacher:",
        },
        {
          type: "ul",
          items: [
            "**Leg die Spalten überlappend nach unten aus**, damit du jede offene Karte lesen kannst. Verdeckte Karten können fast aufeinander liegen.",
            "**Halte den Talon in der Hand** und leg die Karten einzeln auf die Ablage (oder zu dritt für die schwerere Variante).",
            "**Leg vorher deine Hausregeln fest**: 1 oder 3 Karten ziehen und wie oft du durch den Talon gehen darfst. Beides ist in Ordnung, ändere es nur nicht mittendrin.",
            "**Kein Zurück.** Mit echten Karten ist jeder Zug endgültig, halte also kurz inne vor Zügen, die du nicht zurücknehmen kannst, etwa wenn du eine Karte ablegst.",
          ],
        },
        {
          type: "p",
          text: "Nicht jede gemischte Verteilung lässt sich gewinnen, selbst bei perfektem Spiel, eine verlorene Partie mit echten Karten ist also nicht immer deine Schuld. Online auf GameLake prüft ein Solver jede Verteilung vorher.",
        },
      ],
    },
    {
      heading: "Anfängerfehler, die du vermeiden solltest",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ziehen, bevor du die Spalten geprüft hast.** Erst Züge im Spielfeld, dann der Talon.",
            "**Gleiche Farbe aufeinanderlegen.** Eine rote 5 passt nicht auf eine rote 6, so verlockend es ist.",
            "**Eine Spalte leer räumen, ohne König zum Füllen.** Nur ein König kann den Platz nutzen.",
            "**Die rechten Spalten vergessen.** Dort sind die meisten Karten versteckt, bis zu sechs in Spalte 7.",
          ],
        },
        {
          type: "p",
          text: "Bereit für mehr? [Solitär gewinnen: 10 Tricks](/de/ratgeber/solitaer-gewinnen-tricks/) zeigt zehn Strategien, von der Wahl des richtigen Königs bis dahin, wann du Karten nicht ablegen solltest. Lieber ein schwereres Kartenspiel? Probier [Spider Solitär](/de/ratgeber/spider-solitaer-regeln/) oder [FreeCell](/de/ratgeber/freecell-regeln/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Solitär Schritt für Schritt?",
      "Leg sieben Spalten aus (1 bis 7 Karten, oberste Karte offen) und behalte 24 Karten als Talon. Bring Asse auf die Ablagestapel, leg in den Spalten absteigend und abwechselnd rot und schwarz an, dreh verdeckte Karten um, sobald du sie freilegst, und zieh vom Talon, wenn dir die Züge ausgehen. Sortier jede Farbe vom Ass bis zum König, um zu gewinnen.",
    ],
    [
      "Darf man bei Solitär jede Karte in eine leere Spalte legen?",
      "Nein. Beim klassischen Klondike darf nur ein König oder eine Folge, die mit einem König beginnt, in eine leere Spalte.",
    ],
    [
      "Spielt die Farbe beim Anlegen in den Spalten eine Rolle?",
      "Nur rot oder schwarz. Du legst absteigend und abwechselnd rot und schwarz an, die Herz-8 und die Karo-8 passen also beide auf eine schwarze 9. Pik, Herz, Kreuz und Karo zählen nur auf den Ablagestapeln.",
    ],
    [
      "Wie oft darf man bei Solitär durch den Talon gehen?",
      "Im klassischen Solitär und auf GameLake beliebig oft. Manche Zählweisen wie Vegas begrenzen dich auf einen oder drei Durchgänge.",
    ],
    [
      "Darf man Karten von den Ablagestapeln zurücknehmen?",
      "Viele Versionen erlauben es, auch GameLake: Zieh die oberste Karte eines Ablagestapels zurück auf eine Spalte, auf die sie passt. Manche strengen Hausregeln erlauben das mit echten Karten nicht.",
    ],
  ],
  related: [
    "how-to-set-up-solitaire",
    "how-to-win-solitaire",
    "how-to-play-spider-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
