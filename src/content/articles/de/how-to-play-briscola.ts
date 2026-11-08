import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "briscola-spielen",
  "source": "how-to-play-briscola",
  "game": "briscola",
  "title": "Briscola spielen: Karten, Ablauf und die ersten Runden",
  "seoTitle": "Briscola spielen: Karten & erste Runden | GameLake",
  "description": "Briscola Schritt für Schritt: wie viele Karten du bekommst, was der Trumpf bewirkt, was du zuerst spielst und wie du online oder mit Partner spielst.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Bei Briscola bekommst du 3 Karten aus einem 40-Karten-Blatt und spielst pro Zug eine Karte.** Eine aufgedeckte Karte bestimmt die Trumpffarbe. Die höchste Karte der ausgespielten Farbe gewinnt den Stich, es sei denn, jemand spielt Trumpf. Der Gewinner nimmt beide Karten, zieht zuerst nach und spielt aus. **Sammle 61 der 120 Punkte, um zu gewinnen**: Das Ass ist 11 wert und die Drei 10.",
  "sections": [
    {
      "heading": "Wie viele Karten bekommt man?",
      "blocks": [
        {
          "type": "p",
          "text": "**Je 3** aus einem italienischen 40-Karten-Blatt. Nach jedem Stich zieht zuerst der Gewinner nach, dann die anderen, sodass du immer wieder auf 3 Karten kommst, bis der Stapel leer ist. Zu viert spielt ihr 2 gegen 2 und sitzt eurem Partner gegenüber."
        }
      ]
    },
    {
      "heading": "Deine ersten Runden",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Sieh dir die aufgedeckte Karte an: Ihre Farbe ist **Trumpf**.",
            "Wenn du **ausspielst**, leg eine niedrige Karte ohne Punkte und behalte deine Trümpfe.",
            "Wenn du **bedienen** musst, frag dich: Lohnt sich der Stich? Ein Ass oder eine Drei auf dem Tisch ist einen kleinen Trumpf wert.",
            "Ist er nichts wert, **lass ihn laufen** und wirf deine billigste Karte."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "ring": "lime"
              },
              {
                "code": "4b"
              },
              {
                "code": "7s"
              }
            ],
            "trump": "5c",
            "note": "Deine Hand: Spiel die billige 4 aus, behalte das Ass"
          },
          "alt": "Eine Hand aus dem Ass der Münzen, einer 4 der Stäbe und einer 7 der Schwerter, mit der 5 der Kelche als Trumpf.",
          "caption": "Spiel die billige 4 aus: Das Ass wartet auf einen besseren Moment."
        }
      ]
    },
    {
      "heading": "Wer den Stich gewinnt",
      "blocks": [
        {
          "type": "p",
          "text": "Sind beide Karten gespielt, werden sie verglichen: Die **höchste Karte der ausgespielten Farbe** gewinnt, aber ein **Trumpf sticht immer** jede andere Farbe. Hast du keine Karte der ausgespielten Farbe, darfst du alles spielen: einen Trumpf, um zu gewinnen, oder eine wertlose Karte, um billig zu verlieren."
        }
      ]
    },
    {
      "heading": "Die Punkte zählen",
      "blocks": [
        {
          "type": "p",
          "text": "Am Ende zählst du, was in deinem Stapel liegt: **Ass 11, Drei 10, König 4, Reiter 3, Bube 2**. 61 gewinnen. In [Briscola auf GameLake](/de/spiele/briscola/) siehst du die bisher gewonnenen Punkte jederzeit."
        }
      ]
    },
    {
      "heading": "Briscola online spielen",
      "blocks": [
        {
          "type": "p",
          "text": "In [Briscola auf GameLake](/de/spiele/briscola/) kannst du gegen Hops auf Leicht, Mittel oder Schwer spielen oder einen **Online-Tisch** für einen Freund (2 Spieler) oder für 4 mit Partner eröffnen: Teile den Einladungslink, und Hops besetzt freie Plätze. Tippe auf eine Karte, um sie zu spielen, und drück auf **Zeig mir den Zug**, um die beste Karte samt Begründung zu sehen. Die Details findest du in den [Regeln](/de/ratgeber/briscola-regeln/)."
        }
      ]
    },
    {
      "heading": "Häufige Fehler",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Ein Ass oder eine Drei zu früh ausspielen, obwohl ein Trumpf sie nehmen kann.",
            "Einen Trumpf auf einen Stich ohne Punkte verschwenden.",
            "Vergessen, welche Trümpfe schon gefallen sind."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie viele Karten werden bei Briscola gegeben?",
      "3 an jeden Spieler aus einem 40-Karten-Blatt. Die nächste Karte wird als Trumpf unter den Stapel aufgedeckt."
    ],
    [
      "Wer fängt bei Briscola an?",
      "Normalerweise der Spieler links vom Geber. Gegen Hops beginnst du; danach spielt der Gewinner jedes Stichs aus."
    ],
    [
      "Kann ich Briscola kostenlos online spielen?",
      "Ja. Auf GameLake kannst du Briscola gegen Hops oder an einem Online-Tisch mit einem Freund spielen."
    ],
    [
      "Wie viele Spieler können Briscola spielen?",
      "Zwei Spieler oder vier in zwei Teams zu je zwei."
    ],
    [
      "Was passiert, wenn der Stapel leer ist?",
      "Niemand zieht mehr nach, und ihr spielt die letzten drei Stiche aus. Wer zuletzt zieht, nimmt die aufgedeckte Trumpfkarte."
    ]
  ],
  "related": [
    "briscola-rules",
    "briscola-strategy"
  ]
};

export default article;
