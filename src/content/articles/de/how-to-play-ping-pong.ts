import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-ping-pong",
  slug: "ping-pong-regeln",
  game: "tabletennis",
  title: "Ping Pong Regeln: Zählweise, Aufschlag und Spielablauf",
  seoTitle: "Ping Pong Regeln: Zählweise und Aufschlag | GameLake",
  description:
    "So spielst du Ping Pong: die Grundregeln, die Zählweise bis 11, wer wann aufschlägt, wie ein gültiger Aufschlag geht und wie das Onlinespiel läuft.",
  published: "2026-11-01",
  updated: "2026-11-13",
  answer:
    "Beim Ping Pong schlagen zwei Spieler einen leichten Ball mit Schlägern über ein Netz hin und her. Du bekommst einen Punkt, wenn dein Gegner den Ball verfehlt, ihn ins Netz oder neben den Tisch schlägt. Ein Satz geht bis **11 Punkte, und du musst mit 2 Punkten Vorsprung gewinnen**; der Aufschlag wechselt **alle zwei Punkte** zum anderen Spieler und ab 10:10 nach jedem Punkt.",
  sections: [
    {
      heading: "Was du brauchst und worum es geht",
      blocks: [
        {
          type: "p",
          text: "Ping Pong (der offizielle Sport heißt Tischtennis) wird auf einem Tisch gespielt, den ein niedriges Netz in zwei Hälften teilt. Jeder Spieler hat einen Schläger, und es gibt einen kleinen, leichten Ball. Das Ziel ist einfach: Spiel den Ball immer wieder auf die Hälfte deines Gegners zurück, bis er ihn nicht mehr zurückbringt.",
        },
        {
          type: "p",
          text: "Du willst einfach schnelle Ballwechsel, ohne Regeln zu lernen? Spiel [Ping Pong](/de/spiele/ping-pong-spiel/), unser Arcade-Spiel: Schieb deinen Schläger, spiel den Ball mit dem Rand schräg und tritt gegen Hops an, zu zweit an einem Gerät oder online.",
        },
        {
          type: "p",
          text: "Ein Tisch in voller Größe ist 2,74 m lang und 1,525 m breit, das Netz ist 15,25 cm hoch und der Ball hat 40 mm Durchmesser. Für ein lockeres Spiel auf dem Küchentisch brauchst du das alles aber nicht, und zum Üben brauchst du überhaupt keinen Tisch: Das [Tischtennis-Spiel von GameLake](/de/spiele/tischtennis-spiel/) läuft auf Handy und Computer.",
        },
      ],
    },
    {
      heading: "Die Grundregeln",
      blocks: [
        {
          type: "ol",
          items: [
            "Der Aufschläger beginnt jeden Ballwechsel. Der Ball muss einmal auf der Seite des Aufschlägers aufspringen, übers Netz fliegen und auf der Seite des Rückschlägers aufspringen.",
            "Nach dem Aufschlag muss jeder Spieler den Ball **einmal** auf seiner eigenen Seite aufspringen lassen und ihn dann so zurückspielen, dass er auf der anderen Seite landet. Volley (den Ball vor dem Aufspringen schlagen) ist nicht erlaubt.",
            "Du gewinnst den Punkt, wenn dein Gegner den Ball verfehlt, ihn zweimal aufspringen lässt, ihn ins Netz schlägt oder so schlägt, dass er nicht auf deiner Hälfte landet.",
            "Ein Ball, der während eines Ballwechsels die Netzkante streift und trotzdem auf der anderen Seite landet, ist gut. Es geht weiter.",
            "Berührt ein Aufschlag das Netz und landet dann richtig, ist das ein **Netzaufschlag** (Let): Niemand punktet, und der Aufschläger schlägt noch einmal auf.",
            "Du darfst den Tisch während eines Ballwechsels nicht mit der freien Hand berühren oder verschieben.",
          ],
        },
        {
          type: "tip",
          text: "Das Spiel auf GameLake hält sich auch an diese Regeln: Der Ball muss auf der anderen Seite aufspringen, ein Schlag ins Netz oder neben den Tisch kostet den Punkt, und zweimal Aufspringen auf deiner Seite ebenso. Nur Ping Pong, unser eigenes Arcade-Spiel, behält die einfachere Arcade-Version, in der der Ball direkt zu dir kommt und du punktest, wenn er am anderen Schläger vorbeigeht.",
        },
      ],
    },
    {
      heading: "So funktioniert die Zählweise",
      blocks: [
        {
          type: "p",
          text: "Jeder Ballwechsel bringt einen Punkt, egal wer aufgeschlagen hat. Wer zuerst **11 Punkte** hat, gewinnt den Satz, aber nur mit **zwei Punkten** Vorsprung. Bei 10:10 (Einstand) wird weitergespielt, bis jemand zwei Punkte vorn liegt, ein Satz kann also 12:10, 13:11 oder noch später enden.",
        },
        {
          type: "table",
          head: ["Stand", "Was passiert"],
          rows: [
            ["11:9", "Satz vorbei: 11 Punkte mit zwei Punkten Vorsprung."],
            ["11:10", "Noch nicht vorbei: Der Vorsprung ist nur ein Punkt."],
            ["10:10", "Einstand: Wer als Nächstes zwei Punkte vorn liegt, gewinnt."],
            ["12:10", "Satz vorbei nach Einstand."],
          ],
          caption: "Wann ein Satz Ping Pong zu Ende ist.",
        },
        {
          type: "p",
          text: "Wettkampfspiele gehen über zwei, drei oder vier Gewinnsätze (also das Beste aus drei, fünf oder sieben Sätzen). Früher ging ein Satz bis 21 Punkte mit je fünf Aufschlägen; die internationalen Regeln wurden 2001 auf 11 Punkte umgestellt, und so spielen heute fast alle, GameLake eingeschlossen.",
        },
      ],
    },
    {
      heading: "Wer wann aufschlägt",
      blocks: [
        {
          type: "p",
          text: "Die Spieler schlagen abwechselnd **je zwei Punkte** lang auf. Nach jeweils zwei Punkten wechselt der Aufschlag zum anderen Spieler, egal wer sie gewonnen hat. Ab **10:10** wechselt der Aufschlag stattdessen nach **jedem** Punkt, damit niemand zweimal hintereinander aufschlägt, während der Satz auf Messers Schneide steht.",
        },
        {
          type: "table",
          head: ["Punkte", "Wer aufschlägt"],
          rows: [
            ["1. und 2.", "Spieler A"],
            ["3. und 4.", "Spieler B"],
            ["5. und 6.", "Spieler A"],
            ["… und so weiter …", "je zwei Aufschläge"],
            ["Ab 10:10", "je ein Aufschlag, abwechselnd"],
          ],
          caption: "Aufschlagfolge in einem Satz, in dem Spieler A zuerst aufschlägt.",
        },
        {
          type: "p",
          text: "Wer in einem Satz zuerst Rückschläger war, schlägt im nächsten zuerst auf. Auf GameLake ist dieselbe Zwei-und-zwei-Regel eingebaut, ab 10:10 mit je einem Aufschlag.",
        },
      ],
    },
    {
      heading: "So schlägst du regelgerecht auf",
      blocks: [
        {
          type: "ol",
          items: [
            "Stell dich hinter dein Tischende. Halte den Ball ruhig auf der **offenen, flachen Handfläche**, oberhalb der Tischhöhe.",
            "Wirf ihn **mindestens 16 cm senkrecht hoch**, ohne ihm mit den Fingern Drall zu geben.",
            "Triff ihn, während er fällt, von hinter deiner Grundlinie, sodass er **einmal auf deiner Seite** und dann einmal auf der Seite deines Gegners aufspringt.",
            "Der Ball muss für deinen Gegner die ganze Zeit sichtbar sein; versteck ihn nicht hinter Körper oder Arm.",
          ],
        },
        {
          type: "p",
          text: "Im Einzel darfst du von überall auf dem Tisch überallhin aufschlagen. Im Doppel muss der Aufschlag diagonal gehen, von deiner rechten Hälfte in die rechte Hälfte deines Gegners, und dafür ist die Mittellinie da.",
        },
        {
          type: "tip",
          text: "Anfänger verlieren die meisten Aufschläge, weil sie den Ball hochwerfen und kräftig durchziehen. Ein sanfter, flacher Aufschlag, der nah am Netz aufspringt, ist schwerer anzugreifen als ein schneller.",
        },
      ],
    },
    {
      heading: "So spielt sich die Version von GameLake",
      blocks: [
        {
          type: "p",
          text: "Auf GameLake wird Ping Pong richtig gespielt, in einem Neon-Club, in 3D von hinter deinem Schläger gesehen. Du bewegst den Schläger quer und auch vor und zurück (am Handy nach oben wischen, um vorzugehen, nach unten, um zurückzugehen; am Computer mit der Maus oder den Pfeiltasten), und er trifft den Ball dort, wo er ihn nach dem Aufspringen erwischt. So kannst du vorgehen und den Ball früh nehmen. Der Ball hat Höhe, springt auf dem Tisch auf, kann das Netz streifen oder ins Aus gehen, und zweimal Aufspringen auf deiner Seite kostet den Punkt. Bis 11, mit 2 Punkten Vorsprung, der Aufschlag wechselt alle zwei Punkte.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            zones: true,
            rival: null,
            maxWidth: 360,
          },
          alt: "Die 3D-Ansicht des Spiels von hinter deinem roten Schläger: Fünf gepunktete Schläge verlassen ihn. Der mittlere (limettengrün) landet in der Mitte der gegnerischen Hälfte, zwei (cyan) landen weiter außen, und die zwei äußersten (orange) landen hinter den Seitenlinien, mit ✕ markiert. Ringe zeigen, wo jeder landet.",
          caption:
            "Mit der Physik des Spiels nachgezeichnet: Die Schlägermitte ist ein sicherer Rückschlag; je weiter außen der Ball trifft, desto weiter geht er raus, und der äußerste Rand verfehlt den Tisch.",
        },
        {
          type: "ul",
          items: [
            "**Schläger**: Die Mitte des Schlägers ist ein sicherer Rückschlag; der Rand spielt den Ball weit raus und kann den Tisch verfehlen.",
            "**Spin**: Schieb den Schläger beim Schlag nach vorn in den Ball für Topspin, schneller, flacher und länger; zieh ihn zurück für Unterschnitt, langsamer, mit höherem Bogen und kürzer. Bewegst du den Schläger beim Schlag seitlich, fliegt der Ball eine Kurve.",
            "**Schmetterball**: Wisch beim Schlag diagonal (nach vorn und zur Seite), und du schmetterst. Deine Rückschläge in einem Ballwechsel füllen außerdem eine Power-Anzeige: Ist sie voll, tipp auf SCHMETTERN (oder drück S), und dein nächster Schlag wird ein schneller, langer Schmetterball.",
            "**Modi**: die Tour, eine Leiter von Gegnern mit eigenem Stil und einem Boss in jedem 5. Match; Leicht, Mittel oder Schwer gegen Hops.",
          ],
        },
        {
          type: "p",
          text: "Neu dabei? Schalte **Zeig's mir** ein, und Hops zeigt, wo der Ball aufspringt, und einen leuchtenden Ring, wohin dein Schläger muss, und erklärt die sichere Mitte, den Rand und den Spin. Wie du mehr Punkte machst, steht in unseren [Tischtennis-Tipps](/de/ratgeber/tischtennis-tipps/).",
        },
        {
          type: "p",
          text: "Lieber etwas Schnelleres? [Ping Pong](/de/spiele/ping-pong-spiel/) ist die Arcade-Version: keine Aufpraller zu zählen, nur schnelle Ballwechsel von oben. Spiel gegen Hops auf Leicht, Mittel oder Schwer oder zu zweit.",
        },
      ],
    },
  ],
  faq: [
    [
      "Bis wie viele Punkte geht ein Satz Ping Pong?",
      "Ein Satz geht bis 11 Punkte, und du musst mit zwei Punkten Vorsprung gewinnen. Bei 10:10 geht der Satz weiter, bis ein Spieler zwei Punkte vorn liegt.",
    ],
    [
      "Wie oft wechselt beim Ping Pong der Aufschlag?",
      "Alle zwei Punkte. Ab 10:10 wechselt der Aufschlag nach jedem Punkt.",
    ],
    [
      "Muss man beim Ping Pong mit 2 Punkten Vorsprung gewinnen?",
      "Ja. Du brauchst mindestens 11 Punkte und zwei Punkte Vorsprung, ein Satz kann also 11:9, 12:10, 13:11 und so weiter enden.",
    ],
    [
      "Darf der Ball beim Ping Pong das Netz berühren?",
      "Im Ballwechsel ja: Streift er das Netz und landet auf der anderen Seite, geht das Spiel weiter. Beim Aufschlag ist ein Ball, der das Netz berührt und richtig landet, ein Netzaufschlag und wird wiederholt.",
    ],
    [
      "Kann man Ping Pong online mit einem Freund spielen?",
      "Ja. Wähl auf GameLake Online, dann „Mit Freund spielen“, und schick den Link. Online-Spiele laufen mit der Arcade-Version: Ihr spielt gleichzeitig, jeder auf seinem Bildschirm, und der Tisch entscheidet jeden Schlag.",
    ],
  ],
  related: [
    "ping-pong-tips",
    "ping-pong-vs-table-tennis",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
