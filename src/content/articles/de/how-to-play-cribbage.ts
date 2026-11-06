import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-cribbage",
  slug: "cribbage-regeln",
  game: "cribbage",
  title: "Cribbage Regeln für Anfänger",
  seoTitle: "Cribbage Regeln für Anfänger | GameLake",
  description: "Cribbage Regeln einfach erklärt: Geben und Krippe, die Startkarte, das Legen bis 31, das Zählen der Hände und das Rennen bis 121.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Beim Cribbage bekommt jeder **6 Karten und legt 2 davon in die Krippe**, eine Extra-Hand für den Geber. Eine **Startkarte** wird aufgedeckt, dann legt ihr abwechselnd Karten und punktet für **Fünfzehner, Paare, Folgen und 31**, ohne dass die Summe 31 überschreitet. Zum Schluss wird jede Hand und danach die Krippe **mit der Startkarte gezählt**. Die Punkte bewegen Stifte über ein Brett, und **wer zuerst 121 erreicht, gewinnt**.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [
        { type: "p", text: "Ein normales Blatt mit 52 Karten, ein Cribbage-Brett mit Stiften und zwei Spieler. Das Ass zählt 1, Zahlenkarten zählen ihre Zahl, Bube, Dame und König zählen 10. [Spiel Cribbage online](/de/spiele/cribbage/): Geben, Zählen und Stecken übernimmt das Spiel für dich." },
        {
          type: "ul",
          items: [
            "**Ziel:** als Erster 121 Punkte erreichen.",
            "**Kartenwerte** zum Zusammenzählen: A = 1, 2 bis 10 = ihre Zahl, J, Q, K = 10.",
            "**Reihenfolge für Folgen:** A, 2, 3 … 10, J, Q, K. Das Ass ist immer niedrig, Q-K-A ist also keine Folge.",
          ],
        },
      ],
    },
    {
      heading: "1. Geben und die Krippe",
      blocks: [
        { type: "p", text: "Wer zuerst gibt, wird ausgehoben; die niedrigere Karte gibt. Der Geber verteilt **je sechs Karten**, einzeln. Dann wählt jeder **zwei Karten, die er verdeckt in die Krippe legt**. Die Krippe gehört dem Geber und wird am Ende der Runde gezählt. Der Geber legt also Karten hinein, die zusammen punkten, der andere Karten, die das nicht tun. Der Geber wechselt jede Runde." },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["6♣"] }, { up: ["7♦"] }, { up: ["J♠"] }, { up: ["K♥"] }, { up: ["2♣"] }], ring: ["c0", "c1", "c2", "c3"], warn: ["c4", "c5"], note: "Behalte die vier markierten Karten; K und 2 kommen in die Krippe." },
          alt: "Sechs Karten: Herz 5, Kreuz 6, Karo 7, Pik-Bube, Herz-König und Kreuz 2. Die ersten vier sind hellgrün als die Karten zum Behalten markiert; König und 2 sind orange als Abwurf markiert.",
          caption: "Eine typische erste Entscheidung: die Folge 5-6-7 mit dem Buben behalten (5 + J = 15), König und 2 abwerfen.",
        },
      ],
    },
    {
      heading: "2. Die Startkarte (und His Heels)",
      blocks: [{ type: "p", text: "Der Nicht-Geber hebt ab, und der Geber deckt die oberste Karte auf: die **Startkarte**. Sie wird nicht gespielt, zählt aber beim Zählen als fünfte Karte für beide Hände und die Krippe. **Ist die Startkarte ein Bube, bekommt der Geber sofort 2 Punkte**: das heißt **His Heels**." }],
    },
    {
      heading: "3. Das Legen bis 31",
      blocks: [
        { type: "p", text: "Der Nicht-Geber legt die erste Karte offen und nennt ihren Wert. Dann legt jeder abwechselnd eine Karte und nennt die **laufende Summe**. Du punktest für das, was deine Karte bewirkt:" },
        {
          type: "table",
          head: ["Du legst eine Karte, die…", "Punkte"],
          rows: [
            ["die Summe genau auf **15** bringt", "2"],
            ["die Summe genau auf **31** bringt", "2"],
            ["mit der gerade gelegten Karte ein **Paar** bildet", "2"],
            ["direkt hintereinander einen **Drilling** ergibt", "6"],
            ["direkt hintereinander einen **Vierling** ergibt", "12"],
            ["mit den zuletzt gelegten Karten eine **Folge** von 3 oder mehr vollendet (Reihenfolge egal)", "1 pro Karte"],
            ["die **letzte Karte** vor einem Go oder dem Ende des Legens ist", "1"],
          ],
          caption: "Punkte beim Legen. Genau 31 bringt insgesamt 2, nicht 2 plus 1.",
        },
        { type: "p", text: "**Die Summe darf nie über 31 gehen.** Kannst du keine Karte legen, ohne 31 zu überschreiten, sag **Go**. Dein Gegner legt weiter, solange er kann, und bekommt dann 1 Punkt fürs Go (oder 2, wenn er genau 31 trifft). Die Summe beginnt mit dem nächsten Spieler wieder bei 0, und es geht weiter, bis beide Hände leer sind. Die allerletzte Karte bringt 1 Punkt." },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["7♣"] }, { up: ["8♥"] }, { up: ["6♦"] }, { up: ["9♠"] }], ring: ["c1", "c3"], note: "7 → 15, dann 21, dann 30" },
          alt: "Vier Karten in einer Reihe: Kreuz 7, Herz 8, Karo 6 und Pik 9. Die 8 und die 9 sind markiert.",
          caption: "7, dann 8 ergibt 15: 2 Punkte. Die 6 macht 21 und die Folge 6-7-8: 3. Die 9 macht 30 und eine Viererfolge 6-7-8-9: 4.",
        },
      ],
    },
    {
      heading: "4. Das Zählen der Hände",
      blocks: [
        { type: "p", text: "Nach dem Legen nimmt jeder seine vier Karten wieder auf und zählt sie **mit der Startkarte**. **Der Nicht-Geber zählt zuerst**, dann der Geber, und zuletzt zählt der Geber die Krippe. Zuerst zu zählen ist am Ende wichtig: Erreicht der Nicht-Geber 121, wird die Hand des Gebers gar nicht mehr gezählt." },
        {
          type: "ul",
          items: [
            "**Fünfzehner:** jede andere Kombination von Karten mit der Summe 15 bringt 2.",
            "**Paare:** jedes Paar bringt 2 (ein Drilling also 6, ein Vierling 12).",
            "**Folgen:** 1 Punkt pro Karte in jeder Folge von 3 oder mehr.",
            "**Flush:** vier Karten einer Farbe auf der Hand bringen 4, oder 5, wenn die Startkarte dazu passt. Die Krippe zählt einen Flush nur, wenn alle fünf Karten dieselbe Farbe haben.",
            "**His Nobs:** der Bube in der Farbe der Startkarte bringt 1.",
          ],
        },
        { type: "p", text: "Unser [Ratgeber zum Punktezählen beim Cribbage](/de/ratgeber/cribbage-punkte-zaehlen/) zeigt Schritt für Schritt, wie man eine Hand zählt, mit vollständiger Tabelle." },
      ],
    },
    {
      heading: "5. Das Spiel gewinnen",
      blocks: [
        { type: "p", text: "Jeder Spieler bewegt zwei Stifte: Der hintere springt um die gerade erzielten Punkte vor den vorderen, so zeigt der Abstand den letzten Punktestand. **Wer zuerst 121 erreicht, gewinnt sofort**, auch mitten beim Legen oder Zählen. Hat der Verlierer die 91 nicht erreicht, ist das ein **Skunk** (zählt oft als doppelter Sieg), vor 61 ein **doppelter Skunk**." },
        { type: "tip", text: "Im [GameLake Cribbage](/de/spiele/cribbage/) zählt Hops jede Hand laut vor (fünfzehn zwei, fünfzehn vier…), so lernst du das Zählen beim Spielen, und Zeig's mir zeigt die zwei besten Karten zum Abwerfen." },
      ],
    },
  ],
  faq: [
    ["Wie viele Karten bekommt man beim Cribbage?", "Zu zweit bekommt jeder 6 Karten, wirft 2 in die Krippe und behält 4. Zu dritt je 5 Karten und eine Karte vom Stapel in die Krippe, zu viert je 5, in zwei Teams."],
    ["Wer zählt beim Cribbage zuerst?", "Der Nicht-Geber zählt zuerst, dann zählt der Geber seine Hand und danach die Krippe. Auch das Legen beginnt beim Nicht-Geber."],
    ["Was bekommt der Geber beim Cribbage?", "Die Krippe, eine zweite Hand aus den je zwei abgeworfenen Karten, gezählt mit der Startkarte. Außerdem bekommt er 2 Punkte, wenn die Startkarte ein Bube ist (His Heels)."],
    ["Was passiert, wenn man beim Cribbage nicht legen kann?", "Du sagst Go. Der andere legt alle Karten, die unter 31 passen, und bekommt 1 Punkt fürs Go oder 2 für genau 31. Dann beginnt die Summe wieder bei null."],
    ["Was ist ein Skunk beim Cribbage?", "Ein Sieg mit 121, bevor der Verlierer 91 Punkte erreicht hat. Vor 61 ist es ein doppelter Skunk. Viele zählen einen Skunk als zwei gewonnene Partien."],
    ["Wie lange dauert eine Partie Cribbage?", "Zu zweit meist 15 bis 25 Minuten. Online, wenn das Zählen automatisch läuft, dauert eine Partie bis 121 oft etwa 10 Minuten."],
  ],
  related: ["cribbage-scoring", "best-cribbage-hand-and-strategy", "how-to-play-pinochle"],
};

export default article;
