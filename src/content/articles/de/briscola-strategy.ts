import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "briscola-strategie",
  "source": "briscola-strategy",
  "game": "briscola",
  "title": "Briscola gewinnen: Strategie-Tipps",
  "seoTitle": "Briscola gewinnen: 6 Strategie-Tipps | GameLake",
  "description": "So gewinnst du bei Briscola: niedrig ausspielen, Trümpfe für Asse und Dreier sparen, Punkte zählen, dem Partner helfen und die letzten Stiche klug spielen.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Um bei Briscola zu gewinnen, verschwende deine Asse, Dreier und Trümpfe nicht auf kleine Stiche: Nimm mit einem kleinen Trumpf ein Ass oder eine Drei und spiel billige Karten ohne Punkte aus.** Zähle die bereits gespielten Asse und Dreier mit und heb die letzten Trümpfe fürs Ende auf. Gib mit Partner deinem Partner Punkte, wenn er den Stich gewinnt.",
  "sections": [
    {
      "heading": "1. Spiel klein aus",
      "blocks": [
        {
          "type": "p",
          "text": "Wenn du ausspielst, leg eine Karte **ohne Punkte** und keinen Trumpf (2, 4, 5, 6 oder 7). Nimmt der Gegner sie, gewinnt er fast nichts; muss er billig antworten, behältst du deine starken Karten für später."
        }
      ]
    },
    {
      "heading": "2. Setz einen kleinen Trumpf auf große Beute",
      "blocks": [
        {
          "type": "p",
          "text": "Ein Stich mit einem **Ass (11) oder einer Drei (10)** ist einen kleinen Trumpf wert. Ein Stich mit höchstens einem König lohnt deine Trümpfe selten."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "spielt aus"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "sticht"
              }
            ],
            "trump": "7d",
            "note": "Ein kleiner Trumpf sticht das Ass einer anderen Farbe"
          },
          "alt": "Das ausgespielte Ass der Kelche wird mit einer 2 der Münzen als Trumpf gestochen.",
          "caption": "Ein Trumpf-2er holt 11 Punkte: ein großartiger Tausch."
        }
      ]
    },
    {
      "heading": "3. Verlier dein Ass nicht umsonst",
      "blocks": [
        {
          "type": "p",
          "text": "Ein Ass einer normalen Farbe kann nur von einem Trumpf geschlagen werden, also spiel es, wenn nur noch wenige Trümpfe übrig sind. Heb ein Ass der Trumpffarbe fürs Ende auf: Nichts kann es schlagen."
        }
      ]
    },
    {
      "heading": "4. Zähle die Asse und Dreier",
      "blocks": [
        {
          "type": "p",
          "text": "Es gibt nur **8 schwere Karten** (vier Asse und vier Dreier), und sie sind **84 der 120 Punkte** wert. Wenn du siehst, welche schon gefallen sind, weißt du, was die andere Hand halten kann, besonders gegen Ende."
        }
      ]
    },
    {
      "heading": "5. Hilf deinem Partner",
      "blocks": [
        {
          "type": "p",
          "text": "Beim 2 gegen 2 gilt: Gewinnt dein Partner den Stich schon und du spielst als Letzter, leg eine Karte **mit Punkten** dazu (ein Ass oder eine Drei, falls du eine hast). Gewinnt ein Gegner, nimm den Stich mit der billigsten Karte, die gewinnt."
        }
      ]
    },
    {
      "heading": "6. Spiel die letzten drei Stiche mit Bedacht",
      "blocks": [
        {
          "type": "p",
          "text": "Ist der Stapel leer, ist alles bekannt: Deine Hand und die gespielten Karten verraten dir die andere Hand. Zähl die restlichen Punkte und denk zwei Stiche voraus."
        },
        {
          "type": "p",
          "text": "Übe in [Briscola](/de/spiele/briscola/) mit **Zeig mir den Zug**, und lies vorher die [Regeln](/de/ratgeber/briscola-regeln/) oder [Briscola spielen](/de/ratgeber/briscola-spielen/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie gewinne ich bei Briscola?",
      "Spiel billige Karten aus, nimm Asse und Dreier mit kleinen Trümpfen, behalte im Blick, welche schweren Karten schon weg sind, und spiel die letzten drei Stiche mit Bedacht."
    ],
    [
      "Wann sollte ich einen Trumpf einsetzen?",
      "Wenn im Stich ein Ass, eine Drei oder mehrere Punkte liegen. Verschwende keinen Trumpf auf einen Stich ohne Punkte."
    ],
    [
      "Welche Karte spiele ich am besten aus?",
      "Eine Karte ohne Punkte, die kein Trumpf ist: eine 2, 4, 5, 6 oder 7."
    ],
    [
      "Wie spiele ich mit Partner?",
      "Gib deinem Partner Punkte, wenn er den Stich gewinnt, und nimm den Stich mit deiner billigsten gewinnenden Karte, wenn die Gegner vorn liegen."
    ],
    [
      "Kann man bei Briscola Karten zählen?",
      "Ja, und du solltest es tun: Nur 8 schwere Karten (Asse und Dreier) entscheiden die meisten Partien."
    ]
  ],
  "related": [
    "briscola-rules",
    "how-to-play-briscola"
  ]
};

export default article;
