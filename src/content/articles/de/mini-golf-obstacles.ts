import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-obstacles",
  slug: "minigolf-hindernisse",
  game: "minigolf",
  title: "Minigolf-Hindernisse: alle Arten und wie du sie meisterst",
  seoTitle: "Minigolf-Hindernisse und wie du jedes meisterst | GameLake",
  description:
    "Alle Minigolf-Hindernisse und wie du sie schaffst: Hänge, Bumper, Windmühlen, Drehkreuze, Loren, Sand, Kies, Wasser, Abgründe, Brücken und Schanzen.",
  published: "2026-11-14",
  updated: "2026-11-14",
  answer:
    "Minigolf-Hindernisse lassen sich in wenige Gruppen teilen: **Hänge und Rampen**, die den Ball schneller oder langsamer machen, **Bumper und Wände**, an denen er abprallt, **Drehendes** wie Windmühlen und Drehkreuze, **Bewegliches** wie rutschende Stämme und Loren, **langsamer Boden** wie Sand und Kies, und **Gefahren** wie Wasser und Abgründe, die einen Schlag kosten. Für jedes gibt es eine einfache Antwort: erst beobachten, dann die Kraft wählen.",
  sections: [
    {
      heading: "1. Hänge, Hügel und Rampen",
      blocks: [
        {
          type: "p",
          text: "Der Hang ist das häufigste Hindernis und am leichtesten falsch einzuschätzen. Bergauf verliert der Ball Tempo, bergab gewinnt er welches, und am Hang bleibt er nie liegen: Ein Putt, der auf halber Höhe stehen bleibt, rollt ganz zurück. Eine Schüssel, die zum Loch hin abfällt, macht das Gegenteil und zieht alles zum Loch.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 13, crop: [-2, 36], shots: [{ angle: 94, power: 88 }] },
          alt: "Bahn 13 der Canyon-Tafelberge, Die Schüssel, von oben: ein breites grünes Feld mit Sandstein-Banden, Pfeile zeigen, dass der Boden zur Mitte hin abfällt, links der Mitte steht eine runde Felssäule und um das Loch herum kleine rote Bumper. Eine limettengrüne Punktlinie führt vom Abschlag unten über ein Turbofeld, links an dem Felsen vorbei und in einem Bogen ins Loch.",
          caption: "Die Schüssel auf den Canyon-Tafelbergen: Das Feld fällt zum Loch hin ab, der Ball muss nur die Mulde erreichen.",
        },
        {
          type: "tip",
          text: "Bergauf fester schlagen, als es sich richtig anfühlt, bergab sanfter. Führt eine Rampe auf höheres Gelände, sorg dafür, dass der Ball oben ankommt: Bleibt er auf der Rampe stehen, rollt er zu deinen Füßen zurück.",
        },
      ],
    },
    {
      heading: "2. Bumper, Pfosten und Wände",
      blocks: [
        {
          type: "p",
          text: "Wände und Banden schicken den Ball ungefähr im selben Winkel zurück, in dem er auftrifft, wie ein Spiegel. Deshalb eignen sie sich für Bandenschläge um Kurven. Bumper sind anders: Sie schleudern den Ball schneller weg, als er ankam, sodass sogar ein sanfter Putt in ihrer Nähe zur anderen Seite fliegen kann.",
        },
        {
          type: "ul",
          items: [
            "**Banden:** Ziel auf den Punkt, der den Ball zum Loch spiegelt, und gib für jeden Abpraller etwas mehr Kraft.",
            "**Bumper:** Halte Abstand, wenn du den Schwung nicht willst, und schlag nie fest direkt auf einen.",
            "**Wände quer über die Bahn:** Such die Lücke und spiel hindurch; ein Zickzack aus Wänden sind meist zwei oder drei leichte Schläge statt eines schweren.",
          ],
        },
      ],
    },
    {
      heading: "3. Windmühlen und Drehkreuze",
      blocks: [
        {
          type: "p",
          text: "Drehende Hindernisse versperren den Weg einen Teil der Zeit. Die Flügel einer Windmühle schließen ab und zu ihren Tunnel; die Arme eines Drehkreuzes fegen im Kreis und schlagen den Ball weg, an den Enden fester als nahe der Mitte.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, crop: [12, 44] },
          alt: "Bahn 6 der Canyon-Tafelberge, Wagenrad, von oben: Ein hölzernes Rad mit vier Speichen dreht sich mitten auf dem Feld vor dem Loch, mit einem Felsen auf jeder Seite und vier kleinen roten Bumpern.",
          caption: "Wagenrad: Vier Speichen drehen sich vor dem Loch. Schau eine Umdrehung zu und putte dann so, dass der Ball das Rad kurz nach einer Speiche erreicht.",
        },
        {
          type: "p",
          text: "Schau dem Hindernis eine ganze Runde zu, bevor du schlägst. Der Ball braucht einen Moment bis dorthin, also starte ihn kurz bevor die Lücke aufgeht. Gibt es einen Weg drumherum, wie den freien Rasen neben einem Drehkreuz, ist das oft die sicherere Wahl.",
        },
      ],
    },
    {
      heading: "4. Bewegliche Hindernisse",
      blocks: [
        {
          type: "p",
          text: "Rutschende Stämme, Grubenloren, Steppenläufer und rollende Felsen überqueren die Bahn auf festem Weg und in festem Takt. Sie kosten keinen Schlag, aber ein Treffer bringt deinen Ball von der Linie ab, manchmal weit.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 12, crop: [-2, 32], tick: 515, shots: [{ angle: 89, power: 86, tick: 0, tone: "bad" }] },
          alt: "Bahn 12 der Canyon-Tafelberge, Grubenlore, von oben: Zwei Loren auf Schienen überqueren das Feld von Seite zu Seite. Eine orange Punktlinie führt vom Abschlag gerade nach oben und trifft die hintere Lore genau in dem Moment, in dem sie die Linie kreuzt.",
          caption: "Falsches Timing: Die zweite Lore kommt genau mit dem Ball an. Eine Sekunde früher oder später schlagen, und er kommt durch.",
        },
        {
          type: "p",
          text: "Der Trick ist derselbe wie bei der Windmühle, nur seitlich: Achte darauf, wo das Hindernis sein wird, wenn dein Ball ankommt, nicht wo es jetzt ist. Kreuzen zwei Hindernisse mit verschiedenem Tempo, richte dich nach dem hinteren und lass das vordere zuerst vorbei.",
        },
      ],
    },
    {
      heading: "5. Sand, Kies und anderer langsamer Boden",
      blocks: [
        {
          type: "p",
          text: "Sand stoppt einen Ball schnell und Kies bremst ihn stark. Beides kann aus einem guten Putt einen zu kurzen machen, also umspielen oder fest genug schlagen, um hindurchzurollen. Versuch nie, den Ball direkt vor einem Bunker zu stoppen: Rollt er etwas zu weit, liegt er im Sand und der nächste Schlag braucht viel Kraft.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, crop: [-2, 30], shots: [{ angle: 86, power: 100 }] },
          alt: "Bahn 8 der Canyon-Tafelberge, Trockenes Flussbett, von oben: Zwei braune Kiesstreifen ziehen sich schräg über das grüne Feld. Eine limettengrüne Punktlinie führt vom Abschlag über eine kleine Holzschanze, fliegt über den ersten Kiesstreifen und landet auf dem Rasen dahinter.",
          caption: "Trockenes Flussbett: Die Schanze nahe dem Abschlag lässt einen Putt mit voller Kraft glatt über das erste Kiesbett fliegen.",
        },
      ],
    },
    {
      heading: "6. Wasser, Abstürze und Abgründe",
      blocks: [
        {
          type: "p",
          text: "Gefahren sind die einzigen Hindernisse, die einen Schlag kosten. Bei [Minigolf](/de/spiele/minigolf-spielen/) auf GameLake kommt ein Ball aus dem Teich oder einem Abgrund dorthin zurück, wo du geschlagen hast, plus ein Schlag. Die Abgründe auf den Canyon-Tafelbergen haben keine Bande, ein Ball, der von der Linie abkommt, fällt einfach hinein.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 90, power: 100 }] },
              alt: "Bahn 3 der Canyon-Tafelberge, Seilbrücke, von oben: Ein dunkler Abgrund zieht sich über das Feld, darüber eine Plankenbrücke, am rechten Ende ein Durchgang aus Rasen und davor eine Schanze. Eine limettengrüne Punktlinie führt gerade über die Brücke und hält auf dem Rasen dahinter.",
              caption: "Gerade über die Mitte der Brücke: sicher.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 84, power: 100, tone: "bad" }] },
              alt: "Dieselbe Bahn. Eine orange Punktlinie startet an derselben Stelle etwas nach rechts, verfehlt die Brücke seitlich und endet im Abgrund, wo ein oranger Ring den Ball markiert.",
              caption: "Ein paar Grad daneben: Der Ball verfehlt die Planken und stürzt ab.",
            },
          ],
        },
        {
          type: "tip",
          text: "Auf schmalen Brücken zählt das Zielen, nicht die Kraft. Richte den Putt vor dem Loslassen gerade an den Planken aus, und ist die Linie riskant, sind zwei sichere Schläge um die Gefahr herum besser als einer, der mit einer Strafe endet.",
        },
      ],
    },
    {
      heading: "7. Schanzen",
      blocks: [
        {
          type: "p",
          text: "Eine Sprungschanze wirft einen schnellen Ball in die Luft, über Abgründe, Wände und langsamen Boden. Ein langsamer Ball rollt einfach drüber, also ist eine Schanze eine Kraftprobe: zu sanft, und der Ball landet zu kurz, vielleicht genau im Abgrund, den du überfliegen wolltest; zu fest, und er kann über die Landestelle hinausfliegen.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 77, power: 92 }] },
              alt: "Bahn 16 der Canyon-Tafelberge, Zwei Brücken, von oben: Zwei dunkle Abgründe ziehen sich über das Feld, jeder mit einer Plankenbrücke, und nahe dem Abschlag steht eine Schanze mit einem Turbofeld davor. Eine limettengrüne Punktlinie führt über das Turbofeld, die Schanze hinauf, fliegt über den ersten Abgrund und rollt weiter über die zweite Brücke.",
              caption: "Kräftig übers Turbofeld und die Schanze hinauf: Der Ball überfliegt den ersten Abgrund und rollt weiter über die zweite Brücke.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 73, power: 60, tone: "bad" }] },
              alt: "Dieselbe Bahn. Eine orange Punktlinie nimmt die Schanze zu langsam und endet im ersten Abgrund, markiert mit einem orangen Ring.",
              caption: "Zu sanft: Der Ball hebt ab, landet aber im Abgrund.",
            },
          ],
        },
        {
          type: "p",
          text: "Turbofelder vor einer Schanze sind zum Helfen da: Roll gerade hindurch auf die Rampe zu. Bist du nicht sicher, ob die Kraft reicht, gibt es immer noch die Brücke.",
        },
      ],
    },
    {
      heading: "Probier sie alle auf den Canyon-Tafelbergen aus",
      blocks: [
        {
          type: "p",
          text: "Alle Hindernisse aus diesem Ratgeber findest du in [Minigolf](/de/spiele/minigolf-spielen/) auf GameLake, kostenlos im Browser. Wähl unter dem Spiel die **Canyon-Tafelberge** für 18 große Bahnen auf roten Tafelbergen mit Schanzen, Abgründen, Seilbrücken, Loren und Felsen, oder den Seerosensee für Windmühlen, hohle Stämme und Teiche. Drück auf **Zeig's mir**, und Hops plant einen Putt mit der echten Physik und zeichnet ihn auf die Bahn.",
        },
        {
          type: "p",
          text: "Neu im Spiel? Fang mit den [Minigolf-Regeln](/de/ratgeber/minigolf-regeln/) an und werde dann mit unseren [Minigolf-Tipps](/de/ratgeber/minigolf-tipps/) besser.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie heißen die Hindernisse beim Minigolf?",
      "Die häufigsten sind Hänge oder Hügel, Rampen, Bumper, Wände, Windmühlen, Drehkreuze, Tunnel, Brücken, bewegliche Hindernisse wie rutschende Stämme, Sandbunker und Wasserhindernisse. Größere Plätze haben dazu Schanzen und Abgründe.",
    ],
    [
      "Was ist das schwierigste Minigolf-Hindernis?",
      "Meist eine Gefahr, die einen Schlag kostet, wie Wasser oder ein Abgrund ohne Bande, auf einer schmalen Linie. Timing-Hindernisse wie Windmühlen wirken anfangs schwer, werden aber leicht, wenn du vor dem Schlag eine Umdrehung zuschaust.",
    ],
    [
      "Wie kommt man beim Minigolf an einer Windmühle oder einem Drehkreuz vorbei?",
      "Schau eine Umdrehung zu und putte dann so, dass der Ball genau ankommt, wenn die Lücke aufgeht, oder kurz nachdem ein Arm vorbei ist. Der Ball braucht einen Moment bis dorthin, also starte ihn etwas früher.",
    ],
    [
      "Was passiert, wenn der Ball von der Bahn fällt?",
      "Bei den meisten Minigolfplätzen kostet ein Ball im Wasser oder neben der Bahn einen Schlag, und du spielst von dort weiter, wo du geschlagen hast. Auf den Canyon-Tafelbergen von GameLake passiert genau das auch, wenn der Ball in einen Abgrund fällt.",
    ],
    [
      "Wie benutzt man beim Minigolf eine Sprungschanze?",
      "Schlag kräftig und gerade auf die Schanze: Nur ein schneller Ball hebt ab. Nutz das Turbofeld davor, und wenn die Kraft nicht reicht, nimm die Brücke oder den langen Weg.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
