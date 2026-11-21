import type { TranslatedArticle } from "../types";

/** An example level from later on: colour bricks, steel, crystal, coin bricks, TNT, two baskets and a moving brick. */
const level = [
  "............",
  "SSIaaaaaaISS",
  "abbGbbbbGbba",
  "accCccccCcca",
  "dddddTTddddd",
  "#eeeeeeeeee#",
  "............",
  "...3.....3..",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "come-giocare-a-brick-breaker",
  game: "brickbreaker",
  title: "Come giocare a Rompi mattoni: regole, mattoni e potenziamenti",
  seoTitle: "Come giocare a Rompi mattoni: regole e bonus | GameLake",
  description:
    "Come si gioca a Rompi mattoni: muovi la racchetta, fai rimbalzare la palla, rompi i mattoni. Regole, tipi di mattoni, bonus, combo, obiettivi, stelle e livello Ogni giorno.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "In Rompi mattoni fai scorrere una racchetta lungo il bordo inferiore dello schermo e fai rimbalzare una palla contro un muro di mattoni. Ogni mattone colpito si crepa o si rompe: raggiungi l’obiettivo del livello (quasi sempre: ripulire il campo) per superarlo. Se la palla cade in fondo perdi una vita, quindi tutto il gioco sta nel **tenere la palla in gioco** mentre **la mandi sui mattoni rimasti**.",
  sections: [
    {
      heading: "Lo scopo di Rompi mattoni",
      blocks: [
        {
          type: "p",
          text: "Un livello di Rompi mattoni è un muro di mattoni in cima allo schermo, una racchetta in basso e una palla in mezzo. La palla si muove da sola e rimbalza sui bordi, sul soffitto, sui mattoni e sulla tua racchetta. Il tuo compito principale è muovere la racchetta in modo che la palla non le passi mai sotto.",
        },
        {
          type: "p",
          text: "Su GameLake il gioco ha un look tranquillo da **caffè d’angolo**: una parete color crema con le piastrelle, un bancone di legno, una **palla color crema**, un **vassoio di legno** come racchetta e **mattoni pastello**, ogni colore con la sua piccola forma. Ogni livello ha un obiettivo: **ripulire il campo**, **liberare i gattini**, **raccogliere le monete**, **battere il boss** o **arrivare a un punteggio**. Se ci riesci guadagni da 1 a 3 stelle e apri il livello successivo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Un campo di Rompi mattoni: mattoni d’acciaio negli angoli in alto con due mattoni di cristallo, file di mattoni colorati con due mattoni moneta dorati, due cestini con dentro un gattino addormentato, due mattoni rossi di TNT al centro, due muri scuri e indistruttibili alle estremità di una fila e, più in basso, due mattoni mobili con frecce ai lati, più la palla e la racchetta.",
          caption:
            "Un livello di esempio più avanti: acciaio, cristallo, mattoni moneta, cestini, TNT, muri e due mattoni mobili.",
        },
      ],
    },
    {
      heading: "Come si gioca, passo dopo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Muovi la racchetta.** Trascina ovunque per farla scorrere. Sul telefono c’è anche una striscia sotto il campo dove far scorrere il pollice, così non copri mai la palla. Sul computer muovi il mouse (la racchetta lo segue direttamente) o usa le frecce o A e D.",
            "**Lancia la palla.** La palla parte appoggiata sulla racchetta. Tocca, clicca o premi Spazio per lanciarla.",
            "**Tienila in gioco.** Porta la racchetta sotto la palla ogni volta che scende. Il punto in cui cade sulla racchetta decide dove andrà dopo (vedi sotto).",
            "**Raggiungi l’obiettivo.** Ripulisci il campo, libera i gattini, raccogli le monete, batti il boss o arriva al punteggio: quello che chiede il livello. Poi si apre il successivo.",
            "**Non restare senza vite.** Ogni palla che cade in fondo costa una vita. Ogni livello ti dà 5 vite in Facile e 3 in Medio e Difficile. Premi P o Esc per la pausa e usa lo schermo intero per un campo più grande.",
          ],
        },
      ],
    },
    {
      heading: "Come la racchetta indirizza la palla",
      blocks: [
        {
          type: "p",
          text: "La palla non rimbalza sulla racchetta come su uno specchio. Il punto in cui cade decide la nuova direzione: il **centro** la manda quasi dritta verso l’alto e, più ti avvicini a un’**estremità**, più si inclina da quel lato. È la regola più importante del gioco, perché è così che si mira.",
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
          alt: "La racchetta con cinque frecce: dritta verso l’alto dal centro, un po’ inclinate a metà e molto inclinate da ciascuna estremità.",
          caption:
            "Il punto in cui la palla cade sulla racchetta decide l’angolo: dritta dal centro, sempre più inclinata verso le estremità.",
        },
        {
          type: "tip",
          text: "Vuoi mirare con calma? Prendi una capsula **Racchetta appiccicosa**: la palla resta attaccata quando cade, scorri dove vuoi e tocchi per lanciarla.",
        },
      ],
    },
    {
      heading: "I tipi di mattoni",
      blocks: [
        {
          type: "table",
          head: ["Mattone", "Colpi per romperlo", "Da sapere"],
          rows: [
            ["Mattone colorato", "1", "Il mattone di base."],
            ["Mattone d’acciaio", "2", "Si crepa dopo il primo colpo."],
            ["Mattone di cristallo", "3", "Il più duro tra quelli che si rompono."],
            ["Mattone moneta (dorato)", "1", "Lascia sempre cadere una capsula."],
            [
              "TNT",
              "1",
              "Fa esplodere i mattoni intorno. Altra TNT presa nell’esplosione salta anche lei, a catena.",
            ],
            [
              "Cestino",
              "2",
              "Rompendolo liberi un gattino. Alcuni livelli ti chiedono di liberarli tutti.",
            ],
            ["Mattone mobile", "Dipende", "Scivola da un lato all’altro: scegli bene il momento."],
            ["Muro", "Non si rompe mai", "Mira intorno a lui."],
          ],
          caption:
            "I mattoni duri mostrano crepe a ogni colpo, così vedi quanto manca prima che si rompano.",
        },
        {
          type: "p",
          text: "Non serve rompere i muri. Sono lì per darti fastidio: la palla ci rimbalza sopra, quindi proteggono i varchi e cambiano gli angoli che devi usare. Ogni 10 livelli arriva un **boss**: una grossa creatura di mattoni che incassa tanti colpi, scivola in alto e ti lancia capsule cattive.",
        },
      ],
    },
    {
      heading: "I potenziamenti",
      blocks: [
        {
          type: "p",
          text: "Alcuni mattoni lasciano cadere una capsula quando si rompono, e tutti i mattoni moneta lo fanno. Prendi la capsula con la racchetta per ottenere il suo potere; se la manchi, cade in fondo. Quasi tutte ti aiutano, ma due sono cattive: schivale.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 80,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
              { kind: "fire", x: 36, y: 58 },
              { kind: "shield", x: 78, y: 58 },
              { kind: "magnet", x: 120, y: 58 },
              { kind: "shrink", x: 162, y: 58 },
              { kind: "fast", x: 204, y: 58 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "Tutte e dieci le capsule potenziamento su due file, ognuna con il suo colore e il suo simbolo; le ultime due della fila in basso sono rosso scuro.",
          caption:
            "Da sinistra a destra, fila in alto: Racchetta larga, Tre palle, Palla lenta, Racchetta appiccicosa e Laser; fila in basso: Palla di fuoco, Scudo, Calamita, e le due da schivare, Rimpicciolisci e Palla veloce.",
        },
        {
          type: "table",
          head: ["Capsula", "Cosa fa"],
          rows: [
            ["Racchetta larga", "Allarga la racchetta."],
            ["Tre palle", "Ti dà tre palle insieme."],
            ["Palla lenta", "Rallenta la palla."],
            [
              "Racchetta appiccicosa",
              "La palla resta attaccata alla racchetta quando cade, così puoi muoverti e mirare prima di lanciarla.",
            ],
            ["Laser", "La racchetta spara laser ai mattoni sopra di lei."],
            ["Palla di fuoco", "La palla passa attraverso i mattoni invece di rimbalzare."],
            ["Scudo", "Una linea sotto la racchetta che salva una palla."],
            ["Calamita", "Attira verso la racchetta le capsule che cadono."],
            ["Rimpicciolisci (cattiva)", "Rimpicciolisce la racchetta. Schivala."],
            ["Palla veloce (cattiva)", "Accelera la palla. Schivala."],
          ],
        },
      ],
    },
    {
      heading: "Punteggio e combo",
      blocks: [
        {
          type: "p",
          text: "Ogni mattone dà punti quando si rompe. Se ne rompi diversi di fila senza che la palla tocchi la racchetta fai una **combo**: dal 4° mattone valgono **×2**, dal 7° **×3**, e si continua a salire fino a **×5**. Appena la palla tocca la racchetta, la combo riparte da zero.",
        },
        {
          type: "p",
          text: "Il punteggio decide le tue **stelle**, da 1 a 3. Combo lunghe e vite rimaste alla fine lo fanno salire: un livello pulito con grandi combo è la strada per le tre stelle.",
        },
      ],
    },
    {
      heading: "Facile, Medio, Difficile, Ogni giorno e Sfida",
      blocks: [
        {
          type: "ul",
          items: [
            "**Facile, Medio e Difficile**: ognuno ha livelli infiniti. I primi 5 sono fatti a mano; dopo vengono creati livelli nuovi, e il livello 25 è uguale per tutti. Più vai avanti, più si fanno difficili: più file, mattoni più duri e una palla un po’ più veloce.",
            "**Vite**: 5 per livello in Facile, 3 in Medio e Difficile.",
            "**Mappa dei livelli**: rigioca qualsiasi livello che hai raggiunto per prendere più stelle.",
            "**Ogni giorno**: un nuovo livello al giorno, uguale per tutti.",
            "**Sfida**: gioca contro un amico (o contro uno sconosciuto con la partita veloce) sugli stessi livelli e con gli stessi potenziamenti. Quando scade il tempo vince il punteggio migliore.",
          ],
        },
        {
          type: "tip",
          text: "Sei alle prime armi? Premi **Insegnami**. Hops ti mostra dove scenderà la palla, dove mettere la racchetta per prenderla e quale mattone colpirà subito dopo.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è lo scopo di Rompi mattoni?",
      "Far rimbalzare la palla sulla racchetta per rompere i mattoni, senza lasciarla cadere in fondo. Ogni livello ha un obiettivo: ripulire il campo, liberare i gattini, raccogliere le monete, battere il boss o arrivare a un punteggio.",
    ],
    [
      "Come si muove la racchetta sul telefono?",
      "Trascina ovunque sul gioco, oppure fai scorrere il pollice nella striscia sotto il campo. Così il pollice non copre mai la palla. Tocca per lanciare.",
    ],
    [
      "Devo rompere i muri?",
      "No. I muri non si rompono e non contano. Mira intorno a loro, oppure usa i varchi tra un muro e l’altro per portare la palla sopra gli altri mattoni.",
    ],
    [
      "Cosa succede se perdo un potenziamento?",
      "Cade in fondo e sparisce. I potenziamenti sono un extra, quindi di solito conviene lasciarne andare uno piuttosto che perdere la palla per rincorrerlo. E Rimpicciolisci e Palla veloce conviene mancarle apposta.",
    ],
    [
      "Quanti livelli ci sono?",
      "Non finiscono mai. Facile, Medio e Difficile partono con 5 livelli fatti a mano, poi continuano ad arrivare livelli nuovi, sempre più difficili. Ogni 10 livelli c’è un boss, e ogni giorno arriva un nuovo livello del giorno.",
    ],
    [
      "Come si prendono 3 stelle?",
      "Facendo più punti. Combo lunghe e vite rimaste alla fine alzano il punteggio, quindi porta la palla sopra i mattoni, prendi le capsule buone e non farla cadere. Dalla mappa dei livelli puoi rigiocare qualsiasi livello.",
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
