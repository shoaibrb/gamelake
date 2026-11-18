import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-solve-star-battle",
  "slug": "come-risolvere-star-battle",
  "game": "starbattle",
  "title": "Come risolvere Star Battle: regole e 5 tecniche",
  "seoTitle": "Come risolvere Star Battle: regole e trucchi | GameLake",
  "description": "Le regole di Star Battle e le cinque tecniche che risolvono ogni puzzle: singoli, stelle che si toccano, strette e trucco delle linee, con figure.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Per risolvere Star Battle devi mettere **una stella in ogni riga, in ogni colonna e in ogni zona colorata**, senza mai far **toccare** due stelle, nemmeno in diagonale. Parti dalla **zona più piccola**, segna con un punto ogni casella che una stella esclude e cerca i gruppi con **una sola casella libera**. Quando finiscono, trova una casella che **bloccherebbe ogni casella libera di una zona** e segnala con un punto.",
  "sections": [
    {
      "heading": "Le regole",
      "blocks": [
        {
          "type": "p",
          "text": "Star Battle è una griglia divisa in zone colorate. Sulle griglie di GameLake (6×6 a livello **Facile**, 8×8 a **Medio**, 10×10 a **Difficile**) devi mettere una stella:"
        },
        {
          "type": "ul",
          "items": [
            "in ogni **riga**,",
            "in ogni **colonna**,",
            "in ogni **zona** (ogni colore),",
            "e due stelle non possono **toccarsi**, né di lato né in diagonale."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0",
              "2,2",
              "3,4",
              "4,1",
              "5,3"
            ]
          },
          "alt": "Una griglia 6 per 6 di Star Battle risolta, in sei colori da vetrata, con una stella dorata in ogni riga, colonna e zona; nessuna coppia di stelle si tocca.",
          "caption": "Una griglia 6×6 risolta: una stella per riga, colonna e colore, nessuna si tocca."
        },
        {
          "type": "p",
          "text": "Ogni puzzle ha una sola soluzione e si risolve con la sola logica, quindi non serve mai tirare a indovinare. Tocca una casella una volta per un **punto** (qui niente stella), due volte per una **stella**; trascina per riempire di punti."
        }
      ]
    },
    {
      "heading": "1. Parti dalla zona più piccola",
      "blocks": [
        {
          "type": "p",
          "text": "Una zona di una sola casella deve contenere la stella. Una zona di due o tre caselle in fila lascia pochissime scelte. È dalle zone piccole che si apre ogni puzzle."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "ring": [
              "0,5"
            ],
            "focus": "a"
          },
          "alt": "La stessa griglia con solo la zona di una casella in alto a destra illuminata; quella casella è cerchiata in oro.",
          "caption": "La zona in alto a destra è una sola casella, quindi la stella va lì."
        }
      ]
    },
    {
      "heading": "2. Punti intorno a ogni stella",
      "blocks": [
        {
          "type": "p",
          "text": "Appena metti una stella, segna con un punto **la sua riga, la sua colonna, la sua zona e le otto caselle intorno**. È il passaggio in cui si sbaglia di più, quindi falla sempre: sono i punti a far comparire la stella successiva."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,4",
              "1,5",
              "2,5",
              "3,5",
              "4,5",
              "5,5"
            ]
          },
          "alt": "Una stella nell'angolo in alto a destra, con punti lungo tutta la riga in alto, tutta la colonna a destra e le caselle accanto alla stella.",
          "caption": "Una stella esclude la sua riga, la sua colonna e le caselle vicine."
        }
      ]
    },
    {
      "heading": "3. Cerca i singoli",
      "blocks": [
        {
          "type": "p",
          "text": "Dopo i punti, controlla ogni riga, colonna e zona: se una **non ha ancora la stella e ha una sola casella libera**, la stella va lì. Nelle griglie Facili buona parte del puzzle è solo punti e singoli, uno dopo l'altro."
        }
      ]
    },
    {
      "heading": "4. La stretta: caselle che ogni opzione blocca",
      "blocks": [
        {
          "type": "p",
          "text": "Se ogni casella libera di una zona (o di una riga, o di una colonna) **tocca la stessa casella esterna**, quella casella non può essere una stella: in qualunque punto vada la stella, la toccherebbe. Segnala con un punto."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,1",
              "1,2",
              "1,3",
              "1,4",
              "1,5",
              "2,0",
              "2,1",
              "2,5",
              "3,0",
              "3,5",
              "4,0",
              "4,5",
              "5,0",
              "5,5"
            ],
            "ring": [
              "4,2"
            ],
            "lines": [
              "c1"
            ]
          },
          "alt": "Nella seconda colonna restano tre caselle libere nella metà inferiore; la casella alla loro destra, nella quinta riga, è cerchiata in oro perché tutte e tre la toccano.",
          "caption": "La colonna 2 ha tre caselle libere e tutte toccano la casella cerchiata, che riceve un punto."
        },
        {
          "type": "tip",
          "text": "Le strette sono più frequenti accanto alle zone lunghe e sottili e nelle ultime caselle libere di una riga: controlla prima quelle."
        }
      ]
    },
    {
      "heading": "5. Il trucco delle linee: k zone in k righe",
      "blocks": [
        {
          "type": "p",
          "text": "Se due zone stanno interamente dentro le **stesse due righe**, le stelle di quelle due righe devono appartenere a loro. Quindi ogni altra casella di quelle righe è un punto. Funziona uguale con tre zone in tre righe, e con le colonne."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbaaaaa",
              "bbbbbada",
              "cbbeeadd",
              "eeeeeeed",
              "ffeeeeeh",
              "gfffeeeh",
              "ggfffffh",
              "gggfffhh"
            ],
            "stars": [
              "2,0"
            ],
            "dots": [
              "0,0",
              "0,3",
              "0,7",
              "1,0",
              "1,1",
              "1,7",
              "2,1",
              "2,2",
              "2,3",
              "2,4",
              "2,5",
              "2,6",
              "2,7",
              "3,0",
              "3,1",
              "3,6",
              "4,0",
              "4,6",
              "5,0",
              "6,0",
              "6,2",
              "7,0"
            ],
            "ring": [
              "1,6"
            ],
            "focus": "ab",
            "lines": [
              "r0",
              "r1"
            ]
          },
          "alt": "Una griglia 8 per 8 dove due zone occupano solo le prime due righe; quelle righe sono illuminate e una casella di un'altra zona nella seconda riga è cerchiata.",
          "caption": "Le zone a e b arrivano solo alle prime due righe, quindi la casella cerchiata di un'altra zona è un punto."
        },
        {
          "type": "p",
          "text": "È la tecnica che sblocca la maggior parte delle griglie **Medie** e **Difficili**. Conta le righe libere delle zone vicine a un bordo; quando il conto torna, segna con un punto tutto il resto."
        }
      ]
    },
    {
      "heading": "Sei bloccato? Usa Insegnami",
      "blocks": [
        {
          "type": "p",
          "text": "In [Star Battle](/it/giochi/star-battle/) Hops può indicarti il prossimo passo logico: tocca **Insegnami** e le caselle si illuminano con la spiegazione (un singolo, una stretta o il trucco delle linee). Ogni giorno c'è una nuova griglia **Puzzle del giorno**."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quante stelle vanno in ogni riga in Star Battle?",
      "Sulle griglie di GameLake, una stella per riga, per colonna e per zona. Le griglie da gara più grandi (10×10 e oltre) usano spesso due stelle per riga, colonna e zona, con le stesse regole."
    ],
    [
      "Le stelle possono toccarsi in diagonale?",
      "No. Due stelle non possono stare vicine in nessuna direzione, diagonali comprese."
    ],
    [
      "Serve mai tirare a indovinare?",
      "No. Ogni puzzle ha una soluzione che si raggiunge con la sola logica: singoli, punti intorno alle stelle, strette e trucco delle linee."
    ],
    [
      "Qual è la dimensione più difficile di Star Battle?",
      "Su GameLake il livello Difficile è 10×10 con dieci zone. Le griglie più grandi richiedono il trucco delle linee con tre o quattro zone alla volta."
    ]
  ],
  "related": [
    "logic-puzzles-for-adults",
    "how-to-solve-nonograms",
    "sudoku-when-stuck"
  ]
};

export default article;
