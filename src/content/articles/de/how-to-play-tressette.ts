import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "tressette-spielen",
  "source": "how-to-play-tressette",
  "game": "tressette",
  "title": "Tressette spielen: Schritt für Schritt erklärt",
  "seoTitle": "Tressette spielen: Anleitung für Anfänger | GameLake",
  "description": "Tressette spielen Schritt für Schritt: Geben, Stiche spielen und gewinnen, vom Stapel ziehen, Farbe bedienen, Punkte zählen und mit Partner spielen.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Um Tressette zu spielen, gib jedem 10 Karten, spiel eine beliebige Karte aus und gewinne jeden Stich mit der höchsten Karte der ausgespielten Farbe.** Die Rangfolge ist 3, 2, Ass, König, Reiter, Bube, 7, 6, 5, 4, und es gibt keinen Trumpf. Zu zweit zieht der Gewinner zuerst vom Stapel nach. **Bediene Farbe, sobald der Stapel leer ist, hol die Asse und den letzten Stich und erreiche als Erster 21 Punkte.**",
  "sections": [
    {
      "heading": "1. Das Spiel vorbereiten",
      "blocks": [
        {
          "type": "p",
          "text": "Nimm das **italienische 40-Karten-Blatt** und gib jedem **10 Karten**. Zu zweit legt ihr die übrigen 20 Karten als Stapel in die Mitte; **zu viert** bildet ihr zwei Teams, Partner sitzen sich gegenüber, und das ganze Blatt wird ausgegeben."
        },
        {
          "type": "p",
          "text": "Wähl auf GameLake Leicht, Mittel oder Schwer und tipp auf Geben: [Tressette](/de/spiele/tressette/)."
        }
      ]
    },
    {
      "heading": "2. Deinen ersten Stich spielen",
      "blocks": [
        {
          "type": "p",
          "text": "Der erste Spieler spielt eine beliebige Karte aus, dann spielt reihum jeder eine. **Die höchste Karte der ausgespielten Farbe gewinnt**: Eine Drei schlägt ein Ass, und das schlägt einen König. Eine Karte einer anderen Farbe kann den Stich nie gewinnen."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "spielt aus"
              },
              {
                "code": "10s",
                "tag": "König"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "3 sticht"
              },
              {
                "code": "7d",
                "tag": "andere Farbe"
              }
            ],
            "note": "Die 3 schlägt das Ass und den König; eine Karte einer anderen Farbe sticht nie"
          },
          "alt": "Das Ass der Schwerter wird ausgespielt, dann folgen ein König, die Drei der Schwerter und eine Karte einer anderen Farbe. Die Drei der Schwerter sticht.",
          "caption": "Die höchste Karte der ausgespielten Farbe sticht."
        }
      ]
    },
    {
      "heading": "3. Nachziehen und weiterspielen",
      "blocks": [
        {
          "type": "p",
          "text": "Zu zweit zieht nach jedem Stich zuerst der Gewinner eine Karte und danach der andere, sodass ihr immer 10 Karten auf der Hand habt, bis der Stapel leer ist. Der Gewinner spielt den nächsten Stich aus."
        },
        {
          "type": "p",
          "text": "Solange noch Karten im Stapel liegen, darfst du **jede** Karte spielen, auch eine andere Farbe. Jetzt ist die Zeit, schwache Karten loszuwerden und deine besten zu behalten."
        }
      ]
    },
    {
      "heading": "4. Farbe bedienen, wenn der Stapel leer ist",
      "blocks": [
        {
          "type": "p",
          "text": "Ist der Stapel leer, musst du **Farbe bedienen**: Wird ein Kelch ausgespielt und du hast einen Kelch, musst du ihn legen. Hast du keinen, darfst du jede Karte spielen. Zu viert gibt es keinen Stapel, diese Regel gilt also schon ab dem ersten Stich."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "spielt aus"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "muss bedienen"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Ist der Stapel leer, musst du bei ausgespielten Kelchen einen Kelch legen, wenn du einen hast"
          },
          "alt": "Ein Kelch wird ausgespielt, und erlaubt sind nur die Kelche auf deiner Hand.",
          "caption": "Ohne Stapel musst du Farbe bedienen."
        }
      ]
    },
    {
      "heading": "5. Punkte zählen",
      "blocks": [
        {
          "type": "p",
          "text": "Ein **Ass zählt 1 Punkt**; **3, 2, König, Reiter und Bube zählen je ⅓**; der **letzte Stich zählt 1 Punkt**. Am Ende der Runde lässt jede Seite ihren Bruch weg, und eine Runde verteilt insgesamt 11 Punkte."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 Punkt"
              },
              {
                "code": "3s",
                "tag": "⅓"
              },
              {
                "code": "2s",
                "tag": "⅓"
              },
              {
                "code": "10s",
                "tag": "⅓"
              },
              {
                "code": "9s",
                "tag": "⅓"
              },
              {
                "code": "8s",
                "tag": "⅓"
              }
            ],
            "note": "Ass = 1 Punkt; 3, 2, König, Reiter und Bube = je ⅓; 7 bis 4 = 0"
          },
          "alt": "Das Ass mit 1 Punkt und die fünf Karten mit je einem Drittel.",
          "caption": "Zähl die Drittel, dann lass den Bruch weg."
        },
        {
          "type": "p",
          "text": "Es wird Runde um Runde gespielt, bis eine Seite **21 Punkte** erreicht (11 im kurzen Spiel)."
        }
      ]
    },
    {
      "heading": "6. Mit Partner spielen",
      "blocks": [
        {
          "type": "p",
          "text": "Zu viert gewinnt und verliert ihr als Team. Wenn dein Partner einen Stich gewinnt, kannst du **eine Karte mit Punkten dazugeben**. Eure Punkte werden am Ende der Runde zusammengezählt."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "Partner spielt aus"
              },
              {
                "code": "5c",
                "tag": "Gegner"
              },
              {
                "code": "10c",
                "ring": "lime",
                "tag": "Punkte dazugeben"
              },
              {
                "code": "2d"
              }
            ],
            "note": "Dein Partner gewinnt: Leg eine Punktekarte in seinen Stich"
          },
          "alt": "Dein Partner spielt das Ass der Kelche aus und gewinnt; du gibst den König der Kelche in seinen Stich dazu.",
          "caption": "Gib deinem Partner Punkte in seine gewonnenen Stiche."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie beginnt man eine Partie Tressette?",
      "Gib jedem 10 Karten aus dem italienischen 40-Karten-Blatt. Der erste Spieler spielt eine beliebige Karte aus und die anderen folgen reihum; die höchste Karte der ausgespielten Farbe sticht."
    ],
    [
      "Wer spielt bei Tressette den nächsten Stich aus?",
      "Der Gewinner des vorherigen Stichs. Zu zweit zieht er außerdem zuerst vom Stapel nach."
    ],
    [
      "Was passiert bei Tressette, wenn der Stapel leer ist?",
      "Du musst Farbe bedienen, wenn du kannst. Bis dahin ist zu zweit jede Karte erlaubt."
    ],
    [
      "Wie viele Spieler können Tressette spielen?",
      "Zwei, oder vier mit Partner (2 gegen 2). Regeln für drei Spieler gibt es auf GameLake nicht."
    ],
    [
      "Wie lange dauert eine Partie Tressette?",
      "Eine Runde ist in ein paar Minuten vorbei. Ein Spiel bis 21 dauert meist etwa vier Runden, das kurze Spiel bis 11 meist zwei."
    ]
  ],
  "related": [
    "tressette-rules",
    "tressette-strategy"
  ]
};

export default article;
