import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "crazy-eights-rules",
  "slug": "regole-crazy-eights",
  "game": "crazyeights",
  "title": "Regole di Crazy Eights: come si gioca (e come vincere)",
  "seoTitle": "Regole di Crazy Eights: come si gioca | GameLake",
  "description": "Regole di Crazy Eights: la distribuzione, stesso seme o numero, gli 8 jolly, pescare, dichiarare l'ultima carta, i punti e le carte azione.",
  "published": "2026-11-13",
  "updated": "2026-11-13",
  "answer": "A **Crazy Eights** ogni giocatore riceve 7 carte (spesso 5 se si è in più di due). Al tuo turno giochi una carta **dello stesso seme o dello stesso numero della carta in cima agli scarti**. **Gli 8 sono jolly**: li giochi su tutto e dici il seme successivo. Se non puoi giocare, **peschi una carta**. Vince chi resta per primo senza carte e conta le carte rimaste agli altri.",
  "sections": [
    {
      "heading": "1. Cosa serve e la distribuzione",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Giocatori:** da 2 a 7, con un mazzo francese da 52 carte (due mazzi per i gruppi grandi).",
            "**La distribuzione:** 7 carte a testa in due; in tre o più è comune darne 5. Su GameLake tutti ricevono 7 carte.",
            "**L'inizio:** il resto del mazzo resta coperto come mazzo da pescare e la sua prima carta si gira per aprire gli scarti. Se è un 8, molti la rimettono nel mazzo e ne girano un'altra."
          ]
        }
      ]
    },
    {
      "heading": "2. Com'è fatto un turno",
      "blocks": [
        {
          "type": "p",
          "text": "Si gioca a turno attorno al tavolo. Al tuo turno metti **una** carta sugli scarti che corrisponda a quella in cima **per seme o per numero**: su un 9♣ va bene qualsiasi fiori o qualsiasi 9."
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
            "note": "Su un 9♣: il 9♥, il 4♣ e l'8 jolly"
          },
          "alt": "Una mano di cinque carte sotto la pila degli scarti con il nove di fiori. Il nove di cuori, il quattro di fiori e l'otto di picche sono cerchiati in verde lime; il re di quadri e il due di cuori in arancione.",
          "caption": "Il 9♥ corrisponde nel numero, il 4♣ nel seme e l'8 va bene su tutto. Il K♦ e il 2♥ non si possono giocare."
        },
        {
          "type": "ul",
          "items": [
            "**Gli 8 sono jolly.** Metti un 8 su qualsiasi carta e di' quale seme viene dopo. Il prossimo deve seguire quel seme (o giocare un altro 8).",
            "**Non puoi giocare?** Pesca dal mazzo. Nella versione di GameLake peschi una carta; se va bene puoi giocarla subito, altrimenti il turno finisce. (In alcune case si pesca finché non esce una carta giocabile.)",
            "**Il mazzo è finito?** Mescola gli scarti, tranne la carta in cima, e fanne uno nuovo."
          ]
        }
      ]
    },
    {
      "heading": "3. Dichiarare l'ultima carta",
      "blocks": [
        {
          "type": "p",
          "text": "Quando giochi la penultima carta, avvisa il tavolo: **«Ultima!»** Se ti scoprono senza averlo detto, peschi una penalità, di solito due carte. Nel gioco, tocca il pulsante **Ultima!** prima di giocare."
        }
      ]
    },
    {
      "heading": "4. Vincere e contare i punti",
      "blocks": [
        {
          "type": "p",
          "text": "Vince la mano chi resta senza carte. Per una partita lunga, il vincitore somma le carte rimaste agli altri e vince chi arriva per primo a un totale concordato (spesso 100 in due):"
        },
        {
          "type": "table",
          "head": [
            "Carta",
            "Punti"
          ],
          "rows": [
            [
              "Ogni 8",
              "50"
            ],
            [
              "K, Q, J",
              "10"
            ],
            [
              "Asso",
              "1"
            ],
            [
              "Dal 2 al 10",
              "Il suo numero"
            ]
          ],
          "caption": "Il conteggio più comune di Crazy Eights per le carte rimaste in mano."
        }
      ]
    },
    {
      "heading": "5. Crazy Eights con le carte azione",
      "blocks": [
        {
          "type": "p",
          "text": "Molti giocano con poteri extra su alcune carte, la stessa idea dei giochi di carte colorate che si comprano nei negozi. Su GameLake sono le regole **Azione**:"
        },
        {
          "type": "table",
          "head": [
            "Carta",
            "Cosa fa"
          ],
          "rows": [
            [
              "8",
              "Jolly: cambia il seme"
            ],
            [
              "2",
              "Il prossimo pesca 2, a meno che risponda con un altro 2 (allora il successivo pesca 4, e così via)"
            ],
            [
              "Q",
              "Salta: il prossimo perde il turno"
            ],
            [
              "A",
              "Inverte il giro"
            ]
          ],
          "caption": "Le regole Azione di Crazy Eights su GameLake."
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
            "note": "Rispondi al 2♣ con il tuo 2♥"
          },
          "alt": "Un due di fiori sugli scarti e una mano di tre carte. Una freccia va dal due di cuori, cerchiato in verde lime, alla pila.",
          "caption": "Qualcuno ha giocato un 2: rispondi con il tuo 2 e la penalità cresce e passa al prossimo."
        },
        {
          "type": "p",
          "text": "Parenti stretti sono il **Mau Mau** tedesco e il **Makao** polacco: puoi sceglierne le regole sotto il tavolo di [Crazy Eights](/it/giochi/crazy-eights/)."
        }
      ]
    },
    {
      "heading": "6. Consigli per vincere a Crazy Eights",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Tieni il tuo 8.** È la tua via d'uscita quando niente va bene e l'ultima carta perfetta. Non sprecarlo presto.",
            "**Passa al seme più lungo.** Dopo un 8, chiedi il seme di cui hai più carte.",
            "**Guarda chi pesca.** Chi pesca su fiori probabilmente non ha fiori: cambia in fiori quando tocca a lui.",
            "**Liberati prima delle carte alte.** Se un altro chiude, figure e 8 costano di più.",
            "**Tieni un 2 nelle regole Azione.** Trasforma il +2 che ti arriva in un problema per il prossimo."
          ]
        },
        {
          "type": "p",
          "text": "Allenati contro Hops: [gioca a Crazy Eights](/it/giochi/crazy-eights/) gratis a Facile, Medio o Difficile, tocca **Insegnami** per un consiglio a ogni mossa, o invita fino a tre amici online."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante carte si danno a Crazy Eights?",
      "Sette a testa in due. In tre o più molti ne danno cinque; GameLake ne dà sette a tutti e quattro i giocatori."
    ],
    [
      "Si può giocare un 8 su un 8?",
      "Sì. L'8 è jolly e va su qualsiasi carta, anche su un altro 8, e scegli di nuovo il seme."
    ],
    [
      "Cosa succede se non puoi giocare?",
      "Peschi una carta. Nella versione di GameLake ne peschi una e puoi giocarla se va bene; in alcune case si pesca finché non si può giocare."
    ],
    [
      "Si può chiudere con un 8?",
      "Sì. L'ultima carta può essere qualsiasi carta giocabile, anche un 8."
    ],
    [
      "Crazy Eights è come Uno?",
      "Uno è un gioco di marca basato su Crazy Eights, con le sue carte speciali. Crazy Eights si gioca con un mazzo normale; le regole Azione aggiungono pesca due, salta turno e cambio giro con lo stesso spirito."
    ],
    [
      "Come si vince a Crazy Eights?",
      "Giocando per primo tutte le carte. Tieni l'8 per la fine, passa al seme più lungo e liberati presto delle carte alte."
    ]
  ],
  "related": [
    "mau-mau-rules",
    "makao-rules",
    "hearts-strategy"
  ]
};

export default article;
