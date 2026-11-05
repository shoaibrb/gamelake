import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-batak",
  slug: "batak-regeln",
  game: "batak",
  title: "Batak Regeln: So spielst du Batak mit Reizen",
  seoTitle: "Batak Regeln: Reizen, Trumpf und Batak zu zweit | GameLake",
  description:
    "Batak Regeln: Geben, Reizen (ihale), Trumpf bestimmen, bedienen und höher gehen, Trumpf brechen, Punkte, Durchfallen und Batak zu zweit, einfach erklärt.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Batak ist ein türkisches Stichspiel für **vier Spieler** mit einem Blatt aus 52 Karten. Nach dem Geben (13 Karten für jeden) wird **gereizt**: Die Spieler bieten, wie viele Stiche sie machen, mindestens 4. Wer am höchsten bietet, **bestimmt Trumpf** und spielt aus. Du musst **bedienen und höher gehen**, wenn du kannst; hast du die Farbe nicht, musst du **stechen**. Jeder Stich zählt 1 Punkt. Wer das Spiel hat und sein Gebot schafft, schreibt seine Stiche; wer es nicht schafft, **verliert sein Gebot** (auf Türkisch batar: er fällt durch).",
  sections: [
    {
      heading: "Spieler und Karten",
      blocks: [
        {
          type: "p",
          text: "Batak wird mit einem **normalen 52er-Blatt** (Ass ist die höchste Karte) und **vier Spielern** gespielt. Beim **Batak mit Reizen** (ihaleli batak) spielt jeder für sich; beim **Batak zu zweit** (eşli batak) bilden die Spieler, die sich gegenübersitzen, ein Team. Gespielt wird nach **rechts** (gegen den Uhrzeigersinn), wie in der Türkei üblich.",
        },
        {
          type: "p",
          text: "Alle Regeln unten kannst du in [Batak auf GameLake](/de/spiele/batak/) ausprobieren, gegen Hops, die Schildkröte, und seine Teichfreunde Shelly und Pip.",
        },
      ],
    },
    {
      heading: "Das Geben",
      blocks: [
        {
          type: "p",
          text: "Misch und verteile alle 52 Karten, sodass jeder Spieler **13** hat. Nach jeder Runde geht das Geben nach rechts weiter.",
        },
      ],
    },
    {
      heading: "Das Reizen (ihale)",
      blocks: [
        {
          type: "p",
          text: "Beginnend mit dem Spieler rechts vom Geber **bietet** jeder eine Zahl von Stichen oder **passt**. Jedes Gebot muss **höher als das letzte** sein. Das Mindestgebot ist **4** (beim Batak zu zweit 7), das Höchstgebot 13. Wer passt, ist für diese Runde aus dem Reizen raus.",
        },
        {
          type: "ul",
          items: [
            "Das Reizen endet, wenn alle anderen gepasst haben (oder jemand 13 bietet).",
            "Passen die ersten drei Spieler, **muss der Geber das Spiel nehmen**, mit dem Mindestgebot oder mehr.",
            "Wer das Reizen gewinnt, ist der **Spielmacher** (ihaleyi alan).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            tags: ["5", "passe", "6", "passe"],
            hand: ["As", "Ks", "Qs", "9s", "6s", "4s", "Ah", "Jh", "5h", "Kd", "8d", "3c", "2c"],
            ring: ["As", "Ks", "Qs", "Ah", "Kd"],
          },
          alt: "Der Kartentisch mit den Geboten: du 5, Pip passe, Hops 6, Shelly passe. Deine Hand: Pik-Ass, -König, -Dame, -9, -6 und -4, Herz-Ass, -Bube und -5, Karo-König und -8, Kreuz-3 und -2. Die hohen Piks, das Herz-Ass und der Karo-König sind hellgrün umrandet.",
          caption: "Sechs Piks mit den drei höchsten: ein starkes Blatt für Pik als Trumpf. Hops hat 6 geboten; du kannst auf 7 erhöhen oder passen.",
        },
      ],
    },
    {
      heading: "Trumpf bestimmen (koz)",
      blocks: [
        {
          type: "p",
          text: "Der Spielmacher bestimmt die **Trumpffarbe** (koz) und **spielt zum ersten Stich aus**. Wähle die Farbe, in der du die meisten und höchsten Karten hast: Trumpf gewinnt jeden Stich, in dem er gespielt wird.",
        },
      ],
    },
    {
      heading: "Die Stiche spielen",
      blocks: [
        {
          type: "p",
          text: "Batak hat strengere Regeln als die meisten Stichspiele:",
        },
        {
          type: "ol",
          items: [
            "**Bedienen.** Hast du eine Karte der ausgespielten Farbe, musst du sie spielen.",
            "**Höher gehen, wenn du kannst.** Kannst du die höchste Karte dieser Farbe im Stich schlagen, musst du es tun (yükseltme zorunluluğu, der Überstechzwang).",
            "**Farbe nicht da? Stechen.** Du musst einen Trumpf spielen, und zwar einen höheren als jeden Trumpf, der schon im Stich liegt, wenn du kannst.",
            "**Weder Farbe noch Trumpf?** Dann darfst du eine beliebige Karte spielen.",
          ],
        },
        {
          type: "p",
          text: "Den Stich gewinnt der **höchste Trumpf** oder, wenn kein Trumpf darin liegt, die **höchste Karte der ausgespielten Farbe**. Wer den Stich gewinnt, spielt zum nächsten aus.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            trick: ["Kh", "2s", "Qh", "9h"],
            lead: 3,
            winner: 1,
            ring: ["2s"],
          },
          alt: "Ein Stich mit Pik als Trumpf. Shelly rechts hat die Herz-9 ausgespielt, du den Herz-König, Hops oben die Herz-Dame, und Pip links, ohne Herz, hat mit der Pik-2 gestochen, hellgrün umrandet. Ein Pfeil zeigt auf Pip.",
          caption: "Pik ist Trumpf. Pip hat kein Herz und muss stechen: Selbst die Pik-2 schlägt deinen König.",
        },
      ],
    },
    {
      heading: "Trumpf brechen",
      blocks: [
        {
          type: "p",
          text: "Trumpf **darf nicht ausgespielt werden**, bevor jemand eine andere Farbe mit Trumpf gestochen hat (auf Türkisch koz kırılmadan koz açılmaz). Ist Trumpf gebrochen, darf ihn jeder ausspielen. Wer nur noch Trümpfe hat, darf jederzeit einen ausspielen.",
        },
      ],
    },
    {
      heading: "Punkte und Durchfallen (batmak)",
      blocks: [
        {
          type: "table",
          head: ["Spieler", "Stiche", "Punkte"],
          rows: [
            ["Spielmacher (Gebot 6)", "7 Stiche", "+7"],
            ["Spielmacher (Gebot 6)", "5 Stiche", "−6 (durchgefallen)"],
            ["Die anderen Spieler", "beliebig", "+1 pro Stich"],
          ],
          caption: "Jeder Stich zählt 1 Punkt. Der Spielmacher muss sein Gebot erreichen, sonst verliert er es.",
        },
        {
          type: "p",
          text: "Ein Spiel hat eine feste Zahl von Runden (auf GameLake 3, 5 oder 10). Der Spieler mit der **höchsten Summe** gewinnt; bei Gleichstand an der Spitze gibt es eine Runde mehr.",
        },
      ],
    },
    {
      heading: "Batak zu zweit (eşli batak)",
      blocks: [
        {
          type: "p",
          text: "Beim Batak zu zweit bilden die Spieler, die sich gegenübersitzen, ein Team, und ihre Stiche **zählen zusammen**, auch für das Gebot. Das Mindestgebot ist **7**. Alles andere bleibt gleich. Auf GameLake spielst du Batak zu zweit mit Hops dir gegenüber, gegen Shelly und Pip.",
        },
        {
          type: "p",
          text: "Willst du besser bieten? Lies unseren [Batak-Strategie-Ratgeber](/de/ratgeber/batak-strategie/), oder [spiel Batak](/de/spiele/batak/) und drück auf **Zeig's mir**, damit Hops dich bei jedem Gebot und jeder Karte berät.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Karten bekommt jeder Spieler bei Batak?",
      "Dreizehn. Das ganze 52er-Blatt wird unter vier Spielern verteilt.",
    ],
    [
      "Was ist das Mindestgebot bei Batak?",
      "Vier beim Batak mit Reizen und sieben beim Batak zu zweit. Passen alle, muss der Geber das Spiel mit dem Mindestgebot nehmen.",
    ],
    [
      "Muss man bei Batak eine höhere Karte spielen?",
      "Ja. Kannst du die höchste Karte der ausgespielten Farbe im Stich schlagen, musst du es tun. Dasselbe gilt für Trümpfe.",
    ],
    [
      "Darf man bei Batak Trumpf ausspielen?",
      "Erst wenn Trumpf gebrochen ist, also jemand eine andere Farbe gestochen hat. Hast du nur noch Trümpfe, darfst du einen ausspielen.",
    ],
    [
      "Was passiert, wenn der Spielmacher sein Gebot nicht schafft?",
      "Er fällt durch (batar) und verliert so viele Punkte, wie er geboten hat. Die anderen Spieler schreiben trotzdem die Stiche, die sie gemacht haben.",
    ],
    [
      "Was ist der Unterschied zwischen Batak mit Reizen und Batak zu zweit?",
      "Beim Batak mit Reizen spielt jeder allein, und das Mindestgebot ist 4. Beim Batak zu zweit bilden die Spieler, die sich gegenübersitzen, ein Team, ihre Stiche zählen zusammen, und das Mindestgebot ist 7.",
    ],
  ],
  related: ["batak-strategy", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
