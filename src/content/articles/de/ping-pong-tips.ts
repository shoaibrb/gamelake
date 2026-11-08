import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "ping-pong-tips",
  slug: "tischtennis-tipps",
  game: "pingpong",
  title: "Tischtennis Tipps: So machst du mehr Punkte beim Ping Pong",
  seoTitle: "Tischtennis Tipps: Winkel, Effet und Taktik | GameLake",
  description:
    "Tischtennis-Tipps, die Punkte bringen: sichere Schlägermitte, der Rand für Gewinnschläge, Topspin und Unterschnitt, der Schmetterball und die Tour-Gegner.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "Am schnellsten machst du beim Ping Pong mehr Punkte, wenn du **den Ball zuerst auf dem Tisch hältst und erst dann den Gewinnschlag suchst**. Nimm die Schlägermitte für sichere Rückschläge und den Rand nur, wenn du den Ball weit rausspielen willst, ziel auf die Seite, die dein Gegner nicht deckt, und schieb dich nach jedem Schlag zurück in die Mitte. Misch **Topspin und Unterschnitt**, und heb dir den Schmetterball für einen Ball auf, zu dem du gut stehst.",
  sections: [
    {
      heading: "1. Spiel mit der Mitte, nutz den Rand gezielt",
      blocks: [
        {
          type: "p",
          text: "Im [Ping-Pong-Spiel von GameLake](/de/spiele/ping-pong-spiel/) zählt, wo der Ball deinen Schläger trifft. Die Mitte ist ein sicherer Rückschlag, der ruhig auf dem Tisch landet. Der Rand spielt den Ball weit raus: So machst du Punkte, aber so landen Bälle auch neben dem Tisch. Nimm die Mitte, wenn du unter Druck bist oder dich strecken musst, und den Rand, wenn du gut stehst.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            you: { x: 10 },
            rival: -45,
            shots: [{ u: 0.75, color: "lime" }],
            maxWidth: 360,
          },
          alt: "Ein Tischtennistisch von oben. Eine gepunktete Linie verlässt die rechte Kante des limettengrünen Schlägers unten, fliegt steil übers Netz, prallt von der rechten Bande ab (limettengrüner Punkt) und kommt auf der anderen Seite weit links vom orangefarbenen Schläger an.",
          caption:
            "In Klassisch, mit der Physik des Spiels nachgezeichnet: Ein Ball von der rechten Kante deines Schlägers fliegt weit raus, prallt von der Bande ab und kommt weit weg von der Mitte an.",
        },
        {
          type: "p",
          text: "Um den Rand gezielt zu nutzen, sei früh am Ball und stell dich etwas seitlich davon hin, damit er den Teil des Schlägers trifft, den du willst. Wer dem Ball im letzten Moment hinterherjagt, trifft mit dem Teil, der gerade da ist.",
        },
      ],
    },
    {
      heading: "2. Ziel weg von deinem Gegner",
      blocks: [
        {
          type: "p",
          text: "Schau vor dem Schlag auf den anderen Schläger. Ist er links, schick den Ball nach rechts, und umgekehrt. Dann muss dein Gegner die ganze Tischbreite zurücklegen, und je schneller der Ballwechsel wird, desto weniger Zeit hat er dafür.",
        },
        {
          type: "p",
          text: "In der Tour prüft dich Hoot, die Eule, darin am meisten: Sie kriegt alles zurück, also bleib geduldig und spiel den Ball von einer Seite zur anderen, bis sich eine Lücke öffnet.",
        },
      ],
    },
    {
      heading: "3. Lies den Absprung",
      blocks: [
        {
          type: "p",
          text: "Der Ball hat Höhe und springt auf deiner Seite auf, bevor du ihn triffst. Lauf also nicht dorthin, wo er gerade ist, sondern schau, wo er aufspringt und wo er zu deinem Schläger hochkommt. Zweimal Aufspringen auf deiner Seite kostet den Punkt, beweg dich also früh, statt zu warten. Topspin kommt schnell und lang, Unterschnitt bleibt kurz.",
        },
        {
          type: "tip",
          text: "Schalte **Zeig's mir** ein, und Hops zeigt, wo der Ball aufspringt, und einen leuchtenden Ring, wohin dein Schläger muss. Nach ein paar Ballwechseln liest du den Absprung selbst. Im Tab Klassisch springt der Ball nicht auf dem Tisch auf; dort achtest du stattdessen auf die Seitenbanden.",
        },
      ],
    },
    {
      heading: "4. Spiel mit Spin: Topspin, Unterschnitt und Seitenschnitt",
      blocks: [
        {
          type: "p",
          text: "Im echten Tischtennis bringt Streifen den Ball in Rotation, und die Rotation ändert, wie er fliegt und aufspringt. Im Spiel wischst du beim Schlag nach oben (oder hältst ↑ oder ziehst die Maus hoch) für **Topspin**: Der Ball wird schneller und länger. Nach unten (↓) gibt es **Unterschnitt**: langsamer und kürzer. Bewegst du den Schläger beim Schlag seitlich, gibst du **Seitenschnitt**, und der Ball fliegt eine Kurve.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            view: "side",
            shots: [
              { u: 0, top: 1, color: "pink", label: "Topspin" },
              { u: 0, top: 0, color: "cyan", label: "Flach" },
              { u: 0, top: -1, color: "lime", label: "Unterschnitt" },
            ],
            maxWidth: 440,
          },
          alt: "Eine gepunktete Linie verlässt die Mitte des limettengrünen Schlägers und biegt sich beim Überqueren des Tischs gleichmäßig nach rechts, sodass sie rechts vom orangefarbenen Schläger ankommt.",
          caption:
            "Seitenschnitt von oben (Klassisch): Ein Schlag mit der Mitte und ein schnelles Wischen nach rechts startet gerade und biegt dann ab.",
        },
        {
          type: "ul",
          items: [
            "Misch die Schläge: Ein langer Topspin und danach ein kurzer Unterschnitt zwingen deinen Gegner nach vorn und hinten, nicht nur zur Seite.",
            "Seitenschnitt wirkt am besten bei einem Ball, der gerade aussieht: Dein Gegner läuft dorthin, wohin der Ball zeigt, und er biegt weg.",
            "Gegen Pinch, die Krabbe, die jeden Ball anschneidet, bleib nicht auf der geraden Linie des Balls: Schau, wohin er dreht, und nimm ihn dort.",
          ],
        },
      ],
    },
    {
      heading: "5. Zurück in die Mitte",
      blocks: [
        {
          type: "p",
          text: "Schieb den Schläger nach jedem Schlag zurück in die Mitte deiner Seite. Von der Mitte aus erreichst du Bälle auf beide Seiten; aus einer Ecke schlägt dich ein einziger weiter Ball. Am Handy schiebst du den Daumen im Streifen unter dem Tisch, so verdeckt er nie den Ball.",
        },
      ],
    },
    {
      heading: "6. Lern deinen Gegner kennen",
      blocks: [
        {
          type: "p",
          text: "Jeder Tour-Gegner hat einen eigenen Stil, und die Gegner werden besser, je höher du kommst. Erkennst du den Stil, weißt du, was zu tun ist:",
        },
        {
          type: "table",
          head: ["Gegner", "Stil", "Was tun"],
          rows: [
            ["Pip, der Pinguin", "Von allem ein bisschen", "Aufwärmen: sichere Rückschläge und Spin üben."],
            ["Pinch, die Krabbe", "Schneidet jeden Ball an", "Schau, wohin der Ball dreht, nicht auf seine gerade Linie."],
            ["Hoot, die Eule", "Kriegt alles zurück", "Bleib geduldig und spiel weit."],
            ["Zap, der Frosch", "Schmettert hohe Bälle", "Halt deine Schläge flach."],
            ["Dash, der Fuchs (später)", "Kurze Stoppbälle", "Sei bereit für Bälle, die kurz hinter dem Netz landen."],
            ["DJ Octo (jedes 5. Match)", "Der Boss, zwei Gewinnsätze", "Teil dir die Kräfte ein: Ein verlorener Satz ist kein verlorenes Match."],
          ],
        },
      ],
    },
    {
      heading: "7. Füll die Anzeige, dann schmetter",
      blocks: [
        {
          type: "p",
          text: "Jeder Rückschlag in einem Ballwechsel füllt deine Power-Anzeige. Ist sie voll, tipp auf **SCHMETTERN** (oder drück S), und dein nächster Schlag wird ein schneller, langer Schmetterball, der kaum zurückzuspielen ist. Verschwende ihn nicht: Halt den Ballwechsel am Laufen, such dir einen Ball, zu dem du gut stehst, und spiel ihn weg von deinem Gegner.",
        },
        {
          type: "p",
          text: "Jeder Sieg in der Tour bringt 1 bis 3 Sterne: 3, wenn dein Gegner im Schnitt 3 Punkte oder weniger pro Satz macht, 2 bei 6 oder weniger. Auf der Tour-Karte kannst du jedes erreichte Match nochmal spielen, um sie zu holen. Regeln und Zählweise findest du unter [Ping Pong Regeln](/de/ratgeber/ping-pong-regeln/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie wird man schnell besser im Tischtennis?",
      "Halt den Ball mit der Schlägermitte auf dem Tisch, ziel weg von deinem Gegner, geh nach jedem Schlag zurück in die Mitte und fang an, Topspin und Unterschnitt zu mischen. Training gegen Hops auf Leicht oder Mittel bringt dir diese Gewohnheiten schnell bei.",
    ],
    [
      "Wie gibt man einem Tischtennisball Spin?",
      "Im echten Tischtennis streifst du den Ball mit dem Schläger, statt ihn flach zu treffen. Im Spiel von GameLake wischst du beim Schlag nach oben für Topspin, nach unten für Unterschnitt, und bewegst den Schläger seitlich für Seitenschnitt, der den Ball kurven lässt.",
    ],
    [
      "Wie bekommt man 3 Sterne in der Tour?",
      "Gewinn, während dein Gegner im Schnitt 3 Punkte oder weniger pro Satz macht. Hältst du ihn bei 6 oder weniger, gibt es 2 Sterne, und jeder Sieg bringt mindestens 1. Jedes erreichte Match kannst du über die Tour-Karte nochmal spielen.",
    ],
    [
      "Was ist die Schmetterball-Anzeige?",
      "Eine Power-Anzeige, die sich mit deinen Rückschlägen in einem Ballwechsel füllt. Ist sie voll, tipp auf SCHMETTERN (oder drück S), und dein nächster Schlag wird ein schneller, langer Schmetterball, der kaum zurückzuspielen ist.",
    ],
    [
      "Zählen gecoachte Spiele?",
      "Nein. Mit „Zeig's mir“ zeigt Hops, wo der Ball aufspringt und wohin dein Schläger muss, also sind diese Spiele Training und kommen nicht in die Bestenliste.",
    ],
  ],
  related: [
    "how-to-play-ping-pong",
    "ping-pong-vs-table-tennis",
    "brick-breaker-tips",
    "asteroid-game-tips",
  ],
};

export default article;
