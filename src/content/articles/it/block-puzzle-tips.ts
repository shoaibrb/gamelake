import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "block-puzzle-tips",
  slug: "trucchi-block-puzzle",
  game: "blockpuzzle",
  title: "Trucchi per Blocchi: come fare un punteggio alto",
  seoTitle: "Trucchi per Blocchi: come fare un punteggio alto | GameLake",
  description:
    "Fai più punti a Blocchi: tieni libero il centro, pianifica i tre pezzi, piazza prima i più grandi, evita i buchi singoli e costruisci combo e serie.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per fare un punteggio alto a Blocchi, **tieni libero il centro della griglia** così i pezzi grandi entrano sempre, **guarda tutti e tre i pezzi prima di piazzarne uno** e di solito gioca prima il più grande, e **non lasciare mai caselle vuote isolate**. I punti arrivano dalle linee completate: prepara **combo** (più linee con un solo pezzo) e continua a completare linee mossa dopo mossa per far salire il moltiplicatore della **serie**.",
  sections: [
    {
      heading: "Come si calcolano i punti a Blocchi",
      blocks: [
        {
          type: "p",
          text: "La griglia è 9×9, divisa in nove quadrati 3×3. Ricevi tre pezzi alla volta e li trascini sulla griglia; i pezzi non si possono ruotare. Riempi un'intera **riga**, un'intera **colonna** o un intero **quadrato 3×3** e quei blocchi spariscono. Quando hai piazzato tutti e tre i pezzi, ne arrivano tre nuovi. La partita finisce quando **nessuno** dei pezzi rimasti entra da nessuna parte.",
        },
        {
          type: "p",
          text: "Su GameLake ogni blocco che piazzi vale 1 punto, ma i punti veri arrivano dalle linee completate, e crescono in fretta quando ne completi più di una insieme:",
        },
        {
          type: "table",
          head: ["Linee completate con un pezzo", "Punti"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
          caption:
            "Righe, colonne e quadrati 3×3 contano tutti come linee. La serie moltiplica questi punti.",
        },
        {
          type: "p",
          text: "Se completi linee mossa dopo mossa costruisci una **serie**: la seconda mossa di fila che completa una linea vale ×1,5, la terza ×2, e così via fino a ×4. Puoi piazzare fino a due pezzi che non completano nulla nel mezzo senza perdere la serie; il terzo la interrompe.",
        },
      ],
    },
    {
      heading: "1. Tieni libero il centro",
      blocks: [
        {
          type: "p",
          text: "Il problema sono i pezzi più grandi. La barra da 5 ha bisogno di cinque caselle vuote in fila, e l'angolo grande, il più e la T lunga richiedono ognuno un'area 3×3. Il centro della griglia è l'unico punto in cui entrano sempre, ed è anche il più difficile da ripulire quando si riempie. Costruisci dai bordi e dagli angoli verso l'interno e lascia il quadrato centrale come ultima cosa da riempire.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "112223344",
              "1.......4",
              "5.......4",
              "5..ooo...",
              "5..ooo..6",
              "...ooo..6",
              "2.......6",
              "2........",
              "22.113355",
            ],
            tray: [["#####"], ["#..", "#..", "###"], ["##", "##"]],
          },
          alt: "Una griglia di Blocchi con i blocchi lungo i bordi e il quadrato 3×3 centrale vuoto. Sotto, i tre pezzi a disposizione: una barra da cinque, un grande angolo a L e un quadrato 2×2, e tutti e tre entrerebbero.",
          caption:
            "Una griglia in buona salute: i blocchi stanno sui bordi, il centro (colorato) è libero e anche la barra da 5 e l'angolo grande entrano senza problemi.",
        },
      ],
    },
    {
      heading: "2. Guarda prima tutti e tre i pezzi",
      blocks: [
        {
          type: "p",
          text: "Prima di piazzare qualsiasi cosa, guarda tutti i pezzi a disposizione e chiediti: **dove andrà ciascuno di questi tre?** L'ordine conta. Un pezzo piccolo messo a caso può occupare l'unico posto rimasto per uno grande, e a quel punto ti ritrovi con un pezzo che non entra e la partita finisce.",
        },
        {
          type: "ul",
          items: [
            "**Piazza per primo il pezzo più grande o più scomodo,** finché ha ancora spazio.",
            "**I pezzi piccoli sono i tuoi riempitivi.** Tienili per i buchi che i grandi non possono usare.",
            "**Se una mossa completa una linea,** conta lo spazio che libera: a volte giocare prima un pezzo piccolo per far sparire una riga è proprio quello che fa posto al pezzo grande.",
          ],
        },
      ],
    },
    {
      heading: "3. Non lasciare buchi singoli",
      blocks: [
        {
          type: "p",
          text: "Una casella vuota con blocchi su tutti e quattro i lati può essere riempita solo dal pezzo da 1 blocco (o completando una linea che la attraversa). Se ne hai due o tre sparse in giro, ogni riga e colonna in cui si trovano diventa quasi impossibile da completare.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "1.2.33..4",
              "11h2.3.44",
              "..5.6.3..",
              ".55.66h6.",
              "...2..1..",
              ".44.2...5",
              "44h12.3.5",
              "..1..6...",
              "1...66.22",
            ],
          },
          alt: "Una griglia di Blocchi in disordine, con pezzi sparsi ovunque e tre caselle vuote isolate, cerchiate di arancione, circondate da blocchi su tutti e quattro i lati.",
          caption:
            "Una griglia nei guai: blocchi sparsi al centro e tre buchi isolati (cerchiati) che solo un blocco singolo può riempire.",
        },
        {
          type: "p",
          text: "Piazza i pezzi in modo che combacino bene contro il bordo della griglia o contro altri blocchi, con i lati piatti a contatto. Una griglia ordinata, con i bordi dritti, lascia spazio a qualsiasi forma; una frastagliata non ne lascia quasi per nessuna.",
        },
      ],
    },
    {
      heading: "4. Prepara le combo",
      blocks: [
        {
          type: "p",
          text: "Completare una linea alla volta ti tiene in vita ma fa salire il punteggio lentamente. Meglio costruire due linee a cui manca una casella **nello stesso punto**, una riga e una colonna che si incrociano, oppure una riga e un quadrato 3×3, e poi chiuderle entrambe con un solo pezzo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "22..c....",
              "2...c..3.",
              "....c..33",
              "5...c....",
              "55..c..1.",
              "5...c..1.",
              "4...c.611",
              "44..p.66.",
              "cccppcccc",
            ],
          },
          alt: "Una griglia di Blocchi in cui un piccolo pezzo ad angolo da tre blocchi, color verde chiaro, ha appena riempito gli ultimi spazi sia della riga in basso sia della colonna centrale. I blocchi di quella riga e quella colonna sono evidenziati perché stanno per sparire.",
          caption:
            "Un solo piccolo pezzo ad angolo (verde chiaro) completa la riga in basso e la colonna centrale insieme: due linee, 50 punti invece di 20.",
        },
        {
          type: "p",
          text: "Non dimenticare i quadrati 3×3. Spesso sono le linee più veloci da completare, e un pezzo che chiude un quadrato e una riga insieme è una combo a buon mercato.",
        },
      ],
    },
    {
      heading: "5. Mantieni viva la serie",
      blocks: [
        {
          type: "p",
          text: "Siccome la serie sopravvive a due piazzamenti senza linee, il ritmo migliore è: completa, piazza, piazza, completa. Tieni sempre almeno una linea a un solo pezzo dalla chiusura, così quando la serie ha bisogno di una linea ce l'hai pronta. Meglio più linee a metà sparse per la griglia che una sola linea perfetta che richiede una barra da 5.",
        },
      ],
    },
    {
      heading: "6. Libera spazio prima che la griglia si riempia",
      blocks: [
        {
          type: "p",
          text: "Quando la griglia è piena per più di metà, smetti di costruire combo e comincia a completare tutto quello che puoi. Una combo non vale nulla se finisci lo spazio prima di chiuderla. A questo punto completare linee al centro della griglia è particolarmente utile, perché riapre lo spazio che serve ai pezzi grandi.",
        },
      ],
    },
    {
      heading: "Facile, Medio, Difficile e Ogni giorno",
      blocks: [
        {
          type: "ul",
          items: [
            "**Facile** dà soprattutto pezzi piccoli, cerca di darti pezzi che entrano tutti e ti permette di annullare una mossa. Obiettivo: 1.000 punti.",
            "**Medio** dà pezzi più grandi e fa in modo che almeno un pezzo di ogni nuova serie entri. Obiettivo: 1.500 punti.",
            "**Difficile** dà più forme scomode, ma fa sempre in modo che almeno un pezzo di ogni serie entri. Obiettivo: 1.200 punti.",
            "**Ogni giorno** dà a tutti gli stessi pezzi nello stesso ordine, così i punteggi sono confrontabili in modo equo. Obiettivo: 1.200 punti.",
          ],
        },
        {
          type: "p",
          text: "Raggiungi l'obiettivo per contare la partita come vittoria, e doppialo o triplicalo per ottenere più stelle. Se non vedi una mossa buona, tocca **Insegnami**: Hops evidenzia un punto e ti spiega perché è buono, per esempio perché completa una linea, ne quasi chiude una, o gioca un pezzo grande finché c'è ancora spazio. Ti piacciono i puzzle di questo tipo? Prova i nostri [trucchi per Bolle](/it/guide/trucchi-bubble-shooter/) o il [Sudoku per principianti](/it/guide/come-si-gioca-a-sudoku/), che usa la stessa griglia 9×9 di quadrati 3×3.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si fa un punteggio alto a Blocchi?",
      "Completa più linee con un solo pezzo per fare combo e continua a completarne mossa dopo mossa per il moltiplicatore della serie. Tieni libero il centro ed evita i buchi singoli per poter andare avanti a lungo.",
    ],
    [
      "Quando finisce una partita a Blocchi?",
      "Quando nessuno dei pezzi che hai a disposizione entra da nessuna parte sulla griglia. Lasciare spazio ai pezzi grandi è la chiave per partite lunghe.",
    ],
    [
      "A Blocchi si possono ruotare i pezzi?",
      "No. I pezzi mantengono la loro forma, quindi devi pianificare dove entrerà ciascuno prima di piazzarlo.",
    ],
    [
      "Cosa conta come linea a Blocchi?",
      "Una riga piena, una colonna piena o un quadrato 3×3 pieno. Tutti e tre spariscono allo stesso modo, e completarne più di uno con un solo pezzo è una combo.",
    ],
    [
      "Come funziona la serie?",
      "Ogni mossa di fila che completa una linea alza il moltiplicatore: ×1,5 per la seconda, ×2 per la terza, fino a ×4. Fino a due piazzamenti senza linee nel mezzo mantengono la serie.",
    ],
    [
      "Devo piazzare prima il pezzo più grande?",
      "Di solito sì. I pezzi grandi hanno bisogno di più spazio, quindi piazzali finché entrano e tieni i piccoli per riempire i buchi.",
    ],
  ],
  related: [
    "how-to-play-block-puzzle",
    "bubble-shooter-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
