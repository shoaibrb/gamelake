import type { TranslatedArticle } from "../types";

const mobility = [
  "........",
  "........",
  "....P...",
  "..PPP...",
  "..PPPGGG",
  "..G.PGG.",
  "...GPG..",
  "...P....",
];

const xBefore = [
  "........",
  "........",
  "..PPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const xAfter = [
  "........",
  ".G......",
  "..GPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-win-at-reversi",
  slug: "reversi-strategie",
  game: "reversi",
  title: "Reversi Strategie: Ecken, Ränder und Beweglichkeit",
  seoTitle: "Reversi Strategie: So gewinnst du mit Ecken | GameLake",
  description:
    "Reversi Strategie, die funktioniert: Ecken nehmen, X- und C-Felder meiden, wenige Steine drehen, damit dem Gegner Züge fehlen, und Parität im Endspiel.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um bei Reversi zu gewinnen, denkst du an **Ecken und Züge, nicht an die Zahl der Steine**. Steine in der Ecke können nie umgedreht werden, also nimm die Ecken und halte dich von den Feldern neben einer leeren Ecke fern (den **X- und C-Feldern**), die sie deinem Gegner schenken. Dreh im Mittelspiel wenige Steine um und lass deinem Gegner so wenige Züge wie möglich; nur die Zählung ganz am Ende zählt.",
  sections: [
    {
      heading: "Die Regeln kurz zusammengefasst",
      blocks: [
        {
          type: "p",
          text: "Reversi (auch unter dem Markennamen Othello verkauft) wird auf einem 8×8-Brett gespielt, das mit vier Steinen in der Mitte beginnt, zwei von jeder Farbe. Auf GameLake spielst du die grünen Seerosenblätter und fängst an; Hops spielt die rosa Lotusblüten.",
        },
        {
          type: "ul",
          items: [
            "Ein Zug muss mindestens eine gerade Reihe gegnerischer Steine (waagerecht, senkrecht oder diagonal) zwischen dem neuen Stein und einem deiner Steine **einschließen**. Jeder eingeschlossene Stein dreht sich auf deine Farbe.",
            "Hast du keinen erlaubten Zug, **passt** du und dein Gegner ist nochmal dran.",
            "Das Spiel endet, wenn keiner mehr ziehen kann, meistens wenn das Brett voll ist. Wer die meisten Steine hat, gewinnt; bei Gleichstand ist es unentschieden.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "Die Startstellung bei Reversi: rosa Steine auf d4 und e5, grüne Steine auf e4 und d5. Punkte markieren die vier erlaubten ersten Züge von Grün: d3, c4, f5 und e6.",
          caption:
            "Der Start. Grün hat vier erste Züge (Punkte), und jeder dreht genau einen Stein um.",
        },
      ],
    },
    {
      heading: "Warum die Zahl der Steine täuscht",
      blocks: [
        {
          type: "p",
          text: "Anfänger drehen so viele Steine um, wie sie können. Das fühlt sich nach Gewinnen an, aber Steine wechseln die ganze Partie über die Seite, und ein großer Zug gibt deinem Gegner meistens mehr Ziele und mehr Züge. Entschieden wird eine Partie eigentlich dadurch, wem zuerst die **guten Züge** ausgehen. Starke Spieler haben oft die meiste Zeit weniger Steine als ihr Gegner und gewinnen die Schlusszählung trotzdem deutlich.",
        },
        {
          type: "p",
          text: "Frag dich also statt „Wie viele Steine dreht dieser Zug um?“ vor jedem Zug zwei Dinge: Verschenkt er eine Ecke, und wie viele Antworten lässt er meinem Gegner?",
        },
      ],
    },
    {
      heading: "Ecken: die Felder, die nie umgedreht werden",
      blocks: [
        {
          type: "p",
          text: "Ein Stein kann nur umgedreht werden, wenn er in einer Reihe zwischen zwei gegnerischen Steinen eingeschlossen ist. Hinter einem Eckstein liegt in keiner Richtung ein Feld, also kann er **nie** umgedreht werden. Noch besser: Von einer Ecke aus baust du entlang der beiden angrenzenden Ränder eine Reihe sicherer Steine auf. Nimm eine Ecke, wann immer du kannst, und plane deine Züge so, dass dein Gegner gezwungen ist, dir eine zu überlassen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
            ],
            good: ["a1", "h1", "a8", "h8"],
            bad: ["b2", "g2", "b7", "g7"],
            labels: {
              a1: "★",
              h1: "★",
              a8: "★",
              h8: "★",
              b2: "X",
              g2: "X",
              b7: "X",
              g7: "X",
              b1: "C",
              a2: "C",
              g1: "C",
              h2: "C",
              a7: "C",
              b8: "C",
              h7: "C",
              g8: "C",
            },
          },
          alt: "Ein leeres Reversi-Brett. Die vier Ecken sind grün umrandet und mit Sternen markiert. Die Felder diagonal neben jeder Ecke (b2, g2, b7, g7) sind mit X markiert und orange umrandet. Die Randfelder direkt neben jeder Ecke sind mit C markiert.",
          caption:
            "Ecken (★) sind die besten Felder auf dem Brett. X-Felder liegen diagonal neben einer Ecke, C-Felder direkt daneben am Rand.",
        },
      ],
    },
    {
      heading: "X-Felder und C-Felder: Verschenk keine Ecken",
      blocks: [
        {
          type: "p",
          text: "Die **X-Felder** (b2, g2, b7 und g7) sind die gefährlichsten Felder auf dem Brett, solange ihre Ecke leer ist. Setzt du dort einen Stein, bekommt dein Gegner oft eine Reihe von der Ecke direkt hindurch. Die **C-Felder** (die Randfelder direkt neben einer Ecke, wie b1 und a2) bergen dasselbe Risiko entlang des Randes, nur etwas seltener.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "reversi", rows: xBefore, bad: ["b2"] },
              alt: "Eine Reversi-Stellung. Die Ecke a1 ist leer. Grün könnte auf b2 setzen, das X-Feld, und damit den rosa Stein auf c3 umdrehen.",
              caption: "Grün ist am Zug. b2 dreht c3 um und sieht harmlos aus …",
            },
            {
              diagram: {
                kind: "reversi",
                rows: xAfter,
                good: ["a1"],
                flips: ["b2", "c3", "d4"],
              },
              alt: "Dieselbe Stellung, nachdem Grün b2 gespielt hat. Jetzt kann Rosa in die Ecke a1 setzen und die grünen Steine auf b2, c3 und d4 entlang der Diagonale bis zu ihrem Stein auf e5 umdrehen.",
              caption:
                "… aber jetzt nimmt Rosa die Ecke a1 und dreht b2, c3 und d4 zurück.",
            },
          ],
        },
        {
          type: "p",
          text: "Ist eine Ecke erst einmal besetzt, sind ihre X- und C-Felder nicht mehr gefährlich und oft sogar gute Felder zum Auffüllen. Spät in der Partie kann auch ein C-Feld in Ordnung sein, wenn dein Gegner es nicht nutzen kann, um die Ecke zu erreichen. Im Zweifel prüf: Kann er nach meinem Zug in die Ecke setzen?",
        },
      ],
    },
    {
      heading: "Beweglichkeit: weniger drehen, weniger Antworten lassen",
      blocks: [
        {
          type: "p",
          text: "**Beweglichkeit** (Mobilität) ist die Zahl deiner erlaubten Züge. Hat dein Gegner nur noch einen oder zwei Züge, muss er vielleicht einen Zug spielen, den er hasst, etwa ein X-Feld. Du schränkst seine Beweglichkeit mit **ruhigen Zügen** ein: Zügen, die wenige Steine umdrehen, am besten solchen, die von anderen Steinen umgeben sind statt an leere Felder zu grenzen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: mobility,
            dots: ["b3", "c3", "d3", "f3", "b5", "d6"],
            good: ["d6"],
            bad: ["c3"],
          },
          alt: "Eine Reversi-Stellung im Mittelspiel, Grün ist am Zug und hat sechs markierte erlaubte Züge. c3 ist orange umrandet und d6 grün.",
          caption:
            "Grün ist am Zug. c3 dreht 4 Steine um, lässt Rosa aber 15 Antworten. d6 dreht nur 1 um und lässt Rosa nur 6.",
        },
        {
          type: "p",
          text: "Steine, die an leere Felder grenzen, heißen **Grenzsteine**. Jeder deiner Grenzsteine ist ein möglicher Ansatzpunkt für den nächsten Zug deines Gegners. Halte deine Steine also in einer kompakten Gruppe mit wenigen leeren Feldern daneben und überlass deinem Gegner die langen, offenen Mauern.",
        },
      ],
    },
    {
      heading: "Ränder: nützlich, aber nicht automatisch sicher",
      blocks: [
        {
          type: "p",
          text: "Randsteine können nur entlang des Randes umgedreht werden und sind deshalb schwerer anzugreifen als Steine in der Mitte. Aber ein Randstein mit leeren Feldern auf beiden Seiten kann eingeschlossen werden, und wer früh einen Rand besetzt, verliert oft Beweglichkeit. Ein guter Randzug ist einer, den dein Gegner nicht sofort von der anderen Seite angreifen kann und der keinen Weg zu einer Ecke öffnet.",
        },
      ],
    },
    {
      heading: "Parität und das Endspiel",
      blocks: [
        {
          type: "p",
          text: "Gegen Ende zerfällt das Brett in kleine Inseln aus leeren Feldern. Wer den **letzten Zug in einer Insel** macht, dreht Steine um, die nicht mehr zurückgedreht werden können, also willst du Inseln selbst abschließen. Diese Idee heißt **Parität**: Passt keiner der Spieler, bekommt der Spieler, der als Zweiter zieht, den allerletzten Zug der Partie. Allgemein lohnt es sich, auf den Zug deines Gegners in derselben Insel zu antworten und Inseln mit ungerader Felderzahl übrig zu lassen, in denen du zuletzt ziehen kannst.",
        },
        {
          type: "ol",
          items: [
            "Zähl die leeren Felder in jeder Insel, bevor du entscheidest, wo du spielst.",
            "Bevorzuge Züge, die deinem Gegner in einer Insel keinen guten Zug oder gar keinen Zug lassen. Muss er passen, bekommst du einen Extrazug.",
            "Bei etwa zehn freien Feldern hörst du auf, an Strategie zu denken, und zählst: Welcher Zug bringt dir am Ende die meisten Steine?",
          ],
        },
      ],
    },
    {
      heading: "Üben auf GameLake",
      blocks: [
        {
          type: "p",
          text: "Spiel gegen Hops auf **Leicht**, **Mittel** oder **Schwer**, oder gegen einen Freund am selben Bildschirm. Auf Leicht schaut Hops nur einen Zug voraus und verschenkt oft Ecken, dort kannst du gut üben, sie zu nehmen. Auf Mittel schaut er zwei Züge voraus, auf Schwer fünf, und die letzten zehn Felder spielt er perfekt.",
        },
        {
          type: "p",
          text: "Tippe jederzeit auf **Zeig's mir** für einen Tipp. Hops umrandet einen starken Zug und nennt den einfachsten Grund dafür: eine Ecke nehmen, eine Ecke blockieren, ein Feld neben einer leeren Ecke meiden (oranger Ring), dir weniger Antworten lassen oder, gegen Ende, den genauen Vorsprung, den er ausgerechnet hat.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie bei Reversi?",
      "Nimm die Ecken, meide die Felder neben leeren Ecken und lass deinem Gegner wenige Züge, indem du im Mittelspiel wenige Steine umdrehst. Zähl die Steine erst am Ende.",
    ],
    [
      "Ist es gut, bei Reversi viele Steine umzudrehen?",
      "Vor dem Endspiel meistens nicht. Große Züge geben deinem Gegner mehr Züge und mehr Ziele. Ruhige Züge, die einen oder zwei Steine umdrehen, sind oft stärker.",
    ],
    [
      "Was sind X-Felder und C-Felder?",
      "X-Felder (b2, g2, b7, g7) liegen diagonal neben einer Ecke, C-Felder direkt neben einer Ecke am Rand. Solange die Ecke leer ist, kann dein Gegner sie oft nehmen, wenn du dort setzt.",
    ],
    [
      "Wer fängt bei Reversi an?",
      "Traditionell beginnt die dunkle Seite. Auf GameLake fangen die grünen Seerosenblätter (du) an.",
    ],
    [
      "Kann Reversi unentschieden enden?",
      "Ja. Haben beide Spieler gleich viele Steine, wenn keiner mehr ziehen kann, endet die Partie unentschieden.",
    ],
    [
      "Wer hat Reversi erfunden?",
      "Reversi stammt aus dem England der 1880er-Jahre. Zwei Engländer, Lewis Waterman und John W. Mollett, behaupteten beide, es 1883 erfunden zu haben.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "how-to-win-checkers",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
