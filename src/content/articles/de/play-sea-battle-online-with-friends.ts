import { ONLINE_FLEET, ONLINE_MIDGAME } from "../en/play-sea-battle-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-sea-battle-online-with-friends",
  slug: "schiffe-versenken-online-mit-freunden",
  game: "battleship",
  title: "Schiffe versenken online mit Freunden spielen",
  seoTitle: "So spielt ihr Schiffe versenken online zu zweit | GameLake",
  description:
    "Schiffe versenken online mit Freunden: Link schicken, Boote gleichzeitig verstecken, abwechselnd schießen. Kostenlos, ohne Anmeldung, auch am Handy.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Um Schiffe versenken online mit einem Freund zu spielen, öffne [Schiffe versenken](/de/spiele/schiffe-versenken/) auf GameLake, wähle **Online** und dann **Mit Freund spielen**, und schick ihm den Link. Sobald er ihn öffnet, versteckt ihr beide gleichzeitig eure Boote, tippt auf **Fertig!** und schießt abwechselnd. Das ist kostenlos, läuft auf Handy und Computer, und niemand braucht ein Konto.",
  sections: [
    {
      heading: "Freund einladen, Schritt für Schritt",
      blocks: [
        {
          type: "p",
          text: "Schiffe versenken ist der Klassiker, bei dem man Feld für Feld die Flotte des anderen sucht. Auf GameLake spielst du gegen Hops, die Schildkröte, oder an einem Online-Tisch gegen einen echten Menschen. So startest du eine Partie mit jemandem, den du kennst:",
        },
        {
          type: "ol",
          items: [
            "Öffne [Schiffe versenken](/de/spiele/schiffe-versenken/) und tippe neben Leicht, Mittel und Schwer auf **Online**.",
            "Wähle **Mit Freund spielen**. GameLake öffnet einen privaten Tisch für euch zwei und zeigt einen Link.",
            "Tippe auf **Teilen**, um ihn per WhatsApp, SMS oder einer anderen App zu verschicken, oder auf **Link kopieren**. In der Vorschau sieht dein Freund etwa „Lily557 lädt dich zu Schiffe versenken ein“.",
            "Dein Freund tippt auf den Link. Das Spiel öffnet sich in seinem Browser und er setzt sich an deinen Tisch, ohne Download und ohne Anmeldung.",
            "Die Schlacht beginnt, sobald er da ist. Lass die Seite so lange offen.",
          ],
        },
        {
          type: "tip",
          text: "Der Tisch bleibt bis zu einer Stunde offen. Du kannst den Link also jetzt schicken und spielen, wenn dein Freund nach Hause kommt. Mit **Abbrechen** schließt du ihn wieder.",
        },
      ],
    },
    {
      heading: "Boote verstecken und schießen",
      blocks: [
        {
          type: "p",
          text: "Online stellt ihr eure Flotten **gleichzeitig** auf, keiner wartet auf den anderen. Tippe auf **Boote mischen**, bis dir die Aufstellung gefällt, dann auf **Fertig!**. Du hast etwa eine Minute; ist die Zeit um, wird für dich eine gültige Flotte zufällig aufgestellt. Danach wird geschossen, und wer anfängt, wechselt jede Partie.",
        },
        {
          type: "diagram",
          diagram: ONLINE_FLEET,
          alt: "Eine Seekarte mit 10 mal 10 Feldern, Buchstaben A bis J und Zahlen 1 bis 10, mit fünf Holzbooten der Längen 5, 4, 3, 3 und 2. Kein Boot berührt ein anderes, auch nicht an den Ecken.",
          caption: "Eine gültige Flotte: fünf gerade Boote, die sich nie berühren. Misch, bis sie dir gefällt, dann Fertig!",
        },
        {
          type: "table",
          head: ["", "Schiffe versenken online"],
          rows: [
            ["Spieler", "2"],
            ["Flotte", "5 Boote: 5, 4, 3, 3 und 2 Felder, die sich nie berühren"],
            ["Zeit zum Aufstellen", "Etwa 60 Sekunden (zufällige Flotte, wenn die Zeit um ist)"],
            ["Zeit pro Schuss", "30 Sekunden"],
            ["Nach einem Treffer oder Versenken", "Du schießt noch einmal"],
            ["Zeit beim Schuss abgelaufen", "Die Partie geht an den anderen"],
            ["Verbindung weg", "30 Sekunden, um zurückzukommen"],
          ],
          caption: "Am Online-Tisch gelten dieselben Regeln wie gegen Hops, nur mit Uhr.",
        },
      ],
    },
    {
      heading: "Schnelles Spiel: gegen jemand Neues",
      blocks: [
        {
          type: "p",
          text: "Gerade kein Freund da? Wähle **Schnelles Spiel**. GameLake bringt dich mit der nächsten Person zusammen, die eine Partie Schiffe versenken sucht. Kommt in **20 Sekunden** niemand, setzt sich Hops hin und du spielst gegen ihn. Du starrst also nie auf ein leeres Meer.",
        },
        {
          type: "p",
          text: "Siege gegen echte Menschen zählen im Tab **Online** der Bestenliste unter dem Spiel, für heute, diese Woche und insgesamt. Partien gegen Hops bleiben in den Listen Leicht, Mittel und Schwer.",
        },
      ],
    },
    {
      heading: "Gegen Menschen gewinnen, nicht gegen Bots",
      blocks: [
        {
          type: "ul",
          items: [
            "**Stell jede Partie anders auf.** Ein Freund merkt sich, wo deine Boote letztes Mal lagen; Hops nicht.",
            "**Such im Schachbrettmuster.** Jedes Boot ist mindestens zwei Felder lang, jedes zweite Feld reicht also, um alle zu finden.",
            "**Nach einem Treffer rundherum schießen,** und der Linie folgen, sobald du zwei Treffer nebeneinander hast.",
            "**Lass das Wasser um versenkte Boote aus.** Boote berühren sich nie, diese Felder sind also immer leer.",
            "**Behalte die Uhr im Blick.** Dreißig Sekunden reichen locker, aber zu langes Grübeln schenkt deinem Freund die Partie.",
          ],
        },
        {
          type: "diagram",
          diagram: ONLINE_MIDGAME,
          alt: "Das Meer des Gegners mitten in der Partie. Ein versenktes 3er-Boot von B5 bis D5, die Felder drumherum durchgestrichen. Zwei Treffer übereinander auf I5 und I6, darüber und darunter I4 und I7 als nächste Schüsse markiert.",
          caption: "Ein Boot versenkt (die durchgestrichenen Felder müssen Wasser sein) und zwei Treffer in einer Spalte: als Nächstes I4 oder I7.",
        },
        {
          type: "p",
          text: "Den ganzen Suchplan findest du in der [Schiffe-versenken-Strategie](/de/ratgeber/schiffe-versenken-strategie/). Neu dabei? Lies zuerst die [Spielregeln](/de/ratgeber/schiffe-versenken-spielregeln/).",
        },
      ],
    },
    {
      heading: "Kostenlos, ohne Konto und kindgerecht",
      blocks: [
        {
          type: "p",
          text: "Online spielen kostet nichts und du musst dich nirgends anmelden. Beim ersten Spiel bekommst du von GameLake einen Gastnamen wie Lily557, und den sieht dein Freund. Einen offenen Chat gibt es nicht: Spieler können nur sechs freundliche Emojis schicken, etwa „👋 Hallo!“, „👍 Guter Zug!“ und „🤝 Gutes Spiel!“. Wenn du deinen Fortschritt auf einem anderen Handy oder Computer behalten willst, kannst du später ein Konto anlegen, musst aber nie.",
        },
      ],
    },
  ],
  faq: [
    [
      "Kann ich Schiffe versenken online mit Freunden kostenlos spielen?",
      "Ja. Öffne Schiffe versenken, wähle Online und dann Mit Freund spielen, und schick den Link. Das Spiel ist kostenlos auf Handy, Tablet und Computer, ohne Download.",
    ],
    [
      "Brauchen wir ein Konto?",
      "Nein. GameLake gibt jedem Spieler automatisch einen Gastnamen. Ein Konto kannst du später anlegen, um deinen Fortschritt auf einem anderen Gerät zu behalten.",
    ],
    [
      "Kann einer am Handy und einer am Computer spielen?",
      "Ja. Das Spiel läuft in jedem aktuellen Browser, ein Handy kann also gegen einen Laptop, ein Tablet oder ein anderes Handy spielen.",
    ],
    [
      "Was passiert, wenn niemand kommt?",
      "Der Tisch für einen Freund bleibt bis zu einer Stunde offen. Beim Schnellen Spiel setzt sich Hops, die Schildkröte, hin, wenn in 20 Sekunden niemand kommt.",
    ],
    [
      "Können wir danach noch eine Runde spielen?",
      "Ja. Am Ende tippen beide auf Revanche. Der Tisch zählt den Spielstand mit, und wer zuerst schießt, wechselt jedes Mal.",
    ],
  ],
  related: ["how-to-play-sea-battle", "sea-battle-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
