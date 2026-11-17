import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "seesaw-game-tips",
  "slug": "wippe-spiel-tipps",
  "game": "seesaw",
  "title": "Wippe-Spiel Tipps: höher schleudern und 3 Sterne holen",
  "seoTitle": "Wippe-Spiel Tipps: höher fliegen, 3 Sterne | GameLake",
  "description": "So funktioniert das Wippe-Spiel: wo du stehst, wann du stampfst, wie dein Partner höher fliegt und wie du jedes Level mit 3 Sternen schaffst.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "In [Wippe](/de/spiele/wippe-spiel/) fliegt dein Partner so hoch, wie **deine Landung schnell ist** und wie **weit außen er steht**. Wer geschleudert wird, steht also ganz am Ende der unteren Seite, und wer springt, landet weit außen auf der oberen Seite und stampft (in der Luft nach unten), um das Brett härter zu treffen. Ein Stampfer weit weg von der Mitte schickt deinen Partner fast doppelt so hoch wie ein kleiner Hüpfer nah an der Achse. Dann tauscht die Rollen: Wer geflogen ist, schleudert jetzt.",
  "sections": [
    {
      "heading": "So schleudert die Wippe",
      "blocks": [
        {
          "type": "p",
          "text": "Jedes Brett dreht sich um eine Achse. Landet einer von euch auf dem oberen Ende, kippt das Brett bis zum anderen Anschlag, und wer auf dem Ende steht, das hochgeht, wird in die Luft geworfen. Zwei Dinge bestimmen die Höhe: wie schnell die Landung war und wie weit der Geschleuderte von der Achse entfernt steht."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "seesaw",
            "panels": [
              {
                "tilt": -1,
                "label": "1",
                "riders": [
                  {
                    "p": 0,
                    "side": "l",
                    "at": 0.85
                  },
                  {
                    "p": 1,
                    "side": "r",
                    "at": 0.85,
                    "air": 0.7
                  }
                ],
                "slam": true
              },
              {
                "tilt": 1,
                "label": "2",
                "riders": [
                  {
                    "p": 1,
                    "side": "r",
                    "at": 0.85
                  },
                  {
                    "p": 0,
                    "side": "l",
                    "at": 0.85,
                    "air": 0.1
                  }
                ],
                "arc": {
                  "side": "l",
                  "h": 1,
                  "to": 0.3
                },
                "fish": [
                  {
                    "x": 0.47,
                    "y": 0.11
                  }
                ]
              }
            ]
          },
          "alt": "Zwei Bilder einer Holzwippe auf einer Eisscholle bei Nacht. Im ersten steht der Pinguin mit rosa Schal am unteren linken Ende, und der Pinguin mit blauem Schal ist hoch über dem rechten Ende, mit einem goldenen Pfeil nach unten. Im zweiten ist das Brett gekippt: Der blaue Pinguin steht am rechten Ende, und der rosa Pinguin fliegt auf einem gestrichelten goldenen Bogen zu einem Fisch.",
          "caption": "Stell dich ans Ende und lass deinen Partner von oben stampfen: Das Brett kippt und du fliegst zum Fisch."
        },
        {
          "type": "table",
          "head": [
            "Was du machst",
            "Was passiert"
          ],
          "rows": [
            [
              "Der Geschleuderte steht ganz am Ende",
              "Höchster Flug. Nah an der Mitte kaum ein Hüpfer."
            ],
            [
              "Der Springer landet weit außen am oberen Ende",
              "Das Brett kippt ganz und schnell."
            ],
            [
              "Der Springer stampft (in der Luft nach unten)",
              "Eine viel schnellere Landung, also ein viel höherer Wurf."
            ],
            [
              "Ein Brett, auf dem niemand steht",
              "Wird langsam wieder gerade."
            ],
            [
              "Eine Kiste an einem Ende",
              "Drückt diese Seite nach unten: Nutze sie als Gegengewicht."
            ]
          ]
        }
      ]
    },
    {
      "heading": "Sieben Tipps, die Level gewinnen",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "**Redet, bevor ihr springt.** Sagt, wer schleudert und wer fliegt. Die meisten Fehlversuche sind zwei Sprünge im selben Moment.",
            "**Erst hoch, dann stampfen.** Ein Stampfer von einer hohen Kante oder nach einem Wurf trifft härter als einer aus einem kleinen Hüpfer. Nutze die höchste Stelle nahe am Brett.",
            "**Ziel mit den Füßen.** Du fliegst von deiner Position gerade hoch, mit der Neigung des Bretts. Um eine Leckerei links zu erreichen, stell dich weiter links hin.",
            "**Lenk in der Luft.** Im Flug kannst du noch nach links und rechts, also muss ein Wurf nur ungefähr passen.",
            "**Sammle auf dem Weg nach oben.** Leckereien zählen, sobald du sie berührst, also ist ein Wurf durch zwei Fische besser als zwei Würfe.",
            "**Achte auf die Landung.** Ins Meer, in die Dornen oder auf eine heiße Herdplatte zu fallen bringt dich zum Startpunkt zurück und kostet Zeit. Plane die Landung, bevor du hochgehst.",
            "**Tauscht die Rollen.** In zweiseitigen Leveln müsst ihr beide irgendwann nach oben. Nach einem Wurf wird der Geflogene zum Springer."
          ]
        },
        {
          "type": "tip",
          "text": "Neustart geht sofort (Taste R), also probiert zuerst die mutige Route. Sterne gibt es für die Zeit, und die schnellste Route ist meist die mit dem größten Stampfer."
        }
      ]
    },
    {
      "heading": "Die drei Welten",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Eisschollen**: Bretter über dem Meer zwischen treibendem Eis. Kurze Lücken, rutschiges Eis, und jeder Fehler endet mit einem Platsch. Die ersten 12 Level bringen dir Würfe und Stampfer bei.",
            "**Frühlingswiese**: Bretter auf Felsen mit einem Ende im Gras, federnde Pilze, Dornen und bewegliche Plattformen. Die Würfe werden länger und du reihst sie aneinander.",
            "**Küchenarbeitsplatte**: Bretter auf Gläsern und Töpfen, Kisten als Gegengewicht und Herdplatten, die an- und ausgehen. Die schwerste Welt: Timing ist alles."
          ]
        },
        {
          "type": "p",
          "text": "Wähle in der Levelliste für jede Welt Pinguine, Häschen oder Salz und Pfeffer: Die Figuren ändern nur das Aussehen, nie den Sprung. Mehr Spiele zu zweit in [Online-Spiele für Paare](/de/ratgeber/online-spiele-fuer-paare/) und [Gleichgewichtsspiele](/de/ratgeber/gleichgewichtsspiele/)."
        }
      ]
    },
    {
      "heading": "So holst du 3 Sterne",
      "blocks": [
        {
          "type": "p",
          "text": "Jedes Level hat eine Zielzeit. Kommt ihr nah dran, gibt es drei Sterne, etwas langsamer zwei, und jedes Ziel bringt einen. Um Sekunden zu sparen: Plant die ganze Route vor dem ersten Sprung, lasst den Wartenden schon am Ende des Bretts stehen und lasst einen großen Stampfer die Arbeit von zwei kleinen Hüpfern machen."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie schleudert man im Wippe-Spiel höher?",
      "Stell dich ganz ans Ende der unteren Seite und lass deinen Partner mit einem **Stampfer** (in der Luft nach unten drücken) weit außen auf der oberen Seite landen. Eine schnelle Landung weit weg von der Achse gibt den höchsten Wurf."
    ],
    [
      "Wie stampft man in Wippe?",
      "Drück in der Luft nach unten: S auf der linken Tastaturseite, Pfeil nach unten auf der rechten oder die Unten-Taste auf dem Handy. Du fällst viel schneller senkrecht nach unten."
    ],
    [
      "Kann man Wippe allein spielen?",
      "Nein, es ist ein Spiel für zwei: auf einer Tastatur (WASD und Pfeiltasten) oder online, jeder auf seinem Gerät."
    ],
    [
      "Wie viele Level hat Wippe?",
      "36, in drei Welten mit je 12: Eisschollen, Frühlingswiese und Küchenarbeitsplatte."
    ],
    [
      "Wie bekommt man 3 Sterne?",
      "Sei schneller als die Zielzeit des Levels. Plane zuerst die Route und nutze einen großen Stampfer statt mehrerer kleiner Hüpfer."
    ]
  ],
  "related": [
    "balance-games",
    "online-games-for-couples"
  ]
};

export default article;
