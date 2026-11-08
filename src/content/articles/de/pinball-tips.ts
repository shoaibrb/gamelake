import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "flipper-tipps",
  game: "pinball",
  title: "Flipper Tipps: So wirst du am Flipper besser",
  seoTitle: "Flipper Tipps: So wirst du am Flipper besser | GameLake",
  description: "Flipper-Tipps mit viel Wirkung: nur einen Flipper drücken, die Kugel fangen, mit dem Flipper zielen, den Multiplikator früh aufbauen und Multiball nutzen.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer: "Um am Flipper besser zu werden, **hör auf, beide Flipper gleichzeitig zu drücken**, **fang die Kugel** auf einem hochgehaltenen Flipper, damit du zielen kannst, und lerne, **an welcher Stelle des Flippers** du die Kugel treffen musst, um sie dorthin zu schicken, wo du willst. Dann spiel nach den Regeln: **Bau den Multiplikator früh auf** bei jeder Kugel, nutz den Ball Save für riskante Schüsse und heb dir deine besten Treffer für **Multiball** auf, wo die Jackpots warten.",
  sections: [
    {
      heading: "1. Einen Flipper drücken, nicht beide",
      blocks: [
        {
          type: "p",
          text: "Die häufigste Anfängergewohnheit: jedes Mal beide Tasten drücken, wenn die Kugel herunterkommt. Wer beide hebt, hebt grundlos den Flipper auf der anderen Seite und öffnet eine Lücke, durch die die Kugel rutschen kann. Schau, auf welcher Seite die Kugel kommt, und drück nur diesen Flipper.",
        },
        {
          type: "p",
          text: "Außerdem: Schlag nicht nach der Kugel, sobald sie unten auftaucht. Eine Kugel, die eine Innenbahn herunterrollt oder von einer Schleuder abprallt, kommt oft langsam bei dir an. Warte auf sie.",
        },
      ],
    },
    {
      heading: "2. Kugel fangen, dann zielen",
      blocks: [
        {
          type: "p",
          text: "Ein hochgehaltener Flipper ist ein Regalbrett. Hältst du einen Flipper oben, während die Kugel darauf fällt, rollt sie den Flipper hinunter und bleibt in der Ecke liegen, wo er auf die Innenbahn trifft. Das nennt man **Cradle** (die Kugel wiegen), und es ist die nützlichste Fähigkeit beim Flippern: Liegt die Kugel still, kannst du durchatmen, schauen, was leuchtet, und deinen Schuss wählen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: [
              "up",
              "down",
            ],
            balls: [
              { x: 155, y: 898 },
            ],
            shots: [
              {
                pts: [
                  [89, 700],
                  [89, 845],
                  [120, 863],
                  [146, 882],
                ],
              },
            ],
            labels: [
              "inlanes",
            ],
          },
          alt: "Der untere Teil des Flippertischs. Eine gepunktete limettengrüne Linie folgt der Kugel die linke Innenbahn hinunter auf den hochgehaltenen linken Flipper, wo sie in der Ecke zwischen Flipper und Innenbahn liegen bleibt.",
          caption: "Halt den Flipper oben, wenn die Kugel kommt: Sie rollt in die Ecke und bleibt liegen.",
        },
        {
          type: "tip",
          text: "Drück unter dem Tisch auf **Zeig's mir**, und Hops zielt mit dir: Er kreist den nächsten lohnenden Schuss ein, setzt einen limettengrünen Punkt auf den Flipper, wo die Kugel sein sollte, und zeigt im richtigen Moment **JETZT!**. Der Tisch läuft dabei auch etwas langsamer. Angeleitete Spiele sind Übung, deshalb zählen sie nicht für den Rekord.",
        },
        {
          type: "p",
          text: "Um aus der gefangenen Kugel zu schießen, lass die Taste los: Der Flipper senkt sich, die Kugel rollt los, und du schlägst wieder zu, wenn sie die gewünschte Stelle erreicht (siehe nächster Tipp). Das Timing braucht ein paar Versuche, also üb auf Leicht.",
        },
      ],
    },
    {
      heading: "3. Wo die Kugel auf dem Flipper liegt, entscheidet, wohin sie fliegt",
      blocks: [
        {
          type: "p",
          text: "Ein Flipper schickt nicht jede Kugel an dieselbe Stelle. Auf dem GameLake-Tisch fliegt eine Kugel vom linken Flipper:",
        },
        {
          type: "ul",
          items: [
            "**Vom Ansatz bis zur Mitte:** fast gerade nach oben, in die drei Fallziele. Sind sie unten, fliegt derselbe Schuss weiter bis in den Strudel.",
            "**Knapp hinter der Mitte:** nach oben und rechts, in die M-O-O-N-Ziele.",
            "**Nah an der Spitze:** flacher und quer über den Tisch, die Leuchtturm-Bahn an der rechten Seite hinauf und oben herum.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 192, y: 916 },
              { x: 214, y: 930 },
              { x: 229, y: 940 },
            ],
            shots: [
              {
                pts: [
                  [200, 892],
                  [244, 712],
                  [279, 562],
                ],
              },
              {
                pts: [
                  [224, 906],
                  [309, 705],
                  [404, 464],
                ],
              },
              {
                pts: [
                  [244, 916],
                  [366, 741],
                  [478, 558],
                  [480, 330],
                ],
              },
            ],
            labels: [
              "whirlpool",
              "light",
            ],
          },
          alt: "Der ganze Flippertisch mit drei Kugeln auf dem ruhenden linken Flipper: am Drehpunkt, in der Mitte und nah an der Spitze. Von der Kugel am Drehpunkt zeigt ein limettengrüner Pfeil fast gerade nach oben zu den Fallzielen, mit dem Strudel dahinter; von der mittleren Kugel geht ein Pfeil nach oben rechts zu den M-O-O-N-Zielen; von der Kugel an der Spitze quert ein flacherer Pfeil den Tisch und steigt die Leuchtturm-Bahn an der rechten Seite hinauf.",
          caption: "Drei Schüsse vom linken Flipper, berechnet mit der Physik des Spiels.",
        },
        {
          type: "p",
          text: "Der rechte Flipper ist das Spiegelbild: Vom Ansatz bis zur Mitte schickt er die Kugel nach oben links in die **Schilfbucht**, deren Öffnung zu ihm zeigt (aus der Mitte des Flippers gelingt der sauberste Schuss), und nah an der Spitze fliegt sie quer über den Tisch in den **linken Orbit**. Da eine gefangene Kugel vom Ansatz zur Spitze rollt, sobald du den Flipper senkst, bekommst du mit **früherem** Schlagen den geraden Schuss und mit **späterem** den Querschuss. Lern das Timing für beide Orbits, dann kommen die Missionen viel schneller.",
        },
      ],
    },
    {
      heading: "4. Erst den Multiplikator aufbauen",
      blocks: [
        {
          type: "p",
          text: "Jeder Punkt auf dem Tisch wird mit dem Multiplikator malgenommen, von ×1 bis ×5, und er fällt auf ×1 zurück, wenn die Kugel ins Aus geht. Deshalb sind die vier **L-A-K-E-Bahnen** oben das beste Ziel zu Beginn jeder Kugel: Lass alle vier aufleuchten, um eine Stufe zu steigen.",
        },
        {
          type: "tip",
          text: "Jeder Flipperschlag verschiebt die leuchtenden Bahnen um einen Platz. Wenn die Kugel wieder nach oben fliegt, tippe einen Flipper an, um eine dunkle Bahn unter sie zu schieben.",
        },
        {
          type: "p",
          text: "Ein Jackpot ist bei ×1 7.500 wert, bei ×5 aber 37.500. Eine Minute an den Bahnen, bevor du auf Multiball gehst, zahlt sich also vielfach aus.",
        },
      ],
    },
    {
      heading: "5. Skill Shot treffen und den Ball Save nutzen",
      blocks: [
        {
          type: "p",
          text: "Während die Kugel auf dem Abzug wartet, blinkt eine Bahn oben. Triffst du sie beim Abschuss, gibt es **5.000** Punkte, und gleichzeitig leuchtet eine Bahn für den Multiplikator auf. Merk dir, wie weit du gezogen hast, wenn es klappt, und wiederhol es: Derselbe Zug schickt die Kugel in dieselbe Bahn.",
        },
        {
          type: "p",
          text: "Direkt nach dem Abschuss läuft der **Ball Save** (das Licht zwischen den Flippern blinkt): 15 Sekunden auf Leicht, 8 auf Mittel, 4 auf Schwer. Das ist der Moment für riskante Schüsse wie die Orbits, denn ein Aus kostet noch nichts.",
        },
      ],
    },
    {
      heading: "6. Wissen, wo Kugeln verloren gehen",
      blocks: [
        {
          type: "p",
          text: "Kugeln gehen gerade durch die Mitte zwischen den Flippern verloren und durch die **Außenbahnen**, die äußeren Gassen auf beiden Seiten (die rechte läuft neben der Abschussbahn). Die Mitte kannst du mit den Flippern verteidigen. Die Außenbahnen nicht, außer mit den **Kickbacks**: Eine leuchtende Lampe unten an einer Außenbahn schießt die Kugel einmal wieder hoch. Orbit-Schüsse sind auf dem Rückweg sicher: Eine Kugel, die einen Orbit herunterkommt, rollt an einer Führung entlang in die Innenbahn, nicht in die Außenbahn.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [42, 700],
                  [42, 800],
                  [42, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [482, 700],
                  [482, 800],
                  [482, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [262, 800],
                  [262, 890],
                  [262, 975],
                ],
                bad: true,
              },
            ],
            labels: [
              "outlanes",
              "kickbacks",
              "drain",
            ],
          },
          alt: "Der untere Teil des Flippertischs mit drei orangefarbenen Pfeilen: einer die linke Außenbahn an der Gehäusewand hinunter, einer die rechte Außenbahn neben der Abschussbahn hinunter und einer gerade zwischen den Flippern hindurch ins Aus. Beschriftungen zeigen die rechte Außenbahn, ihre Kickback-Lampe und das Aus.",
          caption: "Hier gehen Kugeln verloren. Ein leuchtender Kickback rettet eine Kugel aus seiner Außenbahn.",
        },
        {
          type: "p",
          text: "Machst du **M-O-O-N** mit den vier Zielen rechts komplett, leuchten beide Kickbacks. Auf Mittel und Schwer lohnt es sich also, das bei jeder Kugel früh zu erledigen. Auf Leicht leuchten die Kickbacks von Anfang an und gehen von selbst wieder an.",
        },
      ],
    },
    {
      heading: "7. Das Beste aus Multiball holen",
      blocks: [
        {
          type: "p",
          text: "Wirf die drei Fallziele um, damit das Einsperren im Strudel aufleuchtet, und schieß dann eine Kugel in den Strudel, um sie einzusperren. Mach das dreimal, und Multiball startet mit leuchtendem Jackpot. Schieß in den Strudel für den **Jackpot**; danach triffst du einen **Orbit** oder die **Schilfbucht**, um ihn wieder aufzuleuchten, und gehst zurück zum Strudel.",
        },
        {
          type: "p",
          text: "Mit drei Kugeln, die überall herumspringen, gerät man leicht in Panik. Probier das: **Fang eine Kugel** auf einem Flipper und lass sie dort liegen, während du die anderen mit dem anderen Flipper spielst. Wenn es ruhiger wird, schieß die gefangene Kugel dorthin, wo du sie brauchst. Die 12 Sekunden Ball Save zu Beginn von Multiball machen frühe Verluste kostenlos.",
        },
      ],
    },
    {
      heading: "8. Den Missionen folgen und Combos aneinanderreihen",
      blocks: [
        {
          type: "p",
          text: "Die Leiste über dem Tisch zeigt deine aktuelle Mission, und jede bringt einen Bonus von 5.000 bis 50.000. Die Missionen führen dich in sinnvoller Reihenfolge zu den Schüssen, die zählen: erst die Bahnen, dann die Schilfbucht, der Strudel, die Leuchtturm-Bahn, M-O-O-N und zum Schluss der **Mitternachtssee**, in dem jeder Orbit-, Schilfbucht- und Strudel-Treffer 40 Sekunden lang 10.000 wert ist. Der Fortschritt geht beim Aus nicht verloren, also bleib dran.",
        },
        {
          type: "p",
          text: "Die Orbits, die Schilfbucht, der Strudel, M-O-O-N und die Reihe der Fallziele zählen als **große Treffer**. Schaffst du zwei innerhalb von 4 Sekunden, gibt es eine Combo im Wert von 500 × der Combo-Zahl, und die Zahl steigt weiter, solange die Kette hält. Der Strudel ist ein guter Anfang: Er hält die Kugel kurz fest und schießt sie dann zum linken Flipper, bereit für den nächsten Schuss.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie werde ich schnell besser am Flipper?",
      "Drück nur den Flipper, auf den die Kugel zukommt, lern, die Kugel auf einem hochgehaltenen Flipper zu fangen, und üb einen Schuss, bis du ihn mit Absicht triffst. Diese drei Gewohnheiten bringen mehr Punkte als alles andere.",
    ],
    [
      "Sollte man beide Flipper gleichzeitig drücken?",
      "Meistens nicht. Wer beide drückt, hebt den Flipper, den er nicht braucht, und öffnet eine Lücke für die Kugel. Drück nur die Seite, auf der die Kugel ist.",
    ],
    [
      "Wie zielt man beim Flipper?",
      "Indem du wählst, an welcher Stelle des Flippers die Kugel liegt, wenn du schlägst. Auf dem GameLake-Tisch fliegt sie nah am Ansatz fast gerade hoch und nah an der Spitze quer über den Tisch. Fang die Kugel zuerst, dann senk den Flipper und schlag im richtigen Moment wieder zu.",
    ],
    [
      "Was ist ein Cradle beim Flipper?",
      "Einen Flipper oben halten, damit die Kugel in der Ecke zwischen Flipper und Innenbahn liegen bleibt. So hältst du das Spiel an und kannst den nächsten Schuss zielen.",
    ],
    [
      "Kann man bei GameLake den Tisch anstoßen?",
      "Nein, in diesem Spiel gibt es weder Anstoßen noch Tilt, du kannst also keine Kugel durch Rütteln retten oder verlieren. Kickback und Ball Save übernehmen diese Aufgabe.",
    ],
    [
      "Was ist eine gute Flipper-Punktzahl bei GameLake?",
      "Das hängt von der Stufe ab. Auf Mittel gibt es für 10.000 einen Stern, für 50.000 zwei und für 150.000 drei Sterne. Der Tisch des Tages nutzt die Ziele von Mittel.",
    ],
  ],
  related: [
    "how-to-play-pinball",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
