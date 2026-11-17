import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-win-gomoku",
  "slug": "gomoku-strategie",
  "game": "gomoku",
  "title": "Gomoku-Strategie: Dreier, Vierer und Doppeldrohungen",
  "seoTitle": "Gomoku-Strategie: So gewinnst du | GameLake",
  "description": "Gomoku-Strategie, die gewinnt: in der Mitte anfangen, jede offene Drei beantworten, mit der offenen Vier gewinnen und eine Vier-Drei aufbauen.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Um bei Gomoku zu gewinnen, **spiel nahe der Mitte**, **blockiere jede offene Drei** des Gegners sofort und greif mit Drohungen an, auf die er antworten muss. Eine **offene Vier** (vier in einer Reihe, beide Enden frei) ist nicht mehr zu stoppen, und eine **Doppeldrohung**, etwa eine Vier und eine offene Drei mit einem Stein, gewinnt, weil der Gegner nur eine blockieren kann.",
  "sections": [
    {
      "heading": "1. In der Mitte anfangen und dicht spielen",
      "blocks": [
        {
          "type": "p",
          "text": "Ein Stein in der Mitte des Bretts kann in jede Richtung zu fünf wachsen; ein Stein am Rand hat weniger Linien. Setz deine ersten Steine nah beieinander und nah an die Mitte, damit jeder neue Stein **zwei oder mehr Linien** zugleich hilft."
        }
      ]
    },
    {
      "heading": "2. Die Formen kennen: offene Drei und offene Vier",
      "blocks": [
        {
          "type": "p",
          "text": "Eine **offene Drei** sind drei deiner Steine in einer Reihe mit **zwei freien Enden**. Ein Stein mehr macht daraus eine **offene Vier**, die zwei Wege zum Vollenden hat und nicht zu blockieren ist. Deshalb ist eine offene Drei eine Drohung, auf die der Gegner sofort reagieren muss."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              "..XXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,1",
              "3,5"
            ]
          },
          "alt": "Drei schwarze Steine in einer Reihe mit zwei freien Enden; die beiden Endpunkte sind rot umkreist.",
          "caption": "Eine offene Drei. Weiß muss jetzt an eines der umkreisten Enden setzen."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              ".XXXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,0",
              "3,5"
            ]
          },
          "alt": "Vier schwarze Steine in einer Reihe mit zwei freien Enden; beide Enden sind rot umkreist.",
          "caption": "Eine offene Vier: zwei Wege zur Fünf, und Weiß kann nur einen blockieren. Schwarz hat gewonnen."
        },
        {
          "type": "tip",
          "text": "Eine **geschlossene Vier** (ein Ende blockiert) ist immer noch eine Drohung: Der Gegner muss das andere Ende blockieren. Mit geschlossenen Vieren zwingst du seinen Stein dorthin, wo du ihn haben willst."
        }
      ]
    },
    {
      "heading": "3. Erst verteidigen: jede offene Drei beantworten",
      "blocks": [
        {
          "type": "p",
          "text": "Die meisten Anfängerpartien gehen an einer offenen Drei verloren, die nicht blockiert wurde. Bevor du angreifst, schau dir jede Linie gegnerischer Steine an. Hat er eine offene Drei, schließ sofort ein Ende; hat er eine Vier, blockier den fünften Punkt. Ignorieren darfst du das nur, wenn du selbst fünf machen kannst oder eine Vier, auf die er zuerst antworten muss."
        },
        {
          "type": "ol",
          "items": [
            "Kann ich fünf machen? Mach es.",
            "Kann der Gegner im nächsten Zug fünf machen? Blockier es.",
            "Kann ich eine offene Vier machen? Mach es: Sie gewinnt.",
            "Hat der Gegner eine offene Drei? Schließ ein Ende, am besten das, das auch deinen Linien hilft.",
            "Sonst bau auf: Mach eine eigene Drei oder setz einen Stein, der zwei deiner Linien hilft."
          ]
        }
      ]
    },
    {
      "heading": "4. Mit einer Doppeldrohung gewinnen",
      "blocks": [
        {
          "type": "p",
          "text": "Der stärkste Angriff macht **zwei Drohungen mit einem Stein**. Der Klassiker ist die **Vier-Drei**: Ein Stein bildet gleichzeitig eine Vier (die blockiert werden muss) und eine offene Drei. Der Gegner blockiert die Vier, und deine Drei wird im nächsten Zug zur offenen Vier."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              "...O...",
              "...X...",
              "...X...",
              "...X...",
              ".XX....",
              ".......",
              "......."
            ],
            "play": [
              "4,3"
            ]
          },
          "alt": "Schwarz hat drei Steine in einer Spalte (oben von einem roten Stein blockiert) und zwei Steine in einer Zeile; der Punkt, an dem sich beide Linien treffen, ist rot umkreist.",
          "caption": "Schwarz setzt auf den umkreisten Punkt: eine Vier in der Spalte und eine offene Drei in der Zeile zugleich."
        },
        {
          "type": "p",
          "text": "Such Punkte, an denen sich **zwei deiner Linien kreuzen**. So gewinnen starke Spieler: Sie setzen ihre Steine so, dass mehrere solcher Punkte entstehen, und drohen weiter, bis eine Doppeldrohung unvermeidlich ist."
        }
      ]
    },
    {
      "heading": "5. Üben gegen Hops",
      "blocks": [
        {
          "type": "p",
          "text": "[Spiel Gomoku](/de/spiele/gomoku/) gegen Hops: Auf **Leicht** übersieht er manchmal deine Dreier, auf **Mittel** blockiert er jede Drohung, die er sieht, und auf **Schwer** sucht er Doppeldrohungen mehrere Züge im Voraus. Nicht weiter? Tippe auf **Zeig's mir**, dann umkreist Hops einen guten Punkt und sagt dir warum."
        }
      ]
    }
  ],
  "faq": [
    [
      "Kann man Gomoku immer gewinnen?",
      "Auf einem 15×15-Brett ist freies Gomoku bei perfektem Spiel ein bewiesener Sieg für den ersten Spieler (gezeigt durch eine Computersuche von Victor Allis Anfang der 1990er-Jahre). Die Gewinnzüge sind viel zu lang zum Auswendiglernen, deshalb gewinnt im echten Spiel der bessere Angreifer."
    ],
    [
      "Was ist der beste erste Zug bei Gomoku?",
      "Der Mittelpunkt. Er gehört zu den meisten möglichen Fünferlinien."
    ],
    [
      "Was ist eine Vier-Drei bei Gomoku?",
      "Ein Zug, der gleichzeitig eine Vier und eine offene Drei bildet. Die Vier muss blockiert werden, danach wird die Drei zu einer unaufhaltsamen offenen Vier."
    ],
    [
      "Wie stoppe ich eine offene Drei?",
      "Setz einen Stein an eines ihrer beiden freien Enden, am besten an das, das auch deinen Steinen hilft."
    ]
  ],
  "related": [
    "how-to-play-gomoku",
    "how-to-win-connect-4",
    "nine-mens-morris-strategy"
  ]
};

export default article;
