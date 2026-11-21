import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dinosaur-game",
  slug: "gioco-del-dinosauro",
  game: "dinorun",
  title: "Come si gioca al gioco del dinosauro: salta, abbassati e corri",
  seoTitle: "Come si gioca al gioco del dinosauro | GameLake",
  description:
    "Come funziona il gioco del dinosauro: tocca per saltare, tieni premuto per saltare più in alto, scorri in giù per abbassarti. Ostacoli e punteggio.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Nel gioco del dinosauro il tuo dino corre da solo e tu fai solo due cose: **saltare** (tocca lo schermo o premi Spazio o ↑) e **abbassarti** (scorri in giù o premi ↓). Salta tutto quello che è a terra, abbassati sotto ciò che vola ad altezza testa e continua a correre mentre il gioco accelera. Il punteggio cresce a ogni metro percorso e la corsa finisce quando urti qualcosa.",
  sections: [
    {
      heading: "L'obiettivo: correre più lontano che puoi",
      blocks: [
        {
          type: "p",
          text: "Il gioco del dinosauro è un **endless runner**, cioè una corsa senza fine. Non ci sono livelli né traguardo: il sentiero continua ad arrivare e l'unica domanda è fin dove riesci ad andare. Nella versione di GameLake, il [Gioco del dinosauro](/it/giochi/gioco-del-dinosauro/), un simpatico dino verde corre lungo un sentiero vulcanico tra canne, sassi, tronchi e libellule. Si ispira al famoso gioco offline del dinosauro che compare nei browser quando salta internet, e si gioca allo stesso modo, quindi tutto quello che leggi qui vale anche per quello.",
        },
        {
          type: "p",
          text: "Il tuo **punteggio** è la distanza percorsa in metri, più **10 punti per ogni bacca** raccolta lungo la strada. Il tuo record per ogni livello viene salvato sul tuo dispositivo.",
        },
      ],
    },
    {
      heading: "I comandi",
      blocks: [
        {
          type: "table",
          head: ["Per…", "Su telefono o tablet", "Con la tastiera"],
          rows: [
            ["Iniziare a correre", "Tocca il sentiero", "Spazio"],
            ["Saltare", "Tocca", "Spazio, ↑ o W"],
            ["Saltare più in alto", "Tieni il dito premuto", "Tieni premuto Spazio"],
            ["Abbassarti", "Scorri in giù, o tieni premuto il pulsante ↓", "Tieni premuto ↓ o S"],
            ["Scendere in fretta da un salto", "Scorri in giù in aria", "↓ in aria"],
            ["Mettere in pausa", "Il pulsante di pausa", "P o Esc"],
          ],
          caption: "Chi gioca con il mouse può cliccare sul sentiero per saltare.",
        },
        {
          type: "p",
          text: "E basta: niente corsa a destra o a sinistra, niente attacchi. Tutto il gioco sta nel **tempismo** di queste due mosse.",
        },
      ],
    },
    {
      heading: "Saltare: tocco per saltelli corti, pressione lunga per salti grandi",
      blocks: [
        {
          type: "p",
          text: "Un **tocco** veloce fa un saltello corto: il dino resta in aria poco più di mezzo secondo e sale fino a circa una volta e mezza la sua altezza. Basta per canne, sassi e tronchi bassi.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [20, 330],
            obstacles: [{ kind: "reed", x: 120, n: 2, ring: "lime" }],
            jumps: [{ x: 40, v: 5.6 }],
            ghosts: [
              { x: 40, h: 0, pose: "run" },
              { x: 90, h: 67 },
              { x: 186, h: 62 },
            ],
            dino: { x: 135, h: 87, pose: "air" },
          },
          alt: "Una vista laterale del sentiero. Il dino salta poco prima di un gruppo di due canne, segue un arco tratteggiato sopra di esse e atterra ben oltre.",
          caption:
            "Un salto con un semplice tocco sopra due canne. La linea tratteggiata è il percorso dei piedi del dino, calcolato con la vera fisica del salto del gioco.",
        },
        {
          type: "p",
          text: "**Tieni premuto** il salto (dito sullo schermo, oppure Spazio premuto) e il dino continua a salire ancora un istante: un salto tenuto sale circa una volta e mezza più in alto e resta in aria circa un terzo in più. Ti serve per i **tronchi lunghi** e, più avanti nella corsa, per **due ostacoli ravvicinati** che un solo salto deve superare.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [30, 360],
            obstacles: [{ kind: "log", x: 170, w: 92 }],
            jumps: [
              { x: 60, v: 5.6, color: "orange" },
              { x: 60, v: 5.6, hold: 14, color: "lime" },
            ],
            dino: { x: 60, h: 0, pose: "run" },
          },
          alt: "Due archi di salto tratteggiati partono dallo stesso punto davanti a un tronco lungo. L'arco arancione, più basso, scende sull'estremità finale del tronco; quello verde lime, più alto, atterra oltre.",
          caption:
            "Stesso punto di stacco, stessa velocità: un tocco (arancione) finisce sull'estremità del tronco lungo, un salto tenuto (verde lime) lo supera.",
        },
        {
          type: "tip",
          text: "Il tempismo conta più dell'altezza. Se salti **troppo presto** scendi sopra l'ostacolo; un salto veloce funziona invece fino all'ultimo momento prima di raggiungerlo. Se premi salto poco prima di atterrare da un salto precedente, il dino salta di nuovo appena i piedi toccano terra.",
        },
      ],
    },
    {
      heading: "Abbassarsi: solo per le libellule all'altezza della testa",
      blocks: [
        {
          type: "p",
          text: "Dopo il primo tratto di sentiero arrivano le **libellule**, un po' più veloci del terreno. Volano a tre altezze diverse e ognuna richiede una mossa diversa:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 140, y: 6, ring: "lime" }],
                jumps: [{ x: 70, v: 5.6 }],
                dino: { x: 70, h: 0, pose: "run" },
              },
              alt: "Una libellula che vola appena sopra il terreno, con un arco di salto tratteggiato che la supera.",
              caption: "Bassa: saltala, come un sasso.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 34, ring: "lime" }],
                dino: { x: 62, h: 0, pose: "duck" },
              },
              alt: "Un dino abbassato con una libellula che gli passa appena sopra la schiena.",
              caption: "All'altezza della testa: abbassati.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 66 }],
                dino: { x: 62, h: 0, pose: "run" },
              },
              alt: "Un dino in piedi con una libellula che vola molto più in alto della sua testa.",
              caption: "Alta: continua a correre.",
            },
          ],
        },
        {
          type: "p",
          text: "Abbassarsi in aria è utile anche per un altro motivo: il dino **scende in fretta**, quindi se hai saltato troppo presto fai in tempo a tornare giù per il prossimo ostacolo.",
        },
      ],
    },
    {
      heading: "Tutto quello che c'è sul sentiero e cosa fare",
      blocks: [
        {
          type: "table",
          head: ["Ostacolo", "Che aspetto ha", "Cosa fare"],
          rows: [
            ["Canne", "Da 1 a 3 tife con la testa marrone", "Tocca per saltare"],
            ["Sasso", "Una pietra grigia, piccola o grande", "Tocca per saltare"],
            [
              "Tronco",
              "Un lungo tronco caduto, a volte con un fungo",
              "Tieni premuto per quelli lunghi",
            ],
            [
              "Due di fila",
              "Un sasso piccolo subito dietro a un altro ostacolo",
              "Un solo salto tenuto li supera entrambi",
            ],
            ["Libellula bassa", "Vola appena sopra il terreno", "Salta"],
            ["Libellula all'altezza della testa", "Alla stessa altezza della testa del dino", "Abbassati"],
            ["Libellula alta", "Molto sopra il dino", "Niente: corri sotto"],
            [
              "Bacche",
              "Grappoli blu o rosa, alcuni sospesi in alto",
              "Corri o salta per prenderli: 10 punti ciascuna",
            ],
          ],
        },
      ],
    },
    {
      heading: "Velocità, notte e... finisce mai?",
      blocks: [
        {
          type: "p",
          text: "La corsa **accelera** di continuo fino a raggiungere la velocità massima, circa un minuto e mezzo dopo l'inizio a livello Medio. Più veloce significa meno tempo per reagire, ma anche salti più lunghi, quindi il tempismo cambia man mano che avanzi.",
        },
        {
          type: "p",
          text: "Ogni **700 metri** cala il crepuscolo e sul sentiero si fa notte per un po', con stelle, luna e colori più scuri; poi torna il sole. Di notte non cambia nient'altro, ma è un classico momento in cui si perde la concentrazione.",
        },
        {
          type: "p",
          text: "E no, il gioco **non finisce mai** da solo: il percorso va avanti all'infinito. La corsa termina solo quando urti qualcosa (nel livello Facile hai tre cuori, quindi servono tre urti).",
        },
      ],
    },
    {
      heading: "Modalità e Insegnami",
      blocks: [
        {
          type: "ul",
          items: [
            "**Facile** parte più lento, ti dà 3 cuori e tiene lontane le libellule più a lungo. Ottimo per i bambini e per le prime corse.",
            "**Medio** e **Difficile** fanno finire la corsa al primo urto; Difficile è più veloce fin dall'inizio, con più libellule e spazi più stretti.",
            "**Ogni giorno** è lo stesso percorso per tutti i giocatori di quel giorno, così puoi confrontare le distanze con gli amici.",
            "**Sfida un amico** ti mette sullo stesso percorso di un altro giocatore, nello stesso momento. Il suo dino fantasma corre accanto a te e vince chi arriva più lontano.",
            "**Insegnami** fa segnare a Hops la tartaruga il prossimo ostacolo e gli fa dire «salta» o «abbassati» al momento giusto, spiegando il perché. Le corse con il coach non contano per il tuo record.",
          ],
        },
        {
          type: "p",
          text: "Pronto a battere il tuo record? Leggi i nostri [trucchi per il gioco del dinosauro](/it/guide/trucchi-gioco-dinosauro/) per ottenere un punteggio alto, oppure [gioca ora al Gioco del dinosauro](/it/giochi/gioco-del-dinosauro/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si gioca al gioco del dinosauro?",
      "Tocca lo schermo o premi Spazio per saltare, scorri in giù o premi ↓ per abbassarti. Salta tutto quello che è a terra, abbassati sotto le libellule all'altezza della testa e corri più lontano che puoi.",
    ],
    [
      "Come si salta più in alto nel gioco del dinosauro?",
      "Tieni premuto il salto invece di toccarlo: dito sullo schermo oppure Spazio premuto. Un salto tenuto sale circa una volta e mezza più in alto e resta in aria più a lungo.",
    ],
    [
      "Il gioco del dinosauro finisce mai?",
      "No. È un endless runner: il percorso non finisce mai. Accelera fino a una velocità massima e la corsa termina quando urti qualcosa.",
    ],
    [
      "Come ci si abbassa sul telefono?",
      "Scorri in giù sul gioco, oppure tieni premuto il pulsante tondo ↓ nell'angolo in basso. Rilascialo per rialzarti.",
    ],
    [
      "Posso giocare al gioco del dinosauro anche senza che salti internet?",
      "Sì. Il Gioco del dinosauro funziona allo stesso modo in qualsiasi browser, su telefono o computer, quando vuoi. È gratis e non richiede download né account.",
    ],
  ],
  related: [
    "dinosaur-game-high-score-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
