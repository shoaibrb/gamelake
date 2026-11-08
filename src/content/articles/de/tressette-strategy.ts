import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "tressette-strategie",
  "source": "tressette-strategy",
  "game": "tressette",
  "title": "Tressette gewinnen: Strategie-Tipps",
  "seoTitle": "Tressette gewinnen: 7 Strategie-Tipps | GameLake",
  "description": "So gewinnst du bei Tressette: nur Master ausspielen, einen Gewinner für den letzten Stich aufheben, Punkte an den Partner geben, mitzählen, busso, striscio, volo.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Um bei Tressette zu gewinnen, hol die Asse, die Dreier und die Zweier und spar dir einen sicheren Gewinner für den letzten Stich auf.** Spiel nur Karten aus, die die Gegner nicht schlagen können, wirf schwache Karten ab, solange der Stapel reicht, und zähl mit, welche Farben gespielt wurden, sobald er leer ist. Gib mit Partner Punkte in seine gewonnenen Stiche und übersteche ihn nie.",
  "sections": [
    {
      "heading": "1. Spiel eine Karte aus, die niemand schlagen kann",
      "blocks": [
        {
          "type": "p",
          "text": "Die 3 schlägt alles in ihrer Farbe, also wird die **2 zur besten Karte einer Farbe, sobald die 3 gespielt wurde**, und das Ass, sobald die 3 und die 2 weg sind. Spiel eine Karte aus, wenn sie ein **Master** ist (keine höhere Karte ihrer Farbe ist mehr draußen): Du gewinnst den Stich und bleibst am Ausspielen."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "gespielt"
              },
              {
                "code": "2s",
                "ring": "lime",
                "tag": "Master"
              },
              {
                "code": "1s"
              },
              {
                "code": "10s"
              }
            ],
            "note": "Ist die 3 der Schwerter weg, ist die 2 das beste Schwert, das noch übrig ist"
          },
          "alt": "Die Drei der Schwerter wurde gespielt, also ist die Zwei der Schwerter jetzt das beste verbliebene Schwert.",
          "caption": "Nach der 3 ist die 2 der Master der Farbe."
        }
      ]
    },
    {
      "heading": "2. Spiel ein einsames Ass nicht zu früh aus",
      "blocks": [
        {
          "type": "p",
          "text": "Ein Ass ist einen vollen Punkt wert, aber nur die **dritte** Karte im Rang. Sind die 3 und die 2 seiner Farbe noch draußen, kann ein Gegner es nehmen. Heb das Ass auf, bis die höheren Karten gespielt wurden, oder spiel es aus, wenn dich niemand schlagen kann."
        }
      ]
    },
    {
      "heading": "3. Nutz den Stapel: Wirf schwache Karten früh ab",
      "blocks": [
        {
          "type": "p",
          "text": "Zu zweit darfst du **jede Karte spielen, solange der Stapel reicht**. Nutz das, um deine schwächsten Karten loszuwerden (4er, 5er und 6er kurzer Farben) und **Dreier, Zweier und Asse** für die Stiche aufzuheben, auf die es ankommt. Wenn du einen Stich mit einer billigen Karte gewinnst, ziehst du außerdem als Erster nach."
        }
      ]
    },
    {
      "heading": "4. Heb dir einen Gewinner für den letzten Stich auf",
      "blocks": [
        {
          "type": "p",
          "text": "Der letzte Stich ist **einen ganzen Punkt** wert, so viel wie ein Ass. Heb dir für ganz am Ende einen sicheren Gewinner auf (einen Master oder eine 3), statt ihn auf einen Stich ohne Punkte zu verschwenden."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3d",
                "ring": "lime",
                "tag": "heb sie auf"
              },
              {
                "code": "4b"
              },
              {
                "code": "6c"
              }
            ],
            "note": "Heb dir einen sicheren Gewinner für den letzten Stich auf: Er ist einen ganzen Punkt wert"
          },
          "alt": "Die Drei der Münzen bleibt für den letzten Stich auf der Hand, dazu eine 4 und eine 6 zum Abwerfen.",
          "caption": "Heb dir einen sicheren Gewinner für den letzten Stich auf."
        }
      ]
    },
    {
      "heading": "5. Hilf deinem Partner",
      "blocks": [
        {
          "type": "p",
          "text": "Mit Partner **übersticht** du keinen Stich, den dein Partner schon gewinnt. Gib stattdessen **eine Karte mit Punkten** dazu: Ein Ass, eine 3, eine 2 oder ein Bild ist in seinem Stich mehr wert als in deiner Hand."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "Partner spielt aus"
              },
              {
                "code": "5c",
                "tag": "Gegner"
              },
              {
                "code": "10c",
                "ring": "lime",
                "tag": "Punkte dazugeben"
              },
              {
                "code": "2d"
              }
            ],
            "note": "Dein Partner gewinnt: Leg eine Punktekarte in seinen Stich"
          },
          "alt": "Dein Partner gewinnt mit dem Ass der Kelche; du gibst den König der Kelche dazu.",
          "caption": "Gib Punkte in den gewonnenen Stich deines Partners."
        }
      ]
    },
    {
      "heading": "6. Zähl die Farben mit, sobald der Stapel leer ist",
      "blocks": [
        {
          "type": "p",
          "text": "Ist der Stapel leer, musst du Farbe bedienen, und das Spiel wird zum Zählspiel. Jede Farbe hat **10 Karten**: Merk dir, wie viele jeder Farbe schon gespielt wurden, besonders die 3er, 2er und Asse. Wenn du weißt, wer eine Farbe nicht mehr hat, weißt du, wer nicht bedienen kann und wann deine letzte Karte dieser Farbe ein Master ist."
        }
      ]
    },
    {
      "heading": "7. Die Zeichen am Tisch (busso, striscio, volo)",
      "blocks": [
        {
          "type": "p",
          "text": "An einem echten Tisch können vier Spieler beim Ausspielen einer Karte drei Zeichen benutzen. Ihre Bedeutung ist regional verschieden, aber üblich sind: **busso** (ein Klopfen auf den Tisch) für „Ich habe starke Karten dieser Farbe, spiel sie mir zurück“; **striscio** (die Karte gleiten lassen) für „Ich habe noch mehr Karten dieser Farbe“; und **volo** (die Karte fliegt) für „Ich habe keine Karten dieser Farbe mehr“. GameLake kennt keine Zeichen: Dein Partner Hops spielt nur nach den Karten, also zähl mit und spiel einfach."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie gewinne ich bei Tressette?",
      "Hol die Asse, 3er und 2er, spiel nur Master aus, wirf schwache Karten ab, solange der Stapel reicht, und heb dir einen sicheren Gewinner für den letzten Stich auf, der einen ganzen Punkt zählt."
    ],
    [
      "Soll ich mein Ass zuerst ausspielen?",
      "Nicht, solange die 3 und die 2 dieser Farbe noch draußen sind: Sie stechen es. Spiel das Ass aus, wenn es die beste Karte ist, die in seiner Farbe noch übrig ist."
    ],
    [
      "Was ist bei Tressette ein Master?",
      "Die beste Karte, die in einer Farbe noch übrig ist: zum Beispiel die 2, sobald die 3 gespielt wurde. Wenn du sie ausspielst, gewinnst du den Stich."
    ],
    [
      "Wie helfe ich meinem Partner bei Tressette?",
      "Übersteche keinen Stich, den er schon gewinnt, gib eine Karte mit Punkten dazu und heb deine besten Karten für Stiche auf, die noch offen sind."
    ],
    [
      "Was bedeuten busso, striscio und volo bei Tressette?",
      "Es sind Zeichen zwischen Partnern an einem echten Tisch: busso (Klopfen) heißt meist, dass du starke Karten der Farbe hast, striscio (Gleiten), dass du mehr davon hast, und volo (Fliegen), dass du keine mehr hast. Sie sind regional verschieden und werden auf GameLake nicht benutzt."
    ]
  ],
  "related": [
    "tressette-rules",
    "how-to-play-tressette"
  ]
};

export default article;
