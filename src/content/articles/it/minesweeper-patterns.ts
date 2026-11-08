import type { TranslatedArticle } from "../types";

/*
 * Ogni schema qui sotto e stato verificato per forza bruta: sono state elencate tutte le disposizioni
 * di mine compatibili con i numeri cerchiati, e ogni marcatore arancione e una mina (ogni spunta e
 * una casella sicura) in tutte. Se la didascalia non dice altro, l'immagine e un tratto di un bordo piu lungo.
 */

const article: TranslatedArticle = {
  slug: "schemi-campo-minato",
  source: "minesweeper-patterns",
  game: "minesweeper",
  title: "Schemi del Campo minato: 1-2-1, 1-2-2-1 e altri",
  seoTitle: "Schemi del Campo minato: 1-2-1, 1-2-2-1 e altri | GameLake",
  description:
    "Gli schemi del Campo minato con diagrammi: 1-2, 1-2-1, 1-2-2-1, 1-1 dal bordo, sottrarre le bandierine e la trappola dell'1-2-2-2-1.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Gli schemi del Campo minato sono scorciatoie per leggere i numeri vicini lungo una linea dritta di caselle chiuse. **1-2-1** significa mine accanto ai due 1 e casella sicura accanto al 2; **1-2-2-1** significa mine accanto ai due 2 e caselle sicure accanto agli 1. Sottrai prima le mine che hai gia segnato con la bandierina: molti bordi complicati si trasformano in uno di questi schemi.",
  sections: [
    {
      heading: "Come usare questa scheda degli schemi",
      blocks: [
        {
          type: "p",
          text: "Gli schemi si leggono lungo un **bordo**: una fila dritta di numeri con accanto una linea dritta di caselle chiuse. In ogni diagramma qui sotto, i numeri cerchiati sono quelli che dimostrano il risultato, un marcatore arancione a punte e una casella che **deve** essere una mina, e una spunta verde e una casella che **deve** essere sicura. Se la didascalia non dice altro, l'immagine e un breve tratto di un bordo piu lungo, quindi il campo continua oltre i due lati.",
        },
        {
          type: "p",
          text: "Se sei alle prime armi con la lettura dei numeri, le bandierine e il doppio clic sui numeri, parti da [Come vincere a Campo minato](/it/guide/come-vincere-a-campo-minato/). Questa pagina e la scheda di riferimento da tenere aperta accanto al campo.",
        },
        {
          type: "table",
          head: ["Schema", "Cosa ti dice"],
          rows: [
            [
              "1-2",
              "La casella toccata solo dal 2 e una mina; la casella toccata solo dall'1 e sicura.",
            ],
            [
              "1-2-1",
              "Mine accanto ai due 1, la casella accanto al 2 e sicura.",
            ],
            [
              "1-2-2-1",
              "Mine accanto ai due 2, le caselle accanto agli 1 sono sicure.",
            ],
            [
              "1-1 dal bordo",
              "Partendo dal margine del campo, la terza casella lungo la fila e sicura.",
            ],
            [
              "Prima le bandierine",
              "Sottrai le mine segnalate: un 2-3-2 accanto a una bandierina puo essere un 1-2-1 sotto mentite spoglie.",
            ],
            [
              "1-2-2-2-1",
              "Solo la casella centrale e certa (una mina); il resto richiede altri numeri.",
            ],
          ],
          caption:
            "Ogni schema funziona anche ruotato di lato o capovolto, purche il bordo sia dritto.",
        },
      ],
    },
    {
      heading: "1-2: la regola dietro ogni schema",
      blocks: [
        {
          type: "p",
          text: "Prendi un 1 e un 2 affiancati lungo il bordo. Ognuno tocca tre caselle chiuse e ne **condividono due**. L'1 ammette al massimo una mina in quelle caselle in comune, quindi il 2 deve trovare la sua seconda mina nella casella che tocca solo lui. Quello stesso 1 ha la sua unica mina in una delle due caselle condivise, quindi la casella toccata solo dall'1 e sicura.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S##M#", "1111211", "......."],
            focus: ["1,3", "1,4"],
          },
          alt: "Un bordo di caselle chiuse sopra i numeri 1, 1, 1, 1, 2, 1, 1. L'1 e il 2 cerchiati condividono due caselle chiuse. La casella in alto a destra del 2 e segnata come mina e la casella in alto a sinistra dell'1 e segnata come sicura.",
          caption:
            "Leggi il 1-2 cerchiato: la casella lontana del 2 e una mina, e quella lontana dell'1 e sicura.",
        },
        {
          type: "p",
          text: "Ogni altro schema di questa pagina e questo confronto fatto due volte, una da ciascun lato. Quando incontri una forma che non e in nessun elenco, fai lo stesso: scegli due numeri vicini, trova le caselle toccate da uno solo dei due e chiediti quante mine deve contenere ciascuna.",
        },
      ],
    },
    {
      heading: "1-2-1: mine accanto agli 1",
      blocks: [
        {
          type: "p",
          text: "Leggi la regola del 1-2 da sinistra e poi da destra. Ogni coppia 1-2 mette una mina sul lato lontano del 2, quindi le mine finiscono accanto ai due 1. Il 2 ha ormai tutte e due le sue mine, e questo rende sicura la casella proprio accanto a lui; ogni 1 e soddisfatto, quindi anche le caselle piu esterne sono sicure.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SMSMS#", "1112111", "......."],
            focus: ["1,2", "1,3", "1,4"],
          },
          alt: "Un bordo di caselle chiuse sopra i numeri 1, 1, 1, 2, 1, 1, 1. Intorno al 1-2-1 cerchiato, le caselle accanto a ciascun 1 sono mine e le caselle accanto al 2 e subito fuori dallo schema sono sicure.",
          caption:
            "1-2-1 risolto: due mine, tre caselle sicure, a partire da tre numeri.",
        },
      ],
    },
    {
      heading: "1-2-2-1: mine accanto ai 2",
      blocks: [
        {
          type: "p",
          text: "Aggiungi un altro 2 e la risposta si ribalta. La coppia 1-2 di sinistra mette una mina accanto al secondo 2; quella di destra ne mette una accanto al primo 2. Quindi **entrambe le mine stanno accanto ai 2**, mentre gli 1, gia soddisfatti, rendono sicure le caselle che hanno accanto.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11122111", "........"],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Un bordo di caselle chiuse sopra i numeri 1, 1, 1, 2, 2, 1, 1, 1. Intorno al 1-2-2-1 cerchiato, le due caselle accanto ai 2 sono mine e le due caselle su ciascun lato sono sicure.",
          caption:
            "1-2-2-1 risolto: mine accanto ai 2, quattro caselle sicure intorno.",
        },
        {
          type: "tip",
          text: "Un modo facile per ricordarli entrambi: nel 1-2-1 le mine stanno sotto gli **1**, nel 1-2-2-1 stanno sotto i **2**.",
        },
      ],
    },
    {
      heading: "1-1 dal bordo",
      blocks: [
        {
          type: "p",
          text: "Un numero contro il margine del campo tocca meno caselle, e questo lo rende potente. Un 1 in posizione d'angolo o di estremita tocca solo due caselle chiuse. L'1 accanto tocca quelle stesse due piu una in piu. La sua mina e gia nelle prime due, quindi **la terza casella lungo la fila e sicura**. Aprila, e il nuovo numero di solito risolve tutto l'angolo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S###", "111111", "......"],
            focus: ["1,0", "1,1"],
          },
          alt: "Il lato sinistro del campo. Le caselle chiuse corrono in alto, sopra una fila di 1. I primi due 1 sono cerchiati e la terza casella chiusa a partire dal margine e segnata come sicura.",
          caption:
            "Il lato sinistro di questa immagine e il margine del campo: l'1-1 contro il bordo rende sicura la terza casella.",
        },
        {
          type: "p",
          text: "Lo stesso succede accanto a qualunque casella gia aperta, non solo al margine del campo: conta solo che il primo numero tocchi due sole caselle chiuse.",
        },
      ],
    },
    {
      heading: "Prima le bandierine: schemi sotto mentite spoglie",
      blocks: [
        {
          type: "p",
          text: "I campi veri sono piu disordinati delle schede con gli schemi. I numeri lungo un bordo spesso toccano anche una mina che hai gia trovato dall'altra parte. Prima di cercare uno schema, **sottrai le bandierine**: un 3 che tocca una bandierina e in realta un 2 per le caselle rimaste. Questa tecnica si chiama spesso **riduzione**, e fa saltare fuori schemi nascosti di continuo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##SMSMS##", "111232111", "...1F1..."],
            focus: ["1,3", "1,4", "1,5"],
          },
          alt: "Un bordo di caselle chiuse sopra i numeri 1, 1, 1, 2, 3, 2, 1, 1, 1, con una mina segnalata da una bandierina subito sotto il 3. I 2-3-2 cerchiati toccano tutti la bandierina; sottraendola diventano 1-2-1, quindi le caselle sopra i 2 sono mine e le caselle sopra il 3 e ai lati sono sicure.",
          caption:
            "I 2-3-2 cerchiati toccano tutti la bandierina qui sotto. Sottraila e si leggono come 1-2-1.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11233111", "..1F1..."],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Un bordo sopra i numeri 1, 1, 2, 3, 3, 1, 1, 1, con una mina segnalata sotto il primo 3. Nel 2-3-3-1 cerchiato, i primi tre toccano la bandierina, quindi si leggono 1-2-2-1, che mette le mine accanto ai 3.",
          caption:
            "Qui la bandierina tocca il 2 e i due 3, ma non l'ultimo 1: il 2-3-3-1 diventa un 1-2-2-1.",
        },
        {
          type: "p",
          text: "Controlla quali numeri tocca davvero la bandierina. Nella seconda immagine l'ultimo 1 e troppo lontano, quindi mantiene il suo valore; solo i primi tre numeri scendono di uno.",
        },
      ],
    },
    {
      heading: "1-2-2-2-1: lo schema che si risolve solo a meta",
      blocks: [
        {
          type: "p",
          text: "Non tutte le forme danno una risposta completa. Un 1-2-2-2-1 lungo un bordo dritto ha esattamente due modi di collocare le mine, e concordano solo su tre caselle: quella accanto al **2 centrale e sempre una mina**, e le caselle oltre le due estremita dello schema sono sempre sicure. Le altre quattro caselle vanno a coppie: o sono mine la seconda e la quinta, o la terza e la sesta.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["S##M##S", "1122211", "......."],
            focus: ["1,1", "1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Un bordo di caselle chiuse sopra i numeri 1, 1, 2, 2, 2, 1, 1. Intorno all'1-2-2-2-1 cerchiato, la casella accanto al 2 centrale e una mina, le due caselle appena fuori dallo schema sono sicure e le quattro caselle in mezzo restano chiuse perche non si possono ancora decidere.",
          caption:
            "Solo la mina centrale e le due caselle sicure esterne sono certe. Le quattro caselle chiuse hanno bisogno di aiuto da altri numeri.",
        },
        {
          type: "p",
          text: "Quindi prendi quello che e certo (metti la bandierina sulla mina centrale, apri le due caselle sicure) e lascia che i nuovi numeri decidano il resto. La lezione vale oltre questa forma: uno schema e uno schema solo se impone una risposta. Quando una forma ti sembra familiare ma riesci a disegnare due disposizioni diverse di mine che vanno bene entrambe, continua a cercare altrove.",
        },
      ],
    },
    {
      heading: "Allenati con gli schemi",
      blocks: [
        {
          type: "p",
          text: "Su GameLake ogni campo e generato in modo da poter essere risolto con la logica fin dal primo tocco, quindi e un ottimo posto per allenare queste forme: quando sei bloccato, una deduzione c'e sempre. Tocca **Insegnami** e Hops cerchia i numeri da leggere e le caselle che decidono, poi spiega il perche con parole semplici, proprio come fanno i diagrammi di questa pagina.",
        },
        {
          type: "ol",
          items: [
            "Gioca a **Facile** (9×9, 10 mine) finche non riconosci 1-2-1 e 1-2-2-1 senza contare.",
            "Passa a **Medio** (14×10, 21 mine) e prendi l'abitudine di sottrarre le bandierine prima di ogni controllo degli schemi.",
            "A **Difficile** (18×12, 36 mine), cerca prima le coppie 1-2: sono le piu comuni e sbloccano il resto.",
          ],
        },
        {
          type: "p",
          text: "Per le regole complete e le origini del gioco, leggi [Regole e storia del Campo minato](/it/guide/regole-e-storia-campo-minato/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Cosa significa 1-2-1 nel Campo minato?",
      "Lungo una linea dritta di caselle chiuse, le mine stanno accanto ai due 1 e la casella accanto al 2 e sicura.",
    ],
    [
      "Cosa significa 1-2-2-1 nel Campo minato?",
      "Lungo una linea dritta di caselle chiuse, le due mine stanno accanto ai 2, e le caselle accanto agli 1 sono sicure.",
    ],
    [
      "Cos'e la riduzione nel Campo minato?",
      "Sottrarre da ogni numero le mine che gia conosci. Un 3 che tocca una bandierina vale come un 2 per le altre caselle, e spesso rivela uno schema familiare.",
    ],
    [
      "Gli schemi del Campo minato funzionano anche in verticale?",
      "Si. Gli schemi funzionano in qualsiasi direzione lungo un bordo dritto: righe, colonne e accanto al margine del campo.",
    ],
    [
      "Tutti gli schemi si risolvono completamente?",
      "No. Un 1-2-2-2-1, per esempio, dimostra solo la mina centrale e le caselle oltre le sue estremita. Le altre caselle richiedono informazioni da altri numeri.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "minesweeper-rules-and-history",
    "nonogram-techniques",
  ],
};

export default article;
