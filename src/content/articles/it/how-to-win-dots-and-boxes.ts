import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-dots-and-boxes",
  slug: "come-vincere-a-unisci-i-puntini-quadrati",
  game: "dotsandboxes",
  title: "Come vincere a Punti e quadrati: catene e doppia mossa",
  seoTitle: "Come vincere a Punti e quadrati: la strategia | GameLake",
  description: "Strategia per Punti e quadrati: linee sicure, catene, il trucco della doppia mossa per tenere il controllo e la regola delle catene lunghe.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per vincere a Punti e quadrati, **gioca linee sicure** (mai il terzo lato di un quadrato) il più a lungo possibile, poi **prendi il controllo delle catene lunghe**. Quando l'avversario apre una catena, **prendi tutto tranne gli ultimi due quadrati** e restituiscili con una sola linea (la **doppia mossa**): lui ne prende 2 ma deve aprire la catena successiva per te. Pianifica con la **regola delle catene lunghe** per far cadere le catene dalla tua parte.",
  sections: [
    {
      heading: "1. Linee sicure e finale",
      blocks: [
        {
          type: "p",
          text: "Ogni partita ha due fasi. Prima, entrambi tracciate **linee sicure**, cioè che non danno a nessun quadrato un terzo lato. Prima o poi le linee sicure finiscono, e da quel momento ogni mossa regala quadrati all'altro. **Chi è costretto a muovere per primo in quel finale di solito perde**, quindi la vera sfida è capire chi finisce per primo le linee sicure.",
        },
      ],
    },
    {
      heading: "2. Le catene",
      blocks: [
        {
          type: "p",
          text: "Una **catena** è una fila di quadrati collegati in modo che, prendendone uno, ottieni la linea per il successivo. Appena viene tracciata una linea qualsiasi dentro una catena, l'altro giocatore può prenderla tutta, un quadrato dopo l'altro.",
        },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 3, rows: 2, h: ["---", "---", "..."], v: ["....", "...."], boxes: ["ccc", "..."] },
          alt: "Una griglia di quadrati 3 per 2. La riga superiore di tre quadrati ha il lato alto e quello basso già tracciati: forma una catena di tre quadrati aperta a entrambe le estremità, colorata in verde acqua.",
          caption: "Una catena di tre quadrati (verde acqua). Qualsiasi linea al suo interno permette al giocatore successivo di prenderli tutti e tre.",
        },
        {
          type: "ul",
          items: [
            "Le **catene corte** (1 o 2 quadrati) costa poco regalarle.",
            "Le **catene lunghe** (3 quadrati o più) decidono la partita.",
            "I **cicli** (una catena che si chiude su se stessa) valgono ancora di più per chi li ottiene.",
          ],
        },
      ],
    },
    {
      heading: "3. La doppia mossa: ne regali due per vincerne molti",
      blocks: [
        {
          type: "p",
          text: "È il trucco che distingue i giocatori esperti dai principianti. Quando l'avversario apre una catena lunga, **non prendere tutti i quadrati**. Prendili tutti tranne gli ultimi due, poi traccia la linea all'**estremità opposta** della catena. Gli ultimi due quadrati restano con una sola linea in mezzo.",
        },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 4, rows: 1, h: ["----", "----"], v: ["|||.g"], boxes: ["YY!!"] },
          alt: "Una catena di quattro quadrati in fila. I primi due li hai presi tu (rosa). Gli ultimi due sono colorati in arancione e la linea all'estremità destra è segnata in verde lime come mossa da giocare.",
          caption: "Hai preso due quadrati. Traccia l'estremità (lime) invece di prendere il resto: l'avversario prende gli ultimi due con la linea di mezzo, poi deve aprire la catena successiva.",
        },
        {
          type: "p",
          text: "L'avversario prende i due quadrati con una sola linea, ma poi **deve muovere ancora**, e le uniche linee rimaste aprono un'altra catena per te. Ne regali 2, prendi il resto: nell'arco di due o tre catene, così si vincono la maggior parte delle partite.",
        },
        {
          type: "tip",
          text: "Quando tocca a te regalare una catena di due, traccia la linea **in mezzo**, non a un'estremità. Così l'avversario non può risponderti con la doppia mossa.",
        },
      ],
    },
    {
      heading: "4. La regola delle catene lunghe",
      blocks: [
        {
          type: "p",
          text: "Per due giocatori esiste una semplice regola di conteggio, ideata dal matematico Elwyn Berlekamp. Su una griglia con un **numero pari di punti** (come 4 × 4 o 6 × 6), il **primo giocatore vuole un numero pari di catene lunghe**, il secondo un numero dispari. Su una griglia con un numero dispari di punti, è il contrario.",
        },
        {
          type: "p",
          text: "Finché ci sono linee sicure, guida la partita: spezza una catena lunga in due, oppure unisci due catene corte in una lunga, per far tornare il conto a tuo favore.",
        },
      ],
    },
    {
      heading: "5. Lista rapida",
      blocks: [
        {
          type: "ol",
          items: [
            "Non tracciare mai un terzo lato finché esistono linee sicure.",
            "Conta le catene lunghe e lavora per arrivare al tuo numero.",
            "Quando devi regalare quadrati, regala prima la catena più piccola.",
            "Una catena di 2 quadrati si regala con la linea di mezzo.",
            "Quando ottieni una catena lunga, fai la doppia mossa in fondo per tenere il controllo.",
          ],
        },
        {
          type: "tip",
          text: "Allenati con [Punti e quadrati su GameLake](/it/giochi/punti-e-quadrati/): Hops in modalità Difficile usa le catene e la doppia mossa, e Insegnami ti mostra una buona linea con la spiegazione. Sei alle prime armi? Parti da [come si gioca a Punti e quadrati](/it/guide/regole-gioco-dei-puntini/).",
        },
      ],
    },
  ],
  faq: [
    ["Qual è il trucco per vincere a Punti e quadrati?", "La doppia mossa: quando l'avversario apre una catena lunga, prendi tutti i quadrati tranne gli ultimi due e restituiscili. Lui dovrà aprire la catena successiva per te."],
    ["Conviene iniziare per primi o per secondi a Punti e quadrati?", "Nessuno dei due è chiaramente meglio. Conta la regola delle catene lunghe: sulle griglie con un numero pari di punti, il primo giocatore vuole un numero pari di catene lunghe."],
    ["Cos'è una catena a Punti e quadrati?", "Una fila di quadrati in cui ognuno che prendi ti dà la linea per il successivo. Quando una catena viene aperta, un giocatore può prenderla tutta."],
    ["Cos'è la regola delle catene lunghe?", "Su una griglia con un numero pari di punti, il primo giocatore deve puntare a un numero pari di catene da 3 quadrati o più, il secondo a un numero dispari. Su una griglia con punti dispari è l'opposto."],
    ["Come si evita di regalare quadrati?", "Non tracciare mai il terzo lato di un quadrato finché c'è ancora una linea sicura altrove. Quando non ce ne sono più, regala la catena più corta."],
  ],
  related: ["how-to-play-dots-and-boxes", "how-to-win-tic-tac-toe", "nine-mens-morris-strategy"],
};

export default article;
