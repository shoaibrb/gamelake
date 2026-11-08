import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regole-briscola",
  "source": "briscola-rules",
  "game": "briscola",
  "title": "Regole Briscola: carte, punti e come si vince",
  "seoTitle": "Regole Briscola: carte, punti e come vincere | GameLake",
  "description": "Le regole della briscola: mazzo italiano da 40 carte, 3 carte a testa, la briscola, il valore delle carte (Asso 11, Tre 10) e come arrivare a 61 punti.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**La Briscola è un gioco di carte italiano a mani per due giocatori (o quattro a coppie) con un mazzo da 40 carte.** Ogni giocatore ha 3 carte e una carta scoperta stabilisce il seme di briscola. Si gioca una carta per turno; vince la mano la carta più alta del seme di mano, a meno che non sia stata giocata una briscola. **Chi vince prende le carte, pesca per primo e apre la mano dopo. Asso (11 punti) e Tre (10) valgono di più e per vincere servono 61 punti su 120.**",
  "sections": [
    {
      "heading": "Il mazzo italiano",
      "blocks": [
        {
          "type": "p",
          "text": "La Briscola si gioca con un **mazzo italiano da 40 carte** diviso in quattro semi: **denari, coppe, spade e bastoni**. Ogni seme ha l'Asso, i numeri dal 2 al 7 e tre figure: il **Fante (8), il Cavallo (9) e il Re (10)**. Puoi giocarla su GameLake: [Briscola](/it/giochi/briscola/)."
        }
      ]
    },
    {
      "heading": "Le carte date e la briscola",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni giocatore riceve **3 carte**. La carta successiva viene scoperta e messa sotto il mazzo: il suo seme è la **briscola**. Quella carta resta lì fino alla fine e va a chi pesca per ultimo."
        }
      ]
    },
    {
      "heading": "Il valore delle carte",
      "blocks": [
        {
          "type": "p",
          "text": "Segnano punti solo cinque tipi di carta. In tutto il mazzo fanno **120 punti**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "pts": true
              },
              {
                "code": "3d",
                "pts": true
              },
              {
                "code": "10d",
                "pts": true
              },
              {
                "code": "9d",
                "pts": true
              },
              {
                "code": "8d",
                "pts": true
              },
              {
                "code": "7d",
                "pts": true
              }
            ],
            "note": "Asso 11 · Tre 10 · Re 4 · Cavallo 3 · Fante 2 · le lisce 0"
          },
          "alt": "L'Asso di denari, il Tre, il Re, il Cavallo, il Fante e il 7 di denari con i loro punti.",
          "caption": "Asso 11, Tre 10, Re 4, Cavallo 3, Fante 2, le lisce 0."
        },
        {
          "type": "p",
          "text": "L'ordine di forza è diverso dai punti: **Asso, 3, Re, Cavallo, Fante, 7, 6, 5, 4, 2**. Quindi il Tre batte il Re e il 7 batte il 6."
        }
      ]
    },
    {
      "heading": "Come funziona una mano",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Chi è di mano gioca una carta qualsiasi.",
            "Gli altri giocano a turno una carta qualsiasi: **non sei obbligato a rispondere al seme**.",
            "Se nessuno gioca una briscola, vince la **carta più alta del seme di mano**. Se escono briscole, vince la **briscola più alta**.",
            "Chi vince prende tutte le carte, **pesca per primo** (poi gli altri a turno) e apre la mano successiva."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "di mano"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "prende"
              }
            ],
            "trump": "7d",
            "note": "Una briscola bassa batte l'Asso di un altro seme"
          },
          "alt": "L'Asso di coppe è di mano e un 2 di denari, il seme di briscola, prende la mano.",
          "caption": "Una briscola batte qualsiasi carta di un altro seme, anche un Asso."
        }
      ]
    },
    {
      "heading": "La fine della partita",
      "blocks": [
        {
          "type": "p",
          "text": "Quando il mazzo è finito, nessuno pesca più: si giocano le ultime tre mani con le carte che hai in mano. Poi ognuno conta i punti delle carte prese. Con **61 punti o più vinci**; 60 a 60 è pareggio. Nella partita 2 contro 2 i compagni sommano i punti."
        },
        {
          "type": "p",
          "text": "Provala in [Briscola contro Hops](/it/giochi/briscola/) e premi **Insegnami**, oppure leggi [come si gioca a Briscola](/it/guide/come-si-gioca-a-briscola/) e la [guida alla strategia](/it/guide/strategia-briscola/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante carte ci sono a Briscola?",
      "40: il mazzo italiano con quattro semi (denari, coppe, spade, bastoni), ognuno con Asso, dal 2 al 7, Fante, Cavallo e Re."
    ],
    [
      "Qual è l'ordine delle carte a Briscola?",
      "Dalla più alta alla più bassa: Asso, 3, Re, Cavallo, Fante, 7, 6, 5, 4, 2."
    ],
    [
      "Quanti punti servono per vincere a Briscola?",
      "61 su 120. 60 a 60 è pareggio."
    ],
    [
      "A Briscola bisogna rispondere al seme?",
      "No. Puoi giocare qualsiasi carta, ma una carta di un altro seme che non sia briscola non vince mai la mano."
    ],
    [
      "Chi pesca per primo a Briscola?",
      "Chi vince la mano pesca per primo, poi gli altri in ordine. L'ultima carta del mazzo è la briscola scoperta."
    ]
  ],
  "related": [
    "how-to-play-briscola",
    "briscola-strategy"
  ]
};

export default article;
