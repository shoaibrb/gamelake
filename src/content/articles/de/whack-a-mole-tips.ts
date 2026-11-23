import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "whack-a-mole-tips",
  slug: "hau-den-maulwurf-tipps",
  game: "whackamole",
  title: "Hau den Maulwurf Tipps: So knackst du den Highscore",
  seoTitle: "Hau den Maulwurf Tipps für den Highscore | GameLake",
  description:
    "Mehr Punkte bei Hau den Maulwurf: Combos aufbauen, goldene Maulwürfe zuerst, den ältesten Maulwurf zuerst, Hand in der Mitte und nie das Maulwurfbaby hauen.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Für einen Highscore bei Hau den Maulwurf **hältst du deine Combo am Leben**: Keinen einzigen Maulwurf entkommen zu lassen, bringt mehr als Tempo. Hau **goldene Maulwürfe zuerst**, nimm bei zwei Maulwürfen **den, der zuerst kam**, lass deine Hand **in der Mitte** des Felds ruhen und **hau nie das Maulwurfbaby**, denn es kostet Punkte und setzt deine Combo zurück.",
  sections: [
    {
      heading: "1. Wisse, was jedes Auftauchen wert ist",
      blocks: [
        {
          type: "p",
          text: "Bei Hau den Maulwurf auf GameLake dauert eine Runde 60 Sekunden, und drei Arten von Dingen tauchen aus den Löchern auf. Bevor du über Tempo nachdenkst, hilft es, genau zu wissen, was jedes davon mit deinen Punkten macht:",
        },
        {
          type: "table",
          head: ["Wer auftaucht", "Punkte", "Was sonst passiert"],
          rows: [
            ["Brauner Maulwurf", "10", "Erhöht deine Combo um 1"],
            [
              "Goldener Maulwurf (mit Krone)",
              "50",
              "Erhöht deine Combo um 1 und versteckt sich früher als ein brauner Maulwurf",
            ],
            [
              "Schlafendes Maulwurfbaby (blaue Schlafmütze)",
              "−25",
              "Setzt deine Combo auf null zurück",
            ],
            ["Leeres Loch", "0", "Nichts: Ein Fehlschlag kostet keine Punkte"],
          ],
          caption:
            "Punkte vor dem Combo-Multiplikator. Die Punktzahl fällt nie unter null.",
        },
        {
          type: "p",
          text: "Zwei Dinge fallen auf. Ein goldener Maulwurf ist so viel wert wie **fünf** braune, also ist er immer das erste Ziel. Und ein Schlag auf ein leeres Loch kostet nichts, du darfst also ruhig früh zuschlagen, wenn du sicher bist, dass gleich ein Loch aufgeht. Der einzige Schlag, der wehtut, ist der auf das Maulwurfbaby.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "whackamole",
            holes: 9,
            up: [
              { hole: 1, kind: "mole" },
              { hole: 3, kind: "gold", ring: "lime", label: "1" },
              { hole: 8, kind: "turtle", ring: "orange" },
            ],
          },
          alt: "Ein Feld mit neun Löchern. Ein goldener Maulwurf im mittleren linken Loch ist limettengrün eingekreist und mit 1 markiert. Hinten ist ein brauner Maulwurf oben. Das Maulwurfbaby mit Schlafmütze unten rechts ist orange eingekreist.",
          caption:
            "Erst Gold (limettengrüner Ring), dann der braune Maulwurf. Der orange Ring heißt Finger weg: Das ist das Maulwurfbaby.",
        },
      ],
    },
    {
      heading: "2. Deine Combo zählt mehr als dein Tempo",
      blocks: [
        {
          type: "p",
          text: "Jeder Maulwurf, den du in Folge triffst, erhöht deine **Combo**, und eine lange Combo vervielfacht die Punkte jedes weiteren Maulwurfs. Der Multiplikator steht neben deiner Punktzahl (×1, ×2, ×3 oder ×4):",
        },
        {
          type: "table",
          head: [
            "Maulwürfe in Folge",
            "Multiplikator",
            "Ein brauner Maulwurf bringt",
            "Ein goldener Maulwurf bringt",
          ],
          rows: [
            ["1–4", "×1", "10", "50"],
            ["5–9", "×2", "20", "100"],
            ["10–19", "×3", "30", "150"],
            ["20 oder mehr", "×4", "40", "200"],
          ],
        },
        {
          type: "p",
          text: "Die Combo endet, wenn **sich ein brauner oder goldener Maulwurf versteckt, ohne getroffen zu werden**, oder wenn du das Maulwurfbaby haust. Ein Schlag ins leere Loch unterbricht sie nicht. Das verändert, wie du spielen solltest: Zwanzig braune Maulwürfe in einer ununterbrochenen Serie bringen **480 Punkte**, dieselben zwanzig in kurzen Serien zu je vier nur 200. Einen Maulwurf mitten in einer langen Serie entwischen zu lassen, kostet dich viel mehr als die 10 Punkte, die er wert war.",
        },
        {
          type: "tip",
          text: "Wenn viel los ist, ist es besser, jeden Maulwurf ruhig ein bisschen später zu treffen, als zu hetzen, einen zu verpassen und eine Combo von ×3 oder ×4 zu verlieren.",
        },
      ],
    },
    {
      heading: "3. Sind zwei Maulwürfe draußen, hau zuerst den älteren",
      blocks: [
        {
          type: "p",
          text: "Im Lauf der Runde tauchen Maulwürfe öfter auf und bleiben kürzer oben, du siehst also oft zwei oder drei gleichzeitig. Die meisten hauen den, der am nächsten ist. Besser ist die Regel: Hau **den, der zuerst kam**. Er versteckt sich als Erster, und ein entwischter Maulwurf beendet deine Combo. Der neuere ist einen Moment später noch da.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "whackamole",
            holes: 9,
            up: [
              { hole: 2, kind: "mole", low: true, label: "1", ring: "lime" },
              { hole: 6, kind: "mole", label: "2" },
            ],
            arrows: [[2, 6]],
          },
          alt: "Zwei Maulwürfe sind draußen. Der hinten rechts sinkt schon in sein Loch und ist mit 1 und einem limettengrünen Ring markiert. Der vorne links ist ganz draußen und mit 2 markiert. Ein Pfeil führt vom ersten zum zweiten.",
          caption:
            "Der Maulwurf hinten rechts sinkt schon: Hau ihn zuerst (1), dann wechsel zum Maulwurf vorne links (2).",
        },
        {
          type: "p",
          text: "Ein Maulwurf, der zu sinken beginnt, ist das deutlichste Zeichen: Er hat nur noch einen Sekundenbruchteil. Goldene Maulwürfe sind die Ausnahme. Sie verstecken sich früher als braune und sind fünfmal so viel wert, also geh zuerst auf Gold und kümmere dich dann um den Rest.",
        },
      ],
    },
    {
      heading: "4. Lass deine Hand in der Mitte ruhen",
      blocks: [
        {
          type: "p",
          text: "Die meisten Menschen reagieren auf etwas, das sie sehen, in etwa einer Viertelsekunde, und dann muss der Finger oder die Maus noch den Weg zurücklegen. An der Reaktion kannst du wenig ändern, aber den Weg kannst du verkürzen. Bring deinen Finger (oder die Maus) zwischen den Treffern zurück in die **Mitte** des Felds. Von dort ist jedes Loch nur eine kurze Bewegung entfernt, und kein Loch ist weit weg von dort, wo du warst.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "whackamole",
            holes: 9,
            rest: true,
            up: [{ hole: 0, kind: "mole" }],
          },
          alt: "Neun Löcher mit einem gestrichelten Kreis in der Mitte des Felds, über dem mittleren Loch. Im Loch hinten links ist ein Maulwurf oben.",
          caption:
            "Heimatbasis: Kehr nach jedem Treffer zum gestrichelten Kreis in der Mitte zurück.",
        },
        {
          type: "p",
          text: "Auf dem Handy oder Tablet probier es mit **zwei Daumen**: einer für die linke Spalte, einer für die rechte, und die Mitte nimmt der, der gerade frei ist. GameLake erkennt mehrere Finger gleichzeitig, zwei Maulwürfe, die zusammen auftauchen, kannst du also auch zusammen hauen. Am Computer ist die Tastatur oft schneller als die Maus: Die Tasten **Q W E**, **A S D** und **Y X C** entsprechen den drei Lochreihen (auf Leicht den oberen beiden).",
        },
      ],
    },
    {
      heading: "5. Hau nie das Maulwurfbaby",
      blocks: [
        {
          type: "p",
          text: "Das schlafende Maulwurfbaby ist das Einzige im Spiel, das Tempo bestraft. Es zu hauen kostet 25 Punkte und löscht deine Combo, ein einziger unachtsamer Schlag während einer Serie mit ×4 kann dich also Hunderte Punkte kosten. Maulwurfbabys bleiben außerdem länger oben als Maulwürfe und kommen später in der Runde häufiger, genau dann, wenn du am schnellsten schlägst.",
        },
        {
          type: "ul",
          items: [
            "**Lerne es zu erkennen.** Das Maulwurfbaby ist kleiner und heller als die anderen, hat die Augen zu und trägt eine blaue Schlafmütze. Die Maulwürfe zum Hauen sind hellwach und braun (oder golden).",
            "**Erst schauen, dann hauen.** Taucht im Augenwinkel eine blaue Schlafmütze auf, ist das dein Zeichen, für einen Sekundenbruchteil langsamer zu werden.",
            "**Lass es in Ruhe.** Um das Maulwurfbaby musst du dich nie kümmern. Es sinkt von selbst wieder ab, und es gehen zu lassen kostet nichts.",
          ],
        },
      ],
    },
    {
      heading: "6. Wähl das richtige Level und übe klug",
      blocks: [
        {
          type: "p",
          text: "Jedes Level verändert Feld und Tempo. Auf **Leicht** gibt es 6 Löcher, und die Maulwürfe bleiben anfangs fast zwei Sekunden oben. **Mittel** hat 9 Löcher und bis zu drei Maulwürfe gleichzeitig. **Schwer** hat 9 Löcher, und gegen Ende der Runde verstecken sich die Maulwürfe schon nach etwa einer halben Sekunde, dazu kommen mehr Maulwurfbabys. Sterne gibt es für deine Punktzahl auf jedem Level, eine Runde mit drei Sternen auf Leicht ist also ein tolles Ziel, bevor du aufsteigst.",
        },
        {
          type: "p",
          text: "Schalte **Zeig's mir** ein, um mit Hops zu üben: Er zeigt dir das nächste Loch, aus dem ein Maulwurf kommt, schon bevor es passiert, warnt dich, wenn das Maulwurfbaby auftaucht, und macht die Runde etwas langsamer. Runden mit Hilfe zählen nicht für deinen Rekord, du kannst also frei ausprobieren. Wenn du so weit bist, bekommen im Modus **Täglich** alle dieselben Maulwürfe in denselben Löchern, das ist der fairste Weg, Punkte mit Freunden zu vergleichen, und im Tab **Wettlauf** spielst du gleichzeitig dieselbe Runde wie jemand anderes und seht beide live die Punkte des anderen.",
        },
        {
          type: "p",
          text: "Neu im Spiel oder neugierig, woher es kommt? Lies, [was Hau den Maulwurf ist und wie es entstand](/de/ratgeber/was-ist-hau-den-maulwurf/), dann [spiel Hau den Maulwurf](/de/spiele/hau-den-maulwurf/) und schau, wie lange du die Combo am Laufen hältst.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie bei Hau den Maulwurf?",
      "Halte deine Combo am Leben: Hau jeden Maulwurf, bevor er sich versteckt, goldene zuerst, bei zweien zuerst den älteren, und nie das Maulwurfbaby. Eine lange Combo vervielfacht deine Punkte bis zum Vierfachen.",
    ],
    [
      "Kostet ein Fehlschlag Punkte?",
      "Nein. Ein Schlag ins leere Loch kostet nichts und unterbricht deine Combo nicht. Weh tut nur, einen Maulwurf entkommen zu lassen (das beendet die Combo) oder das Maulwurfbaby zu hauen (−25 Punkte, und die Combo endet).",
    ],
    [
      "Wie viele Punkte bringt ein goldener Maulwurf?",
      "50 Punkte, fünfmal so viel wie ein brauner, vor dem Combo-Multiplikator. Mit einer Combo von ×4 bringt ein goldener Maulwurf 200.",
    ],
    [
      "Ist man mit Maus oder Tastatur schneller?",
      "Für viele ist die Tastatur schneller, weil jedes Loch seine eigene Taste hat und deine Hand keinen Weg zurücklegen muss: Q W E, A S D und Y X C entsprechen den Lochreihen.",
    ],
    [
      "Warum verliere ich meine Combo immer gegen Ende?",
      "Wenn die 60 Sekunden ablaufen, tauchen Maulwürfe öfter auf und verstecken sich früher, also sind zwei oder drei gleichzeitig oben. Hau den, der zuerst kam, weil er sich zuerst versteckt, und lass dich nicht vom Maulwurfbaby verführen.",
    ],
  ],
  related: [
    "what-is-whack-a-mole",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
