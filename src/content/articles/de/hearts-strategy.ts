import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "hearts-strategy",
  slug: "hearts-strategie",
  game: "hearts",
  title: "Hearts-Strategie: 10 Tipps für mehr Siege",
  seoTitle: "Hearts-Strategie: 10 Tipps für mehr Siege | GameLake",
  description:
    "Hearts-Strategie, die Partien gewinnt: was du weitergibst, wie du dich drückst, eine Farbe blank machen, die Pik-Dame, Karten zählen, den Mond stoppen.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Um bei Hearts zu gewinnen, **gib deine gefährlichen Karten weiter** (Pik-Dame, Pik-Ass und -König und hohe Herz), **mach eine kurze Farbe blank**, damit du Punkte abwerfen kannst, und **drück dich** mit deiner höchsten Karte, die den Stich trotzdem verliert. Spiel klein aus, merk dir, welche Pik gefallen sind, und wenn ein Spieler anfängt, alle Punkte zu sammeln, nimm selbst einen, um seinen Mond zu stoppen.",
  sections: [
    {
      heading: "1. Gib die Karten weiter, die Punkte einsammeln",
      blocks: [
        {
          type: "p",
          text: "Das Weitergeben ist deine einzige Chance, eine schlechte Hand zu reparieren, also gib die Karten ab, die am ehesten Stiche voller Punkte gewinnen. Nach Gefahr geordnet sind das meist die **Pik-Dame**, **Pik-Ass und -König** (die Karten, die am Ende die Dame fangen), danach **hohe Herz** und die anderen Asse und Könige.",
        },
        {
          type: "p",
          text: "Niedrige Karten sind deine Freunde. Eine 2, 3 oder 4 gewinnt fast nie einen Stich, also behalte sie: Mit ihnen gibst du später das Ausspiel ab und kommst unter den anderen durch.",
        },
      ],
    },
    {
      heading: "2. Behalte die Dame, wenn du sie verstecken kannst",
      blocks: [
        {
          type: "p",
          text: "Die Pik-Dame zu haben, ist nicht immer schlecht. Hast du dazu **vier oder mehr niedrigere Pik**, kannst du jedes Pik-Ausspiel mit einem kleinen bedienen und die Dame versteckt halten, bis ein anderer einen Stich gewinnt, in den du sie abwerfen kannst. Mit nur ein oder zwei kleinen Pik gib sie weiter: Früher oder später spielt jemand Pik aus, und du musst sie legen.",
        },
        {
          type: "p",
          text: "Denk daran, wohin die Dame geht. Gibst du sie nach links, spielt dieser Spieler in jedem Stich direkt nach dir und hat Gelegenheiten, sie dir zurückzugeben. Viele Spieler sind beim Weitergeben nach links vorsichtiger als nach rechts.",
        },
      ],
    },
    {
      heading: "3. Mach eine kurze Farbe blank",
      blocks: [
        {
          type: "p",
          text: "Eine Farbe, von der du keine Karte hast, ist **blank**. Bist du blank, darfst du bei jedem Ausspiel dieser Farbe spielen, was du willst, und so landen Pik-Dame und hohe Herz in den Stichen der anderen. Hast du nur zwei Kreuz oder zwei Karo bekommen, ist es oft besser, beide weiterzugeben, als eine hohe Karte aus einer langen Farbe.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", trick: ["Qs", "6d", "10d", "Ad"], lead: 1, winner: 3, ring: ["Qs"] },
          alt: "Ein Stich auf dem grünen Tisch: Hops links hat die Karo-6 ausgespielt; Pip die Karo-10; Shelly das Karo-Ass; und du hattest kein Karo und hast die Pik-Dame gespielt (grüner Ring). Ein Pfeil zeigt auf Shelly.",
          caption: "Du hast kein Karo mehr, also wirfst du die Pik-Dame auf Shellys Ass ab: 13 Punkte für sie, keiner für dich.",
        },
      ],
    },
    {
      heading: "4. Drück dich: deine höchste Karte, die noch verliert",
      blocks: [
        {
          type: "p",
          text: "Musst du bedienen, schau dir die Karte an, die den Stich gerade gewinnt, und spiel **deine höchste Karte, die noch darunter liegt**. Du verlierst den Stich, was du willst, und wirst eine Karte los, die später einen schlimmeren Stich hätte gewinnen können. Deine niedrigste Karte zu spielen, verschwendet sie: Diese 2 oder 3 willst du haben, wenn du wirklich unter jemandem durchmusst.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", trick: ["", "", "", "9c"], lead: 3, hand: ["3c", "8c", "Qc", "Kc", "5d", "7h"], ring: ["8c"] },
          alt: "Shelly rechts hat die Kreuz-9 ausgespielt. Auf deiner Hand: Kreuz-3, -8, -Dame und -König, Karo-5 und Herz-7. Die Kreuz-8 hat einen grünen Ring.",
          caption: "Shelly spielt die Kreuz-9 aus. Die 8 ist dein höchstes Kreuz unter der 9: Sie verliert den Stich und spart die 3 für später.",
        },
      ],
    },
    {
      heading: "5. Nutz den ersten Stich, um ein hohes Kreuz loszuwerden",
      blocks: [
        {
          type: "p",
          text: "Im ersten Stich darf niemand Herz oder die Pik-Dame spielen, er kann also keine Punkte enthalten. Das ist der sicherste Moment im ganzen Spiel, um dein **Kreuz-Ass oder deinen Kreuz-König** loszuwerden. Gewinnst du ihn, spielst du nur zum nächsten Stich aus, also sorg dafür, dass du eine niedrige Karte zum Ausspielen hast.",
        },
      ],
    },
    {
      heading: "6. Spiel klein aus, und spiel Pik aus, um die Dame zu holen",
      blocks: [
        {
          type: "p",
          text: "Bist du am Ausspiel, ist eine niedrige Karte einer Farbe, in der die anderen noch höhere Karten haben, meist sicher: Ein anderer muss sie nehmen. Spiel keine Farbe aus, in der ein Gegner schon gezeigt hat, dass er blank ist, denn er wirft dir Punkte ab.",
        },
        {
          type: "p",
          text: "Hast du die Pik-Dame **nicht** und auch weder Pik-Ass noch -König, spiel kleine Pik aus. Jedes Pik-Ausspiel zwingt die anderen zu bedienen, und wer die Dame hat, kann die kleinen Pik zum Verstecken verlieren. Hast du aber Pik-Ass oder -König, spiel kein Pik aus: Dann fängst am ehesten du die Dame.",
        },
      ],
    },
    {
      heading: "7. Zähl die Karten, auf die es ankommt",
      blocks: [
        {
          type: "p",
          text: "Du musst dir nicht alle 52 Karten merken. Behalte diese im Blick, und du entscheidest viel besser:",
        },
        {
          type: "ul",
          items: [
            "**Ist die Pik-Dame schon gefallen?** Ist sie weg, sind Pik-Ass und -König harmlos.",
            "**Wer ist in welcher Farbe blank?** Bedient jemand nicht, merk es dir: Er kann bei jedem Ausspiel dieser Farbe Punkte abwerfen.",
            "**Wie viele Karten deiner langen Farbe sind noch draußen?** Hast du fünf Karo und sieben wurden gespielt, hat niemand mehr welche, und dein nächstes Karo-Ausspiel gewinnt.",
            "**Welche hohen Herz fehlen noch?** Spät im Spiel ist ein kleines Herz nur sicher, solange noch ein höheres draußen ist.",
          ],
        },
      ],
    },
    {
      heading: "8. Gib am Ende das Ausspiel ab",
      blocks: [
        {
          type: "p",
          text: "In den letzten Stichen sammeln Spieler die meisten Punkte, weil dann viele blank sind und ständig Herz abwerfen. Plan voraus: Behalte mindestens eine niedrige Karte, am besten ein kleines Herz, sobald Herz freigegeben ist, damit du das Ausspiel abgeben kannst, statt Stich um Stich zu gewinnen.",
        },
      ],
    },
    {
      heading: "9. Stopp den Mond",
      blocks: [
        {
          type: "p",
          text: "Achte während des Spiels auf die Punkte jedes Spielers (auf GameLake die kleine Zahl hinter jedem Namen). Hat **ein Spieler bisher alle Punkte**, will er vielleicht den Mond schießen. Die billigste Abwehr ist, selbst einen Stich mit einem Herz zu nehmen: Du bekommst ein paar Punkte, und er kann keine 0 mehr schreiben. Unser Ratgeber zum [Mond schießen](/de/ratgeber/hearts-mond-schiessen/) erklärt das genauer.",
        },
      ],
    },
    {
      heading: "10. Spiel nach dem Spielstand",
      blocks: [
        {
          type: "p",
          text: "Hearts gewinnt man im Gesamtstand, nicht in einem Spiel. Ist ein Gegner nah an 100 und du liegst bequem am niedrigsten, ist ein ruhiges Spiel, das die Partie beendet, ein Sieg. Liegst du hinten, gib dem Führenden Punkte, wann immer es geht, und trau dich eher an den Mond.",
        },
      ],
    },
    {
      heading: "Übe gegen Hops",
      blocks: [
        {
          type: "p",
          text: "Bei [Hearts auf GameLake](/de/spiele/hearts-spielen/) sind die **Leicht**-Bots nachlässig, die **Mittel**-Bots drücken sich und werfen vernünftig ab, und die **Schwer**-Bots zählen Karten, holen die Dame heraus und stoppen Monde. Schalte **Zeig's mir** ein, und Hops markiert die Karten, die er weitergeben oder spielen würde, mit einem einfachen Satz zum Warum: So lernst du diese Gewohnheiten schnell. Partien mit Hilfe sind Übung und zählen nicht als Siege. Alle Regeln stehen in den [Hearts-Regeln](/de/ratgeber/hearts-regeln/).",
        },
        {
          type: "table",
          head: ["Stufe", "So spielen die Bots"],
          rows: [
            ["Leicht", "Spielen oft eine zufällige erlaubte Karte: gut, um die Regeln zu lernen."],
            ["Mittel", "Geben gefährliche Karten weiter, drücken sich unter die Gewinnkarte und werfen die Dame ab, wenn sie können."],
            ["Schwer", "Zählen Karten und testen jeden möglichen Zug, holen die Dame heraus, stoppen Monde und schießen manchmal selbst einen."],
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Welche Karten gibt man bei Hearts am besten weiter?",
      "Meist die Pik-Dame (außer du hast vier oder mehr niedrigere Pik), Pik-Ass und -König und hohe Herz. Alle Karten einer kurzen Farbe weiterzugeben, um blank zu werden, ist auch sehr stark.",
    ],
    [
      "Sollte man die Pik-Dame behalten?",
      "Nur, wenn du viele niedrigere Pik hast, die sie schützen, meist vier oder mehr. Dann kannst du Pik-Ausspiele mit kleinen Pik bedienen und sie später auf den Stich eines anderen abwerfen.",
    ],
    [
      "Was heißt „sich drücken“ bei Hearts?",
      "Eine Karte knapp unter der spielen, die den Stich gerade gewinnt, um ihn absichtlich zu verlieren und dabei eine ziemlich hohe Karte loszuwerden.",
    ],
    [
      "Wann sollte man bei Hearts Pik ausspielen?",
      "Wenn du weder Pik-Dame noch Pik-Ass noch -König hast. Kleine Pik-Ausspiele zwingen den Besitzer der Dame zu bedienen und können sie herausholen.",
    ],
    [
      "Wie stoppt man jemanden, der den Mond schießen will?",
      "Nimm einen Stich mit einem Herz, oder sorg dafür, dass die Pik-Dame an einen anderen Spieler geht. Sobald zwei Spieler Punkte haben, kann niemand mehr den Mond schießen.",
    ],
  ],
  related: ["how-to-play-hearts", "shooting-the-moon-hearts", "freecell-strategy", "how-to-win-solitaire"],
};

export default article;
