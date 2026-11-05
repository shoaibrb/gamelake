import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "okey-strategy",
  slug: "okey-strategie",
  game: "okey",
  title: "Okey Strategie: 9 Tipps, um als Erster zu beenden",
  seoTitle: "Okey Strategie: Tipps und Tricks zum Gewinnen | GameLake",
  description:
    "Okey-Taktik, die gewinnt: Okey behalten, offene Paare bauen, die Nachbarn lesen, den rechten Spieler nicht füttern und wissen, wann sieben Paare lohnen.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Um bei Okey zu gewinnen, **wirf nie den Okey ab** (er ist ein geschenkter Joker für den nächsten Spieler), **behalte offene Paare** wie Rot 5-6, die an beiden Enden wachsen können, statt Lücken wie 5-7, und **achte darauf, was der Spieler rechts von dir nimmt**, damit du ihm nicht die Steine zuwirfst, die er braucht. Zähl die abgeworfenen Steine: Sind beide Exemplare eines Steins weg, ist jede Kombination tot, die darauf wartet. Mit fünf oder mehr Paaren schon am Anfang ist **der Weg über sieben Paare** oft schneller.",
  sections: [
    {
      heading: "1. Finde den Okey und behalte ihn",
      blocks: [
        {
          type: "p",
          text: "Sobald der Anzeiger aufgedeckt ist, zähl in seiner Farbe eins weiter und such diesen Stein auf deiner Steinbank. Beide Okeys sind Joker und machen aus jeder Fast-Kombination eine Kombination. **Wirf nie einen ab**: Der Spieler rechts von dir bekommt sonst einen Joker geschenkt.",
        },
      ],
    },
    {
      heading: "2. Offene Enden statt Lücken",
      blocks: [
        {
          type: "p",
          text: "Zwei Steine einer Farbe in Folge werden mit **jedem** der beiden Nachbarn zur Reihe: Rot 5-6 wartet auf eine 4 oder eine 7, insgesamt vier mögliche Steine. Zwei Steine mit einer Lücke brauchen **genau** den Stein dazwischen: Rot 5-7 wartet nur auf die rote 6, also zwei Steine.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Offen", tiles: ["r5", "r6"], note: "4 oder 7: 4 Steine" },
              { label: "Lücke", tiles: ["r5", "", "r7"], note: "nur 6: 2 Steine" },
            ],
            ring: ["0,0", "0,1"],
            warn: ["1,0", "1,2"],
          },
          alt: "Zwei Zeilen. Offen: rote 5 und rote 6, hellgrün umrandet, warten auf eine 4 oder eine 7, vier Steine. Lücke: rote 5 und rote 7, orange umrandet, warten nur auf eine 6, zwei Steine.",
          caption: "Ein offenes Paar wartet auf doppelt so viele Steine wie eine Lücke.",
        },
      ],
    },
    {
      heading: "3. Wirf zuerst einsame Steine ab",
      blocks: [
        {
          type: "p",
          text: "Wirf am Anfang der Runde Steine ab, die zu nichts passen: kein Nachbar in derselben Farbe, keine gleiche Zahl. Behalte Steine, die in zwei mögliche Kombinationen passen (eine rote 7 neben einer roten 6, die auch zu einer Gruppe aus 7ern kommen könnte); das sind deine flexibelsten Steine.",
        },
      ],
    },
    {
      heading: "4. Füttere nicht den Spieler rechts von dir",
      blocks: [
        {
          type: "p",
          text: "Alles, was du abwirfst, landet vor dem Spieler rechts von dir. Hat er vorhin eine blaue 8 von dir genommen, baut er wahrscheinlich mit Blau 7-9 oder mit 8ern. Eine blaue 7, eine blaue 9 oder eine weitere 8 abzuwerfen, kann ihm das Beenden schenken. Im Zweifel wirf einen Stein ab, den er vorher schon liegen gelassen hat.",
        },
      ],
    },
    {
      heading: "5. Lies den Spieler links von dir",
      blocks: [
        {
          type: "p",
          text: "Die Steine, die dein linker Nachbar abwirft, verraten, was er nicht braucht, und die Steine, die er aufnimmt, was er sucht. Wenn du seinen Stein nimmst, sehen auch alle anderen, was du sammelst. Nimm ihn also nur, wenn er eine Kombination vollendet oder zu einem starken Paar passt.",
        },
      ],
    },
    {
      heading: "6. Zähl die toten Steine",
      blocks: [
        {
          type: "p",
          text: "Es gibt nur zwei Exemplare jedes Steins. Sind beide roten 6er abgeworfen, kann deine Lücke Rot 5-7 ohne den Okey nie mehr gefüllt werden. Löse tote Kombinationen früh auf und nutze diese Steine für etwas, das noch zum Beenden führen kann.",
        },
      ],
    },
    {
      heading: "7. Wann sich sieben Paare lohnen",
      blocks: [
        {
          type: "p",
          text: "Mit **fünf oder mehr Paaren** in deinen ersten Zügen sind sieben Paare oft der schnellste Weg zum Beenden, und sie kosten alle anderen 4 Punkte statt 2. Behalte aber im Auge, was abgeworfen wird: Ein Paar braucht genau den einen Zwilling eines Steins, und ist der schon weg, wird aus diesem Paar nie etwas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [{ tiles: ["r3", "r3", "", "y9", "y9", "", "b12", "b12", "", "k5", "k5", "", "r11", "r11"] }, { tiles: ["b2", "y6", "k13"] }],
            ring: ["0,0", "0,1", "0,3", "0,4", "0,6", "0,7", "0,9", "0,10", "0,12", "0,13"],
          },
          alt: "Eine Steinbank mit fünf hellgrün umrandeten Paaren: rote 3er, gelbe 9er, blaue 12er, schwarze 5er und rote 11er, und darunter drei einzelne Steine: blaue 2, gelbe 6, schwarze 13.",
          caption: "Schon fünf Paare: noch zwei, und die Runde ist für 4 Punkte beendet.",
        },
      ],
    },
    {
      heading: "8. Heb den Okey fürs Beenden auf",
      blocks: [
        {
          type: "p",
          text: "Mit dem **Okey als letztem Stein** zu beenden, verdoppelt deinen Gewinn (4 Punkte von jedem statt 2). Ist deine Steinbank auch ohne ihn komplett, behalte den Okey bis zum Schluss und beende mit ihm. Sieben Paare plus abgeworfener Okey bringen 8.",
        },
      ],
    },
    {
      heading: "9. Zeig den Anzeiger",
      blocks: [
        {
          type: "p",
          text: "Bekommst du den Zwilling des Anzeigers, zeig ihn in deinem ersten Zug: Alle anderen verlieren einen Punkt. Man vergisst es leicht, und es kostet nichts.",
        },
        {
          type: "p",
          text: "Übe diese Taktiken gegen Hops in [Okey auf GameLake](/de/spiele/okey/). **Zeig's mir** zeigt dir den Stein zum Nehmen oder Abwerfen und sagt, warum. Neu im Spiel? Fang mit den [Okey Regeln](/de/ratgeber/okey-regeln/) an.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie bei Okey?",
      "Behalte den Okey, bau offene Paare, wirf zuerst einsame Steine ab und vermeide Steine, die der Spieler rechts von dir sammelt.",
    ],
    [
      "Sollte man den Okey abwerfen?",
      "Nur als letzten Stein zum Beenden, denn das verdoppelt deinen Gewinn. Zu jedem anderen Zeitpunkt schenkst du dem nächsten Spieler einen Joker.",
    ],
    [
      "Wann sollte man bei Okey auf Paare spielen?",
      "Wenn du früh in der Runde fünf oder mehr Paare hast. Sieben Paare beenden schnell und kosten alle anderen 4 Punkte.",
    ],
    [
      "Woher weiß man, was die anderen Spieler brauchen?",
      "Achte auf die Steine, die sie vom Spieler vor ihnen nehmen, und auf die, die sie abwerfen. Beides zeigt, welche Farben und Zahlen sie sammeln.",
    ],
  ],
  related: ["how-to-play-okey", "dominoes-strategy", "mahjong-solitaire-strategy"],
};

export default article;
