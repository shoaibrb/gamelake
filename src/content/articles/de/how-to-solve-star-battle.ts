import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-solve-star-battle",
  "slug": "star-battle-loesen",
  "game": "starbattle",
  "title": "Star Battle lösen: Regeln und 5 Techniken",
  "seoTitle": "Star Battle lösen: Regeln und Tipps mit Bildern | GameLake",
  "description": "Star-Battle-Regeln und die fünf Techniken, mit denen du jedes Rätsel löst: Einzelfelder, Berührung, Quetsche und Linientrick, mit Bildern.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Um Star Battle zu lösen, setzt du **einen Stern in jede Zeile, jede Spalte und jedes farbige Gebiet**, und zwar so, dass sich zwei Sterne **nie berühren**, auch nicht an einer Ecke. Fang mit dem **kleinsten Gebiet** an, markiere jedes Feld, das ein Stern ausschließt, mit einem Punkt, und such Gruppen mit **nur noch einem freien Feld**. Wenn das nicht mehr weiterhilft, such ein Feld, das **jedes freie Feld eines Gebiets blockieren würde**, und setz dort einen Punkt.",
  "sections": [
    {
      "heading": "Die Regeln",
      "blocks": [
        {
          "type": "p",
          "text": "Star Battle ist ein Raster, das in farbige Gebiete aufgeteilt ist. Auf den Feldern von GameLake (6×6 auf **Leicht**, 8×8 auf **Mittel**, 10×10 auf **Schwer**) setzt du je einen Stern:"
        },
        {
          "type": "ul",
          "items": [
            "in jede **Zeile**,",
            "in jede **Spalte**,",
            "in jedes **Gebiet** (jede Farbe),",
            "und keine zwei Sterne dürfen sich **berühren**, weder nebeneinander noch diagonal."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0",
              "2,2",
              "3,4",
              "4,1",
              "5,3"
            ]
          },
          "alt": "Ein gelöstes 6×6-Star-Battle-Feld in sechs Glasfarben mit je einem goldenen Stern in jeder Zeile, Spalte und jedem Gebiet; keine zwei Sterne berühren sich.",
          "caption": "Ein gelöstes 6×6-Feld: ein Stern pro Zeile, Spalte und Farbe, keine Berührung."
        },
        {
          "type": "p",
          "text": "Jedes Rätsel hat genau eine Lösung und lässt sich allein mit Logik lösen, du musst also nie raten. Tippe ein Feld einmal für einen **Punkt** (hier kein Stern), zweimal für einen **Stern**; durch Ziehen setzt du mehrere Punkte auf einmal."
        }
      ]
    },
    {
      "heading": "1. Fang mit dem kleinsten Gebiet an",
      "blocks": [
        {
          "type": "p",
          "text": "Ein Gebiet mit nur einem Feld muss den Stern bekommen. Ein Gebiet aus zwei oder drei Feldern in einer Reihe lässt kaum Auswahl. In kleinen Gebieten öffnet sich jedes Rätsel."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "ring": [
              "0,5"
            ],
            "focus": "a"
          },
          "alt": "Dasselbe Feld, nur das Ein-Feld-Gebiet oben rechts leuchtet; dieses Feld ist golden umrandet.",
          "caption": "Das Gebiet oben rechts besteht nur aus einem Feld, also kommt der Stern dorthin."
        }
      ]
    },
    {
      "heading": "2. Setz Punkte rund um jeden Stern",
      "blocks": [
        {
          "type": "p",
          "text": "Sobald ein Stern steht, setz Punkte in **seine Zeile, seine Spalte, sein Gebiet und die acht Felder um ihn herum**. Hier passieren die meisten Fehler, also mach es jedes Mal: Erst die Punkte lassen den nächsten Stern sichtbar werden."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,4",
              "1,5",
              "2,5",
              "3,5",
              "4,5",
              "5,5"
            ]
          },
          "alt": "Ein Stern in der oberen rechten Ecke mit Punkten in der ganzen obersten Zeile, der ganzen rechten Spalte und den Feldern neben dem Stern.",
          "caption": "Ein Stern schließt seine Zeile, seine Spalte und seine Nachbarfelder aus."
        }
      ]
    },
    {
      "heading": "3. Such nach Einzelfeldern",
      "blocks": [
        {
          "type": "p",
          "text": "Prüf nach den Punkten jede Zeile, jede Spalte und jedes Gebiet: Hat eines **noch keinen Stern und nur noch ein freies Feld**, kommt der Stern dorthin. Auf leichten Feldern besteht das Rätsel größtenteils aus Punkten und Einzelfeldern, eins nach dem anderen."
        }
      ]
    },
    {
      "heading": "4. Die Quetsche: Felder, die jede Möglichkeit blockiert",
      "blocks": [
        {
          "type": "p",
          "text": "Wenn **jedes freie Feld** eines Gebiets (oder einer Zeile oder Spalte) **dasselbe Feld außerhalb berührt**, kann dieses Feld kein Stern sein: Egal, welches Feld den Stern bekommt, er würde es berühren. Setz einen Punkt."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,1",
              "1,2",
              "1,3",
              "1,4",
              "1,5",
              "2,0",
              "2,1",
              "2,5",
              "3,0",
              "3,5",
              "4,0",
              "4,5",
              "5,0",
              "5,5"
            ],
            "ring": [
              "4,2"
            ],
            "lines": [
              "c1"
            ]
          },
          "alt": "In der zweiten Spalte sind in der unteren Hälfte noch drei Felder frei; das Feld rechts daneben in der fünften Zeile ist golden umrandet, weil alle drei es berühren.",
          "caption": "Spalte 2 hat drei freie Felder, und alle berühren das umrandete Feld, also bekommt es einen Punkt."
        },
        {
          "type": "tip",
          "text": "Quetschen kommen am häufigsten neben langen, schmalen Gebieten und bei den letzten freien Feldern einer Zeile vor: Prüf diese zuerst."
        }
      ]
    },
    {
      "heading": "5. Der Linientrick: k Gebiete in k Zeilen",
      "blocks": [
        {
          "type": "p",
          "text": "Passen zwei Gebiete komplett in dieselben **zwei Zeilen**, gehören die Sterne dieser beiden Zeilen zu ihnen. Jedes andere Feld in diesen Zeilen bekommt also einen Punkt. Dasselbe klappt mit drei Gebieten in drei Zeilen und mit Spalten."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbaaaaa",
              "bbbbbada",
              "cbbeeadd",
              "eeeeeeed",
              "ffeeeeeh",
              "gfffeeeh",
              "ggfffffh",
              "gggfffhh"
            ],
            "stars": [
              "2,0"
            ],
            "dots": [
              "0,0",
              "0,3",
              "0,7",
              "1,0",
              "1,1",
              "1,7",
              "2,1",
              "2,2",
              "2,3",
              "2,4",
              "2,5",
              "2,6",
              "2,7",
              "3,0",
              "3,1",
              "3,6",
              "4,0",
              "4,6",
              "5,0",
              "6,0",
              "6,2",
              "7,0"
            ],
            "ring": [
              "1,6"
            ],
            "focus": "ab",
            "lines": [
              "r0",
              "r1"
            ]
          },
          "alt": "Ein 8×8-Feld, in dem zwei Gebiete nur in den obersten zwei Zeilen liegen; diese Zeilen leuchten, und ein Feld eines anderen Gebiets in der zweiten Zeile ist umrandet.",
          "caption": "Die Gebiete a und b reichen nur in die obersten zwei Zeilen, also ist das umrandete Feld eines anderen Gebiets ein Punkt."
        },
        {
          "type": "p",
          "text": "Mit dieser Technik öffnest du die meisten Felder auf **Mittel** und **Schwer**. Zähl die freien Zeilen der Gebiete am Rand; passt die Zahl, bekommt der Rest Punkte."
        }
      ]
    },
    {
      "heading": "Festgefahren? Nimm „Zeig's mir“",
      "blocks": [
        {
          "type": "p",
          "text": "In [Star Battle](/de/spiele/star-battle/) zeigt dir Hops den nächsten logischen Schritt: Tippe auf **„Zeig's mir“**, und die Felder leuchten samt Begründung auf (Einzelfeld, Quetsche oder Linientrick). Jeden Tag gibt es ein neues **Tagesrätsel**."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie viele Sterne kommen in Star Battle in jede Zeile?",
      "Auf den GameLake-Feldern ein Stern pro Zeile, pro Spalte und pro Gebiet. Größere Wettbewerbsfelder (10×10 und mehr) haben oft zwei Sterne pro Zeile, Spalte und Gebiet, bei gleichen Regeln."
    ],
    [
      "Dürfen sich Sterne diagonal berühren?",
      "Nein. Zwei Sterne dürfen in keiner Richtung nebeneinander stehen, auch nicht diagonal."
    ],
    [
      "Muss man jemals raten?",
      "Nein. Jedes Rätsel hat eine Lösung, die du allein mit Logik erreichst: Einzelfelder, Punkte um Sterne, Quetschen und der Linientrick."
    ],
    [
      "Welche Star-Battle-Größe ist die schwerste?",
      "Bei GameLake ist Schwer ein 10×10-Feld mit zehn Gebieten. Größere Felder brauchen den Linientrick mit drei oder vier Gebieten gleichzeitig."
    ]
  ],
  "related": [
    "logic-puzzles-for-adults",
    "how-to-solve-nonograms",
    "sudoku-when-stuck"
  ]
};

export default article;
