import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "belote-scoring",
  slug: "belote-punkte-zaehlen",
  game: "belote",
  title: "Punkte zählen bei Belote: die Wertung erklärt",
  seoTitle: "Belote Punkte zählen: die Wertung erklärt | GameLake",
  description:
    "Punkte zählen bei Belote: Kartenwerte in Trumpf und anderen Farben, letzter Stich, Belote-Rebelote, dedans, Litige, Capot und Meldungen, mit Beispielen.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Bei Belote zählt jedes Team die Karten in seinen Stichen zusammen: In Trumpf ist der **Bube 20, die 9 14, das Ass 11, die 10 10, der König 4 und die Dame 3** wert; in den anderen Farben das **Ass 11, die 10 10, der König 4, die Dame 3 und der Bube 2**. Das Team mit dem letzten Stich bekommt **10** dazu. Das ergibt **162** pro Spiel. **Belote-Rebelote** bringt 20 extra. Machen die Nehmer weniger als die Verteidiger, sind sie **dedans** und die Verteidiger schreiben alle 162.",
  sections: [
    {
      heading: "Kartenwerte",
      blocks: [
        {
          type: "table",
          head: ["Karte", "Trumpf", "Andere Farben"],
          rows: [
            ["Bube", "20", "2"],
            ["9", "14", "0"],
            ["Ass", "11", "11"],
            ["10", "10", "10"],
            ["König", "4", "4"],
            ["Dame", "3", "3"],
            ["8 und 7", "0", "0"],
          ],
          caption: "Trumpf zählt zusammen 62 Punkte, jede andere Farbe 30. Mit den 10 für den letzten Stich: 62 + 3 × 30 + 10 = 162.",
        },
        {
          type: "tip",
          text: "Eine Eselsbrücke: Ass, 10, König und Dame zählen überall gleich (11, 10, 4, 3). Nur Bube und 9 ändern sich: 20 und 14 in Trumpf, 2 und 0 sonst.",
        },
      ],
    },
    {
      heading: "Ein Spiel zählen, Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "Jedes Team **zählt die Karten** in seinen Stichen zusammen.",
            "Das Team mit dem **letzten Stich bekommt 10** dazu (dix de der).",
            "Das Team, das König und Dame in Trumpf hatte, bekommt **20 für Belote-Rebelote**.",
            "Zähl die **Meldungen** dazu, wenn ihr mit ihnen spielt.",
            "Prüf die Nehmer: Haben sie **mehr als die Verteidiger** gemacht?",
          ],
        },
        {
          type: "p",
          text: "Ein praktischer Trick: Zähl nur die Karten eines Teams und zieh sie für das andere von 162 ab. Viele Spieler runden am Ende jedes Spiels auf volle Zehner, GameLake behält aber die genauen Punkte.",
        },
      ],
    },
    {
      heading: "Geschafft, dedans und Litige",
      blocks: [
        {
          type: "table",
          head: ["Nehmer", "Verteidiger", "Ergebnis"],
          rows: [
            ["92", "70", "Geschafft: Nehmer 92, Verteidiger 70"],
            ["72", "90", "Dedans: Nehmer 0, Verteidiger 162"],
            ["81", "81", "Litige: Verteidiger 81, die 81 der Nehmer gehen an die Gewinner des nächsten Spiels"],
            ["92 + Belote 20", "70", "Geschafft: Nehmer 112, Verteidiger 70"],
          ],
          caption: "Die Nehmer müssen mehr machen als die Verteidiger, Belote und Meldungen eingerechnet.",
        },
        {
          type: "p",
          text: "**Dedans** zu gehen ist das große Risiko beim Nehmen: Die Verteidiger bekommen alle Punkte des Spiels und dazu alle Meldungen. Nur Belote-Rebelote bleibt bei dem Team, das sie hatte.",
        },
      ],
    },
    {
      heading: "Capot: alle acht Stiche",
      blocks: [
        {
          type: "p",
          text: "Ein Team, das **alle 8 Stiche** macht, schafft einen **Capot** und schreibt **252** statt 162. Das andere Team bekommt nichts. Das ist selten, aber mit einem sehr starken Trumpfblatt einen Versuch wert.",
        },
      ],
    },
    {
      heading: "Belote-Rebelote",
      blocks: [
        {
          type: "p",
          text: "Wer **König und Dame in Trumpf** hat, bringt seinem Team **20 Punkte**, angesagt mit „Belote“ bei der ersten Karte und „Rebelote“ bei der zweiten. Diese Punkte bleiben immer bei dem Team, das sie hatte, auch wenn es dedans geht.",
        },
      ],
    },
    {
      heading: "Meldungen",
      blocks: [
        {
          type: "table",
          head: ["Meldung", "Punkte"],
          rows: [
            ["Terz (tierce): 3 Karten in Folge, gleiche Farbe", "20"],
            ["Fünfziger (cinquante): 4 in Folge", "50"],
            ["Hunderter (cent): 5 in Folge", "100"],
            ["Vier Buben", "200"],
            ["Vier Neunen", "150"],
            ["Vier Asse, Zehnen, Könige oder Damen", "100"],
          ],
          caption: "Folgen gehen in der Reihenfolge A K Q J 10 9 8 7. Nur das Team mit der besten Meldung schreibt seine Meldungen.",
        },
        {
          type: "p",
          text: "Meldungen sind optional. Auf GameLake kannst du sie vor einer Partie einschalten.",
        },
      ],
    },
    {
      heading: "Die Partie gewinnen",
      blocks: [
        {
          type: "p",
          text: "Führ eine laufende Summe. Das erste Team mit **1000 Punkten** am Ende eines Spiels gewinnt; überschreiten beide die Marke im selben Spiel, gewinnt der höhere Stand. Auf GameLake kannst du auch bis 500 oder 1500 spielen, und alle Spiele werden für dich zusammengezählt. Die vollständigen Regeln findest du unter [Belote Regeln](/de/ratgeber/belote-regeln/), oder [spiel Belote](/de/spiele/belote/) mit Hops als Partner.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Punkte zählt der Trumpf-Bube bei Belote?",
      "20 Punkte, mehr als jede andere Karte. Danach kommt die Trumpf-Neun mit 14.",
    ],
    [
      "Wie viele Punkte gibt es bei Belote?",
      "162 pro Spiel: 152 in den Karten und 10 für den letzten Stich. Ein Capot zählt 252.",
    ],
    [
      "Was passiert, wenn beide Teams 81 haben?",
      "Das ist ein Litige: Die Verteidiger schreiben ihre 81, und die 81 der Nehmer gehen an das Team, das das nächste Spiel gewinnt.",
    ],
    [
      "Zählt Belote-Rebelote, wenn man dedans ist?",
      "Ja. Belote-Rebelote bleibt immer bei dem Team, das sie hatte, auch wenn der Rest des Spiels an die Verteidiger geht.",
    ],
    [
      "Wie viele Punkte braucht man, um bei Belote zu gewinnen?",
      "Meist 1000. Kurze Partien gehen bis 500, lange bis 1500.",
    ],
  ],
  related: ["how-to-play-belote", "spades-scoring", "how-to-play-hearts"],
};

export default article;
