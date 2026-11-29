import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-checkers",
  slug: "dame-strategie",
  game: "checkers",
  title: "Dame gewinnen: Strategie und Tipps für Anfänger",
  seoTitle: "Dame Strategie: So gewinnst du öfter | GameLake",
  description:
    "Gewinn öfter bei Dame: Mitte kontrollieren, Grundreihe halten, Steine decken und die Schlagpflicht für zwei gegen einen nutzen. Und: Ist Dame gelöst?",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um bei Dame zu gewinnen, **kontrollierst du die Mitte**, **hältst deine Grundreihe** so lange wie möglich besetzt, damit dein Gegner keine Dame bekommt, und **ziehst deine Steine paarweise**, damit keiner übersprungen werden kann. Dann nutzt du die Schlagpflicht: Biete einen Stein an, den dein Gegner nehmen **muss**, damit du zwei zurückschlagen kannst. Hol dir früh eine Dame und tausche, wenn du vorn liegst. Gegen perfektes Spiel kann niemand einen Sieg erzwingen: Dame wurde 2007 gelöst und endet remis.",
  sections: [
    {
      heading: "1. Kontrolliere die Mitte",
      blocks: [
        {
          type: "p",
          text: "Steine in der Mitte des Bretts haben zwei Züge nach vorn und können sich in beide Richtungen gegenseitig stützen. Steine am Rand haben nur einen Zug. Lenk deine Steine am Anfang zu den mittleren Feldern und versuch zu verhindern, dass dein Gegner sich dort festsetzt. Eine starke Mitte lässt dich bestimmen, wo gekämpft wird.",
        },
        {
          type: "p",
          text: "Der Rand hat trotzdem seinen Nutzen: Ein Stein am Brettrand **kann nicht übersprungen werden**, weil dahinter kein Feld zum Landen liegt. Randsteine sind also sichere Trittsteine, nur eben nicht sehr aktive.",
        },
      ],
    },
    {
      heading: "2. Halte deine Grundreihe",
      blocks: [
        {
          type: "p",
          text: "Deine Grundreihe ist die Reihe, in der dein Gegner Dame wird. Solange deine Steine dort stehen, können seine Steine nicht auf diesen Feldern landen und gekrönt werden. Anfänger ziehen oft zuerst mit den hinteren Steinen, weil sie am weitesten vom Geschehen weg sind; genau das ist verkehrt.",
        },
        {
          type: "p",
          text: "Du musst nicht alle vier für immer stehen lassen. Viele Spieler halten zwei Steine in der Grundreihe bis spät in die Partie und entwickeln den Rest. Wenn du sie dann doch ziehst, achte darauf, dass die gegnerischen Steine noch weit weg sind.",
        },
      ],
    },
    {
      heading: "3. Deck deine Steine",
      blocks: [
        {
          type: "p",
          text: "Ein Stein kann nur übersprungen werden, wenn das Feld **schräg hinter ihm** (aus Sicht des Angreifers) frei ist. Zieh also in Paaren und Dreiecken: Ein Stein mit einem Partner direkt dahinter ist von dieser Seite sicher. Prüf vor jedem Zug das Feld, das du verlässt: Öffnet es einem gegnerischen Sprung ein Landefeld?",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "..w.....",
                  "...g....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,2", "5,4"]],
                captures: ["4,3"],
              },
              alt: "Ein schwarzer Stein mit einem leeren Feld dahinter. Ein Elfenbeinstein springt schräg über ihn und schlägt ihn.",
              caption:
                "Ungedeckt: Das Feld hinter dem schwarzen Stein ist frei, also kann Elfenbein ihn überspringen.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "..w.....",
                  "...g....",
                  "....g...",
                  "........",
                  "........",
                ],
                highlight: ["5,4"],
              },
              alt: "Derselbe schwarze Stein, jetzt mit einem zweiten schwarzen Stein auf dem Feld schräg dahinter, sodass der Elfenbeinstein nirgends landen kann.",
              caption:
                "Gedeckt: Ein zweiter Stein besetzt das Landefeld, der Sprung ist unmöglich.",
            },
          ],
        },
      ],
    },
    {
      heading: "4. Nutze die Schlagpflicht: zwei gegen einen",
      blocks: [
        {
          type: "p",
          text: "Weil Schlagen Pflicht ist, kannst du **den Zug deines Gegners für ihn auswählen**. Biete einen Stein so an, dass der Schlag seinen Stein auf ein Feld zieht, das du überspringen kannst, am besten mit einem Doppelsprung. Damespieler nennen das einen **Schuss** (oder eine Kombination), und so werden die meisten Partien unter Anfängern gewonnen und verloren.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  ".w......",
                  "..w.....",
                  "........",
                  "..w.w...",
                  "........",
                  "..g.g...",
                  ".....g..",
                  "......g.",
                ],
                paths: [["5,4", "4,3"]],
                highlight: ["5,4"],
              },
              alt: "Schwarz zieht einen Stein in die Lücke zwischen zwei Elfenbeinsteinen, wo einer von ihnen ihn überspringen muss.",
              caption:
                "Schritt 1: Schwarz zieht absichtlich nach vorn. Der einzige erlaubte Zug für Elfenbein ist, ihn zu schlagen.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  ".w......",
                  "..w.....",
                  "........",
                  "....w...",
                  "........",
                  "..g.w...",
                  ".....g..",
                  "......g.",
                ],
                paths: [["6,5", "4,3", "2,5"]],
                captures: ["5,4", "3,4"],
              },
              alt: "Nach dem erzwungenen Sprung von Elfenbein ist sein Stein direkt vor einem schwarzen Stein gelandet. Schwarz macht einen Doppelsprung und schlägt zwei Elfenbeinsteine.",
              caption:
                "Schritt 2: Elfenbein musste direkt vor dem hinteren schwarzen Stein landen, und Schwarz springt doppelt. Einen Stein gegeben, zwei genommen.",
            },
          ],
        },
        {
          type: "p",
          text: "Die Kehrseite: Frag dich vor jedem Zug, **welchen Sprung zwinge ich mir im nächsten Zug selbst auf?** Dein Gegner kann dieselben Fallen stellen. Erlaubt ihm ein Zug, dir einen Stein anzubieten, der deinen Stein an eine schlechte Stelle lockt, wähl einen anderen Zug.",
        },
      ],
    },
    {
      heading: "5. Hol dir eine Dame und setz sie ein",
      blocks: [
        {
          type: "p",
          text: "Eine Dame zieht in beide Richtungen, sie kann Steine also von hinten angreifen, wo sie sich nicht wehren können, und sich zurückziehen, wenn sie in Gefahr ist. Such dir einen freien Weg zur letzten Reihe, sobald sich das Brett öffnet, und wenn du eine Dame hast, bring sie sofort zurück ins Spiel, statt sie in der Ecke stehen zu lassen.",
        },
      ],
    },
    {
      heading: "6. Tausche, wenn du vorn liegst",
      blocks: [
        {
          type: "p",
          text: "Hast du einen Stein mehr, tausche Stein gegen Stein. 4 gegen 3 ist ein viel größerer Vorteil als 12 gegen 11, und mit weniger Steinen auf dem Brett kann dein Gegner schwerer einen Schuss vorbereiten. Liegst du hinten, mach es umgekehrt: Lass Steine auf dem Brett und such nach Taktik.",
        },
      ],
    },
    {
      heading: "7. Kenne die Doppelecke im Endspiel",
      blocks: [
        {
          type: "p",
          text: "Jeder Spieler hat rechts eine **Doppelecke**: zwei Spielfelder nebeneinander direkt an der Ecke. Eine einzelne Dame, die sich dort versteckt, kann zwischen den beiden Feldern hin- und herpendeln und ist deshalb schwer einzufangen. Liegst du hinten, flüchte in eine Doppelecke; liegst du vorn, halte die gegnerische Dame davon fern und treib sie in eine einfache Ecke (das einzelne dunkle Feld in der linken Ecke jedes Spielers) oder an den Rand.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "........",
              "........",
              "........",
              ".....G..",
              "..G.....",
              ".......W",
              "........",
            ],
            highlight: ["7,6", "6,7", "0,1", "1,0"],
          },
          alt: "Ein Damebrett mit zwei schwarzen Damen und einer Elfenbeindame. Die zwei Feldpaare in der Ecke unten rechts und oben links sind markiert; die Elfenbeindame steht im Paar unten rechts.",
          caption:
            "Die beiden Doppelecken sind markiert. Die einzelne Dame von Elfenbein ist in eine geflüchtet, wo sie zwischen zwei Feldern hin- und herziehen kann.",
        },
      ],
    },
    {
      heading: "Ist Dame gelöst?",
      blocks: [
        {
          type: "p",
          text: "Ja. 2007 veröffentlichte ein Team der University of Alberta unter der Leitung von **Jonathan Schaeffer** in der Fachzeitschrift Science den Beweis, dass die klassische 8×8-Dame bei perfektem Spiel beider Seiten **remis** endet. Ihr Programm **Chinook** ist unschlagbar: Mehr als ein Remis ist gegen es nicht drin. Das Team begann das Projekt 1989 und ließ jahrelang Berechnungen auf Dutzenden Computern laufen; das Spiel hat rund 500 Trillionen (5 × 10²⁰) mögliche Stellungen, wobei der Beweis nur einen kleinen Bruchteil davon durchsuchen musste.",
        },
        {
          type: "p",
          text: "Chinook hatte schon Geschichte geschrieben: 1994 wurde es als erstes Computerprogramm in irgendeinem Spiel Weltmeister gegen Menschen, nachdem sein Match gegen Marion Tinsley, der weithin als bester Damespieler aller Zeiten gilt, endete, weil Tinsley krankheitsbedingt aufgab.",
        },
        {
          type: "p",
          text: "Was das für dich heißt: Es gibt keine geheime Zugfolge, die immer gewinnt. Menschen machen aber Fehler, und mit den Ideen oben machst du weniger davon als dein Gegner.",
        },
      ],
    },
    {
      heading: "Typische Anfängerfehler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Die Grundreihe früh räumen,** sodass die andere Seite leicht Damen bekommt.",
            "**Einzelne Steine mit freien Feldern dahinter stehen lassen.**",
            "**Die Schlagpflicht vergessen** und in einen Schuss zwei gegen einen laufen.",
            "**Einen Stein allein nach vorn hetzen.** Er wird meist umzingelt und geschlagen.",
            "**Tauschen, wenn man hinten liegt,** wodurch der Rückstand nur mehr zählt.",
          ],
        },
        {
          type: "p",
          text: "Übe diese Ideen auf GameLake gegen Hops. Auf Leicht patzt er oft, auf Mittel seltener, und auf Schwer rechnet er viele Züge voraus und patzt nicht. Festgefahren? **Zeig's mir** markiert einen guten Zug und sagt dir, warum: ein sicherer Sprung, ein Tausch oder ein Grund, deine Grundreihe zu halten. Neu im Spiel? Fang mit den [Dame Spielregeln](/de/ratgeber/dame-spielregeln/) an.",
        },
      ],
    },
  ],
  faq: [
    [
      "Ist Dame ein gelöstes Spiel?",
      "Ja. Das Team von Jonathan Schaeffer an der University of Alberta hat 2007 bewiesen, dass die klassische 8×8-Dame remis endet, wenn beide Spieler perfekt spielen. Ihr Programm Chinook kann nicht verlieren.",
    ],
    [
      "Wer hat Dame gelöst?",
      "Ein Team der University of Alberta unter Jonathan Schaeffer mit dem Programm Chinook. Das Ergebnis erschien 2007 in der Fachzeitschrift Science.",
    ],
    [
      "Gibt es einen Trick, um bei Dame immer zu gewinnen?",
      "Nein. Bei perfektem Spiel endet Dame remis, keine Strategie gewinnt also jedes Mal. Die Mitte kontrollieren, die Grundreihe halten und Schüsse zwei gegen einen vorbereiten gewinnt aber die meisten Partien gegen Menschen.",
    ],
    [
      "Ist es besser, bei Dame anzufangen oder als Zweiter zu ziehen?",
      "Bei perfektem Spiel ist es egal, weil die Partie remis endet. In lockeren Partien zählen gute Vorbereitung und wenige Fehler viel mehr als die Frage, wer anfängt.",
    ],
    [
      "Was ist ein Schuss bei Dame?",
      "Ein Zug, der absichtlich einen Stein hergibt und den Gegner zum Schlagen zwingt, damit du zurückspringen und mehr Steine nehmen kannst, meist zwei gegen einen.",
    ],
    [
      "Soll ich bei Dame meine Grundreihe ziehen?",
      "Halte zumindest einen Teil davon so lange wie möglich. Steine in deiner Grundreihe verhindern, dass dein Gegner Damen bekommt.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "checkers-rules-jumps-kings",
    "how-to-win-connect-4",
  ],
};

export default article;
