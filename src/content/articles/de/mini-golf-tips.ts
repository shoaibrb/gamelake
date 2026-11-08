import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "minigolf-tipps",
  game: "minigolf",
  title: "Minigolf Tipps und Tricks: So spielst du besser",
  seoTitle: "Minigolf Tipps und Tricks: So spielst du besser | GameLake",
  description:
    "Minigolf-Tipps für weniger Schläge: Tempo kontrollieren, über Bande spielen, Hänge lesen, Windmühlen abpassen, Extras klug nutzen, sicher am Wasser.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "Um beim Minigolf besser zu werden, kontrollierst du vor allem das **Tempo**: Ein Ball, der sanft heranrollt, fällt hinein, ein schneller erwischt den Lochrand und rollt vorbei. Nutze die **Banden** für Bandenschläge (der Ball verlässt die Bande ungefähr im selben Winkel, in dem er sie trifft), lies **Hänge**, bevor du schlägst, pass **Windmühlen** und rutschende Stämme ab und spiel **sicher**, weg vom Wasser. Zwei Schläge sind immer besser als ein Platscher.",
  sections: [
    {
      heading: "1. Erst das Tempo, dann die Richtung",
      blocks: [
        {
          type: "p",
          text: "Die meisten Schläge gehen durchs Tempo verloren, nicht durch die Richtung. Das Loch fängt nur einen Ball, der langsam rollt, und je langsamer er ist, desto mehr vom Loch kann er nutzen: Ein sanfter Putt, der etwas danebenliegt, kann noch hineinkullern, während ein schneller, genau mittiger den Rand erwischt und weiterrollt.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 82 }] },
              alt: "Bahn 1 des Seerosensees von oben: eine gerade grüne Bahn mit cremefarbener Bande über blauem Wasser, der Abschlag unten und das Loch mit roter Fahne nahe am oberen Ende. Eine limettengrüne gepunktete Linie läuft vom Abschlag geradeaus ins Loch.",
              caption: "Sanft herangerollt: Der Ball fällt.",
            },
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 92, tone: "bad" }] },
              alt: "Dieselbe Bahn. Eine orange gepunktete Linie läuft geradeaus übers Loch und endet dahinter nahe der oberen Bande, wo ein oranger Ring den Ball markiert.",
              caption: "Etwas fester auf derselben Linie: Er erwischt den Lochrand und rollt vorbei.",
            },
          ],
        },
        {
          type: "p",
          text: "Ziel so, dass der Ball bei einem Fehlschlag ein paar Balllängen hinter dem Loch liegen bleibt. Dann bleibt selbst nach dem Fehlschlag ein leichter Stupser. Das nennt man **Lag-Putt**, und so vermeiden gute Spieler drei Putts. Auf Leicht zeigt die lange gepunktete Hilfslinie, wohin der Ball rollt; auf Mittel ist sie kurz, und auf Schwer schätzt du selbst, also übe das Gefühl fürs Ziehen früh.",
        },
      ],
    },
    {
      heading: "2. Spiel über die Bande",
      blocks: [
        {
          type: "p",
          text: "Wenn das Loch hinter einer Kurve oder hinter etwas versteckt liegt, versuch nicht, dich durchzuquetschen. Nutze die Bande wie einen Spiegel: Der Ball prallt ungefähr im selben Winkel ab, in dem er ankommt. Such dir die Stelle an der Bande, die den Ball zum Loch schickt, ziel dorthin und lass die Bande die Kurve machen.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 15, shots: [{ angle: 74, power: 64 }] },
          alt: "Bahn 15 des Seerosensees von oben: Eine schmale Bahn vom Abschlag öffnet sich zu einem breiten, runden Grün; Winkelpfeile zeigen Hänge, die in eine Mulde mit dem Loch hinabführen, rechts liegt ein Sandfleck. Eine limettengrüne gepunktete Linie startet nach rechts, streift die rechte Bande kurz bevor die Bahn breiter wird, und biegt zurück ins Loch.",
          caption:
            "Bahn 15, Das Tal: Ziel auf die rechte Seite. Der Ball streift die rechte Bande kurz bevor die Bahn breiter wird, und der Hang in die Mulde trägt ihn ins Loch.",
        },
        {
          type: "tip",
          text: "Jeder Abpraller kostet den Ball etwas Tempo, darum braucht ein Bandenschlag etwas mehr Kraft als ein gerader Putt über dieselbe Strecke. Prallpfosten sind anders: Sie schleudern den Ball mit extra Tempo weg. Putte also nur dann in ihre Nähe, wenn du sie nutzen willst.",
        },
      ],
    },
    {
      heading: "3. Lies den Hang, bevor du schlägst",
      blocks: [
        {
          type: "p",
          text: "Hügel ziehen den Ball die ganze Zeit bergab, solange er auf ihnen rollt, und am Seerosensee bleibt ein Ball nie am Hang liegen: Hält er auf halber Höhe an, rollt er zurück. Bergauf brauchst du mehr Kraft, als du denkst, bergab viel weniger. Ein Hügel kostet bergauf Tempo und gibt es bergab zurück, also schätz die Stärke für den ganzen Weg, nicht nur für den ersten Anstieg.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 5,
            shots: [
              { angle: 90, power: 82 },
              { angle: 90, power: 60, tone: "bad" },
            ],
          },
          alt: "Bahn 5 des Seerosensees von oben: eine gerade Bahn mit einer Kuppe in der Mitte, markiert mit Winkelpfeilen, die auf beiden Seiten bergauf zeigen. Eine limettengrüne gepunktete Linie läuft vom Abschlag über die Kuppe ins Loch oben. Eine orange gepunktete Linie auf derselben Linie endet mit einem Ring am Fuß der Kuppe, kurz vor dem ersten Hang.",
          caption:
            "Bahn 5, Kleiner Hügel. Der grüne Putt hat genug Tempo, um über die Kuppe zu kommen und zu fallen. Der orange ist zu schwach: Er klettert, bleibt stehen und rollt ganz zurück nach unten.",
        },
        {
          type: "p",
          text: "Turbofelder (die orangen Felder mit Pfeilen) schieben den Ball in Pfeilrichtung, und auf Bahn 10 tragen sie ihn hinauf zu einem erhöhten Grün. Die nassen Planken auf Bahn 14, Rutschiger Steg, bremsen den Ball kaum: Putte viel sanfter, als es aussieht. Und Sand stoppt den Ball sehr schnell, such dir also eine Linie drum herum.",
        },
      ],
    },
    {
      heading: "4. Pass Windmühlen und rutschende Stämme ab",
      blocks: [
        {
          type: "p",
          text: "Die Flügel einer Windmühle schwingen vor die Lücke und stoßen den Ball zurück, wenn sie im Weg sind, sobald er ankommt. Putte nicht, sobald du bereit bist: Schau den Flügeln eine Runde zu und putte so, dass der Ball die Lücke erreicht, während die Flügel oben sind. Denk dran, dass der Ball einen Moment braucht, bis er dort ist. Du puttest also, bevor die Lücke aufgeht, nicht wenn sie aufgeht.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 126, shots: [{ angle: 90, power: 92, tick: 0 }] },
              alt: "Bahn 7 des Seerosensees von oben: eine gerade Bahn mit dem roten Körper einer Windmühle quer in der Mitte und einer offenen Lücke in deren Mitte. Eine limettengrüne gepunktete Linie läuft vom Abschlag geradeaus durch die Lücke ins Loch.",
              caption: "Richtig abgepasst: Die Flügel sind oben, wenn der Ball die Lücke erreicht, und er rollt weiter ins Loch.",
            },
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 277, shots: [{ angle: 90, power: 92, tick: 150, tone: "bad" }] },
              alt: "Dieselbe Windmühle, jetzt mit einem weißen Flügel quer vor der Lücke. Eine orange gepunktete Linie läuft vom Abschlag hoch bis zum Flügel und wieder die Bahn hinunter und endet in einem orangen Ring etwa ein Drittel der Strecke hinauf.",
              caption: "Derselbe Putt, gut eine Sekunde später: Ein Flügel ist unten, als er ankommt, und stößt ihn zurück.",
            },
          ],
        },
        {
          type: "p",
          text: "Bahn 13, Zwillingsmühlen, hat zwei Windmühlen, die versetzt drehen: Komm sauber durch die erste und pass dann die zweite von dort ab, wo der Ball liegt. Auf Bahn 16, Rollende Stämme, rutschen zwei Stämme quer über die Bahn: Schau einem zu, wie er hin und zurück fährt, und putte so, dass der Ball die Stelle passiert, kurz nachdem der Stamm weggerutscht ist. Zurückgestoßen zu werden kostet keine Strafe, nur den Schlag.",
        },
      ],
    },
    {
      heading: "5. Spiel am Wasser auf Sicherheit",
      blocks: [
        {
          type: "p",
          text: "Ein Teich kostet dich den Putt und einen Strafschlag, und du spielst noch einmal von derselben Stelle. Wenn die Linie zum Loch nah an einem Teich vorbeiführt, ist es meist besser, auf die sichere Seite des Grüns zu spielen und zwei zu brauchen, als alles auf einen zu setzen. Auf schmalen Brücken geht es um die Richtung, also nimm dir einen Moment, um den Zug gerade auszurichten, bevor du loslässt.",
        },
      ],
    },
    {
      heading: "6. Setz deine Extras im richtigen Moment ein",
      blocks: [
        {
          type: "p",
          text: "Roll durch eine ?-Kiste, um ein Extra zu bekommen. Deine Tasche fasst drei, also nutz sie, statt sie ewig aufzuheben. Tippe ein Extra an, um es für den nächsten Putt einzuschalten.",
        },
        {
          type: "ul",
          items: [
            "**Geisterball:** rollt einen Putt lang durch Prallpfosten, Mühlen und Stämme. Heb ihn dir für die Zwillingsmühlen, die Rollenden Stämme oder die Windmühle auf der letzten Bahn auf, dort nimmt er dir das Abpassen komplett ab.",
            "**Magnetloch:** Das Loch zieht den Ball von weiter weg an. Am besten bei langen Putts, die du sonst nur in die Nähe legen würdest.",
            "**Klebeball:** Hänge bewegen ihn nicht, und er bleibt früher liegen. Nutz ihn im Tal oder auf dem Langen Weg, wo ein zu weiter Ball wieder hinunterrollt.",
            "**Mulligan:** Spiel deinen letzten Putt noch einmal. Heb ihn für den Putt auf, der im Wasser gelandet oder viel zu weit gerollt ist.",
          ],
        },
      ],
    },
    {
      heading: "7. Schau, bevor du puttest",
      blocks: [
        {
          type: "p",
          text: "Jede Bahn beginnt mit einem Blick über die ganze Bahn: Nutz diese Sekunden, um Teiche, Hänge und die beste Linie zu entdecken. Zieh dann irgendwo abseits deines Balls, um die Kamera zu drehen, und zoome mit zwei Fingern oder dem Mausrad an eine enge Lücke heran. Mit 🔭 schaust du voraus, mit ⟲ kommst du zurück zu deinem Ball. Eine Kurve von der Seite zu sehen, zeigt dir oft einen Bandenschlag, den du hinter dem Ball nicht siehst.",
        },
      ],
    },
    {
      heading: "8. Ein Ass vorbereiten",
      blocks: [
        {
          type: "ul",
          items: [
            "**Such dir die Bahnen aus.** Asse sind auf kurzen, geraden Bahnen wie Erster Putt, Plankenbrücke und Kleiner Hügel realistisch. Auf Bahnen mit Teichen oder Windmühlen spielst du auf Par.",
            "**Erst die Linie finden,** dann die Stärke. Stell dir vor, wie der Ball kurz hinter dem Loch liegen bleibt.",
            "**Nutz die Banden.** Ein einziger Bandenschlag kann aus einer Zwei eine Eins machen, wie im Tal.",
            "**Wiederhol, was geklappt hat.** Der Seerosensee ist bei jedem Spiel gleich, also merk dir den Putt, der letztes Mal drin war.",
          ],
        },
      ],
    },
    {
      heading: "9. Üben mit Zeig's mir",
      blocks: [
        {
          type: "p",
          text: "Drück in [Minigolf](/de/spiele/minigolf-spielen/) auf GameLake auf **Zeig's mir**, und Hops, die Schildkröte, plant einen Putt mit der echten Spielphysik, zeichnet die Linie auf den Platz und sagt dir, warum sie klappt: zum Beispiel, dass der Hügel bergauf Tempo kostet und es bergab zurückgibt, oder wann du putten musst, damit der Ball die Mühle bei offener Lücke erreicht. Tippe auf **Hops' Schlag nehmen**, um ihn zu spielen, schau zu, was passiert, und versuch den nächsten selbst. Eine Runde, in der Zeig's mir geholfen hat, zählt als Training und deshalb nicht für deinen Rekord.",
        },
        {
          type: "p",
          text: "Fang auf Leicht an, wo eine lange gepunktete Hilfslinie zeigt, wohin jeder Putt rollt, steig dann auf Mittel und Schwer um und probier den Modus Täglich, um dein Ergebnis mit allen anderen zu vergleichen. Neu im Spiel? Fang mit den [Minigolf-Regeln](/de/ratgeber/minigolf-regeln/) an.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist das Geheimnis beim Minigolf?",
      "Tempokontrolle. Ein langsam rollender Ball fällt auch dann, wenn er etwas danebenliegt, während ein schneller den Lochrand erwischt und vorbeirollt. Ziel darauf, knapp hinter dem Loch liegen zu bleiben, und nutze die Banden für Bandenschläge.",
    ],
    [
      "Wie spielt man beim Minigolf über die Bande?",
      "Stell dir die Bande als Spiegel vor: Der Ball prallt ungefähr im selben Winkel ab, in dem er ankommt. Ziel auf die Stelle der Bande, die den Ball zum Loch schickt, und gib für jeden Abpraller etwas mehr Kraft.",
    ],
    [
      "Wie schafft man beim Minigolf ein Ass?",
      "Such dir kurze Bahnen mit freier Linie oder einem einfachen Bandenschlag aus, finde zuerst die Linie und putte dann gerade so fest, dass der Ball kurz hinter dem Loch liegen bleiben würde.",
    ],
    [
      "Wie kommt man an der Windmühle vorbei?",
      "Schau den Flügeln eine Runde zu und putte so, dass der Ball die Lücke erreicht, während die Flügel oben sind. Der Ball braucht einen Moment bis dorthin, also putte kurz bevor die Lücke aufgeht. Auf GameLake stößt ein Flügel den Ball nur zurück, ohne Strafe, und ein Geisterball rollt einfach hindurch.",
    ],
    [
      "Sollte man beim Minigolf fest schlagen?",
      "Meistens nicht. Feste Putts helfen bergauf, aus dem Sand oder bei langen Bandenschlägen, aber ein zu schneller Ball rollt am Loch vorbei und kann ins Wasser gehen.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
