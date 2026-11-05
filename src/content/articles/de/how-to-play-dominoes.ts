import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dominoes",
  slug: "domino-spielregeln",
  game: "dominoes",
  title: "Domino Spielregeln: So spielst du Domino",
  seoTitle: "Domino Spielregeln für Anfänger | GameLake",
  description:
    "Domino Regeln einfach erklärt: 7 Steine pro Spieler, passend anlegen, Pasch, aus dem Talon ziehen, Augen zählen und bis 100 spielen. Plus Tipps.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Für Domino mischst du die 28 Steine eines Doppel-Sechs-Sets verdeckt, und bei 2 Spielern nimmt jeder **7 Steine**. Der höchste Pasch beginnt, danach legt ihr abwechselnd einen Stein an, dessen Zahl **zu einem offenen Ende passt**. Kannst du nicht legen, ziehst du aus dem Talon (oder passt, beim Block-Domino). Wer zuerst alle Steine los ist, bekommt die **Augen auf den anderen Händen**, und wer zuerst **100 Punkte** hat, gewinnt.",
  sections: [
    {
      heading: "Was du brauchst: das Doppel-Sechs-Set",
      blocks: [
        {
          type: "p",
          text: "Das klassische Set ist das **Doppel-Sechs**: 28 rechteckige Steine, jeweils in zwei Hälften mit 0 bis 6 Punkten geteilt, den sogenannten **Augen**. Jedes Zahlenpaar kommt genau einmal vor, von 0-0 (der leere Pasch) bis 6-6. Sieben der Steine sind **Pasch-Steine** mit derselben Zahl auf beiden Hälften. Zählst du alle Steine zusammen, hat das Set 168 Augen.",
        },
        {
          type: "p",
          text: "Ein paar Begriffe, die du oft hören wirst:",
        },
        {
          type: "ul",
          items: [
            "**Talon**: der verdeckte Stapel mit den Steinen, die noch niemand genommen hat.",
            "**Kette**: die Reihe der Steine auf dem Tisch.",
            "**Offene Enden**: die beiden Zahlen an den Enden der Kette. Nur dort darfst du anlegen.",
            "**Domino!**: das rufst du, wenn du deinen letzten Stein legst.",
          ],
        },
      ],
    },
    {
      heading: "Vorbereitung: Wie viele Steine bekommt jeder?",
      blocks: [
        {
          type: "p",
          text: "Dreh alle 28 Steine um und misch sie gut durch. Dann nimmt jeder Spieler seine Steine und stellt sie hochkant vor sich auf, sodass nur er die Augen sieht. Was übrig bleibt, ist der Talon.",
        },
        {
          type: "table",
          head: ["Spieler", "Steine pro Spieler", "Im Talon"],
          rows: [
            ["2", "7", "14"],
            ["3", "5 (meistens)", "13"],
            ["4", "5 (meistens)", "8"],
          ],
          caption:
            "Sieben Steine pro Person sind bei zwei Spielern Standard. Bei drei oder vier Spielern unterscheiden sich die Regeln, manche teilen 6 oder 7 aus. Sprecht das also vorher ab.",
        },
        {
          type: "p",
          text: "Zu viert könnt ihr auch in zwei Teams zu zweit spielen, wobei die Partner sich gegenübersitzen. Alles Weitere funktioniert genauso.",
        },
      ],
    },
    {
      heading: "Wer fängt an?",
      blocks: [
        {
          type: "p",
          text: "Wer den **höchsten Pasch** hat, beginnt und legt ihn offen in die Tischmitte: 6-6, wenn ihn jemand hat, sonst 5-5, dann 4-4 und so weiter. Danach geht es reihum nach links weiter.",
        },
        {
          type: "p",
          text: "Bei zwei Spielern bleiben 14 Steine im Talon, deshalb hat manchmal keiner einen Pasch. Das wird je nach Hausregel unterschiedlich gelöst: Manche mischen neu, bei anderen beginnt der schwerste Stein, und wieder andere ziehen je einen Stein, um zu entscheiden, wer anfängt. Auf GameLake beginnt der schwerste Stein.",
        },
      ],
    },
    {
      heading: "So wird gespielt: passend anlegen",
      blocks: [
        {
          type: "p",
          text: "Wenn du dran bist, legst du **einen Stein**, dessen Zahl zu einem der beiden offenen Enden passt. Leg ihn so an, dass die passenden Hälften sich berühren. Die andere Hälfte des Steins ist dann das neue offene Ende.",
        },
        {
          type: "p",
          text: "**Pasch-Steine werden quer gelegt**, also quer zur Kette statt in Längsrichtung. Ein Pasch ändert die Zahl an diesem Ende nicht: Legst du die 2-2 an eine 2, bleibt das Ende eine 2.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 6],
              [6, 6],
              [6, 2],
              [2, 2],
              [2, 5],
            ],
            ends: true,
            hand: [
              [5, 1],
              [4, 0],
              [3, 1],
            ],
            fits: [0, 1],
            handLabel: "Deine Steine",
          },
          alt: "Eine Domino-Kette: 4-6, der Pasch 6-6 quer gelegt, 6-2, der Pasch 2-2 quer gelegt, dann 2-5. Grüne Kreise markieren die offenen Enden, 4 links und 5 rechts. Darunter drei Steine auf der Hand: 5-1 und 4-0 sind grün umrandet, 3-1 nicht.",
          caption:
            "Das Spiel begann mit der 6-6, und alle Hälften, die sich berühren, passen zusammen. Die offenen Enden sind 4 und 5, also passt die 5-1 rechts und die 4-0 links. Die 3-1 kann noch nicht gelegt werden.",
        },
      ],
    },
    {
      heading: "Wenn du nicht legen kannst: Ziehen oder Block",
      blocks: [
        {
          type: "p",
          text: "Früher oder später hast du keinen Stein, der an eines der Enden passt. Was dann passiert, hängt davon ab, welche Variante ihr spielt.",
        },
        {
          type: "ul",
          items: [
            "**Domino mit Ziehen**: Nimm einen Stein nach dem anderen aus dem Talon, bis du einen hast, der passt, und leg ihn. Ist der Talon leer, passt du. (Nach manchen Regeln bleiben die letzten zwei Steine im Talon liegen und werden nie gezogen.)",
            "**Block-Domino**: Hier wird gar nicht gezogen. Der Talon bleibt die ganze Runde verdeckt liegen, und wenn du nicht legen kannst, passt du einfach.",
          ],
        },
        {
          type: "p",
          text: "Domino mit Ziehen ist anfängerfreundlicher, weil du selten lange festsitzt. Block-Domino ist knapper: Jedes Passen schenkt dem Gegner einen Zug, deshalb ist es viel wichtiger, ihm seine Zahlen zu verbauen.",
        },
      ],
    },
    {
      heading: "Punkte zählen und gewinnen",
      blocks: [
        {
          type: "p",
          text: "Eine Runde endet auf eine von zwei Arten:",
        },
        {
          type: "ol",
          items: [
            "**Jemand macht Domino.** Wer zuerst seinen letzten Stein legt, gewinnt die Runde und bekommt die Summe der Augen, die die anderen noch auf der Hand haben.",
            "**Das Spiel ist blockiert.** Keiner kann mehr legen (und beim Domino mit Ziehen hilft auch der Talon nicht mehr). Alle zählen die Augen auf ihrer Hand, und die **niedrigste Summe gewinnt**. Haben mehrere dieselbe niedrigste Summe, bekommt in dieser Runde niemand Punkte.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 5],
              [3, 1],
              [2, 0],
            ],
            handLabel: "Hops' Steine: 11 + 4 + 2 = 17 Augen",
          },
          alt: "Drei Domino-Steine, die noch auf einer Hand liegen: 6-5, 3-1 und 2-0, zusammen 17 Augen.",
          caption:
            "Du hast zuerst Domino gemacht, und Hops bleibt auf diesen drei Steinen sitzen, also bekommst du 17 Punkte. Das meiste davon kommt von der 6-5, die er nie losgeworden ist.",
        },
        {
          type: "p",
          text: "Spielt weitere Runden und zählt die Punkte zusammen. Das übliche Ziel bei zwei Spielern sind **100 Punkte**. Bei den Details unterscheiden sich die Regeln: Manchmal bekommt der Sieger einer blockierten Runde nur die Differenz zwischen beiden Händen statt der ganzen Hand des Verlierers, und zu dritt oder zu viert wird oft bis 61 gespielt.",
        },
      ],
    },
    {
      heading: "Domino zu zweit spielen auf GameLake",
      blocks: [
        {
          type: "p",
          text: "[Domino auf GameLake](/de/spiele/domino-spiel/) ist ein Spiel für zwei: du gegen Hops, die Schildkröte. Jeder bekommt 7 Steine aus einem Doppel-Sechs-Set, die übrigen 14 bilden den Talon. Der höchste Pasch beginnt, oder der schwerste Stein, wenn keiner von euch einen Pasch hat.",
        },
        {
          type: "ul",
          items: [
            "**Ziehen oder Block.** Die Regeln mit Ziehen sind voreingestellt. Tippe auf Regeln, um zu Block zu wechseln: Dann passt du, statt zu ziehen.",
            "**Leicht, Mittel oder Schwer.** Auf Leicht wird bis 50 Punkte gespielt, auf Mittel und Schwer bis 100. Auf Schwer merkt sich Hops, bei welchen Zahlen du nicht legen konntest.",
            "**Einen Stein legen.** Steine, die passen, heben sich auf deiner Hand an. Tippe einen an oder zieh ihn an ein Ende. Passt er an beide Enden, tippe das gewünschte Ende an.",
            "**Punkte.** Machst du zuerst Domino, bekommst du die Augen auf Hops' Hand. In einer blockierten Runde gewinnt die leichtere Hand und bekommt die Augen der anderen. Bei Gleichstand gibt es keine Punkte.",
            "**Zeig's mir.** Festgefahren? Tippe auf Zeig's mir, und Hops markiert einen guten Stein und erklärt, warum: zum Beispiel, weil du damit einen schweren Stein loswirst oder ihm eine Zahl lässt, die er nicht hat.",
          ],
        },
      ],
    },
    {
      heading: "Strategietipps für Anfänger",
      blocks: [
        {
          type: "h3",
          text: "1. Werd schwere Steine früh los",
        },
        {
          type: "p",
          text: "Macht dein Gegner zuerst Domino, zählt jedes Auge auf deiner Hand für ihn. Mit Steinen wie 6-6, 6-5 und 5-5 erwischt zu werden, ist teuer. Leg sie also, solange du kannst, wenn sonst nichts dagegen spricht.",
        },
        {
          type: "h3",
          text: "2. Halte deine Pasch-Steine nicht zurück",
        },
        {
          type: "p",
          text: "Ein normaler Stein passt zu zwei verschiedenen Zahlen, ein Pasch nur zu einer. Deshalb bleiben Pasch-Steine am ehesten auf deiner Hand liegen. Leg sie, sobald sich die Gelegenheit bietet.",
        },
        {
          type: "h3",
          text: "3. Behalte verschiedene Zahlen",
        },
        {
          type: "p",
          text: "Je mehr verschiedene Zahlen du hast, desto eher kannst du auf jedes Ende antworten, das dein Gegner dir lässt. Wenn du zwischen zwei Steinen wählen kannst, überleg, was jeder auf deiner Hand zurücklässt, nicht nur, was er auf den Tisch bringt.",
        },
        {
          type: "h3",
          text: "4. Mach die Enden zu deinen Zahlen",
        },
        {
          type: "p",
          text: "Hast du drei oder vier Steine mit einer 3, versuch eine 3 als offenes Ende zu lassen. Dann kannst du immer wieder anlegen, und dein Gegner hat seltener eine.",
        },
        {
          type: "h3",
          text: "5. Achte darauf, wann dein Gegner zieht oder passt",
        },
        {
          type: "tip",
          text: "Wenn dein Gegner zieht oder passt, hatte er in diesem Moment **keinen Stein, der an eines der Enden passt**. Versuch, diese Zahlen wieder offen zu lassen, damit er noch einmal ziehen oder passen muss.",
        },
      ],
    },
    {
      heading: "Andere Domino-Spiele",
      blocks: [
        {
          type: "p",
          text: "Domino mit Ziehen und Block-Domino sind der klassische Einstieg, aber mit denselben Steinen spielt man noch viel mehr. **Mexican Train** (Mexikanischer Zug) nutzt größere Sets und gibt jedem Spieler seinen eigenen Zug aus Steinen, und bei **All Fives** (auch Muggins genannt) gibt es schon während des Spiels Punkte, wenn die Enden zusammen ein Vielfaches von fünf ergeben. Wenn du passendes Anlegen und Augenzählen einmal draufhast, lernst du sie ganz leicht.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Dominosteine bekommt jeder Spieler?",
      "Bei zwei Spielern nimmt jeder 7 Steine aus einem Doppel-Sechs-Set, die anderen 14 bilden den Talon. Bei drei oder vier Spielern bekommt nach den meisten Regeln jeder 5, manche teilen aber 6 oder 7 aus. Sprecht das also vorher ab.",
    ],
    [
      "Wer fängt beim Domino an?",
      "Wer den höchsten Pasch hat, angefangen bei der 6-6, legt ihn zuerst. Hat niemand einen Pasch, gibt es verschiedene Hausregeln; auf GameLake beginnt der schwerste Stein.",
    ],
    [
      "Was macht man, wenn man keinen Stein legen kann?",
      "Beim Domino mit Ziehen nimmst du Steine aus dem Talon, bis einer passt, und passt nur, wenn der Talon leer ist. Beim Block-Domino passt du einfach.",
    ],
    [
      "Wie zählt man beim Domino die Punkte?",
      "Wer zuerst Domino macht, bekommt die Augen (Punkte), die die anderen noch auf der Hand haben. Ist das Spiel blockiert, gewinnt die leichteste Hand die Runde. Wer zuerst das Ziel erreicht, meistens 100, gewinnt.",
    ],
    [
      "Wie werden Pasch-Steine gelegt?",
      "Pasch-Steine werden quer zur Kette gelegt. Sie ändern die Zahl an diesem Ende nicht: Nach einer 4-4 ist das offene Ende immer noch eine 4.",
    ],
    [
      "Kann man Domino zu zweit spielen?",
      "Ja. Zu zweit ist das klassische Spiel: 7 Steine pro Spieler, 14 im Talon, wer zuerst 100 Punkte hat, gewinnt. Auf GameLake kannst du kostenlos eins gegen eins gegen Hops, die Schildkröte, spielen.",
    ],
  ],
  related: ["how-to-play-ludo", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
