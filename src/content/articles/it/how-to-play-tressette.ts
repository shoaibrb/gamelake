import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "come-si-gioca-a-tressette",
  "source": "how-to-play-tressette",
  "game": "tressette",
  "title": "Come si gioca a Tressette: guida passo passo",
  "seoTitle": "Come si gioca a Tressette: guida passo passo | GameLake",
  "description": "Come si gioca a Tressette passo passo: la distribuzione, le prese, la pesca dal mazzo, rispondere al seme, il conteggio dei punti e il gioco a coppie.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Per giocare a Tressette, dai 10 carte a ogni giocatore, apri con una carta qualsiasi e vinci ogni presa con la carta più alta del seme di mano.** L'ordine è 3, 2, Asso, Re, Cavallo, Fante, 7, 6, 5, 4 e non ci sono briscole. In due, chi vince pesca per primo dal mazzo. **Rispondi al seme quando il mazzo è finito, prendi gli Assi e l'ultima presa e arriva per primo a 21 punti.**",
  "sections": [
    {
      "heading": "1. Prepara la partita",
      "blocks": [
        {
          "type": "p",
          "text": "Prendi il **mazzo italiano da 40 carte** e dai **10 carte** a ogni giocatore. In due le altre 20 carte restano al centro come mazzo; in **quattro** si formano due squadre, con i compagni seduti di fronte, e si gioca con tutto il mazzo distribuito."
        },
        {
          "type": "p",
          "text": "Su GameLake scegli Facile, Medio o Difficile e premi Distribuisci: [Tressette](/it/giochi/tressette/)."
        }
      ]
    },
    {
      "heading": "2. Gioca la tua prima presa",
      "blocks": [
        {
          "type": "p",
          "text": "Il primo giocatore apre con una carta qualsiasi, poi ognuno gioca la sua a turno. **Vince la carta più alta del seme di mano**: un Tre batte un Asso, che batte un Re. Una carta di un altro seme non può mai vincere la presa."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "di mano"
              },
              {
                "code": "10s",
                "tag": "Re"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "il 3 prende"
              },
              {
                "code": "7d",
                "tag": "altro seme"
              }
            ],
            "note": "Il 3 batte l'Asso e il Re; una carta di un altro seme non vince mai"
          },
          "alt": "L'Asso di spade è di mano, poi un Re, il Tre di spade e una carta di un altro seme. Vince il Tre di spade.",
          "caption": "Vince la carta più alta del seme di mano."
        }
      ]
    },
    {
      "heading": "3. Pesca e continua a giocare",
      "blocks": [
        {
          "type": "p",
          "text": "In **due**, dopo ogni presa chi ha vinto pesca per primo e l'altro pesca dopo, così hai sempre 10 carte finché c'è il mazzo. Chi vince apre la presa successiva."
        },
        {
          "type": "p",
          "text": "Finché ci sono carte nel mazzo puoi giocare **qualsiasi** carta, anche di un altro seme. È il momento di liberarti delle carte deboli e tenere le migliori."
        }
      ]
    },
    {
      "heading": "4. Rispondi al seme quando il mazzo è finito",
      "blocks": [
        {
          "type": "p",
          "text": "Quando il mazzo è vuoto devi **rispondere al seme**: se esce una coppa e tu hai una coppa, devi giocarla. Se non ne hai, puoi giocare qualsiasi carta. In quattro il mazzo non c'è, quindi questa regola vale fin dalla prima presa."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "di mano"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "devi rispondere"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Senza più mazzo, se esce una coppa devi giocare una coppa, se ce l'hai"
          },
          "alt": "Esce una coppa e le uniche risposte lecite sono le coppe che hai in mano.",
          "caption": "Senza più mazzo, devi rispondere al seme."
        }
      ]
    },
    {
      "heading": "5. Conta i punti",
      "blocks": [
        {
          "type": "p",
          "text": "Un **Asso vale 1 punto**; **3, 2, Re, Cavallo e Fante valgono ⅓ ciascuno**; l'**ultima presa vale 1 punto**. A fine smazzata ogni squadra butta la frazione e una smazzata distribuisce 11 punti in tutto."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 punto"
              },
              {
                "code": "3s",
                "tag": "⅓"
              },
              {
                "code": "2s",
                "tag": "⅓"
              },
              {
                "code": "10s",
                "tag": "⅓"
              },
              {
                "code": "9s",
                "tag": "⅓"
              },
              {
                "code": "8s",
                "tag": "⅓"
              }
            ],
            "note": "Asso = 1 punto; 3, 2, Re, Cavallo e Fante = ⅓ ciascuno; dal 7 al 4 = 0"
          },
          "alt": "L'Asso che vale 1 punto e le cinque carte che valgono un terzo ciascuna.",
          "caption": "Conta i terzi, poi butta la frazione."
        },
        {
          "type": "p",
          "text": "Si gioca smazzata dopo smazzata finché una squadra arriva a **21 punti** (o a 11 nella partita breve)."
        }
      ]
    },
    {
      "heading": "6. Giocare a coppie",
      "blocks": [
        {
          "type": "p",
          "text": "In quattro tu e il tuo compagno vincete e perdete insieme. Quando il compagno sta vincendo la presa, puoi **aggiungere una carta di punti** (si dice caricare). A fine smazzata i vostri punti si sommano."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "il compagno apre"
              },
              {
                "code": "5c",
                "tag": "avversario"
              },
              {
                "code": "10c",
                "ring": "lime",
                "tag": "carica"
              },
              {
                "code": "2d"
              }
            ],
            "note": "Il tuo compagno sta vincendo: metti una carta di punti nella sua presa"
          },
          "alt": "Il compagno apre con l'Asso di coppe e sta vincendo; tu aggiungi il Re di coppe alla sua presa.",
          "caption": "Porta punti alle prese vincenti del compagno."
        }
      ]
    }
  ],
  "faq": [
    [
      "Come si comincia una partita a Tressette?",
      "Dai 10 carte a ogni giocatore dal mazzo italiano da 40. Il primo giocatore apre con una carta qualsiasi e gli altri giocano a turno; vince la presa la carta più alta del seme di mano."
    ],
    [
      "Chi apre la presa successiva a Tressette?",
      "Chi ha vinto la presa precedente. In due, chi vince pesca anche per primo dal mazzo."
    ],
    [
      "Cosa succede quando finisce il mazzo a Tressette?",
      "Devi rispondere al seme, se puoi. Fino ad allora, in due, puoi giocare qualsiasi carta."
    ],
    [
      "In quanti si può giocare a Tressette?",
      "In due, oppure in quattro a coppie (2 contro 2). Su GameLake non ci sono regole per tre giocatori."
    ],
    [
      "Quanto dura una partita a Tressette?",
      "Una smazzata finisce in pochi minuti. Una partita a 21 di solito richiede circa quattro smazzate; la partita breve a 11 ne richiede di solito due."
    ]
  ],
  "related": [
    "tressette-rules",
    "tressette-strategy"
  ]
};

export default article;
