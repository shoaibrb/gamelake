import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-2048",
  slug: "2048-tipps",
  game: "2048",
  title: "2048 Tipps: So gewinnst du mit der Ecken-Strategie",
  seoTitle: "2048 Tipps: Gewinnen mit der Ecken-Strategie | GameLake",
  description:
    "2048 gewinnen mit der Ecken-Strategie: größte Kachel in eine Ecke, eine Schlangenkette am Rand bauen, den Zug meiden, der sie ruiniert, und schnell retten.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um 2048 zu gewinnen, hältst du deine größte Kachel in **einer Ecke** und baust eine Kette aus immer kleineren Kacheln, die sich von ihr aus am Rand entlangschlängelt. Wisch meistens in die **zwei Richtungen**, die zu dieser Ecke drücken, nimm eine dritte nur, wenn es sein muss, und meide die vierte, denn sie zieht deine große Kachel heraus. Halte die Randreihe voll, damit sie nicht rutschen kann.",
  sections: [
    {
      heading: "Warum die Ecken-Strategie funktioniert",
      blocks: [
        {
          type: "p",
          text: "Jeder Zug bringt eine neue 2 oder 4 aufs Feld, und nur gleiche Kacheln können verschmelzen. Große Kacheln sind das Problem: Bis sie einen Partner finden, dauert es lange, und solange sie warten, nehmen sie Platz weg. Stehen sie in der Mitte, teilen sie das Feld in kleine Taschen, in denen neue Kacheln feststecken.",
        },
        {
          type: "p",
          text: "Stell die größte Kachel in eine Ecke, dann berührt sie nur zwei Nachbarn. Reih die nächstgrößeren Kacheln der Größe nach daneben auf, und jedes Verschmelzen füttert die Kette: Eine neue 64 verschmilzt mit der 64 am Ende der Reihe, diese 128 mit der 128 daneben und so weiter, bis alles in die Ecke rollt. Der Rest des Felds bleibt frei für kleine Kacheln.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 0, 0, 0],
              [2, 0, 0, 2],
              [4, 8, 16, 32],
              [512, 256, 128, 64],
            ],
            chain: [
              "1,0",
              "2,0",
              "2,1",
              "2,2",
              "2,3",
              "3,3",
              "3,2",
              "3,1",
              "3,0",
            ],
            good: ["3,0"],
          },
          alt: "Ein 4×4-Feld. Die untere Reihe zeigt von links nach rechts 512, 256, 128, 64. Die Reihe darüber 4, 8, 16, 32. Über der 4 steht eine 2. Eine Linie läuft von der 2 durch die 4, nach rechts bis zur 32, hinunter zur 64 und die untere Reihe entlang nach links zur 512 in der Ecke unten links, die umrandet ist.",
          caption:
            "Ein gesundes Feld: Die 512 steht in der Ecke, und die Kacheln schlängeln sich von ihr weg, jede halb so groß wie die davor.",
        },
      ],
    },
    {
      heading: "Schritt 1: Wähle eine Ecke und zwei Richtungen",
      blocks: [
        {
          type: "p",
          text: "Jede Ecke funktioniert; bleib nur die ganze Partie bei der, die du gewählt hast. Dieser Ratgeber nimmt die Ecke **unten links**, deine zwei Hauptrichtungen sind also **unten** und **links**. Jede Richtung hat jetzt eine Aufgabe:",
        },
        {
          type: "table",
          head: ["Wischen", "Wann (Ecke unten links)"],
          rows: [
            ["Runter", "Hauptzug. Hält die untere Reihe dicht."],
            ["Links", "Hauptzug. Schiebt die untere Reihe in die Ecke."],
            [
              "Rechts",
              "Nur wenn runter und links nichts bewegen, und nur, wenn die untere Reihe voll ist.",
            ],
            ["Hoch", "Letzter Ausweg. Hebt die ganze untere Reihe vom Rand."],
          ],
        },
        {
          type: "p",
          text: "Wechsle meistens zwischen runter und links. Bewegt keins von beiden etwas, brauchst du rechts. Rechts ist sicher, wenn die untere Reihe **voll ist und keine gleichen Nachbarn hat**, denn eine volle Reihe, in der nichts verschmelzen kann, rutscht nicht zur Seite. Hat die untere Reihe eine Lücke, zieht rechts deine große Kachel aus der Ecke.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [0, 0, 0, 2],
                  [0, 4, 8, 2],
                  [512, 256, 128, 64],
                ],
                swipe: "right",
                after: true,
                good: ["3,0"],
              },
              alt: "Nach dem Wischen nach rechts mit voller unterer Reihe zeigt die untere Reihe immer noch 512, 256, 128, 64. Nur die kleinen Kacheln darüber sind nach rechts gerutscht.",
              caption:
                "Volle untere Reihe: Wischen nach rechts bewegt nur die kleinen Kacheln. Die 512 bleibt, wo sie ist.",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 2],
                  [0, 0, 4, 8],
                  [2, 4, 16, 32],
                  [0, 0, 512, 256],
                ],
                swipe: "right",
                after: true,
                bad: ["3,2"],
              },
              alt: "Nach dem Wischen nach rechts mit zwei Lücken in der unteren Reihe sind 512 und 256 nach rechts gerutscht, und die Ecke unten links ist leer.",
              caption:
                "Lücken in der unteren Reihe: Dasselbe Wischen zieht die 512 aus ihrer Ecke.",
            },
          ],
        },
      ],
    },
    {
      heading: "Schritt 2: Bau die Schlangenkette",
      blocks: [
        {
          type: "p",
          text: "Füll die untere Reihe von der Ecke aus in fallender Reihenfolge: die größte, dann die Hälfte davon, dann wieder die Hälfte. Ist die untere Reihe voll, mach in der Reihe darüber weiter, aber **in umgekehrter Richtung**, damit sich die Kette wie eine Schlange zurückbiegt: Die Reihe darüber beginnt über der kleinsten Kachel unten und wird kleiner, je näher sie wieder zur Seite deiner Ecke kommt.",
        },
        {
          type: "p",
          text: "Dieses Zickzack lässt die Verschmelzungen wie eine Kaskade laufen. Bau eine Kachel, die zum Ende der Kette passt, und die ganze Reihe kann Wischen für Wischen in die Ecke zusammenfallen:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 64],
                  [512, 256, 128, 64],
                ],
                swipe: "down",
                good: ["2,3", "3,3"],
              },
              alt: "Die untere Reihe zeigt 512, 256, 128, 64, und direkt über der letzten steht eine zweite 64. Beide 64er sind umrandet.",
              caption: "Zwei 64er treffen sich am Ende der Kette. Wisch runter …",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 0],
                  [1024, 0, 0, 0],
                ],
                good: ["3,0"],
              },
              alt: "In der unteren Reihe steht jetzt eine einzelne 1024 in der Ecke.",
              caption:
                "… dann links, links, links: 128, 256 und 512 verschmelzen nacheinander zu einer 1024 (neue Kacheln weggelassen).",
            },
          ],
        },
        {
          type: "tip",
          text: "Schau vor jedem Wischen auf das **Ende** deiner Kette, nicht auf die Ecke. Die Kachel am Ende ist die, die du als Nächstes fütterst. Arbeite daran, ihren Zwilling in der Nähe zu bauen, in der Reihe darüber.",
        },
      ],
    },
    {
      heading: "Schritt 3: Züge, die du meiden solltest",
      blocks: [
        {
          type: "ul",
          items: [
            "**Die vierte Richtung.** Mit der Ecke unten links hebt hoch die ganze untere Reihe, und eine neue Kachel kann in die leere Ecke fallen. Nutz es nur, wenn es der einzige Zug ist.",
            "**Nach rechts wischen mit Lücken in der unteren Reihe.** Das schiebt die große Kachel weg (siehe Bild oben). Füll die Lücke vorher mit einem Wischen nach unten, wenn du kannst.",
            "**Verschmelzungen in der Mitte hinterherjagen.** Ein Verschmelzen, das die Kette nicht füttert, verstreut oft Kacheln und füllt den Platz, den du brauchst.",
            "**Eine kleine Kachel in der Kette stecken lassen.** Eine 2 zwischen einer 256 und einer 128 blockiert die Kaskade, bis du sie wegbekommst.",
            "**Auf Autopilot wischen.** Runter-links-runter-links im Dauerfeuer klappt eine Weile, füllt das Feld dann aber mit Kleinkram. Werd langsamer, sobald das Feld halb voll ist.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 2, 0, 0],
              [4, 0, 2, 0],
              [8, 16, 4, 32],
              [512, 256, 2, 128],
            ],
            good: ["3,0"],
            bad: ["3,2"],
          },
          alt: "Die untere Reihe zeigt 512, 256, 2, 128. Die 2 ist orange umrandet, weil sie mitten in der Kette steckt.",
          caption:
            "Eine eingesperrte 2 unterbricht die Kette. Bau sie schnell hoch (2 zu 4 zu 8 …), sonst blockiert sie jedes Verschmelzen dahinter.",
        },
      ],
    },
    {
      heading: "Schritt 4: Retten, wenn etwas schiefgeht",
      blocks: [
        {
          type: "p",
          text: "Auch gute Spieler werden manchmal zu einem schlechten Wischen gezwungen. Entscheidend ist der nächste Zug:",
        },
        {
          type: "ol",
          items: [
            "**Große Kachel aus der Ecke gezogen?** Wisch sofort zurück zur Ecke, bevor dort eine neue Kachel landet. Oft rutscht sie direkt wieder hinein.",
            "**Eine kleine Kachel in deiner Ecke gelandet?** Keine Panik. Bau diese Kachel mit den Kacheln daneben hoch, bis sie zu ihrem Nachbarn passt, oder wechsle zur Ecke nebenan, wenn die große Kachel dorthin gewandert ist. Einmal die Ecke zu wechseln ist in Ordnung; ständiges Hin und Her nicht.",
            "**Kette durch eine feststeckende Kachel unterbrochen?** Bau den Zwilling dieser Kachel in der Reihe darüber und verschmilz ihn nach unten. Repariere die Kette von dem Ende aus, das dem Problem am nächsten ist.",
            "**Feld fast voll?** Such den Zug, der die meisten Kacheln verschmilzt, auch wenn er nicht in eine deiner zwei Hauptrichtungen geht. Platz schlägt Ordnung, wenn du kurz vor dem Verlieren stehst.",
          ],
        },
        {
          type: "p",
          text: "Auf **Leicht** und **Mittel** nimmt **Zurück** auf GameLake deinen letzten Zug zurück. Nutz es, um ein Wischen rückgängig zu machen, das deine große Kachel herausgezogen hat. Schwer und Täglich haben kein Zurück, dort lohnt sich langsames Spielen.",
        },
      ],
    },
    {
      heading: "Wie lange dauert es bis 2048?",
      blocks: [
        {
          type: "p",
          text: "Jeder Zug bringt nur eine 2 oder 4 (eine 4 etwa jedes zehnte Mal), die Kacheln auf dem Feld wachsen also pro Zug um rund 2,2. Um eine 2048-Kachel zu haben, brauchst du mindestens 2.048 auf dem Feld, und das heißt **etwa 900 bis 1.000 Züge**. Deshalb schlagen Geduld und ein beständiges Muster jedes clevere Wischen.",
        },
        {
          type: "p",
          text: "Jedes Verschmelzen bringt den Wert der neuen Kachel als Punkte, eine 2048-Kachel aus lauter 2en ist also allein rund 20.000 Punkte wert. Liegst du bei etwa 20.000 Punkten, bist du nah dran.",
        },
      ],
    },
    {
      heading: "Üben auf GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modus", "Spielfeld", "Zurück"],
          rows: [
            ["Leicht", "5×5", "Ja, dein letzter Zug"],
            ["Mittel", "4×4", "Ja, dein letzter Zug"],
            ["Schwer", "4×4", "Nein"],
            ["Täglich", "4×4, gleiche neue Kacheln für alle", "Nein"],
          ],
        },
        {
          type: "p",
          text: "Fang auf Leicht an: Das 5×5-Feld hat neun Felder mehr, so übst du Ecke und Kette, ohne erdrückt zu werden. Wechsle zu Mittel, sobald du dort 2048 schaffst. Hast du 2048 gebaut, kannst du auf **Weiterspielen** tippen und mit genau derselben Methode auf 4096 zusteuern. Dir gefallen die beigen Kacheln des Originals besser? Schalte den **klassischen Look** ein.",
        },
        {
          type: "p",
          text: "Neu im Spiel? Fang mit [2048 spielen](/de/ratgeber/2048-spielen-anleitung/) an.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie für 2048?",
      "Halte deine größte Kachel in einer Ecke, reih die nächstgrößeren Kacheln in fallender Reihenfolge wie eine Schlange am Rand auf und wisch meistens in die zwei Richtungen, die zu dieser Ecke drücken.",
    ],
    [
      "Welche Ecke ist bei 2048 die beste?",
      "Keine ist besser als die anderen. Wichtig ist, eine zu wählen und dabei zu bleiben, damit du immer weißt, welche zwei Richtungen sicher sind.",
    ],
    [
      "In welche Richtung sollte man bei 2048 nie wischen?",
      "In die Richtung, die deine große Kachel von ihrem Rand wegzieht. Mit der Ecke unten links ist das hoch. Nutz sie nur, wenn kein anderer Zug möglich ist.",
    ],
    [
      "Kann man 2048 immer gewinnen?",
      "Nein. Neue Kacheln erscheinen an zufälligen Stellen, eine Partie kann also auch bei gutem Spiel schiefgehen. Die Ecken-Strategie gewinnt aber viel öfter als wahlloses Wischen.",
    ],
    [
      "Wie viele Züge braucht man für 2048?",
      "Etwa 900 bis 1.000. Jeder Zug bringt nur eine 2 oder 4, und die Kacheln auf dem Feld müssen zusammen mindestens 2.048 ergeben.",
    ],
    [
      "Kann man nach 2048 weiterspielen?",
      "Ja. Tippe auf GameLake auf Weiterspielen, nachdem die 2048-Kachel erschienen ist, und steuere mit derselben Ecke und Kette auf 4096 zu.",
    ],
  ],
  related: ["how-to-play-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
