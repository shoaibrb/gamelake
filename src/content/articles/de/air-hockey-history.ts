import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "air-hockey-history",
  slug: "airhockey-geschichte",
  game: "airhockey",
  title: "Wer hat Airhockey erfunden? Eine kurze Geschichte",
  seoTitle: "Wer hat Airhockey erfunden? Geschichte | GameLake",
  description:
    "Airhockey wurde zwischen 1969 und 1972 von Mitarbeitern von Brunswick Billiards erfunden. Wie ein Lufttisch zum Arcade-Klassiker mit Weltmeistern wurde.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Airhockey wurde von einer Gruppe von **Mitarbeitern von Brunswick Billiards zwischen 1969 und 1972** erfunden. Die Ingenieure Phil Crossman, Bob Kenrick und Brad Baldwin begannen 1969 mit einem Spiel auf einem reibungsarmen Lufttisch, und Bob Lemieux machte daraus später das hockeyartige Spiel, das wir kennen. Brunswick verkaufte es an die Öffentlichkeit, es wurde sofort ein Erfolg, und innerhalb weniger Jahre folgten organisierte Turniere.",
  sections: [
    {
      heading: "Vor dem Spiel: Tische, auf denen Dinge auf Luft schweben",
      blocks: [
        {
          type: "p",
          text: "Die Idee hinter Airhockey ist älter als das Spiel. Lufttische, also flache Flächen, durch deren viele kleine Löcher Luft nach oben strömt, sodass Gegenstände auf einem Luftkissen gleiten, wurden jahrelang benutzt, bevor irgendjemand Hockey darauf spielte. In den 1960ern bauten Physiker Luftkissenbahnen und Lufttische, um in Lehrlaboren Bewegung fast ohne Reibung zu zeigen, und die Ealing Corporation entwickelte bis Ende der 1960er solche Tischplatten.",
        },
        {
          type: "p",
          text: "Genau dieses reibungslose Gleiten macht das Gefühl von Airhockey aus: Einmal getroffen, bewegt sich der Puck mit fast demselben Tempo weiter und prallt von den Banden ab, bis ihn jemand stoppt.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            puck: [120, 700],
            shot: { aim: [478, 440], speed: 1600 },
            maxWidth: 300,
          },
          alt: "Ein leerer Airhockeytisch in GameLakes dunkler Neon-Arena. Eine limettengrüne gepunktete Linie führt von der Perle unten links hinauf zur rechten Bande, quer zur oberen linken Ecke, von der linken und oberen Bande ab und dann den ganzen Tisch wieder hinunter.",
          caption:
            "Ein kräftiger Schuss, nachgezeichnet mit der Physik von GameLake: Auf einem Luftkissen behält der Puck sein Tempo von Bande zu Bande.",
        },
      ],
    },
    {
      heading: "Die Ingenieure von Brunswick, 1969 bis 1972",
      blocks: [
        {
          type: "p",
          text: "1969 begannen drei Ingenieure bei Brunswick (der Billard- und Bowlingfirma), **Phil Crossman, Bob Kenrick und Brad Baldwin**, an einem Spiel mit reibungsarmer Oberfläche zu arbeiten. Das Projekt lag eine Weile auf Eis, bis **Bob Lemieux** es wieder aufnahm und in Richtung einer vereinfachten Form von Eishockey lenkte: zwei Spieler, zwei Tore, ein Puck und je ein Schläger.",
        },
        {
          type: "p",
          text: "Die ursprünglichen Patente nennen Crossman, Kendrick (so in den Patenten geschrieben) und Lemieux, sind auf Brunswick übertragen und verweisen auch auf Ealings frühere Arbeit an Lufttischen. 1972 war das Spiel fertig. Brunswick kam zu dem Schluss, dass es einen viel größeren Markt ansprechen könnte, und Airhockey wurde an die breite Öffentlichkeit vermarktet und verkauft.",
        },
        {
          type: "p",
          text: "Es war sofort ein finanzieller Erfolg. Heute stehen Tische in voller Größe in Spielhallen und Spielzimmern, und kleinere werden für zu Hause gebaut, bis hin zu Tischmodellen mit eineinhalb bis zweieinhalb Fuß Länge (etwa 45 bis 75 cm).",
        },
      ],
    },
    {
      heading: "Vom Spielzimmer-Hit zu Weltmeisterschaften",
      blocks: [
        {
          type: "p",
          text: "Ernsthafte Spieler ließen nicht lange auf sich warten. Schon 1973 hatten Spieler in Houston einen örtlichen Airhockey-Verband gegründet, und **1975** gründete J. Phillip „Phil“ Arnold die **United States Air-Table Hockey Association (USAA)** als offiziellen Dachverband. Die Regeln der USAA sind der Standard für Turniere, darunter Spiele bis 7 Punkte und eine Grenze von sieben Sekunden, um den Puck auf der eigenen Seite zu halten.",
        },
        {
          type: "table",
          head: ["Jahr", "Was geschah"],
          rows: [
            [
              "1969",
              "Ingenieure von Brunswick beginnen mit einem Spiel auf einem reibungsarmen Lufttisch.",
            ],
            [
              "1972",
              "Das Spiel ist fertig; Brunswick verkauft es danach an die Öffentlichkeit.",
            ],
            ["1973", "Spieler in Houston gründen einen Airhockey-Verband."],
            ["1975", "Die US Air-Table Hockey Association (USAA) wird gegründet."],
            ["1978", "Die Einzel-Weltmeisterschaft der USAA beginnt."],
            ["1995", "Eine Doppel-Weltmeisterschaft kommt dazu."],
            [
              "2015",
              "Die Air Hockey Players Association (AHPA) wird angekündigt und kürt ihren ersten Weltmeister.",
            ],
          ],
          caption: "Wichtige Daten in der Geschichte des Airhockeys.",
        },
        {
          type: "p",
          text: "Die USAA hat seit ihrer Gründung jedes Jahr mindestens eine nationale oder Weltmeisterschaft ausgetragen. Offizielle Turniertische sind 8 Fuß (etwa 2,4 m) lang; die kleineren Tische in vielen Spielzimmern und Wohnungen sind für den Spaß bestens geeignet, werden aber in offiziellen Turnieren nicht verwendet.",
        },
      ],
    },
    {
      heading: "Die Ausrüstung: Pucks und Schläger",
      blocks: [
        {
          type: "p",
          text: "Turnier-Pucks bestehen aus Lexan, einem robusten Polycarbonat-Kunststoff, und die zugelassenen Standardfarben sind Gelb, Rot und Grün. Schläger haben mehrere Namen (Pusher, Mallets, Striker) und gibt es in zwei Hauptformen: **High-Tops** mit hohem Griff, den du wie einen Knauf hältst, die häufigste Art, und flachere **Flat-Tops**.",
        },
        {
          type: "p",
          text: "Die Ausrüstung ist einfach, die Physik nicht. Ein Schläger gibt sein Tempo an den Puck weiter, jeder Abpraller an der Bande spiegelt den Winkel des Pucks, und gute Spieler nutzen beides für Bandenschüsse, die von der Seite aufs Tor kommen.",
        },
      ],
    },
    {
      heading: "Airhockey auf dem Bildschirm",
      blocks: [
        {
          type: "p",
          text: "Weil die Regeln so einfach sind, kam Airhockey leicht auf den Bildschirm. Touchscreens passen besonders gut: Dein Finger wird zum Schläger, und zwei Leute können sich ein Handy oder Tablet teilen, jeder verteidigt ein Ende.",
        },
        {
          type: "p",
          text: "[Airhockey auf GameLake](/de/spiele/airhockey/) behält die klassischen Regeln (wer zuerst 7 hat, gewinnt, jeder auf seiner Hälfte, Anstoß für den, der das Tor kassiert hat) auf einem leuchtenden Neontisch, mit glänzenden Schlägern und einem perlweißen Puck. Dazu kommt, was ein echter Tisch nicht kann: Ein seitlicher Schlag gibt dem Puck Effet, sodass er eine Kurve fliegt, die härtesten Schläge werden zu leuchtenden Powerschüssen, und der Party-Modus verteilt Extras auf dem Tisch. Du kannst auf drei Levels gegen Hops, die Schildkröte, spielen, gegen einen Freund am selben Gerät oder in Echtzeit online gegen andere, oder mit **Zeig's mir** Hops zeigen lassen, wo du stehen und welchen Schuss du nehmen solltest.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wer hat Airhockey erfunden?",
      "Eine Gruppe von Mitarbeitern von Brunswick Billiards zwischen 1969 und 1972. Phil Crossman, Bob Kenrick und Brad Baldwin begannen das Projekt, und Bob Lemieux machte daraus das hockeyartige Spiel.",
    ],
    [
      "Wann wurde Airhockey erfunden?",
      "Die Arbeit bei Brunswick begann 1969, und 1972 war das Spiel fertig. Danach verkaufte Brunswick es an die Öffentlichkeit.",
    ],
    [
      "Gibt es eine Airhockey-Weltmeisterschaft?",
      "Ja. Die US Air-Table Hockey Association richtet seit 1978 eine Einzel-Weltmeisterschaft und seit 1995 eine Doppel-Weltmeisterschaft aus, und die Air Hockey Players Association kürte 2015 ihren ersten Weltmeister.",
    ],
    [
      "Wie groß ist ein offizieller Airhockeytisch?",
      "Offizielle Turniere nutzen Tische mit 8 Fuß (etwa 2,4 m) Länge. Kleinere Tische, bis hin zu Mini-Tischmodellen, werden für zu Hause und zum Spaß gebaut.",
    ],
    [
      "Woraus besteht ein Airhockey-Puck?",
      "Turnier-Pucks bestehen aus Lexan, einem stabilen Polycarbonat-Kunststoff. Zugelassene Pucks gibt es in Gelb, Rot und Grün.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-tips",
    "brick-breaker-history",
    "snake-game-history",
  ],
};

export default article;
