import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-spider-solitaire",
  slug: "spider-solitaer-regeln",
  game: "spider",
  title: "Spider Solitär Regeln: Aufbau und Anleitung",
  seoTitle: "Spider Solitär Regeln: Aufbau und Anleitung | GameLake",
  description:
    "Spider Solitär Regeln und Aufbau: zwei Kartenspiele, zehn Spalten, 1, 2 oder 4 Farben. Austeilen, anlegen, Folgen verschieben und den Tisch abräumen.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Spider Solitär wird mit **zwei Kartenspielen** (104 Karten) gespielt. Leg **54 Karten in zehn Spalten** aus, je sechs in die ersten vier und fünf in die anderen sechs, und nur die oberste Karte liegt offen; die übrigen **50** bilden den Talon. Angelegt wird absteigend in jeder Farbe, aber nur **Folgen in derselben Farbe** lassen sich zusammen verschieben. Eine komplette Folge **vom König bis zum Ass in einer Farbe** verlässt den Tisch, und wer alle acht abräumt, gewinnt.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [
        {
          type: "p",
          text: "Spider wird mit zwei normalen Kartenspielen zu je 52 Karten gespielt, zusammengemischt, ohne Joker. Es gibt drei Versionen, benannt danach, wie viele Farben im Spiel sind:",
        },
        {
          type: "ul",
          items: [
            "**1 Farbe:** Alle 104 Karten sind Pik (acht Sätze vom Ass bis zum König). Die leichteste Version.",
            "**2 Farben:** Pik und Herz, je vier Sätze.",
            "**4 Farben:** zwei vollständige Kartenspiele, zwei Sätze jeder Farbe. Der Klassiker, und viel schwerer.",
          ],
        },
        {
          type: "p",
          text: "Mit echten Karten spielst du fast immer mit 4 Farben, denn für die anderen Versionen bräuchtest du acht Sätze Pik. Auf dem Bildschirm kannst du jede wählen: Auf GameLake ist **Leicht** 1 Farbe, **Mittel** 2 Farben und **Schwer** 4 Farben.",
        },
      ],
    },
    {
      heading: "So baust du Spider Solitär auf",
      blocks: [
        {
          type: "ol",
          items: [
            "Misch beide Kartenspiele gründlich zusammen.",
            "Leg von links nach rechts **zehn Spalten** aus, alle verdeckt, und geh die Reihe immer wieder durch, bis du **54 Karten** ausgelegt hast. Die ersten vier Spalten haben dann **6 Karten**, die anderen sechs **5**.",
            "Dreh die **oberste Karte** jeder Spalte um.",
            "Leg die übrigen **50 Karten** verdeckt als Talon zur Seite. Sie werden in **fünf Runden zu je zehn** gegeben, eine Karte auf jede Spalte.",
            "Lass Platz für die fertigen Folgen. Es gibt keine Ablagestapel zum Aufbauen: Komplette Folgen vom König bis zum Ass verlassen einfach den Tisch.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 50 }],
            topLabels: [
              { from: 0, to: 3, text: "Talon: 50 Karten = 5 × 10 geben" },
            ],
            columns: [
              { down: 5, up: ["Q♠"] },
              { down: 5, up: ["8♠"] },
              { down: 5, up: ["6♠"] },
              { down: 5, up: ["Q♠"] },
              { down: 4, up: ["J♠"] },
              { down: 4, up: ["7♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["10♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["5♠"] },
            ],
            numbers: true,
          },
          alt: "Eine Spider-Solitär-Auslage: der Talon mit 50 Karten oben links und darunter zehn Spalten. Die Spalten 1 bis 4 haben fünf verdeckte und eine offene Karte, die Spalten 5 bis 10 vier verdeckte und eine offene Karte. Die offenen Karten sind Pik Q, 8, 6, Q, J, 7, 4, 10, 4 und 5.",
          caption:
            "Eine echte Auslage mit 1 Farbe auf GameLake: 6 Karten in jeder der ersten vier Spalten, 5 in den übrigen, zusammen 54. (Q = Dame, J = Bube.)",
        },
        {
          type: "tip",
          text: "Schnelle Kontrolle: 4 × 6 + 6 × 5 = 54 auf dem Tisch und 104 − 54 = 50 im Talon. Hat dein Talon nicht 50 Karten, fehlt einer Spalte etwas.",
        },
      ],
    },
    {
      heading: "Die Regeln",
      blocks: [
        {
          type: "h3",
          text: "Absteigend anlegen",
        },
        {
          type: "p",
          text: "Du kannst eine offene Karte auf jede Karte legen, die **einen Wert höher** ist, egal in welcher Farbe: Eine Herz-7 auf eine Pik-8 ist in Ordnung. Auf ein Ass kommt nichts, und ein König kann nur in eine leere Spalte.",
        },
        {
          type: "h3",
          text: "Folgen verschieben: nur in derselben Farbe",
        },
        {
          type: "p",
          text: "Diese Regel macht Spider besonders. Du kannst eine Gruppe von Karten auf einmal verschieben, aber **nur, wenn es eine Folge in einer Farbe ist**, wie 8♠ 7♠ 6♠. Eine gemischte Folge wie 9♥ 8♠ darf in einer Spalte liegen, lässt sich aber nicht als Gruppe verschieben: Du müsstest zuerst die 8♠ wegziehen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 2, up: ["10♠", "9♥", "8♠", "7♠"] },
              { down: 3, up: ["9♠"] },
            ],
            ring: ["c0.2-"],
            warn: ["c0.1"],
            arrows: [["c0.2", "c1+"]],
            note: "8♠ 7♠ ziehen zusammen; 9♥ unterbricht die Folge",
          },
          alt: "Spalte 1 hat zwei verdeckte Karten unter 10♠, 9♥, 8♠ und 7♠. 8♠ und 7♠ sind grün umrandet, und ein Pfeil verschiebt sie auf die 9♠ in Spalte 2. Die 9♥ ist orange umrandet.",
          caption:
            "8♠ und 7♠ haben dieselbe Farbe, also ziehen sie als Paar auf die 9♠. Die 9♥ hat eine andere Farbe und kann nicht mit.",
        },
        {
          type: "h3",
          text: "Karten umdrehen und leere Spalten",
        },
        {
          type: "p",
          text: "Ziehst du die letzte offene Karte von einer Spalte weg, dreht sich die verdeckte Karte darunter um. Ist eine Spalte ganz leer, darf **jede** Karte oder Folge in einer Farbe hinein, nicht nur ein König wie beim klassischen Solitär. Leere Spalten sind das Nützlichste im ganzen Spiel.",
        },
        {
          type: "h3",
          text: "Vom Talon geben",
        },
        {
          type: "p",
          text: "Hast du keine sinnvollen Züge mehr, gib zehn Karten vom Talon, **eine offen auf jede Spalte**. Solange eine Spalte leer ist, darfst du nicht geben, füll Lücken also zuerst. (Die einzige Ausnahme auf GameLake: ganz am Ende, wenn weniger als zehn Karten auf dem Tisch liegen.) Nach fünf Runden ist der Talon leer.",
        },
        {
          type: "h3",
          text: "Eine Folge vollenden",
        },
        {
          type: "p",
          text: "Sobald eine Spalte mit **allen dreizehn Karten einer Farbe, vom König bis zum Ass**, endet, verlässt diese Folge den Tisch. Auf GameLake fliegt sie von selbst weg. Schaff das achtmal (8 × 13 = 104 Karten), und du hast gewonnen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                down: 1,
                up: ["K♥", "Q♥", "J♥", "10♥", "9♥", "8♥", "7♥", "6♥"],
              },
              { down: 2, up: ["5♥", "4♥", "3♥", "2♥", "A♥"] },
            ],
            ring: ["c0.0-"],
            arrows: [["c1.0", "c0+"]],
            note: "K bis A in einer Farbe: Die Folge verlässt den Tisch",
          },
          alt: "Spalte 1 hält eine Herz-Folge vom König bis zur 6 auf einer verdeckten Karte. Spalte 2 hält Herz 5, 4, 3, 2 und Ass, und ein Pfeil verschiebt sie auf die Herz-6.",
          caption:
            "Mit 5♥ bis A♥ auf der 6♥ ist die Herz-Folge vom König bis zum Ass komplett, alle dreizehn Karten gehen, und die verdeckte Karte dreht sich um.",
        },
      ],
    },
    {
      heading: "1, 2 oder 4 Farben: Was solltest du spielen?",
      blocks: [
        {
          type: "table",
          head: ["Farben", "Auf GameLake", "Wie es sich spielt"],
          rows: [
            [
              "1 Farbe",
              "Leicht",
              "Jede Folge hat dieselbe Farbe, also lässt sich jede verschieben. Der beste Ort, um die Züge zu lernen.",
            ],
            [
              "2 Farben",
              "Mittel und Täglich",
              "Du musst Pik und Herz trennen, um lange Folgen zu verschieben. Die Stufe, die die meisten am befriedigendsten finden.",
            ],
            [
              "4 Farben",
              "Schwer",
              "Lange Folgen in einer Farbe sind selten, deshalb zählen leere Spalten und Zurück viel. Viele Partien gehen selbst bei sorgfältigem Spiel verloren.",
            ],
          ],
        },
        {
          type: "p",
          text: "Spider wird mindestens seit Mitte des 20. Jahrhunderts mit echten Karten gespielt und wurde enorm beliebt, als Microsoft es für Windows herausbrachte (zuerst im Paket Plus! 98), mit denselben Stufen für 1, 2 und 4 Farben. Wenn du neu bist, fang mit 1 Farbe an: Die Regeln sind dieselben, es gibt nur weniger zu entwirren.",
        },
      ],
    },
    {
      heading: "Wie eine Partie endet",
      blocks: [
        {
          type: "ul",
          items: [
            "**Du gewinnst**, wenn alle acht Folgen den Tisch verlassen haben.",
            "**Du steckst fest**, wenn der Talon leer ist und kein Zug mehr hilft. Mit echten Karten ist dann Schluss; auf GameLake kannst du bis zu 40 Züge zurücknehmen und einen anderen Weg probieren.",
          ],
        },
        {
          type: "p",
          text: "Auf GameLake tippst du eine Karte an, damit sie an die beste Stelle wandert (zuerst auf eine Karte derselben Farbe), oder ziehst sie. Bei **Zeig's mir** markiert Hops einen guten Zug und sagt, warum, zum Beispiel weil er eine verdeckte Karte umdreht oder eine Spalte leert. Mit dem klassischen Look bekommst du außerdem einen grünen Filztisch. Kennst du die Regeln, lies die [Spider Solitär Strategie](/de/ratgeber/spider-solitaer-strategie/), um öfter zu gewinnen.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie baut man Spider Solitär auf?",
      "Misch zwei Kartenspiele zusammen und leg 54 Karten in zehn Spalten aus: 6 Karten in jede der ersten vier, 5 in die anderen sechs. Dreh die oberste Karte jeder Spalte um und behalte die übrigen 50 Karten als Talon, der zu je zehn gegeben wird.",
    ],
    [
      "Kann man bei Spider Solitär jede Folge verschieben?",
      "Nein. Du kannst jede Karte auf eine Karte legen, die einen Wert höher ist, aber nur Folgen in derselben Farbe lassen sich zusammen verschieben. Gemischte Folgen musst du Karte für Karte auseinandernehmen.",
    ],
    [
      "Was darf bei Spider in eine leere Spalte?",
      "Jede Karte oder Folge in einer Farbe. Anders als beim klassischen Solitär muss es kein König sein.",
    ],
    [
      "Warum kann ich bei Spider Solitär keine neuen Karten geben?",
      "Jede Spalte braucht mindestens eine Karte, bevor du gibst. Leg zuerst eine Karte oder Folge in die leere Spalte und gib dann.",
    ],
    [
      "Ist Spider Solitär schwerer als normales Solitär?",
      "Mit 1 Farbe ist es oft leichter. Mit 2 oder 4 Farben ist es schwerer, weil sich nur Folgen in derselben Farbe zusammen verschieben lassen und du nicht sehen kannst, was die fünf Runden aus dem Talon bringen.",
    ],
  ],
  related: [
    "spider-solitaire-strategy",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
