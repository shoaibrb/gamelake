import { CHESS_OPENING, CHESS_START } from "../en/play-chess-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-chess-online-with-friends",
  slug: "schach-online-gegen-freunde",
  game: "chess",
  title: "Schach online gegen Freunde spielen, ohne Anmeldung",
  seoTitle: "Schach online gegen Freunde, ohne Anmeldung | GameLake",
  description:
    "Schach online gegen Freunde spielen, kostenlos und ohne Anmeldung: Link schicken, Bedenkzeit 10 + 5, Farbwechsel jede Partie. Kein Download.",
  published: "2026-11-04",
  updated: "2026-11-05",
  answer:
    "Um Schach online gegen einen Freund zu spielen, öffne [Schach](/de/spiele/schach/) auf GameLake, tippe auf **Online**, wähle **Mit Freund spielen** und schick ihm den Link. Die Partie beginnt, sobald er ihn öffnet. Jeder hat **10 Minuten** auf der Uhr und bekommt nach jedem Zug 5 Sekunden dazu, die Farben wechseln jede Partie, und alle Regeln (Rochade, en passant, Umwandlung) werden für euch geprüft. Du kannst auch Remis anbieten oder aufgeben. Das ist kostenlos, und keiner von euch braucht ein Konto.",
  sections: [
    {
      heading: "Freund einladen, Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "Öffne [Schach](/de/spiele/schach/) und tippe neben Leicht, Mittel, Schwer und 2 Spieler auf **Online**.",
            "Wähle **Mit Freund spielen**. GameLake öffnet einen privaten Tisch und zeigt einen Link.",
            "Tippe auf **Teilen**, um ihn per WhatsApp oder einer anderen Chat-App zu verschicken, oder auf **Link kopieren**. In der Vorschau steht etwa „Comet562 lädt dich zu Schach ein“.",
            "Dein Freund tippt auf den Link und sitzt an deinem Tisch, in seinem Browser, am Handy oder am Computer.",
            "Die Partie beginnt sofort. Hops sagt dir, welche Farbe du diesmal hast; das Brett dreht sich, sodass deine Figuren immer unten stehen.",
          ],
        },
        {
          type: "diagram",
          diagram: CHESS_START,
          alt: "Ein Schachbrett in der Grundstellung, die weiße Dame auf d1 und der weiße König auf e1 sind hervorgehoben.",
          caption: "Die Grundstellung: Die Dame steht auf ihrer Farbe (d1), der König daneben. Weiß zieht zuerst.",
        },
      ],
    },
    {
      heading: "So läuft Schach online",
      blocks: [
        {
          type: "table",
          head: ["", "Schach online"],
          rows: [
            ["Bedenkzeit", "10 Minuten pro Spieler, plus 5 Sekunden pro Zug (10 + 5)"],
            ["Zeit abgelaufen", "Die Partie geht an den anderen"],
            ["Farben", "Wechseln jede Partie, damit Revanchen fair bleiben"],
            ["Regeln", "Alle Regeln: Rochade, en passant, Umwandlung, Patt"],
            ["Remis", "Patt, dreifache Stellungswiederholung, 50-Züge-Regel, zu wenig Material zum Mattsetzen"],
            ["Remis anbieten / Aufgeben", "Der Gegner nimmt das Remis an oder lehnt ab; zum Aufgeben zweimal tippen"],
            ["Verbindung weg", "30 Sekunden, um zurückzukommen"],
            ["Nach der Partie", "Beide tippen auf Revanche; der Tisch zählt den Spielstand mit. Die Partieanalyse bewertet jeden Zug"],
          ],
          caption: "Die Uhr läuft für die ganze Partie, mit Zeitbonus: 10 Minuten pro Spieler und 5 Sekunden mehr nach jedem Zug. Die Uhren starten, wenn beide ihren ersten Zug gemacht haben.",
        },
        {
          type: "p",
          text: "Gerade kein Freund frei? **Schnelles Spiel** bringt dich mit der nächsten Person zusammen, die eine Partie Schach sucht. Kommt in **20 Sekunden** niemand, setzt sich Hops, die Schildkröte, hin und beantwortet Remisangebote selbst. Siege gegen echte Menschen landen im Tab **Online** der Bestenliste unter dem Brett.",
        },
        {
          type: "tip",
          text: "Sitzt ihr am selben Tisch? Wähle stattdessen **2 Spieler**: Ihr teilt euch ein Brett auf einem Bildschirm, und die Uhr ist freiwillig (tippe auf die Uhr-Taste in deiner Spielerleiste).",
        },
      ],
    },
    {
      heading: "Eine einfache Eröffnung für den Anfang",
      blocks: [
        {
          type: "p",
          text: "Lernt ihr beide noch? Mit diesen ersten Zügen bringst du deine Figuren schnell ins Spiel, und viel falsch machen kann man dabei nicht: ein Bauer ins Zentrum, ein Springer Richtung Zentrum, dann ein Läufer, der auf den schwachen Punkt f7 zielt.",
        },
        {
          type: "diagram",
          diagram: CHESS_OPENING,
          alt: "Ein Schachbrett nach 1. e4 e5 2. Sf3 Sc6 3. Lc4. Der weiße Bauer auf e4, der Springer auf f3 und der Läufer auf c4 sind hervorgehoben, ein Pfeil führt vom Läufer auf c4 zum schwarzen Bauern auf f7.",
          caption: "Nach 1. e4 e5 2. Sf3 Sc6 3. Lc4: Bauer, Springer und Läufer sind draußen, und der Läufer zielt auf f7.",
        },
        {
          type: "p",
          text: "Pass auf die Falle auf f7 auf, mit der man in vier Zügen gewinnen kann, das [Schäfermatt](/de/ratgeber/schaefermatt-in-4-zuegen/). Und falls jemand am Tisch eine Auffrischung braucht: Hier steht, [wie die Schachfiguren ziehen](/de/ratgeber/schachfiguren-zuege/).",
        },
      ],
    },
    {
      heading: "Kostenlos, ohne Konto und kindgerecht",
      blocks: [
        {
          type: "p",
          text: "Schach online auf GameLake ist kostenlos und ohne Anmeldung: Jeder Spieler bekommt beim ersten Spiel automatisch einen Gastnamen. Einen offenen Chat gibt es nicht, nur sechs freundliche Emojis wie „👋 Hallo!“, „👍 Guter Zug!“ und „🤝 Gutes Spiel!“. So kann ein Kind unbesorgt gegen Oma, Opa oder einen Schulfreund spielen. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst.",
        },
      ],
    },
  ],
  faq: [
    [
      "Kann man kostenlos Schach online mit Freunden spielen?",
      "Ja. Öffne Schach auf GameLake, wähle Online, dann Mit Freund spielen, und schick den Link. Die Partie startet, sobald dein Freund ihn öffnet.",
    ],
    [
      "Brauchen wir ein Konto?",
      "Nein. GameLake gibt jedem Spieler automatisch einen Gastnamen. Ein Konto kannst du später anlegen, wenn du deinen Fortschritt auf einem anderen Gerät behalten willst.",
    ],
    [
      "Wie viel Bedenkzeit habe ich?",
      "10 Minuten pro Spieler, plus 5 Sekunden nach jedem Zug (10 + 5). Die Uhren starten, wenn beide ihren ersten Zug gemacht haben; läuft deine ab, geht die Partie an den anderen.",
    ],
    [
      "Wer spielt Weiß?",
      "Die Farben wechseln jede Partie. Hops sagt dir zu Beginn, ob du Weiß oder Schwarz hast, und Weiß zieht immer zuerst.",
    ],
    [
      "Kann ich online einen Zug zurücknehmen?",
      "Nein. Rückgängig gibt es nur gegen Hops auf Leicht und Mittel. Gegen einen Menschen zählt jeder Zug, aber du kannst Remis anbieten oder aufgeben.",
    ],
  ],
  related: ["how-chess-pieces-move", "how-to-set-up-a-chess-board", "how-to-win-chess-in-4-moves"],
};

export default article;
