import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "acht-woerter-raten-tipps",
  "source": "8-word-guess-tips",
  "game": "wordquad",
  "title": "8 Wörter raten: So löst du 8 Wörter in 13 Versuchen",
  "seoTitle": "8 Wörter raten: 8 Wörter in 13 Versuchen lösen | GameLake",
  "description": "Tipps fürs Raten von 8 Wörtern: warum drei Startwörter funktionieren, wie du das nächste Feld wählst, die Tastatur-Kästchen nutzt und Versuche fürs Ende sparst.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Um 8 Wörter in 13 Versuchen zu lösen, starte mit drei Wörtern, die die häufigsten Buchstaben abdecken (zum Beispiel HERAN, FOLGT und MUSIK), und löse dann ein Feld pro Versuch.** Damit bleiben 10 Versuche für acht Felder, du kannst also nur zwei verschenken. Nimm dir als Nächstes immer das Feld mit den wenigsten möglichen Lösungen vor und mach jeden Versuch zu einem echten Kandidaten für ein Feld.",
  "sections": [
    {
      "heading": "Die Herausforderung",
      "blocks": [
        {
          "type": "p",
          "text": "Im Modus **8 Wörter** von [Vier Wörter raten](/de/spiele/vier-woerter-raten/) hast du **13 Versuche für acht Felder**. Jeder Versuch landet auf allen acht Feldern, die noch offen sind. Das bekannteste Spiel dieser Art ist Octordle; Farben und Regeln sind dieselben wie beim Spiel mit 4 Wörtern."
        }
      ]
    },
    {
      "heading": "1. Drei Startwörter, keine Wiederholungen",
      "blocks": [
        {
          "type": "p",
          "text": "Nimm drei Wörter mit fünfzehn verschiedenen häufigen Buchstaben, zum Beispiel **HERAN, FOLGT und MUSIK**. Bei acht Feldern ist jeder Erkundungsversuch achtmal so nützlich, und drei Startwörter zeigen dir meist die meisten Buchstaben in jedem Wort."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "KUNST",
            "guesses": [
              "HERAN",
              "FOLGT",
              "MUSIK"
            ]
          },
          "alt": "Startwörter auf dem Feld KUNST: N türkis aus HERAN, T orange aus FOLGT, U orange sowie S und K türkis aus MUSIK.",
          "caption": "Bei KUNST finden die drei Startwörter U an Stelle 2 und T an Stelle 5 und zeigen N, S und K an anderen Stellen."
        }
      ]
    },
    {
      "heading": "2. Ein Feld pro Versuch",
      "blocks": [
        {
          "type": "p",
          "text": "Nach den Startwörtern hast du 10 Versuche für acht Felder. Versuch, **mit jedem Versuch ein Feld zu lösen**: Wähl das Feld mit den wenigsten übrigen Wörtern und tippe eines davon. Selbst wenn es falsch ist, helfen die neuen Farben diesem Feld und den anderen."
        }
      ]
    },
    {
      "heading": "3. Nutz die Kästchen",
      "blocks": [
        {
          "type": "p",
          "text": "Auf der Tastatur mit 8 Wörtern hat jede Taste acht kleine Kästchen, eins pro Feld, in zwei Reihen zu je vier. Schau dir eine Taste an, bevor du sie benutzt: Ein Buchstabe, der auf den meisten Feldern dunkel ist, lohnt sich nur dort, wo er orange oder türkis ist."
        }
      ]
    },
    {
      "heading": "4. Behalte zwei Ersatzversuche",
      "blocks": [
        {
          "type": "p",
          "text": "Versuch, die letzten drei Felder mit mindestens vier übrigen Versuchen zu erreichen. Wenn zwei Felder jeweils nur noch zwei Wörter haben, rate das Wort, das auch beim anderen Feld helfen könnte."
        }
      ]
    },
    {
      "heading": "5. Lass dir von Hops helfen",
      "blocks": [
        {
          "type": "p",
          "text": "Du kommst nicht weiter? Drück auf **Zeig's mir**: Hops hebt das Feld hervor, das der Lösung am nächsten ist, und schlägt ein Wort vor, das dort zu allen Hinweisen passt."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie viele Versuche hat man bei 8 Wörtern?",
      "13 Versuche. Ein Feld stoppt, sobald du es gelöst hast."
    ],
    [
      "Was ist ein guter Start bei 8 Wörtern?",
      "Drei Startwörter mit fünfzehn verschiedenen häufigen Buchstaben, zum Beispiel HERAN, FOLGT und MUSIK."
    ],
    [
      "Wie entscheide ich, welches Feld ich als Nächstes löse?",
      "Nimm das mit den wenigsten noch möglichen Wörtern, meist das mit den meisten orangen Kacheln."
    ],
    [
      "Sind 8 Wörter schwerer als 4?",
      "Ja: 13 Versuche für acht Felder lassen etwa zwei Ersatzversuche, 9 Versuche für vier Felder etwa drei."
    ],
    [
      "Gibt es ein Tagesrätsel mit 8 Wörtern?",
      "Das Tagesrätsel hat vier Wörter; 8 Wörter ist ein Übungsmodus, den du so oft spielen kannst, wie du willst."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "word-guess-quad-strategy"
  ]
};

export default article;
