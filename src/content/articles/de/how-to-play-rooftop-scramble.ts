import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-rooftop-scramble",
  "slug": "rooftop-scramble-anleitung",
  "game": "rooftop",
  "title": "Rooftop Scramble Anleitung: Steuerung und Moves im Parkour-Spiel",
  "seoTitle": "Rooftop Scramble Anleitung: Steuerung | GameLake",
  "description": "So spielst du Rooftop Scramble, ein kostenloses Parkour-Spiel: Spur wechseln, springen, rutschen, an Ecken abbiegen und Power-ups nutzen. Mit Bildern.",
  "answer": "In [Rooftop Scramble](/de/spiele/rooftop-scramble/) **wischst du nach links oder rechts, um die Spur zu wechseln, nach oben zum Springen und nach unten zum Rutschen** (am Computer Pfeiltasten oder WASD). Jedes Dach endet an einer Ecke: **Wisch beim Anlauf in Richtung der Kurve**. Spring über Absperrungen und Lücken, rutsch unter Stangen und Wäscheleinen durch, lauf um Kisten herum und bleib vor dem Taubenschwarm. Wer zuletzt noch läuft, gewinnt.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Die Grundlagen: drei Spuren und ein Schwarm im Nacken",
      "blocks": [
        {
          "type": "p",
          "text": "[Rooftop Scramble](/de/spiele/rooftop-scramble/) ist Parkour-Spiel und Endless Runner in einem: Bis zu 8 Läufer rennen gleichzeitig über die Dächer der Stadt, und es gibt keine Ziellinie. Ein Taubenschwarm jagt das Ende des Felds und wird im Lauf der Runde schneller; wen er einholt, der ist raus. Wer (bei Duos: welches Team) zuletzt noch läuft, gewinnt."
        },
        {
          "type": "ul",
          "items": [
            "**Drei Spuren.** Jedes Dach hat eine linke, mittlere und rechte Spur. Die meisten Hindernisse sperren ein oder zwei davon, ein Weg ist also immer frei.",
            "**Ecken.** Jedes Dach endet an einer Ecke nach links oder rechts. Dort musst du abbiegen, sonst läufst du gegen die Wand.",
            "**Münzen und Kisten.** Mit Münzen kaufst du unter Looks Hoodies, Schuhe und Spuren. Eine gelbe Kiste gibt dir ein Power-up."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "low",
                "lane": -1,
                "d": 10
              },
              {
                "k": "block",
                "lane": 1,
                "d": 13
              },
              {
                "k": "high",
                "lane": 0,
                "d": 19
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 24
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 26
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 28
              },
              {
                "k": "box",
                "lane": 0,
                "d": 31
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 4,
                "tone": "you",
                "label": "Du"
              }
            ],
            "path": [
              [
                0,
                6
              ],
              [
                0,
                36
              ]
            ],
            "tags": [
              {
                "lane": -1,
                "d": 6.5,
                "text": "Absperrung überspringen"
              },
              {
                "lane": 1,
                "d": 9.5,
                "text": "Um die Kisten herum"
              },
              {
                "lane": 0,
                "d": 22,
                "text": "Unter der Stange rutschen"
              },
              {
                "lane": 0,
                "d": 35,
                "text": "Power-up-Kiste"
              }
            ]
          },
          "alt": "Ein Dach von oben mit drei Spuren: links eine gestreifte Absperrung, rechts Kisten, in der Mitte eine Stange, rechts Münzen und in der Mitte eine Power-up-Kiste. Dein Läufer ist unten auf der mittleren Spur.",
          "caption": "Lies das Dach vor dir: über die gestreifte Absperrung springen, um die Kisten herum, unter der gelben Stange durchrutschen."
        }
      ]
    },
    {
      "heading": "2. Steuerung: springen, rutschen oder Spur wechseln",
      "blocks": [
        {
          "type": "p",
          "text": "Am Handy spielst du mit Wischen: links und rechts wechseln die Spur, hoch springt, runter rutscht (und holt dich in der Luft schnell nach unten). Am Computer nimmst du ← → oder A D zum Bewegen, ↑, W oder Leertaste zum Springen und ↓, S oder Umschalt zum Rutschen. Jedes Hindernis verlangt einen dieser Moves:"
        },
        {
          "type": "table",
          "head": [
            "Was auf dem Dach ist",
            "Was du tust"
          ],
          "rows": [
            [
              "Gestreifte Absperrung (niedrig)",
              "Springen"
            ],
            [
              "Gelbe Stange, Wäscheleine oder die drehende Werbetafel",
              "Drunter durchrutschen"
            ],
            [
              "Kisten, Klimageräte oder ein Fassstapel",
              "Spur wechseln (ein normaler Sprung ist zu niedrig; nur der Doppelsprung kommt drüber)"
            ],
            [
              "Rollendes Fass oder ein Turbinenarm",
              "Drüberspringen oder die Spur wechseln"
            ],
            [
              "Lücke zwischen Dächern",
              "Springen, oder Brett bzw. Seilrutsche nutzen (unten)"
            ],
            [
              "Dachluke oder Dampfauslass",
              "Drüberspringen (der Dampf kommt im Takt, du kannst auch auf die Pause warten)"
            ],
            [
              "Glasdach",
              "Drüberrutschen gibt Tempo; wer drüberläuft, rutscht aus"
            ]
          ]
        },
        {
          "type": "tip",
          "text": "Zu früh gesprungen? Das Spiel merkt sich den Druck einen Moment und springt, sobald du landest. Zwei schnelle Tipper bringen dich so über eine Reihe von Absperrungen."
        }
      ]
    },
    {
      "heading": "3. Abbiegen an Ecken",
      "blocks": [
        {
          "type": "p",
          "text": "Jedes Dach endet an einer quadratischen Ecke, das nächste Dach geht nach links oder rechts weg. Wisch (oder drück) beim Anlauf in Richtung der Kurve. Zählt die Kurve, wird der Pfeil auf dem Bildschirm grün mit einem ✓. Ein Wisch direkt an der Ecke lässt dich sofort abbiegen; ein früherer wartet bis zur Ecke. Du kommst auf derselben Spur aus der Ecke, auf der du hineingelaufen bist: links bleibt links, Mitte bleibt Mitte, rechts bleibt rechts."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 30,
            "turn": "R",
            "window": 18,
            "runners": [
              {
                "lane": -1,
                "d": 5,
                "tone": "you",
                "label": "Du"
              }
            ],
            "path": [
              [
                -1,
                7
              ],
              [
                -1,
                35.900000000000006
              ],
              [
                2.7,
                35.900000000000006
              ]
            ],
            "tags": [
              {
                "lane": 0,
                "d": 21,
                "text": "Hier nach rechts wischen"
              },
              {
                "lane": 0,
                "d": 9,
                "text": "Spurwechsel geht noch"
              }
            ]
          },
          "alt": "Ein Dach, das an einer Ecke nach rechts endet. Die letzten 18 Meter vor der Ecke sind schattiert. Dein Läufer ist auf der linken Spur; eine gestrichelte Linie führt bis zur Ecke und biegt rechts ab, weiter auf der linken Spur des nächsten Dachs.",
          "caption": "Wisch irgendwo im schattierten Anlauf in Richtung Kurve. Deine Spur behältst du durch die Ecke."
        },
        {
          "type": "ul",
          "items": [
            "**Beim Anlauf kannst du noch die Spur wechseln.** Ein Wisch in Richtung Kurve bringt dich eine Spur weiter und zählt zugleich als Kurve. Auf der Spur auf der Kurvenseite zählt er nur als Kurve.",
            "**Verpasst?** Du läufst am Ende der Ecke gegen die Wand, fällst hin und stehst richtig herum wieder auf, verlierst aber Zeit, und der Schwarm kommt näher."
          ]
        }
      ]
    },
    {
      "heading": "4. Lücken, Bretter, Seilrutschen und Regenrohre",
      "blocks": [
        {
          "type": "p",
          "text": "Zwischen den Dächern liegen Lücken, über die du springst. Manche haben auf einer Spur ein **Brett**: einfach drüberlaufen, kein Sprung nötig. Breite Lücken haben **Seilrutschen** über den beiden äußeren Spuren: Lauf auf eine davon und du sausst hinüber; die Mitte hat kein Seil, dort fällst du. Ist das Dach drüben höher, lauf auf die Wand zu, dann packst du das Regenrohr und kletterst hoch. Fällst du in eine Lücke, kletterst du direkt dahinter wieder hoch, aber langsamer."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "gap",
                "d": 13,
                "len": 5
              },
              {
                "k": "plank",
                "lane": 1,
                "d": 13,
                "len": 5
              },
              {
                "k": "gap",
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": -1,
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": 1,
                "d": 30,
                "len": 6
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "jump": true
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 5,
                "text": "Über die Lücke springen"
              },
              {
                "lane": 1,
                "d": 20,
                "text": "Brett: einfach laufen"
              },
              {
                "lane": 0,
                "d": 37,
                "text": "Seilrutschen außen"
              }
            ]
          },
          "alt": "Zwei Lücken auf einem Dach. Die erste hat ein Brett auf der rechten Spur, und dein Läufer springt in der Mitte darüber. Die zweite, breitere hat Seilrutschen über der linken und rechten Spur.",
          "caption": "Spring über Lücken oder nimm das Brett. Bei breiten Lücken nimm eine Außenspur für die Seilrutsche."
        }
      ]
    },
    {
      "heading": "5. Power-ups, Schubser und Spielen mit Freunden",
      "blocks": [
        {
          "type": "p",
          "text": "Lauf durch eine gelbe Kiste, um ein Power-up zu bekommen. Drück E (oder tipp auf seinen Knopf), um es zu nutzen, oder R, um es jemand anderem zu geben."
        },
        {
          "type": "ul",
          "items": [
            "**Speed-Boost, Blasenschild, Doppelsprung:** ein Tempostoß, ein Schild, der einen Treffer für dich abfängt, und ein zweiter Sprung in der Luft, der dich über Dinge bringt, an denen andere scheitern.",
            "**Klebegranate, Eisbahn:** lässt du hinter dir fallen, damit Verfolger stolpern.",
            "**Brottüte, Wasserbombe:** wirfst du auf jemanden vor dir. Ein roter Ring zeigt, wo sie landen, das Ziel kann also die Spur wechseln.",
            "**Schubsen (Q):** bringt den Läufer neben dir oder direkt vor dir aus dem Gleichgewicht. Drückt er rechtzeitig Q, kontert er, und du fällst."
          ]
        },
        {
          "type": "p",
          "text": "Für ein Rennen mit Freunden tippst du auf **Mit Freunden spielen** und teilst die Einladung. Alle tippen auf einen Platz (bei Duos sind nebeneinanderliegende Plätze ein Team), und der Gastgeber startet; Hops besetzt die freien Plätze. Bereit? [Spiel Rooftop Scramble](/de/spiele/rooftop-scramble/) oder lies die [Tipps für Parkour-Rennen](/de/ratgeber/parkour-rennen-tipps/), um zu gewinnen."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie biegt man in Rooftop Scramble ab?",
      "Wisch (oder drück die Pfeiltaste) beim Anlauf auf eine Ecke in Richtung Kurve. Der Pfeil wird grün, wenn die Kurve zählt, und du kommst auf derselben Spur heraus, auf der du hineingelaufen bist."
    ],
    [
      "Wie kommt man über Kisten und Fässer?",
      "Gar nicht per Sprung: Ein normaler Sprung ist zu niedrig. Wechsle die Spur oder nutz das Power-up Doppelsprung, dessen zweiter Sprung hoch genug geht."
    ],
    [
      "Was passiert, wenn man in eine Lücke fällt?",
      "Du kletterst direkt hinter der Lücke wieder hoch, verlierst aber Zeit, und der Taubenschwarm kommt näher. Mit Blasenschild prallst du stattdessen wieder heraus."
    ],
    [
      "Kann man Rooftop Scramble mit der Tastatur spielen?",
      "Ja. ← → oder A D zum Bewegen und Abbiegen, ↑, W oder Leertaste zum Springen, ↓, S oder Umschalt zum Rutschen, Q zum Schubsen, E für ein Power-up und R zum Weitergeben."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "dinosaur-game-high-score-tips",
    "how-to-drift"
  ]
};

export default article;
