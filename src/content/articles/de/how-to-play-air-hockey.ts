import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-air-hockey",
  slug: "airhockey-regeln",
  game: "airhockey",
  title: "Airhockey Regeln: So wird gespielt, gezählt und gefoult",
  seoTitle: "Airhockey Regeln: So spielst du und zählst | GameLake",
  description:
    "Airhockey-Regeln einfach erklärt: Tisch, Schläger und Puck, wann ein Tor zählt, wer anstößt, die 7-Sekunden-Regel, Fouls und der Sieg im Spiel bis 7.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Beim Airhockey stehen sich zwei Spieler an den Enden eines Tischs gegenüber und schießen mit Schlägern einen Puck ins gegnerische Tor. **Jedes Tor bringt einen Punkt, und wer zuerst 7 Punkte hat, gewinnt das Spiel.** Du darfst den Puck nur auf deiner eigenen Hälfte spielen, wer gerade ein Tor kassiert hat, stößt als Nächstes an, und den Puck mit der Hand zu berühren ist ein Foul.",
  sections: [
    {
      heading: "Tisch, Schläger und Puck",
      blocks: [
        {
          type: "p",
          text: "Ein Airhockeytisch ist eine glatte Fläche mit Banden und voller winziger Löcher. Ein Gebläse pustet Luft hindurch, sodass der Puck auf einem dünnen Luftkissen schwebt und fast ohne Reibung gleitet. In der Mitte jeder Stirnseite gibt es ein schlitzförmiges Tor, und eine **Mittellinie** teilt den Tisch in zwei Hälften, eine für jeden Spieler.",
        },
        {
          type: "p",
          text: "Jeder Spieler hält einen **Schläger** (auch Pusher oder Mallet genannt), und die flache runde Scheibe, die du schießt, ist der **Puck**. In der Version von GameLake ist der Tisch eine leuchtende Neon-Arena, dein Schläger der glänzende limettengrüne, Hops spielt den pinken, und der Puck ist eine perlweiße Scheibe namens Perle, aber gespielt wird genauso.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [250, 690],
            hop: [250, 110],
            puck: [250, 560],
            zones: [[6, 404, 488, 390]],
            maxWidth: 300,
          },
          alt: "Ein Airhockeytisch im Hochformat. Die untere Hälfte ist limettengrün hinterlegt: Das ist deine Hälfte, mit deinem limettengrünen Schläger vor deinem Tor. Hops' pinker Schläger bewacht das Tor oben, und die Perle liegt auf deiner Seite der Mittellinie.",
          caption:
            "Deine Hälfte ist die hinterlegte: Nur dort darfst du den Puck spielen. Hops verteidigt das Tor oben.",
        },
      ],
    },
    {
      heading: "So läuft ein Spiel ab",
      blocks: [
        {
          type: "ol",
          items: [
            "**Start.** Wer zuerst anstößt, wird per Bully oder Münzwurf entschieden. Auf GameLake liegt die Perle zum Start immer auf deiner Seite.",
            "**Schieß den Puck ins andere Tor.** Triff ihn mit deinem Schläger, gerade oder über die Seitenbanden. Ein Tor zählt, wenn der Puck ins Tor fällt.",
            "**Verteidige dein eigenes Tor.** Halte zwischen den Schüssen deinen Schläger zwischen Puck und Tor.",
            "**Nach einem Tor stößt an, wer das Tor kassiert hat.** Er bekommt den Puck auf seine Seite und bringt ihn wieder ins Spiel.",
            "**Wer zuerst 7 hat, gewinnt.** Sieben Punkte sind die Standardlänge eines Spiels nach den offiziellen Regeln, und so lange dauert auch jedes Match auf GameLake.",
          ],
        },
        {
          type: "tip",
          text: "Gleich ausprobieren? [Spiel Airhockey kostenlos](/de/spiele/airhockey/) gegen Hops, die Schildkröte. Auf Leicht ist er langsam und oft einen Tick zu spät, ideal zum Lernen.",
        },
      ],
    },
    {
      heading: "Die offiziellen Airhockey-Regeln, einfach erklärt",
      blocks: [
        {
          type: "p",
          text: "Turniere in den USA folgen den Regeln der US Air-Table Hockey Association (USAA). Für ein Spiel unter Freunden brauchst du nicht alle, aber diese hier lohnt es sich zu kennen:",
        },
        {
          type: "table",
          head: ["Regel", "Was sie bedeutet"],
          rows: [
            [
              "Spiel bis 7",
              "Wer zuerst sieben Punkte erzielt, gewinnt das Spiel. Matches bestehen oft aus mehreren Spielen.",
            ],
            [
              "Bleib auf deiner Hälfte",
              "Dein Schläger darf ein wenig über die Mittellinie ragen, sie aber nie ganz überqueren.",
            ],
            [
              "Sieben-Sekunden-Regel",
              "Sobald der Puck auf deiner Seite ist, hast du sieben Sekunden, um ihn über die Mittellinie zu schicken. Ihn länger zu halten ist ein Foul (beim ersten Mal in einem Match gibt es eine Verwarnung).",
            ],
            [
              "Was als Tor zählt",
              "Der Puck muss ins Tor fallen. Ein Puck, der aus der Tormündung wieder herausprallt, zählt nicht.",
            ],
            [
              "Anstoß nach einem Tor",
              "Wer das Tor kassiert hat, bekommt den Puck für den nächsten Anstoß.",
            ],
            [
              "Keine Hand",
              "Den Puck mit Hand, Arm oder Körper zu berühren ist ein Foul (englisch palming).",
            ],
            [
              "Nicht draufdrücken",
              "Den Schläger oben auf den Puck zu setzen, um ihn festzuhalten, ist ein Foul (englisch topping).",
            ],
            [
              "Strafe",
              "Ein normales Foul gibt den Puck an den Gegner. Schwere Fouls (etwa ein Tor mit der Hand verhindern) geben ihm einen freien Schuss auf dein Tor.",
            ],
          ],
          caption: "Die wichtigsten Punkte der USAA-Regeln für Airhockey.",
        },
        {
          type: "p",
          text: "GameLake behält die Teile, auf die es auf dem Bildschirm ankommt: ein Spiel bis 7, deine eigene Hälfte, Tore, die zählen, wenn die Perle in die Tormündung geht, und Anstoß für den, der das Tor kassiert hat. Es gibt keine Hand zum Foulen und keine Wurfuhr, du kannst dir also Zeit nehmen, deinen Schuss auszurichten.",
        },
      ],
    },
    {
      heading: "Wo du stehst: die Verteidigungslinie",
      blocks: [
        {
          type: "p",
          text: "Die erste Gewohnheit, die Spiele gewinnt, ist, wo du wartest. Stell dir eine Linie von der **Mitte deines Tors** zum **Puck** vor und stell dich auf diese Linie, ein kleines Stück vor dem Tor. Jeder gerade Schuss muss dann durch deinen Schläger, und gegen einen Bandenschuss musst du nur ein wenig zur Seite rutschen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [226, 686],
            hop: [104, 186],
            puck: [132, 252],
            guardLine: true,
            spots: [[226, 686]],
            maxWidth: 300,
          },
          alt: "Hops will die Perle gleich von oben links schießen. Eine gestrichelte Linie führt von der Mitte deines Tors zur Perle, und dein limettengrüner Schläger steht auf dieser Linie etwas vor deinem Tor, in einem limettengrünen Ring.",
          caption:
            "Stell dich auf die Linie von der Mitte deines Tors zum Puck, ein kleines Stück davor.",
        },
        {
          type: "p",
          text: "Stehst du zu weit vorn, kommt ein Bandenschuss hinter dich; stehst du direkt auf der Torlinie, bleibt dir keine Zeit zu reagieren. Etwa ein bis zwei Schlägerbreiten vor dem Tor sind ein guter Anfang.",
        },
      ],
    },
    {
      heading: "So triffst du den Puck",
      blocks: [
        {
          type: "p",
          text: "Ein Schlag mit dem Schläger wirkt wie ein Zusammenstoß: Der Puck übernimmt das Tempo des Schlägers. Berührst du den Puck nur sanft, schubst du ihn bloß an; **schlägst du durch ihn hindurch**, fliegt er davon. Das gilt am echten Tisch genauso wie in der Physik von GameLake, wo die Bewegung des Schlägers zur Bewegung der Perle wird. Triffst du hart genug, ist es ein **Powerschuss**: Die Perle leuchtet bernsteinfarben, zieht eine Spur hinter sich her, und ihr Tempo erscheint in km/h.",
        },
        {
          type: "ul",
          items: [
            "**Stell dich hinter den Puck**, auf die Seite, die von deinem Ziel wegzeigt, und beweg dich dann durch ihn hindurch auf dein Ziel zu.",
            "**Triff ihn mit der Mitte deines Schlägers** für einen geraden Schuss. Streifschläge schicken ihn schräg weg.",
            "**Wisch beim Schlag zur Seite, um eine Kurve zu spielen.** Im Spiel auf GameLake gibt diese Bewegung der Perle Effet, und sie fliegt einen Bogen; der Effet lässt nach, und eine Bande nimmt fast alles davon weg.",
            "**Jag ihm nicht über die Mittellinie hinterher.** Dorthin kannst du ihm ohnehin nicht folgen; schießen, dann zurück auf deine Verteidigungslinie.",
            "**Schieb den Puck nie Richtung eigenes Tor.** Liegt er hinter deinem Schläger, geh erst um ihn herum.",
          ],
        },
        {
          type: "tip",
          text: "Unsicher, wo du stehen oder wohin du schießen sollst? Schalte im Spiel **Zeig's mir** ein: Hops markiert die Stelle für deinen Schläger und zeichnet den Weg der Perle für einen guten Schuss ein, mit einem Satz, der erklärt, warum. Matches mit Hilfe sind Training und zählen nicht für deine Bilanz.",
        },
      ],
    },
    {
      heading: "Zu zweit, online und im Party-Modus",
      blocks: [
        {
          type: "p",
          text: "Auf GameLake kannst du auch gegen einen Freund am selben Bildschirm spielen. Wähl **2 Spieler**: Auf dem Handy zieht einer den unteren Schläger und der andere den oberen; am Computer nimmt Spieler 1 die Maus oder W A S D und Spieler 2 die Pfeiltasten. Es gelten dieselben Regeln, und wer zuerst 7 hat, gewinnt.",
        },
        {
          type: "p",
          text: "Um gegen jemanden zu spielen, der nicht neben dir sitzt, wähl **Online**. Schnelles Spiel bringt dich mit der nächsten Person zusammen, die sucht, oder du lädst einen Freund mit dem Link oder Code eines privaten Tisches ein. Gespielt wird in Echtzeit, eins gegen eins, mit denselben Regeln und ebenfalls bis 7.",
        },
        {
          type: "p",
          text: "Für etwas Verrückteres probier den **Party**-Modus gegen Hops. Auf dem Tisch tauchen leuchtende Marken auf, und schießt du die Perle über eine, bekommst du ein Extra: **Zwei Perlen** (12 Sekunden lang eine zweite Perle), **Riesentor** (das gegnerische Tor wird 10 Sekunden breiter) oder **Schild** (10 Sekunden lang eine Sperre vor deinem Tor, die einen Schuss abhält). Normale Spiele haben keine Extras.",
        },
        {
          type: "tip",
          text: "Spielst du auf dem Handy? Schalt auf Vollbild, dann wird der Tisch größer. Und wenn ein Spiel gewonnen ist, läuft das Siegtor noch einmal in Zeitlupe; tippen zum Überspringen.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Punkte braucht man, um beim Airhockey zu gewinnen?",
      "Sieben. Nach den offiziellen Regeln gewinnt, wer zuerst sieben Punkte erzielt, und auch Matches auf GameLake gehen bis 7.",
    ],
    [
      "Was ist die 7-Sekunden-Regel beim Airhockey?",
      "Sobald der Puck auf deiner Seite der Mittellinie ist, hast du sieben Sekunden, um ihn zurückzuschießen. Hältst du ihn länger, ist das ein Foul und der Gegner bekommt den Puck (beim ersten Mal in einem Match gibt es nur eine Verwarnung).",
    ],
    [
      "Wer stößt nach einem Tor beim Airhockey an?",
      "Wer gerade das Tor kassiert hat. Er bekommt den Puck für den nächsten Anstoß auf seine Seite.",
    ],
    [
      "Darf man beim Airhockey über die Mittellinie?",
      "Dein Schläger darf ein wenig darüber ragen, die Mittellinie aber nie ganz überqueren. Im Spiel auf GameLake bleibt dein Schläger auf deiner Hälfte.",
    ],
    [
      "Ist es ein Foul, den Puck mit der Hand zu berühren?",
      "Ja. Das heißt palming, und den Puck mit irgendeinem Körperteil zu berühren ist ein Foul. Den Schläger oben auf den Puck zu setzen (topping) ist ebenfalls ein Foul.",
    ],
    [
      "Kann man online mit einem Freund Airhockey spielen?",
      "Ja. Wähl beim [Airhockey auf GameLake](/de/spiele/airhockey/) Online und dann Schnelles Spiel, um gegen die nächste Person zu spielen, die sucht, oder lad einen Freund mit dem Link eines privaten Tisches ein. Gespielt wird in Echtzeit und bis 7.",
    ],
  ],
  related: [
    "air-hockey-tips",
    "air-hockey-history",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
