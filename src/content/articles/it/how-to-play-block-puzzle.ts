import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-block-puzzle",
  slug: "come-giocare-a-block-puzzle",
  game: "blockpuzzle",
  title: "Come giocare a Block Puzzle: regole per principianti",
  seoTitle: "Come giocare a Block Puzzle: regole base | GameLake",
  description:
    "Regole di Block Puzzle per principianti: come piazzare i pezzi, cancellare righe, colonne e quadrati 3×3, punteggi, serie di combo e fine partita.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "In Block Puzzle trascini dei pezzi su una griglia 9×9. Riempi una **riga**, una **colonna** o un **quadrato 3×3** interi e spariscono, liberando spazio. Ricevi tre pezzi alla volta, non si possono ruotare e la partita finisce quando **nessun pezzo del tuo vassoio entra** da nessuna parte. Cancellare più linee insieme, o cancellare mossa dopo mossa, dà più punti.",
  sections: [
    {
      heading: "La griglia e i pezzi",
      blocks: [
        {
          type: "p",
          text: "La griglia è 9×9, divisa da linee più spesse in nove quadrati 3×3, come in un Sudoku. Sotto trovi un vassoio con **tre pezzi**. Ogni pezzo ha una forma fissa, fatta da 1 a 5 blocchetti: blocchetti singoli, barre corte e lunghe, angoli piccoli e grandi, quadrati, forme a T, L, P, S e a croce, una U e perfino due blocchetti che si toccano solo negli angoli.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
            ],
            tray: [["###"], ["##", "##"], ["#..", "#..", "###"]],
          },
          alt: "Una griglia 9 per 9 di Block Puzzle vuota, divisa in nove quadrati 3 per 3. Sotto, il vassoio contiene tre pezzi: una barra da tre blocchetti, un quadrato 2 per 2 e un grande angolo a L.",
          caption:
            "Una nuova partita: griglia vuota e tre pezzi nel vassoio.",
        },
        {
          type: "p",
          text: "I pezzi **non si possono ruotare né ribaltare**. Una barra orizzontale resta orizzontale, quindi la stessa forma in un altro orientamento è un pezzo diverso. È una parte importante della sfida: devi trovare posto a ogni pezzo esattamente com'è.",
        },
      ],
    },
    {
      heading: "Come piazzare un pezzo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Trascina** un pezzo dal vassoio sulla griglia. Un'ombra ti mostra dove finirà.",
            "**Rilascia** dove l'ombra combacia. Se anche una sola casella sotto il pezzo è già occupata, il pezzo torna nel vassoio.",
            "**Piazza tutti e tre** i pezzi, nell'ordine che vuoi, e ne arrivano tre nuovi.",
          ],
        },
        {
          type: "p",
          text: "Puoi anche toccare un pezzo per sollevarlo e poi toccare la griglia nel punto in cui vuoi metterlo. Da computer, premi 1, 2 o 3 per scegliere un pezzo, spostalo con le frecce e premi Invio per posarlo.",
        },
      ],
    },
    {
      heading: "Cancellare le linee",
      blocks: [
        {
          type: "p",
          text: "Una **linea** è una riga piena, una colonna piena o un quadrato 3×3 pieno. Appena un pezzo ne completa una, tutti i blocchetti al suo interno spariscono. Poi i pezzi non cadono: il resto della griglia resta esattamente dov'era.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              "...2.....",
              ".........",
              ".........",
              "....3....",
              "...33....",
              "1.......2",
              "ccccccppp",
            ],
          },
          alt: "Una griglia quasi vuota. Una barra da tre blocchetti, in verde chiaro, ha appena riempito le ultime tre caselle della riga in basso, e tutta la riga è evidenziata perché sta per sparire.",
          caption:
            "Una barra da tre blocchetti (verde chiaro) completa la riga in basso, che sparisce: 3 punti per i blocchetti più 20 per la linea.",
        },
        {
          type: "p",
          text: "Righe, colonne e quadrati 3×3 possono sparire insieme. Se con un solo pezzo ne completi più di una, fai una **combo**, che vale molto più delle stesse linee cancellate una alla volta.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".......4.",
              ".......44",
              ".........",
              "....5....",
              "...555...",
              "ccc......",
              "ccp..4...",
              "ccpcccccc",
            ],
          },
          alt: "Una griglia in cui una barra verticale da due blocchetti, in verde chiaro, riempie gli ultimi buchi sia della riga in basso sia del quadrato 3 per 3 in basso a sinistra. Entrambi sono evidenziati perché spariscono insieme.",
          caption:
            "Una piccola barra completa la riga in basso e il quadrato in basso a sinistra: due linee, 50 punti più 2 per i blocchetti.",
        },
      ],
    },
    {
      heading: "Punteggio e serie",
      blocks: [
        {
          type: "p",
          text: "Ogni blocchetto che piazzi vale 1 punto. Cancellare linee vale molto di più, e ancora di più se spariscono insieme:",
        },
        {
          type: "table",
          head: ["Linee cancellate con un pezzo", "Punti"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
        },
        {
          type: "p",
          text: "Se cancelli linee in più mosse di fila, costruisci una **serie**. La seconda mossa che cancella vale ×1,5, la terza ×2, e sale ogni volta di mezzo punto fino a ×4. La serie è un po' indulgente: tra una cancellazione e l'altra puoi piazzare fino a **due pezzi che non cancellano nulla**, ma il terzo la interrompe.",
        },
      ],
    },
    {
      heading: "Quando finisce la partita",
      blocks: [
        {
          type: "p",
          text: "Non c'è timer e non c'è un limite di mosse. La partita finisce solo quando **nessuno dei pezzi rimasti nel vassoio entra** da nessuna parte sulla griglia. Basta un pezzo che entra per continuare, quindi una sola casella vuota può salvarti se ti aspetta un pezzo da 1 blocchetto.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "234.51.46",
              ".44646..5",
              "1.164..26",
              "16.6..6..",
              "...11..35",
              ".4434.4..",
              "..55..54.",
              "3..2.6.41",
              "66.231..4",
            ],
            tray: [["#####"], ["##", "##"], [".#.", "###", ".#."]],
          },
          alt: "Una griglia disordinata con blocchetti sparsi ovunque e solo piccoli spazi tra uno e l'altro. Il vassoio contiene una barra da cinque blocchetti, un quadrato 2 per 2 e una croce, e nessuno entra in nessuno spazio.",
          caption:
            "Game over: tante caselle vuote, ma nessuna fila dritta da cinque, nessun 2×2 libero e nessun posto per la croce.",
        },
        {
          type: "p",
          text: "Ecco perché i blocchetti sparsi sono pericolosi. Questa griglia è piena poco più della metà, eppure non entra niente. In modalità Facile, se hai ancora l'annullamento, il gioco si ferma e ti lascia annullare l'ultima mossa prima della fine.",
        },
      ],
    },
    {
      heading: "La tua prima partita: un piano semplice",
      blocks: [
        {
          type: "ol",
          items: [
            "**Guarda tutti e tre i pezzi prima di muovere.** Chiediti dove andrà ciascuno, non solo il primo.",
            "**Parti da un angolo o da un bordo.** I pezzi appoggiati al muro lasciano il centro libero per le forme grandi più avanti.",
            "**Gioca prima i pezzi grandi,** finché c'è ancora posto, e tieni quelli piccoli per riempire i buchi.",
            "**Punta alle linee che puoi chiudere presto.** Una riga o un quadrato 3×3 con uno o due buchi è una cancellazione in arrivo.",
            "**Evita i buchi singoli chiusi su tutti i lati.** Una casella con blocchetti sui quattro lati si riempie solo con un pezzo da 1 blocchetto.",
          ],
        },
        {
          type: "p",
          text: "Tenere i blocchetti uniti lungo i bordi, con il centro libero, è il cuore di ogni buona strategia. Quando sei pronto per combo, serie e punteggi alti, leggi i [trucchi per Block Puzzle](/it/guide/trucchi-block-puzzle/).",
        },
      ],
    },
    {
      heading: "Le modalità di GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modalità", "Pezzi", "Aiuto", "Obiettivo"],
          rows: [
            [
              "Facile",
              "Soprattutto piccoli; il gioco cerca di dare vassoi in cui entrano tutti",
              "Un annullamento",
              "1.000",
            ],
            [
              "Medio",
              "Più grandi; il gioco cerca di farne entrare almeno uno",
              "Nessuno",
              "1.500",
            ],
            [
              "Difficile",
              "Forme più scomode, almeno uno entra",
              "Nessuno",
              "1.200",
            ],
            [
              "Ogni giorno",
              "Gli stessi pezzi per tutti",
              "Nessuno",
              "1.200",
            ],
          ],
          caption:
            "Raggiungi l'obiettivo per vincere; raddoppialo per due stelle e triplicalo per tre. Insegnami funziona in tutte le modalità.",
        },
        {
          type: "p",
          text: "L'idea ti sarà familiare se hai giocato a Block Blast o ad altri giochi di blocchi: piazzi le forme, riempi le linee, liberi spazio. La versione di GameLake usa una griglia 9×9 in cui anche i quadrati 3×3 contano come linee. Se non sai dove mettere un pezzo, tocca **Insegnami**: Hops evidenzia un punto e ti spiega perché è buono, se cancella una linea, ne avvicina una alla cancellazione, o sistema un pezzo grande finché c'è ancora spazio.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si gioca a Block Puzzle?",
      "Trascina i tre pezzi del vassoio sulla griglia 9×9. Riempi una riga, una colonna o un quadrato 3×3 per cancellarli. La partita finisce quando nessuno dei tuoi pezzi entra.",
    ],
    [
      "Si possono ruotare i pezzi in Block Puzzle?",
      "No. I pezzi mantengono la forma e la direzione con cui arrivano, quindi devi trovare un posto in cui entrino così come sono.",
    ],
    [
      "I blocchetti cadono dopo che una linea è sparita?",
      "No. Sparisce solo la linea completata; tutti gli altri blocchetti restano dove erano.",
    ],
    [
      "Come funziona il punteggio in Block Puzzle?",
      "1 punto per ogni blocchetto piazzato, 20 punti per una linea, 50 per due insieme, 90 per tre e 140 per quattro, moltiplicati per il bonus della serie.",
    ],
    [
      "Quando finisce una partita a Block Puzzle?",
      "Quando nessuno dei pezzi rimasti nel vassoio entra da nessuna parte sulla griglia. Non c'è timer.",
    ],
    [
      "Cosa conta come linea?",
      "Una riga piena, una colonna piena o un quadrato 3×3 pieno. Tutte e tre spariscono allo stesso modo.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
