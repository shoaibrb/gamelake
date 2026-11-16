import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-shut-the-box",
  "slug": "shut-the-box-regler",
  "game": "shutthebox",
  "title": "Shut the Box regler: så spelar du steg för steg",
  "seoTitle": "Shut the Box regler och poängräkning | GameLake",
  "description": "Regler för Shut the Box på enkel svenska: slå två tärningar, fäll brickor som blir summan, när du slår med en tärning, poäng och hur du vinner.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "answer": "Så här spelar du Shut the Box: **slå två tärningar och fäll ner öppna brickor som tillsammans blir summan av slaget**. Med en åtta kan du stänga 8, eller 6 och 2, eller 5, 2 och 1. Fortsätt slå tills inga öppna brickor går att lägga ihop till ditt slag. Din poäng är **summan av brickorna som står kvar**, och lägst poäng vinner. **Stänger du alla brickor vinner du direkt.** När 7, 8 och 9 är nere får du slå med en enda tärning.",
  "sections": [
    {
      "heading": "Det här behöver du",
      "blocks": [
        {
          "type": "p",
          "text": "En låda med nio numrerade brickor (1 till 9) och två tärningar. [Spela Shut the Box online](/games/shut-the-box/) så sköter spelet både lådan, tärningarna och poängen åt dig."
        },
        {
          "type": "ul",
          "items": [
            "Hur många spelare som helst turas om, en omgång var.",
            "Alla brickor börjar öppna (stående).",
            "Varje spelare spelar tills det tar stopp, sedan räknas de öppna brickorna."
          ]
        }
      ]
    },
    {
      "heading": "En runda, steg för steg",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Slå båda tärningarna och räkna ihop summan.",
            "Fäll ner **öppna brickor som tillsammans blir exakt den summan**. En bricka, två, tre eller fyra spelar ingen roll, så länge summan stämmer.",
            "Slå igen och upprepa.",
            "När **ingen kombination av öppna brickor** blir ditt slag är din tur slut."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "dice",
            "rows": [
              {
                "label": "Slag",
                "dice": [
                  5,
                  3
                ],
                "pts": "= 8"
              }
            ]
          },
          "alt": "Två tärningar som visar 5 och 3, tillsammans 8.",
          "caption": "Ett slag på 8: du kan stänga 8, eller 7 + 1, 6 + 2, 5 + 3, eller 5 + 2 + 1 och så vidare."
        },
        {
          "type": "table",
          "head": [
            "Ditt slag",
            "Så kan du stänga (full låda)"
          ],
          "rows": [
            [
              "4",
              "4 · 3 + 1"
            ],
            [
              "7",
              "7 · 6 + 1 · 5 + 2 · 4 + 3 · 4 + 2 + 1"
            ],
            [
              "8",
              "8 · 7 + 1 · 6 + 2 · 5 + 3 · 5 + 2 + 1 · 4 + 3 + 1"
            ],
            [
              "12",
              "9 + 3 · 8 + 4 · 7 + 5 · 9 + 2 + 1 …"
            ]
          ],
          "caption": "Du väljer själv vilken kombination du stänger. Valet spelar roll: se strategiguiden."
        }
      ]
    },
    {
      "heading": "Slå med en tärning",
      "blocks": [
        {
          "type": "p",
          "text": "När **7, 8 och 9 är stängda** blir resten av lådan högst 21 tillsammans, och då får du slå med **en tärning i stället för två**. När bara de små brickorna återstår är en tärning oftast det bästa valet, eftersom två tärningar aldrig kan ge en 1:a och sällan ger en 2:a eller 3:a."
        }
      ]
    },
    {
      "heading": "Poäng och vinst",
      "blocks": [
        {
          "type": "p",
          "text": "När din tur är slut lägger du ihop brickorna som står kvar öppna. Det är din poäng. Brickorna 1, 2 och 4 kvar ger 7 poäng. När alla har spelat **vinner den som har lägst poäng**."
        },
        {
          "type": "p",
          "text": "Stänger du **alla brickor** har du **stängt lådan**: du vinner omgången direkt med 0 poäng."
        },
        {
          "type": "tip",
          "text": "Vissa spelare läser de öppna brickorna som ett tal i stället (1, 2 och 4 öppna = 124). GameLake lägger ihop dem, vilket är det vanligaste sättet."
        }
      ]
    },
    {
      "heading": "Reglerna i korthet",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Regel",
            "GameLake"
          ],
          "rows": [
            [
              "Brickor",
              "1 till 9"
            ],
            [
              "Tärningar",
              "Två, en tärning när 7, 8 och 9 är stängda"
            ],
            [
              "Brickor per slag",
              "Valfria öppna brickor som blir exakt summan"
            ],
            [
              "Turen slutar",
              "Inga öppna brickor blir slaget"
            ],
            [
              "Poäng",
              "Summan av öppna brickor, lägst vinner"
            ],
            [
              "Stäng lådan",
              "Alla brickor nere: direkt vinst"
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Vad händer om man stänger lådan?",
      "Du vinner direkt med 0 poäng. Med bra spel händer det i ungefär ett spel av tio."
    ],
    [
      "Kan man stänga fler än två brickor på en gång?",
      "Ja. Hur många öppna brickor som helst går bra, så länge de blir exakt ditt slag: en tia kan vara 4 + 3 + 2 + 1."
    ],
    [
      "När får man slå med en tärning?",
      "När 7, 8 och 9 är stängda. Du kan fortfarande välja två tärningar om du vill."
    ],
    [
      "Hur många kan spela Shut the Box?",
      "Hur många som helst, en i taget. På GameLake kan du spela själv, mot Hops, med vänner på samma enhet eller med upp till fyra personer online."
    ]
  ],
  "related": [
    "shut-the-box-strategy",
    "farkle-rules",
    "farkle-strategy"
  ]
};

export default article;
