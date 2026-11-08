import type { TranslatedArticle } from "../types";

/** Un muro con una colonna aperta: l’occasione classica per portare la palla sopra i mattoni. */
const gap = [
  "............",
  "aaaaaaaaa.aa",
  "bbbbbbbbb.bb",
  "ccccccccc.cc",
  "ddddddddd.dd",
  "eeeeeeeee.ee",
];

const article: TranslatedArticle = {
  source: "brick-breaker-tips",
  slug: "trucchi-brick-breaker",
  game: "brickbreaker",
  title: "Trucchi Brick Breaker: come mirare e ripulire i livelli in fretta",
  seoTitle: "Trucchi Brick Breaker: mira e vinci i livelli | GameLake",
  description:
    "Trucchi per Rompi mattoni: mira con le estremità della racchetta, passa sopra i mattoni, costruisci combo, usa bene TNT e potenziamenti e batti i boss.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per diventare bravo a Rompi mattoni, **mira con la racchetta**: il centro manda la palla dritta verso l’alto, le estremità la mandano via molto inclinata. Usalo per **aprire un varco e portare la palla sopra i mattoni**, dove ne rompe tanti da sola e costruisce una combo enorme. Tieni gli occhi sulla palla e non sulle capsule, schiva quelle cattive e tieni i tiri inclinati dalle estremità per gli ultimi mattoni.",
  sections: [
    {
      heading: "1. Mira con la racchetta, non affidarti alla fortuna",
      blocks: [
        {
          type: "p",
          text: "In ogni gioco rompi mattoni la palla si guida con la racchetta. Su GameLake il punto in cui la palla cade sulla racchetta cromata decide la nuova direzione: il centro la manda quasi dritta, a metà si inclina un po’ e proprio in fondo parte con l’angolo più stretto.",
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
            "Il centro della racchetta manda la palla dritta verso l’alto; le estremità la mandano di lato.",
        },
        {
          type: "p",
          text: "Quindi, se vuoi mandare la palla a sinistra, prendila con la parte **sinistra** della racchetta; per mandarla a destra, con la parte **destra**. Muoviti un attimo prima e lascia che la palla cada dove vuoi tu, invece di rincorrerla all’ultimo secondo: finisce quasi sempre con un colpo al centro. Sul telefono fai scorrere il pollice nella striscia sotto il campo, così vedi tutto il campo.",
        },
        {
          type: "tip",
          text: "Difficile da immaginare? Attiva **Insegnami** e Hops te lo mostra: dove scenderà la palla, dove mettere la racchetta e quale mattone colpirà.",
        },
      ],
    },
    {
      heading: "2. Scava un varco e porta la palla sopra i mattoni",
      blocks: [
        {
          type: "p",
          text: "La cosa migliore che possa succedere in un livello è che la palla finisca **dietro** il muro. Lassù rimbalza tra il soffitto e il retro dei mattoni e li rompe uno dopo l’altro senza tornare da te. È anche così che nascono le combo più grandi.",
        },
        {
          type: "p",
          text: "Per arrivarci, scegli una colonna (meglio vicino a un bordo, dove mirare è facile) e colpiscila finché non è aperta fino in cima. Poi manda la palla su per quel varco con un tiro inclinato dall’estremità della racchetta. Se il livello ha dei muri, cerca gli spazi tra l’uno e l’altro: sono varchi già pronti.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: gap,
            paddle: 200,
            shot: { u: 0.4, seconds: 4 },
            maxWidth: 340,
          },
          alt: "Cinque file di mattoni con una colonna aperta vicino al lato destro. Una linea tratteggiata sale dalla racchetta, rimbalza sul bordo destro, passa per la colonna aperta e poi va a zigzag in alto, con molti mattoni della fila superiore sbiaditi dove li ha rotti.",
          caption:
            "Un tiro nella colonna aperta e la palla si fa strada lungo il retro del muro (i mattoni sbiaditi sono rotti).",
        },
      ],
    },
    {
      heading: "3. Costruisci combo per fare punteggi alti",
      blocks: [
        {
          type: "p",
          text: "I punti si moltiplicano finché la palla rompe mattoni senza toccare la racchetta: dal 4° mattone valgono ×2, dal 7° ×3, e il moltiplicatore continua a salire fino a ×5. Un tiro nel varco come quello sopra vale molto di più degli stessi mattoni rotti uno alla volta, e più punti vogliono dire più stelle.",
        },
        {
          type: "ul",
          items: [
            "La **TNT** è un regalo per la combo: un’esplosione rompe i mattoni intorno e, se c’è altra TNT a portata, salta tutta la catena. Colpiscila quando è vicina a mattoni duri d’acciaio o di cristallo.",
            "**Tre palle** è una macchina da combo. Più palle rompono mattoni mentre la combo sale, e si azzera solo quando una palla tocca la racchetta.",
            "La **Palla di fuoco** passa attraverso i mattoni, quindi un tiro infuocato contro un muro spesso può rompere un’intera linea in un colpo solo.",
          ],
        },
      ],
    },
    {
      heading: "4. Usa i potenziamenti, ma non rincorrerli mai",
      blocks: [
        {
          type: "p",
          text: "Perdere una vita costa più di quanto ti dia qualsiasi potenziamento. Quindi la regola è semplice: **prima la palla**. Vai a prendere una capsula solo quando la palla è in alto e si sta allontanando da te. E impara a riconoscere le due cattive, **Rimpicciolisci** e **Palla veloce**: lasciale cadere.",
        },
        {
          type: "table",
          head: ["Potenziamento", "Come usarlo al meglio"],
          rows: [
            [
              "Racchetta larga",
              "Rilassati e prova tiri inclinati dalle estremità; una racchetta più larga perdona le prese in ritardo.",
            ],
            [
              "Tre palle",
              "Manda le palle in più in un varco o sui mattoni duri; non cercare di salvarle tutte e tre.",
            ],
            [
              "Palla lenta",
              "Perfetta per gli ultimi mattoni, quando servono prese calme e precise.",
            ],
            [
              "Racchetta appiccicosa",
              "Prendi la palla, scorri dove vuoi e tocca per mandarla esattamente dove miri.",
            ],
            [
              "Laser",
              "Parcheggia la racchetta sotto una colonna d’acciaio o di cristallo e lascia che i laser la consumino.",
            ],
            [
              "Palla di fuoco",
              "Mandala nella parte più spessa del muro o dritta contro un boss.",
            ],
            [
              "Scudo",
              "Una rete di sicurezza per una palla: il momento giusto per tentare un tiro rischioso.",
            ],
            [
              "Calamita",
              "Le capsule arrivano da te e tu tieni d’occhio la palla. Attenzione: attira anche quelle cattive.",
            ],
          ],
        },
        {
          type: "p",
          text: "I mattoni moneta lasciano sempre cadere un potenziamento, quindi rompili presto: prima arriva il potere, più parte del livello ti aiuta. Nei livelli «raccogli le monete» sono proprio loro l’obiettivo.",
        },
      ],
    },
    {
      heading: "5. Chiudi in fretta gli ultimi mattoni",
      blocks: [
        {
          type: "p",
          text: "Gli ultimi due o tre mattoni sono quelli che si mangiano più tempo in un livello. Due abitudini aiutano:",
        },
        {
          type: "ol",
          items: [
            "**Guarda dov’è il mattone, poi mira a lui.** Un mattone vicino a un bordo si colpisce più facilmente con un tiro inclinato dall’estremità opposta della racchetta, rimbalzando sul bordo lungo la strada. I mattoni mobili scivolano da un lato all’altro: tira dove stanno andando, non dove sono.",
            "**Cambia angolo se continui a mancarlo.** Se la palla sale e scende sempre sulla stessa traiettoria, prendila con un’altra parte della racchetta.",
          ],
        },
        {
          type: "p",
          text: "Controlla anche l’obiettivo del livello. In un livello «libera le tartarughe» ti basta rompere le gabbie (2 colpi ciascuna), e in uno «arriva a un punteggio» puoi dimenticarti dell’ultimo mattone appena hai i punti.",
        },
      ],
    },
    {
      heading: "6. Mantieni la calma quando accelera",
      blocks: [
        {
          type: "p",
          text: "I livelli più avanti hanno più file, mattoni più duri e una palla un po’ più veloce, e la capsula Palla veloce la accelera ancora di più. Tieni la racchetta vicino al centro mentre la palla è in alto, così non sei mai a più di mezzo schermo da dove scenderà. Lo schermo intero ingrandisce il campo, e sul telefono aiuta tantissimo.",
        },
        {
          type: "p",
          text: "Ogni 10 livelli arriva un **boss**: una grossa creatura di mattoni che incassa tanti colpi, scivola in alto e lascia cadere capsule cattive. Schiva quello che lancia, tieni viva la palla e consumalo un po’ alla volta; con Palla di fuoco o Laser lo scontro dura molto meno.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si mira a Rompi mattoni?",
      "Con la racchetta. Il punto in cui cade la palla decide l’angolo: il centro la manda quasi dritta verso l’alto e le estremità molto inclinata. Prendila con la parte sinistra per mandarla a sinistra, con la destra per mandarla a destra.",
    ],
    [
      "Qual è la strategia migliore a Rompi mattoni?",
      "Aprire una colonna vicino a un bordo e mandarci dentro la palla. Una volta sopra i mattoni, ne rompe tanti da sola e costruisce una grande combo, mentre tu aspetti solo che torni.",
    ],
    [
      "Come si fa un punteggio alto?",
      "Con combo lunghe. I punti si moltiplicano fino a ×5 finché la palla rompe mattoni senza toccare la racchetta, quindi varchi, catene di TNT e tre palle valgono molto più dei colpi singoli. Anche le vite rimaste alla fine alzano il punteggio.",
    ],
    [
      "Come si batte un boss?",
      "Prima di tutto tieni viva la palla e colpisci il boss ogni volta che le passa davanti. Schiva le capsule cattive che lascia cadere e prendi una Palla di fuoco o un Laser se ne cade uno: lo finisci molto prima.",
    ],
    [
      "Devo prendere sempre i potenziamenti?",
      "No. Solo quando la palla è ben in alto, e mai Rimpicciolisci o Palla veloce. Mancare un potenziamento buono non costa niente, ma perdere la palla costa una vita.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-history",
    "bubble-shooter-tips",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
