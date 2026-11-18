import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-pangram",
  "slug": "pangramm",
  "game": "wordhive",
  "title": "Was ist ein Pangramm? Beispiele und Pangramme in Wortspielen",
  "seoTitle": "Was ist ein Pangramm? Bedeutung und Beispiele | GameLake",
  "description": "Ein Pangramm ist ein Satz, der alle Buchstaben des Alphabets enthält. Bekannte deutsche Beispiele und was ein Pangramm im Wabenspiel ist.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Ein **Pangramm** ist ein Satz, der **jeden Buchstaben des Alphabets** mindestens einmal enthält, wie **„Franz jagt im komplett verwahrlosten Taxi quer durch Bayern“**. In Wortspielen, in denen du aus sieben Buchstaben Wörter bildest (wie der [Buchstabenwabe](/de/spiele/buchstabenwabe/)), ist ein Pangramm ein **Wort mit allen sieben Buchstaben**, und es bringt die meisten Punkte.",
  "sections": [
    {
      "heading": "Bekannte deutsche Pangramme",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Franz jagt im komplett verwahrlosten Taxi quer durch Bayern**: der Klassiker, mit dem Schriften gezeigt und Tastaturen getestet werden.",
            "**Victor jagt zwölf Boxkämpfer quer über den großen Sylter Deich**: enthält auch ä, ö, ü und ß.",
            "**Falsches Üben von Xylophonmusik quält jeden größeren Zwerg**: ebenfalls mit allen Umlauten und ß.",
            "**Jeder wackere Bayer vertilgt bequem zwo Pfund Kalbshaxen**: kurz und gut zu merken."
          ]
        },
        {
          "type": "p",
          "text": "Das Wort kommt aus dem Griechischen **pan gramma**, „alle Buchstaben“. Ein **perfektes Pangramm** enthält jeden der 26 Buchstaben genau einmal; das gelingt nur mit sehr seltenen Wörtern, deshalb wiederholen die meisten Pangramme ein paar Buchstaben."
        }
      ]
    },
    {
      "heading": "Was ist ein Pangramm in einem Wabenspiel?",
      "blocks": [
        {
          "type": "p",
          "text": "Im Wabenspiel bekommst du **sieben Buchstaben**, einer davon in der Mitte, und jedes Wort muss den mittleren Buchstaben enthalten. Ein **Pangramm** ist hier ein Wort mit **allen sieben Buchstaben** (sie dürfen sich wiederholen). Jede Wabe hat mindestens eins."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "RAFHSTU",
            "word": "AUSFAHRT",
            "pangram": true
          },
          "alt": "Eine Wabe aus sieben Buchstaben mit R in der goldenen Mitte und A, F, H, S, T, U drumherum; darunter das goldene Wort AUSFAHRT mit allen sieben.",
          "caption": "AUSFAHRT nutzt alle sieben Buchstaben: das Pangramm."
        }
      ]
    },
    {
      "heading": "So viele Punkte bringt ein Pangramm in der Buchstabenwabe",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Wörter mit 4 Buchstaben: **1 Punkt**.",
            "Längere Wörter: **1 Punkt pro Buchstabe**.",
            "Ein Pangramm: seine Länge **plus 7 Bonuspunkte**. AUSFAHRT bringt 8 + 7 = **15**."
          ]
        },
        {
          "type": "p",
          "text": "Ein Pangramm ist also so viel wert wie fünfzehn kurze Wörter. Es früh zu finden ist der schnellste Weg von **Neu im Stock** zur **Bienenkönigin**."
        }
      ]
    },
    {
      "heading": "So findest du das Pangramm",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Bring zuerst die **seltenen Buchstaben** (hier F und H) zusammen: FAHR, HR, FT.",
            "Probier typische Wortteile: **AUS-, AUF-, -T, -ST** oder zusammengesetzte Wörter.",
            "Tipp auf **Mischen**: In neuer Reihenfolge springt das Wort oft ins Auge.",
            "Wörter, die schon viele Buchstaben nutzen, wie FAHRT oder RATHAUS, sind oft nur einen Schritt entfernt."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "RAFHSTU",
            "word": "FAHRT"
          },
          "alt": "Dieselbe Wabe mit dem Wort FAHRT darunter; seine Buchstaben F, A, H, R, T leuchten, die anderen sind gedimmt.",
          "caption": "FAHRT bringt 5: fünf der sieben Buchstaben leuchten."
        },
        {
          "type": "tip",
          "text": "Mehr Wege zu neuen Wörtern in den [Tipps zur Buchstabenwabe](/de/ratgeber/buchstabenwabe-tipps/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Was ist das kürzeste deutsche Pangramm?",
      "Pangramme mit genau 26 Buchstaben gibt es, aber nur mit sehr seltenen Wörtern. Unter natürlichen Sätzen gehört „Jeder wackere Bayer vertilgt bequem zwo Pfund Kalbshaxen“ zu den kürzesten bekannten."
    ],
    [
      "Was ist ein Pangramm bei Spelling Bee?",
      "In Wabenspielen wie dem Spelling Bee der New York Times oder der Buchstabenwabe von GameLake ist ein Pangramm ein Wort, das alle sieben Buchstaben mindestens einmal enthält."
    ],
    [
      "Was ist ein perfektes Pangramm?",
      "Ein Pangramm, das jeden Buchstaben genau einmal enthält, also genau 26 Buchstaben lang ist."
    ],
    [
      "Warum wird „Franz jagt …“ so oft benutzt?",
      "Der Satz ist kurz, gut lesbar und enthält alle 26 Buchstaben, deshalb zeigen Schriftgestalter und Tastaturtests damit jeden Buchstaben."
    ]
  ],
  "related": [
    "word-hive-tips",
    "how-to-unscramble-words",
    "best-starting-words"
  ]
};

export default article;
