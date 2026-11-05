import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-play-backgammon",
  slug: "backgammon-regeln",
  game: "backgammon",
  title: "Backgammon Regeln: So spielt man Backgammon",
  seoTitle: "Backgammon Regeln für Anfänger | GameLake",
  description:
    "Backgammon Regeln Schritt für Schritt: Brett, Ziehen nach Würfeln, Pasch, Blots und Schlagen, Bar, Abtragen, Gammon, Backgammon und Dopplerwürfel.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Backgammon ist ein Wettrennen für zwei: Jeder Spieler hat **15 Steine** und zieht sie nach dem Wurf von **zwei Würfeln** um das Brett in sein eigenes **Heimfeld**. Jeder Würfel ist ein eigener Zug, und **ein Pasch zählt vierfach**. Auf eine Zunge mit **zwei oder mehr** gegnerischen Steinen darfst du nicht ziehen, aber landest du auf einem **einzelnen** Stein (einem Blot), **schlägst** du ihn auf die Bar, und sein Besitzer muss ihn wieder einwürfeln, bevor er etwas anderes ziehen darf. Sind alle deine Steine zu Hause, **trägst du sie ab**; wer zuerst alle 15 abgetragen hat, gewinnt.",
  sections: [
    {
      heading: "Das Brett und die Aufstellung",
      blocks: [
        {
          type: "p",
          text: "Das Brett hat **24 schmale Dreiecke**, die Zungen (oder Punkte), in vier Vierteln zu je sechs. Der Steg in der Mitte heißt **Bar**. Jeder Spieler beginnt mit 15 Steinen, von der eigenen Seite aus gezählt: **2 auf Zunge 24, 5 auf Zunge 13, 3 auf Zunge 8 und 5 auf Zunge 6**. Dein **Heimfeld** sind die Zungen 1 bis 6.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START },
          alt: "Ein Backgammon-Brett in der Startaufstellung. Deine grünen Steine: 2 auf Zunge 24, 5 auf Zunge 13, 3 auf Zunge 8 und 5 auf Zunge 6. Hops' braune Steine stehen spiegelbildlich: 2 auf Zunge 1, 5 auf Zunge 12, 3 auf Zunge 17 und 5 auf Zunge 19.",
          caption: "Die Startaufstellung von deiner Seite aus: Grün zieht von 24 nach 1, Braun in die andere Richtung.",
        },
        {
          type: "p",
          text: "Du stellst ein echtes Brett auf? Unser Ratgeber zur [Backgammon-Aufstellung](/de/ratgeber/backgammon-aufstellung/) geht Stein für Stein durch.",
        },
      ],
    },
    {
      heading: "Wer beginnt?",
      blocks: [
        {
          type: "p",
          text: "Jeder Spieler würfelt **einen Würfel**. Die höhere Zahl beginnt und spielt **beide gewürfelten Zahlen** als ersten Zug. Bei Gleichstand wird neu gewürfelt.",
        },
      ],
    },
    {
      heading: "Die Steine ziehen",
      blocks: [
        {
          type: "ul",
          items: [
            "Jeder Würfel ist **ein Zug**: Mit einer 5 und einer 3 ziehst du einen Stein 5 Zungen und einen anderen 3 Zungen weit, oder einen Stein erst 5, dann 3 (insgesamt 8).",
            "Du ziehst in Richtung deines Heimfelds: von Zunge 24 hinunter zu Zunge 1.",
            "Ein Stein darf auf einer **leeren Zunge** landen, auf einer Zunge, die **dir schon gehört**, oder auf einer Zunge mit **einem** gegnerischen Stein. Auf eine Zunge mit **zwei oder mehr** gegnerischen Steinen darf er nicht.",
            "Ein **Pasch** wird viermal gespielt: Viererpasch heißt viermal 4 ziehen.",
            "Du musst **beide Würfel** setzen, wenn es geht. Ist nur einer spielbar, musst du nach Möglichkeit den **höheren** spielen.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, dice: [3, 1], arrows: [[8, 5], [6, 5]], ring: [5] },
          alt: "Die Startaufstellung mit einem Wurf von 3 und 1. Pfeile zeigen einen Stein, der von Zunge 8 auf Zunge 5 zieht, und einen zweiten von Zunge 6 auf Zunge 5, die hellgrün markiert ist.",
          caption: "Die beste Eröffnung 3-1: ein Stein 8 → 5 und einer 6 → 5. Zwei Steine auf einer Zunge machen sie zu deinem Punkt.",
        },
      ],
    },
    {
      heading: "Blots, Schlagen und die Bar",
      blocks: [
        {
          type: "p",
          text: "Ein einzelner Stein allein auf einer Zunge ist ein **Blot**. Landet dein Gegner darauf, wird er **geschlagen** und kommt auf die **Bar**. In deinem nächsten Zug musst du ihn wieder hereinbringen, **bevor du irgendetwas anderes ziehst**: Er steigt im Heimfeld deines Gegners ein, auf der Zunge, die zu einem Würfel passt (eine 3 setzt ihn auf dessen Zunge 3, also deine Zunge 22). Sind beide gewürfelten Zungen gesperrt, setzt du aus.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "backgammon",
            you: { 13: 4, 8: 3, 6: 5, 24: 2, 9: 1 },
            opp: { 1: 2, 12: 5, 17: 3, 19: 4, 15: 1 },
            dice: [6, 4],
            arrows: [[13, 9]],
            warn: [15],
          },
          alt: "Mitten im Spiel: Du hast einen einzelnen Stein auf Zunge 9, der gerade von Zunge 13 gekommen ist. Auch Hops hat einen einzelnen braunen Stein, einen Blot, auf Zunge 15, orange markiert.",
          caption: "Blots sind riskant: Zwei Steine auf einer Zunge sind sicher, ein einzelner kann geschlagen und auf die Bar geschickt werden.",
        },
      ],
    },
    {
      heading: "Abtragen",
      blocks: [
        {
          type: "p",
          text: "Sind **alle 15** Steine in deinem Heimfeld, darfst du mit dem **Abtragen** beginnen: Ein Würfel nimmt einen Stein von der passenden Zunge vom Brett (eine 4 trägt von Zunge 4 ab). Steht dort kein Stein, musst du einen Stein von einer höheren Zunge ziehen. Steht auch höher keiner mehr, darfst du von deiner höchsten besetzten Zunge abtragen. Wird beim Abtragen einer deiner Steine geschlagen, muss er erst den ganzen Weg zurück nach Hause, bevor du weiter abträgst.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 6: 2, 5: 3, 4: 2, 2: 3, 1: 1 }, opp: { 19: 3, 20: 4, 22: 2 }, dice: [5, 3], arrows: [[5, 0], [6, 3]] },
          alt: "Alle deine Steine stehen im Heimfeld, auf den Zungen 1 bis 6. Mit einem Wurf von 5 und 3 wird ein Stein von Zunge 5 abgetragen, ein anderer zieht von Zunge 6 auf Zunge 3.",
          caption: "Eine 5 trägt von Zunge 5 ab. Die 3 könnte einen Stein von Zunge 3 abtragen; steht dort keiner, ziehst du stattdessen einen Stein nach unten.",
        },
      ],
    },
    {
      heading: "Gewinnen: einfaches Spiel, Gammon und Backgammon",
      blocks: [
        {
          type: "table",
          head: ["Ergebnis", "Wann", "Punkte"],
          rows: [
            ["Einfaches Spiel", "Der Verlierer hat mindestens einen Stein abgetragen", "1"],
            ["Gammon", "Der Verlierer hat noch keinen Stein abgetragen", "2"],
            ["Backgammon", "Der Verlierer hat keinen Stein abgetragen und noch einen Stein auf der Bar oder im Heimfeld des Siegers", "3"],
          ],
          caption: "Die Punkte werden mit dem Dopplerwürfel multipliziert.",
        },
      ],
    },
    {
      heading: "Dopplerwürfel und Matches",
      blocks: [
        {
          type: "p",
          text: "Meist spielt man ein **Match** auf eine feste Punktzahl (auf GameLake: 1, 3 oder 5). Vor dem Würfeln darf ein Spieler den Einsatz mit dem Dopplerwürfel **doppeln**. Der Gegner **nimmt an** (das Spiel zählt jetzt doppelt, und der Würfel gehört ihm) oder **gibt auf** (und verliert das Spiel zum aktuellen Wert). Fehlt einem Spieler nur noch ein Punkt zum Matchgewinn, ist das nächste Spiel das **Crawford-Spiel**: In diesem Spiel wird nicht gedoppelt.",
        },
        {
          type: "p",
          text: "Lust auf eine Partie? Bei [Backgammon auf GameLake](/de/spiele/backgammon/) spielst du gegen die Schildkröte Hops in drei Stufen, reichst das Handy an einen Freund weiter oder spielst online, wobei der Server würfelt. **Zeig's mir** schlägt dir einen Zug vor und erklärt ihn. Danach lohnt sich unser Ratgeber zur [Backgammon-Strategie](/de/ratgeber/backgammon-strategie/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Steine hat jeder Spieler beim Backgammon?",
      "Fünfzehn. Sie starten auf vier Zungen: 2 auf deiner Zunge 24, 5 auf Zunge 13, 3 auf Zunge 8 und 5 auf Zunge 6.",
    ],
    [
      "Was passiert beim Backgammon bei einem Pasch?",
      "Du spielst die Zahl viermal. Ein Dreierpasch bedeutet viermal 3 ziehen, und du kannst die Züge beliebig auf deine Steine verteilen.",
    ],
    [
      "Darf man auf eine Zunge mit einem gegnerischen Stein ziehen?",
      "Ja. Dieser Stein ist ein Blot: Landest du auf ihm, ist er geschlagen und kommt auf die Bar.",
    ],
    [
      "Was ist, wenn man beim Backgammon nicht ziehen kann?",
      "Ist kein Zug möglich, setzt du aus. Ist nur ein Würfel spielbar, musst du ihn spielen (wenn möglich den höheren).",
    ],
    [
      "Was ist ein Gammon beim Backgammon?",
      "Ein Sieg, bevor dein Gegner auch nur einen Stein abgetragen hat. Er zählt 2 Punkte, ein Backgammon 3.",
    ],
    [
      "Ist Tavla dasselbe wie Backgammon?",
      "Ja. Tavla ist der türkische Name, und das Standardspiel ist dasselbe. In türkischen Cafés wird der Dopplerwürfel oft weggelassen.",
    ],
  ],
  related: ["how-to-set-up-backgammon", "backgammon-strategy", "how-to-play-checkers", "how-to-play-ludo"],
};

export default article;
