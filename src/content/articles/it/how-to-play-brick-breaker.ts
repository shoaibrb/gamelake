import type { TranslatedArticle } from "../types";

/** Medium level 1 of the game, as the diagram's example field. */
const level = [
  "............",
  "SSSSSSSSSSSS",
  "aaaaaGaaaaaa",
  "bbbbbbbbbbbb",
  "SSSSSSSSSSSS",
  "ccccccGccccc",
  "dddddddddddd",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "come-giocare-a-brick-breaker",
  game: "brickbreaker",
  title: "Come giocare a Rompi mattoni: regole, mattoni e potenziamenti",
  seoTitle: "Come giocare a Rompi mattoni: regole e bonus | GameLake",
  description:
    "Come si gioca a Rompi mattoni: muovi la racchetta, fai rimbalzare la palla, rompi tutti i mattoni. Regole, tipi di mattoni, bonus, punti, vite e livello Ogni giorno.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "In Rompi mattoni fai scorrere una racchetta lungo il bordo inferiore dello schermo e fai rimbalzare una palla contro un muro di mattoni. Ogni mattone colpito si crepa o si rompe: se li rompi tutti, vinci il livello. Se la palla supera la racchetta perdi una vita, quindi tutto il gioco sta nel **tenere la palla in campo** e nel **mirare ai mattoni rimasti**.",
  sections: [
    {
      heading: "Lo scopo di Rompi mattoni",
      blocks: [
        {
          type: "p",
          text: "Un livello di Rompi mattoni è un muro di mattoni in alto, una racchetta in basso e una palla in mezzo. La palla si muove da sola e rimbalza sulle pareti, sul soffitto, sui mattoni e sulla tua racchetta. Il tuo unico compito è muovere la racchetta in modo che la palla non cada mai oltre di lei.",
        },
        {
          type: "p",
          text: "Su GameLake la racchetta è un **tronco** che galleggia, la palla è una **perla** e i mattoni sono **conchiglie, pietre e blocchi di ghiaccio** su un lago. Un livello è completato quando si sono rotti tutti i mattoni che si possono rompere. Completa tutti e cinque i livelli di Facile, Medio o Difficile per vincere la partita.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Un campo di Rompi mattoni: una fila di pietre grigie in alto, file di conchiglie rosa, gialle, grigie, verdi e blu sotto, con due conchiglie dorate, una perla in mezzo all'acqua e una racchetta a forma di tronco in basso.",
          caption:
            "Livello 1 di Medio: pietre in alto, file di conchiglie, due conchiglie dorate e il tronco che aspetta in basso.",
        },
      ],
    },
    {
      heading: "Come si gioca, passo dopo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Muovi la racchetta.** Sul telefono, trascina il dito dove vuoi sul lago: il tronco segue il movimento del dito, così il pollice non copre mai la palla. Sul computer, muovi il mouse o tieni premuti i tasti freccia.",
            "**Lancia la palla.** La perla parte appoggiata sul tronco. Alza il dito, clicca o premi Spazio per mandarla in alto. Se aspetti, parte da sola dopo qualche secondo.",
            "**Tienila in gioco.** Porta il tronco sotto la perla ogni volta che scende. Il punto in cui cade sul tronco decide dove andrà dopo (vedi sotto).",
            "**Rompi tutti i mattoni.** Quando salta l'ultimo mattone rompibile, il livello è completato e quello dopo comincia con la perla di nuovo sul tronco.",
            "**Non finire le vite.** Una perla che cade oltre il tronco affonda nel lago e ti costa una vita. Parti con 5 vite in Facile e 3 in Medio e Difficile.",
          ],
        },
      ],
    },
    {
      heading: "Come la racchetta indirizza la palla",
      blocks: [
        {
          type: "p",
          text: "La palla non rimbalza come uno specchio. Il punto in cui tocca la racchetta decide la sua nuova direzione: il **centro** la manda quasi dritta verso l'alto e, più ti sposti verso una **estremità**, più si inclina da quel lato, fino a circa 62 gradi rispetto alla verticale. È la regola più importante del gioco, perché è così che si mira.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "Il tronco con cinque frecce che salgono: dritta in su dal centro, leggermente inclinata a metà strada e molto inclinata da ciascuna estremità.",
          caption:
            "Il punto in cui la perla cade sul tronco ne decide l'angolo: dritta dal centro, sempre più inclinata verso le estremità.",
        },
        {
          type: "tip",
          text: "La palla non può mai volare in orizzontale. Comunque rimbalzi, continua sempre a salire o scendere con un angolo costante e, se resta bloccata in un giro che non rompe nulla, il gioco la spinge su una nuova traiettoria.",
        },
      ],
    },
    {
      heading: "I tipi di mattoni",
      blocks: [
        {
          type: "table",
          head: ["Mattone", "Colpi per romperlo", "Punti"],
          rows: [
            [
              "Conchiglia (rosa, gialla, verde, blu, viola, arancione)",
              "1",
              "10",
            ],
            ["Pietra (grigia)", "2", "25"],
            ["Blocco di ghiaccio", "3", "40"],
            [
              "Conchiglia dorata (con una perla)",
              "1, e lascia sempre un bonus",
              "50",
            ],
            ["Roccia muschiosa", "Non si rompe mai", "0"],
          ],
          caption:
            "Le pietre si crepano al primo colpo e il ghiaccio mostra crepe più profonde a ogni colpo, così vedi quanto manca alla rottura.",
        },
        {
          type: "p",
          text: "Le rocce muschiose non vanno rotte per completare un livello. Servono a intralciarti: la palla ci rimbalza contro, quindi proteggono i varchi e cambiano gli angoli che devi usare.",
        },
      ],
    },
    {
      heading: "I potenziamenti",
      blocks: [
        {
          type: "p",
          text: "Alcuni mattoni, quando si rompono, lasciano cadere una bolla, e ogni conchiglia dorata lo fa sempre. Prendi la bolla con il tronco per ottenere il suo potere; se la manchi affonda nel lago.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 44,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "Cinque bolle bonus in fila: gialla con una doppia freccia, rosa con tre puntini, blu con una spirale, verde lime a forma di coppa e verde con una piccola faccia di tartaruga.",
          caption:
            "Da sinistra a destra: Tronco lungo, Tre perle, Perla lenta, Tronco appiccicoso e Tartaruga laser.",
        },
        {
          type: "table",
          head: ["Potenziamento", "Cosa fa", "Quanto dura"],
          rows: [
            [
              "Tronco lungo",
              "Il tronco diventa lungo circa una volta e mezza",
              "14 secondi",
            ],
            [
              "Tre perle",
              "Ogni perla in gioco si divide in tre (fino a 6 insieme)",
              "Finché non cadono",
            ],
            [
              "Perla lenta",
              "La perla va a circa il 60% della sua velocità",
              "10 secondi",
            ],
            [
              "Tronco appiccicoso",
              "La perla resta attaccata al tronco quando ci cade sopra, così puoi muoverti e mirare prima di lasciarla andare",
              "12 secondi",
            ],
            [
              "Tartaruga laser",
              "Una tartarughina si posa sul tronco e spara ai mattoni sopra di lei due volte al secondo",
              "8 secondi",
            ],
          ],
        },
        {
          type: "p",
          text: "Piccole bolle nell'angolo in alto del lago mostrano quali potenziamenti sono attivi e quanto tempo resta a ciascuno. Se perdi una vita, finiscono tutti.",
        },
      ],
    },
    {
      heading: "Punteggio e combo",
      blocks: [
        {
          type: "p",
          text: "Ogni mattone dà i suoi punti quando si rompe. Se ne rompi parecchi di fila senza che la palla tocchi il tronco, costruisci una **combo**: dal 4º al 6º mattone i punti raddoppiano, dal 7º al 9º triplicano, e così via fino a **×5**. Completare un livello aggiunge 200 punti e finire un'intera partita aggiunge 100 punti per ogni vita che ti resta.",
        },
        {
          type: "p",
          text: "La palla accelera anche un pochino a ogni mattone che rompi, quindi la fine di un livello è più veloce dell'inizio. In Facile e Medio, completare un livello ti restituisce una vita (fino a un limite), così una partita completa di cinque livelli resta alla portata dei principianti.",
        },
      ],
    },
    {
      heading: "Facile, Medio, Difficile, Ogni giorno e Sfida",
      blocks: [
        {
          type: "ul",
          items: [
            "**Facile**: tronco largo, perla lenta, 5 vite e livelli di sole conchiglie, semplici da affrontare. Ottimo per i più piccoli.",
            "**Medio**: tronco normale, 3 vite, più pietre e ghiaccio, e le prime rocce muschiose.",
            "**Difficile**: tronco corto, perla veloce, nessuna vita extra e livelli in cui le rocce nascondono i mattoni dietro varchi stretti.",
            "**Ogni giorno**: un nuovo livello al giorno, uguale per tutti, con le regole di Medio e una sua Classifica.",
            "**Sfida**: gioca contro un amico (o contro uno sconosciuto con la partita veloce) sullo stesso percorso di livelli e con gli stessi potenziamenti. Vince il punteggio migliore dopo due minuti e mezzo.",
          ],
        },
        {
          type: "tip",
          text: "Sei alle prime armi? Premi **Insegnami**. Ogni volta che la perla cade, Hops disegna dove scenderà, un tronco sbiadito che mostra dove prenderla e la traiettoria che farà poi verso un mattone da lui scelto, e te lo spiega in una frase. La perla va un po' più piano e una partita con il coach conta come allenamento, quindi non entra in Classifica.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è lo scopo di Rompi mattoni?",
      "Rompere tutti i mattoni sullo schermo facendo rimbalzare una palla sulla racchetta, senza lasciarla cadere oltre. Ogni palla persa ti costa una vita: completa il livello prima di finirle.",
    ],
    [
      "Come si controlla la racchetta sul telefono?",
      "Trascina il dito dove vuoi sul gioco. La racchetta segue il movimento del dito invece di stare sotto di esso, così puoi guidarla con il pollice in basso sullo schermo e vedere comunque la palla.",
    ],
    [
      "Devo rompere le rocce grigie?",
      "No. Le rocce muschiose non si possono rompere e non contano. Un livello è completato quando sono spariti tutte le conchiglie, le pietre, i blocchi di ghiaccio e le conchiglie dorate.",
    ],
    [
      "Cosa succede se manco un potenziamento?",
      "Affonda nel lago e sparisce. I potenziamenti sono un extra, quindi di solito conviene lasciarlo andare piuttosto che perdere la palla per inseguirlo.",
    ],
    [
      "Quanti livelli ci sono?",
      "Cinque livelli fatti a mano per ciascuna difficoltà (Facile, Medio e Difficile), più un nuovo livello Ogni giorno. Le sfide online usano i livelli di Medio e Difficile in ordine mescolato.",
    ],
  ],
  related: [
    "brick-breaker-tips",
    "brick-breaker-history",
    "how-to-play-bubble-shooter",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
