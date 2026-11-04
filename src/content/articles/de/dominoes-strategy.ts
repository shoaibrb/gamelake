import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "dominoes-strategy",
  slug: "domino-strategie",
  game: "dominoes",
  title: "Domino Strategie: So gewinnst du mehr Runden",
  seoTitle: "Domino Strategie: So gewinnst du mehr Runden | GameLake",
  description:
    "Domino Strategie, die gewinnt: schwere Steine loswerden, verschiedene Zahlen behalten, bis sieben zählen und jedes Ziehen und Passen lesen. Getestet.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um beim Domino öfter zu gewinnen, legst du **schwere Steine und Pasch-Steine früh**, behältst **verschiedene Zahlen** auf der Hand und lenkst die offenen Enden auf Zahlen, **die du hast und dein Gegner nicht**. Der größte Vorteil ist das Gedächtnis: Wenn ein Gegner zieht oder passt, hat er dir gerade zwei Zahlen verraten, die ihm fehlen. In unseren Simulationen des Domino mit Ziehen auf GameLake hob allein das die Match-Siege eines starken Spielers gegen Hops auf Schwer von 37 % auf 59 %.",
  sections: [
    {
      heading: "Wie Runden wirklich gewonnen werden",
      blocks: [
        {
          type: "p",
          text: "Eine Runde Domino mit Ziehen oder Block-Domino endet auf eine von zwei Arten. Jemand **macht Domino**, indem er seinen letzten Stein legt, und bekommt die Augen auf der anderen Hand, oder das Spiel ist **blockiert**, weil keiner mehr legen kann, und die leichtere Hand gewinnt. Jede Entscheidung wiegt also zwei Ziele ab: deine Steine loswerden, ohne festzustecken, und nicht auf vielen Augen sitzen bleiben, falls es schiefgeht.",
        },
        {
          type: "p",
          text: "Wenn du neu im Spiel bist, fang mit den [Domino Spielregeln](/de/ratgeber/domino-spielregeln/) an. Dieser Ratgeber setzt voraus, dass du die Grundlagen kennst und öfter gewinnen willst.",
        },
      ],
    },
    {
      heading: "Was die Zahlen sagen",
      blocks: [
        {
          type: "p",
          text: "Wir haben die Domino-Regeln von GameLake in einem Simulator nachgebaut und mit jeder von fünf einfachen Strategien 1.500 Matches bis 100 Punkte gegen Hops auf **Schwer** gespielt, der jeden Stein abwägt und sich merkt, wo du nicht legen konntest.",
        },
        {
          type: "table",
          head: ["Deine Strategie (mit Ziehen)", "Gewonnene Matches gegen Hops (Schwer)"],
          rows: [
            ["Immer den leichtesten Stein legen", "Etwa 10 %"],
            ["Immer den schwersten Stein legen", "Etwa 25 %"],
            ["Möglichst viele verschiedene Zahlen behalten", "Etwa 32 %"],
            ["Alles abwägen, aber Ziehen und Passen ignorieren", "Etwa 37 %"],
            [
              "**Alles abwägen und sich Ziehen und Passen merken**",
              "**Etwa 59 %**",
            ],
          ],
          caption:
            "„Alles abwägen“ ist dieselbe Mischung aus Faktoren, die auch der Knopf Zeig's mir auf GameLake nutzt: Gewicht, Pasch-Steine, Antworten für den nächsten Zug, Vielfalt und die offenen Enden.",
        },
        {
          type: "p",
          text: "Zwei Lehren stechen heraus. Schwere Steine festzuhalten ist der schnellste Weg zu verlieren, und der Sprung von 37 % auf 59 % kommt allein daher, dass man darauf achtet, was der andere nicht kann. Die fünf Gewohnheiten unten sind genau das, was diese Gewinnstrategie macht.",
        },
      ],
    },
    {
      heading: "1. Zähl bis sieben",
      blocks: [
        {
          type: "p",
          text: "In einem Doppel-Sechs-Set kommt jede Zahl auf genau **sieben Steinen** vor: einmal mit jeder anderen Zahl plus ihr Pasch. Zähl die Steine einer Zahl, die du sehen kannst, auf dem Tisch und auf deiner Hand. Sind alle sieben gefunden, kann dein Gegner keinen haben, und ein offenes Ende mit dieser Zahl kann er nie bedienen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [2, 3],
              [3, 3],
              [3, 1],
              [1, 5],
            ],
            ends: true,
            hand: [
              [3, 5],
              [3, 0],
              [3, 4],
              [3, 6],
            ],
            fits: [0],
            handLabel: "Deine Steine",
          },
          alt: "Eine Domino-Kette: 2-3, der Pasch 3-3, 3-1 und 1-5, mit den offenen Enden 2 und 5. Darunter die Steine 3-5, 3-0, 3-4 und 3-6 auf der Hand; die 3-5 ist grün umrandet.",
          caption:
            "Drei 3er liegen auf dem Tisch und die anderen vier hast du, also hat Hops keinen. Leg die 3-5 an die 5, und dieses Ende wird eine 3, die er nie bedienen kann.",
        },
        {
          type: "p",
          text: "Auch eine halbe Zählung hilft. Liegen schon fünf 4er offen und hast du einen, gibt es nur noch eine einzige 4 irgendwo, eine 4 am Ende stoppt deinen Gegner also sehr wahrscheinlich.",
        },
      ],
    },
    {
      heading: "2. Lies jedes Ziehen und Passen",
      blocks: [
        {
          type: "p",
          text: "Wenn dein Gegner aus dem Talon zieht oder passt, hatte er **keinen Stein, der an eines der offenen Enden passt**. Merk dir beide Zahlen. Bis er eine davon legt, hat er sie sehr wahrscheinlich immer noch nicht, also versuch, diese Zahlen an den Enden zu lassen, damit er wieder ziehen muss.",
        },
        {
          type: "tip",
          text: "Das gilt in beide Richtungen. Hops auf Schwer merkt sich die Zahlen, bei denen **du** nicht legen konntest, und ein aufmerksamer menschlicher Gegner auch. Musst du ziehen, rechne damit, dass genau diese Zahlen immer wieder an den Enden auftauchen.",
        },
        {
          type: "p",
          text: "Spät in einer Runde zählt das noch mehr. Hat dein Gegner nur noch ein oder zwei Steine, kann ein Ende, das er nicht bedienen kann, entscheiden, ob er Domino macht oder du.",
        },
      ],
    },
    {
      heading: "3. Werd Gewicht früh los, Pasch-Steine auch",
      blocks: [
        {
          type: "p",
          text: "Jedes Auge auf deiner Hand ist ein Punkt für deinen Gegner, wenn er Domino macht, und eine schwere Hand verliert die meisten blockierten Runden. Immer den leichtesten Stein zuerst zu legen war die schlechteste Strategie im Test, und den schwersten zu legen hat das Ergebnis mehr als verdoppelt.",
        },
        {
          type: "p",
          text: "Pasch-Steine brauchen besondere Aufmerksamkeit. Eine 5-3 passt an eine 5 oder eine 3, eine 5-5 aber nur an eine 5, deshalb bleiben Pasch-Steine am ehesten liegen. Passt ein Pasch, ist meist ein guter Moment, ihn zu legen, und bei einem schweren Pasch wie 6-6 oder 5-5 erst recht.",
        },
        {
          type: "p",
          text: "Mach es nur nicht blind. Reines Schwerster-zuerst verlor gegen Hops auf Schwer immer noch drei von vier Matches. Lässt dir der schwere Stein im nächsten Zug nichts zum Legen, ist ein leichterer, der dich flexibel hält, oft besser.",
        },
      ],
    },
    {
      heading: "4. Behalte verschiedene Zahlen",
      blocks: [
        {
          type: "p",
          text: "Je mehr verschiedene Zahlen du hast, desto eher kannst du antworten, egal was dein Gegner dir lässt. Schau vor dem Legen, was jede Wahl **auf deiner Hand zurücklässt**, nicht nur, was sie auf den Tisch bringt. Eine Hand aus 6-4, 6-2 und 6-1 ist anfällig: Eine 6 auf dem Tisch, und alles ist gut, aber ohne 6 musst du ziehen. Eine Hand aus 6-4, 3-2 und 5-1 kann auf sechs verschiedene Zahlen antworten.",
        },
        {
          type: "p",
          text: "Frag dich außerdem: Kann ich im nächsten Zug wieder legen? Ein Zug, nach dem kein Stein an eines der neuen Enden passt, lädt zum Ziehen oder Passen ein, außer es ist dein letzter Stein.",
        },
      ],
    },
    {
      heading: "5. Mach die Enden zu deinen Zahlen",
      blocks: [
        {
          type: "p",
          text: "Hast du drei oder mehr Steine mit derselben Zahl, spiel darauf hin, dass sie an einem Ende steht. Dann kannst du immer wieder antworten, und je mehr Steine einer Zahl du hast, desto weniger kann dein Gegner haben. Kombinier das mit dem Zählen aus Gewohnheit 1: Ein Ende mit deiner starken Zahl, die ihm fehlt, ist das beste Ende überhaupt.",
        },
      ],
    },
    {
      heading: "Mit Ziehen oder Block: Pass deinen Plan an",
      blocks: [
        {
          type: "p",
          text: "Die Gewohnheiten sind in beiden Varianten dieselben, aber die Gewichte verschieben sich. In unseren Simulationen endeten etwa 15 % der Runden mit Ziehen blockiert, gegenüber rund 63 % beim Block-Domino, wo kein Talon einen festsitzenden Spieler rettet.",
        },
        {
          type: "ul",
          items: [
            "**Domino mit Ziehen**: Wer zuerst Domino macht, entscheidet die meisten Runden. Flexibilität und das Lesen von Ziehen zählen am meisten, denn wer ziehen muss, sammelt zusätzliche Steine und Augen ein.",
            "**Block-Domino**: Die meisten Runden enden blockiert, also **gewinnt die leichtere Hand**. Schwere Steine loszuwerden ist enorm wichtig: Leichtester-zuerst gewann nur etwa 9 % der Block-Matches gegen Hops auf Schwer, Schwerster-zuerst etwa 56 %.",
          ],
        },
      ],
    },
    {
      heading: "Lern das Abwägen mit Zeig's mir",
      blocks: [
        {
          type: "p",
          text: "Tippe beim [Domino auf GameLake](/de/spiele/domino-spiel/) in deinem Zug auf **Zeig's mir**, und Hops markiert einen guten Stein und sagt in einfachen Worten, warum: Er wird einen schweren Stein los, legt einen Pasch, solange er noch passt, hält eine Zahl am Ende, von der du viele hast, oder lässt ihm eine Zahl, von der er gezeigt hat, dass er sie nicht hat. Passt kein Stein, sagt er dir, dass du ziehen oder passen musst. Versuch, seine Wahl zu erraten, bevor du tippst, und bald spielst du selbst die 59-%-Strategie.",
        },
        {
          type: "p",
          text: "Übe zuerst auf **Leicht**: Dort legt Hops seinen leichtesten Stein, laut unserer Tabelle die verlierende Gewohnheit, und das Match geht nur bis 50 Punkte. Auf **Mittel** schnappt er sich mit etwas Zufall schwere Steine, und auf **Schwer** wägt er alles ab. Zwischen Ziehen und Block wechselst du mit dem Knopf Regeln.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Domino Strategie?",
      "Leg schwere Steine und Pasch-Steine früh, behalte verschiedene Zahlen auf der Hand, mach deine starke Zahl zu einem offenen Ende und merk dir, bei welchen Zahlen dein Gegner nicht legen konnte.",
    ],
    [
      "Sollte man beim Domino Pasch-Steine zuerst legen?",
      "Meistens, wenn sie passen. Ein Pasch passt nur zu einer Zahl, deshalb bleibt er am ehesten auf der Hand liegen. Schwere Pasch-Steine wie 6-6 und 5-5 sind am dringendsten.",
    ],
    [
      "Ist Domino Glück oder Können?",
      "Beides. Das Austeilen ist Glück, aber über ein ganzes Match setzt sich Können durch. In unseren Simulationen schlug eine sorgfältige Strategie denselben Bot auf Schwer etwa sechsmal so oft wie das Legen des leichtesten Steins.",
    ],
    [
      "Woher weiß man, welche Steine der Gegner hat?",
      "Zähl die sieben Steine jeder Zahl, die du sehen kannst, und achte auf Ziehen und Passen. Wer zieht oder passt, hatte keinen Stein, der an eines der offenen Enden passt.",
    ],
    [
      "Darf man aus dem Talon ziehen, obwohl man legen kann?",
      "Beim normalen Domino mit Ziehen nicht, und auf GameLake auch nicht. Du ziehst nur, wenn kein Stein auf deiner Hand an eines der Enden passt.",
    ],
    [
      "Wie gewinnt man beim Block-Domino?",
      "Halte deine Hand leicht. Die meisten Block-Runden enden damit, dass keiner mehr legen kann, und dann gewinnt die leichtere Hand. Werd schwere Steine und Pasch-Steine also früh los.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "how-to-keep-score-in-dominoes",
    "how-to-play-mexican-train-dominoes",
  ],
};

export default article;
