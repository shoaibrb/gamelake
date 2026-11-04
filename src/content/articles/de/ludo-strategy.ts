import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "ludo-strategy",
  slug: "ludo-strategie",
  game: "ludo",
  title: "Ludo Strategie: So gewinnst du öfter",
  seoTitle: "Ludo Strategie: So gewinnst du öfter | GameLake",
  description:
    "Ludo Strategie mit ausgerechneten Chancen: welcher Abstand sicher ist, zwischen sicheren Feldern hüpfen, wen du schlägst und wann du läufst oder wartest.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um bei Ludo öfter zu gewinnen, behandelst du jeden Wurf als Entscheidung: **schlagen, flüchten, rauskommen oder laufen**. Halte deine Figuren **7 oder mehr Felder vor** Gegnern, wo ein Wurf sie nicht erreicht, hüpf zwischen den **sicheren Feldern**, schlag die gegnerische Figur, die am weitesten gekommen ist, und lass eine Ersatzfigur auf dem Weg, damit kein Wurf verfällt. Auf GameLake gibt es keine Blockaden, zwei Figuren auf einem Feld sind also ein größeres Ziel, keine Mauer.",
  sections: [
    {
      heading: "Ludo ist ein Spiel der Entscheidungen, nicht nur der Würfel",
      blocks: [
        {
          type: "p",
          text: "Deinen Wurf kannst du nicht wählen, aber mit zwei oder mehr Figuren draußen entscheidest du fast immer, **welche Figur zieht**. Über eine Partie sind das Dutzende Entscheidungen, und sie summieren sich. Dieser Ratgeber zeigt, wie du sie gut triffst, nach den Regeln, die GameLake spielt: eine 6 zum Rauskommen, eine 6 für einen weiteren Wurf (drei hintereinander kosten den Zug), Schlagen außerhalb der sicheren Felder, die genaue Zahl fürs Ziel und **keine Blockaden und keine Extrawürfe fürs Schlagen**. Wenn du neu im Spiel bist, fang mit den [Ludo Spielregeln](/de/ratgeber/ludo-spielregeln/) an.",
        },
        {
          type: "p",
          text: "Eine gute Reihenfolge für jeden Wurf, ungefähr so, wie Hops auf Schwer vorgeht:",
        },
        {
          type: "ol",
          items: [
            "**Schlagen**, vor allem eine gegnerische Figur, die schon weit gekommen ist.",
            "**Ins Ziel bringen**, wenn der Wurf genau passt.",
            "**Rausbringen**, wenn du eine 6 gewürfelt hast.",
            "**Flüchten**: eine Figur ziehen, die einen Wurf vor einem Gegner steht.",
            "**In Sicherheit bringen**: auf einem Stern, einem Startfeld oder in deiner Zielgeraden landen.",
            "Sonst **vorrücken**, ohne direkt vor einem Gegner stehen zu bleiben.",
          ],
        },
      ],
    },
    {
      heading: "Die Gefahrenzone in Zahlen",
      blocks: [
        {
          type: "p",
          text: "Ein Gegner kann dich nur schlagen, wenn er **genau** auf deinem Feld landet. Das Risiko lässt sich deshalb leicht aus einer Zahl ablesen: wie viele Felder hinter dir die gegnerische Figur steht.",
        },
        {
          type: "table",
          head: [
            "So weit steht der Gegner hinter dir",
            "Was er braucht",
            "Chance im nächsten Zug",
          ],
          rows: [
            ["1 bis 6 Felder", "Die genaue Zahl", "Etwa 1 zu 6 (17 %)"],
            ["7 bis 12 Felder", "Eine 6, dann den Rest", "1 zu 36 (unter 3 %)"],
            [
              "13 bis 17 Felder",
              "Zwei 6er, dann den Rest",
              "1 zu 216 (unter 0,5 %)",
            ],
            ["18 oder mehr", "Erreicht dich nicht in einem Zug", "0"],
          ],
          caption:
            "Für eine gegnerische Figur, die dich treffen will. Drei 6er hintereinander kosten den Zug, deshalb sind 18 Felder außer Reichweite. Zwei Gegner hinter dir verdoppeln das Risiko ungefähr.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 1, p: 2 },
              { seat: 0, p: 19 },
              { seat: 0, p: 22 },
            ],
            danger: { seat: 1, p: [3, 4, 5, 6, 7] },
            window: { c: 0, r: 0, w: 9, h: 8 },
          },
          alt: "Der obere linke Teil des Ludo-Bretts. Eine hellgrüne Figur steht auf dem Weg; die fünf normalen Felder vor ihr sind orange umrandet, das sechste ist ein Stern. Eine rosa Figur steht auf einem orangen Feld vier vor der hellgrünen, eine weitere rosa Figur sieben Felder davor.",
          caption:
            "Die hellgrüne Figur bedroht die orangen Felder. Die rosa Figur 4 davor wird von jeder 4 getroffen. Die rosa Figur 7 davor bräuchte eine 6 und dann eine 1. Der Stern dazwischen ist sicher.",
        },
        {
          type: "p",
          text: "Die nützlichste Gewohnheit ist also: **Schau beim Ziehen hinter das Feld, auf dem du landest.** Endet dein Zug 7 oder mehr Felder vor einem Gegner, sinkt dein Risiko von etwa 17 % auf unter 3 %. Endet er 1 bis 6 Felder davor, ist das das Gefährlichste, was du tun kannst.",
        },
        {
          type: "tip",
          text: "Gegnerische Figuren, die noch im Teich sind, zählen auch. Ihr Startfeld ist für sie sicher, die Gefahr sind also die sechs Felder **dahinter**: Ein Gegner, der eine 6 würfelt, kommt raus, würfelt nochmal und kann genau auf dir landen.",
        },
      ],
    },
    {
      heading: "Hüpf zwischen den sicheren Feldern",
      blocks: [
        {
          type: "p",
          text: "Sterne und die vier Startfelder sind für alle sicher, und verschiedene Farben dürfen sie sich teilen. Von deinem eigenen Startfeld aus gezählt liegen die sicheren Felder auf deiner Runde bei **0, 8, 13, 21, 26, 34, 39 und 47**, und ab 51 bist du in deiner Zielgeraden, wo dich niemand mehr erreicht.",
        },
        {
          type: "p",
          text: "Achte auf das Muster: Die Abstände sind **8, 5, 8, 5**. Von einem Stern bringt dich eine 5 aufs nächste Startfeld. Von einem Startfeld ist der nächste Stern 8 entfernt, was ein normaler Wurf nicht schafft. Wer ein Startfeld verlässt, steht also immer eine Strecke lang ungeschützt.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [{ seat: 0, p: 8 }],
            route: { seat: 0, from: 8, to: 13 },
            showSafe: true,
            window: { c: 0, r: 5, w: 8, h: 10 },
          },
          alt: "Die linke Seite des Ludo-Bretts, jedes sichere Feld ist grün umrandet. Eine rosa Figur steht auf einem Stern; grüne Punkte führen fünf Felder weiter zum hellgrünen Startfeld, das umrandet ist.",
          caption:
            "Sichere Felder grün umrandet. Von diesem Stern bringt eine 5 die rosa Figur direkt aufs nächste Startfeld.",
        },
        {
          type: "p",
          text: "Lässt dir ein Wurf die Wahl, ist es oft besser, eine Figur auf einem sicheren Feld landen zu lassen, als einen größeren Schritt ins Offene zu machen. Eine Figur **von** einem sicheren Feld in die Reichweite eines Gegners zu ziehen, ist meist die schlechteste Möglichkeit.",
        },
      ],
    },
    {
      heading: "Welche Figur du schlägst",
      blocks: [
        {
          type: "p",
          text: "Eine geschlagene Figur muss zurück in ihren Teich, ihr Besitzer verliert also jedes Feld, das sie gelaufen ist, und muss wieder auf eine 6 warten. Eine Figur zu schlagen, die gerade erst rausgekommen ist, kostet ihn fast nichts. Eine Figur nach 40 Feldern zu schlagen, kostet ihn fast eine ganze Runde. Wenn du wählen kannst, **schlag die, die am weitesten gelaufen ist**.",
        },
        {
          type: "p",
          text: "Zwei weitere Punkte nach den Regeln auf GameLake:",
        },
        {
          type: "ul",
          items: [
            "Schlagen bringt keinen Extrawurf, ein Schlag ist also genau so viel wert wie der Schaden, den er anrichtet. Lass keine gut stehende Figur in Gefahr zurück, nur um einen Gegner zu schlagen, der kaum gezogen ist.",
            "Nach einem Schlag kann deine Figur genau dort stehen, wo die Freunde des Gegners sie erreichen. Schau hinter das Feld, bevor du landest.",
          ],
        },
      ],
    },
    {
      heading: "Keine Blockaden: Stapel nicht im Offenen",
      blocks: [
        {
          type: "p",
          text: "Nach manchen Hausregeln bilden zwei Figuren derselben Farbe auf einem Feld eine Mauer, an der niemand vorbeikommt. **GameLake spielt ohne Blockaden**: Gegner ziehen einfach an einem Paar vorbei, und ein Gegner, der darauf landet, schickt **beide** Figuren zurück. Außerhalb der sicheren Felder ist ein Stapel also dasselbe Risiko für den doppelten Preis. Auf einem Stern oder Startfeld ist Stapeln völlig sicher.",
        },
      ],
    },
    {
      heading: "Wie viele Figuren du in Bewegung hältst",
      blocks: [
        {
          type: "p",
          text: "**Am Anfang: Figuren rausbringen.** Für jede brauchst du eine 6, und im Schnitt dauert es sechs Züge, bis eine kommt; mit 58 % Wahrscheinlichkeit vergehen drei Züge ohne 6. Mit nur einer Figur draußen muss jeder Wurf sie ziehen, sicher oder nicht. Eine 6, mit der du eine zweite Figur rausbringst, verschafft dir für den Rest der Partie Auswahl.",
        },
        {
          type: "p",
          text: "**In der Mitte: zwei oder drei im Spiel halten.** Mehr Figuren heißt mehr Möglichkeiten pro Zug, aber auch mehr Ziele. Zwei oder drei aktive Figuren sind die meiste Zeit ideal.",
        },
        {
          type: "p",
          text: "**Am Ende: eine Ersatzfigur behalten.** Eine Figur in der Zielgeraden braucht die genaue Zahl, also eine Chance von 1 zu 6 pro Zug. Warten alle deine übrigen Figuren auf genaue Zahlen, verfallen die meisten Würfe. Lass eine Figur draußen auf dem Weg, die die Würfe nutzen kann, mit denen die anderen nichts anfangen können.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ludo",
            tokens: [
              { seat: 0, p: 53 },
              { seat: 0, p: 30 },
            ],
            route: { seat: 0, from: 53, to: 56 },
            window: { c: 3, r: 5, w: 9, h: 10 },
          },
          alt: "Der untere Teil des Ludo-Bretts. Eine rosa Figur steht in der rosa Zielgeraden, grüne Punkte führen zur Mitte, drei Schritte entfernt. Eine weitere rosa Figur ist draußen auf dem Weg.",
          caption:
            "Die Figur in der Zielgeraden braucht genau eine 3 und ist sicher, während sie wartet. Die Figur auf dem Weg kann jeden anderen Wurf nutzen.",
        },
      ],
    },
    {
      heading: "Gegen Hops und seine Freunde spielen",
      blocks: [
        {
          type: "p",
          text: "Bei [Ludo auf GameLake](/de/spiele/ludo-spiel/) spielst du Rosa und startest unten links. Bei zwei Spielern startet dein Gegner in der gegenüberliegenden Ecke, eine halbe Runde (26 Felder) von deinem Startfeld entfernt. Bei drei oder vier Spielern steht hinter jedem Startfeld jemand in der Nähe, die Gefahrenregeln oben zählen also ab dem ersten Wurf.",
        },
        {
          type: "ul",
          items: [
            "Auf **Leicht** ziehen die Bots fast zufällig, lassen Figuren in Reichweite stehen und jagen dich selten.",
            "Auf **Mittel** spielen sie vernünftig, wählen aber manchmal einen schwächeren Zug.",
            "Auf **Schwer** wählen sie immer ihren besten Zug und wägen ungefähr dasselbe ab wie die Liste oben in diesem Ratgeber: Schlagen, Sicherheit und den schnellsten Weg ins Ziel.",
            "**Zeig's mir** zeigt dir in jedem Zug einen guten Zug und sagt warum, zum Beispiel weil er schlägt, aus der Gefahr flüchtet oder ein sicheres Feld erreicht.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Ludo Strategie?",
      "Bring früh Figuren raus, halte sie 7 oder mehr Felder vor Gegnern oder auf sicheren Feldern, schlag die gegnerische Figur, die am weitesten gekommen ist, und behalte für das Ende eine Ersatzfigur auf dem Weg.",
    ],
    [
      "Welcher Abstand zu einer gegnerischen Figur ist bei Ludo sicher?",
      "Ein Wurf erreicht 1 bis 6 Felder, eine Chance von etwa 1 zu 6. Bei 7 bis 12 Feldern braucht der Gegner eine 6 und dann die genaue Zahl, 1 zu 36. Ab 18 Feldern kann er dich in einem Zug nicht erreichen.",
    ],
    [
      "Soll ich eine neue Figur rausbringen oder eine ziehen, die schon draußen ist?",
      "Am Anfang meistens rausbringen: Mehr Figuren auf dem Weg heißt mehr Auswahl. Zieh lieber eine vorhandene Figur, wenn sie in Gefahr ist oder der Wurf einen Schlag erlaubt.",
    ],
    [
      "Ist es sicher, zwei Figuren auf dasselbe Feld zu stellen?",
      "Auf GameLake nicht, außer auf einem Stern oder Startfeld. Es gibt keine Blockaden, ein Gegner, der auf dem Paar landet, schickt also beide Figuren zurück.",
    ],
    [
      "Ist Ludo reine Glückssache?",
      "Die Würfel sind Glück, aber die Wahl, welche Figur zieht, ist Können. Die 1 bis 6 Felder vor Gegnern zu meiden und sichere Felder zu nutzen, macht über eine Partie einen echten Unterschied.",
    ],
  ],
  related: ["how-to-play-ludo", "dominoes-strategy", "how-to-win-checkers"],
};

export default article;
