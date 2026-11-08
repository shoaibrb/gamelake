import type { TranslatedArticle } from "../types";

/*
 * Ogni diagramma di riga qui è stato verificato con il solver di riga del gioco
 * (solveLine in src/games/nonograms/engine.ts): i quadrati lime e le croci arancioni sono
 * esattamente quelli che il solver dimostra a partire dall'indizio e dai quadrati già segnati.
 * I quadrati si contano da 1, da sinistra a destra.
 */

const article: TranslatedArticle = {
  slug: "tecniche-nonogrammi",
  source: "nonogram-techniques",
  game: "nonograms",
  title: "Tecniche per i nonogrammi: dalla sovrapposizione alla logica dei bordi",
  seoTitle: "Tecniche per i nonogrammi: dai bordi alla logica | GameLake",
  description:
    "Tecniche per i nonogrammi oltre le basi: colla da bordi e croci, capire a quale blocco appartiene un quadrato, mercurio, unire, dividere e contraddizioni.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Quando la sovrapposizione non basta più, le tecniche successive per i nonogrammi partono tutte dai quadrati che hai già segnato. **Incolla** un quadrato pieno al bordo o a una croce vicina, capisci **a quale blocco** appartiene ogni quadrato pieno, **unisci** due quadrati pieni che devono essere lo stesso blocco e **dividi** quelli che non possono esserlo, e quando hai dubbi prova un quadrato e cerca una **contraddizione**.",
  sections: [
    {
      heading: "Prima di cominciare",
      blocks: [
        {
          type: "p",
          text: "Questa guida riparte da dove finisce [Come risolvere i nonogrammi](/it/guide/come-risolvere-i-nonogrammi/). Quella spiega le righe che sommano esattamente, la sovrapposizione, le croci sui quadrati che nessun blocco può raggiungere e le righe finite. Qui vediamo le righe che hanno già qualche quadrato segnato, ed è lì che si risolve gran parte di un puzzle medio o difficile.",
        },
        {
          type: "p",
          text: "Nei diagrammi, i quadrati color crema erano già pieni, le croci grigie erano già segnate, mentre **i quadrati lime e le croci arancioni sono le nuove deduzioni**. I quadrati si contano da sinistra, a partire da 1. Ogni immagine è stata controllata con il solver di riga che usa anche Insegnami di GameLake, quindi i quadrati lime e arancioni sono esattamente ciò che l'indizio dimostra, né più né meno.",
        },
      ],
    },
    {
      heading: "Colla: un quadrato pieno vicino al bordo",
      blocks: [
        {
          type: "p",
          text: "Un quadrato pieno così vicino al bordo della griglia che davanti a lui non entrerebbero il primo blocco e uno spazio deve appartenere al **primo blocco**. Quel blocco non può iniziare più a sinistra del bordo, quindi da lì deve estendersi almeno per tutta la sua lunghezza.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#++......"],
            rowClues: ["4 2"],
          },
          alt: "Una riga di 10 con l'indizio 4 2. Il quadrato 2 era già pieno; i quadrati 3 e 4 sono appena stati riempiti.",
          caption:
            "Il quadrato 2 è pieno, quindi il 4 parte dal quadrato 1 o 2. In entrambi i casi copre i quadrati da 2 a 4.",
        },
        {
          type: "p",
          text: "Una croce funziona esattamente come un muro. Nella riga seguente, i quadrati 1 e 2 si trovano davanti a una croce: troppo corti per il 3, e il 2 non può venire per primo, quindi sono vuoti. Il quadrato pieno 5 deve allora far parte del 3, che parte dal quadrato 4 o 5 e copre sempre il quadrato 6. E siccome il 3 finisce al massimo al quadrato 7, il 2 deve partire dal quadrato 8 o 9, quindi copre sempre il quadrato 9.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**x.#+..+."],
            rowClues: ["3 2"],
          },
          alt: "Una riga di 10 con l'indizio 3 2. Il quadrato 3 ha una croce e il quadrato 5 è pieno. I quadrati 1 e 2 sono appena stati segnati con una croce e i quadrati 6 e 9 sono appena stati riempiti.",
          caption:
            "Una croce e un quadrato pieno risolvono quattro quadrati di questa riga.",
        },
      ],
    },
    {
      heading: "A quale blocco appartiene questo quadrato?",
      blocks: [
        {
          type: "p",
          text: "Con più blocchi, la domanda chiave per ogni quadrato pieno è **a quale numero dell'indizio appartiene**. Prova ogni blocco a turno e scarta quelli che non lasciano spazio agli altri. Una volta scoperto il proprietario, colla e sovrapposizione fanno il resto.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["...x..++#."],
            rowClues: ["1 1 4"],
          },
          alt: "Una riga di 10 con l'indizio 1 1 4. Il quadrato 4 ha una croce e il quadrato 9 è pieno. I quadrati 7 e 8 sono appena stati riempiti.",
          caption:
            "Il quadrato 9 non può essere un 1: il 4 non avrebbe spazio dopo di lui. Quindi fa parte del 4, che deve coprire i quadrati 7, 8 e 9.",
        },
        {
          type: "p",
          text: "Ragionare partendo dall'estremità opposta è facile da dimenticare. Gli indizi si leggono da sinistra a destra, ma l'**ultimo** blocco è bloccato contro il muro di destra proprio come il primo lo è contro quello di sinistra.",
        },
      ],
    },
    {
      heading: "Mercurio: il blocco si stacca dal bordo",
      blocks: [
        {
          type: "p",
          text: "A volte un quadrato pieno dimostra che il quadrato sul **bordo** è vuoto. Se un quadrato pieno si trova esattamente alla stessa distanza dal bordo pari alla lunghezza del primo blocco, quel blocco non può stare davanti a lui, quindi deve attraversarlo, e allora non può arrivare fino al quadrato 1. Il nome viene da come il mercurio si ritrae dai lati del suo bicchiere.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*..#......"],
            rowClues: ["3 2"],
          },
          alt: "Una riga di 10 con l'indizio 3 2. Il quadrato 4 è pieno e il quadrato 1 è appena stato segnato con una croce.",
          caption:
            "Il 3 non può stare nei quadrati da 1 a 3 con uno spazio prima del quadrato 4, quindi copre il quadrato 4. Partendo dal quadrato 2, 3 o 4, non arriva mai al quadrato 1.",
        },
        {
          type: "tip",
          text: "Una serie di quadrati pieni spinge ancora di più. Due quadrati pieni al 3 e al 4 nella stessa riga escluderebbero comunque il quadrato 1, perché il 3 deve coprirli entrambi.",
        },
      ],
    },
    {
      heading: "Unire: due quadrati, un solo blocco",
      blocks: [
        {
          type: "p",
          text: "Quando due quadrati pieni devono appartenere allo **stesso blocco**, anche tutti i quadrati tra loro sono pieni. Il caso più semplice è una riga con un solo indizio, ma funziona ogni volta che i quadrati in mezzo non possono nascondere la fine di un blocco e l'inizio del successivo.",
        },
        {
          type: "diagram",
          diagram: { kind: "nonogram", rows: ["**.#++#.**"], rowClues: ["5"] },
          alt: "Una riga di 10 con l'indizio 5. I quadrati 4 e 7 sono pieni. I quadrati 5 e 6 sono appena stati riempiti e i quadrati 1, 2, 9 e 10 sono appena stati segnati con una croce.",
          caption:
            "I quadrati 4 e 7 fanno entrambi parte del 5, quindi i quadrati 5 e 6 si uniscono a loro. Al 5 resta allora un solo quadrato di margine, il che esclude entrambe le estremità.",
        },
      ],
    },
    {
      heading: "Dividere: due quadrati, due blocchi",
      blocks: [
        {
          type: "p",
          text: "Il controllo opposto: se unire due gruppi pieni creasse un blocco **più lungo di qualsiasi indizio**, il quadrato tra loro deve essere vuoto. Quella divisione di solito ti dice quale blocco è quale, e il resto ne segue.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: ["...##*#..."],
                rowClues: ["3 3"],
              },
              alt: "Una riga di 10 con l'indizio 3 3. I quadrati 4, 5 e 7 sono pieni. Il quadrato 6 è appena stato segnato con una croce.",
              caption:
                "Riempire il quadrato 6 creerebbe un blocco di 4, troppo lungo per un 3. Mettici una croce.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["**+##x#++*"],
                rowClues: ["3 3"],
              },
              alt: "La stessa riga dopo la divisione. Il primo 3 deve occupare i quadrati da 3 a 5 e il secondo 3 i quadrati da 7 a 9, quindi i quadrati 3, 8 e 9 sono appena stati riempiti e i quadrati 1, 2 e 10 appena segnati con una croce.",
              caption:
                "Ora il primo 3 può occupare solo i quadrati da 3 a 5, e il secondo 3 i quadrati da 7 a 9.",
            },
          ],
        },
      ],
    },
    {
      heading: "Contraddizioni semplici: e se?",
      blocks: [
        {
          type: "p",
          text: "Quando nulla di quanto sopra si applica, prova una possibilità. Supponi che un quadrato sia pieno (o che un quadrato pieno appartenga a un blocco preciso) e segui la riga fino in fondo. Se ne esce qualcosa di impossibile, un blocco senza spazio o un quadrato pieno che nessun blocco può coprire, deve essere vero il contrario.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.*#*****"],
            rowClues: ["2 1"],
          },
          alt: "Una riga di 10 con l'indizio 2 1. I quadrati 2 e 5 sono pieni. Il quadrato 4 e i quadrati da 6 a 10 sono appena stati segnati con una croce.",
          caption:
            "E se il quadrato 5 facesse parte del 2? Allora nessun blocco potrebbe coprire il quadrato 2. Quindi il quadrato 5 è l'1, e i suoi vicini e tutto ciò che viene dopo sono vuoti.",
        },
        {
          type: "p",
          text: "All'interno di una sola riga è un metodo sicuro e veloce. I libri di enigmistica usano le contraddizioni anche su tutta la griglia: riempi un quadrato, segui le conseguenze nelle righe e colonne che attraversa e vedi se qualcosa si rompe. Funziona, ma è lento e facile da sbagliare senza una matita, e un buon puzzle raramente ne ha bisogno. **Nessun nonogramma di GameLake ne ha mai bisogno**: ogni puzzle è controllato da un solver che usa una sola riga alla volta, quindi da qualche parte sulla griglia c'è sempre una deduzione su una singola riga.",
        },
      ],
    },
    {
      heading: "Una routine per i puzzle più difficili",
      blocks: [
        {
          type: "ol",
          items: [
            "Riempi le sovrapposizioni sugli indizi più grandi, prima le righe e poi le colonne.",
            "Ogni volta che riempi un quadrato o ci metti una croce, guarda l'**altra** linea che lo attraversa. È lì che finiscono le nuove informazioni.",
            "Per ogni linea con quadrati segnati, chiediti a quale blocco appartiene ogni quadrato pieno. Poi incollalo al muro o alla croce più vicini.",
            "Controlla le coppie di quadrati pieni: uniscile se devono essere un solo blocco, dividile se non possono esserlo.",
            "Metti una croce ai lati dei blocchi finiti e sulle linee i cui indizi sono tutti disegnati.",
            "Sei ancora bloccato? Scegli la linea con meno quadrati aperti e prova un «e se?».",
          ],
        },
        {
          type: "p",
          text: "Tocca **Insegnami** su GameLake ogni volta che vuoi una spinta. Hops indica la linea, evidenzia i quadrati e spiega il passaggio, usando le stesse idee di questa pagina: un blocco che copre sempre certi quadrati, un blocco che può stare in un solo posto, quadrati che nessun blocco può raggiungere, un blocco completo che ha bisogno di una croce accanto o, nei casi più difficili, quadrati che sono pieni (o vuoti) in tutti i modi in cui l'indizio può entrare.",
        },
      ],
    },
  ],
  faq: [
    [
      "Che cos'è la tecnica della colla nei nonogrammi?",
      "Un quadrato pieno vicino al bordo della griglia, o vicino a un quadrato con la croce, deve appartenere al blocco più vicino, che non può iniziare oltre quel bordo. Così il blocco è incollato al muro e puoi riempire i suoi quadrati garantiti.",
    ],
    [
      "Che cos'è il mercurio nei nonogrammi?",
      "Un caso particolare in cui un quadrato pieno dimostra che il quadrato sul bordo è vuoto: il primo blocco deve attraversare il quadrato pieno, quindi non può arrivare fino al muro.",
    ],
    [
      "Che cosa sono unire e dividere nei nonogrammi?",
      "Unire riempie lo spazio tra due quadrati pieni che devono essere lo stesso blocco. Dividere mette una croce nello spazio quando unirli creerebbe un blocco più lungo del suo indizio.",
    ],
    [
      "Nei nonogrammi bisogna mai tirare a indovinare?",
      "Non in un puzzle fatto bene. Provare un quadrato e trovare una contraddizione è logica, non tirare a indovinare. Ogni nonogramma di GameLake si può risolvere una linea alla volta senza farlo.",
    ],
    [
      "Che cosa faccio se sono bloccato su un nonogramma difficile?",
      "Torna alle linee che attraversano i tuoi segni più recenti, chiediti a quale blocco appartiene ogni quadrato pieno e cerca spazi da unire o dividere.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "minesweeper-patterns",
    "sudoku-when-stuck",
  ],
};

export default article;
