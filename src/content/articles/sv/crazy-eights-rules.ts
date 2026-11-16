import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "crazy-eights-rules",
  "slug": "vandatta-regler",
  "game": "crazyeights",
  "title": "Vändåtta: regler och så spelar du (och vinner)",
  "seoTitle": "Vändåtta: regler och så spelar du | GameLake",
  "description": "Regler för vändåtta: utdelning, följa färg eller siffra, åttor är jokrar, att dra kort, sista kortet, poäng, actionkort och tips för att vinna.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "answer": "I **vändåtta** får varje spelare 7 kort (på många håll 5 kort om ni är fler än två). På din tur lägger du ett kort som **passar översta kortet i kasthögen i färg eller siffra**. **Åttor är jokrar**: lägg en på vad som helst och bestäm nästa färg. Kan du inte lägga, **drar du ett kort**. Den som först blir av med alla sina kort vinner och får poäng för korten som finns kvar i de andras händer.",
  "sections": [
    {
      "heading": "1. Det här behöver du och så delar du ut",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Spelare:** 2 till 7, med en vanlig kortlek på 52 kort (två lekar om ni är många).",
            "**Utdelning:** 7 kort var när ni är två. Med tre eller fler är det vanligt att dela 5 var. I GameLake får alla 7.",
            "**Start:** resten av leken läggs med baksidan upp som dragbunke, och översta kortet vänds upp och startar kasthögen. Om det kortet är en åtta brukar många gömma det i leken och vända ett nytt."
          ]
        }
      ]
    },
    {
      "heading": "2. Så fungerar en tur",
      "blocks": [
        {
          "type": "p",
          "text": "Spelet går runt bordet. På din tur lägger du **ett** kort på kasthögen som passar översta kortet **i färg eller i valör**: på en 9♣ får du lägga valfri klöver eller valfri nia."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "9♣"
              }
            ],
            "columns": [
              {
                "up": [
                  "9♥"
                ]
              },
              {
                "up": [
                  "4♣"
                ]
              },
              {
                "up": [
                  "K♦"
                ]
              },
              {
                "up": [
                  "8♠"
                ]
              },
              {
                "up": [
                  "2♥"
                ]
              }
            ],
            "ring": [
              "c0",
              "c1",
              "c3"
            ],
            "warn": [
              "c2",
              "c4"
            ],
            "note": "På en 9♣ passar 9♥, 4♣ och jokern 8"
          },
          "alt": "En hand med fem kort under en kasthög där klöver nio ligger överst. Hjärter nio, klöver fyra och spader åtta har limegröna ringar. Ruter kung och hjärter två har orange ringar.",
          "caption": "9♥ passar i siffra, 4♣ i färg och åttan passar på allt. K♦ och 2♥ går inte att lägga."
        },
        {
          "type": "ul",
          "items": [
            "**Åttor är jokrar.** Lägg en åtta på vilket kort som helst och säg vilken färg som gäller härnäst. Nästa spelare måste följa den färgen (eller lägga en annan åtta).",
            "**Kan du inte lägga?** Dra ett kort från dragbunken. I GameLake drar du ett kort. Passar det får du lägga det direkt, annars är din tur slut. (En del familjer fortsätter dra tills ett kort passar.)",
            "**Tar dragbunken slut?** Blanda kasthögen, utom översta kortet, och gör en ny dragbunke."
          ]
        }
      ]
    },
    {
      "heading": "3. Säg till när du har ett kort kvar",
      "blocks": [
        {
          "type": "p",
          "text": "När du lägger ditt näst sista kort varnar du bordet: **”Sista kortet!”** Om någon hinner ertappa dig utan att du sagt det, drar du straffkort, oftast två. I spelet trycker du på knappen **Sista kortet!** innan du lägger."
        }
      ]
    },
    {
      "heading": "4. Vinna och räkna poäng",
      "blocks": [
        {
          "type": "p",
          "text": "Den som först har inga kort kvar vinner given. Vill du spela ett längre spel får vinnaren poäng för alla kort som de andra har kvar, och den som först når en överenskommen summa (ofta 100 när ni är två) vinner:"
        },
        {
          "type": "table",
          "head": [
            "Kort",
            "Poäng"
          ],
          "rows": [
            [
              "Varje 8",
              "50"
            ],
            [
              "Kung, dam, knekt (K, Q, J)",
              "10"
            ],
            [
              "Ess",
              "1"
            ],
            [
              "2 till 10",
              "Kortets siffra"
            ]
          ],
          "caption": "Vanlig poängräkning i vändåtta för korten som finns kvar i förlorarnas händer."
        }
      ]
    },
    {
      "heading": "5. Vändåtta med actionkort",
      "blocks": [
        {
          "type": "p",
          "text": "Många spelar med extra krafter på vissa kort, på samma sätt som i de färgade kortspelen du köper i butik. I GameLake kallas de **Action-reglerna**. Hemma hos andra går vändåtta under olika namn och husregler, så fråga alltid vad som gäller innan ni drar igång:"
        },
        {
          "type": "table",
          "head": [
            "Kort",
            "Vad det gör"
          ],
          "rows": [
            [
              "8",
              "Joker: byt färg"
            ],
            [
              "2",
              "Nästa spelare drar 2, om hen inte svarar med en ny 2 (då drar nästa 4, och så vidare)"
            ],
            [
              "Dam (Q)",
              "Hoppa över: nästa spelare missar sin tur"
            ],
            [
              "Ess (A)",
              "Vänd: spelet byter riktning"
            ]
          ],
          "caption": "Action-reglerna i GameLakes vändåtta."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "2♣"
              }
            ],
            "columns": [
              {
                "up": [
                  "2♥"
                ]
              },
              {
                "up": [
                  "7♣"
                ]
              },
              {
                "up": [
                  "Q♣"
                ]
              }
            ],
            "ring": [
              "c0"
            ],
            "arrows": [
              [
                "c0",
                "t1"
              ]
            ],
            "note": "Svara på 2♣ med din 2♥"
          },
          "alt": "En klöver två överst i kasthögen och en hand med tre kort. En pil går från hjärter två, som har limegrön ring, till högen.",
          "caption": "Någon la en tvåa: svara med en egen tvåa, så växer straffet och går vidare."
        },
        {
          "type": "p",
          "text": "Nära släktingar är **Mau Mau** från Tyskland och **Makao** från Polen: läs [reglerna för Mau Mau](/guides/mau-mau-rules/) och [reglerna för Makao](/guides/makao-rules/)."
        }
      ]
    },
    {
      "heading": "6. Tips för att vinna i vändåtta",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Spara din åtta.** Den är din nödutgång när inget annat passar, och det perfekta sista kortet. Spendera den inte tidigt bara för att du kan.",
            "**Byt till din längsta färg.** Efter en åtta nämner du den färg du har flest kort i, så att du har drag kvar.",
            "**Håll koll på vad de andra drar.** Den som drar kort på klöver har förmodligen inga klöver: byt till klöver när den spelaren står på tur.",
            "**Bli av med höga kort först.** Om någon går ut kostar bildkort och åttor mest poäng.",
            "**Spara en tvåa i Action-reglerna.** Den gör att ett inkommande +2 blir nästa spelares problem."
          ]
        },
        {
          "type": "p",
          "text": "Träna mot Hops: [spela vändåtta](/games/crazy-eights/) gratis på Lätt, Medel eller Svår, tryck på **Lär mig** för råd inför varje drag, eller bjud in upp till tre vänner online."
        }
      ]
    }
  ],
  "faq": [
    [
      "Hur många kort delar man ut i vändåtta?",
      "Sju var när ni är två. Med tre eller fler delar många ut fem var. GameLake delar ut sju kort till alla fyra spelare."
    ],
    [
      "Kan man lägga en åtta på en åtta?",
      "Ja. En åtta är en joker och kan läggas på vilket kort som helst, även på en annan åtta, och du bestämmer färgen på nytt."
    ],
    [
      "Vad händer om man inte kan lägga i vändåtta?",
      "Du drar ett kort. I GameLakes version drar du ett och får lägga det om det passar. Enligt vissa husregler fortsätter du dra tills du kan lägga."
    ],
    [
      "Får man gå ut på en åtta?",
      "Ja. Ditt sista kort kan vara vilket kort som helst som går att lägga, även en åtta."
    ],
    [
      "Är vändåtta samma sak som Uno?",
      "Uno är ett varumärkesskyddat spel som bygger på vändåtta, med egna specialkort. Vändåtta spelas med en vanlig kortlek. Action-reglerna lägger till dra-två-, hoppa-över- och vändkort i samma anda."
    ],
    [
      "Hur vinner man vändåtta?",
      "Bli först med att lägga alla dina kort. Spara åttan till slutet, byt till din längsta färg och bli av med höga kort tidigt."
    ]
  ],
  "related": [
    "mau-mau-rules",
    "makao-rules",
    "hearts-strategy"
  ]
};

export default article;
