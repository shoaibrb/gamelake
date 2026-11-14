import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "minigolf-tipps",
  game: "minigolf",
  title: "Minigolf Tipps und Tricks: So spielst du besser",
  seoTitle: "Minigolf Tipps und Tricks: So spielst du besser | GameLake",
  description:
    "Minigolf-Tipps, die deinen Score senken: Tempo kontrollieren, über Banden spielen, Hänge lesen, Windmühlen und bewegliche Hindernisse abpassen, Extras gut nutzen und an Schlaglöchern auf Sicherheit spielen.",
  published: "2026-11-01",
  updated: "2026-11-15",
  answer:
    "Um beim Minigolf besser zu werden, kontrollier zuerst das **Tempo**: Ein Ball, der sanft ankommt, fällt, ein schneller schlägt an den Rand und rollt vorbei. Nutz die **Banden** (der Ball verlässt eine Bande ungefähr im selben Winkel, in dem er ankommt), lies die **Hänge** vor dem Putt, pass Windmühlen und bewegliche Hindernisse **ab** und spiel **sicher**, weg von Schlaglöchern und offenen Kanten. Zwei Putts sind immer besser als ein Strafschlag.",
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
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
              alt: "Bahn 2 im Heckenpark, Mühlentor, von oben: ein gestreifter Rasen mit einer Hecke in der Mitte und einem Windmühlentor darin, der Abschlag unten und das Loch mit der roten Fahne oben. Eine limettengrüne gepunktete Linie läuft vom Abschlag geradeaus durch das Tor ins Loch.",
              caption: "Sanft herangerollt: Der Ball fällt.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 90, power: 95, tone: "bad" }] },
              alt: "Dieselbe Bahn. Eine orange gepunktete Linie läuft geradeaus durch das Tor, über das Loch hinweg und bleibt kurz dahinter liegen, wo ein oranger Ring den Ball markiert.",
              caption: "Etwas fester auf derselben Linie: Er erwischt den Lochrand und rollt vorbei.",
            },
          ],
        },
        {
          type: "p",
          text: "Ziel so, dass der Ball bei einem Fehlschlag ein paar Balllängen hinter dem Loch liegen bleibt. Dann bleibt selbst nach dem Fehlschlag ein leichter Stupser. Das nennt man **Lag-Putt**, und so vermeiden gute Spieler drei Putts. Der Pfeil zeigt nur Richtung und Stärke (Grün, Gelb, Rot), nicht wo der Ball liegen bleibt, also übe das Gefühl fürs Ziehen früh.",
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
          diagram: { kind: "lakegolf", course: "garden", hole: 4, shots: [{ angle: 7.375, power: 64.9 }] },
          alt: "Bahn 4 im Heckenpark, Mäherbahn, von oben: ein Rasen, den zwei Hecken mit je einer Lücke in der Mitte queren, dazwischen fahren Rasenmäher auf und ab. Eine limettengrüne gepunktete Linie startet am Abschlag links, prallt im Zickzack von der unteren und oberen Rasenkante ab, an den Mähern vorbei, und endet im Loch rechts.",
          caption:
            "Bahn 4, Mäherbahn: Statt frontal zwischen den Mähern durchzuspielen, prallt dieser Putt im Zickzack von den Rasenkanten ab und fällt ins Loch.",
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
          text: "Hügel ziehen den Ball die ganze Zeit bergab, und ein Ball bleibt nie am Hang liegen: Stoppt er auf halber Höhe, rollt er zurück. Bergauf braucht mehr Kraft, als man denkt, bergab viel weniger. Ein Hügel nimmt bergauf Tempo und gibt es bergab zurück, also dosier für den ganzen Weg, nicht nur für den ersten Anstieg. Der Frostgipfel steckt voller Hügel.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "frost", hole: 5, shots: [{ angle: 5, power: 100 }, { angle: 5, power: 90, tone: "bad" }] },
          alt: "Bahn 5 am Frostgipfel, Iglu-Hügel, von oben: ein tiefer gelegenes Schneefeld mit Prallpfosten, ein langer Hang hinauf zu einem Plateau mit einem Iglu-Ring um das Loch, dessen Tür zum Abschlag zeigt, und ein Schneeball, der über das Plateau rollt. Eine limettengrüne gepunktete Linie erklimmt den Hang und bleibt auf dem Plateau vor dem Iglu liegen. Eine orange auf derselben Linie verliert am Hang die Kraft, rollt zurück und endet in einem orangen Ring.",
          caption:
            "Bahn 5, Iglu-Hügel. Der limettengrüne Putt hat genug Tempo für den Hang. Der orange ist etwas zu sanft: Er steigt, bleibt stehen und rollt wieder hinunter.",
        },
        {
          type: "p",
          text: "Turbofelder (die orangen Felder mit Pfeilen) schieben den Ball in Pfeilrichtung. Das Eis am Frostgipfel bremst den Ball kaum, also putte viel sanfter, als es aussieht. Sand, Blumenbeete, Schneewehen und der lila Glibber in Neonstadt stoppen einen Ball sehr schnell, also such eine Linie drumherum.",
        },
      ],
    },
    {
      heading: "4. Pass Windmühlen, Drehbalken und bewegliche Hindernisse ab",
      blocks: [
        {
          type: "p",
          text: "Die Flügel einer Windmühle schwingen vor die Lücke und stoßen den Ball zurück, wenn sie im Weg sind, sobald er ankommt. Putte nicht, sobald du bereit bist: Schau den Flügeln eine Runde zu und putte so, dass der Ball die Lücke erreicht, während die Flügel oben sind. Denk dran, dass der Ball einen Moment braucht, bis er dort ist. Du puttest also, bevor die Lücke aufgeht, nicht wenn sie aufgeht.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 90, shots: [{ angle: 89, power: 78, tick: 0 }] },
              alt: "Bahn 2 im Heckenpark von oben: eine Hecke in der Mitte mit einem offenen Windmühlentor. Eine limettengrüne gepunktete Linie läuft vom Abschlag geradeaus durch das Tor ins Loch.",
              caption: "Richtig abgepasst: Die Flügel sind oben, wenn der Ball die Lücke erreicht, und er rollt weiter ins Loch.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 293, shots: [{ angle: 89, power: 78, tick: 200, tone: "bad" }] },
              alt: "Dasselbe Windmühlentor, jetzt geschlossen. Eine orange gepunktete Linie läuft vom Abschlag bis zum Tor und über den Rasen zurück und endet in einem orangen Ring knapp über dem Abschlag.",
              caption: "Derselbe Putt einen Moment später: Die Flügel sind unten, wenn der Ball ankommt, und schicken ihn zurück.",
            },
          ],
        },
        {
          type: "p",
          text: "Drehbalken drehen sich gleichmäßig, und Rasenmäher, Grubenloren, Laserbalken, Schneebälle und Schneemänner fahren auf einer festen Strecke hin und her: Schau einem einmal hin und zurück zu und putte so, dass der Ball die Stelle kurz nach ihm passiert. Ein Stoß kostet keine Strafe, nur den Schlag.",
        },
      ],
    },
    {
      heading: "5. Spiel an Schlaglöchern und Kanten auf Sicherheit",
      blocks: [
        {
          type: "p",
          text: "Ein Schlagloch kostet dich den Putt und einen Strafschlag, und du spielst noch einmal von derselben Stelle; genauso ein Ball, der von der Bahn fliegt. Führt die Linie zum Loch nah an einem Schlagloch oder einer offenen Kante vorbei, ist es meist besser, zur sicheren Seite zu spielen und zwei zu brauchen, als auf einen zu setzen. Schmale Brücken sind eine Frage des Zielens, also richte den Zug genau aus, bevor du loslässt. Lücken in der Kante einer Stufe sind etwas anderes: Hinunter auf die Ebene darunter zu rollen kostet nichts und ist oft die Abkürzung.",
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
            "**Geisterball:** rollt einen Putt lang durch Prallpfosten, Mühlen und bewegliche Hindernisse. Heb ihn dir für Mühlentor, Mäherbahn oder eine Bahn voller Schneebälle auf, da nimmt er das Timing ganz raus.",
            "**Magnetloch:** Das Loch zieht den Ball von weiter weg an. Am besten bei langen Putts, die du sonst nur in die Nähe legen würdest.",
            "**Klebeball:** bleibt früher liegen. Nimm ihn auf dem Eis am Frostgipfel oder für einen Putt bergab, wo ein zu schneller Ball vorbeirutscht oder davonrollt.",
            "**Mulligan:** spiel deinen letzten Putt noch einmal. Heb ihn dir für den Putt auf, der im Schlagloch gelandet oder weit vorbeigerollt ist.",
          ],
        },
      ],
    },
    {
      heading: "7. Schau, bevor du puttest",
      blocks: [
        {
          type: "p",
          text: "Jede Bahn zeigt sich zuerst ganz: Nutz die Sekunden, um Schlaglöcher, Lücken in den Kanten, Hänge und die beste Linie zu erkennen. Zieh dann irgendwo abseits deines Balls, um die Kamera zu drehen, und zoom per Zwei-Finger-Geste oder Mausrad an eine enge Lücke heran. 🔭 schaut voraus über den Platz, ⟲ bringt dich zum Ball zurück. Eine Kurve von der Seite zeigt oft eine Bande, die man hinter dem Ball übersieht.",
        },
      ],
    },
    {
      heading: "8. Ein Ass vorbereiten",
      blocks: [
        {
          type: "ul",
          items: [
            "**Wähl deine Bahnen.** Ein Ass ist auf Bahnen mit freier Linie realistisch, etwa am Mühlentor, solange es offen ist, oder beim Tafelberg-Sprung über die Schanze. Auf Bahnen voller beweglicher Hindernisse spielst du auf Par.",
            "**Erst die Linie finden,** dann die Stärke. Stell dir vor, wie der Ball kurz hinter dem Loch liegen bleibt.",
            "**Nutz die Banden.** Ein Abpraller von einer Bande oder Hecke kann aus einer Zwei eine Eins machen, wie auf der Mäherbahn.",
            "**Wiederhol, was geklappt hat.** Jeder Platz ist bei jedem Spiel gleich, also merk dir den Putt, der letztes Mal reinging (und wann du ihn gespielt hast).",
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
          text: "Fang auf Leicht an, steig dann auf Mittel und Schwer um, probier alle vier Plätze und spiel das Tagesspiel, um deinen Score mit allen anderen zu vergleichen. Neu im Spiel? Fang mit den [Minigolf-Regeln](/de/ratgeber/minigolf-regeln/) an.",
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
      "Meist nicht. Kräftige Putts helfen bergauf, aus dem Sand oder bei langen Banden, aber ein zu schneller Ball rollt am Loch vorbei und kann in ein Schlagloch fallen oder über eine Kante fliegen.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
