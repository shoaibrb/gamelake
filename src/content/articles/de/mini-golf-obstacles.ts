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
          diagram: { kind: "lakegolf", course: "frost", hole: 1, shots: [{ angle: 90.125, power: 94.9 }] },
          alt: "Bahn 1 von Frostgipfel, Erste Spuren, von oben: eine lange verschneite Piste vom Abschlag hinunter zum Loch, mit einem Turbofeld gleich hinter dem Abschlag. Eine hellgrüne gepunktete Linie läuft über das Turbofeld, die Piste hinunter und bleibt neben dem Loch liegen.",
          caption: "Erste Spuren auf Frostgipfel: die Piste fällt zum Loch hin ab, also wird ein Putt, der zu sanft aussieht, unterwegs schneller.",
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
          diagram: { kind: "lakegolf", course: "neon", hole: 8 },
          alt: "Bahn 8 von Neonstadt, Drehkreuz, von oben: zwei Wände queren das Feld, jede mit einer Tür in der Mitte, in der sich ein Drehbalken dreht, und Bumpern an den Seiten. Das Loch liegt hinter der zweiten Wand.",
          caption: "Drehkreuz in Neonstadt: in jeder Tür dreht sich ein Balken. Schau ihm eine Runde zu und putte so, dass der Ball kurz nach einem Arm an der Tür ankommt.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 4, tick: 191, shots: [{ angle: 342, power: 95, tone: "bad", tick: 0 }] },
          alt: "Bahn 4 der Canyon-Tafelberge, Lorenkreuzung, von oben: eine Laderampe am Abschlag mit einer Lücke in ihrer Kante, und zwei Loren, die auf Gleisen über die untere Ebene hin und her fahren. Eine orange gepunktete Linie fällt von der Rampe, trifft auf dem Gleis eine Lore und prallt zurück.",
          caption: "Schlechtes Timing: die Lore kommt genau mit dem Ball an. Sieh beiden Loren einmal zu und putte dann in die Lücke.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 2 },
          alt: "Bahn 2 der Canyon-Tafelberge, Serpentinen, von oben: drei lange Ebenen, die stufenweise abfallen, mit Lücken in den Kanten an wechselnden Enden, und ein Streifen brauner Kies auf der unteren Ebene auf dem Weg zum Loch.",
          caption: "Serpentinen: Der Kies auf der untersten Ebene liegt genau auf der Linie zum Loch. Geh drum herum oder putte fest genug, um gerade durchzurollen.",
        },
      ],
    },
    {
      heading: "6. Wasser, Abstürze und Abgründe",
      blocks: [
        {
          type: "p",
          text: "Gefahren sind die einzigen Hindernisse, die einen Schlag kosten. Bei [Minigolf](/de/spiele/minigolf-spielen/) auf GameLake kommt ein Ball aus dem Teich oder einem Abgrund dorthin zurück, wo du geschlagen hast, plus ein Schlag. Die Abgründe auf den Canyon-Tafelbergen haben keine Bande, ein Ball, der von der Linie abkommt, fällt einfach hinein. Ein Absturz auf eine tiefere Ebene ist etwas anderes: Er kostet nichts, und du spielst dort weiter, wo der Ball liegt, mal eine Abkürzung, mal ein langer Umweg.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 1, power: 100 }] },
              alt: "Bahn 3 der Canyon-Tafelberge, Zwillingsbögen, von oben: ein dunkler Abgrund mitten auf der Bahn mit einer Plankenbrücke darüber. Eine hellgrüne gepunktete Linie läuft vom Abschlag gerade über die Brücke und bleibt auf dem Rasen dahinter liegen.",
              caption: "Gerade durch die Mitte der Brücke: sicher.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 5, power: 100, tone: "bad" }] },
              alt: "Dieselbe Bahn. Eine orange gepunktete Linie startet ein paar Grad daneben, verfehlt die Planken und endet im Abgrund, wo ein oranger Ring den Ball markiert.",
              caption: "Ein paar Grad daneben: Der Ball verfehlt die Planken und fällt.",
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
          text: "Eine Sprungschanze wirft einen schnellen Ball in die Luft, über Lücken, Wände und langsamen Boden. Ein langsamer Ball rollt einfach drüber, also ist eine Schanze eine Kraftprobe: zu sanft, und der Ball landet zu kurz, vielleicht auf einer tieferen Ebene weit vom Loch; zu fest, und er kann über die Landestelle hinausfliegen.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 90 }] },
              alt: "Bahn 6 der Canyon-Tafelberge, Tafelberg-Sprung, von oben: ein Canyon teilt den Tafelberg in zwei, mit einer schmalen Bretterbrücke am Ende, und ein Turbofeld und eine Sprungschanze am Rand auf der Abschlagseite. Eine hellgrüne Linie läuft über Turbofeld und Schanze, überfliegt den Canyon in langen Strichen und landet auf der anderen Seite.",
              caption: "Volle Kraft über Turbofeld und Schanze: der Ball überfliegt den Canyon und landet auf der anderen Seite.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 76, tone: "bad" }] },
              alt: "Dieselbe Bahn. Eine orange Linie nimmt die Schanze zu langsam, springt zu kurz und fällt in den Canyon, markiert mit einem orangen Ring.",
              caption: "Zu sanft: der Ball fällt in den Canyon, und du spielst mit einem Schlag mehr noch einmal vom Abschlag.",
            },
          ],
        },
        {
          type: "p",
          text: "Turbofelder vor einer Schanze sind zum Helfen da: Roll gerade hindurch auf die Rampe zu. Bist du nicht sicher, ob die Kraft reicht, gibt es immer noch die schmale Brücke über den Canyon.",
        },
      ],
    },
    {
      heading: "Probier sie alle auf den Canyon-Tafelbergen aus",
      blocks: [
        {
          type: "p",
          text: "Alle Hindernisse aus diesem Ratgeber findest du in [Minigolf](/de/spiele/minigolf-spielen/) auf GameLake, kostenlos im Browser. Wähl die **Canyon-Tafelberge** für 9 Rätsel-Bahnen auf gestaffelten roten Tafelbergen mit Abstürzen, Schanzen, Schlaglöchern, Drehbalken, Loren und Bumpern, Neonstadt für Drehbalken, oder den Seerosensee für Windmühlen, hohle Stämme und Teiche. Drück auf **Zeig's mir**, und Hops plant einen Putt mit der echten Physik und zeichnet ihn auf die Bahn.",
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
      "Bei den meisten Minigolfplätzen kostet ein Ball im Wasser oder neben der Bahn einen Schlag, und du spielst von dort weiter, wo du geschlagen hast. Auf den Canyon-Tafelbergen von GameLake ist das in einem Abgrund genauso, aber ein Absturz über eine Kante auf eine tiefere Ebene kostet nichts: Du spielst dort weiter, wo der Ball liegt.",
    ],
    [
      "Wie benutzt man beim Minigolf eine Sprungschanze?",
      "Schlag kräftig und gerade auf die Schanze: Nur ein schneller Ball hebt ab. Nutz das Turbofeld davor, und wenn die Kraft nicht reicht, nimm die Brücke oder den langen Weg.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
