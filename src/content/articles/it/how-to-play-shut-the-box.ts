import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-shut-the-box",
  "slug": "regole-shut-the-box",
  "game": "shutthebox",
  "title": "Come si gioca a Chiudi la scatola: le regole",
  "seoTitle": "Regole di Chiudi la scatola (Shut the Box) | GameLake",
  "description": "Le regole di Chiudi la scatola spiegate semplici: tira due dadi, abbassa le tessere che fanno il totale, quando tirare un dado solo, punteggio e vittoria.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "related": [
    "shut-the-box-strategy",
    "farkle-rules",
    "farkle-strategy"
  ],
  "answer": "Per giocare a Chiudi la scatola (Shut the Box) **tira due dadi e abbassa le tessere ancora aperte che sommate fanno il totale**: con un 8 puoi chiudere l'8, oppure 6 e 2, oppure 5, 2 e 1. Continua a tirare finché nessuna combinazione di tessere aperte fa il tuo numero; il tuo punteggio è la **somma delle tessere ancora aperte** e vince chi ha il punteggio più basso. **Se chiudi tutte le tessere vinci subito.** Quando 7, 8 e 9 sono abbassate puoi tirare un dado solo.",
  "sections": [
    {
      "heading": "Cosa serve",
      "blocks": [
        {
          "type": "p",
          "text": "Una scatola con nove tessere numerate (da 1 a 9) e due dadi. Se [giochi a Chiudi la scatola online](/it/giochi/chiudi-la-scatola/), scatola, dadi e punteggio sono già pronti."
        },
        {
          "type": "ul",
          "items": [
            "Possono giocare quanti giocatori vuoi, uno dopo l'altro, un turno a testa.",
            "All'inizio tutte le tessere sono aperte (in piedi).",
            "Ognuno gioca finché non resta bloccato, poi si contano le tessere aperte."
          ]
        }
      ]
    },
    {
      "heading": "Un turno, passo per passo",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Tira i due dadi e fai la somma.",
            "Abbassa **qualsiasi tessera aperta che sommata faccia quel totale**. Una tessera, due, tre o quattro: non importa, basta che la somma sia esatta.",
            "Tira di nuovo e ripeti.",
            "Quando **nessuna combinazione di tessere aperte** fa il numero uscito, il tuo turno finisce."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "dice",
            "rows": [
              {
                "label": "Lancio",
                "dice": [
                  5,
                  3
                ],
                "pts": "= 8"
              }
            ]
          },
          "alt": "Due dadi che mostrano 5 e 3, per un totale di 8.",
          "caption": "Esce 8: puoi chiudere l'8, oppure 7 + 1, 6 + 2, 5 + 3, oppure 5 + 2 + 1, e così via."
        },
        {
          "type": "table",
          "head": [
            "Il tuo lancio",
            "Modi per chiuderlo (scatola piena)"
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
          "caption": "Scegli tu quale combinazione chiudere. La scelta conta: guarda la guida alla strategia."
        }
      ]
    },
    {
      "heading": "Tirare un dado solo",
      "blocks": [
        {
          "type": "p",
          "text": "Quando **7, 8 e 9 sono tutte chiuse**, il resto della scatola vale al massimo 21 e puoi tirare **un dado invece di due**. Con poche tessere piccole rimaste, un dado solo di solito conviene, perché con due dadi non può uscire 1 e raramente escono 2 o 3."
        }
      ]
    },
    {
      "heading": "Punteggio e vittoria",
      "blocks": [
        {
          "type": "p",
          "text": "Quando il turno finisce, somma le tessere ancora aperte: quello è il tuo punteggio. Se restano aperte l'1, il 2 e il 4, fai 7. Dopo che hanno giocato tutti, **vince il punteggio più basso**."
        },
        {
          "type": "p",
          "text": "Se chiudi **tutte le tessere** hai **chiuso la scatola**: vinci subito il round con un punteggio di 0."
        },
        {
          "type": "tip",
          "text": "Alcuni giocatori leggono le tessere aperte come un numero (1, 2 e 4 aperte = 124). GameLake le somma, che è il metodo più diffuso."
        }
      ]
    },
    {
      "heading": "Riepilogo veloce delle regole",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Regola",
            "GameLake"
          ],
          "rows": [
            [
              "Tessere",
              "Da 1 a 9"
            ],
            [
              "Dadi",
              "Due; uno solo quando 7, 8 e 9 sono chiuse"
            ],
            [
              "Tessere per lancio",
              "Qualsiasi tessera aperta che sommata faccia il totale esatto"
            ],
            [
              "Fine del turno",
              "Nessuna tessera aperta fa il numero uscito"
            ],
            [
              "Punteggio",
              "Somma delle tessere aperte, vince il più basso"
            ],
            [
              "Chiudere la scatola",
              "Tutte le tessere abbassate: vittoria immediata"
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Cosa succede se chiudi la scatola?",
      "Vinci subito con un punteggio di 0. Giocando bene succede circa una partita su 10."
    ],
    [
      "Si possono chiudere più di due tessere insieme?",
      "Sì. Va bene qualsiasi numero di tessere aperte, purché sommate facciano esattamente il tuo lancio: un 10 può essere 4 + 3 + 2 + 1."
    ],
    [
      "Quando si può tirare un dado solo?",
      "Quando 7, 8 e 9 sono tutte chiuse. Se preferisci, puoi comunque scegliere di tirare due dadi."
    ],
    [
      "Quante persone possono giocare a Chiudi la scatola?",
      "Quante vuoi, una dopo l'altra. Su GameLake puoi giocare da solo, contro Hops, con amici sullo stesso dispositivo oppure online fino a quattro persone."
    ]
  ]
};

export default article;
