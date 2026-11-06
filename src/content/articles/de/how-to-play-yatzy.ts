import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-yatzy",
  slug: "yatzy-regeln",
  game: "yatzy",
  title: "Yatzy Regeln: so spielt und zählt man",
  seoTitle: "Yatzy Regeln und Punkte | GameLake",
  description: "Yatzy Regeln einfach erklärt: fünf Würfel, drei Würfe, jedes Feld des Blocks, der Bonus ab 63 Punkten, Full House und Straßen, klassisch und skandinavisch.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Bei Yatzy **würfelst du in deinem Zug bis zu dreimal mit fünf Würfeln**, legst zwischen den Würfen beliebige Würfel heraus und **trägst das Ergebnis dann in ein freies Feld** deines Blocks ein. Jedes Feld wird nur einmal benutzt, nach 13 Runden (15 beim skandinavischen Yatzy) ist der Block voll, und **die höchste Summe gewinnt**. Mit **63 oder mehr im oberen Teil** gibt es einen Bonus, und fünf gleiche, ein **Yatzy, bringen 50**.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [{ type: "p", text: "Fünf sechsseitige Würfel, einen Block pro Spieler und einen Stift. Beliebig viele können mitspielen. Yatzy ist das gemeinfreie Familienspiel, auf dem die Markenversion Yahtzee beruht; die Regeln sind fast gleich. [Spiel Yatzy online](/de/spiele/yatzy/): Würfel, Block und Rechnen übernimmt das Spiel." }],
    },
    {
      heading: "Ein Zug, Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "Wirf alle fünf Würfel.",
            "Leg die Würfel heraus, die du behalten willst, und wirf den Rest neu. Du darfst es dir anders überlegen: Nach dem ersten Wurf behaltene Würfel kannst du beim dritten wieder werfen.",
            "Wirf ein drittes Mal, wenn du willst. Hör auf, sobald du zufrieden bist.",
            "Wähle **ein freies Feld** und trag die Punkte ein. Passt nichts, musst du trotzdem ein Feld mit 0 füllen (es streichen).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Wurf 1", dice: [4, 4, 2, 6, 4], keep: [0, 1, 4] },
              { label: "Wurf 2", dice: [4, 4, 3, 2, 4], keep: [0, 1, 4] },
              { label: "Wurf 3", dice: [4, 4, 4, 4, 4], keep: [0, 1, 2, 3, 4], pts: "Yatzy! 50" },
            ],
          },
          alt: "Drei Würfe mit fünf Würfeln. Wurf 1: 4, 4, 2, 6, 4, die drei Vieren behalten. Wurf 2: 4, 4, 3, 2, 4, wieder die Vieren behalten. Wurf 3: fünf Vieren, eingetragen als Yatzy für 50.",
          caption: "Die drei Vieren behalten und die anderen zwei Würfel neu werfen: Der dritte Wurf bringt ein Yatzy.",
        },
      ],
    },
    {
      heading: "Der Block (klassisches Yatzy)",
      blocks: [
        {
          type: "table",
          head: ["Feld", "Was du brauchst", "Punkte"],
          rows: [
            ["Einser bis Sechser", "Jeder Wurf", "Nur die Würfel dieser Zahl zählen (drei Fünfen bei Fünfer = 15)"],
            ["Bonus oben", "63 oder mehr bei Einser bis Sechser", "35"],
            ["Dreierpasch", "Mindestens drei gleiche", "Summe aller fünf Würfel"],
            ["Viererpasch", "Mindestens vier gleiche", "Summe aller fünf Würfel"],
            ["Full House", "Drei von einer Zahl und zwei von einer anderen", "25"],
            ["Kleine Straße", "Vier in Folge (1-2-3-4, 2-3-4-5 oder 3-4-5-6)", "30"],
            ["Große Straße", "Fünf in Folge (1-2-3-4-5 oder 2-3-4-5-6)", "40"],
            ["Yatzy", "Fünf gleiche", "50"],
            ["Chance", "Alles", "Summe aller fünf Würfel"],
          ],
          caption: "Jedes weitere Yatzy nach einer eingetragenen 50 bringt +100 und zählt als Joker.",
        },
      ],
    },
    {
      heading: "Was ist ein Full House bei Yatzy?",
      blocks: [
        { type: "p", text: "Ein **Full House sind drei Würfel einer Zahl und zwei einer anderen**, etwa 3-3-3-6-6. Beim klassischen Yatzy bringt es immer **25**, egal welche Zahlen. Fünf gleiche zählen nach den meisten Regeln nicht als Full House (es fehlt die zweite Zahl), außer sie werden als Joker gespielt." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Full House", dice: [3, 3, 3, 6, 6], keep: [0, 1, 2, 3, 4], pts: "25" }] },
          alt: "Fünf Würfel: 3, 3, 3, 6, 6, ein Full House für 25.",
          caption: "Drei Dreien und zwei Sechsen: ein Full House.",
        },
      ],
    },
    {
      heading: "Der Bonus oben",
      blocks: [{ type: "p", text: "Zähl Einser bis Sechser zusammen. Ist die Summe **63 oder mehr**, gibt es einen **Bonus von 35** (50 beim skandinavischen Yatzy). 63 sind genau **drei von jeder Zahl** (3 + 6 + 9 + 12 + 15 + 18), also peil in jedem oberen Feld mindestens drei Würfel an. Vier Fünfen oder Sechsen gleichen ein schwaches Feld woanders aus." }],
    },
    {
      heading: "Skandinavisches Yatzy",
      blocks: [
        { type: "p", text: "In Dänemark, Schweden, Norwegen und Finnland hat Yatzy 15 Felder, und es zählen nur die Würfel, die die Kombination bilden:" },
        {
          type: "table",
          head: ["Feld", "Punkte"],
          rows: [
            ["Ein Paar / Zwei Paare", "Nur die Paarwürfel (zwei Sechsen = 12)"],
            ["Dreierpasch / Viererpasch", "Nur die gleichen Würfel"],
            ["Kleine Straße 1-2-3-4-5", "15"],
            ["Große Straße 2-3-4-5-6", "20"],
            ["Full House", "Summe aller fünf Würfel"],
            ["Chance", "Summe aller fünf Würfel"],
            ["Yatzy", "50"],
            ["Bonus (63 oder mehr oben)", "50"],
          ],
          caption: "Keine Joker und kein Extra-Bonus für weitere Yatzys in der skandinavischen Version.",
        },
        { type: "tip", text: "Das [GameLake Yatzy](/de/spiele/yatzy/) hat beide Blöcke: Wähle vor dem Start Klassisch oder Skandinavisch. Die freien Felder zeigen immer, was deine Würfel bringen würden, du musst also nie rechnen. Mehr gefällig? Lies unsere [Yatzy Strategie](/de/ratgeber/yatzy-strategie/)." },
      ],
    },
  ],
  faq: [
    ["Mit wie vielen Würfeln spielt man Yatzy?", "Mit fünf. Du wirfst alle fünf und darfst danach in deinem Zug beliebige Würfel bis zu zweimal neu werfen."],
    ["Wie viele Würfe hat man bei Yatzy?", "Bis zu drei pro Zug: den ersten Wurf und zwei weitere. Du kannst nach jedem aufhören."],
    ["Was ist ein Full House bei Yatzy?", "Drei von einer Zahl und zwei von einer anderen, etwa 2-2-2-5-5. Es bringt beim klassischen Yatzy 25, beim skandinavischen die Summe der Würfel."],
    ["Was ist eine kleine Straße bei Yatzy?", "Vier Würfel in Folge (1-2-3-4, 2-3-4-5 oder 3-4-5-6), beim klassischen Yatzy 30 Punkte. Beim skandinavischen muss es genau 1-2-3-4-5 sein, für 15."],
    ["Muss man jede Runde ein Feld ausfüllen?", "Ja. Passt nichts, wähl ein Feld für eine 0. Nimm eins, das dir wenig bringt, zum Beispiel die Einser."],
  ],
  related: ["yatzy-strategy", "farkle-rules", "how-to-play-shut-the-box"],
};

export default article;
