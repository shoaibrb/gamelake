import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "shut-the-box-strategy",
  "slug": "strategia-shut-the-box",
  "game": "shutthebox",
  "title": "Strategia per Chiudi la scatola: quali tessere chiudere",
  "seoTitle": "Strategia Chiudi la scatola: quali tessere | GameLake",
  "description": "Strategia per Chiudi la scatola con le probabilità vere: perché chiudere la tessera più alta, quando lanciare un dado solo e quanto spesso si chiude la scatola.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "La migliore strategia per Chiudi la scatola è semplice: **chiudi la singola tessera più alta che puoi** (esce 9? chiudi il 9, non 5 + 4) e **passa a un dado solo** quando le tessere ancora aperte sommano 6 o meno. Le tessere alte sono le più difficili da chiudere più avanti, e tenere aperte tante tessere piccole ti dà più modi di usare ogni lancio. Con il gioco perfetto chiudi la scatola in circa il **9,8% delle partite**.",
  "sections": [
    {
      "heading": "Chiudi prima le tessere alte",
      "blocks": [
        {
          "type": "p",
          "text": "Solo pochi lanci possono chiudere un 9 (un 9 secco, oppure una somma che lo include), e una volta chiusi 7, 8 e 9 tutto diventa più facile. Quindi, quando il tuo lancio corrisponde a una tessera aperta, **prendi quella singola tessera** invece di spezzarla in tante piccole."
        },
        {
          "type": "table",
          "head": [
            "Esce",
            "Mossa migliore",
            "Probabilità di chiudere la scatola dopo",
            "Seconda scelta"
          ],
          "rows": [
            [
              "9",
              "chiudi il 9",
              "14,5%",
              "1 + 8: 6,5%"
            ],
            [
              "8",
              "chiudi l'8",
              "11,9%",
              "3 + 5: 5,8%"
            ],
            [
              "7",
              "chiudi il 7",
              "9,8%",
              "2 + 5: 4,8%"
            ],
            [
              "6",
              "chiudi il 6",
              "9,0%",
              "1 + 5: 4,3%"
            ],
            [
              "10",
              "1 + 9",
              "8,7%",
              "2 + 8: 7,4%"
            ],
            [
              "12",
              "3 + 9",
              "10,7%",
              "4 + 8: 9,7%"
            ]
          ],
          "caption": "Primo lancio, scatola piena, gioco perfetto dopo (calcolato esattamente)."
        },
        {
          "type": "tip",
          "text": "Spezzare un 6 in 1 + 2 + 3 butta via le tue tessere piccole migliori: la tua probabilità scende dal 9,0% all'1,5%."
        }
      ]
    },
    {
      "heading": "Quando esce 10 o più",
      "blocks": [
        {
          "type": "p",
          "text": "Nessuna tessera singola corrisponde, quindi usa il **9 (o la tessera più alta che hai) più la tessera piccola che completa la somma**: 10 = 9 + 1, 11 = 9 + 2, 12 = 9 + 3. Togliere di mezzo una tessera alta vale comunque più che tenersi un 1 o un 2."
        }
      ]
    },
    {
      "heading": "Un dado o due?",
      "blocks": [
        {
          "type": "p",
          "text": "Quando 7, 8 e 9 sono chiusi puoi lanciare un dado solo. Con due dadi non puoi mai fare 1, e fai 2 solo una volta su 36, quindi con **poche tessere piccole rimaste, un dado solo vince**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "dice",
            "rows": [
              {
                "label": "Due dadi",
                "dice": [
                  1,
                  2
                ],
                "pts": "6% di finire"
              },
              {
                "label": "Un dado",
                "dice": [
                  1
                ],
                "pts": "22% di finire"
              }
            ]
          },
          "alt": "Restano aperte le tessere 1 e 2. Con due dadi chiudi la scatola il 6% delle volte, con un dado il 22%.",
          "caption": "Con solo l'1 e il 2 aperti, un dado solo è quasi quattro volte meglio."
        },
        {
          "type": "table",
          "head": [
            "Tessere ancora aperte",
            "Due dadi",
            "Un dado"
          ],
          "rows": [
            [
              "1, 2",
              "6%",
              "22%"
            ],
            [
              "1, 2, 3",
              "19%",
              "33%"
            ],
            [
              "1, 5",
              "16%",
              "22%"
            ],
            [
              "1, 2, 4",
              "24%",
              "19%"
            ],
            [
              "3, 4",
              "19%",
              "6%"
            ]
          ],
          "caption": "Probabilità di chiudere la scatola da lì in poi, gioco perfetto. Un dado è meglio, a meno che le tessere sommino 7 o più."
        },
        {
          "type": "p",
          "text": "La regola pratica: **un dado quando le tessere aperte sommano 6 o meno**, due dadi quando sommano 7 o più."
        }
      ]
    },
    {
      "heading": "Quanto spesso si chiude la scatola?",
      "blocks": [
        {
          "type": "p",
          "text": "Facendo la scelta perfetta a ogni lancio, circa **1 partita su 10** (9,8%). La maggior parte delle partite finisce con qualche tessera piccola ancora aperta, quindi la vera sfida è tenere basso il punteggio: chiudere con solo l'1 e il 2 aperti (3 punti) batte quasi tutti."
        },
        {
          "type": "p",
          "text": "Allenati contro Hops in [Chiudi la scatola](/it/giochi/chiudi-la-scatola/): premi **Insegnami** e ti mostra le tessere migliori per il tuo lancio e ti spiega perché."
        }
      ]
    }
  ],
  "faq": [
    [
      "Qual è la migliore prima mossa a Chiudi la scatola?",
      "Chiudi la tessera che corrisponde esattamente al tuo lancio. Per un 10, 11 o 12, chiudi il 9 più la tessera piccola che copre la differenza."
    ],
    [
      "Devo lanciare un dado o due?",
      "Un dado quando le tessere aperte sommano 6 o meno, due dadi quando sommano 7 o più."
    ],
    [
      "Che probabilità ci sono di chiudere la scatola?",
      "Circa il 9,8% con il gioco perfetto e la regola del dado singolo. Senza l'opzione del dado singolo è più bassa."
    ],
    [
      "Chiudi la scatola è tutto fortuna?",
      "I dadi sono fortuna, ma le tue scelte cambiano molto le probabilità: spezzare sempre i lanci in tessere piccole può ridurre più della metà le tue possibilità di chiudere la scatola."
    ]
  ],
  "related": [
    "how-to-play-shut-the-box",
    "farkle-strategy",
    "farkle-scoring"
  ]
};

export default article;
