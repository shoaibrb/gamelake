import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-strategy",
  slug: "spades-strategie",
  game: "spades",
  title: "Spades-Strategie: Richtig ansagen und mehr Spiele gewinnen",
  seoTitle: "Spades-Strategie: Richtig ansagen und gewinnen | GameLake",
  description:
    "Spades-Strategie, die funktioniert: Stiche zählen und ansagen, wann Nil, das Nil des Partners schützen, Überstiche vermeiden und Gegner zu Fall bringen.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Für eine gute Spades-Ansage **zählst du deine sicheren Stiche**: Asse, Könige mit mindestens einer weiteren Karte der Farbe und hohe Pik, und rechnest etwa einen Stich für viele Pik oder eine Farbe dazu, die du stechen kannst. **Sag lieber etwas zu wenig als zu viel an**: Verfehlen kostet 10 Punkte pro Stich, ein Stich zu viel nur einen Überstich. Im Spiel **erfüllst du zuerst deine Ansage und hörst dann auf, Stiche zu machen**, und arbeitest mit deinem Partner daran, das andere Team zu Fall zu bringen, wenn es hoch ansagt.",
  sections: [
    {
      heading: "Stiche zählen, bevor du ansagst",
      blocks: [
        {
          type: "p",
          text: "Gutes Spades beginnt mit ehrlichem Zählen. Geh deine Hand Farbe für Farbe durch und zähle einen Stich für jede Karte, die so gut wie sicher gewinnt:",
        },
        {
          type: "table",
          head: ["Karten", "Stiche", "Warum"],
          rows: [
            ["Ass (kein Pik)", "1", "Gewinnt die erste Runde der Farbe, außer jemand sticht"],
            ["König mit 1+ weiterer Karte", "½ – 1", "Gewinnt, wenn das Ass schon gefallen ist oder vorher gespielt wird"],
            ["Blanker König", "0 – ½", "Das Ass fängt ihn leicht"],
            ["Dame mit 2+ weiteren Karten", "½", "Erst wenn Ass und König gefallen sind"],
            ["Pik-Ass / Pik-König", "je 1", "Pik kann nicht gestochen werden"],
            ["Jedes Pik ab dem 4.", "etwa einer", "Lange Pik gewinnen am Ende, wenn die anderen keine mehr haben"],
            ["Fehlfarbe (keine Karte)", "etwa einer", "Wenn du ein Pik übrig hast, sobald die Farbe kommt"],
          ],
          caption: "Eine grobe Zählung. Zähl die Hälften zusammen und runde ab.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["Ks", "Js", "9s", "7s", "5s", "3s", "Ad", "Kd", "4d", "Qh", "8h", "6h", "2h"],
            ring: ["Ks", "Ad", "Kd"],
            warn: ["Qh"],
          },
          alt: "Deine Hand: Pik-König, -Bube, -9, -7, -5 und -3; Karo-Ass, -König und -4; Herz-Dame, -8, -6 und -2; kein Kreuz. Pik-König sowie Karo-Ass und -König haben einen grünen Ring, die Herz-Dame einen orangen.",
          caption: "Karo-Ass und -König (2), Pik-König (1), sechs Pik ohne Kreuz zum Bedienen (1 oder 2 mehr). 4 ansagen ist sicher; die Herz-Dame macht wohl keinen Stich.",
        },
        {
          type: "tip",
          text: "Zähl dieselben Pik nicht doppelt. Zählst du einen Kreuz-Stecher als Stich, muss dieses Pik irgendwoher kommen: Sechs Pik können den Stecher abdecken und trotzdem Längenstiche machen, zwei Pik nicht.",
        },
      ],
    },
    {
      heading: "Gemeinsam mit dem Partner ansagen",
      blocks: [
        {
          type: "p",
          text: "Deine Ansage und die deines Partners werden addiert, also hör zu, bevor du sprichst. Hat dein Partner schon 5 gesagt und deine Hand ist grenzwertig, ist die niedrigere Zahl sicher: Euer Team braucht nur genug Stiche zusammen. Hat das andere Team hoch angesagt, bleiben weniger Stiche zu verteilen, und deine wackeligen Stiche (Damen, ungeschützte Könige) haben schlechtere Chancen.",
        },
        {
          type: "ul",
          items: [
            "Die vier Ansagen ergeben meist zusammen 10 bis 12. Sind es 13 oder mehr, verfehlt jemand: Spiel eng.",
            "Sind es 9 oder weniger, bleiben viele Stiche übrig, und **Überstiche kommen**. Mach dich bereit, dich zu drücken.",
            "Als Letzter anzusagen ist ein Vorteil: Du kennst alle Zahlen und kannst deine anpassen.",
          ],
        },
      ],
    },
    {
      heading: "Wann du Nil ansagst",
      blocks: [
        {
          type: "p",
          text: "Ein Nil (+100 oder −100) ist so viel wert wie eine Ansage von 10 Stichen und mit den richtigen Karten eine starke Wahl. Achte auf:",
        },
        {
          type: "ul",
          items: [
            "**Kein Ass und kein König**, und keine Pik-Dame ohne kleine Pik, die sie schützen.",
            "**Wenige Pik**, und alle klein (2, 3, 4). Hohe Pik machen am Ende doch einen Stich.",
            "**Kleine Karten in den langen Farben.** Eine Farbe wie 2-4-7-9 lässt dich unter fast jedem durchschlüpfen.",
            "**Einen Partner, der dich decken kann**: Sagt er hoch an, kann er die Stiche nehmen, die dir Angst machen.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["3s", "2s", "9d", "6d", "4d", "2d", "Jc", "8c", "5c", "3c", "7h", "5h", "2h"],
            ring: ["3s", "2s", "2d", "3c", "2h"],
            warn: ["Jc"],
          },
          alt: "Eine Nil-Hand: Pik-3 und -2; Karo-9, -6, -4 und -2; Kreuz-Bube, -8, -5 und -3; Herz-7, -5 und -2. Die kleinen Karten haben einen grünen Ring, der Kreuz-Bube einen orangen.",
          caption: "Ein gutes Nil: zwei winzige Pik und überall kleine Karten. Einzige Sorge ist der Kreuz-Bube: Wirf ihn ab, sobald du zum ersten Mal nicht bedienen kannst.",
        },
        {
          type: "p",
          text: "So spielst du ein Nil: **Werde deine höchsten Karten früh los**, gleich beim ersten Mal, wenn du nicht bedienen kannst. Am Ende des Spiels, wenn allen die Karten ausgehen, ist ein übrig gebliebener Bube kaum noch loszuwerden.",
        },
      ],
    },
    {
      heading: "Das Nil deines Partners schützen",
      blocks: [
        {
          type: "p",
          text: "Sagt dein Partner Nil an, ändert sich deine Aufgabe: Du schützt ihn und erfüllst nebenbei deine eigene Ansage. **Spiel hoch in Stichen, die dein Partner sonst nehmen müsste.** Wird eine Farbe ausgespielt und dein Partner spielt nach dir, leg deinen König oder dein Ass, damit seine Karte darunter durchkommt.",
        },
        {
          type: "p",
          text: "Spiel die kurzen Farben deines Partners aus, damit er gefährliche hohe Karten abwerfen kann, und wenn du eine Fehlfarbe hast, stich früh, um die Stiche zu behalten. Das andere Team wird versuchen, **das Nil zu sprengen**, indem es kleine Karten ausspielt, unter die dein Partner nicht kommt.",
        },
      ],
    },
    {
      heading: "Überstiche vermeiden",
      blocks: [
        {
          type: "p",
          text: "Je 10 Überstiche kosten 100 Punkte, die Arbeit eines ganzen Spiels. Ist die Ansage sicher, **hör auf zu gewinnen**: Spiel in jeder Farbe deine niedrigste Karte und wirf die hohen ab, wenn du nicht bedienen kannst. Zähl beim Spielen mit: Hat dein Team seine 7 schon und es bleiben drei Stiche, ist jeder weitere ein Überstich.",
        },
        {
          type: "tip",
          text: "In einer engen Partie können Überstiche eine Waffe sein. Steht das andere Team bei 7 oder 8 Überstichen, kann es reichen, es harmlose Stiche nehmen zu lassen, um es auf 10 zu bringen und 100 Punkte kosten zu lassen.",
        },
      ],
    },
    {
      heading: "Das andere Team zu Fall bringen",
      blocks: [
        {
          type: "p",
          text: "Sagt das andere Team hoch an, kann es mehr wert sein, es scheitern zu lassen (−10 pro angesagtem Stich), als deine eigene Ansage. Zeichen, dass es klappen kann: Seine Ansagen ergeben 7 oder mehr, und du hast Karten, die seine langen Farben stoppen.",
        },
        {
          type: "ul",
          items: [
            "**Heb deine hohen Pik auf**, um seine Gewinnkarten zu stechen, statt sie zu ziehen.",
            "**Spiel die Farbe aus, in der es kurz ist**, nur wenn es Trümpfe verbrauchen soll.",
            "**Nimm den Stich mit der billigsten Karte**, die reicht, damit dein Partner seine hohen Karten für später behält.",
            "Wenn du selbst verfehlst, sorg wenigstens dafür, dass die anderen auch verfehlen.",
          ],
        },
      ],
    },
    {
      heading: "Gewohnheiten, die Stiche bringen",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zweiter klein, Dritter hoch.** Als Zweiter hältst du deine hohe Karte zurück; als Dritter spielst du hoch, um den Ausspieler zu schlagen oder eine höhere Karte herauszuholen.",
            "**Stich nicht über die Gewinnkarte deines Partners.** Gewinnt Hops' Ass schon, spiel klein und behalte deinen König.",
            "**Spiel aus deiner Stärke aus** und hol deine Asse früh, bevor jemand blank ist und sie sticht.",
            "**Zähl die Pik.** Es gibt 13. Wenn du die gefallenen gezählt hast, weißt du, wann dein letztes Pik das höchste ist.",
          ],
        },
        {
          type: "p",
          text: "Übe das alles gegen Hops bei [Spades auf GameLake](/de/spiele/spades/): Tipp auf **Zeig's mir**, und er schlägt eine Ansage oder Karte vor und erklärt warum. Regeln und Wertung findest du unter [Spades-Regeln](/de/ratgeber/spades-regeln/) und [Spades-Punkte zählen](/de/ratgeber/spades-punkte-zaehlen/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie weiß ich, wie viel ich bei Spades ansagen soll?",
      "Zähl die Karten, die so gut wie sicher gewinnen: Asse, geschützte Könige, hohe Pik, und rechne etwa einen Stich für viele Pik oder eine Farbe zum Stechen dazu. Dann abrunden.",
    ],
    [
      "Ist es besser, bei Spades zu viel oder zu wenig anzusagen?",
      "Etwas zu wenig. Verfehlen kostet 10 Punkte pro angesagtem Stich; ein Stich zu viel kostet nur einen Überstich.",
    ],
    [
      "Wann sollte man bei Spades Nil ansagen?",
      "Ohne Asse und Könige, mit höchstens zwei oder drei kleinen Pik und kleinen Karten in den langen Farben. Ein Partner mit starker Hand, der dich decken kann, macht es sicherer.",
    ],
    [
      "Wie vermeidet man Überstiche bei Spades?",
      "Durch genaues Ansagen und, sobald die Ansage erfüllt ist, indem du deine niedrigsten Karten spielst und hohe abwirfst, damit das andere Team den Rest nimmt.",
    ],
    [
      "Sollte man bei Spades Pik ausspielen?",
      "Sobald Pik freigegeben ist, lohnt es sich, wenn dein Team die meisten Pik hat: Es zieht den Gegnern die Trümpfe, und eure Farben fangen an zu gewinnen.",
    ],
  ],
  related: ["how-to-play-spades", "spades-scoring", "hearts-strategy", "shooting-the-moon-hearts"],
};

export default article;
