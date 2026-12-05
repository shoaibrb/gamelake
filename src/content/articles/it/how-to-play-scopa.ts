import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "come-si-gioca-a-scopa",
  "source": "how-to-play-scopa",
  "game": "scopa",
  "title": "Come si gioca a Scopa: la prima partita, mano per mano",
  "seoTitle": "Come si gioca a Scopa: prima partita passo passo | GameLake",
  "description": "Impara la Scopa giocando una partita: le carte date, la prima presa, una presa per somma, una scopa e i punti a fine smazzata. Ogni mossa con le carte.",
  "published": "2026-11-09",
  "updated": "2026-12-05",
  "answer": "**Il modo più veloce per imparare la Scopa è giocare una smazzata.** Tu e l'avversario ricevete 3 carte da un mazzo italiano da 40, e 4 carte vanno scoperte in tavola. Al tuo turno giochi una carta: se in tavola c'è una carta dello stesso valore la prendi, se alcune carte sommano il suo valore prendi quelle, altrimenti la tua carta resta in tavola. Prendere tutte le carte della tavola è una **scopa** e vale un punto. Qui sotto giochiamo insieme i primi turni di una partita vera.",
  "sections": [
    {
      "heading": "Le carte date",
      "blocks": [
        {
          "type": "p",
          "text": "Due giocatori, un mazzo italiano da 40 carte (dall'Asso al 7, poi il Fante che vale 8, il Cavallo 9 e il Re 10, nei quattro semi denari, coppe, spade e bastoni). Ognuno riceve **3 carte** e **4 vanno scoperte** in tavola. In questa partita in tavola ci sono il 2 di coppe, il 5 di bastoni, il 6 di spade e il Re di denari."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "2c"
              },
              {
                "code": "5b"
              },
              {
                "code": "6s"
              },
              {
                "code": "10d"
              }
            ],
            "note": "La tavola all'inizio"
          },
          "alt": "La tavola iniziale: 2 di coppe, 5 di bastoni, 6 di spade, Re di denari.",
          "caption": "Quattro carte scoperte per cominciare."
        },
        {
          "type": "p",
          "text": "In mano hai il **7 di denari**, il 4 di coppe e il Fante di spade. Il 7 di denari è il **settebello**: chi lo ha a fine smazzata fa un punto. Per questo, se può prendere qualcosa, è la prima carta da giocare."
        }
      ]
    },
    {
      "heading": "Turno 1: una presa per somma",
      "blocks": [
        {
          "type": "p",
          "text": "In tavola non c'è nessun 7, quindi cerca carte che **sommano** 7: il 2 e il 5. Gioca il 7 di denari e prendile entrambe. Il tuo 7 e le carte prese vanno coperte nel tuo mazzetto, e il settebello è tuo."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "giochi"
              },
              {
                "code": "2c",
                "ring": "lime",
                "tag": "2"
              },
              {
                "code": "5b",
                "ring": "lime",
                "tag": "+ 5"
              }
            ],
            "note": "2 + 5 = 7: il 7 di denari le prende entrambe"
          },
          "alt": "Il 7 di denari prende il 2 di coppe e il 5 di bastoni.",
          "caption": "La prima presa, e il settebello è al sicuro."
        },
        {
          "type": "p",
          "text": "L'avversario ha un 6 e prende il 6 di spade. Una carta dello stesso valore va sempre presa così, quindi non poteva usarla per una somma. In tavola resta solo il Re di denari."
        }
      ]
    },
    {
      "heading": "Turno 2: quando non prendi niente",
      "blocks": [
        {
          "type": "p",
          "text": "Il tuo 4 e il tuo Fante non prendono un Re, quindi una delle due carte va in tavola. Prima di calare, somma quello che resterebbe: Re e 4 fanno 14, Re e Fante fanno 18. Nessuna carta vale più di 10, quindi **nessuno dei due totali si può spazzare**. Cala il 4 di coppe: è basso e non è un denaro, quindi regala poco."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "10d"
              },
              {
                "code": "4c",
                "ring": "orange",
                "tag": "cali"
              }
            ],
            "note": "10 + 4 = 14: troppo per una carta sola"
          },
          "alt": "Il Re di denari con accanto il 4 di coppe appena calato.",
          "caption": "Una carta sicura da lasciare in tavola."
        },
        {
          "type": "p",
          "text": "L'avversario gioca un 4 e prende il tuo 4 di coppe. Il Re di denari è ancora lì."
        }
      ]
    },
    {
      "heading": "Turno 3: un denaro perso",
      "blocks": [
        {
          "type": "p",
          "text": "Ti resta solo il Fante di spade e lo cali. L'avversario risponde con un Re e prende il Re di denari: un denaro per il suo mazzetto. I denari contano perché chi ne ha **di più** a fine smazzata fa un punto. Il tuo Fante resta da solo in tavola e le mani sono vuote, così ognuno riceve **3 carte nuove**."
        }
      ]
    },
    {
      "heading": "Turno 4: la tua prima scopa",
      "blocks": [
        {
          "type": "p",
          "text": "La nuova mano è il Fante di coppe, il 3 di denari e l'Asso di spade. In tavola c'è una sola carta, il tuo Fante di spade. Gioca il Fante di coppe: lo prende e la tavola resta **vuota**. È una **scopa** e vale un punto a fine smazzata. Si segna lasciando scoperta nel mazzetto la carta che l'ha fatta."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8c",
                "tag": "giochi"
              },
              {
                "code": "8s",
                "ring": "lime",
                "tag": "la prende"
              }
            ],
            "note": "La tavola è vuota: scopa!"
          },
          "alt": "Il Fante di coppe prende il Fante di spade, l'unica carta in tavola.",
          "caption": "Spazzare la tavola è una scopa."
        },
        {
          "type": "p",
          "text": "Ora l'avversario deve calare una carta sulla tavola vuota. Mette giù il 5 di coppe."
        }
      ]
    },
    {
      "heading": "Turno 5: tieni il denaro",
      "blocks": [
        {
          "type": "p",
          "text": "Il 3 e l'Asso non prendono un 5. Qualunque carta cali, la tavola farà 10 o meno (5 + 3 = 8, oppure 5 + 1 = 6), e l'avversario con la carta giusta farebbe scopa. Quando ogni scelta lascia un totale basso, tieni la carta che fa punti: cala l'**Asso di spade** e tieniti il 3 di denari."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "5c"
              },
              {
                "code": "1s",
                "ring": "orange",
                "tag": "cali"
              }
            ],
            "note": "5 + 1 = 6: un rischio, ma il denaro resta in mano"
          },
          "alt": "Il 5 di coppe con accanto l'Asso di spade appena calato.",
          "caption": "Ogni scelta era un rischio, quindi tieni il denaro."
        }
      ]
    },
    {
      "heading": "Come si contano i punti",
      "blocks": [
        {
          "type": "p",
          "text": "Si continua a tre carte alla volta finché il mazzo non finisce. Chi ha preso per ultimo si prende le carte rimaste in tavola. Poi ognuno conta fino a quattro punti, più uno per ogni scopa:"
        },
        {
          "type": "ul",
          "items": [
            "**Le carte:** 1 punto a chi ne ha di più.",
            "**I denari:** 1 punto a chi ne ha di più.",
            "**Il settebello** (7 di denari): 1 punto.",
            "**La primiera:** 1 punto per la migliore combinazione di una carta per seme, con valori speciali in cui i 7 valgono di più."
          ]
        },
        {
          "type": "p",
          "text": "Dopo cinque turni hai già il settebello e una scopa: due punti in tasca. Di solito si gioca a 11 punti su più smazzate. Le [regole della Scopa](/it/guide/regole-scopa/) spiegano per intero i valori della primiera e i pareggi."
        }
      ]
    },
    {
      "heading": "Ogni turno in quattro domande",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "C'è in tavola una carta uguale alla mia? Allora devo prenderla.",
            "Alcune carte sommano il valore della mia? Posso prendere quelle.",
            "Posso prendere tutta la tavola? È scopa.",
            "Se non prendo niente, che totale lascio e quale carta mi costa meno calare?"
          ]
        }
      ]
    },
    {
      "heading": "Gioca la tua prima partita",
      "blocks": [
        {
          "type": "p",
          "text": "In [Scopa su GameLake](/it/giochi/scopa/) puoi giocare contro Hops in modalità Facile, Media o Difficile, oppure aprire un **tavolo online** per un amico (2 giocatori) o per 4 a coppie. Tocca una carta per giocarla e, se può prendere in più modi, tocca le carte della tavola che vuoi. Premi **Insegnami** quando hai un dubbio e Hops ti mostra la mossa migliore e perché. Quando hai preso la mano, la [strategia della Scopa](/it/guide/strategia-scopa/) spiega come contare le carte e preparare le scope."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante carte si danno a Scopa?",
      "3 a ogni giocatore, più 4 scoperte sul tavolo, da un mazzo di 40 carte. Quando le mani sono finite se ne danno altre 3 a testa."
    ],
    [
      "Chi comincia a Scopa?",
      "Contro Hops cominci tu la prima smazzata, poi il primo turno si alterna nelle smazzate successive."
    ],
    [
      "Posso giocare a Scopa online gratis?",
      "Sì. Su GameLake puoi giocare a Scopa contro Hops o a un tavolo online con un amico."
    ],
    [
      "In quanti si gioca a Scopa?",
      "In due, oppure in quattro divisi in due coppie."
    ],
    [
      "A Scopa si è obbligati a prendere?",
      "Sì: se la tua carta può prendere qualcosa, devi prendere, non puoi posarla. Se ci sono più prese possibili scegli tu, ma una carta dello stesso valore va presa per prima."
    ]
  ],
  "related": [
    "scopa-rules",
    "scopa-strategy"
  ]
};

export default article;
