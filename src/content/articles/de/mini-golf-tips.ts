import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "minigolf-tipps",
  game: "minigolf",
  title: "Minigolf Tipps und Tricks: So spielst du besser",
  seoTitle: "Minigolf Tipps und Tricks: So spielst du besser | GameLake",
  description:
    "Minigolf-Tipps für weniger Schläge: Tempo kontrollieren, über Bande spielen, Schrägen lesen, Windmühlen abpassen, sicher am Wasser und Asse vorbereiten.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Um beim Minigolf besser zu werden, kontrollierst du vor allem das **Tempo**: Ein Ball, der sanft heranrollt, fällt hinein, ein schneller hüpft übers Loch. Nutze die **Banden** für Bandenschläge (der Ball verlässt die Bande im selben Winkel, in dem er sie trifft), lies **Schrägen**, bevor du schlägst, pass **Windmühlen** und bewegliche Hindernisse ab und spiel **sicher**, weg vom Wasser. Zwei Schläge sind immer besser als ein Platscher.",
  sections: [
    {
      heading: "1. Erst das Tempo, dann die Richtung",
      blocks: [
        {
          type: "p",
          text: "Die meisten Schläge gehen durch falsches Tempo verloren, nicht durch die Richtung. Ein Loch fängt nur einen Ball, der langsam rollt, und je langsamer er rollt, desto mehr vom Loch kann er nutzen: Ein sanfter Schlag, der leicht neben der Linie liegt, kann noch hineinkullern, während ein schneller genau in der Mitte übers Loch springen und weiterrollen kann.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 272, power: 70 }],
              },
              alt: "Eine gerade Bahn mit Banden. Eine limettengrüne gepunktete Linie führt vom Abschlag gerade hinauf ins Loch.",
              caption: "Sanft herangerollt: Der Ball fällt hinein.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 271, power: 77.5, tone: "bad" }],
              },
              alt: "Dieselbe Bahn. Eine orange gepunktete Linie führt übers Loch hinweg und endet dahinter nahe der hinteren Bande.",
              caption:
                "Etwas fester auf derselben Linie: Er hüpft übers Loch.",
            },
          ],
        },
        {
          type: "p",
          text: "Spiel so, dass der Ball bei einem Fehlschlag etwa ein bis zwei Ballbreiten hinter dem Loch liegen bleibt. Dann bleibt selbst nach einem Fehlschlag ein leichter Einlocher. Golfer nennen das **Lag Putt**, und so vermeiden gute Spieler drei Schläge auf einer Bahn.",
        },
      ],
    },
    {
      heading: "2. Spiel über die Bande",
      blocks: [
        {
          type: "p",
          text: "Wenn das Loch hinter einer Ecke liegt, versuch nicht, dich daran vorbeizuquetschen. Nutze die Bande wie einen Spiegel: Der Ball prallt im selben Winkel ab, in dem er ankommt. Such dir auf der Bande einen Punkt, der (im Spiegelsinn) auf halbem Weg zwischen dir und dem Loch liegt, ziel dorthin und lass die Bande die Kurve machen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "m5",
            shots: [{ angle: 227, power: 95 }],
          },
          alt: "Eine Steinbahn mit Banden und einem Mauerblock in der Mitte, der das Loch verdeckt. Eine limettengrüne gepunktete Linie führt vom Abschlag zur linken Bande, prallt dort ab und rollt um den Block herum ins Loch.",
          caption:
            "Der Block verdeckt das Loch, also spiel über die linke Bande: Der Ball prallt im selben Winkel ab und rollt herum ins Loch.",
        },
        {
          type: "tip",
          text: "Bei jedem Abprall verliert der Ball etwas Tempo. Ein Schlag über zwei Banden braucht deshalb deutlich mehr Kraft als ein gerader Schlag über dieselbe Strecke.",
        },
      ],
    },
    {
      heading: "3. Lies die Schräge, bevor du schlägst",
      blocks: [
        {
          type: "p",
          text: "Rampen und Hügel drücken den Ball die ganze Zeit bergab, solange er auf ihnen rollt. Bergauf brauchst du mehr Kraft, als du denkst, und der Ball rollt zurück, wenn er zu kurz ist. Bergab brauchst du viel weniger. Läuft eine Schräge quer zu deiner Linie, zielst du auf die höhere Seite und lässt die Schräge den Ball zum Loch hinunterbringen.",
        },
        {
          type: "p",
          text: "Auf GameLake zeigen die auf eine Schräge gemalten Pfeile, in welche Richtung sie drückt, und sie wandern langsam bergab.",
        },
      ],
    },
    {
      heading: "4. Pass Windmühlen und bewegliche Hindernisse ab",
      blocks: [
        {
          type: "p",
          text: "Windmühlenflügel und bewegliche Baumstämme schicken den Ball zurück, wenn sie im Weg sind, sobald er ankommt. Schlag nicht in dem Moment, in dem du bereit bist: Schau dem Hindernis eine Runde lang zu, zähl den Rhythmus mit und schlag so, dass der Ball die Lücke erreicht, kurz nachdem ein Flügel oder der Stamm vorbei ist. Denk daran, dass der Ball einen Moment braucht, bis er dort ist.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 85,
                shots: [{ angle: 242.5, power: 87.5, tick: 0 }],
              },
              alt: "Eine Bahn mit Banden und einem Baumstamm, der quer durch die Mitte gleitet. Eine limettengrüne gepunktete Linie führt vom Abschlag zur linken Bande, prallt hinter dem Stamm nach oben ab und ins Loch.",
              caption:
                "Über die linke Bande gespielt, rollt der Ball am Stamm vorbei und hinein.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 69,
                shots: [{ angle: 257, power: 87.5, tick: 0, tone: "bad" }],
              },
              alt: "Dieselbe Bahn. Eine orange gepunktete Linie führt vom Abschlag gegen den Stamm und kommt zurück Richtung Abschlag.",
              caption:
                "Im selben Moment gerade hinauf: Der Stamm ist im Weg und schickt ihn zurück.",
            },
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 72,
                rows: [2, 10],
                shots: [{ angle: 242, power: 72.5, tick: 0 }],
              },
              alt: "Eine Bahn, die von einer Steinmauer mit einer Windmühlennabe in der Mitte geteilt wird, mit einer Lücke auf jeder Seite. Eine limettengrüne gepunktete Linie schlüpft durch die linke Lücke zwischen den Flügeln.",
              caption:
                "Richtig abgepasst, schlüpft der Ball durch die Lücke zwischen den Flügeln.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 67,
                rows: [2, 10],
                shots: [{ angle: 244, power: 47.5, tick: 0, tone: "bad" }],
              },
              alt: "Dieselbe Windmühle. Eine sanftere orange gepunktete Linie erreicht die Lücke, als gerade ein Flügel herunterschwingt, und wird zurückgeschlagen.",
              caption:
                "Langsamer, also später: Ein Flügel kommt zuerst und schlägt ihn zurück.",
            },
          ],
        },
      ],
    },
    {
      heading: "5. Spiel am Wasser auf Sicherheit",
      blocks: [
        {
          type: "p",
          text: "Wasser kostet dich den Schlag und einen Strafschlag, und du spielst noch einmal von derselben Stelle. Wenn die Linie zum Loch an einem offenen Rand entlangführt, ist es meistens besser, in die sichere Mitte der Bahn zu spielen und zwei Schläge zu nehmen, als auf einen zu pokern. Heb dir die mutigen Schläge für Bahnen mit Banden ringsum auf.",
        },
        {
          type: "p",
          text: "Bei schmalen Stegen und Steinbrücken kommt es auf die Richtung an, also nimm dir einen Moment, um den Pfeil gerade auszurichten. Bumper dagegen schleudern den Ball kräftig weg: Schlag nicht in ihre Nähe, außer du willst sie nutzen.",
        },
      ],
    },
    {
      heading: "6. Sand: drum herum oder fester schlagen",
      blocks: [
        {
          type: "p",
          text: "Sand stoppt einen Ball sehr schnell. Mitten hindurch klappt selten, also such eine Linie drum herum, oft über eine Seitenbande. Landest du doch im Sand, schlag deutlich fester als sonst, um herauszukommen.",
        },
      ],
    },
    {
      heading: "7. Ein Ass vorbereiten",
      blocks: [
        {
          type: "ul",
          items: [
            "**Wähl deine Bahnen.** Asse sind auf kurzen Bahnen mit freier Linie oder einer einzigen Bande realistisch. Auf langen Bahnen mit Wasser spielst du auf Par.",
            "**Finde zuerst die Linie,** dann schätz die Kraft. Stell dir vor, wie der Ball knapp hinter dem Loch liegen bleibt.",
            "**Nutze die hintere Bande.** Auf Bahnen mit einer Bande direkt hinter dem Loch kann ein Ball, der etwas zu schnell ist, davon zurückprallen und trotzdem fallen.",
            "**Wiederhol, was geklappt hat.** Auf einem Platz, den du wieder spielst (wie Leicht, Mittel und Schwer auf GameLake), merk dir den Schlag, der beim letzten Mal drin war.",
          ],
        },
      ],
    },
    {
      heading: "8. Üben mit Zeig's mir",
      blocks: [
        {
          type: "p",
          text: "Drück in [Minigolf](/de/spiele/minigolf-spielen/) auf GameLake auf **Zeig's mir**, und Hops, die Schildkröte, probiert Hunderte Schläge mit der echten Spielphysik aus, behält die, die auch dann noch klappen, wenn deine Hand ein wenig zittert, und zeichnet die beste Linie und Stärke auf den Platz. Er sagt auch, warum: „Spiel über die linke Bande, damit der Ball zurück zum Loch rollt. Diese Linie rollt am Baumstamm vorbei.“ Tippe auf **Schlagen**, um den Schlag zu spielen (auf Bahnen mit Baumstämmen oder Windmühlen wartet Hops auf den Moment, den er geplant hat), schau zu, was passiert, und versuch den nächsten selbst. Eine Runde mit Zeig's mir zählt als Training und taucht deshalb weder bei deinem Rekord noch in der Bestenliste auf.",
        },
        {
          type: "p",
          text: "Fang auf Leicht an, wo eine gepunktete Linie zeigt, wohin jeder Schlag anfangs rollt, steig dann auf Mittel und Schwer um und probier den Platz im Modus Täglich, um dein Ergebnis mit allen anderen zu vergleichen. Neu im Spiel? Fang mit den [Minigolf-Regeln](/de/ratgeber/minigolf-regeln/) an.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist das Geheimnis beim Minigolf?",
      "Die Tempokontrolle. Ein langsam rollender Ball fällt auch dann hinein, wenn er leicht neben der Linie liegt, ein schneller springt übers Loch. Spiel so, dass er knapp hinter dem Loch liegen bleiben würde, und nutze die Banden für Bandenschläge.",
    ],
    [
      "Wie spielt man beim Minigolf über die Bande?",
      "Behandle die Bande wie einen Spiegel: Der Ball prallt im selben Winkel ab, in dem er sie trifft. Ziel auf den Punkt der Bande, der den Ball Richtung Loch schickt, und gib für jeden Abprall etwas mehr Kraft.",
    ],
    [
      "Wie schafft man beim Minigolf ein Ass?",
      "Such dir kurze Bahnen mit freier Linie oder einer einfachen Bande, finde zuerst die Linie und schlag dann gerade so fest, dass der Ball knapp hinter dem Loch liegen bleiben würde. Eine Bande direkt hinter dem Loch kann einen etwas zu schnellen Ball auffangen.",
    ],
    [
      "Wie kommt man an der Windmühle vorbei?",
      "Schau den Flügeln eine Runde lang zu und schlag dann so, dass der Ball die Lücke erreicht, kurz nachdem ein Flügel vorbei ist. Auf GameLake schickt ein Flügel den Ball nur zurück, ohne Strafe.",
    ],
    [
      "Sollte man beim Minigolf fest schlagen?",
      "Meistens nicht. Feste Schläge helfen bergauf, im Sand oder bei langen Bandenschlägen, aber ein zu schneller Ball springt übers Loch und kann ins Wasser rollen.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
